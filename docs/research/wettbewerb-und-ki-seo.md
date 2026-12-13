# Wettbewerb & KI-Sichtbarkeit: Recherche-Notizen

Stand: 13.12.2026. Ergänzt `docs/seo-plan-paartherapie.md` und `docs/verzeichnisse-zypern.md`.

**Methodik und Grenzen:** Die Recherche lief über ein Websuch-Werkzeug mit US-Standort und über direkte Seitenabrufe (inkl. `curl`-Prüfung auf strukturierte Daten). Das sind **keine echten Google.de-Ergebnisse**: Reihenfolge, Kartenpaket und KI-Übersicht in DE/AT/CH können abweichen. Die Spalte „Schwierigkeit“ ist eine begründete Schätzung, keine Messung mit Tool-Daten (Ahrefs/Semrush waren nicht verbunden). Vor Entscheidungen 3–4 Kernbegriffe in einem Inkognito-Fenster mit deutschem Standort gegenprüfen.

---

## A) Deutscher Online-Markt

### A1. Suchbegriffe

| Suchbegriff | Was oben steht | Einzelpraxen auf Seite 1? | Schwierigkeit |
|---|---|---|---|
| Paartherapie online | Programme/Portale (paarbalance.de, complicated.life, betterhelp.com/de), Fachartikel (Ärzteblatt, Thieme, DJI-Bericht), Uni-Projekt Theratalk [1][2][3] | kaum, eher über ProvenExpert-Profile | **hoch**: Portale mit hunderten Ratgeberseiten, Fachmedien |
| Paarberatung online | Caritas-Onlineberatung (kostenlos), DJI-Bericht, BetterHelp, PaarBalance [4][5] | vereinzelt | **hoch**: Wohlfahrtsverbände + Portale |
| Paarcoaching online | PaarBalance-Coaching, marriage.com/de, positivepsychology.com/de, Superprof [6] | vereinzelt (z. B. Coburg-Praxis via sellwerk) | **mittel**: viele dünne, maschinell übersetzte Seiten |
| Beziehungscoaching online | Ratgeber (marriage.com/de, positivepsychology), Kursanbieter, Presseportale [7] | kaum echte Praxen | **mittel**: Ergebnisse thematisch schwach, Lücke für gute Praxisseite |
| Online Paartherapie Erfahrungen | **Einzelpraxen dominieren**: Ärzteblatt, Doc Philipp (ProvenExpert), PaarBalance-Kundenstimmen, paartherapeutenpaar.de, hallopsychologe.de, relationacademy.de, moderne-paartherapie-online.com [8] | **ja, mehrere** | **mittel**: wer Bewertungen sichtbar macht (ProvenExpert/Google), rankt |
| Paartherapie online Kosten | Ratgeber: paarbalance.de (Prof. Dr. Ludwig Schindler, aktualisiert 27.10.2026), familie.de, trustlocal, comparis.ch, marriage.com/de, BetterHelp [9][10] | nein | **hoch** für Hauptbegriff; Long-Tail „Preis pro Sitzung online Deutsch Ausland“ mittel |
| Paartherapie online abends | keine passgenauen Treffer; Verzeichnisse, ein Ratgeber [11] | Praxen erwähnen „abends/Wochenende“ nur im Fließtext (moderne-paartherapie-online.com, hallopsychologe.de) [12][13] | **niedrig**: kaum gezielte Seiten |
| Paartherapie online alleine | Fachbücher, BetterHelp, positivepsychology; keine Seite trifft die Frage direkt [14] | nein | **niedrig–mittel**: echte Inhaltslücke |
| Gottman Methode Paartherapie online | marriage.com/de, positivepsychology/de, gottman.com (Englisch); deutschsprachige Praxis nur „Die lila Couch“ (ProvenExpert) [15] | 1 | **niedrig–mittel**: kaum deutschsprachige Gottman-Praxisseiten |
| Sexualtherapie Paare online | Ratgeber (marriage.com/de, apotheken.de, familie.de), Therapeutenprofile auf therapie.de und complicated.life, pro familia [16] | als Verzeichnisprofil | **mittel** |
| Paartherapie binational / zweisprachig | Thieme-Fachbeitrag zu interkulturellen Paaren (2024), marriage.com/de, ein complicated.life-Profil [17] | nein | **niedrig**: keine spezialisierte deutschsprachige Seite gefunden |
| Paartherapie Auswanderer / Expats | Deutsche im Ausland e.V., iamexpat.de-Verzeichnis (nur 3 deutschsprachige Online-Paar-Einträge), expat.com, complicated.life/expat [18][19] | über Verzeichnisse | **niedrig** |

**Folgerung:** Die breiten Begriffe („Paartherapie online“, „Paarberatung online“, „… Kosten“) gehören Portalen, Wohlfahrtsverbänden und Fachmedien. Bei „Erfahrungen“ und allen Nischen (abends, alleine, Gottman, binational, Expats) gibt es **keine** spezialisierte deutschsprachige Seite. Dort ist Seite 1 für eine Einzelpraxis realistisch.

### A2. Die wichtigsten Wettbewerber-Domains

Strukturierte Daten per `curl` am 13.12.2026 geprüft (JSON-LD `@type`).

| Domain | Typ | Was sie gut machen | Schema | Bewertungen | Preise öffentlich |
|---|---|---|---|---|---|
| paarbalance.de | Online-Programm (Selbsthilfe) + Ratgeber | Sehr tiefe Ratgeber mit Autor (Professor) und Aktualisierungsdatum, Kosten-Vergleichstabelle, 6er-FAQ, Stadtseiten (München etc.) [9][20] | Article, Person, Organization, Breadcrumb | Google, ProvenExpert, Trustpilot verlinkt | ja (59 €/Monat, 149 €/Quartal, 499 € lifetime) [9] |
| complicated.life | Therapeut*innen-Verzeichnis (Berlin) | Themen-Landingpages, FAQPage-Markup, Preis-, Sprach- und Online-Filter, Stadtseiten weltweit [21] | FAQPage, Organization, Breadcrumb | – | je Profil |
| instahelp.me | Online-Psychologie-Plattform (AT) | Marke, FAQ, große Bewertungsbasis im Markup [22] | **AggregateRating 4,7 / 13.228**, FAQPage, Product | 13.228 | Preisseite; Erstgespräch zeitweise 29 € statt 49 € [23] |
| betterhelp.com/de | US-Plattform | Massenhaft Stadt-Ratgeber („Paartherapie Aachen/Bonn/Münster …“), grenzt sich als „Beratung“ ab [24] | MedicalOrganization (Abruf 403) | – | nein |
| paartherapeutenpaar.de (früher jornitz-mayer.de) | Paar-Duo, nur online | Klare FAQ (Kosten, Dauer, „muss mein Partner überzeugt sein?“, wirkt online?), Videokurs + Workbook zwischen Sitzungen, 75-Min-Paarsitzung [25] | keins | 5,0 / 23 Google | nein |
| moderne-paartherapie-online.com | Paar-Duo (Nickel), systemisch | Abends/Wochenende, DE + EN, „Intensiv“-Format, Buch als Autoritätssignal [12] | keins | 110+ ProvenExpert, 4,8 Ø | eigene Preisseite |
| hallopsychologe.de | Einzelpraxis M.Sc. Psychologe, nur online | Zielgruppe **Expats**, DE/EN, abends/Wochenende, Gratis-Erstgespräch 20 Min, Selbsttests, englische Schwesterseite .eu [13] | keins | 5,0 / 35+ Google | eigene Preisseite |
| relationacademy.de | Beziehungscoach | Eigene „Methode“ als Marke, 150 € Beziehungsanalyse (90 Min), E-Book 39 €, WhatsApp-Begleitung [26] | AggregateRating 5 / 182 | 87 Google + ProvenExpert | teilweise |
| caritas.de | Wohlfahrtsverband | Kostenlos, anonym, Vertrauen [4] | keins | – | kostenlos |

**Muster, die Ranking und KI-Zitate tragen:**
1. **Bewertungen sichtbar** (ProvenExpert/Google-Widget, teils im Markup).
2. **Preise oder Preisspannen offen**, dazu eine Kosten-Seite mit Krankenkassen-Antwort.
3. **FAQ, die echte Einwände beantworten** (Partner will nicht, wirkt online?, wie viele Sitzungen).
4. **Autorenschaft + Datum** auf Ratgebern (paarbalance).
5. **Format-Merkmale ausgeschrieben**: abends, Wochenende, DE/EN, Expats.

Keine Einzelpraxis kombiniert Gottman + Sexualtherapie + zweisprachig + Expat/Zypern auf eigenen Seiten.

---

## B) Paphos / Zypern lokal

### B1. Wer erscheint

| Anbieter | Ort | Sprachen | Paare? | Format / Preis | Quelle |
|---|---|---|---|---|---|
| Ivy Orphanides (Counselling Psychologist, BPS/HCPC) | Paphos | EN, FR, GR | ja | vor Ort + online | [27][28] |
| Anasia Sokratous MSc (Licensed Psychologist) | Paphos | EN, GR | ja | vor Ort + online | [27][28] |
| Christos Lefkides MSc (Clinical Psychologist) | Paphos-Listing | EN, GR | ja | online | [28] |
| Yosra Badra (Psychotherapist) | Paphos-Listing | AR, EN | ja | online | [28] |
| Themoulla Efrem (Psychologin/Psychotherapeutin) | Paphos, Souniou St. | – | ja | 40–50 € | [29] |
| Dr Andrew Michael & Associates | Paphos/Limassol | EN, GR | – | ab 40 € | [29] |
| Tsampikos Sam Georgallis (Clinical Psychologist) | Geroskipou | – | – | werktags bis 21:30 | [29] |
| **SYTHEC – Systemic Therapy Centrum** | Tremithousa (Aetheria Wellness Hub) | **EN + DE** (Workshops) | „Beziehungsschwierigkeiten (Partner, Familie)“, Paartherapie nicht ausdrücklich | Zoom + vor Ort, Preise nicht sichtbar, nur 1 Testimonial, LocalBusiness-Schema | [30][31] |
| Stephan Meyer (Dipl.-Psych., DBA) | Paphos | **DE + EN** | nein, nur Einzel | nur online/Text, 100 €/45 Min, Gratis-Intro 30 Min | [32] |

**Google-Bewertungen:** Mit dem Werkzeug nicht sichtbar. Louisas eigene Google-Prüfung vom 12.12.2026: Kartenpaket und KI-Übersicht für „couples therapy paphos“ zeigen nur griechisch-zypriotische Psycholog*innen mit **20–60 Bewertungen**; für „Paartherapie Paphos“ (DE) nennt die KI-Übersicht Brandt bereits an erster Stelle (siehe `seo-plan-paartherapie.md`).

**Deutschsprachige Paartherapie in Paphos:** **Keine eindeutige gefunden.** Am nächsten kommen SYTHEC (DE-Workshops, systemisch, nicht klar als Paarangebot) und Stephan Meyer (DE, nur Einzelpersonen, online). Annina Tonkov (systemisch, DE/EN) sitzt laut Profil in Nikosia [33], Stefanie Christodoulou (DE) in Larnaka [34]. Hinweis: Eine Suchzusammenfassung nannte Irina Sukacheva als deutschsprachig. Ihr Profil sagt **EN + RU**, online, 80 €/50 Min [35]. Die Nische „deutschsprachige Paartherapie Paphos/Zypern“ ist faktisch frei.

**Hinweis:** Auf TherapyRoute und in Kartenpaketen konkurriert Louisa mit registrierten Psychologinnen. Die Positionierung „Coaching/Paarberatung, Deutsch + Englisch, Gottman + Sexualtherapie“ ist der Unterschied, nicht der Titel.

### B2. Expat-Medien & Communities (Outreach-Ziele)

| Ziel | Was | Hebel | Quelle |
|---|---|---|---|
| Facebook „Deutsche in Zypern“ | geschlossene Gruppe, laut People1 8.000+ Mitglieder, eigene Paphos-Threads (Zahl unbelegt) | Empfehlungen, Expertinnen-Beitrag | [36] |
| DACH-Stammtisch Paphos | monatlich, 30–80 Teilnehmende laut People1 | persönlich, Vortrag „Auswandern als Paar“ | [36] |
| Deutschsprachiger Treffpunkt Paphos (DTP) | jeden 1. Dienstag, 18 Uhr, Hotel Roman; gelistet bei Deutsche im Ausland e.V. | Vortrag, Flyer | [37] |
| Deutsche im Ausland e.V. (DIA) | Ratgeber „Eingewöhnung im Ausland“ verweist auf deutschsprachige Online-Beratung | Backlink/Eintrag als Angebot | [18][37] |
| Perspektive Ausland (Blog/Podcast) | Zypern-Ratgeber 2026, Podcast laut People1 12.000+ Hörer/Monat | Podcast-Gast, Gastbeitrag | [36][38] |
| auswandern-und-leben-auf-zypern-ltd.de, zypern-ltd.com, auswandern-info.com | deutschsprachige Auswanderer-Portale mit Paphos-Fokus (kommerziell) | Gastartikel „Beziehung nach dem Umzug“ | [39] |
| Paphos Life | lokale News + Branchenverzeichnis (Kategorie Medical/Healthcare) | Verzeichniseintrag, News | [40] |
| AngloInfo Cyprus | wöchentliche Lokalnachrichten + Counselling-Verzeichnis; in Paphos nur 2 Einträge, keiner für Paare | Eintrag | [34][41] |
| expat.com Paphos / Expat Exchange Kato Paphos | Foren; Paphos-Netzwerk ca. 235 Mitglieder | Business-Eintrag, hilfreiche Forenantworten | [42] |
| InterNations Cyprus, r/cyprus | EN, laut People1 2.500+ bzw. 35.000+ Mitglieder | Events Paphos, Reddit-Antworten (KI-relevant, siehe C) | [36] |

Ein aktives **deutschsprachiges Nachrichtenmedium** für Zypern wurde nicht gefunden [43]. Features über Therapeut*innen in Paphos in Cyprus Mail, In-Cyprus oder Philenews wurden nicht gefunden [44]. Dort wäre eine Geschichte also neu, etwa „Expat-Paare unter Druck“ mit Louisa als Expertin.

---

## C) KI-Suche / GEO: Was wirkt (Stand Ende 2025 bis 2026)

### C1. Wie die Systeme Quellen holen

| System | Index / Abruf | Belegt? |
|---|---|---|
| Google AI Overviews / AI Mode / Gemini | Google-Index. „Keine zusätzlichen Anforderungen“, keine Spezial-Optimierung nötig; Seite muss indexiert und snippet-fähig sein [45]. Empfohlen: einzigartige, nicht austauschbare Inhalte, gute Page Experience, Schema passend zum sichtbaren Text, Business Profile aktuell [46] | offiziell |
| ChatGPT Search | eigener Crawler **OAI-SearchBot** (darf nicht blockiert sein), Referrals mit `utm_source=chatgpt.com` [47]; lokale Suchen laufen laut Analysen meist über Bing-Ergebnisse, Firmenwebsites sind die häufigste Quelle (58 %) [48]; Yelp lizenziert Bewertungen an OpenAI (Juli 2026) [49] | teils offiziell, teils Studien |
| Microsoft Copilot / Bing | Bing-Index. **AI Performance**-Report in Bing Webmaster Tools seit 10.02.2026 (Zitate, Grounding-Queries, Zitate je Seite; keine Klicks), Juni 2026 erweitert um Intents/Citation Share [50][51]. Microsoft empfiehlt: klare Überschriften, Tabellen, FAQ; Belege/Daten; Aktualität; IndexNow; Bing Places [50] | offiziell |
| Perplexity | eigener Crawler PerplexityBot (robots.txt laut Perplexity respektiert; Cloudflare dokumentierte 2025 verdeckte Crawler) [52][53] | offiziell + Streit |
| Claude | Websuche über **Brave Search** (Subprozessor-Liste März 2025; Zitate deckten sich mit Brave-Ergebnissen) [54] | gut belegt, nicht technisch dokumentiert |

Für louisabrandt.com: `robots.txt` erlaubt GPTBot, OAI-SearchBot, ClaudeBot usw. bereits (am 13.12. geprüft).

### C2. Was Zitate nachweislich erhöht

| Maßnahme | Evidenz | Stärke |
|---|---|---|
| **Zitate/Quotes, Statistiken, Quellenangaben** im Text | Princeton/KDD-2024-GEO-Studie: Quotation Addition +42,6 %, Statistics Addition +32,8 %, Cite Sources +27,7 % Sichtbarkeit (GEO-bench); auf Perplexity +21–22 % bzw. +9 %. **Schwächer gerankte Quellen profitieren am meisten** (Rang 5: Cite Sources +115 %). Keyword-Stuffing −8,7 % [55][56] | **experimentell** (Laborbenchmark, nicht Live-Google) |
| **Erwähnungen der Marke auf fremden Seiten** | Ahrefs, 75.000 Marken: Web-Mentions korrelieren mit AI-Overview-Sichtbarkeit (ρ 0,664), Backlinks nur 0,218; 26 % der Marken null Erwähnungen [57] | **Korrelation**, stark |
| **Reddit, YouTube, Wikipedia, LinkedIn** als Fremdquellen | Je nach Studie sind Reddit oder Wikipedia meistzitiert. ChatGPT kappte Reddit-Zitate im Sept. 2025 von ca. 60 % auf ca. 10 % der Antworten (Semrush); Peec AI sieht Reddit plattformübergreifend vorn [58] | Korrelation, **volatil** |
| **Aktualität** | Ahrefs (17 Mio. Zitate): zitierte Seiten im Schnitt ca. 1.064 Tage alt vs. 1.432 bei organischen Ergebnissen; ChatGPT am stärksten. Datum ändern ohne Inhalt hilft nicht. Seer: ca. 50 % der Perplexity-Zitate aus 2025 [59] | Korrelation |
| **Struktur: Antwort zuerst, Überschriften, Tabellen, FAQ** | Microsoft-Empfehlung [50]; Google: Inhalte klar vom Rest trennen [46] | Herstellerempfehlung, nicht quantifiziert |
| **Konsistente Entität** (gleicher Name, Titel, Angebot überall) | Microsoft: „Reduce ambiguity“ über Text/Bild/Video [50]; Ahrefs: Branded Anchors ρ 0,527 [57] | Empfehlung + Korrelation |
| **Bewertungen / lokale Profile** | Google: Business Profile aktuell halten [46]; Microsoft: Bing Places [50]; Yelp→ChatGPT [49]; Whitespark/BrightLocal zu Bewertungsportalen [48] | teils offiziell |
| **IndexNow** | Microsoft: hält Inhalte in Suche + KI aktuell; 50 % der geklickten neu indexierten Bing-URLs kommen über IndexNow; **kein Ranking-Vorteil** [60]. Wirkung auf ChatGPT nicht belegt | offiziell für Bing |
| **Schema.org (JSON-LD)** | Ahrefs-Kontrollstudie (1.885 Seiten, Aug. 2025–März 2026): **kein Zitat-Zuwachs** in AI Overviews/AI Mode/ChatGPT. Korrelation (cited pages 3× öfter mit JSON-LD) erklärt sich durch Site-Qualität. Systeme lesen beim Live-Abruf v. a. sichtbares HTML [61] | **kausal: kein Effekt** (bei bereits zitierten Seiten) |
| **llms.txt** | Google (Mueller, Juni 2025): kein KI-System nutzt es; Ahrefs Mai 2026: 97 % der Dateien bekamen null Abrufe; SE Ranking: kein Zusammenhang mit Zitaten [62] | **kein Nutzen belegt**; harmlos, kein Aufwand mehr reinstecken |

**Spekulativ / unbelegt:** „Prompt-optimierte“ Texte für bestimmte LLMs, Foursquare als ChatGPT-Lokalquelle (Studie fand 0 % Zitatanteil [48]), dass IndexNow ChatGPT direkt beschleunigt, Schema als Zitat-Hebel.

**Für Louisa abgeleitet:** In den Nischen ist ihre Seite eine schwach gerankte Quelle. Genau dort wirken laut GEO-Studie Belege, Zahlen und Zitate am stärksten. Also auf jeder Landingpage: eine direkte Antwort in 2 Sätzen, 1–2 belegte Zahlen (z. B. aus Gottman-Forschung, mit Quelle), Preis, Tabelle, FAQ. Dazu Erwähnungen auf fremden Seiten (Expat-Portale, Podcasts, Verzeichnisse) aufbauen und den AI-Performance-Report in Bing Webmaster Tools aktivieren.

---

## D) Rechtliche Kurznotiz DE/AT

> **Keine Rechtsberatung.** Zusammenfassung öffentlich zugänglicher Quellen. Vor Werbekampagnen von einer Fachanwältin bzw. einem Fachanwalt (Wettbewerbs-/Heilpraktikerrecht, für AT Gewerberecht) prüfen lassen.

**Deutschland**
- **HeilprG § 1:** Erlaubnispflichtig ist die berufsmäßige Ausübung von Heilkunde ohne ärztliche Approbation. Reine **Beratung** nicht kranker Menschen (Lebenskrisen, Beziehungsprobleme, Coaching) braucht keine Erlaubnis. therapie.de empfiehlt sie trotzdem, weil die Grenze in der Praxis unscharf ist [63][64].
- **Werbung entscheidet mit:** Wer mit Heilung, Linderung, Diagnosen oder Krankheitsbegriffen (Depression, Trauma, Angststörung) wirbt, rückt in Richtung Heilkunde. Dann drohen Verstöße gegen §§ 3, 5 HWG und § 5 UWG; § 15 HWG: Bußgeld bis 50.000 €; Abmahnungen durch Mitbewerber und Verbraucherverbände [65][66].
- **„Therapie“/„Paartherapie“** ist als Wort nicht geschützt. Riskant ist der Eindruck einer heilkundlichen bzw. psychotherapeutischen Behandlung (§ 5 UWG). Ein Urteil speziell zu „Paartherapie“ durch Coaches wurde nicht gefunden [66]. **„Psychotherapeut*in“ ist geschützt** [67].
- **Praxis:** „Paartherapie & Beziehungscoaching“ nur zusammen mit dem Hinweis „keine Heilkunde / ersetzt keine Psychotherapie; bei psychischen Erkrankungen bitte ärztliche oder psychotherapeutische Hilfe“. Keine Erfolgsversprechen, keine Testimonials mit Heilwirkung. Keine Titel „Psychologin“ oder „Psychotherapeutin“. M.Sc. nur als Abschluss nennen.

**Österreich**
- **PThG 2024** (BGBl. I 49/2024, in Kraft seit 01.01.2025) schützt „Psychotherapeut:in“. **§ 8 Abs. 7** verbietet Nichtberechtigten **verwechselbare** Bezeichnungen und Bezeichnungen, die eine Berechtigung zur Psychotherapie nahelegen [68][69].
- **Paarberatung** gilt als Teil des reglementierten Gewerbes **Lebens- und Sozialberatung** (GewO). Das PThG lässt dieses Gewerbe unberührt. Die WKO nennt „psychosoziale Beratung“ als vorgesehene Bezeichnung [70][71].
- **Folge für AT-Werbung:** „Paartherapie“ ist in Österreich heikler als in DE, wegen der Verwechslungsgefahr mit Psychotherapie. Für AT-Zielseiten besser „Paarberatung“ / „Paarcoaching“ verwenden. Ob grenzüberschreitende Online-Beratung aus Zypern eine Gewerbeberechtigung oder Anzeige (EU-Dienstleistungsfreiheit) erfordert, ist **offen** und muss geprüft werden.

**Zypern:** Keine Registrierung beim Psychologenrat, daher nirgends „psychologist“ (siehe `verzeichnisse-zypern.md`).

---

## Quellen
[1] https://www.paarbalance.de/en/paartherapie-online/ · [2] https://complicated.life/de/finde-hilfe/paartherapie · [3] https://theratalk.psych.uni-goettingen.de/pdf/dajeb_artikel_theratalk.pdf · https://www.aerzteblatt.de/archiv/paarberatung-online-wege-aus-dem-beziehungsstress-86afeb15-74c0-485f-9a26-c941e9b3adca
[4] https://www.caritas.de/hilfeundberatung/onlineberatung/paarberatung/ · [5] https://www.dji.de/fileadmin/user_upload/dasdji/news/2020/DJI_Online_Paarberatung_Abschlussbericht.pdf
[6] https://www.paarbalance.de/en/coaching/ · https://www.marriage.com/de/advice/counseling/what-is-marriage-coaching/ · https://sellwerk.de/firmenprofil/sabine-schwarz-sasch
[7] https://www.marriage.com/de/advice/counseling/relationship-coaching/ · https://positivepsychology.com/de/beziehungscoach-zertifizierung/
[8] https://www.aerzteblatt.de/archiv/online-paartherapie-tragfaehige-therapeutische-beziehung-a148a7c9-46ea-4d0e-816a-9e1abe462567 · https://www.provenexpert.com/de-de/doc-philipp-paartherapie-online/ · https://www.paarbalance.de/kundenfeedback/
[9] https://www.paarbalance.de/paartherapie-kosten/ · [10] https://www.familie.de/familienleben/eltern/paartherapie-kosten-auf-diese-finanziellen-belastungen-muessen-sich-paare-einstellen/ · https://www.comparis.ch/krankenkassen/leistungen/paartherapie · https://trustlocal.de/kosten/paartherapie-kosten/
[11] https://www.onedoc.ch/de/paartherapie · [12] https://www.moderne-paartherapie-online.com/ · [13] https://hallopsychologe.de/
[14] https://www.betterhelp.com/de/artikel/beratungsformen/paartherapie-bei-konflikten-gibt-es-untetstützung-durch-die-krankenkasse/
[15] https://www.marriage.com/de/advice/counseling/gottman-method-of-couples-therapy/ · https://www.provenexpert.com/die-lila-couch-praxis-fuer-paartherapie/
[16] https://www.marriage.com/de/advice/therapy/sex-therapy/ · https://www.therapie.de/profil/kegel/ · https://complicated.life/de/finde-einen-therapeuten/berlin/paartherapeutin-sexualtherapeutin-tabea-zorn · https://www.profamilia.de/en/angebote-vor-ort/hessen/translate-to-en-frankfurt-westend/translate-to-en-paar-u-sexualberatung
[17] https://www.thieme-connect.com/products/ejournals/html/10.1055/a-2192-1399 · https://www.marriage.com/de/advice/therapy/intercultural-couples-therapy/
[18] https://www.deutsche-im-ausland.org/news/news-details/unterstuetzung-bei-der-eingewoehnung-im-ausland-und-hilfe-im-krisenfall.html · [19] https://www.iamexpat.de/lifestyle/wellbeing/psychologists-therapists-counsellors-germany/online/couples-therapy/german-speaking · https://complicated.life/find-help-with/expat-life
[20] https://www.paarbalance.de/en/paartherapie-muenchen/ · [21] https://complicated.life/de/finde-hilfe/paartherapie · [22] https://instahelp.me/de/ · [23] https://www.mydealz.de/gutscheine/30-minutiges-erstgesprach-fur-29-eur-statt-49-eur-bei-instahelp-psychologische-online-beratung-2852587
[24] https://www.betterhelp.com/de-DE/couples-therapy · https://www.betterhelp.com/de/artikel/beratungsformen/paartherapie-und-paarberatung-aachen-wie-eine-paartherapie-deine-beziehung-retten-kann/
[25] https://paartherapeutenpaar.de/paartherapie · [26] https://relationacademy.de/
[27] https://www.therapyroute.com/therapist/dr-ivy-orphanides-paphos-cy · https://www.therapyroute.com/therapist/anasia-sokratous-paphos-cyprus · [28] https://www.therapyroute.com/marriage-and-couples-counselling/cyprus/paphos
[29] https://www.whatclinic.com/psychotherapists/cyprus/paphos/psychology-psychotherapy-and-counselling-cyprus · https://www.whatclinic.com/psychotherapists/cyprus/paphos/themoulla-efrem · https://tsampikos.pages.dev/
[30] https://www.therapy-centrum.com/ · [31] https://www.therapy-centrum.com/practice · [32] https://complicated.life/find-a-therapist/paphos/psychologist-coach-stephan-meyer
[33] https://complicated.life/find-a-therapist/nicosia/clinical-psychologist-systemic-therapist-annina-tonkov · [34] https://angloinfo.com/cyprus/directory/health/counselling · [35] https://complicated.life/find-a-therapist/pafos/counsellor-irina-sukacheva
[36] https://people1.de/auswanderer-communities-zypern-2026/ (Zahlen nicht unabhängig belegt) · [37] https://www.deutsche-im-ausland.org/adressen-im-ausland/deutschsprachiger-treffpunkt-paphos.html
[38] https://www.perspektiveausland.com/auswandern-nachteile/nachteile-auswandern-zypern · [39] https://auswandern-und-leben-auf-zypern-ltd.de/news/ · https://zypern-ltd.com/auswandern/auswanderberatung-zypern/ · https://auswandern-info.com/zypern/
[40] https://www.paphoslife.com/directory/healthcare · [41] https://www.angloinfo.com/cyprus/news/regional/cyprus-local-news-for-week-of-02-november-2026-6ae9b1cf16698
[42] https://www.expat.com/en/network/europe/cyprus/paphos · https://www.expatexchange.com/2043/cf/Living-in-Kato-Paphos-Cyprus
[43] Suche „Zypern Nachrichten deutsch“ ohne Treffer für ein aktives Medium; nur Euronews-DE-Themenseite: https://de.euronews.com/location/europa/zypern?p=3 · [44] https://www.expatfocus.com/cyprus/guide/cyprus-mental-health
[45] https://developers.google.com/search/docs/appearance/ai-features · https://developers.google.com/search/docs/fundamentals/ai-optimization-guide · [46] https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search
[47] https://help.openai.com/en/articles/12627856-publishers-and-developers-faq · [48] https://searchengineland.com/how-does-chatgpt-conduct-local-searches-454894 · https://brightlocal.com/research/uncovering-chatgpt-search-sources/ · https://www.localfalcon.com/blog/chatgpt-local-search-data-sources-where-does-business-info-come-from · [49] https://axios.com/2026/07/23/yelp-reviews-chatgpt-geo-partnership
[50] https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview · [51] https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare
[52] https://docs.perplexity.ai/docs/perplexitybot · https://intercom.help/perplexity-ai/en/articles/10354969-how-does-perplexity-follow-robots-txt · [53] https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/
[54] https://simonwillison.net/2025/Mar/21/anthropic-use-brave/ · https://techcrunch.com/2025/03/21/anthropic-appears-to-be-using-brave-to-power-web-searches-for-its-claude-chatbot/
[55] https://arxiv.org/abs/2311.09735 · [56] https://arxiv.org/html/2311.09735v3 · [57] https://ahrefs.com/blog/ai-overview-brand-correlation/
[58] https://www.semrush.com/blog/most-cited-domains-ai/ · https://ahrefs.com/blog/top-10-most-cited-domains-ai-assistants · https://searchengineland.com/ai-search-engines-cite-reddit-youtube-and-linkedin-most-study-473138
[59] https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/ · https://www.seerinteractive.com/insights/study-ai-brand-visibility-and-content-recency
[60] https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search · https://datatracker.ietf.org/meeting/123/materials/slides-123-maprg-sessa-indexnow-a-real-time-protocol-for-measurable-web-indexing-efficiency
[61] https://ahrefs.com/blog/schema-ai-citations/ · https://www.searchenginejournal.com/schema-markup-didnt-move-ai-citations-ahrefs-test/574568/
[62] https://www.seroundtable.com/google-llms-txt-39607.html · https://ahrefs.com/blog/de/llms-txt-studie/ · https://www.optimizely.com/field-notes/articles/does-llms-txt-work/
[63] https://www.gesetze-im-internet.de/heilprg/__1.html · [64] https://www.therapie.de/psyche/info/fragen/wichtigste-fragen/psychotherapie-heilprg/
[65] https://www.onwalt.de/akademie/heilversprechen-coaching · https://www.gesetze-im-internet.de/heilmwerbg/BJNR006049965.html · [66] https://epaper.zwp-online.info/epaper/10670/export-article/48 · https://www.onwalt.de/akademie/rechtssicher-coachen
[67] https://www.aerztezeitung.de/Wirtschaft/Psychotherapeut-geschuetzter-Name-221801.html
[68] https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2024_I_49/BGBLA_2024_I_49.html · [69] https://www.jusline.at/gesetz/pthg_2024/paragraf/8
[70] https://www.bundeskanzleramt.gv.at/dam/jcr:718fafc6-30bb-4d12-a2c3-636149997084/92_14_gesetz.pdf · [71] https://www.wko.at/wien/gewerbe-handwerk/personenberatung-betreuung/2018-folder-paarberatung-fv-pb.pdf · https://wko.at/wien/gewerbe-handwerk/psychosoziale-beraterin-psychosozialer-berater.pdf
