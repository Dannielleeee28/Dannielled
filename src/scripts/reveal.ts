/** SCROLL REVEAL: adds `is-visible` to each [data-animate] section once it
 *  scrolls into view. src/styles/animations.css does the animating. */
const targets = document.querySelectorAll<HTMLElement>("[data-animate]");
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target); // animate only once
  }
}, { rootMargin: "0px 0px -10% 0px" });
targets.forEach((target) => observer.observe(target));
