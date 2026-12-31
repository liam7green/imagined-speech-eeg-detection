/*
 * Static-data charts. Every number here is quoted from the paper (Results, Table 2, Table 3, Supplementary Table S3).
 * Charts are drawn at the real pixel width of their box (see responsive() in util.ts).
 */
import { svg, bindTip, onceInView, hbarPath, fmtInt, tween, showTip, hideTip, responsive } from "./util";

// published = neutral slate (a reference, not our result); timing = orange; EEG = teal; stimulus channel = amber
const C = { pub: "#94a3b8", clock: "#e76624", eeg: "#00a888", sensor: "#d28e05" };

/* ---------- horizontal comparison: one bar per model, dots for the three participants ---------- */
interface HRow { name: string; sub: string; vals: number[]; color: string; label: string; outline?: boolean; muted?: boolean; delay?: number; dur?: number; tips: string[] }
function hcompare(root: SVGSVGElement, rows: HRow[], callout?: { row: number; text: string }): void {
  const XMAX = 22;
  responsive(root, (W) => {
    const narrow = W < 600;
    const m = { l: narrow ? 2 : 250, r: narrow ? 10 : 150, t: 8, b: narrow ? 50 : 40 };
    const rh = narrow ? 84 : 70, bh = narrow ? 22 : 30;
    const H = m.t + rows.length * rh + m.b;
    const rowY = (i: number) => m.t + i * rh + (narrow ? 44 : rh / 2); // bar centre
    const x = (v: number) => m.l + (v / XMAX) * (W - m.l - m.r);
    for (let t = 0; t <= 20; t += 5) {
      svg("line", { x1: x(t), x2: x(t), y1: m.t, y2: H - m.b, class: t ? "grid" : "base" }, root);
      svg("text", { x: x(t), y: H - m.b + 18, "text-anchor": "middle", class: "t-small" }, root, `${t}%`);
    }
    rows.forEach((r, i) => {
      const mean = r.vals.reduce((a, b) => a + b, 0) / r.vals.length;
      const cy = rowY(i), top = cy - bh / 2;
      if (narrow) {
        svg("text", { x: m.l, y: top - 9, class: r.muted ? "t-soft" : "t-ink" }, root, r.name);
      } else {
        svg("text", { x: m.l - 16, y: cy - 2, "text-anchor": "end", class: r.muted ? "t-soft" : "t-ink" }, root, r.name);
        svg("text", { x: m.l - 16, y: cy + 15, "text-anchor": "end", class: "t-small" }, root, r.sub);
      }
      const bar = svg("path", { d: hbarPath(x(0), top, x(mean) - x(0), bh, 5), fill: r.color, class: "hbar-grow" }, root);
      if (r.outline) { bar.setAttribute("stroke", "#cbd5e1"); bar.setAttribute("stroke-width", "1"); }
      if (r.muted) bar.setAttribute("fill-opacity", "0.55");
      bar.style.transitionDelay = `${r.delay ?? i * 0.15}s`;
      if (r.dur) bar.style.transitionDuration = `${r.dur}s`;
      const late = svg("g", { class: "fade-late" }, root);
      late.style.transitionDelay = `${(r.delay ?? i * 0.15) + (r.dur ?? 1.1) * 0.8}s`;
      r.vals.forEach((v, k) => {
        const d = svg("circle", { cx: x(v), cy, r: 3.6, fill: "#fff", stroke: "#0c0e12", "stroke-width": 1.5 }, late);
        bindTip(d, r.tips[k]);
      });
      const lo = Math.min(...r.vals);
      const big = !r.muted;
      if (narrow) svg("text", { x: W - m.r, y: top - 9, "text-anchor": "end", class: big ? "t-ink" : "t-soft", style: big ? "font-size:17px" : "" }, late, r.label);
      else svg("text", { x: x(Math.max(...r.vals)) + 16, y: cy + (big ? 7 : 5), class: big ? "t-big" : "t-soft" }, late, r.label);
      const hit = svg("rect", { x: 0, y: m.t + i * rh, width: x(lo) - 6, height: rh, class: "hit" }, root);
      bindTip(hit, `<b>${r.name}</b>${r.sub}<br>${r.label}`);
    });
    if (callout) {
      const r = rows[callout.row], i = callout.row;
      const cy = rowY(i);
      const g = svg("g", { class: "fade-late callout" }, root);
      g.style.transitionDelay = `${(r.delay ?? 0) + (r.dur ?? 1.1) + 0.2}s`;
      // dashed marker: where the row above ends, carried down onto this bar
      const above = rows[i - 1], am = above.vals.reduce((a, b) => a + b, 0) / above.vals.length;
      const ay = rowY(i - 1);
      svg("line", { x1: x(am), x2: x(am), y1: ay + bh / 2 + 2, y2: cy + bh / 2 + 4, stroke: "#fff", "stroke-width": 1.5, "stroke-dasharray": "3 3" }, g);
      svg("text", { x: narrow ? m.l : x(Math.max(...r.vals)) + 16, y: narrow ? cy + bh / 2 + 17 : cy + 28, class: "t-small", style: "fill:#f08a52;font-weight:600" }, g, callout.text);
    }
    const ch = svg("g", {}, root);
    svg("line", { x1: x(2.56), x2: x(2.56), y1: m.t, y2: H - m.b, class: "chance" }, ch);
    if (narrow) svg("text", { x: x(2.56), y: H - m.b + 36, "text-anchor": "middle", class: "t-small" }, ch, "↑ chance");
    else svg("text", { x: x(2.56) + 6, y: H - m.b - 6, class: "t-small" }, ch, "chance");
    return H;
  });
  onceInView(root, () => root.classList.add("drawn"));
}

const P = (k: number) => `Participant ${k + 1}`;

/* ---------- Chisco, authors' split ---------- */
export function chiscoBars(): void {
  const root = document.getElementById("chart-chisco") as SVGSVGElement | null;
  if (!root) return;
  const pos = [19.1, 19.5, 19.2], pub = [13.9, 13.6, 14.0], eeg = [7.5, 8.1, 6.9], nul = [7.6, 7.3, 6.6];
  hcompare(root, [
    { name: "Published EEG decoder", sub: "reported by the dataset authors", vals: pub, color: C.pub, outline: true, label: "13.6–14.0%", delay: 0, dur: 1.0,
      tips: pub.map((v, k) => `<b>${P(k)}</b>Published decoder: ${v.toFixed(1)}%`) },
    { name: "Trial position only", sub: "no EEG at all", vals: pos, color: C.clock, label: "19.1–19.5%", delay: 0.7, dur: 1.5,
      tips: pos.map((v, k) => `<b>${P(k)}</b>Trial position only: ${v.toFixed(1)}%`) },
    { name: "Our EEG decoder", sub: "matches its shuffled-label null", vals: eeg, color: C.eeg, muted: true, label: "6.9–8.1%", delay: 2.3,
      tips: eeg.map((v, k) => `<b>${P(k)}</b>Our EEG decoder: ${v.toFixed(1)}%<br>Its circular-shift null: ${nul[k].toFixed(1)}%`) },
  ], { row: 1, text: "1.4× the published score, without EEG" });
}

/* ---------- Chisco, leave one day out ---------- */
export function lodoBars(): void {
  const root = document.getElementById("chart-lodo") as SVGSVGElement | null;
  if (!root) return;
  const pub = [13.9, 13.6, 14.0], lodo = [2.64, 3.0, 3.74];
  hcompare(root, [
    { name: "Published EEG decoder", sub: "authors' split, for reference", vals: pub, color: C.pub, outline: true, muted: true, label: "13.6–14.0%",
      tips: pub.map((v, k) => `<b>${P(k)}</b>Published decoder, authors' split: ${v.toFixed(1)}%`) },
    { name: "Our EEG decoder", sub: "tested on a held-out day", vals: lodo, color: C.eeg, label: "2.6–3.7%", delay: 0.4,
      tips: lodo.map((v, k) => `<b>${P(k)}</b>Held-out day: ${v.toFixed(2)}% (chance 2.56%)`) },
  ]);
}

/* ---------- split diagram (schematic) ---------- */
export function splitDiagram(): void {
  const host = document.getElementById("split-diagram");
  if (!host) return;
  const make = (title: string, sub: string, isTest: (day: number, i: number) => boolean) => {
    const box = document.createElement("div");
    box.className = "sd-box";
    box.innerHTML = `<p class="sd-title">${title}</p><p class="sd-sub">${sub}</p>`;
    const days = document.createElement("div");
    days.className = "sd-days";
    for (let d = 0; d < 5; d++) {
      const row = document.createElement("div");
      row.className = "sd-day";
      row.innerHTML = `<span>Day ${d + 1}</span>`;
      const cells = document.createElement("div");
      cells.className = "sd-row";
      for (let i = 0; i < 30; i++) {
        const c = document.createElement("i");
        if (isTest(d, i)) c.className = "te";
        c.style.transitionDelay = `${(d * 30 + i) * 4}ms`;
        cells.appendChild(c);
      }
      row.appendChild(cells);
      days.appendChild(row);
    }
    box.appendChild(days);
    host.appendChild(box);
  };
  make("Authors' split", "Schematic. Every fifth trial is test (white). Each test trial is flanked by training trials.", (_d, i) => i % 5 === 1);
  make("Leave one day out", "Schematic. A whole day is test. No test trial has a neighbour in training.", (d) => d === 3);
  onceInView(host, () => host.classList.add("drawn"));
}

/* ---------- KaraOne ---------- */
export function karaBars(): void {
  const root = document.getElementById("chart-kara") as SVGSVGElement | null;
  if (!root) return;
  const rows = [
    { name: "Timing alone", sub: "random split", v: 0.298, lo: 0.256, hi: 0.342, c: C.clock },
    { name: "EEG", sub: "random split", v: 0.178, lo: 0.106, hi: 0.259, c: C.eeg },
    { name: "Screen-colour channel", sub: "random split", v: 0.129, lo: 0.07, hi: 0.199, c: C.sensor },
    { name: "EEG", sub: "within blocks", v: 0.001, lo: null as number | null, hi: 0.001, c: C.eeg, upper: true },
  ];
  responsive(root, (W) => {
    const narrow = W < 520;
    const rh = narrow ? 58 : 52, bh = narrow ? 22 : 28;
    const m = { l: narrow ? 4 : 196, r: narrow ? 56 : 70, t: narrow ? 20 : 6, b: 46 };
    const H = m.t + rows.length * rh + m.b;
    const iw = W - m.l - m.r, xmax = 0.4;
    const x = (v: number) => m.l + (v / xmax) * iw;
    for (let t = 0; t <= 0.4001; t += 0.1) {
      svg("line", { x1: x(t), x2: x(t), y1: m.t - (narrow ? 16 : 0), y2: H - m.b, class: t ? "grid" : "base" }, root);
      svg("text", { x: x(t), y: H - m.b + 18, "text-anchor": "middle" }, root, t.toFixed(1));
    }
    svg("text", { x: W - m.r, y: H - 6, "text-anchor": "end", class: "t-small" }, root, "bits per trial");
    rows.forEach((r, i) => {
      const cy = m.t + i * rh + rh / 2 + (narrow ? 6 : 0), top = cy - bh / 2;
      if (narrow) {
        svg("text", { x: m.l, y: top - 7, class: "t-ink t-small" }, root, `${r.name}`);
        svg("text", { x: m.l + (r.name.length * 6.6) + 6, y: top - 7, class: "t-small" }, root, r.sub);
      } else {
        svg("text", { x: m.l - 14, y: cy - 2, "text-anchor": "end", class: "t-ink" }, root, r.name);
        svg("text", { x: m.l - 14, y: cy + 14, "text-anchor": "end", class: "t-small" }, root, r.sub);
      }
      const p = svg("path", { d: hbarPath(x(0), top, Math.max(x(r.v) - x(0), 2), bh), fill: r.c, class: "hbar-grow" }, root);
      p.style.transitionDelay = `${i * 0.1}s`;
      if (r.lo !== null) {
        const g = svg("g", { class: "fade-late" }, root);
        svg("line", { x1: x(r.lo), x2: x(r.hi), y1: cy, y2: cy, class: "ci" }, g);
        svg("line", { x1: x(r.lo), x2: x(r.lo), y1: cy - 5, y2: cy + 5, class: "ci" }, g);
        svg("line", { x1: x(r.hi), x2: x(r.hi), y1: cy - 5, y2: cy + 5, class: "ci" }, g);
      }
      svg("text", { x: (r.lo !== null ? x(r.hi) : x(r.v)) + 8, y: cy + 4.5, class: "t-ink fade-late" }, root, r.upper ? "≤ 0.001" : r.v.toFixed(3));
      const hit = svg("rect", { x: 0, y: m.t + i * rh, width: W, height: rh, class: "hit" }, root);
      bindTip(hit, `<b>${r.name}, ${r.sub}</b>` + (r.upper ? "Upper 95% confidence limit ≤ 0.001 bits/trial" : `${r.v.toFixed(3)} bits/trial<br>95% CI ${r.lo!.toFixed(3)}–${r.hi.toFixed(3)}`));
    });
    return H;
  });
  onceInView(root, () => root.classList.add("drawn"));
}

/* ---------- sensitivity (Table 3 and Supplementary Table S3, K = 2, s = 0.5) ---------- */
type Cell = { fit: number; lo: number; hi: number; meas?: number; censored?: boolean } | null;
const INF = Infinity;
const SENS: Array<{ name: string; sub: string; cells: Record<number, Cell> }> = [
  { name: "EEG-8", sub: "ds003626 noise", cells: {
    0: { fit: 535, lo: 61, hi: INF }, 25: { fit: 1218, lo: 110, hi: INF },
    50: { fit: 5212, lo: 272, hi: INF }, 100: { fit: INF, lo: 4351, hi: INF } } },
  { name: "EEG-64", sub: "ds003626 noise", cells: {
    0: { fit: 36, lo: 6, hi: INF, meas: 31 }, 25: { fit: 84, lo: 13, hi: INF, meas: 56 },
    50: { fit: 211, lo: 36, hi: INF, meas: 88 }, 100: { fit: 1622, lo: 229, hi: INF } } },
  { name: "EEG-128", sub: "ds003626 noise", cells: {
    0: { fit: 29, lo: 6, hi: 398, meas: 31 }, 25: { fit: 61, lo: 14, hi: 2539, meas: 55 },
    50: { fit: 194, lo: 39, hi: 31974, meas: 94 }, 100: { fit: 1987, lo: 300, hi: INF } } },
  { name: "OPM-MEG", sub: "wearable MEG, modelled noise", cells: {
    0: { fit: 35, lo: 7, hi: 272, meas: 25, censored: true }, 25: null,
    50: { fit: 203, lo: 18, hi: 3069, meas: 28 }, 100: { fit: 1621, lo: 100, hi: 87938, meas: 210 } } },
];
const JIT = [0, 25, 50, 100];

function sensTable(): void {
  const t = document.getElementById("sens-table");
  if (!t) return;
  const rng = (c: NonNullable<Cell>) => `${fmtInt(c.lo)}–${c.hi === INF ? "unreachable" : fmtInt(c.hi)}`;
  const cell = (c: Cell) => {
    if (!c) return "not simulated";
    const fit = c.fit === INF ? "unreachable" : fmtInt(c.fit);
    if (c.meas) return `measured ${c.censored ? "≤ " : ""}${fmtInt(c.meas)}<br><small>fitted ${fit} (range ${rng(c)})</small>`;
    return `extrapolated ${fit}<br><small>range ${rng(c)}</small>`;
  };
  t.innerHTML = `<thead><tr><th>Montage</th>${JIT.map((j) => `<th>${j} ms</th>`).join("")}</tr></thead><tbody>` +
    SENS.map((r) => `<tr><td>${r.name}<br><small>${r.sub}</small></td>${JIT.map((j) => `<td>${cell(r.cells[j])}</td>`).join("")}</tr>`).join("") + "</tbody>";
}

export function sensitivity(): void {
  const root = document.getElementById("chart-sens") as SVGSVGElement | null;
  const seg = document.getElementById("jitter");
  if (!root || !seg) return;
  sensTable();
  let jitter = 25;
  let rows: Array<{ cy: number; range: SVGLineElement; arrow: SVGPathElement; fitDot: SVGCircleElement; measDot: SVGCircleElement; lab: SVGTextElement; na: SVGTextElement; hit: SVGRectElement; cur: { fit: number; meas: number; lo: number; hi: number } }> = [];
  let X = (v: number) => v, XR = 0;

  const show = (j: number, animate: boolean) => {
    const clampX = (v: number) => (v === INF ? XR : Math.min(XR, X(Math.max(v, 4))));
    SENS.forEach((r, i) => {
      const el = rows[i];
      const c = r.cells[j];
      const vis = (n: Element, on: boolean) => ((n as SVGElement).style.opacity = on ? "1" : "0");
      vis(el.na, !c);
      [el.range, el.arrow, el.fitDot, el.measDot, el.lab].forEach((n) => vis(n, !!c));
      if (!c) { el.hit.onpointermove = null; return; }
      const to = { fit: clampX(c.fit), meas: c.meas ? clampX(c.meas) : clampX(c.fit), lo: clampX(c.lo), hi: clampX(c.hi) };
      const from = { ...el.cur };
      const apply = (p: number) => {
        const f = (k: keyof typeof to) => from[k] + (to[k] - from[k]) * p;
        el.range.setAttribute("x1", String(f("lo"))); el.range.setAttribute("x2", String(f("hi")));
        el.fitDot.setAttribute("cx", String(f("fit")));
        el.measDot.setAttribute("cx", String(f("meas")));
        const lx = c.meas ? f("meas") : f("fit");
        el.lab.setAttribute("x", String(Math.min(lx, XR - 34)));
        el.cur = { fit: f("fit"), meas: f("meas"), lo: f("lo"), hi: f("hi") };
      };
      if (animate) tween(0, 1, 700, apply); else apply(1);
      el.measDot.style.opacity = c.meas ? "1" : "0";
      // hide the fitted ring when it sits on top of the measured dot
      el.fitDot.style.opacity = c.meas && Math.abs(to.meas - to.fit) < 10 ? "0" : "1";
      el.arrow.setAttribute("d", c.hi === INF ? `M${XR},${el.cy - 5}L${XR + 9},${el.cy}L${XR},${el.cy + 5}Z` : "");
      const best = c.meas ?? c.fit;
      el.lab.textContent = best === INF ? "unreachable" : `${c.censored ? "≤ " : ""}${fmtInt(best)}`;
      const range = `${fmtInt(c.lo)}–${c.hi === INF ? "unreachable" : fmtInt(c.hi)}`;
      el.hit.onpointermove = (e) => {
        const lines = [`<b>${r.name}, ${j} ms jitter</b>`];
        if (c.meas) lines.push(`Measured: ${c.censored ? "≤ " : ""}${fmtInt(c.meas)} trials per class`);
        lines.push(`Fitted model: ${c.fit === INF ? "unreachable" : fmtInt(c.fit)} (range ${range})`);
        showTip(e, lines.join("<br>"));
      };
      el.hit.onpointerleave = hideTip;
    });
  };

  responsive(root, (W) => {
    const narrow = W < 520;
    const H = 300, m = { l: narrow ? 84 : 150, r: 28, t: 34, b: 42 };
    const lmin = 0.6, lmax = 5; // log10 domain: 4 .. 100,000
    X = (v: number) => m.l + ((Math.log10(v) - lmin) / (lmax - lmin)) * (W - m.l - m.r);
    XR = W - m.r;
    svg("rect", { x: X(100), y: m.t - 6, width: XR - X(100), height: H - m.b - m.t + 6, fill: "rgba(255,255,255,0.045)" }, root);
    svg("line", { x1: X(100), x2: X(100), y1: m.t - 6, y2: H - m.b, stroke: "rgba(255,255,255,0.25)", "stroke-dasharray": "3 4" }, root);
    svg("text", { x: X(100) - 8, y: m.t - 14, "text-anchor": "end", class: "t-small" }, root, narrow ? "measured" : "measured (≤ 100 per class)");
    svg("text", { x: X(100) + 8, y: m.t - 14, class: "t-small" }, root, "extrapolated");
    for (const t of [10, 100, 1000, 10000, 100000]) {
      svg("line", { x1: X(t), x2: X(t), y1: m.t, y2: H - m.b, class: "grid" }, root);
      svg("text", { x: X(t), y: H - m.b + 18, "text-anchor": "middle" }, root, t >= 1000 ? `${t / 1000}k` : String(t));
    }
    svg("text", { x: XR, y: H - 4, "text-anchor": "end", class: "t-small" }, root, "training trials per class (log scale)");
    const rh = (H - m.t - m.b) / SENS.length;
    rows = SENS.map((r, i) => {
      const cy = m.t + i * rh + rh / 2;
      svg("text", { x: m.l - 14, y: cy - 2, "text-anchor": "end", class: "t-ink" }, root, r.name);
      svg("text", { x: m.l - 14, y: cy + 13, "text-anchor": "end", class: "t-small" }, root, narrow ? r.sub.replace("wearable MEG, ", "").replace(" noise", "") : r.sub);
      const g = svg("g", {}, root);
      const range = svg("line", { y1: cy, y2: cy, stroke: "rgba(203,213,225,0.55)", "stroke-width": 2, "stroke-linecap": "round" }, g);
      const arrow = svg("path", { fill: "rgba(203,213,225,0.7)" }, g);
      const fitDot = svg("circle", { cy, r: 6.5, fill: "#0c0e12", stroke: "#2fd1ac", "stroke-width": 2 }, g);
      const measDot = svg("circle", { cy, r: 7, fill: "#00a888", stroke: "#0c0e12", "stroke-width": 2 }, g);
      const lab = svg("text", { y: cy - 13, "text-anchor": "middle", class: "t-ink" }, g);
      const na = svg("text", { x: m.l + 8, y: cy + 4.5, class: "t-small" }, g, "not simulated at this jitter");
      const hit = svg("rect", { x: m.l, y: cy - rh / 2, width: XR - m.l, height: rh, class: "hit" }, g);
      return { cy, range, arrow, fitDot, measDot, lab, na, hit, cur: { fit: X(100), meas: X(100), lo: X(100), hi: X(100) } };
    });
    show(jitter, false);
    return H;
  });
  seg.querySelectorAll<HTMLButtonElement>("button").forEach((b) => {
    b.addEventListener("click", () => {
      seg.querySelectorAll("button").forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
      jitter = Number(b.dataset.j);
      show(jitter, true);
    });
  });
}
