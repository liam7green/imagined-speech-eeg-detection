/*
 * Section 05 visuals for FEIS and Thinking Out Loud (OpenNeuro ds003626): one picture each.
 * FEIS: measured scores from the paper (Section 3.6).
 * ds003626: event times and peak latencies are measured; the waveform shape is schematic.
 */
import { svg, responsive, onceInView, bindTip } from "./util";

const ORANGE = "#e76624";

/* ---------- FEIS: a predictor that ignores the EEG scores almost as well as the decoder ---------- */
// Imagined phonemes, contiguous five-fold evaluation (paper, Section 3.6 / Table 2).
export function feisRef(): void {
  const root = document.getElementById("feis-ref") as SVGSVGElement | null;
  if (!root) return;
  const rows = [
    { name: "Phoneme decoder", ref: "scored against the training-fold prior", v: 0.035, c: "#94a3b8", lab: "0.035",
      tip: "<b>Decoder vs training-fold prior: 0.035 bits/trial</b>16-class Riemannian decoder, imagery window, contiguous five-fold evaluation." },
    { name: "Flat predictor, no EEG", ref: "same reference", v: 0.033, c: ORANGE, lab: "0.033",
      tip: "<b>Flat predictor vs training-fold prior: +0.033 bits/trial</b>Ignores the EEG entirely. Scores above zero in every trial stage (+0.014 to +0.050), rest included." },
    { name: "Phoneme decoder", ref: "scored against a fair reference", v: 0.0019, lo: -0.007, hi: 0.016, c: "#2fd1ac", lab: "+0.002",
      tip: "<b>Decoder vs minimum reference: +0.0019 bits/trial</b>95% CI −0.007 to 0.016; permutation p = 0.50." },
  ];
  responsive(root, (W) => {
    const narrow = W < 560;
    const lw = narrow ? 0 : 230, r = 46, D0 = -0.01, D1 = 0.04;
    const X = (v: number) => lw + ((v - D0) / (D1 - D0)) * (W - lw - r);
    const rh = narrow ? 64 : 54, top = 6, bh = 18;
    const axY = top + rows.length * rh + 4;
    for (let t = -0.01; t <= 0.0401; t += 0.01) {
      const x = X(t);
      const stroke = Math.abs(t) < 1e-9 ? "rgba(255,255,255,.45)" : "rgba(255,255,255,.07)";
      // on narrow screens the labels sit above each bar, so gridlines stop short of them
      if (narrow) rows.forEach((_, i) => svg("line", { x1: x, x2: x, y1: top + i * rh + 37, y2: top + (i + 1) * rh + (i === rows.length - 1 ? 4 : 0), stroke }, root));
      else svg("line", { x1: x, x2: x, y1: top, y2: axY, stroke }, root);
      svg("text", { x, y: axY + 18, "text-anchor": "middle", class: "t-small" }, root, Math.abs(t) < 1e-9 ? "0" : t.toFixed(2).replace("-", "−"));
    }
    svg("text", { x: W - r, y: axY + 36, "text-anchor": "end", class: "t-small" }, root, "bits per trial");
    rows.forEach((d, i) => {
      const y0 = top + i * rh;
      const by = narrow ? y0 + 34 : y0 + (rh - bh) / 2;
      if (narrow) {
        svg("text", { x: 0, y: y0 + 14, class: "t-ink t-small" }, root, d.name);
        svg("text", { x: 0, y: y0 + 29, class: "t-small" }, root, d.ref);
      } else {
        svg("text", { x: lw - 16, y: by + 7, "text-anchor": "end", class: "t-ink t-small" }, root, d.name);
        svg("text", { x: lw - 16, y: by + 23, "text-anchor": "end", class: "t-small" }, root, d.ref);
      }
      let end: number;
      if (d.lo !== undefined && d.hi !== undefined) {
        const g = svg("g", { class: "fade-late" }, root);
        svg("line", { x1: X(d.lo), x2: X(d.hi), y1: by + bh / 2, y2: by + bh / 2, stroke: d.c, "stroke-width": 2 }, g);
        [d.lo, d.hi].forEach((v) => svg("line", { x1: X(v), x2: X(v), y1: by + 3, y2: by + bh - 3, stroke: d.c, "stroke-width": 2 }, g));
        svg("circle", { cx: X(d.v), cy: by + bh / 2, r: 6, fill: d.c }, g);
        end = X(d.hi);
      } else {
        svg("rect", { x: X(0), y: by, width: X(d.v) - X(0), height: bh, rx: 4, fill: d.c, class: "hbar-grow" }, root);
        end = X(d.v);
      }
      svg("text", { x: end + 8, y: by + bh / 2 + 5, class: "t-ink t-small fade-late" }, root, d.lab);
      bindTip(svg("rect", { x: 0, y: y0, width: W, height: rh, class: "hit" }, root), d.tip);
    });
    return axY + 42;
  });
  onceInView(root, () => root.classList.add("drawn"), 0.3);
}

/* ---------- ds003626: the cue's disappearance evokes a response inside the imagery window ---------- */
export function tolOffset(): void {
  const root = document.getElementById("tol-offset") as SVGSVGElement | null;
  if (!root) return;
  const T0 = -0.3, T1 = 3.3, OFF = 0.55, REL = 3.08, P1 = 0.63, N1 = 0.72;
  const g = (t: number, c: number, w: number) => Math.exp(-((t - c) ** 2) / (2 * w * w));
  const wave = (t: number) => 0.85 * g(t, 0.11, 0.028) - 1.0 * g(t, 0.19, 0.035) + 0.5 * g(t, 0.3, 0.05)
    + 0.8 * g(t, P1, 0.03) - 0.95 * g(t, N1, 0.035) + 0.3 * g(t, 0.84, 0.05);
  responsive(root, (W) => {
    const narrow = W < 560;
    const l = 2, r = 4, H = narrow ? 214 : 200;
    const X = (t: number) => l + ((t - T0) / (T1 - T0)) * (W - l - r);
    const RA = 8, RB = 44, WT = 98, WB = 158, AX = 174;
    const seg = (a: number, b: number, y: number, fill: string, label: string, cls = "t-small") => {
      svg("rect", { x: X(a), y, width: X(b) - X(a) - 2, height: 24, rx: 6, fill }, root);
      svg("text", { x: (X(a) + X(b)) / 2, y: y + 16, "text-anchor": "middle", class: cls }, root, label);
    };
    seg(0, OFF, RA, "rgba(255,255,255,.24)", narrow ? "Arrow" : "Arrow cue", "t-ink t-small");
    seg(OFF, REL, RA, "rgba(255,255,255,.07)", "Blank screen");
    seg(OFF, REL, RB, "rgba(0,168,136,.32)", narrow ? "Analysed as imagery" : "Action interval, analysed as imagery", "t-ink t-small");
    // the response to the cue disappearing, highlighted inside the window
    const hl = svg("g", { class: "fade-late" }, root);
    svg("rect", { x: X(OFF), y: WT - 12, width: X(0.95) - X(OFF), height: WB - WT + 18, rx: 6, fill: "rgba(231,102,36,.16)", stroke: ORANGE, "stroke-opacity": 0.7, "stroke-dasharray": "3 3" }, hl);
    svg("text", { x: X(0.95) + 8, y: WT + 2, class: "t-ink t-small", fill: "#f08a52" }, hl, narrow ? "cue-offset response" : "response to the cue disappearing");
    svg("text", { x: X(0.95) + 8, y: WT + 18, class: "t-small" }, hl, narrow ? "0.63 / 0.72 s" : "peaks at 0.63 and 0.72 s");
    svg("line", { x1: X(OFF), x2: X(OFF), y1: RA, y2: AX, stroke: "rgba(255,255,255,.35)", "stroke-dasharray": "2 3" }, root);
    const mid = (WT + WB) / 2, amp = (WB - WT) / 2.2;
    let d = "";
    for (let t = T0; t <= T1 + 1e-9; t += 0.008) d += `${d ? "L" : "M"}${X(t).toFixed(1)},${(mid - wave(t) * amp).toFixed(1)}`;
    svg("path", { d, fill: "none", stroke: "#cbd5e1", "stroke-width": 1.8, "stroke-linejoin": "round", pathLength: 1, class: "draw-on" }, root);
    svg("line", { x1: X(T0), x2: X(T1), y1: AX, y2: AX, class: "base" }, root);
    for (let t = 0; t <= 3; t++) svg("text", { x: X(t), y: AX + 18, "text-anchor": "middle", class: "t-small" }, root, t ? `${t} s` : "cue");
    return H;
  });
  onceInView(root, () => root.classList.add("drawn"), 0.3);
}

export function initDatasets(): void {
  feisRef(); tolOffset();
}
