/** MOBILE PANEL: slides in and out. While open, the page behind is locked. */
const button = document.querySelector<HTMLButtonElement>("[data-menu-button]")!;
const menu = document.querySelector<HTMLElement>("[data-menu]")!;
const overlay = document.querySelector<HTMLElement>("[data-overlay]")!;
const close = menu.querySelector<HTMLButtonElement>("[data-menu-close]")!;
const background = document.querySelectorAll<HTMLElement>("header, main, footer");

function setOpen(open: boolean) {
  menu.classList.toggle("is-open", open);
  overlay.classList.toggle("is-open", open);
  button.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
  background.forEach((el) => (el.inert = open)); // keeps keyboard focus in the panel
}

button.addEventListener("click", () => { setOpen(true); setTimeout(() => close.focus(), 50); });
function dismiss() { setOpen(false); button.focus(); }
close.addEventListener("click", dismiss);
overlay.addEventListener("click", dismiss);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) dismiss(); });
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
matchMedia("(min-width: 768px)").addEventListener("change", () => setOpen(false));
