const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
}

function updateActiveSection() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);

  const nearBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
  let current = sections[0]?.id ?? null;

  if (nearBottom && sections.length) {
    current = sections[sections.length - 1].id;
  } else {
    const fromTop = window.scrollY + 140;
    for (const section of sections) {
      if (section.offsetTop <= fromTop) current = section.id;
    }
  }

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${current}`);
  });
}

toggle.addEventListener("click", () => {
  setMenu(!nav.classList.contains("is-open"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setMenu(false);
    window.setTimeout(updateActiveSection, 50);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

window.addEventListener("scroll", updateActiveSection, { passive: true });
window.addEventListener("resize", updateActiveSection);
window.addEventListener("hashchange", () => window.setTimeout(updateActiveSection, 50));
updateActiveSection();
