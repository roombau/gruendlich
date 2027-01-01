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

- `index.html` – Startseite: Hero (kein grosses Foto, nur ruhiger Hintergrund mit zarten Logo-Farbflächen – Wohnzimmer- und Mopp-Foto gefielen Selvihan nicht, Portrait soll nicht doppelt vorkommen; Titel «Herzlich willkommen – bei uns sind Sie in guten Händen.» (Text so lassen, Slogan «Gründlich gereinigt. Persönlich betreut.» wurde ausprobiert und abgelehnt; Schrift Poppins 600, gross und markant – das Erste, was man sieht; am Laptop als grosses Titelbild (Startbereich mind. 60 % der Bildschirmhöhe), rechts Leistungssatz und Knöpfe bewusst klein; «in guten Händen.» grün), früher ohne Text darunter (die Leistungsliste kommt weiter unten bei «Was wir machen»; Selvihan will den Startbereich so geräumig wie möglich, Satz im Dez. 2026 entfernt), direkt unter dem Titel die Leistungen in zwei Sätzen `.hero-services` («Haushalts-, Büro-, Praxis- und Umzugsreinigung» / «Unterstützung im Alltag für ältere Menschen» – je eine Zeile mit grünem Strich davor, damit die Betreuung nicht angehängt wirkt; keine Eigenschaften wie «gründlich und zuverlässig» dazu, wiederholte sich mit Titel und Vertrauensleiste) in normaler Schrift (keine Kärtchen, keine Handschrift) (Wunsch Selvihan: auf dem Handy sofort sehen, was wir machen), am Laptop links der Titel, rechts `.hero-side` (Leistungssatz und Knöpfe) mit feiner senkrechter Linie davor, beide Seiten mittig auf gleicher Höhe (mittig untereinander und ungleich ausgerichtete Spalten wurden ausprobiert und gefielen nicht); am Handy alles links untereinander, dort nichts ändern; seit Dez. 2026 Diashow hinter dem Startbereich `.hero-bg` (3 Fotos, alle 3 Sekunden, heller Schleier, Leistungszeilen halbfett #14201a; erstes Foto Selvihan im Bad); rundes Foto `.hero-photo` (`selvihan-rund.jpg`, Kopf und Schultern) mit «Selvihan Cinardere / Inhaberin» (nicht «Ansprechperson», klang nach Sekretariat) unter den Knöpfen in `.hero-side` (nicht zwischen Titel und Leistungssatz) – bewusst klein (Handy 64px, PC 60px); am PC Aufbau «Variante 6C» (links Titel, darunter Knöpfe und Foto; rechts grosse Leistungsliste `.hero-list` mit grünem Strich und feinen Trennlinien, «Umzugsreinigungen mit Abnahmegarantie»), früher Liste mit Häkchen (Poppins 500; Selvihan: das Erste nach dem Titel soll sein, was sie macht; Handy behält den Satz `.hero-services`), Offerte-Knopf gross und mit Schatten, Menü Gewicht 500 (600 war zu fett), ohne Telefonnummer, ohne Herz-Etikett, ohne Unterstreichung, damit es neben dem grossen Foto bei «Über mich» nicht zu viel wirkt (Wunsch Selvihan für mehr Wärme), Knöpfe «Offerte anfragen», Telefon und E-Mail in einer Reihe (auch am Handy; WhatsApp nur als schwebender Knopf unten rechts); alles soll auf dem Handy ohne Scrollen sichtbar sein), Vertrauensleiste `.trust` (am Laptop alle fünf in einer Reihe) mit fünf Punkten (Gründlich. Zuverlässig. Persönlich.; 12 Jahre Erfahrung (an zweiter Stelle, Wunsch Selvihan); Im Schweizer Handelsregister eingetragen; Betriebshaftpflichtversichert; Auf Rechnung, zahlbar innert 30 Tagen), Leistungsliste «Was wir machen» (nur Nummer, Titel und Pfeil, ohne Beschreibungssatz – Variante A, Dez. 2026; Fotokacheln, Knöpfe, Symbole ausprobiert), Über mich (`#ueber-mich`, Menüpunkt «Über mich», weil nur eine Person, Portrait `bilder/portrait.jpg` – hier muss ihr Gesicht zu sehen sein; Leitsatz `.motto` im Dez. 2026 entfernt, Text seit 20. Dez. 2026: «Zwölf Jahre lang habe ich in der Pflege und in der Reinigung gearbeitet. Diese Erfahrung sieht man an jedem Detail, in Ihren Räumen wie im Umgang mit älteren Menschen.» / «Mit gruendlich. verbinde ich jetzt meine zwei grossen Leidenschaften unter einem Dach: die Reinigung und die Unterstützung älterer Menschen.» («Ich freue mich, Sie kennenzulernen.» entfernt, doppelt mit «Wir freuen uns auf Sie.») (von Selvihan gewählt, so lassen); darüber «Gründerin von gruendlich.» mit Logo (voller Firmenname dort ausprobiert, Selvihan wollte wieder nur die Marke)), Abschluss
- `leistungen.html` – Leistungen in dieser Reihenfolge (Wunsch Selvihan): `#haushalt`, `#buero`, `#praxis`, `#end` (End-/Umzugsreinigung mit Entsorgung und Abnahmegarantie: bei Mängeln an der Wohnungsabgabe gratis Nachreinigung), Haushalt «Regelmässig, ganz nach Ihrem Wunsch» (keine festen Rhythmen nennen), `#senioren` (Grundreinigung im Dez. 2026 entfernt: Selvihan will sich auf weniger Leistungen spezialisieren, bietet sie Kunden nur persönlich an); keine Sprungleiste oben (im Dez. 2026 entfernt, bei fünf Leistungen unnötig), pro Leistung Häkchen-Liste `.chk` und Link «Offerte anfragen» (`kontakt.html?leistung=…` wählt die Leistung im Formular vor, siehe `script.js`). SRK nicht namentlich nennen, nur «ausgebildet».
- `fragen.html` – Häufige Fragen (eigener Menüpunkt «Häufige Fragen» zwischen «Über mich» und «Kontakt», auch in der Fusszeile); die FAQ stand früher unten auf `leistungen.html`
- `kontakt.html` – Kontaktbuttons, Formular: sendet seit 20. Dez. 2026 direkt über Web3Forms an info@gruendlich.ag (Zugangsschlüssel steht als `data-key` im Formular, ist öffentlich und darf dort stehen; Danke-Meldung `.form-status`; unsichtbares Feld `botcheck` gegen Spam; klappt das Senden nicht, öffnet sich wie früher das Mailprogramm). Gratis bis 250 Anfragen pro Monat. Datenschutz im Impressum erwähnt Web3Forms.
- `impressum.html` – Impressum und Datenschutz, eigener Menüpunkt «Impressum» (Menü und Fusszeile auf allen Seiten verlinken hierher)
- `style.css` – alle Styles, Farben als CSS-Variablen in `:root`
- `script.js` – Ladebildschirm, Menü, Einblend-Animationen, Formular (Code für die Wischfläche ist noch drin, die Wischfläche selbst wurde im Dezember 2026 entfernt)
- Menü-Knopf am Handy: drei Striche und «Menü», ohne Rahmen und Hintergrund (Variante A, Dez. 2026). Titel am Handy `min(1.9rem, 7.8vw)`, Bindestrich nah am «n» (schmales Leerzeichen), rechts Abstand zum Rand. Seite seitlich nicht verschiebbar (`overflow-x: clip`).
- Abschluss unten auf den Seiten (`.closing`): ruhige, kleinere Überschrift mit kurzem Satz `.closing-sub`, pro Seite ein eigener Satz (Start «Wir freuen uns auf Sie.» («Ein Anruf genügt.» klang zu übertrieben), Leistungen «Was dürfen wir für Sie tun?» (passt auch zur Betreuung), Fragen «Noch eine Frage offen?»; «Wann dürfen wir vorbeikommen?» in riesiger Schrift war Selvihan zu grob); nur ein Knopf «Anfrage schreiben» und die grosse Telefonnummer (keine drei Knöpfe mehr). Kein weiches Herunterrollen bei Links (Wunsch Selvihan). Ladebildschirm bleibt (gefällt Selvihan sehr).
- Leistungs-Fotos ohne eigene Einblend-Animation (geruckelt, von Selvihan nicht gewünscht).
- `bilder/` – Bilder (`portrait.jpg` = Portrait bei «Über mich» (grauer Hintergrund; `multiply` und Einblenden seit 28. Dez. 2026 aus, weil das Foto sonst nach dem Öffnen plötzlich dunkler wurde. Make-up-Retusche ausprobiert und abgelehnt), `hintergrund.jpg` = Selvihan bei der Arbeit, zurzeit nicht verwendet, Kreuz auf dem Shirt ist korrigiert; `haushalt.jpg`, `buero.jpg`, `praxis.jpg`, `endreinigung.jpg`, `senioren.jpg` für die Leistungen; `selvihan-rund.jpg` kleines rundes Foto im Startbereich)
- Google/Suche: jede Seite hat `canonical`, Beschreibung und Teilen-Vorschau (`og:`-Tags, Bild `bilder/teilen.jpg` = Startbereich am Laptop; bei Änderungen am Startbereich neu erstellen); `index.html` enthält unsichtbare Firmenangaben für Google (`application/ld+json`, LocalBusiness), `fragen.html` die Fragen als FAQPage. Bei neuen Seiten oder geänderten Kontaktdaten diese Angaben und `sitemap.xml` mit anpassen. `robots.txt` erlaubt alles.
- `favicon-logo.svg` (+ `favicon-32.png`, `apple-touch-icon.png` für iPhone/Safari; `favicon.svg` gleich, für Wartungsseite) – Bildchen im Browser-Tab (neuer Dateiname, damit Browser nicht das alte Bild zeigen): seit 26. Dez. 2026 das ganze Logo «gruendlich.» mit Schweizerkreuz (Wunsch Selvihan; im Tab sehr klein, Alternative wäre nur «g.» mit Kreuz). Vorher rotes Schweizerkreuz.
- `wartung.html` + `.htaccess` – Wartungsschalter (siehe unten)

## Stil und Inhalt

- Firmenname im Handelsregister (Einzelunternehmen): «Selvihan Cinardere-gruendlich». So in Impressum und Fusszeile. «gruendlich.» ist die Marke (Logo, Fliesstext).

- Firmenstimme „wir“, nicht „ich“. Persönliches nur im Portrait-Bereich (Selvihan Cinardere, Gründerin).
- Kundinnen und Kunden haben **eine** Ansprechperson (steht im Abschnitt «Über mich»). Auf der Startseite oben keinen eigenen Satz dazu, das hat Selvihan entfernen lassen.
- Hintergrund überall sanftes Hellblau (`--paper` `#f1f6fb`), keine weissen Flächen. Kein farbiger Balken hinter Logo und Menü (ausprobiert und wieder entfernt, Dezember 2026).
- Firmenname im Text immer in Logofarben:
  `<span class="brand"><span class="l-g">gruen</span><span class="l-b">dlich</span><span class="l-r">.</span></span>`
- Logo (Vorlage: Logo-Bild von Selvihan, Dezember 2026): Poppins 600, Buchstabenabstand -0.05em. „gruen“ grün `#31c96f`, „dlich“ hellblau `#7fc0f5`, kleiner runder Punkt rot `#f80302`. Rotes Schweizerkreuz (CSS, `.l-cross` in `.l-d`) über dem „d“, leicht nach rechts zum Strich hin. Diese Werte nicht ändern, ausser die Person wünscht es.
- Kontaktbuttons: WhatsApp grün (Originallogo), Anrufen helleres Blau (`--call-blue`), E-Mail schwarz.
- Grüntöne: Logo hat sein eigenes Grün (`--logo-green`, nicht ändern); alles andere Grüne (Knöpfe, Titel-Akzent, Symbole, Akzentstriche) einheitlich `--accent` `#1a9150` (frisch, nah am Logo, Variante A von Selvihan gewählt), kleine grüne Schrift `--accent-text` `#157f45` (lesbar), helle Flächen `rgba(26,145,80,.1)`. Telefon-Knopf `--call-blue` `#3a9ae0` (nah am Logo-Blau). WhatsApp bleibt im Original-Grün. «innert 30 Tagen» ist korrektes Schweizerdeutsch, so lassen.
- Schriften: Poppins (Logo und Titel), Instrument Sans (Text).
- Kontakt: +41 76 557 68 58, info@gruendlich.ag, Gartenstrasse 15, 4313 Möhlin. Erreichbar Mo bis Fr, 8 bis 17 Uhr. Bezahlung auf Rechnung, 30 Tage. Besichtigung und Offerte kostenlos und unverbindlich – auf der Website ohne Einschränkung so schreiben (einladend wie die Konkurrenz). Weit entfernte kleine Aufträge klärt Selvihan persönlich am Telefon (z. B. Fotos/Video statt Besuch), das steht nicht auf der Website. Erfahrung: 12 Jahre. In der Vertrauensleiste nur «12 Jahre Erfahrung» (ohne «Reinigung und Betreuung», passt sonst nicht zu ihrem Alter); Text bei «Über mich» im Dez. 2026 neu geschrieben (Pflege und Reinigung gleichberechtigt, keine Schwangerschaft, kein Leitsatz mehr).

## Neue Version seit 27. Dez. 2026 (online)

Von Selvihan am 27. Dez. 2026 mit klarem Ja freigegeben. Wo dieser Abschnitt dem Text oben widerspricht, gilt dieser Abschnitt.
Weiterhin: nur nach ausdrücklichem Ja online stellen.

- Seiten: `index.html`, `leistungen.html` (alle Leistungen zusammen), fünf Einzelseiten (`haushaltsreinigung-moehlin.html`, `bueroreinigung-moehlin.html`, `praxisreinigung-moehlin.html`, `umzugsreinigung-moehlin.html`, `alltagshilfe-senioren-moehlin.html`), `ueber-mich.html`, `reinigung-fricktal-basel.html` (Einsatzgebiet), `fragen.html`, `kontakt.html`, `impressum.html` (nur in der Fusszeile).
- Leistungstexte und Preise stehen auf `leistungen.html` und auf der Einzelseite: immer beide ändern, dazu `fragen.html` und die Kacheln auf `index.html`.
- «in Möhlin» nicht in sichtbare Titel (Wunsch Selvihan), nur in `<title>` für Google. Oben im Text «in Möhlin und Umgebung (alle Orte ansehen)» mit aufklappbarer Liste der 45 Orte. Keine eigenen Seiten pro Dorf (Spam-Gefahr bei Google).
- Menü «Leistungen» klappt auf (fünf Leistungen, ohne «Alle Leistungen»), Code am Ende von `script.js`.
- Preise ohne «ab» (Wunsch Selvihan 28. Dez. 2026, «ab» ist nicht transparent): Haushalt 45/50/55 Fr. (wöchentlich und häufiger / alle 2 Wochen / monatlich; kurz «45 – 55 Fr.»), Büro 50, Praxis 55, Unterstützung 50 Fr. pro Stunde, Umzug Fixpreis «ab 550 Fr.» (nur hier mit «ab», 2150 wirkt zu erschreckend) mit Preislisten für Wohnung und Einfamilienhaus.
- Unterstützung im Alltag: nur 50 Fr. pro Stunde, auch beim Einkaufen und Begleiten. Keine Kilometer verrechnen (Wunsch Selvihan 28. Dez. 2026).
- Neues Design der Leistungsseiten (Preiszettel, Rechner, eigene Preisliste) am 28. Dez. 2026 ausprobiert und verworfen: «Alles ist gut, so wie es online ist.»
- Kürzere Leistungstexte (Satz zur Qualität, herzlicheres Kennenlernen) gibt es nur in der Vorschau, NICHT freigegeben (29. Dez. 2026). Online gelten die bisherigen Texte.
- «Über mich»: unter dem Namen «Gründerin von Selvihan Cinardere-gruendlich.» («gruendlich.» in Logofarben), damit niemand an eine AG denkt (Wunsch Selvihan 29. Dez. 2026).
- Datenschutztext im Impressum am 1. Jan. 2027 ergänzt (Web3Forms/Indien speichert Anfragen, Standard 3 Jahre; Google Fonts, Hostinger, Metanet, WhatsApp). Bei neuem Dienst oder eigenen Schriften den Text anpassen.
- Umzug «Auf Wunsch machen wir auch»: Löcher ausbessern, Wände streichen, Entsorgung, gegen Aufpreis. Selvihan klärt mit der AXA, ob Streichen und Löcher versichert sind.
- Fotos/Video statt Besichtigung nur bei der Umzugsreinigung. Bei Haushalt, Büro, Praxis und Unterstützung zuerst persönlich kennenlernen (Vertrauen auf beiden Seiten, danach genauer Preis).
- Startseite: «So einfach geht's» entfernt. Vertrauenspunkte am Handy: eine weisse Fläche, zwei nebeneinander, Emoji links, feine Linien (farbige und grosse Kacheln waren zu übertrieben). «Was wir machen» bewusst klein. Hinweise unter den Knöpfen hellgrün (gelb war zu übertrieben).
- Titel über den neun Vertrauenspunkten: «Unser Anspruch: höchste Qualität» (28. Dez. 2026, von Selvihan gewählt). Dafür im Satz unter dem Haupttitel «mit höchstem Anspruch» gestrichen.
- Symbol bei «12 Jahre Erfahrung»: Aktenkoffer 💼 (Medaille und Stern fand Selvihan cringe, 28. Dez. 2026).
- Haushaltspreise: dreimal der gleiche Smiley, keine Erklärung «Warum ab?».
- Emojis: 🏡 🏢 🩺 🔑 🫶, überall gleich. Farben pro Leistung: Grün-, Blau- und Türkistöne, kein Violett oder Orange.
- `style.css` und `script.js` sind mit `?v=JJJJMMTT` eingebunden: bei Änderungen an diesen Dateien die Zahl in allen Seiten erhöhen, sonst zeigen Browser die alte Version.

## Wartungsschalter

Liegt die Datei `offline.txt` (genau so geschrieben) im Hostinger-Ordner `public_html`,
zeigt jede Seite `wartung.html` (Status 503). Datei löschen = wieder online.
Die Datei wird nur im Hostinger-Dateimanager angelegt oder gelöscht, nie ins Git-Repo
(steht in `.gitignore`). `.htaccess` nur mit Vorsicht ändern: ein Fehler darin legt die ganze Seite lahm.

## Nicht anfassen

- DNS bei Metanet (Website-Einträge A/CNAME und E-Mail-Einträge MX/SPF/DKIM/DMARC). Die E-Mail läuft über Metanet Business Mail, die Website über Hostinger.
- Keine Passwörter oder Zugangsdaten ins Repo schreiben.

## Offene Punkte vor dem Online-Stellen (Stand 18. Dez. 2026)

1. «Über mich»: erledigt 19. Dez. 2026 (Schwangerschaft raus, neuer Text «Sauberkeit und Menschen, das sind meine zwei Welten …»). Evtl. noch ein Satz, warum sie sich selbständig gemacht hat.
2. Formular per Web3Forms: eingebaut 20. Dez. 2026. Nach dem Online-Stellen einmal selbst testen (auch Spam-Ordner prüfen).
3. Online stellen: Bruder löscht `offline.txt` im Hostinger-Dateimanager.
4. Diashow: seit 20. Dez. 2026 online (`.hero-bg`: `bad.jpg` = Selvihan im Bad, gespiegelt und aufgehellt, am Laptop nur rechts; dann `haushalt.jpg`, `endreinigung.jpg` als Ersatz). Eigene Fotos von Wohnzimmer und Küche (Querformat) später einsetzen.
5. Danach: Google Search Console (Website anmelden, `sitemap.xml` einreichen), Website im Google-Unternehmensprofil eintragen, auf dem eigenen Handy Formular, Anruf- und WhatsApp-Knopf testen.
