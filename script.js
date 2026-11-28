// Mobile Navigation
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "Schliessen" : "Menü";
  });
}

// Einblenden beim Scrollen
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }),
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Jahr im Footer
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

// Kontaktformular: öffnet das E-Mail-Programm mit vorausgefüllter Nachricht.
const form = document.querySelector("#anfrage");
if (form) {
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const d = new FormData(form);
    const subject = `Anfrage: ${d.get("leistung")}`;
    const body =
      `Name: ${d.get("name")}\n` +
      `Telefon: ${d.get("telefon") || "-"}\n` +
      `E-Mail: ${d.get("email")}\n` +
      `Ort: ${d.get("ort") || "-"}\n` +
      `Leistung: ${d.get("leistung")}\n` +
      `Wie oft: ${d.get("rhythmus")}\n\n` +
      `${d.get("nachricht") || ""}`;
    window.location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
