# Kampagne Januar / Valentinstag 2027

Stand: 15.12.2026, vorbereitet, **noch nichts live, nichts gepostet.**
Website-Teile liegen auf dem Git-Zweig `kampagne-januar` (nicht `main`), damit ein anderer Deploy sie nicht aus Versehen mitnimmt.

## Überblick

| Phase | Zeitraum | Botschaft | Ziel |
|---|---|---|---|
| 1. Neustart zu zweit | ab 2. Januar | „Die Feiertage waren schwer? Fangt das Jahr anders an.“ | Kennenlernen und Themenkurse buchen |
| 2. Valentinstag | ab ca. 15. Januar bis 14. Februar | „Zeit zu zweit statt Rosen.“ | Gutscheine verkaufen, beschenkte Paare kommen danach |

Kein Rabatt. Das Angebot gibt es schon: kostenloses Kennenlernen, Themenkurs als Einstieg, erste Sitzung geschenkt bei Start innerhalb von 60 Tagen nach dem Kurs.

## Was schon gebaut ist (Zweig `kampagne-januar`)

- **Ratgeber-Artikel** „Streit nach den Feiertagen: warum Paare im Januar oft erschöpft sind und wie ihr neu anfangt“
  - DE: `/ratgeber/streit-nach-den-feiertagen/`, EN: `/en/guide/arguing-after-the-holidays/`
  - in `src/i18n/articles.ts`, in der Ratgeber-Übersicht unter „Streit und Vertrauen“
  - Datum steht auf 2.1.2027
- **Gutscheinseite** DE `/gutschein/`, EN `/en/gift-voucher/`
  - Texte und Stripe-Links in `src/i18n/gift.ts`, Seite in `src/pages/GiftPage.tsx`
  - Solange die Stripe-Links leer sind, führen die Knöpfe zum Kontaktformular („Gutschein anfragen“).
  - Noch nicht im Menü verlinkt.
- **PDF-Gutschein** `docs/gutschein/gutschein.html` (A5 quer) und Skript `docs/gutschein/gutschein-pdf.sh`
  - Muster: `docs/gutschein/ausgabe/Gutschein-MUSTER-001.pdf`
  - Aufruf: `docs/gutschein/gutschein-pdf.sh kurs "Anna und Tom" "Lena" "Widmung" BR-2027-001` (art: `kurs` oder `sitzung`)

## Deine Entscheidungen (bevor etwas live geht)

1. **„Im Januar nehme ich X neue Paare auf“**: Soll das in die Texte? Nur mit einer echten Zahl. Ohne Zahl lasse ich den Satz weg (in den Texten unten steht er in eckigen Klammern).
2. **Gutschein 3 Jahre gültig.** Empfehlung, weil kürzere Fristen in AGB gegenüber Verbraucher*innen in Deutschland oft unwirksam sind. Einverstanden?
3. **Gutscheinwert auf andere Angebote anrechenbar** (z. B. Sitzung statt Kurs, oder auf die 5er-Karte). Steht so in der FAQ. Einverstanden?
4. **Versand innerhalb eines Werktags** als PDF per E-Mail, von dir selbst verschickt. Schaffst du das, auch am Wochenende vor dem 14.2.?
5. **Nur Paar-Gutscheine** (Themenkurs 220 €, Sitzung 180 €) oder zusätzlich Einzel-Gutscheine (150 € / 140 €)? Empfehlung: nur Paar, das passt zum Valentinstag.

## Checkliste zum Start

**Phase 1 (ca. 2. Januar)**
- [ ] Artikel-Datum prüfen, Zweig in `main` übernehmen, aber Gutscheinseite noch ohne Links lassen oder bis Phase 2 aus `PAGE_BASES` nehmen
- [ ] Deploy nach deinem OK, danach `npm run indexnow` und in der Search Console Indexierung beantragen
- [ ] `public/llms.txt`: neuen Artikel ergänzen
- [ ] Texte unten posten (du selbst)

**Phase 2 (ca. 15. Januar)**
- [ ] 2 Stripe-Zahlungslinks anlegen (Einstellungen unten), in `src/i18n/gift.ts` eintragen
- [ ] AGB um einen Abschnitt „Gutscheine“ ergänzen: 3 Jahre gültig, Anrechnung, Widerruf, Versand als PDF
- [ ] Link zur Gutscheinseite auf `/coaching`, `/courses` und im Footer
- [ ] Gutschein in `llms.txt` und als Leistung im Google-Profil
- [ ] Deploy nach OK, IndexNow, Texte unten posten

### Stripe-Einstellungen für die Gutschein-Links

Wie bei den 5er-Karten-Links (`docs/zahlungslinks.md`), dazu:

- **Produkte**: „Gutschein Themenkurs für Paare“ 220 € und „Gutschein Paarsitzung“ 180 €, Menge fest 1
- **Felder**: Name und E-Mail
- **Pflichtfeld** (Text): „Für wen ist der Gutschein? (Namen)“
- **Optionales Feld** (Text): „Persönliche Widmung (optional)“
- **Pflicht-Dropdown**: „AGB & Widerruf (louisabrandt.com/agb)“ wie bei den anderen Links
- **Bestätigung**: „Danke! Ich schicke dir den Gutschein innerhalb eines Werktags als PDF an deine E-Mail-Adresse. Herzlich, Louisa“

---

# Texte Phase 1: Neustart zu zweit (ab 2. Januar)

## A. Nachricht an dein Netzwerk (WhatsApp, persönlich)

Am besten einzeln an Menschen schicken, die dich kennen, nicht als Massennachricht.

> Hallo [Name], ein gutes neues Jahr dir! Ich wollte dir kurz erzählen, dass ich [ab Januar wieder Plätze frei habe / im Januar neue Paare aufnehme]. Ich begleite Paare und Einzelne auf Deutsch und Englisch, online und in Paphos, auch abends. Falls du jemanden kennst, für den das gerade passt, nach den Feiertagen ist das ja oft Thema, freue ich mich, wenn du meinen Namen weitergibst: louisabrandt.com. Das Kennenlernen ist kostenlos. Liebe Grüße, Louisa

**EN:**
> Hi [name], happy new year! Just a quick note: [I have space for new clients again from January]. I work with couples and individuals in English and German, online and in Paphos, evenings too. If you know someone this might help, especially after the holidays, I'd be grateful if you passed on my name: louisabrandt.com. The intro call is free. Love, Louisa

## B. WhatsApp-Status / Instagram-Story (3 Bilder oder Textkarten)

1. „Die Feiertage waren schön. Und anstrengend.“
2. „Wenn ihr als Paar gerade mehr streitet als lacht: Das ist nach Weihnachten normal. Und ein guter Moment, neu anzufangen.“
3. „Kostenloses Kennenlernen, online oder in Paphos, auch abends. louisabrandt.com“

## C. Facebook-Gruppen

**DE, „Deutsche in Zypern“ und ähnliche** (Gruppenregeln zu Werbung vorher prüfen; als hilfreicher Beitrag, nicht als Anzeige):

> Gutes neues Jahr euch allen! Eine Sache, die ich als Paarberaterin jedes Jahr erlebe: Nach den Feiertagen sind viele Paare erschöpft. Zu viele Erwartungen, zwei Familien, oft lange Reisen, und kaum Zeit für sich. Gerade wenn man im Ausland lebt, kommt da einiges zusammen.
>
> Ich habe aufgeschrieben, was danach hilft: wie man einen Streit gut nachbespricht, statt ihn einfach zu vergessen, und welche kleinen Rituale mehr bringen als große Vorsätze. Vielleicht hilft es jemandem:
> https://louisabrandt.com/ratgeber/streit-nach-den-feiertagen/
>
> Fragen gern hier oder privat.

**EN, „Paphos Expats“ und ähnliche:**

> Happy new year, everyone! Something I see every year as a couples counsellor: after the holidays, many couples are worn out. High expectations, two families, long journeys and hardly any time alone. Living abroad tends to add to it.
>
> I've written down what helps afterwards: how to talk a fight through instead of just moving on, and which small rituals do more than big resolutions. Maybe it's useful for someone:
> https://louisabrandt.com/en/guide/arguing-after-the-holidays/
>
> Happy to answer questions here or by message.

## D. LinkedIn (DE)

> Im Januar melden sich mehr Paare als in jedem anderen Monat. Das wundert mich nicht.
>
> Die Feiertage bündeln alles, was im Alltag leise mitläuft: Erwartungen, die keiner ausgesprochen hat, Loyalität zwischen zwei Familien, kein Rückzugsort, Geld, Müdigkeit. Danach gehen viele Paare einfach zur Tagesordnung über, und der Streit bleibt.
>
> Was hilft, ist kein großer Vorsatz, sondern ein ruhiges Nachgespräch und ein, zwei kleine Rituale, die man wirklich durchhält. Ich habe beides aufgeschrieben:
> https://louisabrandt.com/ratgeber/streit-nach-den-feiertagen/

*Hinweis: Den ersten Satz nur verwenden, wenn er für dich stimmt. Sonst: „Nach den Feiertagen sind viele Paare erschöpft. Das wundert mich nicht.“*

## E. Google-Unternehmensprofil (2 Beiträge, je eine Woche Abstand)

1. **(DE)** Nach den Feiertagen mehr Streit als Nähe? Das ist häufiger, als man denkt. Wie ihr einen Streit gut nachbesprecht und mit kleinen Ritualen ins neue Jahr startet. Kennenlernen kostenlos, online oder in Paphos. → Schaltfläche „Weitere Informationen“: Artikel DE
2. **(EN)** Arguing more since the holidays? You are not alone. How to talk a fight through and start the new year with small rituals that reconnect you. Free intro call, online or in Paphos. → Artikel EN

---

# Texte Phase 2: Valentinstag (ab ca. 15. Januar)

## F. Netzwerk / WhatsApp-Status

> Valentinstag-Idee, die nicht verwelkt: Zeit zu zweit. Ab jetzt gibt es Gutscheine für einen Themenkurs oder eine Paarsitzung bei mir, online oder in Paphos, als PDF zum Verschenken. Auch als Geschenk an euch selbst. louisabrandt.com/gutschein

## G. Instagram / Facebook-Post

> Rosen sind nach einer Woche verwelkt.
> Zeit zu zweit bleibt.
>
> Zum Valentinstag gibt es Gutscheine für einen Themenkurs (90 Minuten, live online, 12 Themen zur Auswahl) oder eine Paarsitzung (50 Minuten, online oder in Paphos). Als PDF per E-Mail, 3 Jahre gültig.
>
> Nicht als Hinweis, dass etwas kaputt ist. Sondern als Einladung, sich bewusst Zeit füreinander zu nehmen.
>
> louisabrandt.com/gutschein

**EN:**
> Roses wilt within a week. Time together lasts.
>
> For Valentine's Day there are vouchers for a themed course (90 minutes, live online, 12 topics) or a couples session (50 minutes, online or in Paphos). PDF by email, valid for 3 years.
>
> Not a hint that something is broken. An invitation to make time for each other.
>
> louisabrandt.com/en/gift-voucher

## H. Google-Unternehmensprofil

**(DE/EN)** Zeit zu zweit statt Rosen: Gutscheine für einen Themenkurs oder eine Paarsitzung, online oder in Paphos. Time together, not roses: vouchers for a themed course or couples session. → Schaltfläche „Online kaufen“: /gutschein/

## I. LinkedIn (DE)

> Was schenkt man jemandem, der schon alles hat? Zeit.
>
> Zum Valentinstag biete ich zum ersten Mal Gutscheine an: einen Themenkurs zu Streit, Nähe, Vertrauen oder Begehren, oder eine Paarsitzung. Nicht für Paare in der Krise, sondern für alle, die sich bewusst Zeit füreinander nehmen wollen.
>
> louisabrandt.com/gutschein
