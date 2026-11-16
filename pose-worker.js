"use strict";
var mp = null, files = null, lm = null, loadedName = "", latest = 0, cancelled = {};
function post(m, transfer) {
  self.postMessage(m, transfer || []);
}
function plain(list) {
  var out = [];
  for (var p = 0; p < (list ? list.length : 0); p++) {
    var src = list[p], pts = new Array(src.length);
    for (var i = 0; i < src.length; i++) {
      var q = src[i];
      pts[i] = { x: q.x, y: q.y, z: q.z, visibility: q.visibility };
    }
    out.push(pts);
  }
  return out;
}
function gpuHere() {
  var ua = self.navigator ? navigator.userAgent : "", safari = ua.indexOf("Safari") >= 0 && ua.indexOf("Chrome") < 0;
  var v = ua.match(/Version\/(\d+)/);
  if (safari && !(v && Number(v[1]) >= 17)) return false;
  try {
    return typeof OffscreenCanvas !== "undefined" && !!new OffscreenCanvas(1, 1).getContext("webgl2");
  } catch (e) {
    return false;
  }
}
async function load(m) {
  latest = m.id;
  if (m.delegate === "GPU" && !gpuHere()) {
    post({ type: "loaded", id: m.id, ok: false, err: "no WebGL2 in a worker here" });
    return;
  }
  try {
    if (!mp) mp = await import(m.bundle);
    if (!files) files = await mp.FilesetResolver.forVisionTasks(m.wasm);
    var next = await mp.PoseLandmarker.createFromOptions(files, {
      baseOptions: { modelAssetPath: m.model, delegate: m.delegate },
      runningMode: "VIDEO",
      numPoses: 1,
      minPoseDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5
    });
    if (cancelled[m.id] || m.id !== latest) {
      try {
        next.close();
      } catch (e) {
      }
      post({ type: "loaded", id: m.id, ok: false, err: "abandoned" });
      return;
    }
    var old = lm;
    lm = next;
    loadedName = m.name;
    if (old) {
      try {
        old.close();
      } catch (e) {
      }
    }
    post({ type: "loaded", id: m.id, ok: true, name: m.name });
  } catch (err) {
    post({ type: "loaded", id: m.id, ok: false, err: String(err && err.message || err) });
  }
}
function frame(m) {
  var bmp = m.bmp, res = { type: "res", seq: m.seq, ts: m.ts, ms: 0, name: loadedName, lm: [], wl: [] };
  try {
    if (!lm) throw new Error("no model yet");
    var t0 = performance.now(), r = lm.detectForVideo(bmp, m.ts);
    res.ms = performance.now() - t0;
    res.lm = plain(r.landmarks);
    res.wl = plain(r.worldLandmarks);
  } catch (err) {
    res.err = String(err && err.message || err);
  } finally {
    try {
      bmp.close();
    } catch (e) {
    }
  }
  post(res);
}
self.onmessage = function(e) {
  var m = e.data;
  if (m.type === "load") load(m);
  else if (m.type === "frame") frame(m);
  else if (m.type === "cancel") cancelled[m.id] = true;
};
