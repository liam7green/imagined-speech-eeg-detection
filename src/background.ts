/*
 * Section 01: scrolling background. A sticky diagram changes as each paragraph reaches the
 * middle of the screen. Schematic illustrations, not data.
 */
import mont from "./data/montage2d.json";
import { svg, reducedMotion } from "./util";

type Frame = (t: number) => void;
const TEAL = "#2fd1ac", ORANGE = "#e76624", INK = "#fff", DIM = "#94a3b8", FAINT = "rgba(255,255,255,0.16)";
const CAT = ["#c084fc", "#fb7185", "#a3e635", "#67e8f9", "#fbbf24", "#60a5fa", "#f472b6", "#d4a373"];

function head(g: SVGElement, cx: number, cy: number, r: number): void {
  svg("path", { d: `M${cx - 9},${cy - r + 1} L${cx},${cy - r - 11} L${cx + 9},${cy - r + 1}`, fill: "none", stroke: FAINT, "stroke-width": 1.6 }, g);
  svg("ellipse", { cx: cx - r - 3, cy, rx: 5, ry: 12, fill: "none", stroke: FAINT, "stroke-width": 1.6 }, g);
  svg("ellipse", { cx: cx + r + 3, cy, rx: 5, ry: 12, fill: "none", stroke: FAINT, "stroke-width": 1.6 }, g);
  svg("circle", { cx, cy, r, fill: "rgba(255,255,255,0.03)", stroke: FAINT, "stroke-width": 1.6 }, g);
}

/* step 0: implanted electrodes decode attempted speech; scalp EEG and imagined speech remain open */
function implant(g: SVGGElement): Frame {
  const L = 100, R = 300, CY = 100, HR = 60;
  // 2D fallback, hidden once the three.js heads load (heads.ts: initBackgroundHeads)
  const fb = svg("g", { class: "bg-fallback" }, g);
  head(fb, L, CY, HR); head(fb, R, CY, HR);
  svg("text", { x: L, y: 22, "text-anchor": "middle", class: "bg-t" }, g, "Implanted electrodes");
  svg("text", { x: R, y: 22, "text-anchor": "middle", class: "bg-t" }, g, "Scalp EEG");
  // implanted grid over left speech cortex: dense, on the brain itself
  svg("rect", { x: 56, y: 94, width: 36, height: 28, rx: 5, fill: "rgba(47,209,172,.12)", stroke: TEAL, "stroke-width": 1, "stroke-dasharray": "2 2" }, fb);
  const grid: SVGCircleElement[] = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) grid.push(svg("circle", { cx: 62 + i * 8, cy: 100 + j * 8, r: 2.2, fill: TEAL }, fb));
  // scalp electrodes: a 32-site subset of the 128-channel layout, outside the skull
  (mont as { tol: number[][] }).tol.filter((_, i) => i % 4 === 0).forEach((p) =>
    svg("circle", { cx: R + p[0] * (HR - 4), cy: CY + p[1] * (HR - 4), r: 2.3, fill: DIM }, fb));
  // recorded signals under each head (schematic): strong speech-locked bursts vs weak noisy EEG
  const ty = 203;
  svg("line", { x1: 30, x2: 170, y1: ty, y2: ty, stroke: "rgba(255,255,255,.08)" }, g);
  svg("line", { x1: 230, x2: 370, y1: ty, y2: ty, stroke: "rgba(255,255,255,.08)" }, g);
  const a = svg("path", { fill: "none", stroke: TEAL, "stroke-width": 1.8, "stroke-linejoin": "round" }, g);
  const b = svg("path", { fill: "none", stroke: DIM, "stroke-width": 1.3, "stroke-linejoin": "round" }, g);
  svg("text", { x: L, y: 252, "text-anchor": "middle", class: "bg-t" }, g, "Attempted speech");
  svg("text", { x: L, y: 270, "text-anchor": "middle", class: "bg-s" }, g, "32–62 words per minute");
  svg("text", { x: R, y: 252, "text-anchor": "middle", class: "bg-t" }, g, "Imagined speech");
  svg("text", { x: R, y: 270, "text-anchor": "middle", class: "bg-s" }, g, "an open question");
  const noise = (x: number) => Math.sin(x * 1.7) * 0.5 + Math.sin(x * 3.1 + 1) * 0.3 + Math.sin(x * 7.3 + 2) * 0.25 + Math.sin(x * 12.9) * 0.15;
  return (t) => {
    let da = "", db = "";
    for (let x = 0; x <= 140; x += 1.5) {
      const s = x / 10 + t * 3;
      const burst = Math.max(0, Math.sin(s * 0.55)) ** 2;
      const ya = ty - (Math.sin(s * 5.2) * 15 * burst + noise(s) * 2);
      const yb = ty - noise(s * 1.3 + 4) * 6;
      da += `${x ? "L" : "M"}${(30 + x).toFixed(1)},${ya.toFixed(1)}`;
      db += `${x ? "L" : "M"}${(230 + x).toFixed(1)},${yb.toFixed(1)}`;
    }
    a.setAttribute("d", da); b.setAttribute("d", db);
    const on = Math.max(0, Math.sin((t * 3) * 0.55 / 1));
    grid.forEach((c, i) => c.setAttribute("opacity", String(0.45 + 0.55 * Math.abs(Math.sin(t * 4 + i * 0.7)) * (0.4 + 0.6 * on))));
  };
}

/* step 1: when labels follow time, a test trial can be guessed from its training neighbour */
function leak(g: SVGGElement): Frame {
  const lab = [0, 0, 5, 1, 1, 3, 6, 2, 2, 4, 4, 7, 7, 1, 5, 5, 3, 0, 2, 6];
  const test = [1, 6, 11, 16];
  const nb = [0, 5, 12, 15];                         // neighbour each guess copies
  const S = 16, G = 3, X0 = 10, Y = 80;
  const x = (i: number) => X0 + i * (S + G);
  svg("text", { x: X0, y: 30, class: "bg-lab" }, g, "TRIALS IN PRESENTATION ORDER");
  svg("text", { x: X0, y: 47, class: "bg-s" }, g, "colour = label · outlined = test trial");
  const cells = lab.map((c, i) => svg("rect", { x: x(i), y: Y, width: S, height: S, rx: 3, fill: test.includes(i) ? "#262b35" : CAT[c], stroke: test.includes(i) ? INK : "none", "stroke-width": 1.6 }, g));
  const marks = test.map((i) => svg("text", { x: x(i) + S / 2, y: Y - 8, "text-anchor": "middle", class: "bg-t", opacity: 0 }, g, ""));
  const arc = svg("path", { fill: "none", stroke: INK, "stroke-width": 1.3, opacity: 0 }, g);
  // slow drift
  const DY = 164;
  svg("text", { x: X0, y: DY - 26, class: "bg-lab" }, g, "SLOW DRIFT IN THE EEG");
  const drift = svg("path", { fill: "none", stroke: ORANGE, "stroke-width": 2 }, g);
  let dd = "";
  for (let px = 0; px <= 378; px += 3) dd += `${px ? "L" : "M"}${X0 + px},${(DY + 16 - 14 * Math.sin(px / 70) - 6 * Math.sin(px / 23 + 1)).toFixed(1)}`;
  drift.setAttribute("d", dd);
  svg("line", { x1: X0, x2: 388, y1: DY + 46, y2: DY + 46, stroke: FAINT }, g);
  svg("text", { x: 388, y: DY + 62, "text-anchor": "end", class: "bg-s" }, g, "time in session →");
  const read = svg("text", { x: X0, y: 264, class: "bg-t" }, g, "");
  const read2 = svg("text", { x: X0, y: 282, class: "bg-s" }, g, "Chance is 1 in 8. No speech involved.");
  void read2;
  const STEP = 1.5;
  return (t) => {
    const cyc = test.length * STEP + 1.6, p = t % cyc, k = Math.floor(p / STEP), f = (p % STEP) / STEP;
    let hits = 0, done = 0;
    test.forEach((i, j) => {
      const shown = j < k || (j === k && f > 0.45);
      const ok = lab[nb[j]] === lab[i];
      cells[i].setAttribute("fill", shown ? CAT[lab[nb[j]]] : "#262b35");
      marks[j].textContent = ok ? "✓" : "✗";
      marks[j].setAttribute("fill", ok ? TEAL : "#f08a52");
      marks[j].setAttribute("opacity", shown ? "1" : "0");
      if (shown) { done++; if (ok) hits++; }
    });
    if (k < test.length) {
      const a = x(nb[k]) + S / 2, b = x(test[k]) + S / 2, y = Y + S + 4, h = 16;
      arc.setAttribute("d", `M${a},${y} Q${(a + b) / 2},${y + h * 2} ${b},${y}`);
      arc.setAttribute("opacity", String(Math.min(1, f * 3)));
    } else arc.setAttribute("opacity", "0");
    read.textContent = done ? `Copying a neighbour: ${hits} of ${done} right` : "Guess each test trial from a neighbour…";
  };
}

/* step 2: the datasets, one dot per participant */
function sets(g: SVGGElement): Frame | null {
  const rows = [
    { n: "Chisco", s: "122 ch · Chinese sentences", k: 3, c: "#c084fc" },
    { n: "KaraOne", s: "64 ch · phonemic prompts and words", k: 14, c: "#fb7185" },
    { n: "FEIS", s: "14-ch headset · English phonemes", k: 21, c: "#a3e635" },
    { n: "Thinking Out Loud", s: "128 ch · Spanish direction words", k: 10, c: "#67e8f9" },
    { n: "UGR-MINDVOICE", s: "62 ch · null tests and real noise", k: 15, c: "#64748b" },
  ];
  svg("text", { x: 10, y: 24, class: "bg-lab" }, g, "ONE DOT PER PARTICIPANT");
  rows.forEach((r, i) => {
    const y = 56 + i * 52;
    svg("text", { x: 10, y, class: "bg-t", fill: r.c }, g, r.n);
    svg("text", { x: 390, y, "text-anchor": "end", class: "bg-s" }, g, r.s);
    for (let j = 0; j < r.k; j++) {
      const c = svg("circle", { cx: 16 + j * 17, cy: y + 17, r: 5.5, fill: r.c, class: "bg-pop" }, g);
      c.style.animationDelay = `${i * 0.18 + j * 0.025}s`;
    }
  });
  return null;
}

export function initBackground(): void {
  const wrap = document.getElementById("bg-scrolly");
  const root = document.getElementById("bg-viz") as SVGSVGElement | null;
  if (!wrap || !root) return;
  root.setAttribute("viewBox", "0 0 400 300");
  const makers = [implant, leak, sets];
  const groups = makers.map(() => svg("g", { class: "bg-g" }, root));
  const frames = makers.map((mk, i) => mk(groups[i]));
  const steps = Array.from(wrap.querySelectorAll<HTMLElement>(".sc-step"));
  const rm = reducedMotion();
  const STILL = [3.3, 7, 0];
  let active = -1, raf = 0, t0 = 0, visible = false;
  const show = (i: number) => {
    if (i === active) return;
    active = i;
    groups.forEach((g, k) => g.classList.toggle("on", k === i));
    const viz = root.closest<HTMLElement>(".sc-viz");
    if (viz) viz.dataset.step = String(i);
    steps.forEach((s, k) => s.classList.toggle("on", k === i));
    t0 = 0;
    frames[i]?.(rm ? STILL[i] : 0);
  };
  frames.forEach((f, i) => f?.(STILL[i]));
  show(0);
  const tick = (now: number) => {
    if (!t0) t0 = now;
    frames[active]?.((now - t0) / 1000);
    raf = visible ? requestAnimationFrame(tick) : 0;
  };
  if (!rm) new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(tick);
  }).observe(root);
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) show(steps.indexOf(en.target as HTMLElement));
  }, { rootMargin: matchMedia("(max-width: 860px)").matches ? "-66% 0px -33% 0px" : "-52% 0px -47% 0px" });
  steps.forEach((s) => io.observe(s));
}
