// true, wenn die Seite in einem Rahmen (iframe) läuft
let inFrame = false;
try { inFrame = window.self !== window.top; } catch (e) { inFrame = true; }

// Ladebildschirm: mindestens so lange zeigen, bis die Animation durch ist,
// und nur beim ersten Besuch pro Sitzung (siehe Skript im <head>)
const loader = document.querySelector(".loader");
if (loader && document.documentElement.classList.contains("loading")) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MIN = reduced ? 500 : 2100; // ms ab Seitenaufruf
  let gone = false;
  const hide = () => {
    if (gone) return;
    gone = true;
    setTimeout(() => {
      loader.classList.add("out");
      document.documentElement.classList.remove("loading");
      try { sessionStorage.setItem("gl-seen", "1"); } catch (e) {}
      setTimeout(() => loader.remove(), 1000);
    }, Math.max(0, MIN - performance.now()));
  };
  if (document.readyState === "complete") hide();
  else window.addEventListener("load", hide, { once: true });
  setTimeout(hide, 4500); // falls ein Bild hängt
} else if (loader) {
  loader.remove();
}

// Mobile Navigation
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "Schliessen" : "Menü";
  });
  // Menü schliessen, wenn ein Link auf derselben Seite angetippt wird
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", false);
    toggle.textContent = "Menü";
  }));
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

// Kontaktformular: schickt die Anfrage über Web3Forms direkt an info@gruendlich.ag.
// Klappt das nicht (z. B. kein Internet), öffnet sich wie früher das E-Mail-Programm.
const form = document.querySelector("#anfrage");
if (form) {
  // Leistung aus dem Link vorauswählen (z. B. kontakt.html?leistung=Praxisreinigung)
  try {
    const want = new URLSearchParams(location.search).get("leistung");
    const sel = form.querySelector("#leistung");
    if (want && sel) for (const o of sel.options) if (o.text === want) { sel.value = o.value || o.text; break; }
  } catch (e) {}
  const status = form.querySelector(".form-status");
  const btn = form.querySelector('button[type="submit"]');
  const show = (msg, ok) => {
    if (!status) return;
    status.hidden = false;
    status.textContent = msg;
    status.classList.toggle("is-error", !ok);
  };
  const mailFallback = (d) => {
    const subject = `Anfrage: ${d.get("leistung")}`;
    const body =
      `Name: ${d.get("name")}\n` +
      `Telefon: ${d.get("telefon") || "-"}\n` +
      `E-Mail: ${d.get("email")}\n` +
      `Ort: ${d.get("ort") || "-"}\n` +
      `Leistung: ${d.get("leistung")}\n` +
      `Wie oft: ${d.get("rhythmus")}\n\n` +
      `${d.get("nachricht") || ""}`;
    const link = document.createElement("a");
    link.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (inFrame) link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const d = new FormData(form);
    if (d.get("botcheck")) return; // Spam-Roboter
    const data = {
      access_key: form.dataset.key,
      subject: `Neue Anfrage: ${d.get("leistung")} – ${d.get("name")}`,
      from_name: "gruendlich. Website",
      replyto: d.get("email"),
      Name: d.get("name"),
      Telefon: d.get("telefon") || "-",
      "E-Mail": d.get("email"),
      Ort: d.get("ort") || "-",
      Leistung: d.get("leistung"),
      "Wie oft": d.get("rhythmus"),
      Nachricht: d.get("nachricht") || "-",
    };
    if (btn) btn.disabled = true;
    show("Wird gesendet …", true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || out.success === false) throw new Error(out.message || res.status);
      form.reset();
      show("Vielen Dank! Ihre Anfrage ist angekommen. Wir melden uns so rasch wie möglich bei Ihnen.", true);
    } catch (e) {
      show("Das Senden hat leider nicht geklappt. Es öffnet sich Ihr E-Mail-Programm – oder rufen Sie uns an: 076 557 68 58.", false);
      mailFallback(d);
    } finally {
      if (btn) btn.disabled = false;
    }
  });
}

// Wischfläche: Staubschicht, die man mit Maus oder Finger wegwischt
const wipe = document.querySelector(".wipe");
if (wipe) {
  const canvas = wipe.querySelector("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  let w = 0, h = 0, dpr = 1, last = null, moves = 0, done = false;

  const paintDust = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = wipe.clientWidth;
    h = wipe.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#c4bdb0");
    g.addColorStop(1, "#aaa395");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Flecken
    for (let i = 0; i < 45; i++) {
      const x = Math.random() * w, y = Math.random() * h, r = 20 + Math.random() * 130;
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, Math.random() < 0.55 ? "rgba(105,95,80,.32)" : "rgba(235,230,220,.28)");
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // Staubkörner
    for (let i = 0; i < (w * h) / 220; i++) {
      const s = Math.random() * 2.2;
      ctx.fillStyle = `rgba(${70 + Math.random() * 50 | 0},${62 + Math.random() * 45 | 0},${50 + Math.random() * 35 | 0},${Math.random() * 0.55})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, s, s);
    }
    // „wisch mich“, wie mit dem Finger in den Staub geschrieben
    ctx.globalCompositeOperation = "destination-out";
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(-0.07);
    ctx.font = `600 ${Math.min(w / 8, 72)}px "Poppins", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(0,0,0,.3)";
    ctx.fillText("wisch mich", 0, 0);
    ctx.restore();

    moves = 0;
    last = null;
  };

  const clearedShare = () => {
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 4 * 24) {
      total++;
      if (data[i] < 60) clear++;
    }
    return clear / total;
  };

  const brush = () => Math.max(46, Math.min(w, h) * 0.17);

  const wipeTo = (x, y) => {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const from = last || { x: x - 0.1, y };
    // weicher Rand, dann voller Kern
    ctx.strokeStyle = "rgba(0,0,0,.35)";
    ctx.lineWidth = brush() * 1.35;
    ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(x, y); ctx.stroke();
    ctx.strokeStyle = "rgba(0,0,0,1)";
    ctx.lineWidth = brush();
    ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(x, y); ctx.stroke();
    last = { x, y };

    if (++moves % 18 === 0 && clearedShare() > 0.6) {
      done = true;
      wipe.classList.add("done");
    }
  };

  const pos = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  canvas.addEventListener("pointermove", (e) => {
    if (done) return;
    // Maus wischt schon beim Drüberfahren, Finger/Stift beim Berühren
    if (e.pointerType !== "mouse" && e.buttons === 0) return;
    wipeTo(...pos(e));
  });
  canvas.addEventListener("pointerdown", (e) => { if (!done) { last = null; wipeTo(...pos(e)); } });
  canvas.addEventListener("pointerleave", () => (last = null));
  canvas.addEventListener("pointerup", () => (last = null));

  wipe.querySelector(".wipe-reset").addEventListener("click", () => {
    done = false;
    wipe.classList.remove("done");
    paintDust();
  });

  let lastWidth = 0;
  window.addEventListener("resize", () => {
    if (wipe.clientWidth !== lastWidth && !done) { lastWidth = wipe.clientWidth; paintDust(); }
  });

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    lastWidth = wipe.clientWidth;
    paintDust();
  });
}

// Wird die Seite in einem Rahmen angezeigt (z. B. auf einer Testplattform),
// sollen Anruf- und Mail-Links ausserhalb davon aufgehen. Auf der echten Website
// passiert hier nichts: dort öffnen sie direkt Telefon bzw. Mail-App.
if (inFrame) {
  document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"]').forEach((a) => (a.target = "_blank"));
}

// Aufklapp-Menü «Leistungen»
document.querySelectorAll(".has-sub").forEach((li) => {
  const btn = li.querySelector(".sub-toggle");
  const set = (on) => { li.classList.toggle("open", on); btn.setAttribute("aria-expanded", on); };
  btn.addEventListener("click", () => set(!li.classList.contains("open")));
  document.addEventListener("click", (e) => { if (!li.contains(e.target)) set(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && li.classList.contains("open")) { set(false); btn.focus(); }
  });
});

// «alle Orte ansehen» bei den Leistungen
document.querySelectorAll(".wo-btn").forEach((b) => b.addEventListener("click", () => {
  const box = document.getElementById(b.getAttribute("aria-controls"));
  box.hidden = !box.hidden;
  b.setAttribute("aria-expanded", !box.hidden);
  b.textContent = box.hidden ? "alle Orte ansehen" : "Orte ausblenden";
}));
