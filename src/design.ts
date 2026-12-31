/*
 * Section 08: small animated diagrams, one per design requirement. Schematic, not data.
 * Each runs only while on screen; with reduced motion each shows a single still frame.
 */
import mont from "./data/montage2d.json";
import { svg, reducedMotion, mulberry32 } from "./util";

type Frame = (t: number) => void;
const TEAL = "#2fd1ac", ORANGE = "#e76624", INK = "#fff", DIM = "#94a3b8", FAINT = "rgba(255,255,255,0.16)";
const ease = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const VB = "0 0 260 130";

/* toggles between two states: returns 0..1, holding each state for `hold` seconds */
const flip = (t: number, hold = 2.6, move = 0.9) => {
  const c = (hold + move) * 2, p = t % c;
  return p < hold ? 0 : p < hold + move ? ease((p - hold) / move) : p < 2 * hold + move ? 1 : 1 - ease((p - 2 * hold - move) / move);
};

function headOutline(g: SVGElement, cx: number, cy: number, r: number): void {
  svg("path", { d: `M${cx - 7},${cy - r + 1} L${cx},${cy - r - 8} L${cx + 7},${cy - r + 1}`, fill: "none", stroke: FAINT, "stroke-width": 1.4 }, g);
  svg("ellipse", { cx: cx - r - 2, cy, rx: 4, ry: 9, fill: "none", stroke: FAINT, "stroke-width": 1.4 }, g);
  svg("ellipse", { cx: cx + r + 2, cy, rx: 4, ry: 9, fill: "none", stroke: FAINT, "stroke-width": 1.4 }, g);
  svg("circle", { cx, cy, r, fill: "rgba(255,255,255,0.03)", stroke: FAINT, "stroke-width": 1.4 }, g);
}

/* 1. pace imagery to a beat: jittered onsets blur the average, aligned onsets keep it sharp */
function pace(root: SVGSVGElement, label: HTMLElement | null): Frame {
  const rnd = mulberry32(3);
  const N = 6, X0 = 8, X1 = 160, BEAT = 84, jit = Array.from({ length: N }, () => (rnd() - 0.5) * 64);
  for (const b of [BEAT - 48, BEAT, BEAT + 48]) svg("line", { x1: b, x2: b, y1: 6, y2: 112, stroke: ORANGE, "stroke-width": 1, "stroke-dasharray": "2 3", class: "beat" }, root);
  const rows = Array.from({ length: N }, (_, i) => svg("path", { fill: "none", stroke: DIM, "stroke-width": 1.4, "stroke-linejoin": "round", transform: `translate(0,${14 + i * 17})` }, root));
  svg("line", { x1: 176, x2: 176, y1: 8, y2: 112, stroke: FAINT }, root);
  svg("text", { x: 218, y: 20, "text-anchor": "middle", class: "d-lab" }, root, "average");
  const avg = svg("path", { fill: "rgba(47,209,172,0.15)", stroke: TEAL, "stroke-width": 2, "stroke-linejoin": "round" }, root);
  const beats = root.querySelectorAll<SVGLineElement>(".beat");
  const bump = (x: number, c: number) => Math.exp(-((x - c) ** 2) / 40);
  const K = 33, many = Array.from({ length: K }, (_, k) => (k / (K - 1) - 0.5) * 64);
  return (t) => {
    const p = flip(t);
    const cs = jit.map((j) => BEAT + j * (1 - p));
    rows.forEach((r, i) => {
      let d = "";
      for (let x = X0; x <= X1; x += 2) d += `${x === X0 ? "M" : "L"}${x},${(-bump(x, cs[i]) * 11).toFixed(1)}`;
      r.setAttribute("d", d);
    });
    // the average over many such trials (same jitter range), drawn at half width:
    // jitter spreads it into a low, wide hump; alignment keeps one tall peak
    let d = "M180,96";
    for (let x = 0; x <= 76; x += 2) {
      const sx = X0 + x * 2;
      let v = 0;
      for (let k = 0; k < K; k++) v += bump(sx, BEAT + many[k] * (1 - p));
      v /= K;
      d += `L${180 + x},${(96 - v * 66).toFixed(1)}`;
    }
    avg.setAttribute("d", d + "L256,96Z");
    beats.forEach((b) => (b.style.opacity = String(0.15 + 0.75 * p)));
    if (label) label.textContent = p < 0.5 ? "Self-paced: onsets jitter, the average blurs" : "Paced to a beat: onsets align, the average stays sharp";
  };
}

/* 2. high-density sensors: 8 vs 128 */
function sensors(root: SVGSVGElement): Frame | null {
  const M = mont as { eeg8: number[][]; tol: number[][] };
  ([[65, M.eeg8, "8 channels"], [195, M.tol, "128 channels"]] as const).forEach(([cx, pts, name], k) => {
    const g = svg("g", {}, root);
    headOutline(g, cx, 58, 44);
    pts.forEach((p, i) => {
      const c = svg("circle", { cx: cx + p[0] * 42, cy: 58 + p[1] * 42, r: k ? 2.1 : 3.6, fill: k ? TEAL : ORANGE, class: "pop" }, g);
      c.style.animationDelay = `${(k ? 0.6 : 0) + i * (k ? 0.008 : 0.06)}s`;
    });
    svg("text", { x: cx, y: 124, "text-anchor": "middle", class: "d-lab" }, g, name);
  });
  return null;
}

/* 3. trial order: one fixed order for everyone vs randomised per person */
function order(root: SVGSVGElement, label: HTMLElement | null): Frame {
  const COLS = ["#c084fc", "#fb7185", "#a3e635", "#67e8f9", "#fbbf24", "#94a3b8"];
  const rnd = mulberry32(11);
  const R = 4, C = 12, S = 16, G = 3, X0 = 24, Y0 = 24;
  const base = Array.from({ length: C }, (_, i) => i % COLS.length);
  const perm = (n: number) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const perms = Array.from({ length: R }, () => perm(C));
  const cells: SVGRectElement[][] = [];
  for (let r = 0; r < R; r++) {
    svg("text", { x: X0 - 8, y: Y0 + r * (S + G) + S - 4, "text-anchor": "end", class: "d-lab" }, root, String(r + 1));
    cells.push(base.map((c) => svg("rect", { x: 0, y: 0, width: S, height: S, rx: 3, fill: COLS[c] }, root)));
  }
  svg("text", { x: X0 - 8, y: Y0 + R * (S + G) + 14, "text-anchor": "start", class: "d-lab" }, root, "rows: participants · columns: trials");
  let state = -1;
  return (t) => {
    const s = flip(t, 2.4, 0.01) > 0.5 ? 1 : 0;
    if (s === state) return;
    state = s;
    cells.forEach((row, r) => row.forEach((cell, i) => {
      const slot = s ? perms[r].indexOf(i) : i;
      cell.style.transform = `translate(${X0 + slot * (S + G)}px, ${Y0 + r * (S + G)}px)`;
    }));
    if (label) label.textContent = s ? "Randomised separately for each person" : "One fixed order for everyone";
    // animate moves only after the first layout
    requestAnimationFrame(() => cells.forEach((row) => row.forEach((c) => c.classList.add("mv"))));
  };
}

/* 4. eye and articulatory reference channels, with live traces */
function refs(root: SVGSVGElement): Frame {
  const g = svg("g", {}, root);
  headOutline(g, 52, 66, 40);
  const ch = [[38, 22, ORANGE], [66, 22, ORANGE], [16, 92, "#fbbf24"], [88, 92, "#fbbf24"]] as const;
  ch.forEach(([x, y, c]) => svg("circle", { cx: x, cy: y, r: 3.6, fill: c }, g));
  svg("text", { x: 52, y: 12, "text-anchor": "middle", class: "d-lab" }, g, "eye");
  svg("text", { x: 52, y: 124, "text-anchor": "middle", class: "d-lab" }, g, "jaw and lips");
  svg("text", { x: 116, y: 26, class: "d-lab" }, root, "eye: blinks");
  svg("text", { x: 116, y: 82, class: "d-lab" }, root, "muscle: speech-like bursts");
  const eye = svg("path", { fill: "none", stroke: ORANGE, "stroke-width": 1.6, transform: "translate(0,50)" }, root);
  const mus = svg("path", { fill: "none", stroke: "#fbbf24", "stroke-width": 1.2, transform: "translate(0,106)" }, root);
  const rnd = mulberry32(5), noise = Array.from({ length: 4000 }, () => rnd() - 0.5);
  return (t) => {
    let a = "", b = "";
    for (let x = 116; x <= 256; x += 2) {
      const s = t * 1.6 + (x - 116) / 60;
      const blink = Math.exp(-(((s % 2.7) - 1.3) ** 2) * 22) * 16;
      const burst = (Math.sin(s * 1.9) > 0.35 ? 1 : 0.12) * noise[Math.floor(s * 200) % noise.length] * 22;
      a += `${x === 116 ? "M" : "L"}${x},${(-blink + noise[Math.floor(s * 40) % noise.length] * 2).toFixed(1)}`;
      b += `${x === 116 ? "M" : "L"}${x},${burst.toFixed(1)}`;
    }
    eye.setAttribute("d", a); mus.setAttribute("d", b);
  };
}

/* 5. measure your own sensitivity: inject a known signal into your own noise, run the full analysis */
function inject(root: SVGSVGElement): Frame {
  const rnd = mulberry32(9);
  const noise: number[] = [];
  let v = 0;
  for (let i = 0; i < 3000; i++) { v = v * 0.7 + (rnd() - 0.5); noise.push(v); }
  const rows = [
    { y: 32, name: "known signal", c: TEAL },
    { y: 76, name: "your own noise", c: DIM },
    { y: 118, name: "noise + known signal, through the full analysis", c: INK },
  ];
  const paths = rows.map((r) => {
    svg("text", { x: 6, y: r.y - 21, class: "d-lab" }, root, r.name);
    return svg("path", { fill: "none", stroke: r.c, "stroke-width": r.c === INK ? 1.3 : 1.6, "stroke-linejoin": "round", transform: `translate(0,${r.y})` }, root);
  });
  const sig = (s: number) => { const p = s % 1.6; return -Math.exp(-((p - 0.8) ** 2) * 60) * 13; };
  return (t) => {
    const ds = ["", "", ""];
    for (let x = 6; x <= 254; x += 2) {
      const s = t * 0.8 + x / 110;
      const a = sig(s), n = noise[Math.floor(s * 90) % noise.length] * 7;
      const vals = [a, n, a + n];
      vals.forEach((val, k) => { ds[k] += `${x === 6 ? "M" : "L"}${x},${val.toFixed(1)}`; });
    }
    paths.forEach((p, k) => p.setAttribute("d", ds[k]));
  };
}

export function initDesign(): void {
  const items: Array<[string, (r: SVGSVGElement, l: HTMLElement | null) => Frame | null]> = [
    ["d-pace", pace], ["d-sensors", sensors], ["d-order", order], ["d-refs", refs], ["d-inject", inject],
  ];
  for (const [id, make] of items) {
    const root = document.getElementById(id) as SVGSVGElement | null;
    if (!root) continue;
    root.setAttribute("viewBox", VB);
    const label = document.getElementById(`${id}-lab`);
    const frame = make(root, label);
    if (!frame) { new IntersectionObserver(([e], o) => { if (e.isIntersecting) { root.classList.add("on"); o.disconnect(); } }, { threshold: 0.3 }).observe(root); continue; }
    if (reducedMotion()) { frame(1.3); root.classList.add("on"); continue; }
    let raf = 0, t0 = 0, acc = 0;
    const loop = (now: number) => { if (!t0) t0 = now; frame(acc + (now - t0) / 1000); raf = requestAnimationFrame(loop); };
    frame(0);
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !raf) { root.classList.add("on"); t0 = 0; raf = requestAnimationFrame(loop); }
      else if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; acc += t0 ? (performance.now() - t0) / 1000 : 0; }
    }, { threshold: 0.1 }).observe(root);
  }
}
