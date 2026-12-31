import "@fontsource-variable/inter";
import "./style.css";
import { initTrial } from "./trial";
import { initDesign } from "./design";
import { initStrip } from "./strip";
import { initBackground } from "./background";
import { initDatasets } from "./datasets";
import { initDatasetSteps, initPanelSteps } from "./pin";
import { chiscoBars, lodoBars, splitDiagram, karaBars, sensitivity } from "./charts";
import { reducedMotion } from "./util";

/* reveal on scroll */
function initReveal(): void {
  const els = document.querySelectorAll<HTMLElement>(".reveal");
  if (reducedMotion() || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  els.forEach((e) => io.observe(e));
}

/* centred bar title appears once the hero title has scrolled out of view */
function initBarTitle(): void {
  const bar = document.querySelector<HTMLElement>(".bar");
  const title = document.getElementById("bar-title");
  const h1 = document.querySelector("h1");
  if (!bar || !title || !h1) return;
  const set = (on: boolean) => {
    bar.classList.toggle("show-title", on);
    if (on) title.removeAttribute("inert"); else title.setAttribute("inert", "");
  };
  set(false);
  new IntersectionObserver(([en]) => set(!en.isIntersecting), { rootMargin: "-64px 0px 0px 0px" }).observe(h1);
}

/* three.js and the head geometry load after first paint; the page is complete without them */
function loadHeads(): void {
  const go = () => import("./heads").then((m) => { m.initHeroHead(); m.initDatasetRow(); m.initBackgroundHeads(); }).catch(() => {
    document.querySelector(".hero")?.classList.add("no-gl");
  });
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 800 }); else window.setTimeout(go, 1);
}

/* the hero's scroll arrow fades out once the reader starts scrolling */
function initScrollCue(): void {
  const cue = document.querySelector<HTMLElement>(".scroll-cue");
  if (!cue) return;
  const upd = () => cue.classList.toggle("gone", window.scrollY > 60);
  window.addEventListener("scroll", upd, { passive: true });
  upd();
}

/* "Show as table" toggles */
function initButtons(): void {
  document.querySelectorAll<HTMLButtonElement>("button[data-table]").forEach((b) => {
    b.addEventListener("click", () => {
      const t = document.getElementById(b.dataset.table || "");
      if (!t) return;
      const open = t.hidden;
      t.hidden = !open;
      b.setAttribute("aria-expanded", String(open));
      b.textContent = open ? "Hide table" : "Show as table";
    });
  });
}

initReveal();
initBarTitle();
loadHeads();
initTrial();
initStrip();
chiscoBars();
lodoBars();
splitDiagram();
karaBars();
sensitivity();
initDesign();
initBackground();
initDatasets();
initDatasetSteps();
initPanelSteps();
initButtons();
initScrollCue();
initFooterMark();

/* footer logomark: slightly taller than the block of footer text beside it */
function initFooterMark(): void {
  const mark = document.querySelector<SVGSVGElement>(".foot-mark");
  const text = document.querySelector<HTMLElement>(".foot-text");
  if (!mark || !text) return;
  const fit = () => {
    const h = Math.round(text.offsetHeight * 1.15);
    mark.style.height = `${h}px`;
    mark.style.width = `${Math.round((h * 1240) / 744)}px`;
  };
  new ResizeObserver(fit).observe(text);
}
