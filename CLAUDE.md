# gruendlich. – Website

Website der Reinigungsfirma **gruendlich.** (Möhlin AG), live auf https://gruendlich.ag.
Die Personen, die hier mit Claude arbeiten, sind keine Programmierer: Erkläre einfach,
auf Deutsch (Schweizer Schreibweise: „ss“ statt „ß“), und frag nach, wenn etwas unklar ist.

## Änderungen veröffentlichen

Veröffentlichen heisst: auf GitHub `main` pushen. Hostinger holt `main` automatisch
(nach ca. 20–60 Sekunden ist die Änderung auf gruendlich.ag). Sonst ist nichts zu tun.

1. Vor dem Arbeiten: `git pull` (es arbeiten mehrere Personen am Projekt).
2. Änderung machen und in der Vorschau prüfen (siehe unten).
3. Committen mit kurzer deutscher Beschreibung, direkt auf `main`, dann `git push`.
4. Nach dem Push prüfen, ob die Änderung auf https://gruendlich.ag angekommen ist.

Keine Branches oder Pull Requests nötig, ausser die Person wünscht es ausdrücklich.

## Vorschau

`.claude/launch.json` enthält den Server „gruendlich“ (http-server auf Port 5180).
Damit die Seite im Browser-Pane ansehen, bevor gepusht wird.

## Aufbau

Reines HTML/CSS/JS, kein Build-Schritt.

- `index.html` – Startseite: Hero, Fakten, Leistungsliste, Wischfläche (Canvas), Über uns (`#ueber-uns`, Portrait Selvihan Cinardere), Abschluss
- `leistungen.html` – vier Leistungen (`#grund`, `#end`, `#buero`, `#senioren`) und FAQ
- `kontakt.html` – Kontaktbuttons, Formular (öffnet Mailprogramm an info@gruendlich.ag), Impressum, Datenschutz
- `style.css` – alle Styles, Farben als CSS-Variablen in `:root`
- `script.js` – Ladebildschirm, Menü, Einblend-Animationen, Formular, Wischfläche
- `bilder/` – Bilder (`portrait.jpg` hat einen geweissten Hintergrund und wird per `mix-blend-mode: multiply` ins Blau eingeblendet)
- `wartung.html` + `.htaccess` – Wartungsschalter (siehe unten)

## Stil und Inhalt

- Firmenstimme „wir“, nicht „ich“. Persönliches nur im Portrait-Bereich (Selvihan Cinardere, Gründerin).
- Betonen: Kundinnen und Kunden haben **eine** Ansprechperson.
- Hintergrund überall sanftes Hellblau (`--paper`), keine weissen Flächen.
- Firmenname im Text immer in Logofarben:
  `<span class="brand"><span class="l-g">gruen</span><span class="l-b">dlich</span><span class="l-r">.</span></span>`
- Logo: „gruen“ mintgrün, „dlich“ hellblau, „.“ rot, kleines Schweizerkreuz mittig darüber (CSS, `.l-cross`).
- Kontaktbuttons: WhatsApp grün (Originallogo), Anrufen blau, E-Mail schwarz.
- Schriften: Bricolage Grotesque (Titel), Instrument Sans (Text), Poppins (Logo).
- Kontakt: +41 76 557 68 58, info@gruendlich.ag, Gartenstrasse 15, 4313 Möhlin. Bezahlung auf Rechnung, 30 Tage.

## Wartungsschalter

Liegt die Datei `offline.txt` (genau so geschrieben) im Hostinger-Ordner `public_html`,
zeigt jede Seite `wartung.html` (Status 503). Datei löschen = wieder online.
Die Datei wird nur im Hostinger-Dateimanager angelegt oder gelöscht, nie ins Git-Repo
(steht in `.gitignore`). `.htaccess` nur mit Vorsicht ändern: ein Fehler darin legt die ganze Seite lahm.

## Nicht anfassen

- DNS bei Metanet (Website-Einträge A/CNAME und E-Mail-Einträge MX/SPF/DKIM/DMARC). Die E-Mail läuft über Metanet Business Mail, die Website über Hostinger.
- Keine Passwörter oder Zugangsdaten ins Repo schreiben.
