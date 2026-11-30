// Page behaviour: compact header, phone menu, active anchor, services rail marker and phone accordion.
// Everything here is an enhancement: with scripting off the page is complete and every group is open.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
const phone = window.matchMedia("(max-width: 767px)");

/* Header: 80 → 64 after the first scroll */
const header = document.querySelector<HTMLElement>("[data-header]");
const onScroll = () => header?.classList.toggle("is-compact", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* Header call button hides while the hero call button is visible (one filled call per screen) */
const heroBtn = document.querySelector<HTMLElement>(".hero__btn");
if (header && heroBtn && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => header.classList.toggle("hero-cta-visible", e.isIntersecting), { rootMargin: "-80px 0px 0px 0px" }).observe(heroBtn);
}

/* Phone menu (<details>): closes after an anchor, on Escape and on a tap outside */
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (menu.open && !menu.contains(e.target as Node)) menu.open = false;
  });
}

/* Active anchor in the header */
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"));
const sections = links
  .map((a) => document.querySelector<HTMLElement>(a.getAttribute("href") || ""))
  .filter((s): s is HTMLElement => !!s);
if ("IntersectionObserver" in window && sections.length) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach((a) => {
        if (a.getAttribute("href") === `#${e.target.id}`) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => io.observe(s));
}

/* Services: effect 2 — the marker on the rail follows the stop the visitor is reading (translateY, 300 ms) */
const rail = document.querySelector<HTMLElement>("[data-rail]");
const marker = document.querySelector<HTMLElement>("[data-rail-marker]");
const stops = Array.from(document.querySelectorAll<HTMLElement>("[data-group]"));

function moveMarker(stop: HTMLElement) {
  if (!rail || !marker) return;
  const dot = stop.querySelector<HTMLElement>(".stop__dot");
  const y = dot ? dot.offsetTop + stop.offsetTop : stop.offsetTop;
  marker.style.setProperty("--marker-y", `${y}px`);
}
if (stops.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) moveMarker(e.target as HTMLElement);
  }, { rootMargin: "-40% 0px -55% 0px" });
  stops.forEach((s) => io.observe(s));
  moveMarker(stops[0]);
  window.addEventListener("resize", () => {
    const current = stops.find((s) => s.getBoundingClientRect().top > -s.offsetHeight / 2) || stops[0];
    moveMarker(current);
  });
}

/* Services on a phone: one stop open at a time (button in the h3, aria-expanded) */
function openStop(target: HTMLElement, animate = true) {
  stops.forEach((s) => {
    const btn = s.querySelector<HTMLButtonElement>(".group-toggle");
    const open = s === target;
    s.classList.toggle("is-closed", !open);
    btn?.setAttribute("aria-expanded", String(open));
    if (open && animate && !reduce.matches) {
      s.classList.remove("is-opening");
      void s.offsetWidth;
      s.classList.add("is-opening");
    }
  });
}

function enhance() {
  stops.forEach((s, i) => {
    const h = s.querySelector<HTMLElement>("[data-group-title]");
    const panel = s.querySelector<HTMLElement>("[data-group-panel]");
    if (!h || !panel || h.querySelector(".group-toggle")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "group-toggle";
    btn.setAttribute("aria-controls", panel.id);
    btn.textContent = h.textContent;
    h.textContent = "";
    h.append(btn);
    btn.addEventListener("click", () => {
      if (btn.getAttribute("aria-expanded") === "true") {
        s.classList.add("is-closed");
        btn.setAttribute("aria-expanded", "false");
      } else openStop(s);
    });
    if (i === 0) btn.setAttribute("aria-expanded", "true");
  });
  const fromHash = stops.find((s) => `#${s.id}` === location.hash);
  openStop(fromHash || stops[0], false);
}

function unenhance() {
  stops.forEach((s) => {
    const h = s.querySelector<HTMLElement>("[data-group-title]");
    const btn = h?.querySelector(".group-toggle");
    if (h && btn) h.textContent = btn.textContent;
    s.classList.remove("is-closed", "is-opening");
  });
}

const sync = () => (phone.matches ? enhance() : unenhance());
sync();
phone.addEventListener("change", sync);

/* A lifeline stop opens its group on a phone */
document.querySelectorAll<HTMLAnchorElement>("[data-stop]").forEach((a) => {
  a.addEventListener("click", () => {
    const s = document.getElementById(`s-${a.dataset.stop}`);
    if (s && phone.matches) openStop(s);
    if (s) moveMarker(s);
  });
});
