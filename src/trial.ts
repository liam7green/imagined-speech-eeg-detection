/*
 * Section 02: one Chisco trial, played back. A playhead sweeps the trial; a mock screen shows what
 * the released stimulus program displayed at that moment, next to the window the published
 * analysis assigns to it. Event times are from the released stimulus program; the traces are the
 * measured global field power (response strength) of the trial-averaged epochs for each of the
 * three participants, binned to 40 ms and scaled to each participant's maximum.
 */
import gfpData from "./data/chisco_gfp.json";
import block from "./data/chisco_block38.json";
import { svg, reducedMotion, responsive } from "./util";

type Sub = "sub-01" | "sub-02" | "sub-03";
const GFP = gfpData as Record<Sub, { t: number[]; v: number[]; n: number }>;
const SENT = (block as { trials: Array<{ s: string }> }).trials.map((d) => d.s);

const T0 = -5.6, T1 = 8.6;
const FIX = 3.3, NEXT = 5.08, IMG0 = 5, IMG1 = 8.3;
const RA = 24, RA_H = 28;          // paper's windows
const RB = 86, RB_H = 34;          // what the program showed
const G_TOP = 158, G_BOT = 252;    // EEG response
const AX = 270, H = 312;
const SPEED = 2.2;                 // trial seconds per real second

const onScreen = (t: number) => (t < -5 ? "Fixation cross" : t < 0 ? "Sentence" : t < FIX ? "Blank screen (recall)" : t < NEXT ? "Fixation cross" : "Next sentence");
const analysedAs = (t: number) => (t >= 0 && t < IMG0 ? "Reading" : t >= IMG0 && t <= IMG1 ? "Imagery" : "Not analysed");

export function initTrial(): void {
  const root = document.getElementById("trial") as SVGSVGElement | null;
  const screen = document.getElementById("tr-screen");
  const content = document.getElementById("tr-content");
  const onEl = document.getElementById("tr-on");
  const asEl = document.getElementById("tr-as");
  const tEl = document.getElementById("tr-t");
  if (!root || !screen || !content || !onEl || !asEl || !tEl) return;

  let t = reducedMotion() ? 6.4 : T0, pair = 0;
  let x = (v: number) => v, XL = 0, XR = 0;
  let head: SVGGElement | null = null, glow: SVGRectElement | null = null;

  const paint = () => {
    const k = (pair * 2) % (SENT.length - 1);
    const text = t < -5 ? "+" : t < 0 ? SENT[k] : t < FIX ? "" : t < NEXT ? "+" : SENT[k + 1];
    if (content.textContent !== text) content.textContent = text;
    content.className = text === "+" ? "fix" : "";
    const as = analysedAs(t), clash = t >= NEXT && t <= IMG1;
    onEl.textContent = onScreen(t);
    asEl.textContent = as;
    asEl.className = clash ? "clash" : as === "Not analysed" ? "none" : "";
    screen.classList.toggle("clash", clash);
    tEl.textContent = `${t >= 0 ? "+" : "−"}${Math.abs(t).toFixed(1)} s`;
    if (head) head.setAttribute("transform", `translate(${x(t).toFixed(1)},0)`);
    if (glow) glow.style.opacity = clash ? "1" : "0.35";
  };

  responsive(root, (W) => {
    const narrow = W < 520;
    XL = 4; XR = W - 4;
    x = (v: number) => XL + ((v - T0) / (T1 - T0)) * (XR - XL);
    root.classList.toggle("narrow", narrow);
    const lab = (y: number, txt: string) => svg("text", { x: XL, y, class: "t-small lbl" }, root, txt);
    const box = (t0: number, t1: number, y: number, h: number, fill: string, stroke: string, label: string, short: string, cls = "t-ink") => {
      svg("rect", { x: x(t0) + 1, y, width: x(t1) - x(t0) - 2, height: h, rx: 6, fill, stroke }, root);
      const w = x(t1) - x(t0);
      const txt = label.length * 7 < w - 10 ? label : short.length * 6.5 < w - 6 ? short : "";
      if (txt) svg("text", { x: (x(t0) + x(t1)) / 2, y: y + h / 2 + 4.5, "text-anchor": "middle", class: cls }, root, txt);
    };

    /* where the imagery window meets the next sentence */
    glow = svg("rect", { x: x(NEXT), y: RA - 5, width: x(IMG1) - x(NEXT), height: RB + RB_H - RA + 10, rx: 9, fill: "rgba(231,102,36,0.16)", stroke: "#e76624", "stroke-width": 1.5, class: "tr-glow" }, root);

    lab(RA - 9, "WINDOWS IN THE PUBLISHED ANALYSIS");
    box(0, IMG0, RA, RA_H, "rgba(148,163,184,0.16)", "rgba(148,163,184,0.5)", "Reading", "Read", "t-soft");
    box(IMG0, IMG1, RA, RA_H, "rgba(148,163,184,0.32)", "#94a3b8", "“Imagery”", "Img");

    lab(RB - 9, narrow ? "WHAT THE PROGRAM SHOWED" : "WHAT THE RELEASED PROGRAM SHOWED");
    box(T0, -5, RB, RB_H, "rgba(255,255,255,0.04)", "rgba(255,255,255,0.16)", "+", "+", "t-soft");
    box(-5, 0, RB, RB_H, "rgba(255,255,255,0.14)", "rgba(255,255,255,0.4)", "Sentence", "Sent.");
    box(0, FIX, RB, RB_H, "rgba(255,255,255,0.03)", "rgba(255,255,255,0.22)", narrow ? "Recall" : "Blank (recall)", "Recall", "t-soft");
    box(FIX, NEXT, RB, RB_H, "rgba(255,255,255,0.04)", "rgba(255,255,255,0.16)", "+", "+", "t-soft");
    box(NEXT, T1, RB, RB_H, "rgba(255,255,255,0.14)", "rgba(255,255,255,0.4)", "Next sentence", "Next");

    lab(G_TOP - 12, narrow ? "EEG RESPONSE · 3 PARTICIPANTS" : "EEG RESPONSE · ALL TRIALS, EACH PARTICIPANT");
    for (const v of [0, FIX, NEXT]) svg("line", { x1: x(v), x2: x(v), y1: G_TOP, y2: G_BOT, stroke: "rgba(255,255,255,0.22)", "stroke-dasharray": "3 4" }, root);
    svg("line", { x1: x(IMG1), x2: x(IMG1), y1: G_TOP, y2: G_BOT, stroke: "#e76624", "stroke-width": 1.5, "stroke-dasharray": "1.5 4", "stroke-linecap": "round" }, root);
    svg("text", { x: x(IMG1) - 6, y: G_TOP + 10, "text-anchor": "end", class: "t-small", style: "fill:#f08a52" }, root, narrow ? "+8.3 s: flat" : "+8.3 s: no response");
    const gy = (v: number) => G_BOT - v * (G_BOT - G_TOP - 6);
    (Object.keys(GFP) as Sub[]).forEach((k) => {
      const d = GFP[k];
      let p = "";
      d.t.forEach((tt, i) => { p += `${i ? "L" : "M"}${x(tt).toFixed(1)},${gy(d.v[i]).toFixed(1)}`; });
      svg("path", { d: p, fill: "none", stroke: "#2fd1ac", "stroke-width": 1.4, "stroke-opacity": 0.7, "stroke-linejoin": "round" }, root);
    });
    svg("line", { x1: XL, x2: XR, y1: G_BOT, y2: G_BOT, class: "grid" }, root);

    /* axis */
    svg("line", { x1: XL, x2: XR, y1: AX, y2: AX, class: "base" }, root);
    for (let s = -5; s <= 8; s++) {
      svg("line", { x1: x(s), x2: x(s), y1: AX, y2: AX + 4, class: "base" }, root);
      if (s % 2 === 0 || (!narrow && s !== -5)) svg("text", { x: x(s), y: AX + 18, "text-anchor": "middle", class: `t-small${s === 0 ? " t-ink" : ""}` }, root, s === 0 ? "0" : `${s > 0 ? "+" : "−"}${Math.abs(s)}`);
    }
    svg("text", { x: x(0), y: AX + 34, "text-anchor": "middle", class: "t-small t-ink" }, root, "trigger");
    svg("text", { x: XR, y: AX + 34, "text-anchor": "end", class: "t-small" }, root, "seconds");

    /* playhead */
    head = svg("g", { class: "tr-head" }, root);
    svg("line", { x1: 0, x2: 0, y1: RA - 14, y2: AX, stroke: "#fff", "stroke-width": 1.5 }, head);
    svg("circle", { cx: 0, cy: RA - 14, r: 4.5, fill: "#fff" }, head);
    paint();
    return H;
  });

  /* playback: sweep, pause at the end, then the next pair of sentences; drag to scrub */
  let playing = !reducedMotion(), visible = false, raf = 0, prev = 0, hold = 0;
  const tick = (now: number) => {
    const dt = prev ? Math.min(0.1, (now - prev) / 1000) : 0;
    prev = now;
    if (playing) {
      if (hold > 0) { hold -= dt; if (hold <= 0) { t = T0; pair++; } }
      else { t += dt * SPEED; if (t >= T1) { t = T1; hold = 1.4; } }
      paint();
    }
    raf = visible ? requestAnimationFrame(tick) : 0;
  };
  const start = () => { if (!raf && visible) { prev = 0; raf = requestAnimationFrame(tick); } };
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); }, { threshold: 0.2 }).observe(root);

  const scrub = (e: PointerEvent) => {
    const r = root.getBoundingClientRect();
    t = Math.min(T1, Math.max(T0, T0 + ((e.clientX - r.left - XL) / (XR - XL)) * (T1 - T0)));
    playing = false; hold = 0;
    paint();
  };
  root.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || e.buttons) scrub(e); });
  root.addEventListener("pointerdown", scrub);
  // resume from where the pointer left off as soon as it leaves (or a touch lifts)
  const resume = () => { if (!reducedMotion()) playing = true; };
  root.addEventListener("pointerleave", resume);
  root.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") resume(); });
  root.addEventListener("pointercancel", resume);
}
