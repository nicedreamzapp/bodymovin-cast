import {
  __export
} from "./chunk-NWIHTO7D.js";

// dist/bowlphys.js
var bowlphys_exports = {};
__export(bowlphys_exports, {
  BACK_Z: () => BACK_Z,
  BALL_I: () => BALL_I,
  BALL_M: () => BALL_M,
  BALL_R: () => BALL_R,
  BALL_RG: () => BALL_RG,
  BOARD: () => BOARD,
  DECK_END: () => DECK_END,
  GUT_W: () => GUT_W,
  HEAD_Z: () => HEAD_Z,
  LANE: () => LANE,
  LANE_L: () => LANE_L,
  LANE_TOTAL: () => LANE_TOTAL,
  LANE_W: () => LANE_W,
  LH: () => LH,
  MAT: () => MAT,
  OIL_LEN: () => OIL_LEN,
  PIN_COM: () => PIN_COM,
  PIN_H: () => PIN_H,
  PIN_IXX: () => PIN_IXX,
  PIN_IYY: () => PIN_IYY,
  PIN_M: () => PIN_M,
  PIN_SPH: () => PIN_SPH,
  PIN_SPOTS: () => PIN_SPOTS,
  PIT_Y: () => PIT_Y,
  POCKET_X: () => POCKET_X,
  PROFILE_IN: () => PROFILE_IN,
  PS: () => PS,
  RS: () => RS,
  START_Z: () => START_Z,
  WALL_X: () => WALL_X,
  World: () => World,
  aimLine: () => aimLine,
  clamp: () => clamp,
  laneMu: () => laneMu,
  launchVectors: () => launchVectors,
  lerp: () => lerp,
  pinRadiusAt: () => pinRadiusAt,
  planRelease: () => planRelease,
  releaseParams: () => releaseParams,
  rollPath: () => rollPath,
  smooth: () => smooth,
  spareTarget: () => spareTarget
});
var LANE_W = 1.054;
var LH = LANE_W / 2;
var GUT_W = 0.235;
var LANE_L = 18.288;
var HEAD_Z = -LANE_L;
var DECK_END = HEAD_Z - 0.868;
var LANE_TOTAL = LANE_L + 0.868;
var PIT_Y = -0.42;
var BACK_Z = DECK_END - 0.75;
var WALL_X = LH + GUT_W;
var BALL_R = 0.108;
var BALL_M = 6.8;
var BALL_RG = 0.0648;
var BALL_I = BALL_M * BALL_RG * BALL_RG;
var PIN_H = 0.381;
var PIN_M = 1.53;
var PS = 0.3048;
var RS = 0.264;
var PIN_SPOTS = [[0, 0], [-PS / 2, -RS], [PS / 2, -RS], [-PS, -2 * RS], [0, -2 * RS], [PS, -2 * RS], [-1.5 * PS, -3 * RS], [-0.5 * PS, -3 * RS], [0.5 * PS, -3 * RS], [1.5 * PS, -3 * RS]].map(([x, d]) => [x, HEAD_Z + d]);
var BOARD = LANE_W / 39;
var POCKET_X = 2.5 * BOARD;
var START_Z = 0.35;
var OIL_LEN = 12.2;
var GRAV = 9.81;
var MAT = { eBP: 0.65, muBP: 0.05, ePP: 0.55, muPP: 0.25, eFloor: 0.3, muFloor: 0.3, eWall: 0.5, muWall: 0.2 };
var PROFILE_IN = [
  [0, 2.031],
  [0.375, 2.5],
  [0.75, 2.828],
  [1.375, 3.39],
  [2.25, 3.906],
  [3.375, 4.51],
  [4.5, 4.766],
  [5.875, 4.563],
  [7.25, 3.703],
  [8.625, 2.472],
  [9.375, 1.965],
  [10, 1.797],
  [10.875, 1.87],
  [11.75, 2.264],
  [12.5, 2.51],
  [13.5, 2.547],
  [14, 2.42],
  [14.4, 2.12],
  [14.75, 1.55],
  [14.92, 0.95],
  [15, 0]
];
var PROF = PROFILE_IN.map(([h, d]) => [h * 0.0254, d * 0.0254 / 2]);
function pinRadiusAt(h) {
  if (h <= 0) return PROF[0][1];
  for (let i = 1; i < PROF.length; i++) if (h <= PROF[i][0]) {
    const [h0, r0] = PROF[i - 1], [h1, r1] = PROF[i];
    return r0 + (r1 - r0) * (h - h0) / (h1 - h0);
  }
  return 0;
}
var PINPROPS = (() => {
  let m = 0, my = 0;
  const dh = 5e-4, sl = [];
  for (let h = dh / 2; h < PIN_H; h += dh) {
    const r = pinRadiusAt(h), dm = Math.PI * r * r * dh;
    sl.push([h, r, dm]);
    m += dm;
    my += dm * h;
  }
  const com = my / m;
  let Ixx = 0, Iyy = 0;
  for (const [h, r, dm] of sl) {
    Ixx += dm * (r * r / 4 + (h - com) ** 2);
    Iyy += dm * r * r / 2;
  }
  const k = PIN_M / m;
  return { com, Ixx: Ixx * k, Iyy: Iyy * k };
})();
var PIN_COM = PINPROPS.com;
var PIN_IXX = PINPROPS.Ixx;
var PIN_IYY = PINPROPS.Iyy;
var PIN_SPH = (() => {
  const out = [];
  for (let c = 0.028; c < PIN_H - 0.02; c += 0.026) {
    let r = Math.min(c, PIN_H - c);
    for (let h = 0; h <= PIN_H; h += 2e-3) r = Math.min(r, Math.hypot(h - c, pinRadiusAt(h)));
    out.push({ y: c - PIN_COM, r });
  }
  return out;
})();
var RING_R = PROF[0][1] - 1e-3;
var RING = Array.from({ length: 10 }, (_, i) => [Math.cos(i / 10 * 2 * Math.PI) * RING_R, -PIN_COM, Math.sin(i / 10 * 2 * Math.PI) * RING_R]);
var LANE = { oil: 0.015, oilOut: 0.04, dry: 0.14, deck: 0.3, fade: 0.5 };
function laneMu(x, z) {
  const d = -z, oil = LANE.oil + (LANE.oilOut - LANE.oil) * smooth(0.18, 0.42, Math.abs(x));
  if (d < OIL_LEN - LANE.fade) return oil;
  if (d < OIL_LEN + LANE.fade) return lerp(oil, LANE.dry, smooth(OIL_LEN - LANE.fade, OIL_LEN + LANE.fade, d));
  return d > LANE_L - 0.3 ? LANE.deck : LANE.dry;
}
var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
var lerp = (a, b, t) => a + (b - a) * t;
function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}
var v3 = (x = 0, y = 0, z = 0) => ({ x, y, z });
function qRot(q, x, y, z, o) {
  const ix = q.w * x + q.y * z - q.z * y, iy = q.w * y + q.z * x - q.x * z, iz = q.w * z + q.x * y - q.y * x, iw = -q.x * x - q.y * y - q.z * z;
  o.x = ix * q.w + iw * -q.x + iy * -q.z - iz * -q.y;
  o.y = iy * q.w + iw * -q.y + iz * -q.x - ix * -q.z;
  o.z = iz * q.w + iw * -q.z + ix * -q.y - iy * -q.x;
  return o;
}
function qRotInv(q, x, y, z, o) {
  const c = { x: -q.x, y: -q.y, z: -q.z, w: q.w };
  return qRot(c, x, y, z, o);
}
function qIntegrate(q, wx, wy, wz, dt) {
  const h = 0.5 * dt, x = q.x, y = q.y, z = q.z, w = q.w;
  q.x = x + h * (wx * w + wy * z - wz * y);
  q.y = y + h * (wy * w + wz * x - wx * z);
  q.z = z + h * (wz * w + wx * y - wy * x);
  q.w = w + h * (-wx * x - wy * y - wz * z);
  const n = Math.hypot(q.x, q.y, q.z, q.w);
  q.x /= n;
  q.y /= n;
  q.z /= n;
  q.w /= n;
}
var Body = class {
  constructor(ball, vec) {
    this.ball = ball;
    this.p = vec();
    this.v = vec();
    this.w = vec();
    this.q = { x: 0, y: 0, z: 0, w: 1 };
    this.vp = v3();
    this.wp = v3();
    this.im = 1 / (ball ? BALL_M : PIN_M);
    this.iI = ball ? [1 / BALL_I, 1 / BALL_I, 1 / BALL_I] : [1 / PIN_IXX, 1 / PIN_IYY, 1 / PIN_IXX];
    this.awake = ball;
    this.active = true;
    this.still = 0;
    this.ground = false;
    this.wc = ball ? [this.p] : PIN_SPH.map(() => v3());
    this.sph = ball ? [{ y: 0, r: BALL_R }] : PIN_SPH;
    this.mu = 1;
    this.touch = 0;
  }
};
var World = class {
  constructor(o = {}) {
    const vec = o.vec || v3;
    this.ball = new Body(true, vec);
    this.pins = PIN_SPOTS.map(() => new Body(false, vec));
    this.H = o.H || 1 / 1e3;
    this.iters = o.iters || 12;
    this.posIters = o.posIters || 5;
    this.C = Array.from({ length: 1400 }, () => ({ a: null, b: null, p: v3(), n: v3(), ra: v3(), rb: v3(), jt: v3(), jn: 0, jp: 0, kN: 0, target: 0, depth: 0, mu: 0 }));
    this.nC = 0;
    this.events = [];
    this.t = 0;
    this.M = Object.assign({}, MAT, o.mat || {});
    this.S = { inPlay: false, gutter: 0, early: false, bumpers: false, english: 0, firstImpact: 0, onImpact: null, onGutter: null, onBump: null };
    this.stats = { rides: 0, through: 0, maxPen: 0, maxTouch: 0, touches: [], sweep: 0 };
    this._t = [v3(), v3(), v3(), v3(), v3(), v3()];
    this.found = Array.from({ length: PIN_SPH.length * PIN_SPH.length }, () => ({ dep: 0, nx: 0, ny: 0, nz: 0, cb: null, rb: 0, used: -1 }));
    this.keep = [null, null, null];
    this.stamp = 0;
    this.resetRack();
  }
  // ---------- rack ----------
  // a real rack is never ten identical pins on ten exact spots: the pinsetter sets each within a few mm, pins weigh
  // 3 lb 6 oz to 3 lb 10 oz, and every pin's coat has its own scuffs. That spread is where real leaves come from.
  setPin(i, x, z, jitter = 0, rnd = Math.random) {
    const p = this.pins[i];
    {
      const m = PIN_M + (jitter ? (rnd() - 0.5) * 0.11 : 0), k = PIN_M / m, ix = PIN_IXX * (this.M.ixx || 1);
      p.im = 1 / m;
      p.iI = [k / ix, k / PIN_IYY, k / ix];
      p.mu = jitter ? 0.85 + rnd() * 0.3 : 1;
    }
    p.p.x = x + (rnd() - 0.5) * jitter;
    p.p.y = PIN_COM;
    p.p.z = z + (rnd() - 0.5) * jitter;
    p.q.x = p.q.y = p.q.z = 0;
    p.q.w = 1;
    p.v.x = p.v.y = p.v.z = 0;
    p.w.x = p.w.y = p.w.z = 0;
    p.awake = false;
    p.active = true;
    p.still = 0;
    p.touch = 0;
    this.updateWC(p);
  }
  resetRack(jitter = 0, rnd) {
    PIN_SPOTS.forEach(([x, z], i) => this.setPin(i, x, z, jitter, rnd));
  }
  isStanding(i) {
    const p = this.pins[i];
    if (!p.active) return false;
    const u = qRot(p.q, 0, 1, 0, this._t[0]);
    return u.y > 0.93 && Math.abs(p.p.x) < LH + 0.02 && p.p.z > DECK_END && Math.abs(p.p.y - PIN_COM) < 0.035;
  }
  standing() {
    return this.pins.map((_, i) => i).filter((i) => this.isStanding(i));
  }
  asleep() {
    return this.pins.every((p) => !p.active || !p.awake);
  }
  deckAsleep() {
    return this.pins.every((p) => !p.active || !p.awake || p.p.z < DECK_END - 0.1);
  }
  // pins in the pit can't change the count
  // ---------- the ball leaves the hand ----------
  launch(R) {
    var _a;
    const b = this.ball, S = this.S;
    b.p.x = R.x;
    b.p.y = BALL_R;
    b.p.z = (_a = R.z) != null ? _a : START_Z;
    b.v.x = R.v[0];
    b.v.y = R.v[1];
    b.v.z = R.v[2];
    b.w.x = R.w[0];
    b.w.y = R.w[1];
    b.w.z = R.w[2];
    b.q.x = b.q.y = b.q.z = 0;
    b.q.w = 1;
    b.active = true;
    S.inPlay = true;
    S.gutter = 0;
    S.early = false;
    S.english = 0;
    S.firstImpact = 0;
    S.bumpers = !!R.bumpers;
    this.t = 0;
    this.stats = { rides: 0, through: 0, maxPen: 0, maxTouch: 0, touches: [], sweep: 0 };
    this.pins.forEach((p) => p.touch = 0);
  }
  updateWC(b) {
    if (b.ball) return;
    for (let i = 0; i < b.sph.length; i++) qRot(b.q, 0, b.sph[i].y, 0, b.wc[i]), b.wc[i].x += b.p.x, b.wc[i].y += b.p.y, b.wc[i].z += b.p.z;
  }
  // ---------- solver pieces ----------
  dyn(b) {
    return b.ball ? !this.S.gutter : b.awake;
  }
  invI(b, x, y, z, o) {
    if (!this.dyn(b)) {
      o.x = o.y = o.z = 0;
      return o;
    }
    if (b.ball) {
      o.x = x * b.iI[0];
      o.y = y * b.iI[0];
      o.z = z * b.iI[0];
      return o;
    }
    qRotInv(b.q, x, y, z, o);
    o.x *= b.iI[0];
    o.y *= b.iI[1];
    o.z *= b.iI[2];
    return qRot(b.q, o.x, o.y, o.z, o);
  }
  // (no arrays made per call: this runs ~100k times a second at impact and garbage would stutter phones and TV sticks)
  kOne(B, r, nx, ny, nz) {
    if (!B || !this.dyn(B)) return 0;
    const t = this._t[1], u = this._t[2];
    t.x = r.y * nz - r.z * ny;
    t.y = r.z * nx - r.x * nz;
    t.z = r.x * ny - r.y * nx;
    this.invI(B, t.x, t.y, t.z, u);
    return B.im + t.x * u.x + t.y * u.y + t.z * u.z;
  }
  kTerm(c, nx, ny, nz) {
    return this.kOne(c.a, c.ra, nx, ny, nz) + this.kOne(c.b, c.rb, nx, ny, nz);
  }
  relVel(c, pseudo, o) {
    const a = c.a, b = c.b, v = pseudo ? a.vp : a.v, w = pseudo ? a.wp : a.w;
    o.x = v.x + w.y * c.ra.z - w.z * c.ra.y;
    o.y = v.y + w.z * c.ra.x - w.x * c.ra.z;
    o.z = v.z + w.x * c.ra.y - w.y * c.ra.x;
    if (b) {
      const bv = pseudo ? b.vp : b.v, bw = pseudo ? b.wp : b.w;
      o.x -= bv.x + bw.y * c.rb.z - bw.z * c.rb.y;
      o.y -= bv.y + bw.z * c.rb.x - bw.x * c.rb.z;
      o.z -= bv.z + bw.x * c.rb.y - bw.y * c.rb.x;
    }
    return o;
  }
  impOne(B, r, s, jx, jy, jz, pseudo) {
    if (!B || !this.dyn(B)) return;
    const t = this._t[3], u = this._t[4];
    const v = pseudo ? B.vp : B.v, w = pseudo ? B.wp : B.w;
    v.x += s * jx * B.im;
    v.y += s * jy * B.im;
    v.z += s * jz * B.im;
    t.x = r.y * jz - r.z * jy;
    t.y = r.z * jx - r.x * jz;
    t.z = r.x * jy - r.y * jx;
    this.invI(B, t.x, t.y, t.z, u);
    w.x += s * u.x;
    w.y += s * u.y;
    w.z += s * u.z;
  }
  impulse(c, jx, jy, jz, pseudo) {
    this.impOne(c.a, c.ra, 1, jx, jy, jz, pseudo);
    this.impOne(c.b, c.rb, -1, jx, jy, jz, pseudo);
  }
  contact(a, b, px, py, pz, nx, ny, nz, depth, e, mu, kind) {
    if (this.nC >= this.C.length) return;
    const c = this.C[this.nC++];
    c.a = a;
    c.b = b;
    c.p.x = px;
    c.p.y = py;
    c.p.z = pz;
    c.n.x = nx;
    c.n.y = ny;
    c.n.z = nz;
    c.ra.x = px - a.p.x;
    c.ra.y = py - a.p.y;
    c.ra.z = pz - a.p.z;
    if (b) {
      c.rb.x = px - b.p.x;
      c.rb.y = py - b.p.y;
      c.rb.z = pz - b.p.z;
    }
    c.jn = 0;
    c.jp = 0;
    c.jt.x = c.jt.y = c.jt.z = 0;
    c.mu = mu * a.mu * (b ? b.mu : 1);
    c.depth = depth;
    c.kN = this.kTerm(c, nx, ny, nz) || 1e9;
    const r = this.relVel(c, false, this._t[5]), vn = r.x * nx + r.y * ny + r.z * nz;
    c.target = vn < -0.4 ? -e * vn : 0;
    if (kind && vn < -0.6) this.events.push([kind, -vn, px, py, pz]);
  }
  // THE ROOM as solids: the lane + pin deck (a box whose top is the lane, ending in a real edge over the pit), the two
  // gutters (7.5 cm lower), the pit floor, the side kickbacks, the back curtain and the pinsetter above. A sphere (or a
  // point, r = 0) gets the closest surface of each, so a ball or pin rolls over the deck edge instead of stepping
  // through it, and nothing pushed back from the pit can pop up through the deck.
  env(B, cx, cy, cz, r, ball) {
    const M = this.M;
    let hit = false;
    for (let k = 0; k < 3; k++) {
      const x0 = k === 0 ? -LH : k === 1 ? LH : -WALL_X, x1 = k === 0 ? LH : k === 1 ? WALL_X : -LH, y1 = k === 0 ? 0 : -0.075;
      if (cz + r < DECK_END || cy - r > y1 || cx + r < x0 || cx - r > x1) continue;
      const qx = clamp(cx, x0, x1), qy = Math.min(cy, y1), qz = Math.max(cz, DECK_END);
      let nx = cx - qx, ny = cy - qy, nz = cz - qz, d = Math.hypot(nx, ny, nz), depth;
      if (d > 1e-9) {
        if (d >= r) continue;
        nx /= d;
        ny /= d;
        nz /= d;
        depth = r - d;
      } else {
        const top = y1 - cy, front = cz - DECK_END;
        if (top <= front) {
          nx = 0;
          ny = 1;
          nz = 0;
          depth = top + r;
        } else {
          nx = 0;
          ny = 0;
          nz = -1;
          depth = front + r;
        }
      }
      const isTop = ny > 0.7;
      const e = ball ? isTop ? 0.05 : 0.2 : isTop ? M.eFloor : 0.3, mu = ball ? isTop && k === 0 ? laneMu(cx, cz) : 0.3 : M.muFloor;
      this.contact(B, null, cx - nx * (r - depth), cy - ny * (r - depth), cz - nz * (r - depth), nx, ny, nz, depth, e, mu, !ball && B.v.y < -1 && isTop ? "floor" : null);
      if (isTop) hit = true;
    }
    if (cy - r < PIT_Y) {
      this.contact(B, null, cx, PIT_Y, cz, 0, 1, 0, PIT_Y - (cy - r), 0.15, 0.5, ball ? "thud" : null);
      hit = true;
    }
    if (Math.abs(cx) + r > WALL_X) {
      const s = Math.sign(cx);
      this.contact(B, null, s * WALL_X, cy, cz, -s, 0, 0, Math.abs(cx) + r - WALL_X, ball ? 0.3 : M.eWall, ball ? 0.3 : M.muWall, ball ? null : "wall");
    }
    if (cz - r < BACK_Z) this.contact(B, null, cx, cy, BACK_Z, 0, 0, 1, BACK_Z - (cz - r), 0.08, 0.5, null);
    if (cy + r > 1.05) this.contact(B, null, cx, 1.05, cz, 0, -1, 0, cy + r - 1.05, 0.2, 0.2, null);
    return hit;
  }
  pinEnv(b) {
    b.ground = false;
    const t = this._t[0];
    for (let i = 0; i < b.wc.length; i++) {
      const c = b.wc[i];
      if (this.env(b, c.x, c.y, c.z, b.sph[i].r, false)) b.ground = true;
    }
    for (const o of RING) {
      qRot(b.q, o[0], o[1], o[2], t);
      t.x += b.p.x;
      t.y += b.p.y;
      t.z += b.p.z;
      if (this.env(b, t.x, t.y, t.z, 0, false)) b.ground = true;
    }
  }
  ballEnv() {
    const b = this.ball;
    if (!this.S.gutter) this.env(b, b.p.x, b.p.y, b.p.z, BALL_R, true);
  }
  // sphere chain vs sphere chain: the deepest touch plus any that pushes a clearly different way (max 3 per pair)
  pair(a, b, e, mu, kind) {
    const F = this.found;
    let nf = 0;
    for (let i = 0; i < a.wc.length; i++) for (let j = 0; j < b.wc.length; j++) {
      const ca = a.wc[i], cb = b.wc[j], r = a.sph[i].r + b.sph[j].r, dx = ca.x - cb.x, dy = ca.y - cb.y, dz = ca.z - cb.z, d2 = dx * dx + dy * dy + dz * dz;
      if (d2 >= r * r || d2 < 1e-12) continue;
      const d = Math.sqrt(d2), f = F[nf++];
      f.dep = r - d;
      f.nx = dx / d;
      f.ny = dy / d;
      f.nz = dz / d;
      f.cb = cb;
      f.rb = b.sph[j].r;
    }
    if (!nf) return 0;
    const K = this.keep;
    let nk = 0;
    for (let pass = 0; pass < 3; pass++) {
      let best = null;
      for (let i = 0; i < nf; i++) {
        const f = F[i];
        if (f.used === this.stamp) continue;
        let ok = true;
        for (let k = 0; k < nk; k++) if (K[k].nx * f.nx + K[k].ny * f.ny + K[k].nz * f.nz >= 0.95) {
          ok = false;
          break;
        }
        if (ok && (!best || f.dep > best.dep)) best = f;
      }
      if (!best) break;
      best.used = this.stamp;
      K[nk++] = best;
    }
    this.stamp++;
    this.wake(a, b, K[0].dep);
    this.wake(b, a, K[0].dep);
    for (let k = 0; k < nk; k++) {
      const f = K[k], pr = f.rb - f.dep / 2;
      this.contact(a, b, f.cb.x + f.nx * pr, f.cb.y + f.ny * pr, f.cb.z + f.nz * pr, f.nx, f.ny, f.nz, f.dep, e, a.ball && f.ny < -0.5 ? 0.3 : mu, kind);
    }
    return K[0].dep;
  }
  wake(s, o, dep) {
    if (s.ball || s.awake || !this.dyn(o)) return;
    const sp = o.v.x * o.v.x + o.v.y * o.v.y + o.v.z * o.v.z;
    if (o.ball || sp > 25e-4 || dep > 2e-3) {
      s.awake = true;
      s.still = 0;
    }
  }
  // ---------- one step ----------
  step(dt) {
    const b = this.ball, S = this.S, P = this.pins, M = this.M;
    this.t += dt;
    this.nC = 0;
    if (S.inPlay) this.ballPre(dt);
    for (const p of P) if (p.active && p.awake) p.v.y -= GRAV * dt;
    for (const p of P) if (p.active) this.updateWC(p);
    for (const p of P) if (p.active && p.awake) this.pinEnv(p);
    for (let i = 0; i < P.length; i++) {
      const a = P[i];
      if (!a.active) continue;
      for (let j = i + 1; j < P.length; j++) {
        const c = P[j];
        if (!c.active || !a.awake && !c.awake) continue;
        const dx = a.p.x - c.p.x, dy = a.p.y - c.p.y, dz = a.p.z - c.p.z;
        if (dx * dx + dy * dy + dz * dz > 0.17) continue;
        this.pair(a, c, M.ePP, M.muPP, "pin");
      }
    }
    if (S.inPlay) {
      this.ballEnv();
      if (!S.gutter) for (const p of P) {
        if (!p.active) continue;
        const dx = p.p.x - b.p.x, dy = p.p.y - b.p.y, dz = p.p.z - b.p.z;
        if (dx * dx + dy * dy + dz * dz > 0.1) {
          p.touch = 0;
          continue;
        }
        const dep = this.pair(b, p, M.eBP, M.muBP, "ball");
        const moving = b.p.z > DECK_END && Math.hypot(b.v.x, b.v.z) > 1;
        if (dep > 0) {
          p.touch += dt;
          if (!S.firstImpact) {
            S.firstImpact = this.t;
            S.onImpact && S.onImpact();
          }
        } else {
          if (p.touch > 0 && p.moving) {
            this.stats.touches.push(p.touch);
            if (p.touch > 0.03 && this.onLong) this.onLong(p, p.touch);
          }
          p.touch = 0;
        }
        p.moving = moving;
        if (dep > this.stats.maxPen) this.stats.maxPen = dep;
        if (dep > 0.02) this.stats.through++;
        if (moving && p.touch > this.stats.maxTouch) this.stats.maxTouch = p.touch;
        if (p.touch > 0.08 && p.touch - dt <= 0.08 && b.p.z > DECK_END && Math.hypot(b.v.x, b.v.z) > 1) this.stats.rides++;
      }
    }
    const C = this.C, n = this.nC, r = this._t[5];
    for (let it = 0; it < this.iters; it++) for (let k = 0; k < n; k++) {
      const c = C[k];
      this.relVel(c, false, r);
      const vn = r.x * c.n.x + r.y * c.n.y + r.z * c.n.z;
      let dj = (c.target - vn) / c.kN;
      const nj = Math.max(0, c.jn + dj);
      dj = nj - c.jn;
      c.jn = nj;
      if (dj) this.impulse(c, c.n.x * dj, c.n.y * dj, c.n.z * dj, false);
      this.relVel(c, false, r);
      const rn = r.x * c.n.x + r.y * c.n.y + r.z * c.n.z;
      let tx = r.x - c.n.x * rn, ty = r.y - c.n.y * rn, tz = r.z - c.n.z * rn;
      const vt = Math.hypot(tx, ty, tz);
      if (vt > 1e-6) {
        tx /= vt;
        ty /= vt;
        tz /= vt;
        const kT = this.kTerm(c, tx, ty, tz) || 1e9;
        let jx = c.jt.x - tx * vt / kT, jy = c.jt.y - ty * vt / kT, jz = c.jt.z - tz * vt / kT;
        const mx = c.mu * c.jn, jl = Math.hypot(jx, jy, jz);
        if (jl > mx) {
          const s = mx / jl;
          jx *= s;
          jy *= s;
          jz *= s;
        }
        this.impulse(c, jx - c.jt.x, jy - c.jt.y, jz - c.jt.z, false);
        c.jt.x = jx;
        c.jt.y = jy;
        c.jt.z = jz;
      }
    }
    for (let it = 0; it < this.posIters; it++) for (let k = 0; k < n; k++) {
      const c = C[k];
      const bias = Math.min(1.5, 0.25 * Math.max(0, c.depth - 4e-4) / dt);
      if (!bias && !c.jp) continue;
      this.relVel(c, true, r);
      const vn = r.x * c.n.x + r.y * c.n.y + r.z * c.n.z;
      let dj = (bias - vn) / c.kN;
      const nj = Math.max(0, c.jp + dj);
      dj = nj - c.jp;
      c.jp = nj;
      if (dj) this.impulse(c, c.n.x * dj, c.n.y * dj, c.n.z * dj, true);
    }
    if (S.inPlay && !S.gutter) this.integrate(b, dt);
    for (const p of P) {
      if (!p.active || !p.awake) continue;
      this.integrate(p, dt);
      if (p.ground) {
        const kv = Math.exp(-dt * 0.25), kw = Math.exp(-dt * 0.6);
        p.v.x *= kv;
        p.v.z *= kv;
        p.w.x *= kw;
        p.w.y *= kw;
        p.w.z *= kw;
      }
      if (p.ground && p.v.x * p.v.x + p.v.y * p.v.y + p.v.z * p.v.z < 25e-4 && p.w.x * p.w.x + p.w.y * p.w.y + p.w.z * p.w.z < 0.25) {
        if ((p.still += dt) > 0.3) {
          p.awake = false;
          p.v.x = p.v.y = p.v.z = p.w.x = p.w.y = p.w.z = 0;
        }
      } else p.still = 0;
      if (p.p.y < PIT_Y - 1) {
        p.active = false;
      }
    }
  }
  integrate(B, dt) {
    const v = B.v, w = B.w, vp = B.vp, wp = B.wp;
    B.p.x += (v.x + vp.x) * dt;
    B.p.y += (v.y + vp.y) * dt;
    B.p.z += (v.z + vp.z) * dt;
    qIntegrate(B.q, w.x + wp.x, w.y + wp.y, w.z + wp.z, dt);
    vp.x = vp.y = vp.z = wp.x = wp.y = wp.z = 0;
  }
  // the ball's own lane business before contacts: gravity, gutters, bumpers, body english
  ballPre(dt) {
    const b = this.ball, S = this.S, p = b.p, v = b.v;
    if (S.gutter) {
      const gx = S.gutter * (LH + GUT_W / 2);
      p.x += (gx - p.x) * Math.min(1, dt * 14);
      v.x = 0;
      v.y = 0;
      p.y += (BALL_R - 0.11 - p.y) * Math.min(1, dt * 14);
      p.z += v.z * dt;
      qIntegrate(b.q, v.z / BALL_R, 0, 0, dt);
      if (p.z < DECK_END) {
        S.gutter = 0;
        p.x = gx;
      }
      return;
    }
    v.y -= GRAV * dt;
    if (p.z > DECK_END) {
      if (S.english && p.z > HEAD_Z + 0.5) v.x += S.english * dt;
      if (S.bumpers && Math.abs(p.x) > LH - 0.035 && p.z > HEAD_Z + 0.3) {
        const sg = Math.sign(p.x);
        p.x = sg * (LH - 0.035);
        if (v.x * sg > 0) {
          v.x = -v.x * 0.55 - sg * 0.05;
          b.w.z *= 0.4;
          S.onBump && S.onBump();
        }
      } else if (Math.abs(p.x) > LH + 4e-3 && !S.firstImpact) {
        S.gutter = Math.sign(p.x);
        S.early = !S.firstImpact;
        if (S.early && S.onGutter) S.onGutter();
      }
    }
  }
  // run the whole roll with no rendering (bench / tests): returns standing pins (1-based) and the roll's facts
  simulate(maxT = 12) {
    const H = this.H;
    let t = 0, entry = null;
    while (t < maxT) {
      this.step(H);
      t += H;
      const b = this.ball;
      if (!entry && b.p.z < HEAD_Z + BALL_R + 0.0635 && !this.S.gutter) entry = { x: b.p.x, ang: Math.atan2(b.v.x, -b.v.z), mph: Math.hypot(b.v.x, b.v.z) * 2.23694 };
      if (entry && entry.backX === void 0 && b.p.z < HEAD_Z - 3 * RS) entry.backX = b.p.x;
      if (b.p.z < DECK_END - 0.3 && this.deckAsleep() && t - this.S.firstImpact > 1) break;
    }
    this.S.inPlay = false;
    return { up: this.standing().map((i) => i + 1), t, entry, stats: this.stats, gutter: this.S.early };
  }
};
function releaseParams({ power = 0.6, wrist = 0, how = "arm", hand = 1 }) {
  power = clamp(power, 0, 1);
  if (how === "granny") return { mph: 9 + power * 5, rpm: 60 + 60 * power, axis: 12, tilt: 5, hand };
  if (how === "auto") return { mph: 11 + power * 3, rpm: 120, axis: 25, tilt: 10, hand };
  return { mph: 14 + power * 6, rpm: 230 + 210 * power, axis: clamp(42 - hand * wrist * 40, 8, 75), tilt: 14, hand };
}
function launchVectors(x, angle, P) {
  const s = P.mph / 2.23694, dx = Math.sin(angle), dz = -Math.cos(angle), om = P.rpm * 2 * Math.PI / 60;
  const ax = P.axis * Math.PI / 180, ti = P.tilt * Math.PI / 180;
  const ux = dz, uz = -dx;
  const cr = Math.cos(ax) * Math.cos(ti), cs = Math.sin(ax) * Math.cos(ti), ct = Math.sin(ti);
  const wx = om * (cr * ux + cs * -P.hand * dx), wz = om * (cr * uz + cs * -P.hand * dz), wy = om * ct * P.hand;
  return { x, z: START_Z, v: [s * dx, 0, s * dz], w: [wx, wy, wz], hand: P.hand };
}
function rollPath(R, out = null, dt = 1 / 500) {
  var _a;
  let x = R.x, z = (_a = R.z) != null ? _a : START_Z, vx = R.v[0], vz = R.v[2], wx = R.w[0], wz = R.w[2];
  const k = 1 / BALL_M + BALL_R * BALL_R / BALL_I;
  let brk = null, roll = null, minX = x, maxX = x, n = 0;
  while (z > HEAD_Z) {
    const ux = vx + wz * BALL_R, uz = vz - wx * BALL_R, u = Math.hypot(ux, uz), mu = laneMu(x, z), jmax = mu * BALL_M * GRAV * dt;
    if (u > 1e-6) {
      let j = u / k;
      if (j > jmax) j = jmax;
      const jx = -ux / u * j, jz = -uz / u * j;
      vx += jx / BALL_M;
      vz += jz / BALL_M;
      wx += -BALL_R * jz / BALL_I;
      wz += BALL_R * jx / BALL_I;
    }
    x += vx * dt;
    z += vz * dt;
    n++;
    if (out && n % 6 === 0) out.push(x, z);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (Math.abs(x) > LH) return { x: Math.sign(x) * LH, gutter: true, ang: 0, brk };
    if (R.hand !== void 0 ? (R.hand > 0 ? vx < 0 : vx > 0) && !brk : false) brk = { x, z };
    if (!roll && u < 0.05) roll = { x, z };
  }
  return { x, gutter: false, ang: Math.atan2(vx, -vz), brk, roll, mph: Math.hypot(vx, vz) * 2.23694 };
}
function aimLine(x, P, target) {
  const f = (a) => rollPath(launchVectors(x, a, P)).x - target;
  let lo = -0.09, hi = 0.09, flo = f(lo), fhi = f(hi);
  if (flo > 0) return lo;
  if (fhi < 0) return hi;
  for (let i = 0; i < 18; i++) {
    const m = (lo + hi) / 2, fm = f(m);
    if (Math.abs(fm) < 2e-3) return m;
    if (fm < 0) {
      lo = m;
      flo = fm;
    } else {
      hi = m;
      fhi = fm;
    }
  }
  return (lo + hi) / 2;
}
function spareTarget(standing) {
  if (!standing || !standing.length || standing.length === 10) return null;
  const P = standing.map((n) => PIN_SPOTS[n - 1]), front = Math.max(...P.map((p) => p[1])), F = P.filter((p) => p[1] > front - 0.01);
  const fx = F.reduce((s, p) => s + p[0], 0) / F.length, ax = P.reduce((s, p) => s + p[0], 0) / P.length;
  return clamp(0.65 * fx + 0.35 * ax, -LH + 0.03, LH - 0.03);
}
function planRelease({ power, dir = 0, wrist = 0, how = "arm", hand = 1, aimX = 0, assist = 0.35, nominal = { power: 0.6, wrist: 0 }, standing = null }) {
  const P = releaseParams({ power, wrist, how, hand }), Pn = releaseParams({ power: nominal.power, wrist: nominal.wrist, how, hand });
  const k = how === "auto" ? 0 : assist, Ps = { ...P, mph: lerp(Pn.mph, P.mph, k), rpm: lerp(Pn.rpm, P.rpm, k), axis: lerp(Pn.axis, P.axis, k) };
  const sp = spareTarget(standing), x0 = clamp(aimX + hand * 0.13, -LH + 0.12, LH - 0.12), target = (sp != null ? sp : hand * POCKET_X) + (1 - k) * aimX * 0.6;
  const ang = aimLine(x0, Ps, target) + dir * (1 - k);
  return { P, x0, ang, target, R: launchVectors(x0, ang, P) };
}

export {
  LANE_W,
  LH,
  GUT_W,
  LANE_L,
  HEAD_Z,
  DECK_END,
  LANE_TOTAL,
  PIT_Y,
  BACK_Z,
  WALL_X,
  BALL_R,
  BALL_M,
  BALL_RG,
  BALL_I,
  PIN_H,
  PIN_M,
  PS,
  RS,
  PIN_SPOTS,
  BOARD,
  POCKET_X,
  START_Z,
  OIL_LEN,
  MAT,
  PROFILE_IN,
  pinRadiusAt,
  PIN_COM,
  PIN_IXX,
  PIN_IYY,
  PIN_SPH,
  LANE,
  laneMu,
  clamp,
  lerp,
  smooth,
  World,
  releaseParams,
  launchVectors,
  rollPath,
  aimLine,
  spareTarget,
  planRelease,
  bowlphys_exports
};
