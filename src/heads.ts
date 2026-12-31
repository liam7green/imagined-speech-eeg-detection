/*
 * 3D point-cloud heads (three.js).
 *
 * Geometry: 5,200 points sampled from the fsaverage scalp surface shipped with MNE-Python, and
 * electrode sites from each dataset's montage (Chisco: the 122 named channels in its EDF headers;
 * KaraOne: 64-channel Quik-Cap names; FEIS: the 14-channel consumer headset; Thinking Out Loud:
 * BioSemi 128; EEG-8: the paper's eight-channel subset), placed with MNE's standard positions and
 * snapped to the scalp. Built by a one-off script into src/data/head.json.
 *
 *  initHeroHead()   - the hero: one head that assembles, then shows each dataset's electrodes in turn
 *  initDatasetRow() - section 01: four heads, one per dataset, that merge into one as you scroll
 */
import * as THREE from "three";
import head from "./data/head.json";
import { reducedMotion } from "./util";

type MontageKey = "chisco" | "karaone" | "feis" | "tol" | "eeg8";
const H = head as { scalp: number[]; montages: Record<MontageKey, number[][]> };

export const DATASETS: Array<{ key: MontageKey; name: string; color: string; channels: string; detail: string }> = [
  { key: "chisco", name: "Chisco", color: "#c084fc", channels: "122 EEG channels", detail: "Chinese sentences, read then imagined" },
  { key: "karaone", name: "KaraOne", color: "#fb7185", channels: "64 EEG channels", detail: "Phonemic prompts and words" },
  { key: "feis", name: "FEIS", color: "#a3e635", channels: "14 channels, consumer headset", detail: "English phonemes" },
  { key: "tol", name: "Thinking Out Loud", color: "#67e8f9", channels: "128 EEG channels", detail: "Spanish direction words" },
];

/* MRI frame (x right, y anterior, z superior) -> three.js (x right, y up, z toward the face) */
const toThree = (x: number, y: number, z: number) => new THREE.Vector3(x, z, y);

const SCALP = (() => {
  const s = H.scalp, n = s.length / 3, out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const v = toThree(s[i * 3], s[i * 3 + 1], s[i * 3 + 2]);
    out[i * 3] = v.x; out[i * 3 + 1] = v.y; out[i * 3 + 2] = v.z;
  }
  return out;
})();

/* ---------- shaders ---------- */
const SCALP_VERT = /* glsl */ `
  attribute float aRand;
  attribute vec3 aStart;
  attribute vec3 aOffset;
  uniform float uSize, uPR, uTime, uAssemble, uDissolve, uRef;
  varying float vAlpha;
  void main() {
    float t = clamp((uAssemble - aRand * 0.55) / 0.45, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 dir = normalize(position + vec3(1e-4));
    vec3 p = mix(aStart, position, t) + aOffset;
    p += dir * 0.006 * sin(uTime * 1.1 + aRand * 60.0);
    float dz = smoothstep(aRand * 0.7, aRand * 0.7 + 0.3, uDissolve);
    p += dir * dz * (0.15 + 0.35 * aRand);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPR * (uRef / -mv.z) * mix(0.6, 1.35, fract(aRand * 7.31));
    vec3 nv = normalize(normalMatrix * dir);
    float rim = pow(1.0 - abs(nv.z), 1.5) * 0.8;
    vAlpha = (mix(0.28, 0.9, smoothstep(-0.35, 0.65, nv.z)) + rim) * t * (1.0 - dz);
  }`;
const SCALP_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.1, d);
    gl_FragColor = vec4(uColor, a * vAlpha * uOpacity);
  }`;
const ELEC_VERT = /* glsl */ `
  attribute float aOrder;
  attribute vec3 aOffset;
  uniform float uSize, uPR, uReveal, uFade, uTime, uRef;
  varying float vAlpha;
  varying float vPop;
  void main() {
    float r = clamp((uReveal - aOrder * 0.65) / 0.35, 0.0, 1.0);
    float pop = r < 1.0 ? r * (1.0 + 0.6 * sin(r * 3.14159)) : 1.0;
    vec4 mv = modelViewMatrix * vec4(position + aOffset, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPR * (uRef / -mv.z) * pop;
    vec3 nv = normalize(normalMatrix * normalize(position));
    vAlpha = mix(0.12, 1.0, smoothstep(-0.25, 0.5, nv.z)) * step(0.001, r) * (1.0 - uFade);
    vPop = 0.85 + 0.15 * sin(uTime * 2.0 + aOrder * 20.0);
  }`;
const ELEC_FRAG = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  varying float vPop;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = smoothstep(0.2, 0.1, d);
    float halo = smoothstep(0.5, 0.18, d) * 0.28 * vPop;
    vec3 c = mix(uColor, vec3(1.0), core * 0.35);
    gl_FragColor = vec4(c, (core + halo) * vAlpha);
  }`;

/* a set of points that can be displaced: rest positions plus a per-point offset and velocity */
interface Body { rest: Float32Array; off: THREE.BufferAttribute; vel: Float32Array; mass: Float32Array }
interface HeadObj {
  group: THREE.Group;
  scalp: THREE.ShaderMaterial;
  elec: Partial<Record<MontageKey, THREE.ShaderMaterial>>;
  bodies: Body[];
}
const makeBody = (g: THREE.BufferGeometry, rest: Float32Array): Body => {
  const n = rest.length / 3;
  const off = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage);
  g.setAttribute("aOffset", off);
  const mass = new Float32Array(n);
  for (let i = 0; i < n; i++) mass[i] = 0.55 + 0.9 * Math.random();
  return { rest, off, vel: new Float32Array(n * 3), mass };
};

function makeHead(montages: MontageKey[], colors: Partial<Record<MontageKey, string>>, pr: number, scalpSize: number, elecSize: number): HeadObj {
  const group = new THREE.Group();
  const n = SCALP.length / 3;
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(SCALP, 3));
  const rand = new Float32Array(n), start = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    rand[i] = Math.random();
    const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1), r = 2.2 + Math.random() * 1.8;
    start[i * 3] = r * Math.sin(ph) * Math.cos(th); start[i * 3 + 1] = r * Math.cos(ph); start[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
  }
  g.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
  g.setAttribute("aStart", new THREE.BufferAttribute(start, 3));
  const bodies: Body[] = [makeBody(g, SCALP)];
  const scalp = new THREE.ShaderMaterial({
    vertexShader: SCALP_VERT, fragmentShader: SCALP_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uRef: { value: 1 }, uSize: { value: scalpSize }, uPR: { value: pr }, uTime: { value: 0 }, uAssemble: { value: 1 }, uDissolve: { value: 0 }, uColor: { value: new THREE.Color("#c6cbd3") }, uOpacity: { value: 1.0 } },
  });
  group.add(new THREE.Points(g, scalp));
  const elec: HeadObj["elec"] = {};
  for (const key of montages) {
    const pts = H.montages[key];
    const pos = new Float32Array(pts.length * 3), order = new Float32Array(pts.length);
    pts.forEach((p, i) => {
      const v = toThree(p[0], p[1], p[2]);
      pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z;
    });
    // reveal front to back
    const zs = pts.map((p) => p[1]);
    const zmin = Math.min(...zs), zmax = Math.max(...zs);
    pts.forEach((p, i) => { order[i] = 1 - (p[1] - zmin) / (zmax - zmin + 1e-6); });
    const eg = new THREE.BufferGeometry();
    eg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    eg.setAttribute("aOrder", new THREE.BufferAttribute(order, 1));
    bodies.push(makeBody(eg, pos));
    const m = new THREE.ShaderMaterial({
      vertexShader: ELEC_VERT, fragmentShader: ELEC_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uRef: { value: 1 }, uSize: { value: elecSize }, uPR: { value: pr }, uReveal: { value: 0 }, uFade: { value: 0 }, uTime: { value: 0 }, uColor: { value: new THREE.Color(colors[key] || "#ffffff") } },
    });
    group.add(new THREE.Points(eg, m));
    elec[key] = m;
  }
  return { group, scalp, elec, bodies };
}

function setRef(h: HeadObj, ref: number): void {
  h.scalp.uniforms.uRef.value = ref;
  for (const m of Object.values(h.elec)) if (m) m.uniforms.uRef.value = ref;
}

function makeRenderer(canvas: HTMLCanvasElement): THREE.WebGLRenderer | null {
  try {
    const r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "low-power" });
    r.setClearColor(0x000000, 0);
    return r;
  } catch {
    return null;
  }
}

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };

function setCamera(cam: THREE.PerspectiveCamera, azDeg: number, elDeg: number, dist: number, target = new THREE.Vector3(0, 0.02, 0)) {
  const az = (azDeg * Math.PI) / 180, el = (elDeg * Math.PI) / 180;
  cam.position.set(target.x + dist * Math.sin(az) * Math.cos(el), target.y + dist * Math.sin(el), target.z + dist * Math.cos(az) * Math.cos(el));
  cam.lookAt(target);
}

/* ===================== hero ===================== */
export function initHeroHead(): void {
  const canvas = document.getElementById("hero-canvas") as HTMLCanvasElement | null;
  const cap = document.getElementById("hero-caption");
  if (!canvas) return;
  const renderer = makeRenderer(canvas);
  if (!renderer) { canvas.closest(".hero")?.classList.add("no-gl"); return; }
  const pr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(pr);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  const colors = Object.fromEntries(DATASETS.map((d) => [d.key, d.color])) as Record<MontageKey, string>;
  const order: MontageKey[] = ["tol", "chisco", "karaone", "feis"];
  const h = makeHead(order, colors, pr, 2.8, 12.5);
  setRef(h, 5.4);
  scene.add(h.group);

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    cam.aspect = r.width / Math.max(1, r.height);
    cam.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(canvas);

  const phys = particlePhysics(h, cam, canvas);

  const ASSEMBLE = 1.4, SLOT = 2.4, REVEAL = 0.55, FADE = 0.35;
  const label = (k: MontageKey) => { const d = DATASETS.find((x) => x.key === k)!; return `${d.name} · ${d.channels}`; };
  let lastSlot = -1;
  const setCap = (txt: string, color: string) => {
    if (!cap) return;
    cap.classList.add("out");
    window.setTimeout(() => { cap.textContent = txt; cap.style.color = color; cap.classList.remove("out"); }, 180);
  };

  const frame = (t: number) => {
    h.scalp.uniforms.uTime.value = t;
    h.scalp.uniforms.uAssemble.value = smooth(t / ASSEMBLE) * 1.0;
    const tc = t - ASSEMBLE * 0.8;
    const slot = tc < 0 ? -1 : Math.floor(tc / SLOT);
    const local = tc - slot * SLOT;
    order.forEach((k, i) => {
      const m = h.elec[k]!;
      m.uniforms.uTime.value = t;
      const on = slot >= 0 && slot % order.length === i;
      m.uniforms.uReveal.value = on ? smooth(local / REVEAL) : 0;
      m.uniforms.uFade.value = on ? smooth((local - (SLOT - FADE)) / FADE) : 1;
    });
    if (slot !== lastSlot && slot >= 0) {
      const k = order[slot % order.length];
      setCap(label(k), colors[k]);
      lastSlot = slot;
    }
    const az = -84 + 14 * Math.sin((t * 2 * Math.PI) / 8);
    const el = 10 + 5 * Math.sin((t * 2 * Math.PI) / 11);
    setCamera(cam, az, el, 5.4);
    cam.updateMatrixWorld();
    phys.step(t);
    renderer.render(scene, cam);
  };

  if (reducedMotion()) {
    h.scalp.uniforms.uAssemble.value = 1;
    h.elec.tol!.uniforms.uReveal.value = 1; h.elec.tol!.uniforms.uFade.value = 0;
    order.slice(1).forEach((k) => (h.elec[k]!.uniforms.uFade.value = 1));
    if (cap) { cap.textContent = label("tol"); cap.style.color = colors.tol; }
    setCamera(cam, -84, 10, 5.4); renderer.render(scene, cam);
    new ResizeObserver(() => renderer.render(scene, cam)).observe(canvas);
    return;
  }
  runWhileVisible(canvas, frame);
}

/* ===================== section 01: four heads merge into one ===================== */
export function initDatasetRow(): void {
  const wrap = document.getElementById("datasets-merge");
  const canvas = document.getElementById("row-canvas") as HTMLCanvasElement | null;
  const caps = Array.from(document.querySelectorAll<HTMLElement>("#row-captions .rc"));
  const after = document.getElementById("merge-after");
  if (!wrap || !canvas) return;
  // the page starts in the static (no-WebGL) layout; switch to the scroll scene only once WebGL works
  const renderer = makeRenderer(canvas);
  if (!renderer) return;
  const still = reducedMotion();
  wrap.classList.remove("no-gl");
  wrap.classList.toggle("static", still);
  const pr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(pr);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(24, 1, 0.1, 80);
  const heads = DATASETS.map((d) => {
    const h = makeHead([d.key], { [d.key]: d.color }, pr, 1.9, 9);
    scene.add(h.group);
    return h;
  });
  let narrow = false, W = 1, Hh = 1, dist = 10;
  const slots: THREE.Vector3[] = [];
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    W = r.width; Hh = r.height;
    renderer.setSize(W, Hh, false);
    cam.aspect = W / Math.max(1, Hh);
    narrow = W < 720;
    slots.length = 0;
    if (narrow) {
      [[-1.2, 1.95], [1.2, 1.95], [-1.2, -0.85], [1.2, -0.85]].forEach(([x, y]) => slots.push(new THREE.Vector3(x, y, 0)));
    } else {
      [-3.9, -1.3, 1.3, 3.9].forEach((x) => slots.push(new THREE.Vector3(x, 0.6, 0)));
    }
    const vfov = (cam.fov * Math.PI) / 180;
    const needW = narrow ? 5.2 : 10.6, needH = narrow ? 7.6 : 3.4;
    const dW = needW / 2 / (Math.tan(vfov / 2) * cam.aspect), dH = needH / 2 / Math.tan(vfov / 2);
    dist = Math.max(dW, dH);
    cam.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(canvas);

  const progress = () => {
    const r = wrap.getBoundingClientRect();
    const span = r.height - window.innerHeight;
    return clamp(-r.top / Math.max(1, span));
  };

  const project = (v: THREE.Vector3) => {
    const p = v.clone().project(cam);
    return { x: (p.x * 0.5 + 0.5) * W, y: (-p.y * 0.5 + 0.5) * Hh };
  };

  // head extent, for placing its top and centre on screen
  let yTop = -Infinity, yBot = Infinity;
  for (let i = 1; i < SCALP.length; i += 3) { yTop = Math.max(yTop, SCALP[i]); yBot = Math.min(yBot, SCALP[i]); }
  const stage = canvas.parentElement as HTMLElement;

  /* Each head starts assembling when its top reaches the bottom of the viewport and is complete
     when its centre reaches the middle (or, if it never gets that high, when the stage pins). */
  const appearOf = (i: number) => {
    if (still) return 1;
    const vh = window.innerHeight;
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    const s = slots[i];
    const lTop = project(new THREE.Vector3(s.x, s.y + yTop, s.z)).y;
    const lMid = project(new THREE.Vector3(s.x, s.y + (yTop + yBot) / 2, s.z)).y;
    const start = vh - lTop, end = Math.max(vh / 2 - lMid, top);
    const y = canvas.getBoundingClientRect().top;
    return smooth((start - y) / Math.max(1, start - end));
  };

  const frame = (t: number) => {
    // phases: heads assemble while scrolling into view, merge .2-.55, closing text .55-.7
    const p = still ? 1 : progress();
    if (still) t = 0;
    const merge = smooth((p - 0.2) / 0.35);
    setCamera(cam, 0, 4, dist, new THREE.Vector3(0, 0.1, 0));
    cam.updateMatrixWorld();
    const appears = heads.map((_, i) => appearOf(i));
    heads.forEach((h, i) => {
      const s = slots[i];
      const target = new THREE.Vector3(0, narrow ? 1.1 : 0.6, 0);
      h.group.position.lerpVectors(s, target, merge);
      const sc = 1 + merge * (narrow ? 0.75 : 0.45);
      h.group.scale.setScalar(sc);
      setRef(h, dist * sc);
      h.group.rotation.y = (-0.95 + 0.2 * Math.sin(t * 0.35 + i * 0.8) + p * 0.5) * (1 - merge) + merge * (-1.1 + 0.25 * Math.sin(t * 0.3));
      h.group.rotation.x = 0.12;
      h.scalp.uniforms.uTime.value = t;
      h.scalp.uniforms.uAssemble.value = appears[i];
      // when merged, four overlaid heads would quadruple brightness: keep one at full, fade the rest
      h.scalp.uniforms.uOpacity.value = i === 3 ? 1 : 1 - merge;
      const m = h.elec[DATASETS[i].key]!;
      m.uniforms.uTime.value = t;
      // electrodes stay lit through the merge, so the merged head carries all four layouts
      m.uniforms.uReveal.value = smooth((appears[i] - 0.45) / 0.55);
      m.uniforms.uFade.value = 0;
    });
    renderer.render(scene, cam);
    // captions follow their heads, then fade as the heads merge
    caps.forEach((c, i) => {
      const below = heads[i].group.position.clone().add(new THREE.Vector3(0, -1.05 * heads[i].group.scale.x, 0));
      const q = project(below);
      if (still) return; // static layout: captions sit in a grid below the canvas
      c.style.transform = `translate(${q.x}px, ${q.y}px) translate(-50%, 0)`;
      c.style.opacity = String(appears[i] * (1 - smooth(merge * 2.2)));
    });
    if (after && !still) {
      const a = smooth((p - 0.55) / 0.15);
      after.style.opacity = String(a);
      after.style.transform = `translateY(${(1 - a) * 16}px)`;
    }
  };
  if (still) {
    frame(0);
    new ResizeObserver(() => frame(0)).observe(canvas);
    return;
  }
  runWhileVisible(canvas, frame);
}

/*
 * Cursor physics for the hero head. Each point has an offset from its rest position, a velocity and
 * a mass. The cursor pushes nearby points away (in screen space) and drags them along its motion;
 * a click sends out a shock wave. Springs pull every point home, underdamped so it wobbles.
 */
function particlePhysics(h: HeadObj, cam: THREE.PerspectiveCamera, canvas: HTMLCanvasElement) {
  // the cursor clears a hole about 35 px across; springs are underdamped so points wobble back
  const R = 58, PUSH = 3, DRAG = 0.12, K = 0.012, DAMP = 0.87; // px, px/frame^2, -, 1/frame^2, per frame
  const BURST_R = 180, BURST = 18;
  const ptr = { x: 0, y: 0, px: 0, py: 0, vx: 0, vy: 0, on: false, burst: false };
  const local = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  window.addEventListener("pointermove", (e) => { [ptr.x, ptr.y] = local(e); if (!ptr.on) { ptr.px = ptr.x; ptr.py = ptr.y; } ptr.on = true; });
  canvas.addEventListener("pointerdown", (e) => { [ptr.x, ptr.y] = local(e); ptr.burst = true; ptr.on = true; });
  const off = () => { ptr.on = false; };
  document.documentElement.addEventListener("pointerleave", off);
  window.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") off(); });
  window.addEventListener("pointercancel", off);
  canvas.style.cursor = "crosshair";

  const vp = new THREE.Matrix4();
  let last = 0, asleep = true;
  const step = (t: number) => {
    const dt = last ? Math.min(3, Math.max(0.25, (t - last) * 60)) : 1; // frames elapsed, 60 fps = 1
    last = t;
    const r = canvas.getBoundingClientRect(), W = r.width, H = r.height;
    ptr.vx += ((ptr.x - ptr.px) / dt - ptr.vx) * 0.5; ptr.vy += ((ptr.y - ptr.py) / dt - ptr.vy) * 0.5;
    ptr.px = ptr.x; ptr.py = ptr.y;
    const near = ptr.on && ptr.x > -R && ptr.y > -R && ptr.x < W + R && ptr.y < H + R;
    const burst = ptr.burst; ptr.burst = false;
    if (asleep && !near && !burst) return;
    vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    const e = vp.elements, m = cam.matrixWorld.elements;
    const rx = m[0], ry = m[1], rz = m[2], ux = m[4], uy = m[5], uz = m[6];
    const pxPerUnit = H / (2 * Math.tan((cam.fov * Math.PI) / 360)); // pixels per world unit at depth 1
    const kdt = K * dt, damp = Math.pow(DAMP, dt);
    let energy = 0;
    for (const b of h.bodies) {
      const rest = b.rest, o = b.off.array as Float32Array, v = b.vel, n = rest.length / 3;
      for (let i = 0; i < n; i++) {
        const j = i * 3;
        const x = rest[j] + o[j], y = rest[j + 1] + o[j + 1], z = rest[j + 2] + o[j + 2];
        let fx = 0, fy = 0;
        if (near || burst) {
          const cx = e[0] * x + e[4] * y + e[8] * z + e[12], cy = e[1] * x + e[5] * y + e[9] * z + e[13], cw = e[3] * x + e[7] * y + e[11] * z + e[15];
          const sx = (cx / cw * 0.5 + 0.5) * W, sy = (-cy / cw * 0.5 + 0.5) * H;
          const dx = sx - ptr.x, dy = sy - ptr.y, d2 = dx * dx + dy * dy;
          if (near && d2 < R * R) {
            const d = Math.sqrt(d2) + 1e-3, f = 1 - d / R;
            fx += (dx / d) * f * PUSH * dt + ptr.vx * f * DRAG;
            fy += (dy / d) * f * PUSH * dt + ptr.vy * f * DRAG;
          }
          if (burst && d2 < BURST_R * BURST_R) {
            const d = Math.sqrt(d2) + 1e-3, f = 1 - d / BURST_R;
            fx += (dx / d) * f * BURST; fy += (dy / d) * f * BURST;
          }
          if (fx || fy) {
            const s = cw / pxPerUnit / b.mass[i]; // screen px -> world units at this depth
            fx *= s; fy *= s;
          }
        }
        // screen x -> camera right, screen y (down) -> camera up
        v[j] += rx * fx - ux * fy - o[j] * kdt;
        v[j + 1] += ry * fx - uy * fy - o[j + 1] * kdt;
        v[j + 2] += rz * fx - uz * fy - o[j + 2] * kdt;
        v[j] *= damp; v[j + 1] *= damp; v[j + 2] *= damp;
        o[j] += v[j] * dt; o[j + 1] += v[j + 1] * dt; o[j + 2] += v[j + 2] * dt;
        energy += Math.abs(o[j]) + Math.abs(o[j + 1]) + Math.abs(o[j + 2]) + Math.abs(v[j]) + Math.abs(v[j + 1]) + Math.abs(v[j + 2]);
      }
      b.off.needsUpdate = true;
    }
    asleep = !near && energy < 1e-3;
    if (asleep) for (const b of h.bodies) { (b.off.array as Float32Array).fill(0); b.vel.fill(0); b.off.needsUpdate = true; }
  };
  return { step };
}

/* render loop that pauses off-screen and in hidden tabs */
function runWhileVisible(canvas: HTMLCanvasElement, frame: (t: number) => void): void {
  let raf = 0, running = false, t0 = performance.now(), paused = 0, pauseAt = 0;
  const loop = (now: number) => { frame((now - t0 - paused) / 1000); raf = requestAnimationFrame(loop); };
  const start = () => { if (running) return; running = true; if (pauseAt) paused += performance.now() - pauseAt; raf = requestAnimationFrame(loop); };
  const stop = () => { if (!running) return; running = false; pauseAt = performance.now(); cancelAnimationFrame(raf); };
  let onscreen = false;
  new IntersectionObserver((es) => { for (const e of es) { onscreen = e.isIntersecting; (onscreen && !document.hidden ? start : stop)(); } }).observe(canvas);
  document.addEventListener("visibilitychange", () => (document.hidden || !onscreen ? stop() : start()));
  frame(0);
}

/* ===================== section 01 background: implanted grid vs scalp EEG ===================== */
const FIRE_VERT = /* glsl */ `
  attribute vec2 aUV;
  attribute float aPhase;
  uniform float uSize, uPR, uTime, uRef, uMode;
  varying float vI;
  varying float vFace;
  // speech-like bursts: on for ~1 s, off for ~0.6 s
  float burst(float t) { float s = sin(t * 3.9); return smoothstep(0.0, 0.5, s) * smoothstep(0.0, 0.25, sin(t * 1.3 + 0.6) + 0.4); }
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float i;
    if (uMode < 0.5) {
      // implanted grid: strong, local, structured activity that travels across the array
      float w = 0.5 + 0.5 * sin(9.0 * dot(aUV, vec2(0.8, 0.6)) - uTime * 7.0 + aPhase * 0.6);
      float spot = exp(-dot(aUV - vec2(0.15 * sin(uTime * 0.9), 0.15 * cos(uTime * 1.1)), aUV - vec2(0.15 * sin(uTime * 0.9), 0.15 * cos(uTime * 1.1))) * 4.0);
      i = 0.1 + 0.9 * burst(uTime) * w * (0.35 + 0.65 * spot);
    } else {
      // scalp electrodes: weak, noisy, smeared; the same bursts arrive only as a faint wash
      float n = 0.5 + 0.5 * sin(uTime * 11.0 + aPhase * 17.0) * sin(uTime * 7.3 + aPhase * 5.0);
      i = 0.18 + 0.2 * n + 0.16 * burst(uTime - 0.05);
    }
    vI = i;
    vec3 nv = normalize(normalMatrix * normalize(position));
    vFace = mix(0.25, 1.0, smoothstep(-0.3, 0.5, nv.z));
    gl_PointSize = uSize * uPR * (uRef / -mv.z) * (uMode < 0.5 ? 0.55 + 0.75 * i : 1.0);
  }`;
const FIRE_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uMode;
  varying float vI;
  varying float vFace;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    if (uMode < 0.5) {
      float core = smoothstep(0.3, 0.12, d);
      float halo = smoothstep(0.5, 0.2, d) * 0.5 * vI;
      vec3 c = mix(uColor, vec3(1.0), core * vI * 0.55);
      gl_FragColor = vec4(c, (core * (0.55 + 0.45 * vI) + halo) * vFace);
    } else {
      // electrode cup: a ring with a dim fill that flickers
      float ring = smoothstep(0.5, 0.42, d) * smoothstep(0.26, 0.34, d);
      float fill = smoothstep(0.32, 0.2, d) * vI;
      gl_FragColor = vec4(uColor, (ring * 0.75 + fill) * vFace);
    }
  }`;

function firePoints(pos: Float32Array, uv: Float32Array, color: string, size: number, mode: number, pr: number): THREE.Points {
  const n = pos.length / 3, g = new THREE.BufferGeometry(), ph = new Float32Array(n);
  for (let i = 0; i < n; i++) ph[i] = Math.random() * 6.283;
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aUV", new THREE.BufferAttribute(uv, 2));
  g.setAttribute("aPhase", new THREE.BufferAttribute(ph, 1));
  const m = new THREE.ShaderMaterial({
    vertexShader: FIRE_VERT, fragmentShader: FIRE_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uSize: { value: size }, uPR: { value: pr }, uTime: { value: 0 }, uRef: { value: 1 }, uMode: { value: mode }, uColor: { value: new THREE.Color(color) } },
  });
  return new THREE.Points(g, m);
}

/* scalp radius along a direction (three.js frame), from the nearest scalp points */
function scalpRadius(d: THREE.Vector3): number {
  let sum = 0, k = 0;
  for (let i = 0; i < SCALP.length; i += 3) {
    const v = new THREE.Vector3(SCALP[i], SCALP[i + 1], SCALP[i + 2]);
    const L = v.length();
    if (v.dot(d) / L > 0.985) { sum += L; k++; }
  }
  return k ? sum / k : 0.8;
}

export function initBackgroundHeads(): void {
  const canvas = document.getElementById("bg-canvas") as HTMLCanvasElement | null;
  if (!canvas) return;
  const renderer = makeRenderer(canvas);
  if (!renderer) return;
  canvas.closest(".sc-viz")?.classList.add("gl");
  const pr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(pr);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(26, 4 / 3, 0.1, 50);

  // implanted array: a 10 x 10 grid (schematic of a high-density speech-neuroprosthesis array) on the left
  // speech motor cortex, just inside the scalp
  const c0 = new THREE.Vector3(-1, 0.03, 0.4).normalize();
  const u = new THREE.Vector3().crossVectors(c0, new THREE.Vector3(0, 1, 0)).normalize();
  const v = new THREE.Vector3().crossVectors(u, c0).normalize();
  const G = 10, SP = 0.072, ip = new Float32Array(G * G * 3), iuv = new Float32Array(G * G * 2);
  for (let a = 0; a < G; a++) for (let b = 0; b < G; b++) {
    const k = a * G + b, du = (a - (G - 1) / 2) * SP, dv = (b - (G - 1) / 2) * SP;
    const d = c0.clone().addScaledVector(u, du).addScaledVector(v, dv).normalize();
    const p = d.multiplyScalar(scalpRadius(d) * 0.97);
    ip.set([p.x, p.y, p.z], k * 3);
    iuv.set([(a / (G - 1)) * 2 - 1, (b / (G - 1)) * 2 - 1], k * 2);
  }
  // scalp EEG: the 64-channel cap
  const mp = H.montages.karaone, ep = new Float32Array(mp.length * 3), euv = new Float32Array(mp.length * 2);
  mp.forEach((q, i) => { const w = toThree(q[0], q[1], q[2]); ep.set([w.x, w.y, w.z], i * 3); });

  const left = makeHead([], {}, pr, 2.0, 0), right = makeHead([], {}, pr, 2.0, 0);
  const implant = firePoints(ip, iuv, "#2fd1ac", 6.5, 0, pr);
  const eeg = firePoints(ep, euv, "#2fd1ac", 9, 1, pr);
  left.group.add(implant); right.group.add(eeg);
  const X = 1.32, ROT = Math.PI / 2 - 0.28; // left side toward the viewer, turned slightly to the face
  left.group.position.set(-X, 0, 0); right.group.position.set(X, 0, 0);
  left.group.rotation.y = ROT; right.group.rotation.y = ROT;
  left.scalp.uniforms.uOpacity.value = 0.5; right.scalp.uniforms.uOpacity.value = 0.5;
  scene.add(left.group, right.group);
  const mats = [implant.material, eeg.material] as THREE.ShaderMaterial[];

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    cam.aspect = r.width / Math.max(1, r.height);
    const vfov = (cam.fov * Math.PI) / 180;
    const dist = Math.max(5.0 / 2 / (Math.tan(vfov / 2) * cam.aspect), 3.6 / 2 / Math.tan(vfov / 2));
    // heads sit in the upper band, between the titles and the signal traces
    cam.position.set(0, -0.71, dist);
    cam.lookAt(0, -0.71, 0);
    cam.updateProjectionMatrix();
    setRef(left, dist); setRef(right, dist);
    mats.forEach((m) => (m.uniforms.uRef.value = dist));
  };
  resize();
  new ResizeObserver(resize).observe(canvas);
  const frame = (t: number) => {
    left.scalp.uniforms.uTime.value = t; right.scalp.uniforms.uTime.value = t;
    mats.forEach((m) => (m.uniforms.uTime.value = t));
    renderer.render(scene, cam);
  };
  if (reducedMotion()) { frame(0.5); new ResizeObserver(() => frame(0.5)).observe(canvas); return; }
  runWhileVisible(canvas, frame);
}
