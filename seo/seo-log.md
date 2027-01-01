# SEO-Protokoll americancars.de

Format: Datum | URL | Änderung | Grund

## Ausgangswerte (SISTRIX, 28.12.2026, aus der SEO-Analyse vom 30.12.2026)
- Sichtbarkeitsindex 0,0314 (29.12.: 0,0367; 14.12.: 0,0611; 05.10.: 0,0292)
- 586 Keywords, davon 457 in den Top 10
- ca. 1.400 geschätzte organische Klicks pro Monat
- 456 Nennungen in KI-Antworten (448 in Google AI Overviews)
- Search Console / Analytics: noch keine Exporte vorhanden (angefordert)

## Bisherige Änderungen (vor Schritt 0)
- 2026-12-28 | alle Fahrzeugseiten | Fotogalerie mit allen mobile.de-Fotos (Einzelabfrage je Inserat) | Nur das erste Foto wurde angezeigt
- 2026-12-28 | /blog | Umleitung /Blog -> /blog entfernt | verursachte Endlosschleife (Next.js unterscheidet nicht zwischen Groß- und Kleinschreibung)
- 2026-12-28 | 8 Ratgeber (dodge-ram-1500-kaufen, us-auto-kaufen-nrw, ford-mustang-import-oder-haendlerkauf, chrysler-pacifica-alltag-wartung, tuev-zulassung-us-import-hagen, pickups-anhaengelast-eintragung-winter, us-fahrzeug-finanzieren-leasen, wartung-us-fahrzeug-inspektion) | neu, mit Kurzantwort, Autor/Datum, FAQ, Article- und FAQ-Schema | Ratgeber-Ausbau
- 2026-12-30 | / | Canonical von /index auf / | falsches Canonical laut SEO-Analyse
- 2026-12-30 | /index | 308 auf / | Doppelte Startseite
- 2026-12-30 | /ford-bronco | 308 auf /fahrzeuge/marke/ford (vorläufig) | 404 mit Rankings; Ziel später /modelle/ford-bronco
- 2026-12-30 | /blog-einzelseiten-layout/chrysler-pacifica | 308 auf /modelle/chrysler-pacifica | 404 mit Rankings
- 2026-12-30 | Fahrzeug- und Modellseiten | Ratgeber-Links; "Ähnliche Fahrzeuge" nur gleiche Marke oder Fahrzeugart; Alt-Texte Vorschaubilder | interne Verlinkung, Zuordnung

## Schritt 0 (2026-12-30)
Inventar: seo/seo-inventar.csv (106 URLs aus der Live-Sitemap; 84 Seiten lokal geprüft, 22 Fahrzeugseiten aus der Live-Fahrzeugliste).

Befunde:
- 41 von 106 Titeln länger als 60 Zeichen, davon alle 22 Fahrzeugtitel (76 bis 90 Zeichen)
- 1 doppelter Fahrzeugtitel (zwei schwarze RAM 1500 Sport)
- keine doppelten Canonicals bei den lokal geprüften Seiten; alle haben genau eine H1
- 5 Meta-Beschreibungen länger als 160 Zeichen
- Hinweis: Die Wortzahlen im Inventar enthalten Kopf- und Fußbereich, die Analyse zählt anders (40 von 72 Seiten unter 300 Wörtern)
- Kategorie-/Markenseiten limousine, cobra, mercedes-benz gibt es nur live (lokal Musterdaten)

## Offene Fragen / vom Betreiber anzufordern
- Search Console: Export "Leistung" (16 Monate, Seiten und Suchanfragen) und "Seiten" (404-Liste)
- Zugriff auf Analytics
- auto.americancars.de: Ziel des Strato-Eintrags (CNAME "auto") und Entscheidung zur Weiterleitung
- Neuwagen-Angaben Verbrauch/CO2: rechtliche Klärung (Anwalt/IHK)
- Carfax: Gilt der kostenlose Bericht nur für eigene Fahrzeuge?
- Ratgeber: Namentlicher Autor (z. B. Kfz-Meister) freigegeben?
- /Blog (großes B): nur per Proxy/Middleware lösbar, geringe Priorität

## 2027-01-01
- auto.americancars.de | Domain im Vercel-Projekt angelegt, Host-Regel 308 auf https://www.americancars.de/modelle/chrysler-pacifica | Subdomain führte ins Leere, hatte Ranking (chrysler import deutschland, Position 2). Offen: Strato-CNAME "auto" auf cname.vercel-dns.com setzen (Betreiber)
- Entscheidungen Betreiber: Neuwagen-Pflichtangaben aus den mobile.de-Inseraten übernehmen; Gratis-Carfax nur für eigene angebotene Fahrzeuge
- 308-Weiterleitungen aus 404-Liste (Search Console, Stand 01.01.2027) | /startseite→/, /fahrzeugangebot→/fahrzeuge, /tipps-hinweise→/blog, /unfallautos-aus-den-usa→/title-arten-usa-erklaert, /fahrzeugangebote/ford/mustang/*→/modelle/ford-mustang, /fahrzeugangebote/*→/fahrzeuge | alte WordPress-URLs
- Search-Console-Daten: nur 27.–30.12.2026 (neue Domain-Property): 164 Klicks, ~5.900 Impressionen, 83 % Klicks mobil; Startseite 99 Klicks; Carfax 694 Impr./4 Klicks; Zoll-Seite 313 Impr./1 Klick; ford-bronco 221 Impr.
- Entscheidung Betreiber: Ratgeber ohne Personennamen (Autor "Autopartner GmbH")
- Startseite: Title "US-Cars kaufen in Hagen (NRW) | American Cars", H1 "US-Cars kaufen in Hagen – persönlich ausgewählt" | Keyword Hagen/NRW; ab 01.01.2027 mind. 4 Wochen nicht mehr ändern (Beobachtung)
- Carfax: Title "Carfax-Bericht erklärt: Inhalt, Kosten, Abfrage | American Cars" (694 Impr./4 Klicks, CTR 0,6 %) | ab 01.01.2027 4 Wochen beobachten
- Fahrzeugseiten: Title neu per lib/vehicleTitle.ts (≤60 Zeichen inkl. " | Hagen", ohne Werbezusätze, eindeutig: Farbe/km/Nr.), H1/Breadcrumb/Schema ohne Werbezusätze | vorher 76–90 Zeichen, 1 Duplikat
- Fahrzeugseiten: Abschnitt "Verbrauch und Emissionen" aus mobile.de-Einzelabfrage (consumptionCombined/Inner/Outer, co2, energyEfficiencyClass); nur gezeigt, wenn mobile.de Werte liefert | Betreiber-Entscheidung 01.01.2027; Rechtslage Pkw-EnVKV offen (IHK/Verband/Anwalt)
- Fahrzeugseiten: mobile.de-Inseratstext (ohne Kontaktdaten-Kopf) und Ausstattung ("Ausstattung auf einen Blick", deutsche Bezeichnungen, nur bekannte Felder) statt "auf Anfrage" | eigener Inhalt je Fahrzeug, Betreiber-Freigabe 01.01.2027
- Verkaufte Fahrzeuge: nicht mehr vorhandene /fahrzeuge/<slug> leiten (307) auf Kategorie/Modellseite bzw. /fahrzeuge statt 404 | Fahrzeuge verschwinden automatisch, sobald das mobile.de-Inserat entfernt ist (Abfrage alle 15 Min.); keine 30-Tage-Anzeige (Betreiber-Entscheidung 01.01.2027)
- Neue Modellseite /modelle/ford-bronco (Titel "Ford Bronco kaufen in Hagen | American Cars", FAQ inkl. COC, Sitemap); /ford-bronco leitet jetzt dorthin (vorher /fahrzeuge/marke/ford) | 221 Impressionen auf /ford-bronco; Angaben laut Betreiber: Broncos aus den USA, keine COC-Papiere, Verkauf fertig umgerüstet mit deutschen Papieren; keine Aussagen zu Verbrauch/Steuer/Versicherung

## 01.01.2027 – Modellseiten RAM, Pacifica, Silverado
- RAM 1500: Titel/Beschreibung überarbeitet; Blöcke Sport oder Rebel, Zulassung und Anhängelast (Lkw-Zulassung, 3,5 t, laut Inhaber); FAQ neu. Sonntagsfahrverbot-Frage auf Wunsch weggelassen.
- Pacifica: Select (nicht Limited), alle 7 Sitzplätze, Ersatzteile 5–7 Werktage (laut Inhaber), Garantie Intec AG (aus Homepage).
- Silverado: neue Seite /modelle/chevrolet-silverado (Unikat, Vorbesitzer in Deutschland, Umrüstung/Papiere erfolgt). Umbauten nur in der Fahrzeuganzeige. In Sitemap über models-Liste.
- Inseratstext: Kontaktdaten-Kopf robuster entfernt (RAM-Inserate).

## 01.01.2027 – Modellseite Ford Mustang
- Einleitung/Beschreibung auf aktuelle Fahrzeuge (Coupé 2015, Cabrio 2016, V6 3,7 l) angepasst; Block Papiere und Zulassung (USA, fertig umgerüstet, deutsche Papiere – laut Inhaber); FAQ neu, Verbrauch/Steuer/Versicherung ohne Zahlen. Hinweis: Seite nachpflegen, sobald die Fahrzeuge verkauft sind.

## 01.01.2027 – Mustang-Seite passt sich dem Bestand an
- Lead, Fahrzeug-Block und erste FAQ der Mustang-Seite werden aus den aktuellen mobile.de-Inseraten erzeugt (Baujahr, Coupé/Cabrio, V6 3,7 l, unfallfrei nur wenn in allen Inseraten angegeben). Kein Mustang im Bestand: Hinweis „Aktuell steht kein Mustang bei uns". Aktualisierung alle 15 Minuten, kein manuelles Nachpflegen.

## 01.01.2027 – Ratgeber: Titel und Weiterlesen
- Alle 19 Ratgeber-Artikel: neuer Titel-Tag (metaTitle, max. 60 Zeichen inkl. Marke entfällt); Überschrift (H1) und URLs unverändert. Vorher lagen alle Titel-Tags mit Zusatz „| American Cars" bei 62–102 Zeichen.
- 11 ältere Artikel: „Weiterlesen"-Links zu je 3 verwandten Seiten ergänzt (keine neuen Aussagen).
- Offen (Vorschau/Freigabe nötig): Kurzantwort + Datum für die 11 älteren; Zoll-Artikel ausbauen (amtliche Quelle); dünne Artikel (Ersatzteile, HU/AU, Umbauten, Checkliste) ergänzen. Max. 2 stark überarbeitete Inhalte pro Woche.

## 01.01.2027 – Ratgeber Zoll überarbeitet (Inhalt 1 von 2 diese Woche)
- /zoll-und-einfuhrumsatzsteuer-us-import: Quelle zoll.de (Beispiele Einfuhrabgabensätze: Pkw 10 % Zoll, 19 % EUSt) verlinkt; Hinweis auf zusätzliche Zölle für bestimmte US-Waren (Quelle zoll.de), ohne Aussage zum konkreten Fahrzeug; neue FAQ „Wie hoch sind Zoll und Einfuhrumsatzsteuer?". Freigabe Betreiber 01.01.2027.

## 01.01.2027 – Ratgeber Ersatzteile (Inhalt 2 von 2 diese Woche) + Korrektur Silverado
- /ersatzteile-fuer-us-fahrzeuge-finden: Kurzantwort, Datum 01.01.2027 (Artikel-Schema), Lieferzeit-Abschnitt, FAQ angepasst und um zwei Fragen erweitert. Lagerbestand laut Inhaber: Pacifica und RAM vieles auf Lager, Silverado nicht (Teile beschaffbar). 5–7 Werktage nur als „in der Regel" (Aussage des Inhabers zum Pacifica).
- Modellseite Silverado korrigiert: kein Lagerbestand, Teile beschaffbar; 5–7-Werktage-Angabe entfernt (war falsch übernommen).

## 01.01.2027 – Geplante Veröffentlichung (lib/scheduled.ts)
- Mechanismus: Ratgeber-Änderungen liegen fertig im Code und gehen automatisch zum festgelegten Zeitpunkt live (Seiten werden stündlich neu erzeugt). Takt: max. 2 stark überarbeitete Inhalte pro Woche (Montag).
- Woche 1 (04.01.2027): us-fahrzeug-alltag, lohnt-sich-us-import – Kurzantwort + Datum.
- Woche 2 (11.01.2027): fahrgestellnummer-vin-erklaert, checkliste-besichtigung-probefahrt – Kurzantwort + Datum.
- Kurzantworten nur aus vorhandenem Artikeltext abgeleitet, keine neuen Fakten.
- Noch offen (mit amtlicher Quelle + Freigabe): winterreifen-pickup-suv, title-arten-usa-erklaert, direkt-vom-schiff-kaufen, hu-au-us-fahrzeuge, umbauten-eintragung-felgen-hoeherlegung.

## 01.01.2027 – Geplante Ratgeber Woche 3–5 (automatisch)
- W3 (18.01.): hu-au-us-fahrzeuge (Kurzantwort, HU-Intervall korrigiert: erste HU nach 36 Monaten, danach 24; Quelle Anlage VIII StVZO/ADAC; FAQ angepasst), winterreifen-pickup-suv (Kurzantwort ohne Bußgeld; Quelle § 2 Abs. 3a StVO, ADAC).
- W4 (25.01.): title-arten-usa-erklaert (Kurzantwort ohne Salvage-Satz), direkt-vom-schiff-kaufen (Kurzantwort ohne Zeitangaben).
- W5 (01.02.): umbauten-eintragung-felgen-hoeherlegung (Kurzantwort nur aus Artikeltext; vom Inhaber noch nicht einzeln bestätigt).
- Mechanismus erweitert: scheduled.ts kann jetzt auch blocks und FAQ ersetzen (applyScheduledFaq).

## 01.01.2027 – Technik-Optimierung nach SEOPop-Analyse (Score 74)
- Analyse: LCP mobil 5,0 s, CLS 0,17, 880 Bilder ohne width/height, LocalBusiness ohne geo, 4 Seiten mit doppelter Beschreibung, http→ 2 Hops.
- Umgesetzt: Hero-Bild als WebP-Varianten (800/1280 px) mit srcset, sofort laden (eager, fetchPriority high); width/height an allen Fahrzeugbildern (Karten, Galerie, Vorschaubilder); Fahrzeug-Meta-Description enthält jetzt die Farbe (unterscheidet gleiche Modelle).
- 02.01.2027: geo-Koordinaten (51.3642242, 7.5828738, von Christoph) im LocalBusiness ergänzt. Offen: http→https→www 2 Hops (Domain-Einstellung bei Vercel); kaputter Backlink auf /carfax/ prüfen; danach SEOPop-Report wiederholen (Vergleich).
