/**
 * /zypern + /en/cyprus — the page for German- and English-speaking couples and individuals living in
 * Cyprus (Louisa, 11.12.2026: be found on Google and in AI answers as a relationship coach in Cyprus).
 * Copy rules: no long dashes, warm and plain, coaching not clinical therapy, never "Psychologin".
 */
export interface CyprusContent {
  eyebrow: string
  heading: string
  headingItalic: string
  sub: string
  ctaNote: string
  whatsapp: string
  whatsappPrefill: string
  places: string
  topicsEyebrow: string
  topicsHeading: string
  topics: { title: string; text: string }[]
  howEyebrow: string
  howHeading: string
  how: string[]
  howLink: string
  faqEyebrow: string
  faqHeading: string
  faq: { q: string; a: string }[]
}

export const CYPRUS: Record<'de' | 'en', CyprusContent> = {
  de: {
    eyebrow: 'Paphos · Limassol · Larnaka · Nikosia · online',
    heading: 'Paartherapie und Beziehungscoaching auf Zypern.',
    headingItalic: 'Auf Deutsch.',
    sub: 'Für Paare und Einzelne, die auf Zypern leben und ihre Beziehung verstehen und stärken möchten. Persönlich in Paphos oder online, überall auf der Insel. In deiner Sprache, mit fundierten Methoden aus der Paarforschung.',
    ctaNote: 'Kostenloses Kennenlernen · 30 Min · online · unverbindlich',
    whatsapp: 'Per WhatsApp schreiben',
    whatsappPrefill: 'Hallo Louisa, ich habe deine Seite zu Zypern gefunden und würde gern mehr erfahren.',
    places: 'Persönlich in Paphos. Online für Limassol, Larnaka, Nikosia, Ayia Napa, Polis und die ganze Insel.',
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
      'Ich verbinde die Gottman-Methode, die auf über 40 Jahren Paarforschung beruht, mit Ansätzen aus der Sexualtherapie, der Bindungsforschung und der Emotionsregulation.',
      'Sitzungen dauern 50 Minuten, für Paare oder Einzelne. Ihr bekommt konkrete Schritte für den Alltag, keine Ratschläge von oben.',
      'Ich bin Louisa Brandt, M.Sc. Psychologie, und lebe selbst in Paphos. Ich weiß, wie sich ein Neuanfang auf Zypern anfühlt.',
      'Beziehungscoaching ist keine Behandlung psychischer Erkrankungen. Wenn eine Therapie sinnvoll ist, sage ich das offen.',
    ],
    howLink: 'Ablauf, Preise und Pakete ansehen',
    faqEyebrow: 'Häufige Fragen',
    faqHeading: 'Was Menschen auf Zypern oft fragen.',
    faq: [
      { q: 'Gibt es deutschsprachige Paartherapie auf Zypern?', a: 'Ja. Ich biete Paartherapie und Beziehungscoaching auf Deutsch und Englisch an, persönlich in Paphos und online auf der ganzen Insel. Viele meiner Klientinnen und Klienten sind deutschsprachige Paare und Einzelne, die nach Zypern ausgewandert sind.' },
      { q: 'Ich wohne in Limassol, Larnaka oder Nikosia. Geht das trotzdem?', a: 'Ja. Online-Sitzungen funktionieren erfahrungsgemäß genauso gut wie Treffen vor Ort. Wer möchte, kommt für einzelne Sitzungen nach Paphos.' },
      { q: 'Wir sind ein binationales Paar. Geht das auch auf Englisch?', a: 'Ja. Sitzungen sind auf Deutsch, auf Englisch oder gemischt möglich, so wie es für euch beide am besten passt.' },
      { q: 'Muss mein Partner mitkommen?', a: 'Nein. Viele beginnen allein, weil das Gegenüber noch nicht bereit ist. Auch Einzelsitzungen verändern viel in einer Beziehung.' },
      { q: 'Was kostet das und wie fange ich an?', a: 'Am Anfang steht ein kostenloses Kennenlerngespräch, 30 Minuten online und unverbindlich. Die Preise für Sitzungen und Pakete findest du auf der Coaching-Seite.' },
      { q: 'Ist das Therapie?', a: 'Es ist strukturiertes Beziehungscoaching mit Methoden aus der Paartherapie. Ich stelle keine Diagnosen und behandle keine psychischen Erkrankungen. In einer akuten Krise wende dich bitte an eine Ärztin, einen Arzt oder den Notruf 112.' },
    ],
  },
  en: {
    eyebrow: 'Paphos · Limassol · Larnaca · Nicosia · online',
    heading: 'Couples therapy and relationship coaching in Cyprus.',
    headingItalic: 'In English and German.',
    sub: 'For couples and individuals living in Cyprus who want to understand and strengthen their relationship. In person in Paphos or online anywhere on the island, with well-founded methods from couples research.',
    ctaNote: 'Free intro call · 30 min · online · no obligation',
    whatsapp: 'Message on WhatsApp',
    whatsappPrefill: 'Hi Louisa, I found your Cyprus page and would love to learn more.',
    places: 'In person in Paphos. Online for Limassol, Larnaca, Nicosia, Ayia Napa, Polis and the whole island.',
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
      'I combine the Gottman Method, based on more than 40 years of couples research, with approaches from sex therapy, attachment research and emotional regulation.',
      'Sessions last 50 minutes, for couples or individuals. You leave with concrete steps for everyday life, not advice from above.',
      'I am Louisa Brandt, M.Sc. Psychology, and I live in Paphos myself. I know what a fresh start in Cyprus feels like.',
      'Relationship coaching is not treatment of mental illness. If therapy would be the better fit, I will say so openly.',
    ],
    howLink: 'See process, prices and packages',
    faqEyebrow: 'Common questions',
    faqHeading: 'What people in Cyprus often ask.',
    faq: [
      { q: 'Is there English- and German-speaking couples therapy in Cyprus?', a: 'Yes. I offer couples therapy and relationship coaching in English and German, in person in Paphos and online across the island. Many of my clients are expat couples and individuals who moved to Cyprus.' },
      { q: 'I live in Limassol, Larnaca or Nicosia. Does that work?', a: 'Yes. Online sessions work just as well as meeting in person. If you like, you can come to Paphos for individual sessions.' },
      { q: 'We are a binational couple. Can we mix languages?', a: 'Yes. Sessions can be in English, German or both, whatever works best for the two of you.' },
      { q: 'Does my partner have to join?', a: 'No. Many people start on their own because their partner is not ready yet. Individual work changes a lot in a relationship too.' },
      { q: 'What does it cost and how do I start?', a: 'It starts with a free intro call, 30 minutes online and without obligation. Prices for sessions and packages are on the coaching page.' },
      { q: 'Is this therapy?', a: 'It is structured relationship coaching using methods from couples therapy. I do not diagnose or treat mental illness. In an acute crisis, please contact a doctor or the emergency number 112.' },
    ],
  },
}
