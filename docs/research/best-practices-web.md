# Best Practices für die Website: SEO, KI-Suche, Navigation, Inhalte, Conversion

Recherche vom 18.12.2026 für louisabrandt.com (Einzelpraxis Paarcoaching, DE-Hauptsprache, EN unter /en, vorgerenderte React-Seite).
Ergänzt `docs/seo-plan-paartherapie.md`, `docs/research/wettbewerb-und-ki-seo.md` und `docs/research/websites-vorbilder.md` (Wettbewerb und Vorbilder stehen dort, hier geht es um die Regeln).

**Kennzeichnung in diesem Dokument**

| Marke | Bedeutung |
|---|---|
| **[G]** | Dokumentierte Vorgabe von Google (Search Central, Spam-Richtlinien, Quality Rater Guidelines) |
| **[F]** | Forschung oder Studie (NN/g-Usability-Studien, Fachzeitschriften, große Datenstudien) |
| **[P]** | Praxiswissen anerkannter Fachquellen (Ahrefs, Semrush, Search Engine Land, Branchen-Blogs). Erfahrungswerte, keine Regeln |
| **[M]** | Meine Einschätzung bzw. Empfehlung für Brandt, abgeleitet aus den Quellen. Keine Quelle sagt das wörtlich |

Rechtliche Punkte (Abschnitt 7) sind **keine Rechtsberatung**.

---

## 0. Die wichtigsten Regeln auf einen Blick (priorisiert)

1. **Angebot und Wissen trennen, aber verlinken.** Situationsseiten („Für Auswanderer“, „Lust & Sexualität“ …) sind Angebotsseiten (Absicht: Hilfe finden). Ratgeber-Artikel sind Wissensseiten (Absicht: etwas verstehen). Situationsseiten gehören unter das Angebot, nicht in den Ratgeber. [M, gestützt auf NN/g Information Scent und Googles Doorway-Definition]
2. **Keine Seiten für Synonyme.** „Paartherapie online“, „Paarberatung online“ und „Eheberatung online“ beantworten weitgehend dieselbe Suchabsicht. Google nennt „substantially similar pages“ ausdrücklich als Doorway-Beispiel. Eine starke Seite schlägt drei ähnliche. [G + P]
3. **Jede Situationsseite muss „Endstation“ sein.** Sie braucht eigene Inhalte, die es nur dort gibt (eigene Fragen, eigener Ablauf, eigene Beispiele, eigene FAQ). Sie darf nicht nur zur Kontakt- oder Coaching-Seite weiterleiten. [G]
4. **Situationsseiten über eine sichtbare Übersicht erreichbar machen** (Dropdown „Paarberatung“ und Übersichtsseite „Wobei ich begleite“). Google beschreibt Doorways als Seiten, die „closer to search results than a clearly defined, browseable hierarchy“ sind. [G]
5. **Hauptmenü: 4–5 klare Punkte plus ein Buchungs-Button.** Auf dem Desktop sichtbar, nicht hinter einem Hamburger. Begriffe so, wie Kund:innen sie benutzen. Aktuelle Seite markieren. [F]
6. **Preise offen zeigen**, inklusive Dauer, Format und was enthalten ist. Fehlende Preise sind in Usability-Studien ein Hauptgrund, eine Seite zu verlassen. [F]
7. **Die echten Hürden ansprechen:** Kosten, „Wo fange ich an?“, der zögernde Partner, Vertrauen, unklarer Ablauf, Scham. Diese Gründe nennen Paare in Studien selbst. [F]
8. **Ein niedrigschwelliger erster Schritt** (kostenloses Kennenlernen o. ä.) als einziger Haupt-Call-to-Action, auf jeder Seite gleich formuliert. [P]
9. **Vertrauen vor Expertise:** Wer bist du, was kannst du, was nicht (keine Psychotherapie, Krisenhinweis), Kontakt, Impressum, echte Bewertungen auf Drittplattformen. „Trust is most important.“ [G]
10. **Ratgeber-Artikel mit Autorin, Datum, Quellen und eigener Erfahrung.** Jeder Artikel verlinkt im Text auf genau die passende Situationsseite und auf die Übersicht. [G + P]
11. **Für KI-Suche gibt es keinen Sonderweg.** Google sagt: gutes SEO genügt. Es bringt nichts, Inhalte für KI zu zerstückeln oder Seiten für Keyword-Varianten zu bauen. Was hilft: eigene Aussagen, Zahlen, Zitate, Quellen und Erwähnungen der Marke außerhalb der eigenen Seite. [G + F]
12. **Keine Heilversprechen, „Psychotherapeutin“ ist geschützt, „Paartherapie“ als Selbstbezeichnung ist riskant.** Vor dem Ausbau der „Paartherapie“-Seiten rechtlich prüfen lassen. [Rechtsquellen + P]

---

## 1. Navigation und Informationsarchitektur

### 1.1 Was die Forschung zu Menüs sagt

- **Auf dem Desktop sichtbar, auf dem Handy notfalls Hamburger.** „Menus shouldn't be hidden when you have plenty of space to display them.“ Der Hamburger sei auf kleinen Bildschirmen „a necessary evil“. [F] NN/g, *Menu-Design Checklist: 17 UX Guidelines* – https://www.nngroup.com/articles/menu-design/
- **Versteckte Navigation wird halb so oft gefunden.** NN/g-Studie (179 Teilnehmende, 6 Websites): Versteckte Navigation senkt die Auffindbarkeit fast um die Hälfte, auf dem Desktop stärker als mobil. Wenn ein Hamburger nötig ist: groß, beschriftet, fixiert. [F] https://www.nngroup.com/articles/hamburger-menus/ · https://www.nngroup.com/articles/find-navigation-desktop-not-hamburger/
- **Die aktuelle Position zeigen.** „Failing to indicate the current location is probably the single most common mistake we see on website menus.“ [F] https://www.nngroup.com/articles/menu-design/
- **Bekannte Begriffe statt eigener Wortschöpfungen.** „Stick to terminology that clearly describes your content.“ Markennamen und Fachwörter werden übersprungen, auch wenn sie korrekt sind. [F] https://www.nngroup.com/articles/menu-design/ · NN/g, *Information Scent* (Budiu, 2020) – https://www.nngroup.com/articles/information-scent/
- **„7 ± 2“ ist ein Mythos.** „It's fine to have longer menus (if needed), because users don't have to memorize the full list of menu items.“ (Nielsen, 2009) [F] https://www.nngroup.com/articles/short-term-memory-and-web-usability/ – Für eine kleine Seite heißt das trotzdem: so wenige Punkte wie nötig, weil jeder Punkt Aufmerksamkeit kostet. [M]
- **Höchstens zwei Menüebenen.** Mehr als zwei Ebenen Untermenü seien „highly inadvisable“. [F] https://www.nngroup.com/articles/menu-design/
- **Mobile Leisten fassen höchstens etwa 5 Punkte.** „If your site has more than 5 options, it's hard to fit them in a tab or navigation bar.“ [F] NN/g, *Basic Patterns for Mobile Navigation* (2015) – https://www.nngroup.com/articles/mobile-navigation-patterns/
- **Information Scent:** Nutzer:innen klicken den Link, der am deutlichsten verspricht, ihr Problem zu lösen. Das Etikett ist der wichtigste Faktor, dazu kommen der Kontext und kurze Beschreibungen. „Mehr erfahren“ ist schwach. [F] https://www.nngroup.com/articles/information-scent/

### 1.2 Footer

NN/g (*Footers 101*, Fessenden 2019) – https://www.nngroup.com/articles/footers/ [F]
- Der Footer ist die „letzte Anlaufstelle“ für Dinge, die man oben nicht gefunden hat. Er stört niemanden, der schon fündig wurde.
- Pflicht für alle Seiten: Kontakt, Datenschutz, Impressum/AGB. Diese Links gehören in den Footer, **auch wenn sie oben schon stehen**.
- Kleine Websites (etwa 25 Seiten oder weniger) dürfen eine vollständige Sitemap im Footer zeigen.
- Weniger bekannte Marken profitieren von Vertrauenselementen im Footer (Bewertungen, Auszeichnungen).
- Footer nicht verstecken, nicht einklappen, keine Mini-Schrift.

**Übertragen auf Brandt [M]:** Der Footer ist der richtige Ort für die **vollständige Liste der Situationsseiten** (wie bei Esther Perel die Spalte „Topics“), für die Ratgeber-Themen, Kontakt, Bewertungslink und Rechtliches. Das entlastet das Hauptmenü.

### 1.3 Breadcrumbs

NN/g (*Breadcrumbs: 11 Design Guidelines*, 2018, geprüft 2026) – https://www.nngroup.com/articles/breadcrumbs/ [F]
- Nötig bei tiefen Seiten, vor allem für Besucher:innen, die über Google direkt auf einer Unterseite landen.
- Bei flachen Seiten mit 1–2 Ebenen nicht nötig. Dort reicht es, den übergeordneten Bereich deutlich zu zeigen (z. B. im Menü markiert).
- Wenn vorhanden: Hierarchie, nicht Verlauf. Aktuelle Seite als letztes, nicht verlinktes Element. Mobil nur die letzte Ebene zeigen.

**Für Brandt [M]:** Ratgeber-Artikel und Situationsseiten bekommen eine kurze Zeile „Ratgeber › Artikel“ bzw. „Paarberatung › Für Auswanderer“. Das hilft Leser:innen, die aus Google kommen, und gibt Google die Struktur. Dazu passend BreadcrumbList-Daten (nur wenn die Zeile sichtbar ist, siehe 6.3).

### 1.4 Wissen und Angebot: Warum Situationsseiten nicht in den Ratgeber gehören

Louisas Frage: „Macht es nicht Sinn, das auch unter ‚Ratgeber' einzuordnen, oder was ist da der Unterschied?“

| | Situationsseite (Angebot) | Ratgeber-Artikel (Wissen) |
|---|---|---|
| Suchabsicht | „Ich suche Hilfe für *unsere* Lage“ (z. B. „Paarberatung für Auswanderer“) | „Ich will etwas verstehen“ (z. B. „Was tun, wenn immer derselbe Streit kommt“) |
| Ziel der Seite | Vertrauen und Buchung | Antwort geben, Expertise zeigen |
| Inhalt | Für wen, wie ich arbeite, Ablauf, Preis, FAQ, Buchung | Erklärung, Forschung, Übungen, Quellen |
| Call-to-Action | stark, mehrfach | einmal im Text, einmal am Ende, zurückhaltend |
| Ort in der Navigation | unter „Paarberatung“ | unter „Ratgeber“ |

Begründung:
- **Information Scent [F]:** Wer im „Ratgeber“ klickt, erwartet Artikel. Findet er dort Verkaufsseiten, fühlt sich das wie ein Köder an („avoid clickbait … erodes trust“). https://www.nngroup.com/articles/information-scent/
- **Klare Hierarchie [G]:** Google beschreibt Doorways als „substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy“. Eine sichtbare Angebotsübersicht mit den Situationsseiten ist genau die „browseable hierarchy“. https://developers.google.com/search/docs/essentials/spam-policies#doorways
- **Themen-Cluster [P]:** Die übliche Struktur ist eine Übersichtsseite (Pillar) mit Unterseiten, die gegenseitig verlinkt sind. Ein Cluster pro Absicht. Hier gibt es zwei Cluster: Angebot (Coaching ↔ Situationsseiten) und Wissen (Ratgeber ↔ Artikel), verbunden durch Links im Text. Semrush, *Topic Clusters* (Lindley, 7.9.2026) – https://www.semrush.com/blog/topic-clusters/
- **Vorbilder:** Gottman Institute trennt im Menü „Couples“ (Angebote, Produkte) und „Blog“ (Themen). Esther Perel trennt „Products“, „Resources“ und „Topics“. (siehe `websites-vorbilder.md`)

### 1.5 Empfohlene Struktur für louisabrandt.com [M]

**Desktop-Hauptmenü (4 Punkte + Button):**

```
Paarberatung ▾    Themenkurse    Ratgeber    Über mich        [Kennenlernen buchen]
```

**Dropdown „Paarberatung“** (eine Ebene, keine Unter-Untermenüs):

```
Ablauf & Preise            → /coaching (heutige Coaching-Seite, Pillar des Angebots)
─ Für eure Situation ─
Online-Paarberatung        → eine konsolidierte Seite (siehe Abschnitt 2)
Paarberatung in Paphos     → Vor-Ort-Seite
Lust & Sexualität          → Situationsseite
Auswanderer & binationale Paare → Situationsseite
Ehe in der Krise / Trennung überlegen → nur falls neu positioniert (Abschnitt 2.3)
─ Ansatz ─
Gottman-Methode            → Methodenseite
RELA App                   → Produkt (oder Footer + Startseiten-Abschnitt)
```

Begründungen:
- **„Paarberatung“ statt „Coaching“ als Menüwort:** So suchen und sprechen Kund:innen. „Coaching“ allein sagt nicht, worum es geht (Information Scent). Rechtlich sicherer als „Paartherapie“ (Abschnitt 7).
- **„Kontakt“ wird zum Button.** Ein deutlicher, immer gleicher Haupt-Call-to-Action ersetzt den Menüpunkt. Die Kontaktseite bleibt im Footer verlinkt.
- **RELA App:** Wenn sie nicht direkt Umsatz bringt oder vor allem Bestandskund:innen dient, gehört sie nicht ins Hauptmenü, sondern in den Footer, auf die Coaching-Seite und als Abschnitt auf die Startseite.
- **Übersichtsseite „Wobei ich begleite“** (oder die Coaching-Seite selbst übernimmt das): Kacheln mit allen Situationsseiten, je ein Satz Beschreibung. Das ist die „browseable hierarchy“ und die Pillar-Seite des Angebots.
- **Mobil:** Hamburger mit sichtbarer Beschriftung „Menü“, darin dieselbe Struktur aufgeklappt (keine zweite Ebene zum Antippen). Daneben dauerhaft sichtbar der Buchungs-Button. NN/g empfiehlt, versteckte Navigation groß und fixiert zu gestalten.
- **Footer (4 Spalten):** Paarberatung (alle Situationsseiten) · Ratgeber (Themen oder die 5 wichtigsten Artikel) · Louisa Brandt (Über mich, Kontakt, Bewertungen, Instagram/LinkedIn) · Rechtliches (Impressum, Datenschutz, AGB). Dazu die Sprachumschaltung.

Zur Kritik an den „Sessions“ im Menü, die alle gleich heißen: NN/g verlangt Etiketten, die sich deutlich unterscheiden und genau sagen, was dahinter ist. Gleichlautende Menüpunkte verletzen genau das. Die Lösung oben ersetzt sie durch je ein unterscheidbares Etikett pro Situation. [F + M]

---

## 2. Doorway-Seiten und Kannibalisierung

### 2.1 Was Google sagt [G]

Google Spam Policies – https://developers.google.com/search/docs/essentials/spam-policies

> „Doorway abuse is when sites or pages are created to rank for specific, similar search queries.“

Beispiele dort (Auszug):
- „Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page“
- „Generating pages to funnel visitors into the actual usable or relevant portion of a site“
- „Creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy“

Scaled Content Abuse: „many pages are generated for the primary purpose of manipulating search rankings and not helping users“. Die Quality Rater Guidelines (Stand 10.12.2026, Abschnitt 4.6.5) nennen als Beispiel ausdrücklich automatisierte Umformulierungen wie „synonymizing, translating“. https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf

Google zu KI-Funktionen in der Suche – https://developers.google.com/search/docs/appearance/ai-features
- Viele Seiten für Suchvarianten zu bauen hilft nicht, „as a high quantity of pages doesn't make a website higher quality or more relevant to users“.
- Unter „nicht nötig“ steht ausdrücklich, mehr „long-tail“-Keywords abzudecken.

Duplicate Content allein ist kein Spam-Verstoß, aber: „try to ensure that each piece of content on your site is only accessible through one individual URL.“ SEO Starter Guide – https://developers.google.com/search/docs/fundamentals/seo-starter-guide

### 2.2 Was SEO-Fachleute sagen [P]

- **Ahrefs (Hardwick, 2024):** Kannibalisierung ist nur dann ein Problem, wenn Seiten mit *derselben Absicht* sich gegenseitig Leistung kosten. Seiten mit unterschiedlicher Absicht dürfen dasselbe Wort enthalten. Lösung: zusammenführen und per 301 weiterleiten, interne Links anpassen. **Nicht** per canonical oder noindex „lösen“. https://ahrefs.com/blog/keyword-cannibalization/
- **Semrush (2026):** „A clean one-cluster-to-one-page mapping removes that guesswork“, auch für KI-Systeme, die sonst raten müssen, welche Seite sie zitieren. https://www.semrush.com/blog/topic-clusters/
- **John Mueller (Google)** hat mehrfach gesagt, dass er weniger, stärkere Seiten vielen schwachen vorzieht, und dass ähnliche Seiten „are competing with themselves“. Gleichzeitig sind getrennte, hochwertige Seiten pro *Leistung* in Ordnung. (Zusammenfassung über Search Engine Journal, Originalwortlaut nicht geprüft) https://www.searchenginejournal.com/google-search-results-and-synonyms/442301/
- **Search Engine Land (Service-Area-Leitfaden):** Ortsseiten sind in Ordnung, wenn sie „the final destination“ für Besucher:innen sind, also echte, eigene Informationen enthalten. Nur für die wichtigsten Orte bauen. https://searchengineland.com/guide/service-area-pages
- **Faustregel SERP-Überschneidung** (HubSpot, Drittquelle, kein Google-Standard): Teilen zwei Suchbegriffe 3 oder mehr der Top-10-Ergebnisse, gehören sie auf eine Seite. Bei 0–1 gemeinsamen Treffern eher getrennte Seiten. https://blog.hubspot.com/marketing/keyword-clustering

### 2.3 Prüfraster für die 7 Situationsseiten [M]

Eine Seite darf bleiben, wenn **alle** Fragen mit Ja beantwortet werden:
1. Gibt es eine eigene Zielgruppe oder Lage, die sich in Sorgen, Fragen oder Ablauf wirklich unterscheidet?
2. Steht auf der Seite mindestens zur Hälfte Inhalt, der auf keiner anderen Seite steht (eigene Themenkacheln, eigene FAQ, eigenes Beispiel, eigener Ablauf)?
3. Kann jemand allein mit dieser Seite entscheiden und buchen (Preis, Ablauf, Button), ohne weiterklicken zu müssen?
4. Zeigt die Google-Suche (DE, Inkognito) für das Hauptwort dieser Seite überwiegend andere Ergebnisse als für die Nachbarseite?
5. Würde Louisa diese Seite auch bauen, wenn es keine Suchmaschinen gäbe? (Googles „Why“-Frage)

| Seite | Eigene Absicht? | Einschätzung | Empfehlung |
|---|---|---|---|
| Paartherapie online | gleiche Absicht wie die nächsten zwei | **Hohes Risiko** (Synonym-Seite, dazu Rechtsrisiko des Begriffs) | zusammenführen |
| Paarberatung online | gleiche Absicht | Hohes Risiko | **Zielseite** der Zusammenführung: „Online-Paarberatung“ |
| Eheberatung online | größtenteils gleiche Absicht | Hohes Risiko in der jetzigen Form | zusammenführen **oder** neu ausrichten auf „Ehe in der Krise: bleiben oder gehen?“ (eigene Absicht: Entscheidungsbegleitung, auch Paare, in denen einer schon an Trennung denkt). Das passt auch zur geparkten Trennungsbegleitungs-Idee |
| Paartherapie Paphos | eigene Absicht (vor Ort, Zypern, deutschsprachig) | legitime Ortsseite | behalten, Begriff „Paartherapie“ im Titel prüfen lassen, echte lokale Details (Ort, Anfahrt, Zeiten, Fotos, Bewertungen aus Paphos) |
| Lust & Sexualität | eigene Absicht | gut | behalten, ohne Heilversprechen (Abschnitt 7) |
| Auswanderer & binationale Paare | eigene Absicht, kaum Konkurrenz | gut, stärkstes Alleinstellungsmerkmal | behalten und ausbauen |
| Gottman-Methode | eigene Absicht (Methode) | gut, dient auch der Expertise | behalten, als „Ansatz“-Seite. Nur „Gottman-informiert“ sagen, solange keine Zertifizierung vorliegt |

Zusammenführen heißt praktisch: Das Beste aus allen drei Texten in eine Seite übernehmen, die anderen zwei Adressen per **301** auf sie weiterleiten, interne Links und Sitemap anpassen, hreflang-Paare auf DE und EN mitziehen. Die Begriffe „Paartherapie“ und „Eheberatung“ können auf der Zielseite als Abschnitt vorkommen („Paarberatung, Paartherapie, Eheberatung: Was ist der Unterschied?“). Google versteht Synonyme weitgehend, die Seite muss sie nicht als eigene Seite haben. [P + M]

**Doppelungen innerhalb der Seiten:** Die Themenkacheln wiederholen sich heute über mehrere Situationsseiten (z. B. „Immer derselbe Streit“, „Leben im Ausland“, „Nähe und Lust“). Das ist genau das Muster „substantially similar pages“. Jede Situationsseite sollte nur Kacheln haben, die für **diese** Lage spezifisch sind. Allgemeine Themen gehören einmal auf die Coaching-Seite. [M]

### 2.4 Die Sprachversionen

- hreflang muss gegenseitig und vollständig sein: „Each language version must list itself as well as all other language versions.“ Einseitige Angaben werden ignoriert. https://developers.google.com/search/docs/specialty/international/localized-versions [G]
- Übersetzte Seiten sind kein Duplicate Content, solange sie über hreflang verbunden sind. Automatisch übersetzte Massenseiten ohne Mehrwert fallen dagegen unter Scaled Content Abuse (QRG 4.6.5). [G]
- Wenn eine Seite zusammengeführt wird, auch die EN-Entsprechung zusammenführen, damit die Paare stimmen. [M]

---

## 3. Interne Verlinkung

### 3.1 Regeln aus den Quellen

- „Every page you care about should have a link from at least one other page on your site.“ [G] https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Gute Linktexte sind „descriptive, reasonably concise, and relevant“. Test: Ist der Linktext ohne Kontext verständlich? „Hier klicken“ und „mehr lesen“ vermeiden. [G] ebd.
- Es gibt keine ideale Anzahl, aber eine Seite mit sehr vielen Links hat wahrscheinlich zu viele. [G] ebd.
- Ahrefs (Haines, 10.3.2026): Links im Fließtext wiegen am meisten, dann Navigation und Breadcrumbs, am wenigsten Footer. Startwert etwa 3–5 Textlinks pro Artikel. Von den stärksten Seiten (mit den meisten externen Links) auf die wichtigsten Seiten verlinken. Linktexte variieren. Keine verwaisten Seiten. [P] https://ahrefs.com/blog/internal-links-for-seo/
- Pillar ↔ Cluster in beide Richtungen verlinken. [P] https://www.semrush.com/blog/topic-clusters/

### 3.2 Muster für Brandt [M]

```
                 Startseite
                /     |     \
        Coaching   Ratgeber   Themenkurse
   (Ablauf & Preise)  (Übersicht)  (Übersicht)
        |   ↑            |   ↑         |
   Situationsseiten ←→ Artikel ←→ passender Kurs
```

| Von | Nach | Wie |
|---|---|---|
| Startseite | Coaching, jede Situationsseite, Ratgeber, Kurse | Abschnitt „Wobei ich begleite“ mit Kacheln (Etikett + 1 Satz) |
| Coaching (Pillar) | alle Situationsseiten | Kacheln oder Liste „Für eure Situation“ |
| Situationsseite | Coaching (Preise/Ablauf), 2–3 passende Artikel, 1 passender Kurs | im Text bzw. Block „Zum Weiterlesen“. Nicht auf alle anderen Situationsseiten |
| Artikel | **genau eine** passende Situationsseite, Coaching, 1–3 verwandte Artikel | im Fließtext an der Stelle, wo der Bedarf entsteht. Ein Abschluss-Kasten: „Wenn ihr das nicht allein schafft: …“ |
| Kurs | passende Situationsseite und Artikel | „Passt zu …“ |
| Footer | alles Wichtige | Sitemap-artig, ergänzt die Textlinks |

Beispiele für Linktexte: „Paarberatung für Auswanderer und binationale Paare“ statt „hier“. „Was in einer Online-Paarberatung passiert“ statt „mehr erfahren“.

Esther Perel verlinkt aus Artikeln kaum auf Angebote (siehe `websites-vorbilder.md`). Das funktioniert dort, weil die Marke über Medien verkauft. Für eine Einzelpraxis ist der Weg Artikel → Situationsseite → Buchung der Hauptpfad. [M]

---

## 4. Conversion: Startseite und Angebotsseiten

### 4.1 Warum Paare zögern (Forschung) [F]

- **Williamson, Karney & Bradbury (2019), *Journal of Family Psychology*** (231 frisch verheiratete Paare mit niedrigem Einkommen): wichtigste Hürden sind die Kosten (Frauen 42 %, Männer 35 %) und „nicht wissen, wo man Hilfe bekommt oder zu wem man gehen soll“ (Frauen 43 %, Männer 31 %). Bei Frauen außerdem: **der Partner will nicht** (36 %). Männer meinen öfter, Einzelberatung sei hilfreicher (27 %). https://pmc.ncbi.nlm.nih.gov/articles/PMC6389366/
- ***Understanding barriers to couples therapy*** (Journal of Marital and Family Therapy, DOI 10.1111/jmft.12589, knapp 300 Interessierte): Kategorien Kosten, Logistik, Format, **Vertrauenswürdigkeit**, Beziehungsfaktoren und **ein klarer Ablauf**. Dazu Scham und Angst vor der emotionalen Arbeit. https://ifp.nyu.edu/?p=1623081
- Gottman-Quellen nennen durchschnittlich **sechs Jahre**, die Paare warten, bevor sie Hilfe suchen. Die Originalstudie ließ sich nicht prüfen, die Zahl stammt aus sekundären Gottman-Quellen. https://www.gottman.com/blog/timing-is-everything-when-it-comes-to-marriage-counseling/

**Folgerung [M]:** Jede Angebotsseite beantwortet diese sechs Fragen ausdrücklich: Was kostet es? Wie läuft es ab? Was, wenn mein Partner nicht will? Kann ich dir vertrauen? Ist das für uns das Richtige (oder brauchen wir Therapie)? Muss ich mich schämen?

### 4.2 Vertrauen und Preise [F]

NN/g, *Trustworthy Design* (Harley, 2016) – https://www.nngroup.com/articles/trustworthy-design/ – vier Faktoren:
1. Designqualität (gut geordnet, keine Tippfehler oder kaputten Links)
2. **Offenheit vorab** („upfront disclosure“): Kontakt sichtbar, Preise, was enthalten ist, Bedingungen. Seiten, die Grundinfos verstecken, werden schnell verlassen.
3. Vollständige, korrekte, aktuelle Inhalte
4. **Verbindung zum Rest des Webs:** Bewertungen und Erwähnungen Dritter wiegen mehr als Eigenaussagen.

NN/g zu Preisen – https://www.nngroup.com/articles/show-price/ · https://www.nngroup.com/articles/show-prices-for-common-scenarios/ : Fehlende Preise frustrieren, Nutzer:innen wechseln zur Konkurrenz. Wenn Preise variieren: typische Beispiele mit Preis zeigen. [F]

Social Proof: CXL-Eyetracking zeigt, dass Testimonials (vor allem mit Foto) Aufmerksamkeit halten, warnt aber, dass falscher Social Proof Vertrauen senken kann. https://cxl.com/research-study/social-proof/ [F] Die Quality Rater Guidelines raten, Bewertungen skeptisch und in der Menge zu lesen (Abschnitt 3.3.2). Echte, überprüfbare Bewertungen auf Google oder ProvenExpert sind deshalb mehr wert als Zitate auf der eigenen Seite. [G + M]

Fotos: Nutzer:innen schauen sich Fotos echter Personen genau an und übergehen generische Stockfotos. NN/g, *Photos as Web Content* – https://www.nngroup.com/articles/photos-as-web-content/ [F]

### 4.3 Startseite: Aufbau [M, gestützt auf F/P]

NN/g: Wer du bist und was du anbietest, muss ohne Scrollen klar sein. Eine Tagline ist nötig, wenn der Name das Angebot nicht verrät. https://www.nngroup.com/articles/homepage-design-principles/ [F] SimplePractice (Zumwalt, 6.11.2025): Mehr als die Hälfte der Besucher:innen bleibt unter 15 Sekunden. Auf ein Ziel hinführen, Nische klar benennen, Fachsprache vermeiden, über die Klient:innen schreiben, nicht über sich. https://simplepractice.com/blog/website-that-converts [P]

Empfohlene Reihenfolge:
1. **Hero:** H1 mit Angebot und Suchwort (z. B. „Paarberatung auf Deutsch, online und in Paphos“), ein Satz für wen, ein Satz Ergebnis (ohne Versprechen), Foto von Louisa, Button „Kostenloses Kennenlernen buchen“ und darunter ein kleiner Satz zur Hürde („20 Minuten, unverbindlich, auch allein möglich“).
2. **Spiegel:** 3–6 Situationen in den Worten der Paare („Immer derselbe Streit“ …), jede verlinkt auf ihre Situationsseite. Das ist zugleich die Navigation nach Anliegen.
3. **Wie ich arbeite:** 3 Schritte (Kennenlernen → Sitzungen → Ziel), Format, Dauer.
4. **Preise kurz** mit Link zu „Ablauf & Preise“.
5. **Über Louisa:** Foto, 3–4 Sätze, Ausbildung, Ansatz, Link „Über mich“.
6. **Stimmen / Bewertungen:** echte, mit Link zur Quelle (Google, ProvenExpert).
7. **Häufige Hürden als FAQ:** Partner will nicht, Kosten, Online vs. vor Ort, Unterschied zu Therapie, Vertraulichkeit.
8. **Ratgeber-Auswahl** (3 Artikel) und **Themenkurse/RELA** als Nebenwege.
9. **Abschluss-CTA** und Footer.

### 4.4 Situationsseite / Angebotsseite: Aufbau [M, gestützt auf F/P]

1. H1 mit Lage + Angebot („Paarberatung für Auswanderer und binationale Paare“), 2–3 Sätze, die die Lage genauer beschreiben, als die Leser:innen es selbst könnten. Button.
2. „Kennt ihr das?“ – 4–6 **seitenspezifische** Situationen.
3. Was in der Begleitung passiert, speziell für diese Lage (eigene Inhalte, ein anonymisiertes Beispiel, falls vorhanden).
4. Ablauf und Format (online, Zeitzonen, Sprache, vor Ort).
5. Preis und was enthalten ist.
6. Über Louisa, **bezogen auf diese Lage** (eigene Auslandserfahrung, Sprachen …). Erfahrung ist ein E-E-A-T-Signal.
7. Grenzen: Wann Coaching nicht passt, wohin dann (Krise, Gewalt, psychische Erkrankung). Das schafft Vertrauen und ist bei YMYL-Themen wichtig.
8. FAQ dieser Lage (nicht die Startseiten-FAQ kopieren).
9. 2–3 passende Ratgeber-Artikel, 1 passender Kurs.
10. Abschluss-CTA.

### 4.5 Textregeln [P + M]

- Über die Paare schreiben, nicht über die eigenen Methoden. Ausbildung nur so weit, wie sie den Paaren nützt. [P] SimplePractice, Brighter Vision (https://www.brightervision.com/copy-writing-tips/)
- Die Wörter der Leser:innen benutzen. Fachwörter nur mit Erklärung. [F] NN/g Information Scent
- Ein Haupt-Call-to-Action, überall gleich formuliert und mit klarer Aussage, was passiert („Kostenloses Kennenlernen buchen, 20 Min. per Video“). Ein kleiner erster Schritt senkt die Hürde. [P]
- Für den zögernden Partner schreiben: ein eigener Abschnitt „Wenn dein Partner (noch) nicht will“, Einzelsitzung als Einstieg. [F-gestützt, Williamson et al.]
- Ruhig, warm, konkret. Keine Superlative, keine Garantien, keine Dringlichkeits-Tricks (passt auch zum Rechtsrahmen in Abschnitt 7). [M]
- Titel und Überschriften nicht reißerisch. Die Rater Guidelines werten „exaggerated or shocking titles“ als Zeichen niedriger Qualität. [G]

---

## 5. E-E-A-T für eine Paarberaterin ohne Approbation

### 5.1 Was die Google-Dokumente sagen [G]

Quality Rater Guidelines, Stand 10.12.2026 – https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf
- **YMYL** umfasst „topics that could harm mental, physical, and emotional health“ (2.3). Beziehungsthemen sind kein Lehrbuch-Beispiel, berühren aber emotionale Gesundheit. Sie liegen also mindestens im Bereich „may be YMYL“, Themen wie Affären, Gewalt oder Trennung mit Kindern eher höher. [G + M]
- **Trust ist das Wichtigste:** „Trust is the most important member of the E-E-A-T family because untrustworthy pages have low E-E-A-T no matter how Experienced, Expert, or Authoritative they may seem.“ (3.4)
- **Erfahrung zählt auch bei YMYL:** „Pages that share first-hand life experience on clear YMYL topics may be considered to have high E-E-A-T as long as the content is trustworthy, safe, and consistent with well-established expert consensus.“ Manche Ratschläge müssen aber von Expert:innen kommen (z. B. Medikamente).
- **Ruf der Autorin** (3.3.4): Bildungsabschlüsse, Anerkennung durch Fachkolleg:innen, Zitierungen, Berufserfahrung, Bios.
- **Wer ist verantwortlich, wie erreiche ich sie** (2.5.2, 2.5.3): Über-uns-Seite, Kontaktmöglichkeiten.
- Helpful-Content-Leitfaden (Who/How/Why): Autor:innen sichtbar machen, Herkunft der Inhalte erklären (auch KI-Einsatz), Inhalte vor allem für Menschen. „E-E-A-T itself isn't a specific ranking factor“, aber Google nutzt Signale, die damit zusammenhängen, bei YMYL stärker gewichtet. https://developers.google.com/search/docs/fundamentals/creating-helpful-content

### 5.2 Konkrete Signale für Brandt [M]

| Signal | Umsetzung |
|---|---|
| Wer | Echte Fotos, Über-mich-Seite mit Ausbildung (mit Namen der Institute und Jahren), Supervision, Fortbildungen, Sprachen, eigene Auslandserfahrung. Ehrlich: „Paarberaterin/Paarcoach, keine Psychotherapeutin“ |
| Grenzen | Hinweis auf Über-mich und Angebotsseiten: wofür Coaching passt, wofür nicht, Krisennummern (DE/AT/CH/Zypern) |
| Artikel | Autorinnenzeile mit Kurzbio und Link zu Über mich, Veröffentlichungs- und Aktualisierungsdatum (nur bei echter Überarbeitung ändern, sonst Warnsignal laut Google), Quellenliste, eigene Praxisbeobachtungen |
| Methode | Gottman-Seite erklärt, wie die Forschung in die Arbeit einfließt. Begriffe korrekt: „Gottman-informiert“ ohne Zertifikat |
| Ruf außerhalb | Google-Unternehmensprofil (Paphos), ProvenExpert oder vergleichbare Plattform, Verzeichnisse, Interviews, Gastbeiträge, Podcasts, YouTube. Siehe 6.2 zu Erwähnungen |
| Kontakt | E-Mail, Telefon/WhatsApp, Impressum mit ladungsfähiger Anschrift, klare Antwortzeit |
| Daten | Person- und ProfessionalService-Daten nur für sichtbare Inhalte, ProfilePage für die Autorin |

---

## 6. KI-Suche (Google AI Overviews / AI Mode, ChatGPT, Perplexity)

### 6.1 Was Google sagt [G]

- „optimizing for generative AI search is optimizing for the search experience, and thus still SEO.“ https://developers.google.com/search/docs/appearance/ai-features
- Nicht nötig: llms.txt oder andere KI-Dateien („You don't need to create new machine readable files, AI text files, markup, or Markdown“), Inhalte in kleine Stücke zerlegen, Texte für KI umschreiben, Long-Tail-Varianten abdecken, unechte Markenerwähnungen. Die vorhandene `llms.txt` schadet nicht, bringt bei Google aber nichts. [G + M]
- Mueller (21.5.2025): einzigartige, „non-commodity“ Inhalte, gute Bedienbarkeit, strukturierte Daten müssen sichtbaren Inhalten entsprechen, **Conversions statt Klicks messen**. https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search

### 6.2 Was Studien zeigen [F]

- **GEO-Studie** (Aggarwal et al., KDD 2024) – https://arxiv.org/abs/2311.09735 : Zitate einfügen, Statistiken einfügen und Quellen nennen steigerten die Sichtbarkeit in generativen Antworten um etwa 30–40 %. Flüssiger, verständlicher Text 15–30 %. **Keyword-Stuffing schadete.** Seiten mit schlechterem Ranking profitierten am stärksten. (Laborstudie mit simulierter Suchmaschine plus Perplexity-Test.)
- **Ahrefs, 75.000 Marken:** Erwähnungen der Marke im Web korrelieren am stärksten mit Sichtbarkeit in AI Overviews (0,664), Backlinks deutlich schwächer (0,218). In der späteren Auswertung über ChatGPT, AI Mode und AI Overviews korrelierten YouTube-Erwähnungen am stärksten (~0,74). Korrelation, keine Kausalität. https://ahrefs.com/blog/ai-overview-brand-correlation/ · https://ahrefs.com/blog/ai-brand-visibility-correlations/
- **BrightLocal (13.11.2026, ~200.000 lokale Anfragen):** Bei lokalen Anfragen zitieren KI-Systeme vor allem **Unternehmenswebsites** (42 % der Zitate) und das **Google-Unternehmensprofil** (~28,5 %, vor allem bei Googles eigenen KI-Flächen, kaum bei ChatGPT). Empfehlung: klare Expertise, sichtbare Bewertungen, einfache Struktur mit Orts- und Leistungsseiten, einheitliche Name/Adresse/Telefon. https://www.brightlocal.com/research/local-ai-visibility-study/

### 6.3 Strukturierte Daten [G]

- FAQ-Rich-Results zeigt Google seit 2023 nur noch für „well-known, authoritative government and health websites“. FAQ-Daten schaden nicht, bringen aber kein Snippet. https://developers.google.com/search/blog/2023/08/howto-faq-changes → Die Startseiten-FAQ nicht als strukturierte Daten auf jede Seite legen (siehe Lücke im SEO-Plan). [M]
- Alles in den strukturierten Daten muss auch sichtbar auf der Seite stehen (Mueller 2025, s. o.).
- Google-Unternehmensprofil: nur für Orte mit persönlichem Kundenkontakt zu den angegebenen Zeiten. Reine Online-Angebote sind nicht vorgesehen, Wohnadresse ausblenden. https://support.google.com/business/answer/3038177 → passt für Paphos, nicht für das Online-Angebot. [G]

### 6.4 Übertragen auf Brandt [M]

- Artikel und Situationsseiten mit eigenen, zitierfähigen Sätzen schreiben: klare Definitionen, Zahlen mit Quelle („Laut Gottman-Forschung …“), ein Zitat, eine eigene Beobachtung aus der Praxis.
- Eine Seite pro Absicht, damit KI-Systeme nicht zwischen ähnlichen Seiten wählen müssen (Semrush).
- Erwähnungen außerhalb aufbauen: Verzeichnisse, Kooperationen in Paphos, Interviews, YouTube-Kurzvideos (die Begrüßungsvideo-Idee in `docs/video-begruessung.md` passt dazu).
- Bing Webmaster Tools einrichten, weil ChatGPT auf Bing-Daten zurückgreift (steht schon im SEO-Plan).

---

## 7. Besonderheiten im deutschsprachigen Markt

**Keine Rechtsberatung.** Louisa arbeitet von Zypern aus für Kund:innen in DE/AT/CH. Welches Recht im Einzelfall gilt, sollte eine Fachanwältin bzw. ein Fachanwalt prüfen (Wettbewerbsrecht/Heilpraktikerrecht).

### 7.1 Begriffe

- **„Psychotherapeutin“ ist geschützt.** Die Bezeichnung darf nur mit Approbation geführt werden (§ 1 Abs. 1 PsychThG). https://www.gesetze-im-internet.de/psychthg_2020/__1.html [Gesetz]
- Psychotherapie im Sinne des Gesetzes ist die Behandlung von „Störungen mit Krankheitswert“. Ausdrücklich nicht dazu gehören Tätigkeiten, „die nur die Aufarbeitung oder Überwindung sozialer Konflikte“ zum Gegenstand haben (§ 1 Abs. 2 PsychThG). Paarberatung zu Beziehungskonflikten fällt damit grundsätzlich nicht unter die Psychotherapie im Sinne dieses Gesetzes. [Gesetz] Das Heilpraktikergesetz ist davon unabhängig zu betrachten.
- **„Therapie“ und „Paartherapie“** sind als Wörter nicht geschützt (DGSF-Fachbeitrag, Wenzel). https://dgsf.org/service/wissensportal/rechtliche-einordnung-systemischer-therapie-jenseits-des-heilauftrags-in-abgrenzung-zu-heilkundlicher-psychotherapie/@@download/file Ein Berufsverband-Merkblatt rät Selbstständigen ohne Heilerlaubnis trotzdem, Wortverbindungen mit „Therapie“ zu meiden, „Coach“ und „Beraterin“ seien möglich. https://www.dgft.de/wp-content/uploads/HandOutDGfT-SelbststaendigeTT.pdf [P]
- **Heilversprechen** sind riskant (HWG §§ 3, 5, UWG § 5, HeilprG § 1). Diagnosen nennen, „heilen“, „lösen“, „garantiert“ vermeiden. Besser: „begleiten“, „unterstützen“. Hinweis „Coaching ersetzt keine Therapie“. Bei Testimonials ergänzen, dass Erfahrungen individuell sind. onwalt-Akademie (Wegener & Adamaszek Rechtsanwälte) – https://www.onwalt.de/akademie/heilversprechen-coaching [P]

**Folgerung für die Seiten [M]:** Louisa als „Paarberaterin“ bzw. „Paarcoach“ bezeichnen. „Paartherapie“ nur erklärend verwenden („Paarberatung oder Paartherapie: Was passt zu euch?“), nicht als Selbstbezeichnung in Titel und H1, bis eine anwaltliche Einschätzung vorliegt. Das entschärft gleichzeitig die Kannibalisierung aus Abschnitt 2. Wichtig: Diese Empfehlung kollidiert mit dem SEO-Ziel „Paartherapie“ im SEO-Plan. Das sollte Louisa bewusst entscheiden.

### 7.2 Pflichtangaben und Datenschutz

- Impressumspflicht für geschäftsmäßige digitale Dienste: § 5 DDG. https://www.gesetze-im-internet.de/ddg/__5.html
- Einwilligung für nicht unbedingt nötige Cookies und Zugriffe auf Endgeräte (z. B. Analyse, eingebettete Buchungs-Widgets mit Tracking): § 25 TDDDG. https://www.gesetze-im-internet.de/ttdsg/__25.html
- Deutschsprachige Besucher:innen erwarten diese Seiten im Footer. Bei einem so persönlichen Thema ist ein kurzer, verständlicher Hinweis zur **Vertraulichkeit** (wer sieht Formulardaten, welche Video-Software, Schweigepflicht im Coaching) zusätzlich vertrauensbildend. [M]

### 7.3 Bewertungen

- Bei „Online Paartherapie Erfahrungen“ ranken in Deutschland vor allem Einzelpraxen mit sichtbaren Bewertungen, oft über ProvenExpert (siehe `wettbewerb-und-ki-seo.md`, A1).
- Für Paphos zählen Google-Bewertungen (BrightLocal, s. o.). Heute gibt es 0 (SEO-Plan).

---

## 8. Umsetzungsreihenfolge (Vorschlag) [M]

1. Rechtliche Kurzprüfung der Begriffe „Paartherapie“ (Titel/H1) und der Disclaimer.
2. Konsolidierung: Paartherapie online + Paarberatung online + Eheberatung online → **eine** Seite „Online-Paarberatung“ (301-Weiterleitungen, DE und EN). Eheberatung entweder hinein oder als „Ehe in der Krise: bleiben oder gehen?“ neu und eigenständig.
3. Navigation umbauen: „Paarberatung ▾“ mit Situationsseiten, „Kontakt“ als Button, RELA aus dem Hauptmenü, Footer mit vollständiger Liste.
4. Situationsseiten entdoppeln: nur seitenspezifische Kacheln und FAQ, Abschnitt „Grenzen“, Preis auf jeder Seite.
5. Interne Links: jeder Artikel → eine passende Situationsseite + Coaching. Jede Situationsseite → 2–3 Artikel + 1 Kurs.
6. Artikel: Autorinnenzeile, Datum, Quellen, eine eigene Praxisbeobachtung pro Artikel.
7. Bewertungen sammeln (Google für Paphos, ProvenExpert für online) und auf der Seite mit Quelle zeigen.
8. Messen: Buchungen und Kontaktanfragen pro Einstiegsseite (Search Console + Analyse mit Einwilligung), nicht nur Klicks.

---

## 9. Quellen

**Google**
- Spam Policies (Doorway, Scaled Content): https://developers.google.com/search/docs/essentials/spam-policies
- Creating helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Top ways to ensure your content performs well in Google's AI experiences (Mueller, 21.5.2025): https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search
- SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Links crawlable / Anchor text: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Localized versions (hreflang): https://developers.google.com/search/docs/specialty/international/localized-versions
- HowTo/FAQ changes (8/2023): https://developers.google.com/search/blog/2023/08/howto-faq-changes
- Search Quality Rater Guidelines (Stand 10.12.2026): https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf
- Google Business Profile Guidelines: https://support.google.com/business/answer/3038177

**Nielsen Norman Group**
- Menu Design: https://www.nngroup.com/articles/menu-design/
- Hamburger Menus: https://www.nngroup.com/articles/hamburger-menus/ · https://www.nngroup.com/articles/find-navigation-desktop-not-hamburger/
- Mobile Navigation Patterns: https://www.nngroup.com/articles/mobile-navigation-patterns/
- Information Scent: https://www.nngroup.com/articles/information-scent/
- Short-Term Memory and Web Usability: https://www.nngroup.com/articles/short-term-memory-and-web-usability/
- Footers 101: https://www.nngroup.com/articles/footers/
- Breadcrumbs: https://www.nngroup.com/articles/breadcrumbs/
- Trustworthy Design: https://www.nngroup.com/articles/trustworthy-design/
- Show Price / Prices for common scenarios: https://www.nngroup.com/articles/show-price/ · https://www.nngroup.com/articles/show-prices-for-common-scenarios/
- Homepage Design Principles: https://www.nngroup.com/articles/homepage-design-principles/
- Photos as Web Content: https://www.nngroup.com/articles/photos-as-web-content/

**SEO-Fachquellen**
- Ahrefs, Keyword Cannibalization: https://ahrefs.com/blog/keyword-cannibalization/
- Ahrefs, Internal Links for SEO: https://ahrefs.com/blog/internal-links-for-seo/
- Ahrefs, AI Overview Brand Correlation: https://ahrefs.com/blog/ai-overview-brand-correlation/ · https://ahrefs.com/blog/ai-brand-visibility-correlations/
- Semrush, Topic Clusters: https://www.semrush.com/blog/topic-clusters/
- Search Engine Land, Service Area Pages: https://searchengineland.com/guide/service-area-pages
- Search Engine Journal, Synonyme (Mueller): https://www.searchenginejournal.com/google-search-results-and-synonyms/442301/
- HubSpot, Keyword Clustering (SERP-Überschneidung): https://blog.hubspot.com/marketing/keyword-clustering
- BrightLocal, Local AI Visibility Study (13.11.2026): https://www.brightlocal.com/research/local-ai-visibility-study/

**KI-Suche, Forschung**
- Aggarwal et al., GEO: Generative Engine Optimization (KDD 2024): https://arxiv.org/abs/2311.09735

**Conversion und Therapie-Marketing**
- Williamson, Karney & Bradbury (2019), Barriers and Facilitators of Relationship Help-Seeking: https://pmc.ncbi.nlm.nih.gov/articles/PMC6389366/
- Understanding barriers to couples therapy (JMFT): https://ifp.nyu.edu/?p=1623081
- Gottman Institute, Timing is everything: https://www.gottman.com/blog/timing-is-everything-when-it-comes-to-marriage-counseling/
- CXL, Social Proof Research: https://cxl.com/research-study/social-proof/
- SimplePractice, 9 tips (2025): https://simplepractice.com/blog/website-that-converts
- Brighter Vision, Copywriting Tips: https://www.brightervision.com/copy-writing-tips/

**Recht (DE)**
- § 1 PsychThG: https://www.gesetze-im-internet.de/psychthg_2020/__1.html
- § 5 DDG: https://www.gesetze-im-internet.de/ddg/__5.html
- § 25 TDDDG: https://www.gesetze-im-internet.de/ttdsg/__25.html
- DGSF, Wenzel: Rechtliche Einordnung Systemischer Therapie: https://dgsf.org/service/wissensportal/rechtliche-einordnung-systemischer-therapie-jenseits-des-heilauftrags-in-abgrenzung-zu-heilkundlicher-psychotherapie/@@download/file
- DGfT, Hand-out Selbstständige: https://www.dgft.de/wp-content/uploads/HandOutDGfT-SelbststaendigeTT.pdf
- onwalt-Akademie, Heilversprechen im Coaching: https://www.onwalt.de/akademie/heilversprechen-coaching

**Nicht geprüft / Grenzen:** Den Search-Engine-Land-Leitfaden konnte ich nicht direkt abrufen (403), die Aussagen stammen aus der Suchzusammenfassung. Die Mueller-Aussagen zu Synonymen stammen aus Search Engine Journal, nicht aus Originalaufnahmen. Die „6 Jahre“ von Gottman sind nur sekundär belegt. Die DGfT-Empfehlung stammt aus einem Suchauszug, das Dokument selbst habe ich nicht vollständig gelesen.
