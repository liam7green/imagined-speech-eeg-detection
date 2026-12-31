/*
 * Scroll-driven steppers. A block is pinned below the bar while the page scrolls past it, and the
 * scroll position picks which of its views is shown (the same views the buttons select). If the
 * block is taller than the screen it is not pinned; `onFit(false)` lets the caller fall back.
 */
const STEP = 0.62; // scroll distance per view, as a fraction of the viewport height

interface Pin { refresh: () => void; go: (i: number) => void }
interface Opts { prepare?: () => void; onFit?: (fits: boolean) => void }

export function pinSteps(block: HTMLElement, buttons: HTMLElement[], onStep: (i: number) => void, opts: Opts = {}): Pin {
  const n = buttons.length;
  // wrap: .pin > .pin-inner (sticky) > .pin-body (the block)
  const pin = document.createElement("div");
  pin.className = "pin";
  const inner = document.createElement("div");
  inner.className = "pin-inner";
  const body = document.createElement("div");
  body.className = "pin-body";
  block.parentNode!.insertBefore(pin, block);
  pin.appendChild(inner); inner.appendChild(body); body.appendChild(block);
  const prog = document.createElement("div");
  prog.className = "pin-prog";
  prog.setAttribute("aria-hidden", "true");
  prog.innerHTML = buttons.map(() => "<i></i>").join("") + "<span>Scroll to step through</span>";
  body.appendChild(prog);
  const ticks = Array.from(prog.querySelectorAll("i"));

  let on = false, cur = -1, lock = -1, lockUntil = 0;
  const barH = () => document.querySelector<HTMLElement>(".bar")?.offsetHeight || 64;
  const avail = () => window.innerHeight - barH();
  const stepPx = () => window.innerHeight * STEP;
  // while stuck, the block sits centred in the space below the bar; the pin is only as tall as the
  // block plus the scroll distance for its views, so no empty space shows before or after
  let stick = 0;
  const span = () => n * stepPx();

  const mark = (i: number) => ticks.forEach((t, k) => t.classList.toggle("on", k <= i));

  const refresh = () => {
    opts.prepare?.();
    pin.classList.remove("pin-on");
    pin.style.height = "";
    inner.style.top = "";
    const h = body.offsetHeight;
    const fits = h + 24 <= avail();
    on = fits;
    if (fits) {
      stick = barH() + Math.round((avail() - h) / 2);
      pin.classList.add("pin-on");
      inner.style.top = `${stick}px`;
      pin.style.height = `${h + span()}px`;
    }
    opts.onFit?.(fits);
    update();
  };

  const update = () => {
    if (!on) return;
    const r = pin.getBoundingClientRect();
    const p = Math.min(0.9999, Math.max(0, (stick - r.top) / Math.max(1, span())));
    const i = Math.floor(p * n);
    if (lock >= 0) {
      if (i === lock || performance.now() > lockUntil) lock = -1;
      else return;
    }
    mark(i);
    if (i !== cur) { cur = i; onStep(i); }
  };

  // a click on a button jumps the scroll position to that view, so scrolling and clicking agree
  const go = (i: number) => {
    if (!on) return;
    const top = pin.getBoundingClientRect().top + window.scrollY - stick;
    cur = i; lock = i; lockUntil = performance.now() + 1500; mark(i);
    window.scrollTo({ top: top + ((i + 0.5) / n) * span(), behavior: "smooth" });
  };
  buttons.forEach((b, i) => b.addEventListener("click", (e) => { if (e.isTrusted) go(i); }));

  window.addEventListener("scroll", update, { passive: true });
  // re-measure when the content's own height changes (fonts, charts drawing, a toggled table)
  let lastH = -1, raf = 0;
  const settle = () => { lastH = body.offsetHeight; };
  new ResizeObserver(() => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const h = body.offsetHeight;
      if (Math.abs(h - lastH) <= 2) return;
      // a pinned block whose text changes between views stays pinned while it still fits
      if (on && h <= avail()) { lastH = h; return; }
      refresh(); settle();
    });
  }).observe(body);
  let t = 0;
  window.addEventListener("resize", () => { window.clearTimeout(t); t = window.setTimeout(full, 150); });
  const full = () => { refresh(); settle(); };
  full();
  window.addEventListener("load", full);
  document.fonts?.ready.then(full);
  return { refresh: full, go };
}

/* the dataset tabs: pinned and stepped when they fit, otherwise all three panels stacked */
export function initDatasetSteps(): void {
  const wide = document.getElementById("ds-wide");
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('#ds-wide [role="tab"]'));
  if (!wide || !tabs.length) return;
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") || "")!) as HTMLElement[];
  const stack = document.createElement("div");
  stack.className = "tp-stack";
  panels[0].parentNode!.insertBefore(stack, panels[0]);
  panels.forEach((p) => { p.hidden = false; stack.appendChild(p); });
  wide.classList.add("ds-js");

  const replay = (p: HTMLElement) => p.querySelectorAll("svg.viz").forEach((s) => {
    if (!s.classList.contains("drawn")) return;
    s.classList.remove("drawn"); void (s as SVGElement).getBoundingClientRect(); s.classList.add("drawn");
  });
  let active = 0;
  const select = (i: number, focus = false) => {
    tabs.forEach((t, k) => {
      const sel = k === i;
      t.setAttribute("aria-selected", String(sel));
      t.tabIndex = sel ? 0 : -1;
      panels[k].classList.toggle("is-on", sel);
      panels[k].setAttribute("aria-hidden", String(!sel && !wide.classList.contains("stacked")));
    });
    if (i !== active) replay(panels[i]);
    active = i;
    if (focus) tabs[i].focus();
  };
  select(0);
  const pin = pinSteps(wrapChildren(wide), tabs, (i) => select(i), {
    prepare: () => wide.classList.remove("stacked"),
    onFit: (fits) => {
      wide.classList.toggle("stacked", !fits);
      panels.forEach((p, k) => p.setAttribute("aria-hidden", String(fits && k !== active)));
    },
  });
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      const k = e.key === "ArrowRight" ? (i + 1) % tabs.length : e.key === "ArrowLeft" ? (i + tabs.length - 1) % tabs.length : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : -1;
      if (k < 0) return;
      e.preventDefault(); select(k, true); pin.go(k);
    });
  });
}

/* move an element's children into one inner div, so the element itself keeps its layout box */
function wrapChildren(el: HTMLElement): HTMLElement {
  const d = document.createElement("div");
  while (el.firstChild) d.appendChild(el.firstChild);
  el.appendChild(d);
  return d;
}

/* the strip (recorded order / shuffled / authors' split) and the jitter selector. The card is pinned;
   its caption and the table toggle move below the card, so they neither crowd nor resize it. */
export function initPanelSteps(): void {
  for (const id of ["strip-mode", "jitter"]) {
    const seg = document.getElementById(id);
    const panel = seg?.closest<HTMLElement>(".panel");
    if (!seg || !panel) continue;
    const buttons = Array.from(seg.querySelectorAll<HTMLButtonElement>("button"));
    const kids = Array.from(panel.children);
    const end = kids.findIndex((c) => c.matches(".caption, .ghost, table"));
    if (end >= 0) {
      const after = document.createElement("div");
      after.className = "panel-after";
      panel.after(after);
      kids.slice(end).forEach((c) => after.appendChild(c));
      // caption first (it describes the figure), then the table toggle and the table
      after.prepend(...Array.from(after.querySelectorAll(":scope > .caption")));
    }
    panel.classList.add("pin-core");
    pinSteps(panel, buttons, (i) => { if (buttons[i].getAttribute("aria-pressed") !== "true") buttons[i].click(); });
  }
}
