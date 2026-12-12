# SEO- und KI-Sichtbarkeitsplan: „Paartherapie“

Stand: 12.12.2026. Grundlage: Google Search Console (louisabrandt.com, letzte 3 Monate), Google-Suchen und der Code der Website.

---

## 1. Ausgangslage

**Search Console (30.9.–10.12.2026)**

| Kennzahl | Wert |
|---|---|
| Klicks | 10 |
| Impressionen | 332 |
| Durchschnittliche Position | 7,2 |
| Suchbegriffe | fast nur der Name: „louisa brandt“ (80 Impressionen), „luisa brandt“ (68), „paarberater“ (1) |
| Indexiert | 32 Seiten |
| Nicht indexiert | 20 Seiten (Gründe in der Tabelle unten) |
| Sitemap | zuletzt am 05.12. gelesen, 36 Seiten erkannt (aktuell sind es 38) |

Gründe für die 20 nicht indexierten Seiten:

| Grund | Seiten | Bewertung |
|---|---|---|
| Weiterleitung | 10 | normal (Adressen ohne `/` und alte Adressen) |
| noindex | 6 | normal (Impressum, AGB, Datenschutz und Ähnliches) |
| Gefunden – zurzeit nicht indexiert | 4 | **Problem** |

Zu den 4 „gefunden, nicht indexiert“: Laut `site:`-Abfrage sind die Zypern-Seiten noch nicht im Index, wahrscheinlich gehören sie zu diesen vier. Die Detailliste der Search Console hat beim Abruf nicht geladen.

Die Inhaberschaft der **Domain-Property** (sc-domain) ist mit dem Google-Konto, das im Browser angemeldet ist, **nicht** bestätigt. Es ist nur die URL-Property `https://louisabrandt.com/` aktiv. Für die Analyse reicht das.

**Google-Suche heute**

| Suche | Ergebnis |
|---|---|
| „Paartherapie Paphos“ (deutsch) | Die KI-Übersicht nennt **Brandt an erster Stelle**. Gutes Zeichen: KI-Systeme verstehen das Angebot schon. |
| „couples therapy paphos“ (englisch) | Die Website kommt nicht vor. Kartenpaket und KI-Übersicht bestehen nur aus griechisch-zypriotischen Psychologinnen und Psychologen mit 20 bis 60 Bewertungen. |
| „Paartherapie“ allein, Deutschland, Österreich, Schweiz | Hier ranken Verzeichnisse wie therapie.de, Krankenkassen, Wikipedia, große Ratgeberportale und lokale Praxen im Kartenpaket. Google zeigt bei diesem Begriff vor allem Praxen **in der Nähe der suchenden Person**. |

**Website**

Was schon gut ist:

- Titel und Beschreibungen enthalten „Paartherapie“, auf Deutsch und Englisch.
- Hreflang und Canonical sind sauber.
- Es gibt strukturierte Daten (Person, Service, FAQ).
- `llms.txt` ist vorhanden, und die `robots.txt` lässt KI-Crawler zu.
- Die Seiten werden vorgerendert. Google und KI-Crawler sehen also den vollen Text.

Was fehlt:

| Lücke | Folge |
|---|---|
| Inhalte | Es gibt nur 6 Hauptseiten plus Kurse. Es fehlt eine Seite **„Paartherapie online“** und es fehlen **Ratgeber-Inhalte**. Genau damit ranken Wettbewerber, und genau daraus zitieren KI-Assistenten. |
| H1 der Startseite | „Nichts prägt dein Leben so sehr wie deine Beziehungen.“ Sie enthält kein Suchwort. |
| Englische Zypern-Adresse | `/en/zypern/` ist ein deutsches Wort in einer englischen Adresse. Weil die Seite noch nicht indexiert ist, lässt sie sich jetzt ohne Verlust umbenennen. |
| FAQ-Daten | Die 13 FAQ-Fragen der Startseite stecken auf **jeder** Seite als strukturierte Daten. Auf der Zypern-Seite gibt es dadurch zwei FAQ-Blöcke. Das sollte aufgeräumt werden. |
| Bewertungen | Es gibt **0 Google-Bewertungen**. Für das Kartenpaket in Paphos ist das der größte Einzelhebel. |
| Bing, Apple | Weder Bing Webmaster Tools noch Bing Places noch Apple Business Connect sind eingerichtet. ChatGPT sucht über Bing, Siri und Apple Maps über Apple. |

---

## 2. Ehrliche Zielsetzung

„Platz 1 für Paartherapie überall“ teile ich in drei Stufen. Nur so wird das Ziel messbar und erreichbar.

| Stufe | Suchbegriffe (Beispiele) | Ziel | Zeitraum |
|---|---|---|---|
| **A – Zypern** | Paartherapie Zypern, Paartherapie Paphos, deutschsprachige Paartherapie Zypern, Paarberatung Limassol auf Deutsch, couples therapy Paphos English/German, German-speaking therapist Cyprus | **Platz 1–3** und Kartenpaket Paphos | 1–3 Monate |
| **B – Online, Deutsch, Nische** | Paartherapie online (auf Deutsch), Online-Paarberatung, Gottman-Paartherapie online, Paartherapie für binationale Paare / Expats / Auswanderer, Sexualtherapie Paare online, Paartherapie allein machen | **Seite 1**, bei Nischenbegriffen Platz 1–3 | 3–9 Monate |
| **C – „Paartherapie“ allein** | Paartherapie, Paartherapie Kosten, wann Paartherapie | Ratgeberartikel bringen Sichtbarkeit und Erwähnungen in KI-Antworten. Platz 1 für das nackte Wort ist für eine einzelne Online-Praxis **nicht realistisch**, weil Google dafür lokale Praxen und große Portale zeigt. | laufend |

**Strategie:** In Stufe A und B gewinnen, Stufe C als Zubringer nutzen. Buchungen kommen fast immer über spezifische Suchen wie „Paartherapie online deutsch“, kaum über das allgemeine Wort.

---

## 3. Der Plan in 5 Bausteinen

### Baustein 1 – Technik und Indexierung (Woche 1, macht Claude)

1. Indexierung beantragen, über die URL-Prüfung in der Search Console, für `/zypern/`, die englische Zypern-Seite, `/coaching/` und `/`. Sitemap neu einreichen.
2. Englische Zypern-Adresse ändern: `/en/zypern/` → `/en/cyprus/` mit 301-Weiterleitung. Optional die deutsche: `/zypern/` → `/paartherapie-zypern/`, ebenfalls mit 301. Danach den LinkedIn-Link anpassen.
3. Startseite:
   - die H1 bekommt das Suchwort, etwa „Paartherapie & Beziehungscoaching, auf Deutsch und Englisch“, als kleine Zeile über der bisherigen Headline;
   - die bisherige Headline bleibt optisch unverändert.
4. Strukturierte Daten aufräumen:
   - FAQ-Daten nur auf der Seite, zu der sie gehören;
   - auf jeder Seite ein klarer `ProfessionalService`-Eintrag mit Paphos-Adresse, Einzugsgebiet (Zypern, Deutschland, Österreich, Schweiz, online), `sameAs` (Google-Profil, LinkedIn) und Preisen;
   - neue Ratgeberseiten bekommen `Article` mit Autorin.
5. Sitemap mit `lastmod`-Datum versehen. **IndexNow** einrichten (Netlify), damit Bing neue Seiten sofort erfährt.
6. **Bing Webmaster Tools**: Import aus der Search Console mit einem Klick, Sitemap einreichen. Das ist wichtig für ChatGPT und Copilot.
7. Messung: Klicks auf „Erstgespräch buchen“ als Ereignis zählen (`analytics.ts` gibt es schon). So sieht man, welche Seiten Buchungen bringen.

### Baustein 2 – Landingpages (Woche 1–3, Claude schreibt, Louisa gibt frei)

Je eine starke Seite pro Suchabsicht, Deutsch und Englisch. Jede Seite enthält: was passiert, für wen, Ablauf, Preise, Autorinnenbox mit M.Sc., FAQ und den Button zum Erstgespräch.

| Seite | Hauptbegriff | Warum |
|---|---|---|
| `/paartherapie-online/` | Paartherapie online (auf Deutsch) | Hauptseite für Deutschland, Österreich und die Schweiz. Gibt es noch nicht und ist der wichtigste Baustein. |
| `/paartherapie-zypern/` (die bisherige Zypern-Seite) | Paartherapie Zypern / Paphos | Ausbauen: Abschnitte Paphos, Limassol, Larnaka, Nikosia, Anfahrt bzw. online, Expat-Themen |
| `/en/couples-therapy-cyprus/` | couples therapy Paphos / Cyprus | Englischsprachige Expats und Briten in Paphos. Große Gruppe, mit eigenem Angebot (Englisch **und** Deutsch) |
| `/gottman-methode/` | Gottman-Methode Paartherapie | Viele suchen gezielt danach, und es passt zum Profil |
| `/sexualtherapie-paare/` | Sexualtherapie für Paare online | Seltene Kombination aus Gottman und Sexualtherapie, starkes Alleinstellungsmerkmal |
| `/binationale-paare/` | Paartherapie binationale Paare / Expats | Nische mit wenig Konkurrenz, passt zu Zypern |
| `/paartherapie-kosten/` | Was kostet Paartherapie? | Sehr häufig gesucht, nah an der Kaufentscheidung. Ehrlich mit Preisen und Krankenkasse |

Nicht geplant sind dünne Seiten nach dem Muster „Paartherapie + Stadtname“ für deutsche Städte. Google straft das ab (doorway pages).

### Baustein 3 – Ratgeber (ab Woche 3, 2 Artikel pro Monat)

Damit wird man für das allgemeine Wort „Paartherapie“ und für Fragen sichtbar. KI-Assistenten zitieren genau solche Antworten.

Rubrik `/ratgeber/`. Jeder Artikel beantwortet eine echte Frage direkt in den ersten zwei Sätzen und verlinkt auf die passende Landingpage.

Startliste:

1. Wann ist Paartherapie sinnvoll? 7 Zeichen
2. Paartherapie oder Trennung? Wie ihr ehrlich entscheidet
3. Kann man Paartherapie allein machen?
4. Was passiert in der ersten Sitzung Paartherapie?
5. Immer derselbe Streit: warum Konflikte eskalieren und was hilft
6. Die vier Muster, die Beziehungen zerstören (Gottman), in eigenen Worten erklärt
7. Wenn die Lust fehlt: Begehren in langen Beziehungen
8. Auswandern als Paar: was der Umzug mit der Beziehung macht
9. Paartherapie online: wirkt das genauso gut?
10. Vertrauen nach einem Vertrauensbruch wieder aufbauen

Die Themen schließen an die 12 Kurse an. Jeder Artikel endet mit einem Verweis auf den passenden Kurs, so verdienen die Artikel auch Geld.

### Baustein 4 – Lokal Zypern und Vertrauen (laufend, vor allem Louisa)

1. **Google-Bewertungen**: Ziel sind 5 im ersten Monat und 15 nach drei Monaten. Das ist der wichtigste Hebel für das Kartenpaket. Klient*innen bitten, Wörter wie „Paartherapie“, „auf Deutsch“ und „Paphos“ ganz natürlich zu erwähnen, aber nichts vorgeben.
2. **Google-Profil**:
   - Leistungen anlegen: Paartherapie, Paarberatung, Sexualtherapie, Einzelberatung, Online-Sitzungen;
   - wöchentlich einen kurzen Beitrag;
   - weitere Fotos;
   - Fragen und Antworten selbst anlegen;
   - Buchungslink.
3. **Bing Places** und **Apple Business Connect** anlegen, mit exakt denselben Angaben wie bei Google (Name, Adresse, Telefon).
4. **Verzeichnisse**: die Liste in `docs/verzeichnisse-zypern.md` abarbeiten. Dazu kommen:
   - **Deutsche Botschaft Nikosia**, Liste deutschsprachiger Ärztinnen und Therapeutinnen (falls aufgenommen wird; sehr vertrauenswürdig);
   - österreichische Botschaft;
   - deutschsprachige Zypern-Portale und Facebook-Gruppen („Deutsche auf Zypern“, „Paphos Expats“);
   - InterNations.
5. **Deutschsprachige Verzeichnisse online**: Coaching- und Beratungsverzeichnisse, ProvenExpert für Bewertungen außerhalb von Google, gegebenenfalls therapie.de, sofern Berater*innen ohne Kassenzulassung aufgenommen werden.
6. **Erwähnungen und Links**: Gastbeiträge oder Interviews in Expat-Medien und Podcasts. LinkedIn-Artikel, die auf die Ratgeberseiten verlinken.

### Baustein 5 – KI-Assistenten (ChatGPT, Gemini, Perplexity, Claude)

KI-Assistenten empfehlen, was sie (a) im Suchindex finden, (b) überall gleich beschrieben sehen und (c) mit klaren, zitierfähigen Sätzen belegen können.

1. **Überall dieselbe Kurzbeschreibung**: Website, `llms.txt`, Google-Profil, Bing, Apple, LinkedIn und alle Verzeichnisse beschreiben dasselbe: „Louisa Brandt – Paartherapie und Beziehungscoaching auf Deutsch und Englisch, persönlich in Paphos (Zypern) und online, M.Sc. Psychologie, Gottman-Methode und Sexualtherapie“.
2. `llms.txt` um die neuen Seiten und eine kurze Antwortliste erweitern („Wer bietet deutschsprachige Paartherapie auf Zypern an?“ und Ähnliches).
3. Bing indexieren lassen (Baustein 1), denn ChatGPT baut auf Bing auf.
4. Ratgeberartikel so schreiben, dass einzelne Absätze für sich allein als Antwort taugen: Frage als Zwischenüberschrift, Antwort in 2–3 Sätzen.
5. **Monatlicher KI-Check**: dieselben 10 Fragen an ChatGPT, Gemini, Perplexity und Google (KI-Übersicht) stellen und notieren, ob Brandt genannt wird.

---

## 4. Ein Punkt, den wir vorher klären sollten: der Begriff „Paartherapie“

- Auf Zypern ist „Psychologin“ geschützt. „Paartherapie“ als Beschreibung der Arbeit ist unproblematisch, solange klar ist, dass keine psychischen Erkrankungen behandelt werden. So steht es heute schon auf der Seite.
- **Deutschland:** Wer Kundschaft in Deutschland anspricht und „Therapie“ bewirbt, kann von Mitbewerbern abgemahnt werden, wenn es als Heilkunde verstanden wird (Heilpraktikergesetz, Heilmittelwerbegesetz).
- **Österreich:** Dort ist Psychotherapie geschützt, und Beratung ist ein reglementiertes Gewerbe.
- Übliche Lösung: „Paartherapie & Paarberatung“ zusammen nennen, keine Heilversprechen machen, den bestehenden Hinweis „keine Behandlung psychischer Erkrankungen“ sichtbar lassen.
- **Empfehlung:** Vor dem großen Ausbau für Deutschland, Österreich und die Schweiz eine kurze Rückfrage bei einer Anwältin für Medizin- bzw. Wettbewerbsrecht (etwa 1 Stunde).

---

## 5. Optional: bezahlte Sichtbarkeit

Bis SEO wirkt (3–6 Monate), kann **Google Ads** auf eng gefasste Suchbegriffe sofort Anfragen bringen. Beispiele: „Paartherapie online deutsch“, „Paartherapie Zypern“, „couples therapy Paphos“. Mögliche Startgröße: 10–15 € pro Tag, nur auf die Landingpages, mit Buchung als Ziel. Nur wenn Louisa das will.

---

## 6. Zeitplan und Zuständigkeit

| Woche | Claude | Louisa |
|---|---|---|
| 1 | Baustein 1 (Technik); Seiten „Paartherapie online“ und „Zypern“ schreiben | Texte freigeben, 5 Bewertungsanfragen verschicken, Deploy freigeben |
| 2 | Englische Zypern-Seite, Gottman, Sexualtherapie; Bing einrichten | Freigaben; Bing Places und Apple Business Connect anlegen (eigene Logins) |
| 3 | Binationale Paare, Kosten; Ratgeber 1+2; `llms.txt` | Verzeichnisse eintragen, Anwaltsfrage klären |
| 4+ | 2 Ratgeber pro Monat, monatlicher Bericht (Search Console und KI-Check) | Google-Beiträge wöchentlich, Bewertungen, Freigaben |

**Messgrößen nach 3 Monaten:**

- Platz 1–3 für die Begriffe aus Stufe A;
- Seite 1 für „Paartherapie online deutsch“;
- über 1.000 Impressionen pro Monat;
- 15 Google-Bewertungen;
- Nennung in mindestens 2 von 4 KI-Assistenten bei der Frage „deutschsprachige Paartherapie Zypern“;
- messbare Buchungsklicks.
