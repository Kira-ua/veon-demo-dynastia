// Adds .is-visible to [data-reveal] elements when they enter the viewport.
// Content stays visible without JS and with prefers-reduced-motion.
// Clipped headings ([data-reveal="head"]) are watched through their parent: a fully clipped box never intersects.
const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
  const owners = new Map<Element, HTMLElement[]>();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        (owners.get(e.target) || []).forEach((el) => el.classList.add("is-visible"));
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
  items.forEach((el) => {
    const target = el.dataset.reveal === "head" && el.parentElement ? el.parentElement : el;
    owners.set(target, [...(owners.get(target) || []), el]);
    io.observe(target);
  });
}
