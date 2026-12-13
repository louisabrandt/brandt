/**
 * Landing pages for the two acquisition channels (Louisa, 12.12.2026):
 *   1) online, German-speaking, worldwide  -> /paartherapie-online · /en/online-couples-therapy
 *   2) in person in Paphos and the region  -> /paartherapie-zypern · /en/couples-therapy-paphos
 * Goal: rank for "Paartherapie" (+ online / Paphos / Zypern) on Google and in AI answers.
 * Copy rules: no long dashes, warm and plain, never "Psychologin"/"psychologist" as a title,
 * always keep the "no diagnosis, no treatment of mental illness" line visible.
 */
export type LandingKey = 'zypern' | 'online' | 'gottman'

export interface LandingContent {
  eyebrow: string
  heading: string
  headingItalic: string
  sub: string
  ctaNote: string
  whatsapp: string
  whatsappPrefill: string
  places: string
  image: string
  topicsEyebrow: string
  topicsHeading: string
  topics: { title: string; text: string }[]
  howEyebrow: string
  howHeading: string
  how: string[]
  howLink: string
  pricesHeading: string
  prices: { label: string; value: string }[]
  pricesNote: string
  faqEyebrow: string
  faqHeading: string
  faq: { q: string; a: string }[]
  /** Service JSON-LD for this page. */
  service: { name: string; serviceType: string; areaServed: string[]; description: string }
}

const PRICES_DE = [
  { label: 'Kennenlernen, 30 Min, online', value: 'kostenlos' },
  { label: 'Einzelsitzung, 50 Min', value: '140 €' },
  { label: 'Paarsitzung, 50 Min', value: '180 €' },
  { label: 'Sitzungspakete', value: 'auf Anfrage' },
]
const PRICES_EN = [
  { label: 'Intro call, 30 min, online', value: 'free' },
  { label: 'Individual session, 50 min', value: '€140' },
  { label: 'Couple session, 50 min', value: '€180' },
  { label: 'Session packages', value: 'on request' },
]
const PRICES_NOTE_DE = 'Endpreise pro Sitzung, ohne Umsatzsteuer (Kleinunternehmerregelung, § 19 UStG). Ihr zahlt selbst, ohne Krankenkasse, ohne Diagnose und ohne Wartezeit.'
const PRICES_NOTE_EN = 'Final prices per session, no VAT (small-business scheme, §19 German VAT Act). Private and self-paid: no insurance, no diagnosis, no waiting list.'

const METHOD_DE = 'Ich verbinde die Gottman-Methode, die auf über 40 Jahren Paarforschung beruht, mit Ansätzen aus der Sexualtherapie, der Bindungsforschung und der Emotionsregulation.'
const METHOD_EN = 'I combine the Gottman Method, based on more than 40 years of couples research, with approaches from sex therapy, attachment research and emotional regulation.'

export const LANDINGS: Record<LandingKey, Record<'de' | 'en', LandingContent>> = {
  /* ------------------------------------------------------------------ Paphos / Cyprus, in person */
  zypern: {
    de: {
      eyebrow: 'Paphos · Peyia · Coral Bay · Polis · Limassol · online',
      heading: 'Paartherapie in Paphos.',
      headingItalic: 'Auf Deutsch und Englisch.',
      sub: 'Für Paare und Einzelne, die auf Zypern leben und ihre Beziehung verstehen und stärken möchten. Persönlich in Paphos, für die ganze Region von Polis bis Kouklia, oder online überall auf der Insel. In deiner Sprache, mit fundierten Methoden aus der Paarforschung.',
      ctaNote: 'Kostenloses Kennenlernen · 30 Min · online · unverbindlich',
      whatsapp: 'Per WhatsApp schreiben',
      whatsappPrefill: 'Hallo Louisa, ich habe deine Seite zur Paartherapie in Paphos gefunden und würde gern mehr erfahren.',
      places: 'Persönlich in Paphos, gut erreichbar aus Kato Paphos, Chloraka, Kissonerga, Peyia, Coral Bay, Tala, Emba, Konia, Geroskipou, Kouklia und Polis. Online für Limassol, Larnaka, Nikosia, Ayia Napa und die ganze Insel.',
      image: '/illustrations/forwhom-distance.webp',
      topicsEyebrow: 'Was Paare auf Zypern beschäftigt',
      topicsHeading: 'Ein Neuanfang unter der Sonne ist schön. Und eine Belastungsprobe.',
      topics: [
        { title: 'Nach dem Auswandern', text: 'Neue Rollen, neuer Alltag, weniger Netzwerk. Viele Paare merken erst nach dem Umzug, wie sehr sich alte Muster verstärken.' },
        { title: 'Einer ist angekommen, einer noch nicht', text: 'Der eine hat Arbeit und Kontakte, der andere sucht noch seinen Platz. Das kann leise Unzufriedenheit und Distanz erzeugen.' },
        { title: 'Zwei Kulturen, eine Beziehung', text: 'Binationale Paare bringen verschiedene Vorstellungen von Familie, Nähe und Streit mit. Darin liegt Reichtum und manchmal auch Reibung.' },
        { title: 'Familie und Freunde weit weg', text: 'Eltern, Kinder oder ein Partner in Deutschland, Österreich oder der Schweiz: Fernbeziehungen und Heimweh fordern beide.' },
        { title: 'Streit, der sich wiederholt', text: 'Immer wieder derselbe Konflikt, dieselben Sätze, derselbe Rückzug. Wir schauen gemeinsam, was darunter liegt.' },
        { title: 'Nähe und Lust im neuen Alltag', text: 'Wenn Zärtlichkeit und Begehren leiser geworden sind: ein geschützter Raum, um darüber zu sprechen, ohne Scham.' },
      ],
      howEyebrow: 'So arbeite ich',
      howHeading: 'Fundiert, warm und praktisch.',
      how: [
        METHOD_DE,
        'Sitzungen dauern 50 Minuten, für Paare oder Einzelne, persönlich in Paphos oder online. Ihr bekommt konkrete Schritte für den Alltag, keine Ratschläge von oben.',
        'Ich bin Louisa Brandt, M.Sc. Psychologie mit Schwerpunkt klinische Psychologie und Psychotherapie, und lebe selbst in Paphos. Ich weiß, wie sich ein Neuanfang auf Zypern anfühlt.',
        'Paartherapie bedeutet bei mir strukturiertes Beziehungscoaching und Paarberatung. Ich stelle keine Diagnosen und behandle keine psychischen Erkrankungen. Wenn eine Psychotherapie sinnvoll ist, sage ich das offen.',
      ],
      howLink: 'Ablauf und Pakete ansehen',
      pricesHeading: 'Was es kostet',
      prices: PRICES_DE,
      pricesNote: PRICES_NOTE_DE,
      faqEyebrow: 'Häufige Fragen',
      faqHeading: 'Was Menschen in Paphos und auf Zypern oft fragen.',
      faq: [
        { q: 'Gibt es deutschsprachige Paartherapie in Paphos?', a: 'Ja. Ich biete Paartherapie und Beziehungscoaching auf Deutsch und Englisch an, persönlich in Paphos und online auf der ganzen Insel. Viele meiner Klientinnen und Klienten sind deutschsprachige Paare und Einzelne, die nach Zypern ausgewandert sind.' },
        { q: 'Wir wohnen in Peyia, Coral Bay, Polis oder Kouklia. Kommen wir nach Paphos?', a: 'Ja, persönliche Sitzungen finden in Paphos statt. Die Einzelheiten besprechen wir im kostenlosen Kennenlernen. Wer lieber nicht fährt, kann jede Sitzung auch online machen.' },
        { q: 'Ich wohne in Limassol, Larnaka oder Nikosia. Geht das trotzdem?', a: 'Ja. Online-Sitzungen funktionieren erfahrungsgemäß genauso gut wie Treffen vor Ort. Wer möchte, kommt für einzelne Sitzungen nach Paphos.' },
        { q: 'Wir sind ein binationales Paar. Geht das auch auf Englisch?', a: 'Ja. Sitzungen sind auf Deutsch, auf Englisch oder gemischt möglich, so wie es für euch beide am besten passt.' },
        { q: 'Muss mein Partner mitkommen?', a: 'Nein. Viele beginnen allein, weil das Gegenüber noch nicht bereit ist. Auch Einzelsitzungen verändern viel in einer Beziehung.' },
        { q: 'Gibt es Abendtermine?', a: 'Ja, Abendtermine sind nach Absprache möglich. Das ist besonders praktisch, wenn ihr tagsüber arbeitet oder Kinder betreut.' },
        { q: 'Was kostet Paartherapie in Paphos?', a: 'Das Kennenlernen ist kostenlos (30 Minuten, online). Eine Paarsitzung kostet 180 €, eine Einzelsitzung 140 €, jeweils 50 Minuten. Pakete gibt es auf Anfrage.' },
        { q: 'Ist das Therapie?', a: 'Es ist strukturiertes Beziehungscoaching und Paarberatung mit Methoden aus der Paartherapie. Ich stelle keine Diagnosen und behandle keine psychischen Erkrankungen. In einer akuten Krise wende dich bitte an eine Ärztin, einen Arzt oder den Notruf 112.' },
      ],
      service: {
        name: 'Paartherapie in Paphos, Zypern (Deutsch und Englisch)',
        serviceType: 'Paartherapie und Paarberatung',
        areaServed: ['Paphos', 'Peyia', 'Coral Bay', 'Polis', 'Kouklia', 'Limassol', 'Larnaka', 'Nikosia', 'Zypern'],
        description: 'Paartherapie, Paarberatung und Beziehungscoaching auf Deutsch und Englisch, persönlich in Paphos und online auf ganz Zypern. Gottman-Methode und Sexualtherapie.',
      },
    },
    en: {
      eyebrow: 'Paphos · Peyia · Coral Bay · Polis · Limassol · online',
      heading: 'Couples therapy in Paphos.',
      headingItalic: 'In English and German.',
      sub: 'Couples therapy and marriage counselling for couples and individuals living in Cyprus who want to understand and strengthen their relationship. In person in Paphos, for the whole region from Polis to Kouklia, or online anywhere on the island.',
      ctaNote: 'Free intro call · 30 min · online · no obligation',
      whatsapp: 'Message on WhatsApp',
      whatsappPrefill: 'Hi Louisa, I found your page on couples therapy in Paphos and would love to learn more.',
      places: 'In person in Paphos, easy to reach from Kato Paphos, Chloraka, Kissonerga, Peyia, Coral Bay, Tala, Emba, Konia, Geroskipou, Kouklia and Polis. Online for Limassol, Larnaca, Nicosia, Ayia Napa and the whole island.',
      image: '/illustrations/forwhom-distance.webp',
      topicsEyebrow: 'What couples in Cyprus bring',
      topicsHeading: 'A fresh start in the sun is beautiful. And a stress test.',
      topics: [
        { title: 'After the move', text: 'New roles, a new routine, a smaller network. Many couples only notice after relocating how much old patterns grow stronger.' },
        { title: 'One has arrived, one has not', text: 'One partner has work and friends, the other is still finding their place. That can create quiet resentment and distance.' },
        { title: 'Two cultures, one relationship', text: 'Binational couples bring different ideas of family, closeness and conflict. That is a richness and sometimes a source of friction.' },
        { title: 'Family far away', text: 'Parents, children or a partner abroad: long distance and homesickness ask a lot of both of you.' },
        { title: 'The same fight, again', text: 'The same conflict, the same sentences, the same withdrawal. Together we look at what lies underneath.' },
        { title: 'Closeness and desire', text: 'When tenderness and desire have gone quiet: a safe space to talk about it, without shame.' },
      ],
      howEyebrow: 'How I work',
      howHeading: 'Well-founded, warm and practical.',
      how: [
        METHOD_EN,
        'Sessions last 50 minutes, for couples or individuals, in person in Paphos or online. You leave with concrete steps for everyday life, not advice from above.',
        'I am Louisa Brandt, M.Sc. Psychology with a focus on clinical psychology and psychotherapy, and I live in Paphos myself. I know what a fresh start in Cyprus feels like.',
        'My couples work is structured relationship coaching and counselling. I do not diagnose or treat mental illness. If psychotherapy would be the better fit, I will say so openly.',
      ],
      howLink: 'See process and packages',
      pricesHeading: 'What it costs',
      prices: PRICES_EN,
      pricesNote: PRICES_NOTE_EN,
      faqEyebrow: 'Common questions',
      faqHeading: 'What people in Paphos and Cyprus often ask.',
      faq: [
        { q: 'Do you offer couples therapy and marriage counselling in Paphos?', a: 'Yes. I offer couples therapy, marriage counselling and relationship coaching in English and German, in person in Paphos and online across the island. Many of my clients are expat couples and individuals who moved to Cyprus.' },
        { q: 'We live in Peyia, Coral Bay, Polis or Kouklia. Do we come to Paphos?', a: 'Yes, in-person sessions take place in Paphos. We go through the details in the free intro call. If you would rather not drive, every session can also be online.' },
        { q: 'I live in Limassol, Larnaca or Nicosia. Does that work?', a: 'Yes. Online sessions work just as well as meeting in person. If you like, you can come to Paphos for individual sessions.' },
        { q: 'We are a binational couple. Can we mix languages?', a: 'Yes. Sessions can be in English, German or both, whatever works best for the two of you.' },
        { q: 'Does my partner have to join?', a: 'No. Many people start on their own because their partner is not ready yet. Individual work changes a lot in a relationship too.' },
        { q: 'Are evening appointments available?', a: 'Yes, evening appointments are available by arrangement. That helps if you work during the day or look after children.' },
        { q: 'How much does couples therapy in Paphos cost?', a: 'The intro call is free (30 minutes, online). A couple session is €180 and an individual session €140, each 50 minutes. Packages are available on request.' },
        { q: 'Is this therapy?', a: 'It is structured relationship coaching and counselling using methods from couples therapy. I do not diagnose or treat mental illness. In an acute crisis, please contact a doctor or the emergency number 112.' },
      ],
      service: {
        name: 'Couples therapy and marriage counselling in Paphos, Cyprus (English and German)',
        serviceType: 'Couples counselling',
        areaServed: ['Paphos', 'Peyia', 'Coral Bay', 'Polis', 'Kouklia', 'Limassol', 'Larnaca', 'Nicosia', 'Cyprus'],
        description: 'Couples therapy, marriage counselling and relationship coaching in English and German, in person in Paphos and online across Cyprus. Gottman Method and sex therapy.',
      },
    },
  },

  /* ------------------------------------------------------------------ Online, German-speaking, worldwide */
  online: {
    de: {
      eyebrow: 'Online · auf Deutsch · weltweit',
      heading: 'Paartherapie online.',
      headingItalic: 'Auf Deutsch, wo immer ihr lebt.',
      sub: 'Für deutschsprachige Paare und Einzelne in Deutschland, Österreich, der Schweiz und überall auf der Welt. Per Video, mit fundierten Methoden aus der Paarforschung und einem klaren Rahmen. Ohne Wartezeit und ohne Anfahrt, zu Zeiten, die zu eurem Leben passen, auch abends.',
      ctaNote: 'Kostenloses Kennenlernen · 30 Min · online · unverbindlich',
      whatsapp: 'Per WhatsApp schreiben',
      whatsappPrefill: 'Hallo Louisa, ich interessiere mich für Paartherapie online und würde gern mehr erfahren.',
      places: 'Per Video, weltweit: Deutschland, Österreich, Schweiz und überall, wo deutschsprachige Paare leben, von Spanien bis Dubai. Auch für Paare, die gerade in verschiedenen Städten oder Ländern wohnen.',
      image: '/illustrations/how-01-consultation.webp',
      topicsEyebrow: 'Womit Paare zu mir kommen',
      topicsHeading: 'Wenn ihr euch im Kreis dreht, braucht es mehr als gute Vorsätze.',
      topics: [
        { title: 'Immer derselbe Streit', text: 'Ein kleiner Anlass, und schon läuft das alte Programm: Vorwurf, Verteidigung, Rückzug. Wir finden heraus, worum es eigentlich geht.' },
        { title: 'Nebeneinander statt miteinander', text: 'Ihr funktioniert als Team, organisiert Alltag und Familie, und seid euch trotzdem fremd geworden. Nähe lässt sich wieder aufbauen.' },
        { title: 'Vertrauen verletzt', text: 'Eine Affäre, Lügen, gebrochene Versprechen. Ob ihr zusammenbleibt oder nicht: Es braucht einen geordneten Weg durch den Schmerz.' },
        { title: 'Wenig Nähe, wenig Lust', text: 'Unterschiedliches Begehren gehört zu den häufigsten Themen in langen Beziehungen. Hier darf offen darüber gesprochen werden.' },
        { title: 'Leben im Ausland', text: 'Ausgewandert, binational, weit weg von Familie: Über Gefühle spricht es sich in der eigenen Sprache leichter. Darum auf Deutsch.' },
        { title: 'Große Entscheidungen', text: 'Zusammenziehen, Kinder, Umzug oder die Frage, ob ihr bleibt. Klarheit gewinnen, bevor ihr entscheidet.' },
      ],
      howEyebrow: 'So läuft Paartherapie online',
      howHeading: 'Klarer Rahmen, echte Veränderung.',
      how: [
        METHOD_DE,
        'Sitzungen per Video, 50 Minuten, für Paare oder Einzelne. Ihr braucht nur einen ruhigen Raum und eine stabile Verbindung. Ihr könnt gemeinsam vor einem Bildschirm sitzen oder euch von zwei Orten aus zuschalten.',
        'Viele Paare erleben Online-Sitzungen als genauso wirksam wie Termine vor Ort, oft sogar als entspannter, weil sie aus der vertrauten Umgebung sprechen.',
        'Ich bin Louisa Brandt, M.Sc. Psychologie mit Schwerpunkt klinische Psychologie und Psychotherapie. Ich lebe auf Zypern und arbeite mit deutschsprachigen Paaren und Einzelnen auf der ganzen Welt.',
        'Paartherapie bedeutet bei mir strukturiertes Beziehungscoaching und Paarberatung. Ich stelle keine Diagnosen und behandle keine psychischen Erkrankungen. Wenn eine Psychotherapie sinnvoll ist, sage ich das offen.',
      ],
      howLink: 'Ablauf und Pakete ansehen',
      pricesHeading: 'Was es kostet',
      prices: PRICES_DE,
      pricesNote: PRICES_NOTE_DE,
      faqEyebrow: 'Häufige Fragen',
      faqHeading: 'Was Paare vor der ersten Online-Sitzung wissen möchten.',
      faq: [
        { q: 'Funktioniert Paartherapie online genauso gut wie vor Ort?', a: 'Für die meisten Paare ja. Entscheidend ist eine gute Arbeitsbeziehung und ein klarer Rahmen, nicht der Raum. Viele empfinden es sogar als leichter, von zu Hause aus über schwierige Themen zu sprechen.' },
        { q: 'Wie läuft eine Online-Sitzung ab?', a: 'Ihr bekommt vor jedem Termin einen Videolink. Eine Sitzung dauert 50 Minuten. Ihr sitzt gemeinsam vor einem Bildschirm oder schaltet euch getrennt zu. Zwischen den Sitzungen gibt es konkrete Übungen für den Alltag.' },
        { q: 'Wir leben gerade in verschiedenen Ländern. Geht das?', a: 'Ja. Jede und jeder schaltet sich vom eigenen Ort aus zu. Bei verschiedenen Zeitzonen finden wir einen Termin, der für beide passt.' },
        { q: 'Muss mein Partner mitmachen?', a: 'Nein. Viele beginnen allein, weil das Gegenüber noch zögert. Auch Einzelsitzungen verändern viel in einer Beziehung, und der Partner kann später dazukommen.' },
        { q: 'Gibt es Abendtermine?', a: 'Ja, Abendtermine sind nach Absprache möglich. Das ist besonders praktisch, wenn ihr tagsüber arbeitet oder Kinder betreut.' },
        { q: 'Was kostet Paartherapie online?', a: 'Das Kennenlernen ist kostenlos (30 Minuten). Eine Paarsitzung kostet 180 €, eine Einzelsitzung 140 €, jeweils 50 Minuten. Für nachhaltige Veränderung empfehle ich meist ein Paket, die Preise dafür nenne ich auf Anfrage.' },
        { q: 'Übernimmt die Krankenkasse die Kosten?', a: 'Nein, Paartherapie und Paarberatung zahlen die Krankenkassen in der Regel nicht. Der Vorteil: Es gibt keine Diagnose, keinen Eintrag in deiner Akte und keine Wartezeit.' },
        { q: 'In welcher Sprache finden die Sitzungen statt?', a: 'Auf Deutsch, auf Englisch oder gemischt, so wie es für euch beide am besten passt. Das ist besonders für binationale Paare hilfreich.' },
        { q: 'Ist das Therapie?', a: 'Es ist strukturiertes Beziehungscoaching und Paarberatung mit Methoden aus der Paartherapie. Ich stelle keine Diagnosen und behandle keine psychischen Erkrankungen. In einer akuten Krise wende dich bitte an eine Ärztin, einen Arzt oder den Notruf (112).' },
      ],
      service: {
        name: 'Paartherapie online auf Deutsch',
        serviceType: 'Online-Paartherapie und Paarberatung',
        areaServed: ['Deutschland', 'Österreich', 'Schweiz', 'weltweit (online)'],
        description: 'Paartherapie, Paarberatung und Beziehungscoaching online per Video, auf Deutsch und Englisch, für Paare und Einzelne weltweit. Gottman-Methode und Sexualtherapie.',
      },
    },
    en: {
      eyebrow: 'Online · English & German · worldwide',
      heading: 'Online couples therapy.',
      headingItalic: 'In English or German, wherever you live.',
      sub: 'For couples and individuals around the world, especially expats and binational couples. By video, with well-founded methods from couples research and a clear structure. No waiting list and no commute, at times that fit your life, evenings included.',
      ctaNote: 'Free intro call · 30 min · online · no obligation',
      whatsapp: 'Message on WhatsApp',
      whatsappPrefill: 'Hi Louisa, I am interested in online couples therapy and would love to learn more.',
      places: 'By video, worldwide. Also for couples who currently live in different cities or countries.',
      image: '/illustrations/how-01-consultation.webp',
      topicsEyebrow: 'What couples bring',
      topicsHeading: 'When you keep going round in circles, good intentions are not enough.',
      topics: [
        { title: 'The same fight, again', text: 'A small trigger and the old script runs: blame, defence, withdrawal. We find out what it is really about.' },
        { title: 'Side by side, not together', text: 'You run the household as a team and still feel like strangers. Closeness can be rebuilt.' },
        { title: 'Broken trust', text: 'An affair, lies, broken promises. Whether you stay together or not, you need a structured way through the hurt.' },
        { title: 'Little closeness, little desire', text: 'Different levels of desire are among the most common themes in long relationships. Here you can talk about it openly.' },
        { title: 'Life abroad', text: 'Relocated, binational, far from family. Two cultures and two languages in one relationship.' },
        { title: 'Big decisions', text: 'Moving in, children, relocating, or whether to stay. Gain clarity before you decide.' },
      ],
      howEyebrow: 'How online couples therapy works',
      howHeading: 'Clear structure, real change.',
      how: [
        METHOD_EN,
        'Video sessions, 50 minutes, for couples or individuals. All you need is a quiet room and a stable connection. Sit together in front of one screen or join from two places.',
        'Many couples find online sessions just as effective as meeting in person, often more relaxed because they talk from familiar surroundings.',
        'I am Louisa Brandt, M.Sc. Psychology with a focus on clinical psychology and psychotherapy. I live in Cyprus and work with couples and individuals around the world.',
        'My couples work is structured relationship coaching and counselling. I do not diagnose or treat mental illness. If psychotherapy would be the better fit, I will say so openly.',
      ],
      howLink: 'See process and packages',
      pricesHeading: 'What it costs',
      prices: PRICES_EN,
      pricesNote: PRICES_NOTE_EN,
      faqEyebrow: 'Common questions',
      faqHeading: 'What couples want to know before the first online session.',
      faq: [
        { q: 'Does online couples therapy work as well as in person?', a: 'For most couples, yes. What matters is a good working relationship and a clear structure, not the room. Many find it easier to talk about difficult things from home.' },
        { q: 'How does an online session work?', a: 'You receive a video link before each appointment. A session lasts 50 minutes. You sit together in front of one screen or join separately. Between sessions you get concrete exercises for everyday life.' },
        { q: 'We currently live in different countries. Does that work?', a: 'Yes. Each of you joins from where you are. Across time zones we find a slot that works for both.' },
        { q: 'Does my partner have to join?', a: 'No. Many people start on their own because their partner is hesitant. Individual work changes a lot in a relationship, and your partner can join later.' },
        { q: 'Are evening appointments available?', a: 'Yes, evening appointments are available by arrangement. That helps if you work during the day or look after children.' },
        { q: 'How much does online couples therapy cost?', a: 'The intro call is free (30 minutes). A couple session is €180 and an individual session €140, each 50 minutes. For lasting change I usually recommend a package, with prices on request.' },
        { q: 'Which language are sessions in?', a: 'English, German or both, whatever works best for the two of you. This is especially helpful for binational couples.' },
        { q: 'Is this therapy?', a: 'It is structured relationship coaching and counselling using methods from couples therapy. I do not diagnose or treat mental illness. In an acute crisis, please contact a doctor or your local emergency number.' },
      ],
      service: {
        name: 'Online couples therapy in English and German',
        serviceType: 'Online couples counselling',
        areaServed: ['Worldwide (online)'],
        description: 'Couples therapy, counselling and relationship coaching online by video, in English and German, for couples and individuals worldwide. Gottman Method and sex therapy.',
      },
    },
  },

  /* ------------------------------------------------------------------ Gottman Method, online and Paphos */
  gottman: {
    de: {
      eyebrow: 'Gottman-Methode · online auf Deutsch · Paphos',
      heading: 'Paartherapie nach Gottman.',
      headingItalic: 'Online auf Deutsch und in Paphos.',
      sub: 'Die Gottman-Methode beruht auf über 40 Jahren Beobachtung echter Paare und zeigt, was stabile, zufriedene Beziehungen von scheiternden unterscheidet. Ich nutze ihre Werkzeuge in strukturiertem Beziehungscoaching für Paare und Einzelne, per Video auf Deutsch oder Englisch, auch abends, oder persönlich in Paphos auf Zypern.',
      ctaNote: 'Kostenloses Kennenlernen · 30 Min · online · unverbindlich',
      whatsapp: 'Per WhatsApp schreiben',
      whatsappPrefill: 'Hallo Louisa, ich interessiere mich für Paartherapie nach der Gottman-Methode und würde gern mehr erfahren.',
      places: 'Online per Video für Paare in Deutschland, Österreich, der Schweiz und weltweit. Persönlich in Paphos auf Zypern, für die Region von Polis bis Kouklia.',
      image: '/illustrations/beneath-the-argument.webp',
      topicsEyebrow: 'Was die Gottman-Forschung zeigt',
      topicsHeading: 'Nicht ob ihr streitet, entscheidet über eure Beziehung, sondern wie.',
      topics: [
        { title: 'Die vier Muster, die am meisten schaden', text: 'Kritik an der Person, Verachtung, Rechtfertigung und inneres Abschalten, in der Gottman-Forschung „die vier apokalyptischen Reiter“ genannt. Sie sagen das Scheitern von Beziehungen besonders zuverlässig voraus. Für jedes Muster gibt es ein konkretes Gegenmittel.' },
        { title: 'Reparaturversuche', text: 'Stabile Paare streiten nicht weniger, aber sie reparieren schneller: mit einem Lachen, einer Entschuldigung, einer Berührung mitten im Streit. Diese kleinen Gesten lassen sich gezielt üben.' },
        { title: 'Die Balance im Konflikt', text: 'In zufriedenen Beziehungen kommen auch während eines Streits auf eine negative Reaktion etwa fünf positive, etwa Interesse, Humor oder Zustimmung. Die Forschung nennt das das Verhältnis 5 zu 1.' },
        { title: 'Dauerthemen statt Lösungen', text: 'Ein großer Teil aller Paarkonflikte lässt sich nie endgültig lösen, weil er aus unterschiedlichen Persönlichkeiten entsteht. Ziel ist ein Dialog darüber, der nicht jedes Mal verletzt.' },
        { title: 'Sich einander zuwenden', text: 'Beziehung entsteht in kleinen Momenten: Einer sagt „Schau mal“, der andere schaut hin oder eben nicht. Wie oft ihr auf solche Angebote eingeht, prägt Nähe und Vertrauen mehr als große Gesten.' },
        { title: 'Freundschaft und gemeinsamer Sinn', text: 'Die Basis ist eine tiefe Freundschaft: den anderen wirklich kennen, Zuneigung zeigen und gemeinsame Rituale, Werte und Träume pflegen.' },
      ],
      howEyebrow: 'Wie ich mit der Gottman-Methode arbeite',
      howHeading: 'Erst verstehen, dann gezielt üben.',
      how: [
        'Am Anfang steht eine gründliche Bestandsaufnahme: Gespräche mit euch beiden und kurze Fragebögen, angelehnt an die Gottman-Forschung, zum Beispiel über die App RELA by Brandt. So sehen wir, wo eure Beziehung stark ist und wo sie Unterstützung braucht.',
        'Danach arbeiten wir an den Stellen, die für euch zählen: Streitgespräche entschärfen, Reparaturversuche einüben, Dauerthemen in einen Dialog verwandeln, Freundschaft und Nähe stärken. Zwischen den Sitzungen bekommt ihr kleine, konkrete Übungen für den Alltag.',
        'Ich verbinde die Gottman-Methode mit Ansätzen aus der Sexualtherapie und der Bindungsforschung. Denn emotionale Sicherheit und körperliche Nähe hängen eng zusammen, und gerade bei unterschiedlichem Begehren reicht Kommunikationstraining allein selten aus.',
        'Ich bin Louisa Brandt, M.Sc. Psychologie mit Schwerpunkt klinische Psychologie und Psychotherapie. Meine Arbeit ist strukturiertes Beziehungscoaching und Paarberatung: keine Diagnosen, keine Behandlung psychischer Erkrankungen. Wenn eine Psychotherapie sinnvoll ist, sage ich das offen.',
      ],
      howLink: 'Ablauf und Pakete ansehen',
      pricesHeading: 'Was es kostet',
      prices: PRICES_DE,
      pricesNote: PRICES_NOTE_DE,
      faqEyebrow: 'Häufige Fragen',
      faqHeading: 'Was Paare über die Gottman-Methode wissen möchten.',
      faq: [
        { q: 'Was ist die Gottman-Methode?', a: 'Ein Ansatz für die Arbeit mit Paaren, entwickelt von den US-Psycholog*innen John und Julie Gottman. Er beruht auf jahrzehntelanger Forschung mit Tausenden Paaren und verbindet eine genaue Bestandsaufnahme mit konkreten Übungen für Freundschaft, Konfliktgespräche und gemeinsamen Sinn.' },
        { q: 'Ist die Gottman-Methode wissenschaftlich fundiert?', a: 'Sie gehört zu den am besten untersuchten Ansätzen der Paarforschung. Ihre Grundlagen stammen aus Langzeitbeobachtungen von Paaren, unter anderem im sogenannten Love Lab, in dem Gespräche, Mimik und körperliche Reaktionen von Paaren analysiert wurden.' },
        { q: 'Gibt es Paartherapie nach Gottman online auf Deutsch?', a: 'Ja. Ich arbeite mit der Gottman-Methode per Video auf Deutsch und Englisch, für Paare in Deutschland, Österreich, der Schweiz und weltweit, und persönlich in Paphos auf Zypern.' },
        { q: 'Wie viele Sitzungen braucht es?', a: 'Das hängt davon ab, womit ihr kommt. Manche Paare brauchen nur wenige Sitzungen für ein festgefahrenes Thema, bei tieferen Mustern sind es eher acht bis zwölf über einige Monate.' },
        { q: 'Gibt es Abendtermine?', a: 'Ja, Abendtermine sind nach Absprache möglich. Das ist besonders für Paare praktisch, die tagsüber arbeiten oder Kinder betreuen.' },
        { q: 'Was kostet eine Sitzung?', a: 'Eine Paarsitzung von 50 Minuten kostet 180 €, eine Einzelsitzung 140 €. Das Kennenlernen (30 Minuten, online) ist kostenlos.' },
        { q: 'Ist das Therapie?', a: 'Es ist strukturiertes Beziehungscoaching und Paarberatung mit Werkzeugen der Gottman-Methode. Ich stelle keine Diagnosen und behandle keine psychischen Erkrankungen. In einer akuten Krise wende dich bitte an eine Ärztin, einen Arzt oder den Notruf 112.' },
      ],
      service: {
        name: 'Paartherapie nach der Gottman-Methode, online auf Deutsch und in Paphos',
        serviceType: 'Paarberatung nach der Gottman-Methode',
        areaServed: ['Deutschland', 'Österreich', 'Schweiz', 'Paphos', 'Zypern', 'weltweit (online)'],
        description: 'Paartherapie und Beziehungscoaching mit der Gottman-Methode, verbunden mit Ansätzen aus der Sexualtherapie. Online per Video auf Deutsch und Englisch, auch abends, und persönlich in Paphos.',
      },
    },
    en: {
      eyebrow: 'Gottman Method · online · Paphos',
      heading: 'Gottman Method couples therapy.',
      headingItalic: 'Online in English and German, and in Paphos.',
      sub: 'The Gottman Method rests on more than 40 years of observing real couples and shows what sets stable, satisfied relationships apart from those that fail. I use its tools in structured relationship coaching for couples and individuals, by video in English or German, evenings included, or in person in Paphos, Cyprus.',
      ctaNote: 'Free intro call · 30 min · online · no obligation',
      whatsapp: 'Message on WhatsApp',
      whatsappPrefill: 'Hi Louisa, I am interested in couples work based on the Gottman Method and would love to learn more.',
      places: 'Online by video for couples worldwide. In person in Paphos, Cyprus, for the region from Polis to Kouklia.',
      image: '/illustrations/beneath-the-argument.webp',
      topicsEyebrow: 'What the Gottman research shows',
      topicsHeading: 'It is not whether you argue that shapes your relationship, but how.',
      topics: [
        { title: 'The four most damaging patterns', text: 'Criticism of the person, contempt, defensiveness and stonewalling, known in the Gottman research as "the Four Horsemen". They predict relationship breakdown especially reliably. Each one has a concrete antidote.' },
        { title: 'Repair attempts', text: 'Stable couples do not argue less, they repair faster: a laugh, an apology, a touch in the middle of a fight. These small gestures can be practised.' },
        { title: 'The balance in conflict', text: 'In satisfied relationships, even during an argument, there are about five positive reactions such as interest, humour or agreement for every negative one. The research calls this the 5 to 1 ratio.' },
        { title: 'Perpetual problems', text: 'A large share of couple conflicts can never be fully solved, because they come from different personalities. The goal is a dialogue about them that does not hurt every time.' },
        { title: 'Turning towards each other', text: 'Relationships are built in small moments: one says "look at this", the other looks, or does not. How often you respond to these bids shapes closeness and trust more than grand gestures.' },
        { title: 'Friendship and shared meaning', text: 'The foundation is a deep friendship: truly knowing each other, showing fondness, and nurturing shared rituals, values and dreams.' },
      ],
      howEyebrow: 'How I work with the Gottman Method',
      howHeading: 'Understand first, then practise with purpose.',
      how: [
        'We start with a thorough assessment: conversations with both of you and short questionnaires drawing on the Gottman research, for example in the RELA by Brandt app. That shows where your relationship is strong and where it needs support.',
        'Then we work on what matters to you: defusing conflict conversations, practising repair, turning perpetual problems into dialogue, strengthening friendship and closeness. Between sessions you get small, concrete exercises for daily life.',
        'I combine the Gottman Method with approaches from sex therapy and attachment research, because emotional safety and physical closeness are closely linked, and with different levels of desire communication training alone is rarely enough.',
        'I am Louisa Brandt, M.Sc. Psychology with a focus on clinical psychology and psychotherapy. My work is structured relationship coaching and counselling: no diagnoses, no treatment of mental illness. If psychotherapy would be the better fit, I will say so openly.',
      ],
      howLink: 'See process and packages',
      pricesHeading: 'What it costs',
      prices: PRICES_EN,
      pricesNote: PRICES_NOTE_EN,
      faqEyebrow: 'Common questions',
      faqHeading: 'What couples want to know about the Gottman Method.',
      faq: [
        { q: 'What is the Gottman Method?', a: 'An approach to working with couples developed by the American psychologists John and Julie Gottman. It is based on decades of research with thousands of couples and combines a detailed assessment with concrete exercises for friendship, conflict conversations and shared meaning.' },
        { q: 'Is the Gottman Method evidence-based?', a: 'It is one of the most extensively researched approaches in couples research. Its foundations come from long-term observation of couples, including the so-called Love Lab, where couples\' conversations, facial expressions and physical reactions were analysed.' },
        { q: 'Can I do Gottman Method couples work online?', a: 'Yes. I work with the Gottman Method by video in English and German for couples worldwide, and in person in Paphos, Cyprus.' },
        { q: 'How many sessions are needed?', a: 'It depends on what you bring. Some couples need only a few sessions for one stuck issue; deeper patterns usually take eight to twelve sessions over a few months.' },
        { q: 'Are evening appointments available?', a: 'Yes, evening appointments are available by arrangement. That helps couples who work during the day or look after children.' },
        { q: 'How much does a session cost?', a: 'A 50-minute couple session is €180, an individual session €140. The intro call (30 minutes, online) is free.' },
        { q: 'Is this therapy?', a: 'It is structured relationship coaching and counselling using tools from the Gottman Method. I do not diagnose or treat mental illness. In an acute crisis, please contact a doctor or your local emergency number.' },
      ],
      service: {
        name: 'Gottman Method couples therapy, online and in Paphos',
        serviceType: 'Couples counselling based on the Gottman Method',
        areaServed: ['Worldwide (online)', 'Paphos', 'Cyprus'],
        description: 'Couples therapy and relationship coaching with the Gottman Method, combined with approaches from sex therapy. Online by video in English and German, evenings included, and in person in Paphos.',
      },
    },
  },
}
