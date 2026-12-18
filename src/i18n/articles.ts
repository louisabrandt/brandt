/**
 * Ratgeber / Guide articles (SEO plan, Baustein 3: docs/seo-plan-paartherapie.md).
 * DE at /ratgeber/<slug>, EN at /en/guide/<enSlug>. Each article answers its question directly in
 * the lead (the sentence search engines and AI assistants quote) and links to a landing page.
 * Copy rules: no long dashes, warm and plain, never "Psychologin"/"psychologist" as a title,
 * keep the "no diagnosis, no treatment of mental illness" line, no verbatim quotes from books.
 */
export interface ArticleSection {
  h: string
  p?: string[]
  /** Numbered points (title + text). */
  list?: { t: string; d: string }[]
  /** Paragraphs after the list. */
  after?: string[]
  /** Internal link at the end of the section (language-neutral base path). */
  link?: { label: string; to: string }
  /** A simple comparison table (header row + rows), with an optional note below it. */
  table?: { head: string[]; rows: string[][]; note?: string }
}

export interface ArticleBody {
  /** H1 on the page. */
  title: string
  metaTitle: string
  metaDesc: string
  /** Direct answer in the first two sentences. */
  lead: string
  readMin: number
  sections: ArticleSection[]
  faq: { q: string; a: string }[]
  cta: { heading: string; text: string; to: string; label: string }
  /** Show a table of contents with links to the sections. */
  toc?: boolean
  /** External sources (primary research, official pages), listed under the article and as JSON-LD citation. */
  sources?: { label: string; url: string }[]
}

export interface Article {
  /** German slug: /ratgeber/<slug>. */
  slug: string
  /** English slug: /en/guide/<enSlug>. */
  enSlug: string
  published: string
  updated: string
  image: string
  de: ArticleBody
  en: ArticleBody
}

export const GUIDE_INDEX = {
  de: {
    eyebrow: 'Ratgeber',
    title: 'Ratgeber Paartherapie.',
    titleItalic: 'Ehrliche Antworten auf die Fragen, die Paare wirklich stellen.',
    metaTitle: 'Ratgeber Paartherapie: Fragen und Antworten | Brandt',
    metaDesc: 'Wann ist Paartherapie sinnvoll? Kann man sie allein machen? Fundierte Antworten von Louisa Brandt, M.Sc. Psychologie, online und in Paphos.',
    read: 'Lesen',
    minutes: 'Min. Lesezeit',
    intro: [
      'Hier beantworte ich die Fragen, die mir Paare im Erstgespräch am häufigsten stellen: ob Paartherapie bei euch sinnvoll ist, was in der ersten Sitzung passiert, was sie kostet und ob sie online genauso wirkt. Dazu Artikel zu den Themen, die in fast jeder Beziehung irgendwann auftauchen, vom immer gleichen Streit bis zum Vertrauensbruch.',
      'Die Antworten beruhen auf der Paarforschung, vor allem auf der Gottman-Methode, und auf meiner Arbeit mit Paaren. Jeder Artikel beantwortet seine Frage gleich am Anfang, damit ihr schnell wisst, woran ihr seid.',
    ],
    groups: [
      { title: 'Ist Paartherapie das Richtige für uns?', text: 'Für Paare, die noch überlegen, ob und wann sich Unterstützung lohnt.', slugs: ['wann-ist-paartherapie-sinnvoll', 'wann-ist-es-fuer-paartherapie-zu-spaet', 'paartherapie-oder-trennung', 'paartherapie-allein', 'beziehungscoaching-oder-paartherapie'] },
      { title: 'Streit und Vertrauen', text: 'Wenn sich Konflikte wiederholen oder etwas zwischen euch zerbrochen ist.', slugs: ['immer-derselbe-streit', 'vier-apokalyptische-reiter-beziehung', 'vertrauen-wieder-aufbauen'] },
      { title: 'Ablauf, Kosten und online', text: 'Was euch praktisch erwartet, bevor ihr den ersten Termin bucht.', slugs: ['erste-sitzung-paartherapie', 'paartherapie-kosten', 'paartherapie-online-wirkt-das'] },
      { title: 'Besondere Situationen', text: 'Leben im Ausland und neue Wege, über Beziehung zu sprechen.', slugs: ['paartherapie-auswandern-binationale-paare', 'beziehungsprobleme-mit-chatgpt-besprechen'] },
    ],
    moreHeading: 'Wenn ihr Begleitung möchtet',
    moreText: 'Ich begleite Paare auf Deutsch und Englisch, online weltweit und persönlich in Paphos auf Zypern. Das kostenlose Erstgespräch dauert 30 Minuten.',
    more: [
      { label: 'Paartherapie online auf Deutsch', to: '/paartherapie-online' },
      { label: 'Paartherapie in Paphos, Zypern', to: '/paartherapie-zypern' },
      { label: 'Paartherapie nach der Gottman-Methode', to: '/paartherapie-gottman-methode' },
      { label: 'Paarberatung bei Lust und Sexualität', to: '/paartherapie-lust-sexualitaet' },
    ],
  },
  en: {
    eyebrow: 'Guide',
    title: 'Couples therapy guide.',
    titleItalic: 'Honest answers to the questions couples actually ask.',
    metaTitle: 'Couples Therapy Guide: Questions and Answers | Brandt',
    metaDesc: 'When is couples therapy worth it? Can you do it alone? Clear answers from Louisa Brandt, M.Sc. Psychology, online and in Paphos, Cyprus.',
    read: 'Read',
    minutes: 'min read',
    intro: [
      'Here I answer the questions couples ask me most often in the first call: whether couples therapy makes sense for you, what happens in the first session, what it costs and whether it works as well online. Alongside them are articles on the topics that come up in almost every relationship sooner or later, from the same argument on repeat to broken trust.',
      'The answers draw on relationship research, above all the Gottman Method, and on my work with couples. Every article answers its question right at the start, so you quickly know where you stand.',
    ],
    groups: [
      { title: 'Is couples therapy right for us?', text: 'For couples still weighing whether and when support is worth it.', slugs: ['wann-ist-paartherapie-sinnvoll', 'wann-ist-es-fuer-paartherapie-zu-spaet', 'paartherapie-oder-trennung', 'paartherapie-allein', 'beziehungscoaching-oder-paartherapie'] },
      { title: 'Conflict and trust', text: 'When arguments keep repeating or something between you has broken.', slugs: ['immer-derselbe-streit', 'vier-apokalyptische-reiter-beziehung', 'vertrauen-wieder-aufbauen'] },
      { title: 'Process, cost and online sessions', text: 'What to expect in practice before you book a first appointment.', slugs: ['erste-sitzung-paartherapie', 'paartherapie-kosten', 'paartherapie-online-wirkt-das'] },
      { title: 'Special situations', text: 'Living abroad and new ways of talking about your relationship.', slugs: ['paartherapie-auswandern-binationale-paare', 'beziehungsprobleme-mit-chatgpt-besprechen'] },
    ],
    moreHeading: 'If you would like support',
    moreText: 'I work with couples in English and German, online worldwide and in person in Paphos, Cyprus. The free intro call takes 30 minutes.',
    more: [
      { label: 'Online couples therapy', to: '/paartherapie-online' },
      { label: 'Couples therapy in Paphos, Cyprus', to: '/paartherapie-zypern' },
      { label: 'Gottman Method couples therapy', to: '/paartherapie-gottman-methode' },
      { label: 'Couples counselling for desire and sex', to: '/paartherapie-lust-sexualitaet' },
    ],
  },
}

export const ARTICLE_UI = {
  de: {
    back: 'Alle Ratgeber-Artikel',
    by: 'Louisa Brandt, M.Sc. Psychologie',
    minutes: 'Min. Lesezeit',
    updated: 'Aktualisiert',
    faqHeading: 'Häufige Fragen',
    toc: 'Inhalt',
    sources: 'Quellen',
    authorHeading: 'Über die Autorin',
    author: 'Louisa Brandt hat einen Master of Science in Psychologie mit Schwerpunkt klinische Psychologie und Psychotherapie. Sie verbindet die Gottman-Methode mit Ansätzen aus der Sexualtherapie und Bindungsforschung und begleitet Paare und Einzelne auf Deutsch und Englisch, online weltweit und persönlich in Paphos auf Zypern. Ihre Arbeit ist strukturiertes Beziehungscoaching und Paarberatung: keine Diagnosen, keine Behandlung psychischer Erkrankungen.',
    authorLink: 'Mehr über Louisa',
    disclaimer: 'Dieser Artikel ersetzt keine medizinische oder psychotherapeutische Behandlung. In einer akuten Krise wende dich bitte an eine Ärztin oder einen Arzt oder an den Notruf 112.',
  },
  en: {
    back: 'All guide articles',
    by: 'Louisa Brandt, M.Sc. Psychology',
    minutes: 'min read',
    updated: 'Updated',
    faqHeading: 'Common questions',
    toc: 'Contents',
    sources: 'Sources',
    authorHeading: 'About the author',
    author: 'Louisa Brandt holds a Master of Science in Psychology with a focus on clinical psychology and psychotherapy. She combines the Gottman Method with approaches from sex therapy and attachment research and works with couples and individuals in English and German, online worldwide and in person in Paphos, Cyprus. Her work is structured relationship coaching and counselling: no diagnoses, no treatment of mental illness.',
    authorLink: 'More about Louisa',
    disclaimer: 'This article does not replace medical or psychotherapeutic treatment. In an acute crisis, please contact a doctor or the emergency number 112.',
  },
}

export const ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ 1. When is couples therapy worth it? */
  {
    slug: 'wann-ist-paartherapie-sinnvoll',
    enSlug: 'when-is-couples-therapy-worth-it',
    published: '2026-12-12',
    updated: '2026-12-12',
    image: '/illustrations/how-02-patterns.webp',
    de: {
      title: 'Wann ist Paartherapie sinnvoll? 7 Zeichen, dass ihr Unterstützung braucht',
      metaTitle: 'Wann ist Paartherapie sinnvoll? 7 klare Zeichen | Brandt',
      metaDesc: 'Paartherapie ist sinnvoll, sobald ihr euch bei einem Thema im Kreis dreht. 7 Zeichen, wann sie hilft, wann sie nicht passt und wie ihr anfangt.',
      lead: 'Paartherapie ist sinnvoll, sobald ihr merkt, dass ihr euch bei einem Thema immer wieder im Kreis dreht und es allein nicht mehr auflöst. Ihr müsst dafür nicht in einer schweren Krise stecken: Je früher ihr kommt, desto leichter lassen sich eingefahrene Muster verändern.',
      readMin: 7,
      sections: [
        {
          h: 'Warum die meisten Paare zu spät kommen',
          p: [
            'Aus der Paarforschung um John Gottman stammt eine oft zitierte Beobachtung: Paare warten im Schnitt rund sechs Jahre, nachdem die Probleme begonnen haben, bevor sie sich Unterstützung holen. In dieser Zeit wird aus einem Konflikt ein Muster, und aus dem Muster eine Haltung zueinander.',
            'Viele denken, Paartherapie sei der letzte Versuch vor der Trennung. In Wahrheit wirkt sie am besten, solange noch Zuneigung da ist und beide sich eine Veränderung wünschen. Ihr geht ja auch nicht erst zur Zahnärztin, wenn der Zahn gezogen werden muss.',
          ],
        },
        {
          h: '7 Zeichen, dass Paartherapie sinnvoll ist',
          list: [
            {
              t: 'Ihr streitet immer wieder über dasselbe',
              d: 'Der Haushalt, das Geld, die Schwiegereltern, die Handyzeit: Der Anlass wechselt, der Ablauf bleibt gleich. Die Forschung zeigt, dass ein großer Teil aller Paarkonflikte Dauerthemen sind, die aus unterschiedlichen Persönlichkeiten und Bedürfnissen entstehen. Das Ziel ist deshalb nicht, sie endgültig zu lösen, sondern so darüber zu sprechen, dass ihr euch nicht jedes Mal verletzt.',
            },
            {
              t: 'Streit eskaliert oder endet im Schweigen',
              d: 'Wenn aus einer Bitte schnell ein Vorwurf wird, einer sich nur noch verteidigt, Spott oder Augenrollen auftauchen oder einer innerlich abschaltet, sind das genau die Muster, die Beziehungen langfristig am meisten schaden. Die gute Nachricht: Sie lassen sich erkennen und durch andere Gewohnheiten ersetzen.',
            },
            {
              t: 'Ihr lebt nebeneinander statt miteinander',
              d: 'Ihr funktioniert als Team, organisiert Alltag, Arbeit und Kinder, und trotzdem fühlt ihr euch wie Mitbewohner. Ihr wisst kaum noch, was den anderen gerade bewegt. Diese stille Distanz ist oft gefährlicher als lauter Streit, weil sie lange niemandem auffällt.',
            },
            {
              t: 'Nähe und Lust sind eingeschlafen',
              d: 'Unterschiedliches Begehren gehört zu den häufigsten Themen in langen Beziehungen. Schwierig wird es, wenn ihr nicht mehr darüber sprechen könnt, ohne dass einer sich gedrängt und der andere sich zurückgewiesen fühlt. Hier hilft ein geschützter Rahmen, in dem beide Seiten ohne Scham gehört werden.',
            },
            {
              t: 'Vertrauen ist verletzt',
              d: 'Eine Affäre, heimliche Chats, Lügen über Geld oder gebrochene Versprechen. Nach einem Vertrauensbruch drehen sich viele Paare monatelang im Kreis aus Vorwürfen und Rechtfertigungen. Ob ihr zusammenbleibt oder nicht: Ein geordneter Weg durch den Schmerz hilft beiden.',
            },
            {
              t: 'Eine große Veränderung steht an oder liegt hinter euch',
              d: 'Ein Baby, ein Umzug, Auswandern, Jobverlust, Krankheit oder die Kinder, die aus dem Haus gehen: Übergänge verschieben Rollen und Erwartungen. Viele Paare kommen gut durch den Alltag und geraten genau an diesen Wendepunkten ins Rutschen. Paare, die ins Ausland gezogen sind, kennen das besonders gut.',
            },
            {
              t: 'Einer von euch denkt an Trennung',
              d: 'Vielleicht ist es ausgesprochen, vielleicht nur ein Gedanke, der immer häufiger kommt. Paartherapie ist auch dann sinnvoll, wenn ihr noch nicht wisst, ob ihr bleiben wollt. Sie hilft, ehrlich zu entscheiden, statt aus Erschöpfung oder Wut. Und wenn ihr euch trennt, dann so, dass ihr euch später noch in die Augen sehen könnt.',
            },
          ],
          after: [
            'Erkennt ihr euch in zwei oder mehr Punkten wieder? Dann lohnt sich ein Gespräch, lange bevor ihr das Gefühl habt, es gehe nicht mehr.',
          ],
        },
        {
          h: 'Wann Paartherapie nicht der richtige erste Schritt ist',
          p: [
            'Es gibt Situationen, in denen eine andere Unterstützung zuerst kommt. Wenn es in eurer Beziehung körperliche Gewalt gibt oder jemand Angst vor dem anderen hat, geht Sicherheit vor. Gemeinsame Sitzungen können dann sogar gefährlich werden. Hilfe bekommst du in Deutschland beim Hilfetelefon unter 116 016, in Österreich bei der Frauenhelpline unter 0800 222 555, auf Zypern unter 1440 und überall im Notfall unter 112.',
            'Auch eine akute psychische Krise, eine Suchterkrankung oder schwere Depression gehören zuerst in ärztliche oder psychotherapeutische Behandlung. Paarberatung kann danach oder begleitend sinnvoll sein. Ich sage dir im Kennenlernen offen, wenn ich glaube, dass etwas anderes besser passt.',
          ],
        },
        {
          h: 'Was Paartherapie bewirken kann',
          p: [
            'In der Paartherapie geht es nicht darum, wer recht hat. Gemeinsam schauen wir auf das Muster, in dem ihr beide feststeckt: Was passiert, wenn ihr streitet? Was fühlt jeder von euch in dem Moment, und was braucht er eigentlich? Wenn ihr den Ablauf versteht, verliert er viel von seiner Macht.',
            'Danach wird es praktisch. Ihr lernt, Gespräche sanfter zu beginnen, nach einem Streit wieder zueinander zu finden und im Alltag kleine Momente der Zuwendung zu bemerken. Ich arbeite dafür mit der Gottman-Methode, die auf über 40 Jahren Paarforschung beruht, und verbinde sie mit Ansätzen aus der Sexualtherapie und Bindungsforschung. Zwischen den Sitzungen gibt es konkrete Übungen, damit sich die Veränderung nicht nur im Beratungsraum zeigt.',
          ],
        },
        {
          h: 'Was, wenn mein Partner nicht mitkommen will?',
          p: [
            'Das ist häufiger, als man denkt, und kein Grund zu warten. Auch wenn nur einer von euch kommt, kann sich viel verändern. Wie das funktioniert, erkläre ich im Artikel „Kann man Paartherapie allein machen?“.',
          ],
          link: { label: 'Kann man Paartherapie allein machen?', to: '/ratgeber/paartherapie-allein' },
        },
        {
          h: 'So fangt ihr an',
          p: [
            'Der erste Schritt ist ein kostenloses Kennenlernen: 30 Minuten per Video, unverbindlich. Ihr erzählt, was euch beschäftigt, und ich erkläre, wie ich arbeite. Danach entscheidet ihr in Ruhe. Die Sitzungen finden online auf Deutsch statt, egal wo ihr lebt, oder persönlich in Paphos auf Zypern.',
          ],
        },
      ],
      faq: [
        { q: 'Ist Paartherapie nur etwas für Paare in der Krise?', a: 'Nein. Paartherapie wirkt am besten, solange noch Zuneigung da ist. Viele Paare kommen auch vor großen Schritten wie Hochzeit, Kind oder Umzug, um gut vorbereitet zu sein.' },
        { q: 'Wie viele Sitzungen braucht man?', a: 'Das ist sehr individuell. Viele Paare merken nach wenigen Sitzungen eine erste Veränderung. Tiefere Themen wie ein Vertrauensbruch brauchen meist mehr Zeit. Wir besprechen das gemeinsam und passen den Rahmen an.' },
        { q: 'Was kostet Paartherapie bei dir?', a: 'Das Kennenlernen ist kostenlos (30 Minuten, online). Eine Paarsitzung kostet 180 Euro, eine Einzelsitzung 140 Euro, jeweils 50 Minuten. Die gesetzliche Krankenkasse übernimmt Paartherapie in der Regel nicht. Dafür gibt es bei mir keine Wartezeit und keine Diagnose.' },
        { q: 'Ist es zu spät, wenn wir schon über Trennung sprechen?', a: 'Nicht unbedingt. Auch dann kann Paartherapie helfen, ehrlich zu klären, ob ihr bleiben wollt. Und wenn ihr euch trennt, dann bewusster und fairer, was besonders wichtig ist, wenn ihr Kinder habt.' },
      ],
      cta: {
        heading: 'Paartherapie online auf Deutsch',
        text: 'Per Video, weltweit, ohne Wartezeit. Oder persönlich in Paphos auf Zypern.',
        to: '/paartherapie-online',
        label: 'Mehr über Paartherapie online',
      },
      sources: [
        { label: 'The Gottman Institute: Timing Is Everything When It Comes to Marriage Counseling', url: 'https://www.gottman.com/blog/timing-is-everything-when-it-comes-to-marriage-counseling/' },
        { label: 'The Gottman Institute: Managing Conflict, Solvable vs. Perpetual Problems', url: 'https://www.gottman.com/blog/managing-conflict-solvable-vs-perpetual/' },
        { label: 'The Gottman Institute: The Empirical Basis for Gottman Method Couples Therapy', url: 'https://www.gottman.com/blog/the-empirical-basis-for-gottman-method-couples-therapy/' },
      ],
    },
    en: {
      title: 'When is couples therapy worth it? 7 signs you could use support',
      metaTitle: 'When Is Couples Therapy Worth It? 7 Clear Signs | Brandt',
      metaDesc: 'Couples therapy is worth it once you keep going round in circles on the same issue. 7 signs it helps, when it is not the right step and how to start.',
      lead: 'Couples therapy is worth it as soon as you notice that you keep going round in circles on the same issue and cannot resolve it on your own. You do not need to be in a deep crisis: the earlier you come, the easier it is to change entrenched patterns.',
      readMin: 7,
      sections: [
        {
          h: 'Why most couples come too late',
          p: [
            'A frequently cited observation from John Gottman\'s couples research is that couples wait around six years on average after problems begin before they look for help. In that time a conflict turns into a pattern, and the pattern turns into an attitude towards each other.',
            'Many people see couples therapy as the last attempt before a break-up. In reality it works best while there is still affection and both partners want things to change. You would not wait to see a dentist until the tooth has to come out.',
          ],
        },
        {
          h: '7 signs couples therapy makes sense',
          list: [
            {
              t: 'You keep having the same fight',
              d: 'Chores, money, in-laws, screen time: the trigger changes, the sequence stays the same. Research shows that a large share of couple conflicts are perpetual issues rooted in different personalities and needs. So the goal is not to solve them once and for all, but to talk about them without hurting each other every time.',
            },
            {
              t: 'Arguments escalate or end in silence',
              d: 'When a request quickly turns into blame, one partner only defends, mockery or eye-rolling creep in, or one of you shuts down inside, these are exactly the patterns that harm relationships most over time. The good news: they can be recognised and replaced with different habits.',
            },
            {
              t: 'You live side by side instead of together',
              d: 'You work well as a team, organise everyday life, work and children, and still feel like flatmates. You hardly know what is on the other person\'s mind. This quiet distance is often more dangerous than loud conflict because nobody notices it for a long time.',
            },
            {
              t: 'Closeness and desire have gone quiet',
              d: 'Different levels of desire are among the most common themes in long relationships. It becomes difficult when you can no longer talk about it without one feeling pressured and the other feeling rejected. A protected space where both sides are heard without shame helps.',
            },
            {
              t: 'Trust has been broken',
              d: 'An affair, secret chats, lies about money or broken promises. After a breach of trust many couples spend months in a loop of accusations and justifications. Whether you stay together or not, a structured way through the pain helps you both.',
            },
            {
              t: 'A big change is ahead or behind you',
              d: 'A baby, a move, emigrating, losing a job, illness or children leaving home: transitions shift roles and expectations. Many couples cope well with everyday life and start to slip at exactly these turning points. Couples who have moved abroad, to Cyprus for example, know this particularly well.',
            },
            {
              t: 'One of you is thinking about separating',
              d: 'Maybe it has been said out loud, maybe it is a thought that keeps coming back. Couples therapy also makes sense when you do not yet know whether you want to stay. It helps you decide honestly rather than out of exhaustion or anger. And if you do separate, you can do it in a way that lets you still look each other in the eye.',
            },
          ],
          after: [
            'Do you recognise yourselves in two or more of these? Then it is worth talking, long before you feel it is too late.',
          ],
        },
        {
          h: 'When couples therapy is not the right first step',
          p: [
            'In some situations another kind of support comes first. If there is physical violence in your relationship or one of you is afraid of the other, safety comes first. Joint sessions can even be dangerous then. In Cyprus you can call the domestic violence helpline on 1440, and anywhere in an emergency 112.',
            'An acute mental health crisis, addiction or severe depression also belong first with a doctor or psychotherapist. Couples work can be helpful afterwards or alongside. I will tell you openly in the intro call if I think something else would be a better fit.',
          ],
        },
        {
          h: 'What couples therapy can do',
          p: [
            'Couples therapy is not about who is right. Together we look at the pattern you are both caught in: what happens when you argue? What does each of you feel in that moment, and what do you actually need? Once you understand the sequence, it loses much of its power.',
            'Then it gets practical. You learn to start difficult conversations more gently, to find your way back to each other after a fight and to notice small moments of connection in everyday life. I work with the Gottman Method, based on more than 40 years of couples research, and combine it with approaches from sex therapy and attachment research. Between sessions you get concrete exercises so the change shows up at home, not just in the session.',
          ],
        },
        {
          h: 'What if my partner does not want to come?',
          p: [
            'That is more common than you might think, and no reason to wait. Even if only one of you comes, a lot can change. I explain how in the article "Can you do couples therapy alone?".',
          ],
          link: { label: 'Can you do couples therapy alone?', to: '/ratgeber/paartherapie-allein' },
        },
        {
          h: 'How to start',
          p: [
            'The first step is a free intro call: 30 minutes by video, no obligation. You tell me what is on your mind and I explain how I work. Then you decide in your own time. Sessions take place online in English or German, wherever you live, or in person in Paphos, Cyprus.',
          ],
        },
      ],
      faq: [
        { q: 'Is couples therapy only for couples in crisis?', a: 'No. Couples therapy works best while there is still affection. Many couples also come before big steps such as marriage, a baby or a move, to be well prepared.' },
        { q: 'How many sessions does it take?', a: 'That varies a lot. Many couples notice a first change after a few sessions. Deeper issues such as a breach of trust usually take longer. We discuss it together and adjust the frame.' },
        { q: 'How much does couples therapy with you cost?', a: 'The intro call is free (30 minutes, online). A couple session is €180 and an individual session €140, each 50 minutes. Sessions are self-paid: no insurance, no diagnosis, no waiting list.' },
        { q: 'Is it too late if we are already talking about separating?', a: 'Not necessarily. Couples therapy can still help you work out honestly whether you want to stay. And if you separate, you do it more consciously and fairly, which matters especially when you have children.' },
      ],
      cta: {
        heading: 'Couples therapy in Paphos and online',
        text: 'In person in Paphos, Cyprus, or by video wherever you live. In English and German.',
        to: '/paartherapie-zypern',
        label: 'More about couples therapy in Paphos',
      },
      sources: [
        { label: 'The Gottman Institute: Timing Is Everything When It Comes to Marriage Counseling', url: 'https://www.gottman.com/blog/timing-is-everything-when-it-comes-to-marriage-counseling/' },
        { label: 'The Gottman Institute: Managing Conflict, Solvable vs. Perpetual Problems', url: 'https://www.gottman.com/blog/managing-conflict-solvable-vs-perpetual/' },
        { label: 'The Gottman Institute: The Empirical Basis for Gottman Method Couples Therapy', url: 'https://www.gottman.com/blog/the-empirical-basis-for-gottman-method-couples-therapy/' },
      ],
    },
  },

  /* ------------------------------------------------------------------ 2. Can you do couples therapy alone? */
  {
    slug: 'paartherapie-allein',
    enSlug: 'couples-therapy-alone',
    published: '2026-12-12',
    updated: '2026-12-12',
    image: '/illustrations/forwhom-distance.webp',
    de: {
      title: 'Kann man Paartherapie allein machen?',
      metaTitle: 'Paartherapie allein machen? Ja, so geht es | Brandt',
      metaDesc: 'Ja, auch wenn nur einer kommt, kann sich die Beziehung verändern. Wie Einzelsitzungen wirken, wann sie sinnvoll sind und wie du deinen Partner einlädst.',
      lead: 'Ja. Auch wenn nur einer von euch kommt, kann sich eure Beziehung deutlich verändern, denn eine Beziehung ist ein Zusammenspiel: Wenn eine Person ihre Schritte ändert, kann der andere den alten Tanz nicht mehr genauso weitertanzen. Einzelsitzungen ersetzen die gemeinsame Arbeit nicht ganz, sind aber oft der beste Anfang.',
      readMin: 6,
      sections: [
        {
          h: 'Warum Arbeit allein die Beziehung verändert',
          p: [
            'Paarkonflikte laufen selten zufällig ab. Meist gibt es eine feste Abfolge: Einer spricht ein Thema an, der andere fühlt sich angegriffen und zieht sich zurück, der erste wird lauter, der zweite noch stiller. Beide reagieren auf den anderen, und beide halten so das Muster am Laufen.',
            'Genau hier liegt die Chance. Wenn du verstehst, was in dir passiert, und anders reagierst, zum Beispiel ein Bedürfnis aussprichst statt einen Vorwurf, oder eine Pause ankündigst statt wortlos zu gehen, kann das alte Muster nicht mehr gleich ablaufen. Viele Partner reagieren darauf, ohne dass ein einziges Gespräch über Therapie nötig war.',
          ],
        },
        {
          h: 'Wann Einzelsitzungen besonders sinnvoll sind',
          list: [
            { t: 'Dein Partner will (noch) nicht', d: 'Vielleicht hält er oder sie nichts von Therapie, schämt sich oder glaubt, das Problem liege allein bei dir. Du musst trotzdem nicht warten.' },
            { t: 'Du willst erst für dich Klarheit', d: 'Bleiben oder gehen, ansprechen oder schweigen: Manche Fragen möchte man zuerst in Ruhe für sich sortieren, bevor man sie gemeinsam auf den Tisch legt.' },
            { t: 'Du erkennst ein Muster aus früheren Beziehungen', d: 'Wenn sich ähnliche Situationen in verschiedenen Beziehungen wiederholen, lohnt der Blick auf deine Bindungserfahrungen und darauf, was dich in Nähe und Konflikt antreibt.' },
            { t: 'Nach einem Vertrauensbruch', d: 'Ob du betrogen wurdest oder selbst eine Affäre hattest: Oft braucht es zuerst einen eigenen Raum, um Gefühle zu ordnen, bevor gemeinsame Gespräche möglich sind.' },
            { t: 'Ihr lebt gerade getrennt', d: 'Fernbeziehung, Zeitverschiebung, einer arbeitet im Ausland: Wenn gemeinsame Termine schwer zu finden sind, kann einer schon beginnen.' },
          ],
        },
        {
          h: 'Was in den Einzelsitzungen passiert',
          p: [
            'Zuerst schauen wir genau auf eure typischen Situationen: Was löst dich aus, was fühlst du, was tust du dann, und wie reagiert dein Partner darauf? Daraus wird ein Bild des Musters, das ihr beide teilt.',
            'Ein wichtiger Teil ist der Umgang mit starken Gefühlen. Wenn im Streit der Puls hochgeht, schaltet der Körper auf Alarm, und ein gutes Gespräch ist kaum noch möglich. Du lernst, das früh zu bemerken, eine echte Pause zu machen und danach wieder ins Gespräch zu kommen.',
            'Außerdem bereiten wir schwierige Gespräche vor: wie du ein Thema ansprichst, ohne dass es wie ein Angriff klingt, wie du sagst, was du brauchst, und wo deine Grenzen sind. Du gehst aus jeder Sitzung mit etwas, das du im Alltag ausprobieren kannst.',
          ],
        },
        {
          h: 'Was allein nicht geht',
          p: [
            'Ehrlich gesagt: Du kannst deinen Partner nicht verändern, auch nicht mit der besten Strategie. Es geht in den Einzelsitzungen nicht darum, den anderen geschickter zu steuern, sondern um deinen Anteil und deine Möglichkeiten.',
            'Manche Themen brauchen früher oder später beide. Nach einer Affäre etwa gehört der Weg zu neuem Vertrauen zu zweit gegangen. Auch bei unterschiedlichem Begehren ist gemeinsame Arbeit meist wirksamer. Einzelsitzungen sind dann ein guter Anfang, aber nicht das Ende.',
          ],
        },
        {
          h: 'Wie du deinen Partner einlädst',
          p: [
            'Ein Ultimatum („Entweder Therapie oder ich gehe“) erzeugt meist Widerstand. Besser wirkt eine Einladung in der Ich-Form, die zeigt, dass es dir um euch geht und nicht um Schuld. Zum Beispiel: „Mir ist unsere Beziehung wichtig, und ich merke, dass wir bei manchen Themen nicht weiterkommen. Ich habe angefangen, mir Unterstützung zu holen. Ich würde mich freuen, wenn du einmal mitkommst, ganz unverbindlich.“',
            'Hilfreich ist auch, die Hürde klein zu machen: ein gemeinsames, kostenloses Kennenlernen von 30 Minuten per Video ist für viele leichter als „eine Therapie anfangen“. Und manchmal kommt der Partner erst später dazu, wenn er sieht, dass sich etwas verändert.',
          ],
        },
        {
          h: 'So fängst du an',
          p: [
            'Eine Einzelsitzung dauert 50 Minuten und kostet 140 Euro, online auf Deutsch, egal wo du lebst, oder persönlich in Paphos auf Zypern. Vorher gibt es ein kostenloses Kennenlernen von 30 Minuten, in dem wir klären, ob die Zusammenarbeit für dich passt.',
          ],
          link: { label: 'Wann ist Paartherapie sinnvoll? 7 Zeichen', to: '/ratgeber/wann-ist-paartherapie-sinnvoll' },
        },
      ],
      faq: [
        { q: 'Erfährt mein Partner, was ich in den Einzelsitzungen erzähle?', a: 'Nein. Was du erzählst, bleibt vertraulich. Wenn dein Partner später dazukommt, besprechen wir vorher offen, wie wir mit dem umgehen, was du allein erarbeitet hast.' },
        { q: 'Kann mein Partner später dazukommen?', a: 'Ja, das passiert oft. Wir können dann zu Paarsitzungen wechseln oder Einzel- und Paarsitzungen kombinieren. Wichtig ist, dass sich beide gleich gesehen fühlen.' },
        { q: 'Ist das dann Paartherapie oder Einzeltherapie?', a: 'Es ist Beziehungscoaching für Einzelne, mit dem Fokus auf deine Beziehung. Ich stelle keine Diagnosen und behandle keine psychischen Erkrankungen. Wenn eine Psychotherapie sinnvoll wäre, sage ich dir das offen.' },
        { q: 'Was kostet eine Einzelsitzung?', a: 'Eine Einzelsitzung von 50 Minuten kostet 140 Euro. Das Kennenlernen (30 Minuten, online) ist kostenlos und unverbindlich.' },
      ],
      cta: {
        heading: 'Einzelsitzungen und Paartherapie online',
        text: 'Auf Deutsch, per Video, weltweit. Oder persönlich in Paphos auf Zypern.',
        to: '/paartherapie-online',
        label: 'Mehr über Paartherapie online',
      },
    },
    en: {
      title: 'Can you do couples therapy alone?',
      metaTitle: 'Can You Do Couples Therapy Alone? Yes, Here Is How | Brandt',
      metaDesc: 'Yes, a relationship can change even if only one partner comes. How individual sessions work, when they help, their limits and how to invite your partner.',
      lead: 'Yes. Even if only one of you comes, your relationship can change noticeably, because a relationship is an interplay: when one person changes their steps, the other cannot keep dancing the old dance in quite the same way. Individual sessions do not fully replace working together, but they are often the best place to start.',
      readMin: 6,
      sections: [
        {
          h: 'Why working alone changes the relationship',
          p: [
            'Couple conflicts rarely happen at random. There is usually a fixed sequence: one partner raises an issue, the other feels attacked and withdraws, the first gets louder, the second goes quieter still. Both react to each other, and both keep the pattern going.',
            'That is exactly where the opportunity lies. When you understand what happens inside you and respond differently, for example by stating a need instead of a complaint, or announcing a break instead of walking out in silence, the old pattern cannot play out in the same way. Many partners respond to this without a single conversation about therapy.',
          ],
        },
        {
          h: 'When individual sessions make particular sense',
          list: [
            { t: 'Your partner does not want to come (yet)', d: 'Maybe they are sceptical of therapy, feel ashamed or believe the problem is yours alone. You do not have to wait.' },
            { t: 'You want clarity for yourself first', d: 'Stay or go, raise it or keep quiet: some questions are easier to sort out on your own before you put them on the table together.' },
            { t: 'You recognise a pattern from past relationships', d: 'When similar situations repeat across different relationships, it is worth looking at your attachment experiences and what drives you in closeness and conflict.' },
            { t: 'After a breach of trust', d: 'Whether you were betrayed or had an affair yourself, you often need your own space to sort out your feelings before joint conversations are possible.' },
            { t: 'You are living apart for now', d: 'Long distance, time zones, one of you working abroad: when joint appointments are hard to find, one of you can already start.' },
          ],
        },
        {
          h: 'What happens in individual sessions',
          p: [
            'First we look closely at your typical situations: what sets you off, what you feel, what you do next and how your partner responds. From that a picture emerges of the pattern you both share.',
            'An important part is dealing with strong emotions. When your pulse rises during a fight, the body switches to alarm mode and a good conversation becomes almost impossible. You learn to notice this early, take a real break and then come back to the conversation.',
            'We also prepare difficult conversations: how to raise an issue without it sounding like an attack, how to say what you need, and where your boundaries are. You leave every session with something you can try in everyday life.',
          ],
        },
        {
          h: 'What you cannot do alone',
          p: [
            'To be honest: you cannot change your partner, not even with the best strategy. Individual sessions are not about steering the other person more cleverly, but about your part and your options.',
            'Some issues need both of you sooner or later. After an affair, for instance, the way back to trust is one you walk together. With differences in desire, joint work is usually more effective too. Individual sessions are then a good beginning, not the end.',
          ],
        },
        {
          h: 'How to invite your partner',
          p: [
            'An ultimatum ("Either therapy or I leave") usually creates resistance. An invitation in the first person works better, one that shows you care about the two of you rather than about blame. For example: "Our relationship matters to me, and I notice we get stuck on some things. I have started getting support. I would love it if you came along once, with no strings attached."',
            'It also helps to keep the hurdle low: a free 30-minute intro call by video together is easier for many people than "starting therapy". And sometimes a partner only joins later, once they see that something is changing.',
          ],
        },
        {
          h: 'How to start',
          p: [
            'An individual session lasts 50 minutes and costs €140, online in English or German wherever you live, or in person in Paphos, Cyprus. Before that there is a free 30-minute intro call to see whether working together is a good fit for you.',
          ],
          link: { label: 'When is couples therapy worth it? 7 signs', to: '/ratgeber/wann-ist-paartherapie-sinnvoll' },
        },
      ],
      faq: [
        { q: 'Will my partner find out what I say in individual sessions?', a: 'No. What you share stays confidential. If your partner joins later, we discuss openly beforehand how to handle what you have worked on alone.' },
        { q: 'Can my partner join later?', a: 'Yes, that happens often. We can then move to couple sessions or combine individual and couple sessions. What matters is that both of you feel equally seen.' },
        { q: 'Is this couples therapy or individual therapy?', a: 'It is relationship coaching for individuals, focused on your relationship. I do not diagnose or treat mental illness. If psychotherapy would be the better fit, I will tell you openly.' },
        { q: 'How much does an individual session cost?', a: 'An individual session of 50 minutes is €140. The intro call (30 minutes, online) is free and without obligation.' },
      ],
      cta: {
        heading: 'Individual sessions and couples therapy',
        text: 'In person in Paphos, Cyprus, or by video wherever you live. In English and German.',
        to: '/paartherapie-zypern',
        label: 'More about couples therapy in Paphos',
      },
    },
  },
  /* ------------------------------------------------------------------ 3. What does couples therapy cost? */
  {
    slug: 'paartherapie-kosten',
    enSlug: 'couples-therapy-cost',
    published: '2026-12-13',
    updated: '2026-12-16',
    image: '/illustrations/how-01-consultation.webp',
    de: {
      title: 'Was kostet Paartherapie? Preise in Deutschland, Österreich und der Schweiz, Krankenkasse und kostenlose Angebote',
      metaTitle: 'Was kostet Paartherapie? Preise & Krankenkasse | Brandt',
      metaDesc: 'Paartherapie kostet privat meist 100 bis 200 € pro Sitzung. Was Kassen in DE, AT und CH zahlen, wo es kostenlose Paarberatung gibt und meine Preise.',
      lead: 'Eine Sitzung Paartherapie oder Paarberatung kostet bei freien Praxen in Deutschland und Österreich meist etwa 100 bis 200 Euro, je nach Dauer (50 bis 90 Minuten) und Stadt, in der Schweiz etwa 150 bis 250 Franken. Die Krankenkassen zahlen reine Paarberatung in keinem der drei Länder; kostenlos oder günstig ist sie bei kirchlichen und öffentlichen Beratungsstellen, in Österreich bei rund 400 staatlich geförderten Familienberatungsstellen.',
      readMin: 9,
      toc: true,
      sections: [
        {
          h: 'Preise auf einen Blick',
          p: [
            'Die wichtigsten Zahlen für Deutschland, Österreich und die Schweiz in einer Übersicht. Die Details zu Krankenkasse, Steuer und kostenlosen Angeboten findet ihr weiter unten.',
          ],
          table: {
            head: ['Land', 'Private Paartherapie oder Paarberatung', 'Kostenlos oder günstig', 'Krankenkasse'],
            rows: [
              ['Deutschland', 'etwa 100 bis 200 € pro Sitzung, in Großstädten bis 250 €', 'Ehe-, Familien- und Lebensberatung von Kirchen, Verbänden und Kommunen, oft kostenfrei oder gegen Spende; Online-Paarberatung der Caritas kostenfrei', 'zahlt keine Paarberatung'],
              ['Österreich', 'etwa 80 bis 200 € pro Einheit', 'rund 400 geförderte Familien- und Partnerberatungsstellen, kostenlos und anonym, teils online', 'kein Zuschuss für Paarberatung, nur bei krankheitswertiger Störung'],
              ['Schweiz', 'etwa CHF 150 bis 250 pro Stunde', 'subventionierte Paarberatung mit Tarif nach Einkommen, in Zürich CHF 60 bis 240 pro Stunde', 'Grundversicherung zahlt keine Paarberatung bei Beziehungskonflikten'],
            ],
            note: 'Die Preisspannen für private Angebote beruhen auf veröffentlichten Preisen von Praxen und Online-Anbieter*innen (siehe Quellen). Eine offizielle Erhebung oder Honorarempfehlung gibt es in keinem der drei Länder. Stand: Dezember 2026.',
          },
          after: [
            'Zur Orientierung in Deutschland: Eine 50-minütige Einzel-Psychotherapie kostet nach der amtlichen Gebührenordnung beim üblichen 2,3-fachen Satz rund 100 Euro. Paarberatung und Beziehungscoaching sind daran nicht gebunden und werden frei vereinbart. Wer Preise vergleicht, sollte deshalb immer auf die Dauer schauen: Viele Praxen rechnen 60 oder 90 Minuten ab, andere 50.',
          ],
        },
        {
          h: 'Was den Preis bestimmt',
          p: [
            'Die Preise hängen vor allem von drei Dingen ab: wie lang eine Sitzung dauert (meist 50 bis 90 Minuten), wo die Praxis liegt (in Großstädten ist es teurer) und welche Ausbildung dahintersteht. Online-Sitzungen kosten bei vielen Anbieter*innen ähnlich viel wie Termine vor Ort, ihr spart aber Anfahrt und Babysitter.',
            'Mindestens genauso wichtig wie der Preis ist die Passung. Die Forschung zu Therapie und Beratung zeigt immer wieder, wie viel von der Arbeitsbeziehung abhängt. Nutzt deshalb ein kostenloses Erstgespräch, um herauszufinden, ob ihr euch bei der Person gut aufgehoben fühlt. Fragt auch nach Ausfallregeln, denn die meisten Praxen berechnen kurzfristig abgesagte Termine.',
          ],
        },
        {
          h: 'Deutschland: Krankenkasse, Steuer und kostenlose Beratung',
          p: [
            'Die gesetzliche Krankenkasse zahlt Paarberatung und Paartherapie nicht. Die Psychotherapie-Richtlinie schließt Ehe-, Paar- und Familienberatung ausdrücklich aus. Bezahlt wird Psychotherapie nur, wenn eine psychische Erkrankung behandelt wird; in der Systemischen Therapie kann der Partner oder die Partnerin dann als Bezugsperson mit einbezogen werden.',
            'Private Krankenversicherungen erstatten Psychotherapie in der Regel ebenfalls nur bei einer behandlungsbedürftigen Erkrankung, und je nach Tarif unterschiedlich. Reine Paarberatung ist üblicherweise keine erstattungsfähige Leistung. Fragt im Zweifel vorher schriftlich bei eurer Versicherung nach.',
            'Steuerlich lässt sich selbst bezahlte Psychotherapie nur als außergewöhnliche Belastung absetzen, und auch nur dann, wenn vor Beginn ein amtsärztliches Gutachten oder eine Bescheinigung des Medizinischen Dienstes vorliegt. Für Paarberatung ohne Krankheitsbezug gilt das normalerweise nicht. Im Zweifel fragt eure Steuerberatung.',
            'Kostenlos oder günstig beraten die Ehe-, Familien- und Lebensberatungsstellen von Kirchen, Wohlfahrtsverbänden und Kommunen, zum Beispiel von Caritas, Diakonie oder pro familia. Viele Stellen beraten kostenfrei oder gegen eine Spende, manche nehmen einen Beitrag. Die Online-Paarberatung der Caritas ist kostenfrei und auf Wunsch anonym. Die Beratung dort ist fachlich solide; der Nachteil sind häufig Wartezeiten und weniger Wahl bei Termin und Person.',
          ],
        },
        {
          h: 'Österreich: kostenlose Familienberatung und Kassenzuschuss',
          p: [
            'In Österreich gibt es rund 400 vom Bund geförderte Familien- und Partnerberatungsstellen. Die Beratung dort ist kostenlos und anonym, auch für Paare. Einkommensabhängige Pflichtbeiträge sind bei geförderten Stellen nicht erlaubt, freiwillige Spenden schon. Seit August 2025 beraten viele Stellen auch online per Chat oder Video, über familienberatung.gv.at.',
            'Die Krankenkasse gibt einen Zuschuss zur Psychotherapie nur bei einer krankheitswertigen psychischen Störung. Bei der Österreichischen Gesundheitskasse sind das laut Satzung 2025 33,70 Euro pro 60-minütiger Einzelsitzung bei Wahltherapeut*innen. Für Paarberatung ohne Krankheitswert gibt es keinen Zuschuss, und eine eigene Position für Paarsitzungen kennt die Satzung nicht.',
          ],
        },
        {
          h: 'Schweiz: Grundversicherung und Paarberatung nach Einkommen',
          p: [
            'Seit dem 1. Juli 2022 bezahlt die Grundversicherung psychologische Psychotherapie, wenn eine Ärztin oder ein Arzt sie anordnet. Paarberatung bei Beziehungskonflikten ohne Krankheit gehört laut Bundesamt für Gesundheit nicht dazu. Soll eine Paartherapie über die Grundversicherung laufen, braucht jede Person eine eigene Erkrankung und eine eigene ärztliche Anordnung.',
            'Manche Zusatzversicherungen beteiligen sich an Psychotherapie bei Therapeut*innen ohne Anerkennung durch die Grundversicherung. Ob Paartherapie dazugehört, ist je nach Versicherung und Produkt verschieden.',
            'Einige Kantone unterstützen Paarberatungsstellen, die nach Einkommen abrechnen. Im Kanton Zürich zum Beispiel kostet eine Stunde je nach steuerbarem Einkommen zwischen 60 und 240 Franken.',
          ],
        },
        {
          h: 'Und wenn ihr im Ausland lebt?',
          p: [
            'Wer außerhalb von Deutschland, Österreich und der Schweiz lebt, hat meist keinen Zugang zu den kostenlosen Beratungsstellen, und deutschsprachige Angebote vor Ort sind selten. Auf Zypern zum Beispiel übernimmt das staatliche Gesundheitssystem GESY Behandlungen bei klinischen Psycholog*innen und Psychiater*innen; eine Leistung für Paarberatung ist mir nicht bekannt, sie wird in der Regel privat bezahlt.',
            'Dann bleiben Angebote auf Deutsch per Video, für die ihr selbst zahlt. Der Vorteil: Ihr könnt auch dann gemeinsam teilnehmen, wenn ihr gerade an verschiedenen Orten seid.',
          ],
          link: { label: 'Auswandern als Paar: Paartherapie für Expats und binationale Paare', to: '/ratgeber/paartherapie-auswandern-binationale-paare' },
        },
        {
          h: 'Wie viele Sitzungen braucht ein Paar?',
          p: [
            'Das hängt davon ab, womit ihr kommt. Manchmal reichen wenige Sitzungen, um ein festgefahrenes Thema zu sortieren. Bei tieferen Mustern oder nach einem Vertrauensbruch braucht es mehr Zeit. Wie oft ihr kommt, entscheidet ihr, je nachdem, was euch guttut und was in euren Alltag passt.',
            'Niemand muss sich vorab auf ein großes Paket festlegen. Nach den ersten Terminen wisst ihr, ob die Arbeit euch weiterbringt, und könnt dann entscheiden, wie es weitergeht.',
          ],
        },
        {
          h: 'Was Paartherapie bei mir kostet',
          p: [
            'Bei mir startet ihr ohne Wartezeit und ohne Überweisung: Ihr bucht das kostenlose Kennenlernen online und sucht euch selbst einen Termin aus. Es wird nichts über die Krankenkasse abgerechnet, es entsteht also auch keine Diagnose in einer Kassenakte.',
          ],
          list: [
            { t: 'Kennenlernen: kostenlos', d: '30 Minuten online, unverbindlich. Wir klären, worum es euch geht und ob die Zusammenarbeit passt.' },
            { t: 'Themenkurs: 220 € als Paar / 150 € einzeln', d: '90 Minuten live online zu einem Thema wie Streit, Nähe oder Begehren. Der günstigste Einstieg, ohne sich festzulegen.' },
            { t: '5er-Karte: 820 € als Paar / 640 € einzeln', d: 'Fünf Sitzungen, also 164 € pro Paarsitzung. Flexibel in eurem Rhythmus einlösbar und 12 Monate gültig. Nicht genutzte Sitzungen werden erstattet.' },
            { t: 'Einzelne Paarsitzung: 180 €', d: '50 Minuten, online per Video auf Deutsch oder Englisch oder persönlich in Paphos auf Zypern.' },
            { t: 'Einzelsitzung: 140 €', d: '50 Minuten, zum Beispiel wenn dein Partner oder deine Partnerin noch nicht mitkommen möchte.' },
          ],
          after: [
            'Wer nach einem Themenkurs weitermachen möchte, bekommt die erste Sitzung innerhalb von 60 Tagen geschenkt. Die Preise sind Endpreise, es wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung nach § 19 UStG). Meine Arbeit ist strukturiertes Beziehungscoaching und Paarberatung: keine Diagnosen, keine Behandlung psychischer Erkrankungen.',
          ],
          link: { label: 'Beziehungscoaching oder Paartherapie: Was ist der Unterschied?', to: '/ratgeber/beziehungscoaching-oder-paartherapie' },
        },
      ],
      faq: [
        { q: 'Was kostet eine Stunde Paartherapie?', a: 'Bei freien Praxen in Deutschland und Österreich meist etwa 100 bis 200 Euro pro Sitzung, je nach Dauer und Stadt, in der Schweiz etwa 150 bis 250 Franken. Bei mir kostet eine Paarsitzung 180 Euro, mit der 5er-Karte 164 Euro; das Kennenlernen ist kostenlos.' },
        { q: 'Übernimmt die Krankenkasse die Kosten?', a: 'Für reine Paarberatung nicht, weder in Deutschland noch in Österreich oder der Schweiz. Bezahlt oder bezuschusst wird Psychotherapie nur, wenn eine psychische Erkrankung behandelt wird.' },
        { q: 'Gibt es kostenlose Paarberatung?', a: 'Ja. In Deutschland bei kirchlichen und kommunalen Beratungsstellen und online bei der Caritas, in Österreich bei rund 400 geförderten Familienberatungsstellen, in der Schweiz bei Stellen mit Tarifen nach Einkommen. Oft gibt es Wartezeiten.' },
        { q: 'Kann man Paartherapie von der Steuer absetzen?', a: 'In der Regel nicht. Absetzbar ist Psychotherapie nur bei einer Erkrankung und mit einem amtsärztlichen Gutachten, das vor Beginn vorliegt.' },
        { q: 'Ist Paartherapie online günstiger?', a: 'Nicht unbedingt pro Sitzung, aber insgesamt oft schon: Ihr spart Anfahrt, Zeit und Kinderbetreuung und könnt auch dann zusammen teilnehmen, wenn ihr an verschiedenen Orten seid.' },
      ],
      cta: {
        heading: 'Paartherapie online auf Deutsch',
        text: 'Per Video, wo immer ihr lebt. Das Kennenlernen ist kostenlos.',
        to: '/paartherapie-online',
        label: 'Mehr über Paartherapie online',
      },
      sources: [
        { label: 'deinepaartherapieonline.de: Paartherapie online, Kosten und Preise von 19 Anbieter*innen (Stand November 2026)', url: 'https://deinepaartherapieonline.de/paartherapie-online/kosten/' },
        { label: 'online-therapie-vergleich.de: Online-Paartherapie, Kosten und Anbieter (Stand November 2026)', url: 'https://online-therapie-vergleich.de/online-paartherapie/' },
        { label: 'Gemeinsamer Bundesausschuss: Psychotherapie-Richtlinie, § 1 Abs. 5 und § 27 Abs. 3 (Stand 2026)', url: 'https://www.g-ba.de/downloads/62-492-4157/PT-RL_2026-03-19_iK-2026-06-17.pdf' },
        { label: 'BARMER: Psychotherapie, wann übernimmt die Krankenkasse die Kosten?', url: 'https://www.barmer.de/gesundheit-verstehen/psyche/psychische-erkrankungen/kostenuebernahme-psychotherapie-1058416' },
        { label: '§ 64 Einkommensteuer-Durchführungsverordnung: Nachweis von Krankheitskosten', url: 'https://www.gesetze-im-internet.de/estdv_1955/__64.html' },
        { label: 'Gebührenordnung für Ärzte, § 5: Punktwert und Gebührenrahmen', url: 'https://www.gesetze-im-internet.de/go__1982/__5.html' },
        { label: 'Familienportal des Bundesfamilienministeriums: Ehe- und Familienberatung', url: 'https://familienportal.de/familienportal/lebenslagen/krise-und-konflikt/krisetelefone-anlaufstellen/ehe-und-familienberatung-125472' },
        { label: 'Caritas: Online-Paarberatung', url: 'https://www.caritas.de/hilfeundberatung/onlineberatung/paarberatung/' },
        { label: 'oesterreich.gv.at: Familienberatungsstellen und Familienservice', url: 'https://www.oesterreich.gv.at/themen/familie_und_partnerschaft/online_services_zu_familie_und_partnerschaft/Aktuelle-Apps.html' },
        { label: 'Bundeskanzleramt Österreich: Familienberatung jetzt auch online (18.08.2025)', url: 'https://www.bundeskanzleramt.gv.at/bundeskanzleramt/nachrichten-der-bundesregierung/2025/08/familienministerin-plakolm-meilenstein-fuer-familienberatung-in-oesterreich.html' },
        { label: 'Österreichische Gesundheitskasse: Psychotherapie und Kostenzuschuss', url: 'https://www.oegk.at/psyche' },
        { label: 'Satzung der ÖGK 2025, Anhang 7: Kostenzuschüsse', url: 'https://www.ris.bka.gv.at/Dokumente/Avsv/AVSV_2025_0068/AVSV_2025_0068.pdf' },
        { label: 'Bundesamt für Gesundheit: Neuregelung der psychologischen Psychotherapie ab 1. Juli 2022', url: 'https://www.bag.admin.ch/de/neuregelung-der-psychologischen-psychotherapie-ab-1-juli-2022' },
        { label: 'Paarberatung im Kanton Zürich: Tarifübersicht', url: 'https://paarberatung.zuerich/tarifuebersicht/' },
        { label: 'Cyprus Mail: Bill to integrate counselling psychologists into Gesy (12.03.2026)', url: 'https://cyprus-mail.com/2026/03/12/bill-to-integrate-counselling-psychologists-into-gesy-heads-to-parliament' },
      ],
    },
    en: {
      title: 'How much does couples therapy cost? Prices, insurance and free options in Germany, Austria, Switzerland and Cyprus',
      metaTitle: 'Couples Therapy Cost: Prices & Insurance | Brandt',
      metaDesc: 'Private couples therapy usually costs about €100 to €200 a session in Germany and Austria. What insurance pays, where it is free, and my prices.',
      lead: 'A private couples therapy or counselling session usually costs about €100 to €200 in Germany and Austria, depending on length (50 to 90 minutes) and city, and about CHF 150 to 250 in Switzerland. Public health insurance does not pay for couples counselling in any of these countries; free or low-cost options exist through church-run and public counselling centres, and in Austria through around 400 state-funded family counselling centres.',
      readMin: 9,
      toc: true,
      sections: [
        {
          h: 'Prices at a glance',
          p: [
            'The key figures for Germany, Austria and Switzerland in one overview. Details on insurance, tax and free options follow below, and further down there is a note on Cyprus and living abroad.',
          ],
          table: {
            head: ['Country', 'Private couples therapy or counselling', 'Free or low-cost', 'Health insurance'],
            rows: [
              ['Germany', 'about €100 to €200 per session, up to €250 in big cities', 'church, charity and municipal counselling centres, often free or for a donation; Caritas online couples counselling is free', 'does not pay for couples counselling'],
              ['Austria', 'about €80 to €200 per session', 'around 400 state-funded family and partnership counselling centres, free and anonymous, some online', 'no subsidy for couples counselling, only for a diagnosed disorder'],
              ['Switzerland', 'about CHF 150 to 250 per hour', 'subsidised couples counselling with income-based fees, in Zurich CHF 60 to 240 per hour', 'basic insurance does not pay for counselling on relationship conflicts'],
            ],
            note: 'Price ranges for private sessions are based on prices published by practices and online providers (see sources). None of the three countries has an official survey or fee recommendation. As of December 2026.',
          },
          after: [
            'For orientation in Germany: a 50-minute individual psychotherapy session costs around €100 under the official fee schedule at the usual 2.3 rate. Couples counselling and relationship coaching are not bound by it and are priced freely. When comparing prices, always check the length: many practices charge for 60 or 90 minutes, others for 50.',
          ],
        },
        {
          h: 'What drives the price',
          p: [
            'Prices mainly depend on three things: how long a session lasts (usually 50 to 90 minutes), where the practice is (big cities cost more) and the training behind it. Online sessions often cost about the same as in-person ones, but you save travel time and childcare.',
            'Fit matters at least as much as price. Research on therapy and counselling keeps showing how much depends on the working relationship. Use a free intro call to find out whether you feel in good hands. Ask about cancellation policies too, since most practices charge for late cancellations.',
          ],
        },
        {
          h: 'Germany: insurance, tax and free counselling',
          p: [
            'Statutory health insurance does not pay for couples counselling or couples therapy. The psychotherapy guideline explicitly excludes marriage, couples and family counselling. Psychotherapy is only covered when a mental illness is treated; in systemic therapy a partner can then be included as a person close to the patient.',
            'Private health insurers usually also reimburse psychotherapy only for an illness that needs treatment, and terms vary by policy. Couples counselling on its own is normally not reimbursed, so ask your insurer in writing beforehand.',
            'Self-paid psychotherapy is only tax-deductible as an extraordinary expense, and only if a public health officer\'s report or a certificate from the medical service exists before treatment begins. That normally does not apply to couples counselling without an illness. If in doubt, ask a tax adviser.',
            'Free or low-cost counselling is offered by marriage, family and life counselling centres run by churches, charities and local authorities, such as Caritas, Diakonie or pro familia. Many are free or ask for a donation, some charge a fee. Caritas online couples counselling is free and can be anonymous. The work there is solid; the downside is often a waiting list and less choice of time and person.',
          ],
        },
        {
          h: 'Austria: free family counselling and insurance subsidy',
          p: [
            'Austria has around 400 state-funded family and partnership counselling centres. Counselling there is free and anonymous, including for couples. Funded centres may not charge income-based fees, though voluntary donations are allowed. Since August 2025 many also counsel online by chat or video via familienberatung.gv.at.',
            'Health insurance only subsidises psychotherapy for a mental disorder of clinical significance. Under its 2025 statutes, the Austrian Health Insurance Fund (ÖGK) pays €33.70 per 60-minute individual session with a private therapist. There is no subsidy for couples counselling without such a disorder, and no separate rate for couple sessions.',
          ],
        },
        {
          h: 'Switzerland: basic insurance and income-based counselling',
          p: [
            'Since 1 July 2022, basic health insurance pays for psychological psychotherapy when a doctor prescribes it. According to the Federal Office of Public Health, couples counselling for relationship conflicts without an illness is not covered. For couples therapy to be paid by basic insurance, each person needs their own diagnosis and their own prescription.',
            'Some supplementary insurance policies contribute to psychotherapy with therapists not recognised by basic insurance. Whether couples therapy is included depends on the insurer and the product.',
            'Some cantons subsidise couples counselling centres that charge according to income. In the canton of Zurich, for example, an hour costs between CHF 60 and 240 depending on taxable income.',
          ],
        },
        {
          h: 'Cyprus and living abroad',
          p: [
            'If you live outside Germany, Austria and Switzerland, the free counselling centres are usually out of reach, and local services in your own language can be hard to find. In Cyprus, the national health system GESY covers treatment by clinical psychologists and psychiatrists; I am not aware of any GESY benefit for couples counselling, so it is usually paid privately.',
            'That leaves private sessions in person or by video. The advantage of video: you can join together even when you are in different places.',
          ],
          link: { label: 'Couples therapy for expats and international couples', to: '/ratgeber/paartherapie-auswandern-binationale-paare' },
        },
        {
          h: 'How many sessions does a couple need?',
          p: [
            'It depends on what you bring. Sometimes a few sessions are enough to sort out one stuck issue. Deeper patterns, or recovering after a breach of trust, take more time. How often you come is up to you, depending on what helps and what fits your life.',
            'Nobody has to commit to a big package up front. After the first few meetings you will know whether the work is moving you forward, and can decide how to continue.',
          ],
        },
        {
          h: 'What couples therapy with me costs',
          p: [
            'With me there is no waiting list and no referral: you book the free intro call online and pick a time yourself. Nothing is billed through health insurance, so no diagnosis ends up in an insurance file.',
          ],
          list: [
            { t: 'Intro call: free', d: '30 minutes online, no obligation. We clarify what brings you and whether working together is a good fit.' },
            { t: 'Themed course: €220 couple / €150 individual', d: '90 minutes live online on one topic such as conflict, closeness or desire. The most affordable first step, without committing.' },
            { t: '5-session card: €820 couple / €640 individual', d: 'Five sessions, so €164 per couple session. Use them at your own rhythm within 12 months. Unused sessions are refunded.' },
            { t: 'Single couple session: €180', d: '50 minutes, online by video in English or German, or in person in Paphos, Cyprus.' },
            { t: 'Individual session: €140', d: '50 minutes, for example if your partner is not ready to join yet.' },
          ],
          after: [
            'If you continue after a themed course, your first session within 60 days is free. Prices are final; no VAT is charged (small-business scheme). My work is structured relationship coaching and counselling: no diagnoses, no treatment of mental illness.',
          ],
          link: { label: 'Relationship coaching or couples therapy: what is the difference?', to: '/ratgeber/beziehungscoaching-oder-paartherapie' },
        },
      ],
      faq: [
        { q: 'How much is one hour of couples therapy?', a: 'With private practices usually about €100 to €200 per session in Germany and Austria, depending on length and city, and about CHF 150 to 250 in Switzerland. With me, a couple session costs €180, or €164 with the 5-session card; the intro call is free.' },
        { q: 'Does health insurance pay for couples therapy?', a: 'Not for couples counselling on its own, in Germany, Austria or Switzerland. Psychotherapy is only paid or subsidised when a mental illness is treated.' },
        { q: 'Is there free couples counselling?', a: 'Yes. In Germany through church and municipal counselling centres and Caritas online, in Austria through around 400 state-funded family counselling centres, in Switzerland through centres with income-based fees. Waiting lists are common.' },
        { q: 'Is couples therapy tax-deductible?', a: 'In Germany, usually not. Psychotherapy is only deductible for an illness and with a public health officer\'s report obtained before treatment begins.' },
        { q: 'Is online couples therapy cheaper?', a: 'Not necessarily per session, but often overall: you save travel, time and childcare, and you can join together even when you are in different places.' },
      ],
      cta: {
        heading: 'Couples therapy in Paphos and online',
        text: 'In person in Paphos, Cyprus, or by video wherever you live. In English and German. The intro call is free.',
        to: '/paartherapie-zypern',
        label: 'More about couples therapy in Paphos',
      },
      sources: [
        { label: 'deinepaartherapieonline.de: online couples therapy prices from 19 providers, November 2026 (German)', url: 'https://deinepaartherapieonline.de/paartherapie-online/kosten/' },
        { label: 'Federal Joint Committee (G-BA), Germany: Psychotherapy guideline, § 1(5) and § 27(3), 2026 (German)', url: 'https://www.g-ba.de/downloads/62-492-4157/PT-RL_2026-03-19_iK-2026-06-17.pdf' },
        { label: '§ 64 German Income Tax Implementing Ordinance: proof of medical costs (German)', url: 'https://www.gesetze-im-internet.de/estdv_1955/__64.html' },
        { label: 'German fee schedule for physicians (GOÄ), § 5 (German)', url: 'https://www.gesetze-im-internet.de/go__1982/__5.html' },
        { label: 'Caritas Germany: online couples counselling (German)', url: 'https://www.caritas.de/hilfeundberatung/onlineberatung/paarberatung/' },
        { label: 'oesterreich.gv.at: family counselling centres (German)', url: 'https://www.oesterreich.gv.at/themen/familie_und_partnerschaft/online_services_zu_familie_und_partnerschaft/Aktuelle-Apps.html' },
        { label: 'Austrian Health Insurance Fund (ÖGK): psychotherapy and subsidies (German)', url: 'https://www.oegk.at/psyche' },
        { label: 'ÖGK statutes 2025, annex 7: subsidies (German)', url: 'https://www.ris.bka.gv.at/Dokumente/Avsv/AVSV_2025_0068/AVSV_2025_0068.pdf' },
        { label: 'Swiss Federal Office of Public Health: psychological psychotherapy from 1 July 2022 (German)', url: 'https://www.bag.admin.ch/de/neuregelung-der-psychologischen-psychotherapie-ab-1-juli-2022' },
        { label: 'Couples counselling in the canton of Zurich: fees (German)', url: 'https://paarberatung.zuerich/tarifuebersicht/' },
        { label: 'Cyprus Mail: Bill to integrate counselling psychologists into Gesy (12 March 2026)', url: 'https://cyprus-mail.com/2026/03/12/bill-to-integrate-counselling-psychologists-into-gesy-heads-to-parliament' },
      ],
    },
  },
  /* ------------------------------------------------------------------ 4. Expats and binational couples */
  {
    slug: 'paartherapie-auswandern-binationale-paare',
    enSlug: 'couples-therapy-expats-international-couples',
    published: '2026-12-13',
    updated: '2026-12-13',
    image: '/illustrations/the-ground-you-stand-on.webp',
    de: {
      title: 'Auswandern als Paar: Paartherapie für Expats und binationale Paare',
      metaTitle: 'Auswandern als Paar: typische Konflikte & was hilft | Brandt',
      metaDesc: 'Ein Umzug ins Ausland verschiebt Rollen, Sprache und Nähe. Typische Konflikte von Expat- und binationalen Paaren und wie Paartherapie online hilft.',
      lead: 'Auswandern stellt eine Beziehung auf die Probe, weil sich auf einen Schlag Rollen, Netzwerk, Sprache und oft auch das Machtgefüge verschieben. Deutschsprachige Paartherapie online hilft Expat-Paaren und binationalen Paaren, diese Verschiebungen zu verstehen und neu auszuhandeln, in der Sprache, in der sie ihre Gefühle am genauesten ausdrücken können.',
      readMin: 7,
      sections: [
        {
          h: 'Was ein Umzug ins Ausland mit der Beziehung macht',
          p: [
            'Oft zieht einer für den Job oder die Familie des anderen mit. Der eine hat sofort Kolleg*innen, Struktur und Bestätigung, der andere sitzt in einer neuen Wohnung, ohne Freundeskreis und manchmal ohne Arbeitserlaubnis. Was am Anfang ein gemeinsames Abenteuer war, fühlt sich nach einigen Monaten für einen von beiden wie ein Opfer an.',
            'Dazu kommt, dass der Partner oder die Partnerin plötzlich die wichtigste und manchmal einzige enge Bezugsperson ist. Diese Erwartung kann keine Beziehung allein tragen.',
          ],
        },
        {
          h: 'Typische Konflikte von Expat-Paaren',
          list: [
            { t: 'Ungleichgewicht', d: 'Wer ist für wen mitgekommen? Wer verdient, wer hat seine Karriere pausiert? Unausgesprochene Rechnungen dieser Art vergiften viele Streits über scheinbar kleine Dinge.' },
            { t: 'Einsamkeit und Heimweh', d: 'Einer blüht auf, der andere vermisst Familie und Freunde. Wenn das Heimweh nicht ausgesprochen werden darf, wird es zu Rückzug oder Gereiztheit.' },
            { t: 'Die Frage nach dem Wohin', d: 'Bleiben, weiterziehen oder zurückgehen? Diese Entscheidung schwebt bei vielen Paaren jahrelang über allem, besonders wenn Kinder oder alternde Eltern dazukommen.' },
            { t: 'Rollen, die sich verschieben', d: 'Wer bisher selbstständig war, ist auf einmal abhängig, bei Behörden, beim Geld, bei der Sprache. Das rüttelt am Selbstbild und an der Balance zwischen euch.' },
          ],
        },
        {
          h: 'Binationale Paare: zwei Sprachen, zwei Familienkulturen',
          p: [
            'In binationalen Beziehungen spricht oft einer in seiner Muttersprache und der andere nicht. Wer in einer Fremdsprache streitet, ist im Nachteil: Die Worte kommen langsamer, Nuancen fehlen, und Ironie wird schnell missverstanden. Diese Sprach-Hierarchie wird selten benannt, prägt aber viele Konflikte.',
            'Hinzu kommen unterschiedliche Vorstellungen davon, wie viel Familie dazugehört, wie Konflikte ausgetragen werden, wer was im Haushalt übernimmt oder wie Kinder erzogen werden. Keine dieser Vorstellungen ist falsch. Schwierig wird es, wenn jeder die eigene für normal hält.',
          ],
        },
        {
          h: 'Warum die Sprache in der Paartherapie zählt',
          p: [
            'Gefühle lassen sich in der Muttersprache meist am genauesten benennen. Deshalb suchen viele deutschsprachige Paare im Ausland bewusst Paartherapie auf Deutsch, auch wenn sie im Alltag gut Englisch sprechen. In gemischtsprachigen Paaren arbeite ich auf Deutsch und Englisch und wechsle, wo es hilft, damit beide gleich gut zu Wort kommen.',
            'Online-Sitzungen per Video machen das ortsunabhängig möglich, ob ihr auf Zypern, in Spanien, in Dubai oder in verschiedenen Ländern lebt. Wichtig sind eine stabile Verbindung und ein Raum, in dem ihr ungestört sprechen könnt.',
          ],
          link: { label: 'Wie Paartherapie online abläuft', to: '/paartherapie-online' },
        },
        {
          h: 'Was in der Arbeit konkret passiert',
          p: [
            'Wir schauen zuerst, welches Muster sich bei euch wiederholt, zum Beispiel: Einer zieht sich zurück, der andere drängt. Dann geht es darum, die Bedürfnisse hinter den Vorwürfen hörbar zu machen, faire Absprachen zu treffen (etwa über Geld, Zeit und Besuche in der Heimat) und große Entscheidungen wie das Wohin so zu besprechen, dass sich keiner überrollt fühlt.',
            'Meine Arbeit verbindet die Gottman-Methode mit Ansätzen aus Bindungsforschung und Sexualtherapie. Sie ist strukturiertes Beziehungscoaching: keine Diagnosen, keine Behandlung psychischer Erkrankungen.',
          ],
        },
      ],
      faq: [
        { q: 'Gibt es deutschsprachige Paartherapie im Ausland?', a: 'Ja, vor allem online per Video. Louisa Brandt bietet Paartherapie und Beziehungscoaching auf Deutsch und Englisch an, weltweit online und persönlich in Paphos auf Zypern.' },
        { q: 'Können wir die Sitzungen auf Deutsch und Englisch machen?', a: 'Ja. Gerade bei binationalen Paaren wechsle ich bei Bedarf zwischen beiden Sprachen, damit sich beide gut ausdrücken können.' },
        { q: 'Was, wenn wir in verschiedenen Ländern leben?', a: 'Dann nehmt ihr jeweils von eurem Ort aus teil. Paartherapie online funktioniert auch über Ländergrenzen und Zeitzonen hinweg.' },
        { q: 'Was kostet das?', a: 'Eine Paarsitzung von 50 Minuten kostet 180 €, eine Einzelsitzung 140 €. Das Kennenlernen (30 Minuten, online) ist kostenlos.' },
      ],
      cta: {
        heading: 'Paartherapie auf Deutsch, wo immer ihr lebt',
        text: 'Online per Video oder persönlich in Paphos auf Zypern. Auf Deutsch und Englisch.',
        to: '/paartherapie-auswanderer',
        label: 'Paartherapie für Auswanderer und binationale Paare',
      },
    },
    en: {
      title: 'Moving abroad as a couple: couples therapy for expats and international couples',
      metaTitle: 'Moving Abroad as a Couple: Common Conflicts | Brandt',
      metaDesc: 'Moving abroad shifts roles, language and closeness. Typical conflicts of expat and binational couples, and how online couples therapy can help.',
      lead: 'Moving abroad tests a relationship because roles, social networks, language and often the balance of power all shift at once. Couples therapy for expats and international couples helps you understand those shifts and renegotiate them, in the language in which each of you can express feelings most precisely.',
      readMin: 7,
      sections: [
        {
          h: 'What relocating does to a relationship',
          p: [
            'Often one partner moves for the other\'s job or family. One has colleagues, structure and recognition from day one; the other sits in a new flat without friends and sometimes without a work permit. What began as a shared adventure can feel like a sacrifice to one of you a few months later.',
            'On top of that, your partner suddenly becomes your most important and sometimes only close person. No relationship can carry that expectation on its own.',
          ],
        },
        {
          h: 'Typical conflicts of expat couples',
          list: [
            { t: 'Imbalance', d: 'Who came along for whom? Who earns, who put a career on hold? Unspoken accounts like these poison many arguments about seemingly small things.' },
            { t: 'Loneliness and homesickness', d: 'One partner thrives, the other misses family and friends. When homesickness cannot be voiced, it turns into withdrawal or irritability.' },
            { t: 'Where to next', d: 'Stay, move on or go back? For many couples this decision hangs over everything for years, especially once children or ageing parents are involved.' },
            { t: 'Shifting roles', d: 'Someone who was independent is suddenly dependent: with authorities, money, language. That shakes their self-image and the balance between you.' },
          ],
        },
        {
          h: 'Binational couples: two languages, two family cultures',
          p: [
            'In binational relationships one partner often speaks their native language and the other does not. Arguing in a second language puts you at a disadvantage: words come slower, nuance gets lost, and irony is easily misread. This language hierarchy is rarely named, yet it shapes many conflicts.',
            'Add different expectations about how involved family should be, how conflict is handled, who does what at home or how children are raised. None of these views is wrong. It gets hard when each of you takes your own for normal.',
          ],
        },
        {
          h: 'Why language matters in couples therapy',
          p: [
            'Most people name feelings most precisely in their native language. That is why many German-speaking couples abroad look for couples therapy in German, even when they speak good English day to day. With mixed-language couples I work in English and German and switch where it helps, so both partners have an equal voice.',
            'Online sessions by video make this possible wherever you live, in Cyprus, Spain, Dubai or in different countries. All you need is a stable connection and a room where you can talk undisturbed.',
          ],
          link: { label: 'How online couples therapy works', to: '/paartherapie-online' },
        },
        {
          h: 'What actually happens in the work',
          p: [
            'First we look at which pattern keeps repeating for you, for example one partner withdraws while the other pushes. Then we make the needs behind the accusations audible, agree on fair arrangements (about money, time and visits home) and discuss big decisions such as where to live in a way that leaves neither of you steamrolled.',
            'My work combines the Gottman Method with approaches from attachment research and sex therapy. It is structured relationship coaching: no diagnoses, no treatment of mental illness.',
          ],
        },
      ],
      faq: [
        { q: 'Is there couples therapy for expats in Cyprus?', a: 'Yes. Louisa Brandt offers couples therapy and relationship coaching in English and German, in person in Paphos and online across Cyprus and worldwide.' },
        { q: 'Can sessions be in both English and German?', a: 'Yes. Especially with binational couples I switch between both languages when needed, so both of you can express yourselves well.' },
        { q: 'What if we live in different countries?', a: 'Then each of you joins from where you are. Online couples therapy works across borders and time zones.' },
        { q: 'How much does it cost?', a: 'A 50-minute couple session is €180, an individual session €140. The intro call (30 minutes, online) is free.' },
      ],
      cta: {
        heading: 'Couples therapy for international couples',
        text: 'Online by video or in person in Paphos, Cyprus. In English and German.',
        to: '/paartherapie-auswanderer',
        label: 'Couples therapy for expats and binational couples',
      },
    },
  },
  /* ------------------------------------------------------------------ 5. Relationship coaching vs couples therapy */
  {
    slug: 'beziehungscoaching-oder-paartherapie',
    enSlug: 'relationship-coaching-vs-couples-therapy',
    published: '2026-12-13',
    updated: '2026-12-13',
    image: '/illustrations/how-03-work.webp',
    de: {
      title: 'Beziehungscoaching oder Paartherapie: Was ist der Unterschied?',
      metaTitle: 'Beziehungscoaching oder Paartherapie? | Brandt',
      metaDesc: 'Paartherapie, Paarberatung, Beziehungscoaching, Psychotherapie: was die Begriffe bedeuten, was geschützt ist und wann welche Unterstützung passt.',
      lead: 'Beziehungscoaching, Paarberatung und Paartherapie meinen im Alltag oft dasselbe: strukturierte Unterstützung für Paare, die festgefahrene Muster verändern wollen. Der entscheidende Unterschied liegt woanders: Psychotherapie behandelt psychische Erkrankungen und ist geschützten Berufen vorbehalten, Coaching und Paarberatung arbeiten mit der Beziehung von Menschen, die nicht krank sind.',
      readMin: 6,
      sections: [
        {
          h: 'Die Begriffe kurz erklärt',
          list: [
            { t: 'Psychotherapie', d: 'Die Behandlung psychischer Erkrankungen wie Depression, Angststörungen oder Traumafolgen. In Deutschland, Österreich und der Schweiz dürfen das nur Personen mit staatlicher Zulassung. Die Krankenkasse zahlt, wenn eine Diagnose vorliegt.' },
            { t: 'Paartherapie', d: 'Arbeit mit beiden Partnern an ihrer Beziehung. Der Begriff ist in Deutschland nicht gesetzlich geschützt. Er wird für sehr unterschiedliche Angebote verwendet, von psychotherapeutischen Praxen bis zu Beratungsstellen.' },
            { t: 'Paarberatung und Eheberatung', d: 'Unterstützung bei Konflikten, Kommunikation und Entscheidungen, klassisch angeboten von Beratungsstellen. Inhaltlich überschneidet sie sich stark mit Paartherapie.' },
            { t: 'Beziehungscoaching und Paarcoaching', d: 'Lösungs- und zielorientierte Begleitung für Paare oder Einzelne, oft mit konkreten Übungen für den Alltag. Coaching setzt voraus, dass niemand behandlungsbedürftig krank ist.' },
          ],
        },
        {
          h: 'Wann Coaching oder Paarberatung passt',
          p: [
            'Wenn ihr euch in Streitmustern verhakt, euch fremd geworden seid, nach einem Vertrauensbruch einen Weg sucht, unterschiedliche Lust aushandeln müsst oder vor einer großen Entscheidung steht, dann ist strukturierte Paararbeit genau richtig. Hier geht es nicht um Krankheit, sondern um Muster zwischen zwei Menschen und darum, wie ihr sie verändert.',
            'Gute Paararbeit ist dabei nicht weniger fundiert, nur weil sie Coaching heißt. Entscheidend ist, worauf sie aufbaut: Methoden wie die Gottman-Methode, Bindungsforschung und Erkenntnisse aus der Sexualtherapie sind gut untersucht und lassen sich im Coaching genauso nutzen.',
          ],
        },
        {
          h: 'Wann Psychotherapie der bessere Weg ist',
          p: [
            'Wenn einer von euch an einer Depression, einer Angststörung, einer Sucht oder den Folgen eines Traumas leidet, braucht es zuerst oder zusätzlich eine psychotherapeutische Behandlung. Paararbeit kann parallel sinnvoll sein, ersetzt diese Behandlung aber nicht.',
            'Wenn es in der Beziehung Gewalt gibt oder jemand Angst vor dem anderen hat, ist Paararbeit nicht der richtige erste Schritt. Dann geht Sicherheit vor. In Deutschland erreichst du das Hilfetelefon Gewalt gegen Frauen unter 116 016, in Österreich die Frauenhelpline unter 0800 222 555, auf Zypern die Hotline 1440. Im Notfall: 112.',
          ],
        },
        {
          h: 'Wie ich arbeite',
          p: [
            'Ich habe einen Master of Science in Psychologie mit Schwerpunkt klinische Psychologie und Psychotherapie. Meine Arbeit mit Paaren und Einzelnen ist strukturiertes Beziehungscoaching und Paarberatung: Ich verbinde die Gottman-Methode mit Ansätzen aus Bindungsforschung und Sexualtherapie. Ich stelle keine Diagnosen und behandle keine psychischen Erkrankungen. Wenn ich merke, dass Psychotherapie für euch oder einen von euch besser passt, sage ich das offen.',
            'Die Sitzungen finden auf Deutsch oder Englisch statt, online weltweit oder persönlich in Paphos auf Zypern. Eine Paarsitzung von 50 Minuten kostet 180 €, eine Einzelsitzung 140 €, das Kennenlernen ist kostenlos.',
          ],
          link: { label: 'Was kostet Paartherapie? Preise und Krankenkasse', to: '/ratgeber/paartherapie-kosten' },
        },
      ],
      faq: [
        { q: 'Ist Paartherapeut ein geschützter Titel?', a: 'In Deutschland nicht. Geschützt sind Bezeichnungen wie Psychotherapeut*in oder Psychologische*r Psychotherapeut*in. Fragt deshalb nach Ausbildung und Methode.' },
        { q: 'Ist Beziehungscoaching weniger wirksam als Paartherapie?', a: 'Nicht grundsätzlich. Entscheidend sind Methode, Erfahrung und ob das Angebot zu eurem Anliegen passt. Bei psychischen Erkrankungen braucht es aber Psychotherapie.' },
        { q: 'Zahlt die Krankenkasse Beziehungscoaching?', a: 'Nein. Coaching und Paarberatung sind keine Kassenleistung. Auch Paartherapie wird von der gesetzlichen Krankenkasse in der Regel nicht übernommen.' },
        { q: 'Was bietet Louisa Brandt an?', a: 'Strukturiertes Beziehungscoaching und Paarberatung für Paare und Einzelne, auf Deutsch und Englisch, online weltweit und persönlich in Paphos auf Zypern.' },
      ],
      cta: {
        heading: 'Coaching für Paare und Einzelne',
        text: 'Sitzungen, Preise und was dich erwartet. Online oder in Paphos, auf Deutsch und Englisch.',
        to: '/coaching',
        label: 'Mehr über das Coaching',
      },
      sources: [
        { label: 'The Gottman Institute: The Empirical Basis for Gottman Method Couples Therapy', url: 'https://www.gottman.com/blog/the-empirical-basis-for-gottman-method-couples-therapy/' },
        { label: 'Shadish & Baldwin (2003): Meta-analysis of MFT interventions. Journal of Marital and Family Therapy', url: 'https://doi.org/10.1111/j.1752-0606.2003.tb01694.x' },
      ],
    },
    en: {
      title: 'Relationship coaching vs couples therapy: what is the difference?',
      metaTitle: 'Relationship Coaching vs Couples Therapy | Brandt',
      metaDesc: 'Couples therapy, counselling, relationship coaching, psychotherapy: what the terms mean, which are regulated and when each kind of support fits.',
      lead: 'In everyday language, relationship coaching, couples counselling and couples therapy often mean the same thing: structured support for couples who want to change stuck patterns. The real difference lies elsewhere: psychotherapy treats mental illness and is reserved for licensed professionals, while coaching and counselling work with the relationship of people who are not ill.',
      readMin: 6,
      sections: [
        {
          h: 'The terms in brief',
          list: [
            { t: 'Psychotherapy', d: 'Treatment of mental illness such as depression, anxiety disorders or the effects of trauma. In most European countries, including Cyprus and Germany, it is reserved for licensed professionals.' },
            { t: 'Couples therapy', d: 'Work with both partners on their relationship. The term is used for very different offers, from clinical practices to counselling centres, and in some countries it is not protected at all.' },
            { t: 'Couples or marriage counselling', d: 'Support with conflict, communication and decisions. In content it overlaps strongly with couples therapy.' },
            { t: 'Relationship coaching', d: 'Solution- and goal-oriented support for couples or individuals, often with concrete exercises for daily life. Coaching assumes that nobody needs treatment for an illness.' },
          ],
        },
        {
          h: 'When coaching or counselling fits',
          p: [
            'If you are caught in conflict cycles, have grown apart, are looking for a way forward after a breach of trust, need to navigate different levels of desire or face a big decision, structured couples work is exactly right. This is not about illness but about patterns between two people and how to change them.',
            'Good couples work is no less grounded just because it is called coaching. What matters is what it builds on: approaches such as the Gottman Method, attachment research and findings from sex therapy are well studied and can be used in coaching just as well.',
          ],
        },
        {
          h: 'When psychotherapy is the better path',
          p: [
            'If one of you is living with depression, an anxiety disorder, an addiction or the effects of trauma, clinical treatment is needed first or alongside. Couples work can help in parallel but does not replace that treatment.',
            'If there is violence in the relationship or one of you is afraid of the other, couples work is not the right first step. Safety comes first. In Cyprus you can reach the domestic violence hotline on 1440; in an emergency call 112.',
          ],
        },
        {
          h: 'How I work',
          p: [
            'I hold a Master of Science in Psychology with a focus on clinical psychology and psychotherapy. My work with couples and individuals is structured relationship coaching and counselling: I combine the Gottman Method with approaches from attachment research and sex therapy. I do not diagnose or treat mental illness. If I notice that psychotherapy would serve you or one of you better, I will say so openly.',
            'Sessions are in English or German, online worldwide or in person in Paphos, Cyprus. A 50-minute couple session costs €180, an individual session €140, and the intro call is free.',
          ],
          link: { label: 'How much does couples therapy cost?', to: '/ratgeber/paartherapie-kosten' },
        },
      ],
      faq: [
        { q: 'Is a relationship coach the same as a therapist?', a: 'No. A therapist in the clinical sense treats mental illness and needs a licence. A relationship coach works with relationship patterns of people who are not ill.' },
        { q: 'Is relationship coaching less effective than couples therapy?', a: 'Not in principle. What matters is the method, experience and whether the offer fits your concern. Mental illness, however, needs psychotherapy.' },
        { q: 'Is there a relationship coach in Paphos?', a: 'Yes. Louisa Brandt offers relationship coaching and couples counselling in English and German, in person in Paphos and online worldwide.' },
        { q: 'Does insurance pay for relationship coaching?', a: 'No. Coaching is not a medical treatment and is paid privately.' },
      ],
      cta: {
        heading: 'Coaching for couples and individuals',
        text: 'Sessions, prices and what to expect. Online or in Paphos, in English and German.',
        to: '/coaching',
        label: 'More about coaching',
      },
      sources: [
        { label: 'The Gottman Institute: The Empirical Basis for Gottman Method Couples Therapy', url: 'https://www.gottman.com/blog/the-empirical-basis-for-gottman-method-couples-therapy/' },
        { label: 'Shadish & Baldwin (2003): Meta-analysis of MFT interventions. Journal of Marital and Family Therapy', url: 'https://doi.org/10.1111/j.1752-0606.2003.tb01694.x' },
      ],
    },
  },
  /* ------------------------------------------------------------------ 6. Relationship problems and ChatGPT */
  {
    slug: 'beziehungsprobleme-mit-chatgpt-besprechen',
    enSlug: 'relationship-problems-chatgpt',
    published: '2026-12-13',
    updated: '2026-12-13',
    image: '/illustrations/say-what-you-need.webp',
    de: {
      title: 'Beziehungsprobleme mit ChatGPT besprechen: Was KI kann und wo sie aufhört',
      metaTitle: 'Beziehungsprobleme mit ChatGPT besprechen? | Brandt',
      metaDesc: 'Immer mehr Menschen fragen ChatGPT um Rat bei Beziehungsproblemen. Wo KI hilft, wo sie einseitig wird und wann ihr echte Unterstützung braucht.',
      lead: 'ChatGPT und andere KI-Assistenten können helfen, Gedanken zu sortieren, ein schwieriges Gespräch vorzubereiten oder Begriffe aus der Paarforschung zu verstehen. Sie hören aber immer nur eine Seite, neigen dazu, euch zuzustimmen, und können kein Gespräch zwischen zwei Menschen begleiten; bei festgefahrenen Mustern, Vertrauensbruch oder Trennungsgedanken ersetzen sie keine Paarberatung.',
      readMin: 7,
      sections: [
        {
          h: 'Warum so viele Menschen KI um Beziehungsrat fragen',
          p: [
            'Es ist drei Uhr nachts, der Streit hallt nach, und niemand ist wach, mit dem du reden könntest. Eine KI antwortet sofort, urteilt nicht und ist kostenlos. Für viele ist es auch leichter, einer Maschine Dinge zu erzählen, die sie Freundinnen oder der Familie nie sagen würden.',
            'Das ist verständlich und oft auch hilfreich. Entscheidend ist, wofür ihr die KI nutzt und wofür nicht.',
          ],
        },
        {
          h: 'Wobei ChatGPT wirklich helfen kann',
          list: [
            { t: 'Gedanken ordnen', d: 'Wenn du aufschreibst, was passiert ist, und die KI bittest, die Kernpunkte zusammenzufassen, wird oft klarer, worum es dir eigentlich geht.' },
            { t: 'Ein Gespräch vorbereiten', d: 'Die KI kann dir helfen, einen Vorwurf in eine Bitte zu verwandeln: weg von „Du hörst mir nie zu“, hin zu „Mir ist wichtig, dass wir heute Abend zehn Minuten ohne Handy reden“.' },
            { t: 'Die andere Seite durchspielen', d: 'Bitte die KI ausdrücklich, die Situation aus der Sicht deines Partners oder deiner Partnerin zu schildern. Das kann Verständnis öffnen, wenn du es ernst meinst.' },
            { t: 'Wissen nachschlagen', d: 'Was sind Bindungsstile? Was meint die Paarforschung mit Reparaturversuchen? Für solche Erklärungen ist eine KI ein guter Einstieg, solange du wichtige Aussagen gegenprüfst.' },
          ],
        },
        {
          h: 'Wo KI an ihre Grenzen kommt',
          list: [
            { t: 'Sie hört nur dich', d: 'Die KI kennt nur deine Version. Jede Beziehung hat aber mindestens zwei Wahrheiten. Ein Rat, der nur auf einer Seite beruht, kann sich richtig anfühlen und trotzdem in die falsche Richtung führen.' },
            { t: 'Sie stimmt dir gern zu', d: 'Sprachmodelle neigen dazu, Nutzer*innen recht zu geben. OpenAI hat 2025 sogar ein ChatGPT-Update zurückgenommen, weil das Modell zu sehr nach dem Mund redete. Bei Beziehungsfragen ist das heikel: Wer Bestätigung sucht, bekommt sie, und der Graben zum Partner wird tiefer.' },
            { t: 'Sie sitzt nicht mit im Raum', d: 'Was zwischen zwei Menschen passiert, zeigt sich im Tonfall, in Pausen, im Blick, im Moment, in dem einer innerlich abschaltet. Eine Paarberaterin sieht das und kann eingreifen. Eine KI kann kein Gespräch zwischen euch beiden begleiten.' },
            { t: 'Sie trägt keine Verantwortung', d: 'Bei Gewalt, Suchterkrankungen, Suizidgedanken oder einer akuten Krise braucht es Menschen, die handeln können. Im Notfall: 112.' },
          ],
        },
        {
          h: 'Vorsicht mit privaten Details',
          p: [
            'Was du in einen Chat schreibst, wird gespeichert und je nach Einstellung auch zum Training verwendet. Das betrifft nicht nur dich, sondern auch deinen Partner oder deine Partnerin, der oder die davon nichts weiß. Lass Namen, intime Details und alles weg, was du nicht in einer fremden Datenbank sehen möchtest, und prüfe die Datenschutz-Einstellungen.',
            'Und noch etwas: Ein KI-Urteil als Argument im Streit („Sogar ChatGPT sagt, dass du ...“) eskaliert fast immer. Es verschiebt das Gespräch weg von euch beiden hin zu einer dritten Instanz, die nicht dabei war.',
          ],
        },
        {
          h: 'So fragt ihr eine KI besser',
          p: [
            'Wenn ihr KI nutzt, dann so, dass sie euch zueinander führt statt auseinander. Diese Fragen funktionieren gut:',
          ],
          list: [
            { t: '„Schildere diese Situation aus der Sicht meines Partners, so wohlwollend wie möglich.“', d: 'Zwingt die KI aus der Bestätigungsrolle.' },
            { t: '„Welche Bedürfnisse könnten hinter meinem Ärger stecken?“', d: 'Lenkt den Blick vom Vorwurf auf das, was du dir eigentlich wünschst.' },
            { t: '„Hilf mir, meinen Wunsch in drei Sätzen ohne Vorwurf zu formulieren.“', d: 'Gute Vorbereitung für das echte Gespräch.' },
            { t: '„Was spricht dafür, dass ich mir professionelle Unterstützung hole?“', d: 'Eine ehrliche Frage, die viele sich selbst nicht stellen.' },
          ],
        },
        {
          h: 'Wann ihr echte Unterstützung braucht',
          p: [
            'Wenn ihr euch bei einem Thema seit Monaten im Kreis dreht, wenn Vertrauen verletzt ist, wenn Nähe und Lust eingeschlafen sind oder einer an Trennung denkt, dann reicht ein Chatfenster nicht. Hier hilft ein Gegenüber, das beide Seiten hört, Muster erkennt und euch durch schwierige Gespräche führt.',
            'Ich begleite Paare und Einzelne auf Deutsch und Englisch, online per Video, auch abends, und persönlich in Paphos auf Zypern. Ich arbeite mit der Gottman-Methode und Ansätzen aus der Sexualtherapie; meine Arbeit ist strukturiertes Beziehungscoaching, ohne Diagnosen und ohne Behandlung psychischer Erkrankungen. Das Kennenlernen ist kostenlos.',
          ],
          link: { label: 'Paartherapie nach der Gottman-Methode', to: '/paartherapie-gottman-methode' },
        },
      ],
      faq: [
        { q: 'Kann ChatGPT eine Paartherapie ersetzen?', a: 'Nein. Eine KI kann Gedanken ordnen und Gespräche vorbereiten, hört aber nur eine Seite, neigt zur Zustimmung und kann kein Gespräch zwischen zwei Menschen begleiten.' },
        { q: 'Ist es schlimm, mit ChatGPT über meine Beziehung zu reden?', a: 'Nein, solange du es als Werkzeug nutzt, um klarer zu werden, und nicht als Schiedsrichter. Lass private Details und Namen weg und prüfe die Datenschutz-Einstellungen.' },
        { q: 'Wie frage ich eine KI am besten um Beziehungsrat?', a: 'Bitte sie ausdrücklich, auch die Sicht deines Partners wohlwollend zu schildern, und frag nach den Bedürfnissen hinter deinem Ärger statt nach einem Urteil.' },
        { q: 'Wann sollten wir uns professionelle Hilfe holen?', a: 'Wenn ihr euch seit Monaten bei einem Thema im Kreis dreht, Vertrauen verletzt ist, Nähe fehlt oder einer an Trennung denkt. Bei Gewalt oder einer akuten Krise wende dich sofort an Hilfsangebote oder den Notruf 112.' },
      ],
      cta: {
        heading: 'Ein Gegenüber, das beide Seiten hört',
        text: 'Paartherapie online auf Deutsch, auch abends. Oder persönlich in Paphos. Das Kennenlernen ist kostenlos.',
        to: '/paartherapie-online',
        label: 'Mehr über Paartherapie online',
      },
    },
    en: {
      title: 'Talking about relationship problems with ChatGPT: what AI can do and where it stops',
      metaTitle: 'Relationship Problems & ChatGPT: Pros and Limits | Brandt',
      metaDesc: 'More people ask ChatGPT for relationship advice. Where AI helps, where it becomes one-sided and when you need real support. With example prompts.',
      lead: 'ChatGPT and other AI assistants can help you sort your thoughts, prepare a difficult conversation or understand ideas from couples research. But they only ever hear one side, tend to agree with you and cannot guide a conversation between two people; with stuck patterns, broken trust or thoughts of separation they do not replace couples counselling.',
      readMin: 7,
      sections: [
        {
          h: 'Why so many people ask AI for relationship advice',
          p: [
            'It is three in the morning, the argument is still echoing, and nobody is awake to talk to. An AI answers instantly, does not judge and costs nothing. Many people also find it easier to tell a machine things they would never tell friends or family.',
            'That is understandable and often helpful. What matters is what you use the AI for, and what not.',
          ],
        },
        {
          h: 'Where ChatGPT can genuinely help',
          list: [
            { t: 'Sorting your thoughts', d: 'Write down what happened and ask the AI to summarise the key points. It often becomes clearer what you actually care about.' },
            { t: 'Preparing a conversation', d: 'AI can help you turn an accusation into a request: away from "You never listen to me", towards "It matters to me that we talk for ten minutes tonight without our phones".' },
            { t: 'Playing out the other side', d: 'Explicitly ask the AI to describe the situation from your partner\'s point of view. That can open up understanding, if you mean it.' },
            { t: 'Looking things up', d: 'What are attachment styles? What does couples research mean by repair attempts? AI is a good starting point for explanations like these, as long as you double-check important claims.' },
          ],
        },
        {
          h: 'Where AI reaches its limits',
          list: [
            { t: 'It only hears you', d: 'The AI only knows your version. Every relationship has at least two truths. Advice based on one side can feel right and still lead in the wrong direction.' },
            { t: 'It likes to agree', d: 'Language models tend to tell users they are right. In 2025 OpenAI even rolled back a ChatGPT update because the model was too eager to please. With relationship questions that is risky: if you look for validation you will get it, and the gap to your partner grows.' },
            { t: 'It is not in the room', d: 'What happens between two people shows in tone, pauses, a look, the moment one of you shuts down. A couples counsellor sees that and can step in. An AI cannot guide a conversation between the two of you.' },
            { t: 'It carries no responsibility', d: 'With violence, addiction, suicidal thoughts or an acute crisis, you need people who can act. In an emergency, call your local emergency number (112 in Cyprus and the EU).' },
          ],
        },
        {
          h: 'Be careful with private details',
          p: [
            'What you type into a chat is stored and, depending on your settings, may be used for training. That concerns not only you but also your partner, who knows nothing about it. Leave out names, intimate details and anything you would not want in someone else\'s database, and check your privacy settings.',
            'One more thing: using an AI verdict as an argument ("Even ChatGPT says you ...") almost always escalates. It moves the conversation away from the two of you towards a third party that was not there.',
          ],
        },
        {
          h: 'How to ask AI better questions',
          p: [
            'If you use AI, use it in a way that brings you closer rather than further apart. These prompts work well:',
          ],
          list: [
            { t: '"Describe this situation from my partner\'s point of view, as generously as possible."', d: 'Pushes the AI out of the validation role.' },
            { t: '"What needs might be behind my anger?"', d: 'Shifts the focus from blame to what you actually want.' },
            { t: '"Help me put my wish into three sentences without blame."', d: 'Good preparation for the real conversation.' },
            { t: '"What speaks for getting professional support?"', d: 'An honest question many people never ask themselves.' },
          ],
        },
        {
          h: 'When you need real support',
          p: [
            'If you have been going round in circles on one issue for months, if trust is broken, if closeness and desire have faded or one of you is thinking about separating, a chat window is not enough. What helps is someone who hears both sides, recognises patterns and guides you through hard conversations.',
            'I work with couples and individuals in English and German, online by video, evenings included, and in person in Paphos, Cyprus. I use the Gottman Method and approaches from sex therapy; my work is structured relationship coaching, without diagnoses and without treatment of mental illness. The intro call is free.',
          ],
          link: { label: 'Gottman Method couples therapy', to: '/paartherapie-gottman-methode' },
        },
      ],
      faq: [
        { q: 'Can ChatGPT replace couples therapy?', a: 'No. AI can help you sort your thoughts and prepare conversations, but it only hears one side, tends to agree with you and cannot guide a conversation between two people.' },
        { q: 'Is it bad to talk to ChatGPT about my relationship?', a: 'No, as long as you use it as a tool to get clearer, not as a referee. Leave out private details and names, and check your privacy settings.' },
        { q: 'How should I ask AI for relationship advice?', a: 'Explicitly ask it to describe your partner\'s view generously too, and ask about the needs behind your anger rather than for a verdict.' },
        { q: 'When should we get professional help?', a: 'When you have been stuck on one issue for months, trust is broken, closeness is missing or one of you is thinking about separating. With violence or an acute crisis, contact support services or emergency services straight away.' },
      ],
      cta: {
        heading: 'Someone who hears both sides',
        text: 'Online couples therapy in English or German, evenings included. Or in person in Paphos. The intro call is free.',
        to: '/paartherapie-online',
        label: 'More about online couples therapy',
      },
    },
  },
  /* ------------------------------------------------------------------ 7. Is it too late for couples therapy? */
  {
    slug: 'wann-ist-es-fuer-paartherapie-zu-spaet',
    enSlug: 'is-it-too-late-for-couples-therapy',
    published: '2026-12-13',
    updated: '2026-12-13',
    image: '/illustrations/whatchanges-resolve.webp',
    de: {
      title: 'Wann ist es für Paartherapie zu spät? Ehrliche Zeichen und was dann noch geht',
      metaTitle: 'Wann ist es für Paartherapie zu spät? | Brandt',
      metaDesc: 'Ist es für Paartherapie zu spät? Woran ihr erkennt, dass noch etwas möglich ist, welche Warnzeichen ernst sind und was hilft, wenn einer zweifelt.',
      lead: 'Für Paartherapie ist es selten zu spät, solange beide bereit sind, wenigstens ehrlich hinzuschauen, auch wenn einer von euch schon zweifelt. Wirklich schwierig wird es, wenn Verachtung den Alltag bestimmt, einer innerlich längst gegangen ist, eine Affäre weiterläuft oder es Gewalt gibt; dann geht es zuerst um Sicherheit und Klarheit, nicht um Übungen.',
      readMin: 8,
      sections: [
        {
          h: 'Warum so viele Paare erst sehr spät Hilfe suchen',
          p: [
            'Die meisten Paare kommen nicht beim ersten Streit, sondern wenn sich schon viel angestaut hat. Aus der Forschung um John Gottman stammt eine oft zitierte Beobachtung: Zwischen dem Beginn ernster Probleme und dem ersten Schritt zur Unterstützung vergehen im Schnitt etwa sechs Jahre.',
            'In dieser Zeit wird aus einem Konflikt ein Muster und aus dem Muster eine Haltung zueinander. Das heißt nicht, dass es dann zu spät ist. Es heißt nur, dass die Arbeit mehr Geduld braucht, weil nicht nur ein Thema auf dem Tisch liegt, sondern auch die Verletzungen, die sich darum gelegt haben.',
          ],
          link: { label: 'Wann ist Paartherapie sinnvoll?', to: '/ratgeber/wann-ist-paartherapie-sinnvoll' },
        },
        {
          h: 'Zeichen, dass es noch nicht zu spät ist',
          p: [
            'Dass ihr viel streitet, ist für sich genommen kein schlechtes Zeichen. Streit zeigt, dass euch noch etwas wichtig ist. Diese Hinweise sprechen dafür, dass eure Beziehung noch Boden hat:',
          ],
          list: [
            { t: 'Es tut noch weh', d: 'Wer verletzt ist, ist noch verbunden. Schwieriger wird es, wenn nur noch Gleichgültigkeit da ist.' },
            { t: 'Es gibt noch gute Momente', d: 'Ein gemeinsames Lachen, ein ruhiger Abend, ein Moment, in dem ihr wie früher zusammenarbeitet. Auch wenn sie selten sind: Sie sind das Material, mit dem man arbeiten kann.' },
            { t: 'Ihr könnt eure Geschichte noch mit etwas Wärme erzählen', d: 'In der Gottman-Forschung zeigte sich, dass die Art, wie Paare von ihrem Kennenlernen und ihren ersten Jahren erzählen, viel über ihre Zukunft verrät. Wenn dabei noch Zuneigung durchscheint, ist das ein gutes Zeichen.' },
            { t: 'Versöhnungsversuche kommen manchmal an', d: 'Ein Witz, eine Entschuldigung, eine Hand auf dem Arm: Wenn so etwas den Streit wenigstens ab und zu entschärft, funktioniert ein wichtiger Teil eurer Verbindung noch.' },
            { t: 'Beide sind zu einem Gespräch bereit', d: 'Es muss nicht Begeisterung sein. Es reicht, dass beide bereit sind, sich eine Stunde lang ehrlich gegenüberzusitzen.' },
          ],
        },
        {
          h: 'Echte Warnzeichen, die ihr ernst nehmen solltet',
          p: [
            'Es gibt Zeichen, bei denen Paarberatung nicht automatisch der nächste Schritt ist oder bei denen zuerst etwas anderes geklärt werden muss. Sie bedeuten nicht zwingend das Ende, aber sie verändern, was jetzt hilft.',
          ],
          list: [
            { t: 'Verachtung', d: 'Spott, Augenrollen, Herabsetzung, das Gefühl, der andere sei einem unterlegen. Verachtung gehört in Gottmans Langzeitstudien zu den deutlichsten Warnzeichen; Gottman selbst bezeichnet sie als den stärksten einzelnen Vorhersagefaktor für eine spätere Trennung. Sie lässt sich verändern, aber nur, wenn beide sie als Problem erkennen.' },
            { t: 'Einer ist innerlich schon gegangen', d: 'Keine Wut mehr, keine Hoffnung, nur noch Organisation. Wenn einer die Beziehung innerlich bereits beendet hat und nur noch der Form halber mitkommt, braucht es zuerst Klarheit darüber, nicht Kommunikationsübungen.' },
            { t: 'Eine Affäre läuft weiter', d: 'Vertrauen lässt sich nach einem Seitensprung wieder aufbauen, aber nicht, solange die Affäre andauert. Echte Paararbeit beginnt erst, wenn die Außenbeziehung beendet ist.' },
            { t: 'Gewalt oder Angst', d: 'Wenn einer von euch Angst vor dem anderen hat, ob vor körperlicher Gewalt, Drohungen oder Kontrolle, ist gemeinsame Paarberatung nicht der richtige Rahmen. Dann geht Sicherheit vor. In Deutschland erreichst du das Hilfetelefon Gewalt gegen Frauen rund um die Uhr unter 116 016, im Notfall den Notruf 112.' },
          ],
          link: { label: 'Kurs: Vertrauen wieder aufbauen', to: '/courses/rebuilding-trust' },
        },
        {
          h: 'Wenn einer bleiben will und der andere unsicher ist',
          p: [
            'Sehr häufig ist es nicht so, dass beide gleich viel wollen. Einer lehnt sich nach vorn und möchte kämpfen, der andere lehnt sich innerlich schon heraus. Klassische Paartherapie setzt aber voraus, dass beide an der Beziehung arbeiten wollen. Genau für diese Lage hat der US-Familienforscher William Doherty an der University of Minnesota das sogenannte Discernment Counseling entwickelt.',
            'Die Idee dahinter: Statt sofort an der Beziehung zu arbeiten, klärt ihr in wenigen Gesprächen, höchstens fünf, ob ihr es überhaupt versuchen wollt. Am Ende stehen drei mögliche Wege: alles bleibt vorerst, wie es ist, ihr geht auseinander, oder ihr gebt der Beziehung eine feste Zeit mit voller Kraft, in der Trennung kein Thema ist. Diese Haltung, erst Klarheit, dann Veränderung, kann auch am Anfang einer Paarberatung stehen. Ein klares, respektvolles Ergebnis in die eine oder andere Richtung ist dann kein Scheitern, sondern ein Ergebnis.',
          ],
        },
        {
          h: 'Was ihr jetzt konkret tun könnt',
          list: [
            { t: 'Nicht im Streit entscheiden', d: 'Große Entscheidungen, die nachts nach einem Streit fallen, sehen am nächsten Tag oft anders aus. Gebt euch eine Frist, zum Beispiel acht bis zwölf Wochen, in der ihr ehrlich hinschaut.' },
            { t: 'Die Frage offen aussprechen', d: 'Sag deinem Partner oder deiner Partnerin in einem ruhigen Moment, wo du stehst, ohne Drohung und ohne Ultimatum. Zum Beispiel: „Ich mache mir ernsthaft Sorgen um uns und möchte, dass wir uns Unterstützung holen.“' },
            { t: 'Verachtung bewusst stoppen', d: 'Auch wenn es schwerfällt: Spott und Herabsetzung vergiften jede weitere Arbeit. Kritik an einem Verhalten ist erlaubt, Angriffe auf die Person nicht.' },
            { t: 'Ein Kennenlernen vereinbaren', d: 'Ein unverbindliches erstes Gespräch klärt, ob Paarberatung jetzt passt oder ob zuerst etwas anderes dran ist. Wenn dein Partner noch nicht mitkommen will, kannst du auch allein beginnen.' },
          ],
        },
        {
          h: 'Wann Unterstützung hilft',
          p: [
            'Wenn ihr nicht mehr wisst, ob ihr noch eine Chance habt, ist das genau der Moment, in dem ein Gegenüber hilft, das beide Seiten hört und nicht urteilt. Oft zeigt sich in den ersten Gesprächen, dass noch mehr da ist, als ihr dachtet. Manchmal zeigt sich auch, dass ein Abschied der ehrlichere Weg ist. Beides ist Klarheit.',
            'Ich begleite Paare und Einzelne auf Deutsch und Englisch, online per Video, auch abends nach Absprache, und persönlich in Paphos auf Zypern. Ich arbeite mit der Gottman-Methode und Ansätzen aus der Sexualtherapie; meine Arbeit ist strukturiertes Beziehungscoaching, ohne Diagnosen und ohne Behandlung psychischer Erkrankungen. Das Kennenlernen ist kostenlos.',
          ],
          link: { label: 'Paartherapie nach der Gottman-Methode', to: '/paartherapie-gottman-methode' },
        },
      ],
      faq: [
        { q: 'Ist es zu spät für Paartherapie, wenn einer schon an Trennung denkt?', a: 'Nicht unbedingt. Viele Paare kommen genau in dieser Lage. Dann geht es zuerst darum zu klären, ob beide es noch versuchen wollen, bevor an der Beziehung selbst gearbeitet wird.' },
        { q: 'Woran erkenne ich, dass Paartherapie keinen Sinn mehr hat?', a: 'Wenn einer die Beziehung innerlich vollständig beendet hat, eine Affäre weiterläuft oder es Gewalt gibt, ist gemeinsame Paarberatung meist nicht der richtige nächste Schritt. Bei Gewalt geht Sicherheit vor.' },
        { q: 'Was ist das größte Warnzeichen in einer Beziehung?', a: 'John Gottman bezeichnet Verachtung als den stärksten einzelnen Vorhersagefaktor für eine Trennung. Gemeint sind Spott, Herabsetzung und das Gefühl, über dem anderen zu stehen.' },
        { q: 'Kann Paarberatung auch zu einer Trennung führen?', a: 'Ja. Ziel ist Klarheit, nicht die Rettung um jeden Preis. Eine respektvolle Entscheidung in die eine oder andere Richtung kann ein gutes Ergebnis sein.' },
      ],
      cta: {
        heading: 'Herausfinden, was noch möglich ist',
        text: 'In einem kostenlosen Kennenlernen schauen wir gemeinsam, wo ihr steht und was jetzt hilft. Online auf Deutsch, auch abends, oder persönlich in Paphos.',
        to: '/contact',
        label: 'Kennenlernen vereinbaren',
      },
      sources: [
        { label: 'The Gottman Institute: Timing Is Everything When It Comes to Marriage Counseling', url: 'https://www.gottman.com/blog/timing-is-everything-when-it-comes-to-marriage-counseling/' },
        { label: 'Buehlman, Gottman & Katz (1992): How a couple views their past predicts their future. Journal of Family Psychology', url: 'https://doi.org/10.1037/0893-3200.5.3-4.295' },
        { label: 'The Gottman Institute: The Four Horsemen, Criticism, Contempt, Defensiveness and Stonewalling', url: 'https://www.gottman.com/blog/the-four-horsemen-recognizing-criticism-contempt-defensiveness-and-stonewalling/' },
        { label: 'Gottman & Levenson (1992): Marital processes predictive of later dissolution. Journal of Personality and Social Psychology', url: 'https://doi.org/10.1037/0022-3514.63.2.221' },
        { label: 'Gottman & Levenson (1999): How stable is marital interaction over time? Family Process', url: 'https://doi.org/10.1111/j.1545-5300.1999.00159.x' },
      ],
    },
    en: {
      title: 'Is it too late for couples therapy? Honest signs and what is still possible',
      metaTitle: 'Is It Too Late for Couples Therapy? | Brandt',
      metaDesc: 'Is it too late for couples therapy? How to tell if there is still something to work with, which warning signs matter and what helps if one partner doubts.',
      lead: 'It is rarely too late for couples therapy, as long as both of you are willing to at least look honestly at where you are, even if one of you already has doubts. It becomes genuinely difficult when contempt runs the relationship, one partner has already left inwardly, an affair is ongoing or there is violence; then safety and clarity come first, not exercises.',
      readMin: 8,
      sections: [
        {
          h: 'Why so many couples wait so long',
          p: [
            'Most couples do not come after their first argument but once a lot has built up. A frequently cited observation from John Gottman\'s research is that couples wait around six years on average between the start of serious problems and the first step towards getting help.',
            'In that time a conflict becomes a pattern, and the pattern becomes an attitude towards each other. That does not mean it is too late. It means the work needs more patience, because the issue itself is no longer the only thing on the table: so are the hurts that have grown around it.',
          ],
          link: { label: 'When is couples therapy worth it?', to: '/ratgeber/wann-ist-paartherapie-sinnvoll' },
        },
        {
          h: 'Signs it is not too late',
          p: [
            'Arguing a lot is not a bad sign in itself. It shows that something still matters to you. These signs suggest your relationship still has ground to stand on:',
          ],
          list: [
            { t: 'It still hurts', d: 'If you can still be hurt, you are still connected. It gets harder when all that is left is indifference.' },
            { t: 'There are still good moments', d: 'Laughing together, a quiet evening, a moment when you work as a team like you used to. Even if they are rare, they are the material to build on.' },
            { t: 'You can still tell your story with some warmth', d: 'Gottman\'s research found that the way couples talk about how they met and their early years says a lot about their future. If some fondness still comes through, that is a good sign.' },
            { t: 'Repair attempts sometimes land', d: 'A joke, an apology, a hand on the arm: if things like that still calm an argument now and then, an important part of your connection is still working.' },
            { t: 'Both of you are willing to talk', d: 'It does not have to be enthusiasm. It is enough that both of you are prepared to sit down together honestly for an hour.' },
          ],
        },
        {
          h: 'Real warning signs to take seriously',
          p: [
            'Some signs mean couples counselling is not automatically the next step, or that something else needs to be addressed first. They do not necessarily mean the end, but they change what will help right now.',
          ],
          list: [
            { t: 'Contempt', d: 'Mockery, eye-rolling, put-downs, the sense that your partner is beneath you. In Gottman\'s long-term studies contempt is among the clearest warning signs; Gottman himself calls it the single strongest predictor of later separation. It can change, but only once both of you see it as a problem.' },
            { t: 'One of you has already left inwardly', d: 'No more anger, no more hope, just logistics. If one partner has already ended the relationship on the inside and only comes along for form\'s sake, you first need clarity about that, not communication exercises.' },
            { t: 'An affair is ongoing', d: 'Trust can be rebuilt after infidelity, but not while the affair continues. Real couples work starts once the outside relationship has ended.' },
            { t: 'Violence or fear', d: 'If one of you is afraid of the other, whether of physical violence, threats or control, joint couples counselling is not the right setting. Safety comes first. In an emergency, call your local emergency number (112 in Cyprus and the EU) and contact a local domestic violence helpline.' },
          ],
          link: { label: 'Course: Rebuilding Trust', to: '/courses/rebuilding-trust' },
        },
        {
          h: 'When one of you wants to stay and the other is unsure',
          p: [
            'Very often the two of you do not want the same amount. One is leaning in and wants to fight for the relationship, the other is already leaning out. Classic couples therapy, however, assumes that both want to work on things. For exactly this situation, the American family researcher William Doherty at the University of Minnesota developed an approach called Discernment Counseling.',
            'The idea: instead of working on the relationship straight away, you use a few conversations, five at most, to work out whether you want to try at all. There are three possible paths at the end: things stay as they are for now, you separate, or you give the relationship a fixed period of full commitment in which separation is off the table. That attitude, clarity first and change second, can also shape the start of couples counselling. A clear, respectful outcome in either direction is then not a failure, but a result.',
          ],
        },
        {
          h: 'What you can do now',
          list: [
            { t: 'Do not decide in the middle of a fight', d: 'Big decisions made late at night after an argument often look different the next day. Give yourselves a set period, for example 8 to 12 weeks, to look at things honestly.' },
            { t: 'Say the question out loud', d: 'In a calm moment, tell your partner where you stand, without threats or ultimatums. For example: "I am seriously worried about us and I would like us to get some support."' },
            { t: 'Consciously stop contempt', d: 'Even when it is hard: mockery and put-downs poison any further work. Criticising a behaviour is fine, attacking the person is not.' },
            { t: 'Book an intro call', d: 'A no-obligation first conversation clarifies whether couples counselling fits now or whether something else needs to come first. If your partner is not ready to join yet, you can start on your own.' },
          ],
        },
        {
          h: 'When support helps',
          p: [
            'If you no longer know whether you still have a chance, that is exactly when it helps to have someone who hears both sides and does not judge. The first conversations often show there is more left than you thought. Sometimes they show that parting is the more honest path. Both are clarity.',
            'I work with couples and individuals in English and German, online by video, evenings by arrangement, and in person in Paphos, Cyprus. I use the Gottman Method and approaches from sex therapy; my work is structured relationship coaching, without diagnoses and without treatment of mental illness. The intro call is free.',
          ],
          link: { label: 'Gottman Method couples therapy', to: '/paartherapie-gottman-methode' },
        },
      ],
      faq: [
        { q: 'Is it too late for couples therapy if one of us is thinking about leaving?', a: 'Not necessarily. Many couples come in exactly this situation. The first step is then to clarify whether both of you still want to try, before working on the relationship itself.' },
        { q: 'How do I know couples therapy is pointless?', a: 'If one partner has fully ended the relationship inwardly, an affair is ongoing or there is violence, joint couples counselling is usually not the right next step. With violence, safety comes first.' },
        { q: 'What is the biggest warning sign in a relationship?', a: 'John Gottman calls contempt the single strongest predictor of separation. That means mockery, put-downs and a sense of being above your partner.' },
        { q: 'Can counselling end in a break-up?', a: 'Yes. The aim is clarity, not saving the relationship at any cost. A respectful decision in either direction can be a good outcome.' },
      ],
      cta: {
        heading: 'Find out what is still possible',
        text: 'In a free intro call we look together at where you stand and what would help now. Online in English or German, evenings included, or in person in Paphos.',
        to: '/contact',
        label: 'Book an intro call',
      },
      sources: [
        { label: 'The Gottman Institute: Timing Is Everything When It Comes to Marriage Counseling', url: 'https://www.gottman.com/blog/timing-is-everything-when-it-comes-to-marriage-counseling/' },
        { label: 'Buehlman, Gottman & Katz (1992): How a couple views their past predicts their future. Journal of Family Psychology', url: 'https://doi.org/10.1037/0893-3200.5.3-4.295' },
        { label: 'The Gottman Institute: The Four Horsemen, Criticism, Contempt, Defensiveness and Stonewalling', url: 'https://www.gottman.com/blog/the-four-horsemen-recognizing-criticism-contempt-defensiveness-and-stonewalling/' },
        { label: 'Gottman & Levenson (1992): Marital processes predictive of later dissolution. Journal of Personality and Social Psychology', url: 'https://doi.org/10.1037/0022-3514.63.2.221' },
        { label: 'Gottman & Levenson (1999): How stable is marital interaction over time? Family Process', url: 'https://doi.org/10.1111/j.1545-5300.1999.00159.x' },
      ],
    },
  },
  /* ------------------------------------------------------------------ 8. Couples therapy or break up? */
  {
    slug: 'paartherapie-oder-trennung',
    enSlug: 'couples-therapy-or-break-up',
    published: '2026-12-13',
    updated: '2026-12-13',
    image: '/illustrations/boundaries-without-walls.webp',
    de: {
      title: 'Paartherapie oder Trennung? Wie ihr ehrlich entscheidet',
      metaTitle: 'Paartherapie oder Trennung? Ehrlich entscheiden | Brandt',
      metaDesc: 'Paartherapie oder Trennung? Fragen, die Klarheit geben, was Paarberatung klären kann, was das für Kinder heißt und wann Trennung sicherer ist.',
      lead: 'Ob Paartherapie oder Trennung der richtige Weg ist, lässt sich selten in einem Moment entscheiden, sondern am besten mit etwas Abstand, ehrlichen Fragen und einer festen Frist. Paarberatung lohnt sich vor allem, wenn noch Respekt da ist und beide bereit sind, hinzuschauen; bei Gewalt, Angst oder Kontrolle ist dagegen die Trennung oder zumindest räumlicher Abstand oft die sicherere Wahl.',
      readMin: 8,
      sections: [
        {
          h: 'Warum diese Entscheidung so schwer ist',
          p: [
            'Hin- und hergerissen zu sein, ist kein Zeichen von Schwäche, sondern ganz normal. Ein Teil von dir hängt an der gemeinsamen Geschichte, an Plänen, vielleicht an Kindern und einem gemeinsamen Zuhause. Ein anderer Teil ist erschöpft und sehnt sich nach Ruhe.',
            'Diese Ambivalenz hört nicht dadurch auf, dass ihr sie wegdrückt. Sie wird leiser, wenn ihr sie ernst nehmt: wenn beide Seiten in dir ausgesprochen werden dürfen und ihr Schritt für Schritt herausfindet, welche davon trägt.',
          ],
        },
        {
          h: 'Fragen, die ihr euch ehrlich stellen könnt',
          p: [
            'Diese Fragen ersetzen kein Gespräch, aber sie helfen dir, deine eigene Haltung klarer zu sehen. Nimm dir Zeit dafür und schreib die Antworten auf.',
          ],
          list: [
            { t: 'Will ich die Beziehung beenden oder will ich, dass der Schmerz aufhört?', d: 'Das ist nicht dasselbe. Manchmal ist es nicht der Mensch, den man verlassen will, sondern die Art, wie ihr gerade miteinander umgeht.' },
            { t: 'Ist noch Respekt und Zuneigung da?', d: 'Auch unter Wut und Enttäuschung. Wo Zuneigung noch zu finden ist, gibt es etwas, worauf man aufbauen kann.' },
            { t: 'Wie ist das Verhältnis von guten und schlechten Momenten?', d: 'Die Gottman-Forschung fand, dass stabile Paare selbst im Streit auf etwa fünf positive Momente einen negativen kommen lassen. Ihr müsst nicht zählen, aber ehrlich fragen, ob das Schwere alles Leichte verdrängt hat.' },
            { t: 'Haben wir schon wirklich etwas Neues versucht?', d: 'Oder nur dieselben Gespräche immer lauter geführt? Viele Paare haben noch nie mit Unterstützung an ihrem Muster gearbeitet.' },
            { t: 'Was müsste sich ändern, damit ich bleiben will?', d: 'Und halte ich das für möglich? Wenn du die Frage nicht beantworten kannst, ist das auch eine Information.' },
            { t: 'Würde mich mein Muster in die nächste Beziehung begleiten?', d: 'Manche Dynamiken, etwa ständiges Hinterherlaufen oder Rückzug, entstehen nicht nur in dieser Beziehung. Wer sie versteht, entscheidet freier.' },
          ],
          link: { label: 'Kurs: Deine Muster, entschlüsselt', to: '/courses/your-patterns-decoded' },
        },
        {
          h: 'Was Paarberatung klären kann, auch wenn das Ergebnis offen ist',
          p: [
            'Paarberatung ist kein Versprechen, dass ihr zusammenbleibt. Sie ist ein geschützter Rahmen, in dem ihr eure Muster sehen könnt, statt nur in ihnen zu stecken. Oft wird erst dort deutlich, ob das Problem die Beziehung ist oder die Art, wie ihr streitet.',
            'Wenn einer bleiben möchte und der andere zweifelt, kann am Anfang eine klärende Phase stehen: Wollen wir es versuchen, und wenn ja, mit welchem Einsatz? Am Ende steht im besten Fall eine Entscheidung, die beide verstehen. Das kann ein neuer Anfang sein oder ein respektvoller Abschied. Beides ist besser als jahrelanges Schwanken.',
          ],
        },
        {
          h: 'Und was ist mit den Kindern?',
          p: [
            'Viele bleiben wegen der Kinder zusammen, andere trennen sich ihretwegen. Die Forschung gibt hier keine einfache Antwort, aber einen wichtigen Hinweis: Langzeitstudien des US-Soziologen Paul Amato zeigen, dass vor allem dauerhafter, offener Streit zwischen den Eltern Kinder belastet. Kindern aus sehr konfliktreichen Ehen ging es nach einer Trennung oft besser, Kindern aus eher ruhigen Ehen dagegen fiel die Trennung schwerer.',
            'Für euch heißt das: Entscheidend ist weniger, ob ihr zusammenbleibt, sondern wie ihr miteinander umgeht. Haltet Kinder aus euren Konflikten heraus, macht sie nicht zu Boten oder Vertrauten und sprecht nicht schlecht über den anderen Elternteil. Das gilt in beiden Fällen.',
          ],
        },
        {
          h: 'Wann Trennung die sicherere Wahl ist',
          p: [
            'Es gibt Situationen, in denen gemeinsame Paarberatung nicht der richtige Rahmen ist. Wenn einer von euch Angst vor dem anderen hat, wenn es körperliche Gewalt, Drohungen, Einschüchterung oder starke Kontrolle gibt, etwa über Geld, Kontakte oder das Handy, dann geht deine Sicherheit vor. In einem gemeinsamen Gespräch kann es sonst gefährlich werden, offen zu sprechen.',
            'Wende dich in diesem Fall an eine Beratungsstelle für Betroffene von Gewalt. In Deutschland erreichst du das Hilfetelefon Gewalt gegen Frauen rund um die Uhr, kostenlos und anonym unter 116 016. Im Notfall ruf den Notruf 112. Auch bei einer unbehandelten Sucht oder einer akuten psychischen Krise braucht es zuerst andere Hilfe als Paarberatung.',
          ],
        },
        {
          h: 'Praktische nächste Schritte',
          list: [
            { t: 'Nicht im Affekt entscheiden', d: 'Gebt euch eine feste Frist, zum Beispiel drei Monate, in der keiner auszieht und beide ehrlich hinschauen. Das nimmt Druck aus jedem einzelnen Streit.' },
            { t: 'Ein ruhiges Gespräch verabreden', d: 'Nicht zwischen Tür und Angel und nicht nach dem dritten Glas Wein. Sprecht aus, wo jeder steht, ohne den anderen überzeugen zu wollen.' },
            { t: 'Unterstützung holen, auch allein', d: 'Wenn dein Partner oder deine Partnerin noch nicht mitkommen will, kannst du allein beginnen und deine eigene Haltung klären.' },
            { t: 'Praktisches getrennt klären', d: 'Fragen zu Wohnung, Geld, Sorgerecht oder Aufenthalt gehören zu einer Anwältin, einem Anwalt oder einer Fachberatungsstelle. Es kann beruhigen, sie zu kennen, auch wenn ihr euch am Ende nicht trennt.' },
          ],
        },
        {
          h: 'Wann Unterstützung hilft',
          p: [
            'Wenn ihr euch seit Wochen oder Monaten zwischen Bleiben und Gehen hin- und herbewegt, hilft ein Gegenüber, das keine Seite vertritt und nichts für euch entscheidet. Ziel ist Klarheit: eine Entscheidung, hinter der ihr beide stehen könnt, auch wenn sie wehtut.',
            'Ich begleite Paare und Einzelne auf Deutsch und Englisch, online per Video, auch abends nach Absprache, und persönlich in Paphos auf Zypern. Ich arbeite mit der Gottman-Methode und Ansätzen aus der Sexualtherapie; meine Arbeit ist strukturiertes Beziehungscoaching, ohne Diagnosen und ohne Behandlung psychischer Erkrankungen. Das Kennenlernen ist kostenlos.',
          ],
          link: { label: 'Paartherapie online', to: '/paartherapie-online' },
        },
      ],
      faq: [
        { q: 'Woran merke ich, ob ich mich trennen oder es noch einmal versuchen sollte?', a: 'Frag dich, ob noch Respekt und Zuneigung da sind und ob ihr schon wirklich etwas Neues versucht habt. Eine feste Frist und ein begleitetes Gespräch helfen oft mehr als langes Grübeln.' },
        { q: 'Kann Paartherapie helfen, wenn wir uns eigentlich trennen wollen?', a: 'Sie kann helfen zu klären, ob die Trennung wirklich das ist, was ihr wollt. Wenn ja, kann am Ende eine respektvollere Entscheidung stehen.' },
        { q: 'Sollten wir wegen der Kinder zusammenbleiben?', a: 'Kinder leiden vor allem unter dauerhaftem, offenem Streit der Eltern. Wichtiger als die Frage zusammen oder getrennt ist, wie ihr miteinander umgeht und ob ihr die Kinder aus euren Konflikten heraushaltet.' },
        { q: 'Wann ist Paarberatung nicht sinnvoll?', a: 'Wenn es Gewalt, Drohungen oder starke Kontrolle gibt und einer Angst vor dem anderen hat. Dann geht Sicherheit vor; in Deutschland hilft das Hilfetelefon 116 016, im Notfall der Notruf 112.' },
      ],
      cta: {
        heading: 'Klarheit statt Dauerschwanken',
        text: 'Im kostenlosen Kennenlernen schauen wir, wo ihr steht und ob gemeinsame Gespräche jetzt der richtige Schritt sind. Online auf Deutsch, auch abends.',
        to: '/paartherapie-online',
        label: 'Mehr über Paartherapie online',
      },
      sources: [
        { label: 'The Gottman Institute: The Magic Relationship Ratio, According to Science', url: 'https://www.gottman.com/blog/the-magic-relationship-ratio-according-science/' },
        { label: 'Gottman & Levenson (1992): Marital processes predictive of later dissolution. Journal of Personality and Social Psychology', url: 'https://doi.org/10.1037/0022-3514.63.2.221' },
        { label: 'Amato, Loomis & Booth (1995): Parental divorce, marital conflict, and offspring well-being during early adulthood. Social Forces', url: 'https://doi.org/10.2307/2580551' },
      ],
    },
    en: {
      title: 'Couples therapy or break up? How to decide honestly',
      metaTitle: 'Couples Therapy or Break Up? How to Decide | Brandt',
      metaDesc: 'Couples therapy or break up? Questions that bring clarity, what counselling can do, what it means for children and when leaving is the safer choice.',
      lead: 'Whether couples therapy or a break-up is the right path is rarely something you can decide in one moment; it is best decided with some distance, honest questions and a fixed time frame. Counselling is most worthwhile when there is still respect and both of you are willing to look; with violence, fear or control, separating or at least creating physical distance is often the safer choice.',
      readMin: 8,
      sections: [
        {
          h: 'Why this decision is so hard',
          p: [
            'Feeling torn is not a sign of weakness. It is completely normal. Part of you is attached to your shared history, to plans, perhaps to children and a home you built together. Another part is exhausted and longs for peace.',
            'That ambivalence does not go away by pushing it down. It quietens when you take it seriously: when both sides of you are allowed a voice and you find out, step by step, which one holds.',
          ],
        },
        {
          h: 'Questions to ask yourselves honestly',
          p: [
            'These questions do not replace a conversation, but they help you see your own position more clearly. Take your time and write the answers down.',
          ],
          list: [
            { t: 'Do I want to end the relationship, or do I want the pain to stop?', d: 'They are not the same. Sometimes it is not the person you want to leave but the way you are treating each other right now.' },
            { t: 'Is there still respect and fondness?', d: 'Even underneath anger and disappointment. Where fondness can still be found, there is something to build on.' },
            { t: 'What is the balance of good and bad moments?', d: 'Gottman\'s research found that stable couples have roughly five positive moments for every negative one, even during conflict. You do not need to count, but ask honestly whether the heavy has crowded out everything light.' },
            { t: 'Have we really tried something new?', d: 'Or just had the same conversations more loudly? Many couples have never worked on their pattern with support.' },
            { t: 'What would need to change for me to want to stay?', d: 'And do I believe that is possible? If you cannot answer, that is information too.' },
            { t: 'Would my pattern follow me into the next relationship?', d: 'Some dynamics, such as always chasing or always withdrawing, do not only appear in this relationship. Understanding them lets you decide more freely.' },
          ],
          link: { label: 'Course: Your Patterns, Decoded', to: '/courses/your-patterns-decoded' },
        },
        {
          h: 'What counselling can clarify, even if the outcome is open',
          p: [
            'Couples counselling is not a promise that you will stay together. It is a protected space where you can see your patterns instead of just being stuck in them. It is often only there that it becomes clear whether the problem is the relationship or the way you fight.',
            'If one of you wants to stay and the other is unsure, the work can begin with a clarifying phase: do we want to try, and if so, how committed are we? At best, you end up with a decision you both understand. That may be a new beginning or a respectful goodbye. Either is better than years of wavering.',
          ],
        },
        {
          h: 'What about the children?',
          p: [
            'Many people stay together for the children, others separate because of them. Research offers no simple answer, but an important pointer: long-term studies by the American sociologist Paul Amato suggest that it is above all ongoing, open conflict between parents that burdens children. Children from high-conflict marriages were often better off after a separation, while children from fairly calm marriages tended to find a separation harder.',
            'For you, that means what matters most is less whether you stay together than how you treat each other. Keep children out of your conflicts, do not make them messengers or confidants, and do not speak badly about the other parent. That holds either way.',
          ],
        },
        {
          h: 'When separating is the safer choice',
          p: [
            'There are situations where joint couples counselling is not the right setting. If one of you is afraid of the other, if there is physical violence, threats, intimidation or heavy control, for example over money, contacts or your phone, your safety comes first. In a joint session it may otherwise be dangerous to speak openly.',
            'In that case, contact a domestic violence support service where you live. In an emergency, call your local emergency number (112 in Cyprus and the EU). Untreated addiction or an acute mental health crisis also needs other help before couples counselling.',
          ],
        },
        {
          h: 'Practical next steps',
          list: [
            { t: 'Do not decide in the heat of the moment', d: 'Agree on a fixed period, for example three months, in which nobody moves out and both of you look honestly. That takes pressure out of every single argument.' },
            { t: 'Set up a calm conversation', d: 'Not in passing at the door and not after the third glass of wine. Say where each of you stands without trying to convince the other.' },
            { t: 'Get support, even on your own', d: 'If your partner is not ready to come yet, you can start alone and get clear about your own position.' },
            { t: 'Clarify practical matters separately', d: 'Questions about housing, money, custody or residence belong with a lawyer or a specialist advice service. Knowing the facts can be calming, even if you do not end up separating.' },
          ],
        },
        {
          h: 'When support helps',
          p: [
            'If you have been moving back and forth between staying and leaving for weeks or months, it helps to have someone who takes no side and makes no decision for you. The aim is clarity: a decision you can both stand behind, even if it hurts.',
            'I work with couples and individuals in English and German, online by video, evenings by arrangement, and in person in Paphos, Cyprus. I use the Gottman Method and approaches from sex therapy; my work is structured relationship coaching, without diagnoses and without treatment of mental illness. The intro call is free.',
          ],
          link: { label: 'Online couples therapy', to: '/paartherapie-online' },
        },
      ],
      faq: [
        { q: 'How do I know whether to leave or try again?', a: 'Ask yourself whether there is still respect and fondness and whether you have really tried something new. A fixed time frame and a guided conversation often help more than endless thinking.' },
        { q: 'Can couples therapy help if we are thinking about breaking up?', a: 'It can help you work out whether separating is really what you want. If it is, you may reach that decision in a more respectful way.' },
        { q: 'Should we stay together for the children?', a: 'Children suffer above all from ongoing, open conflict between their parents. How you treat each other, and whether you keep the children out of your conflicts, matters more than the question of together or apart.' },
        { q: 'When is couples counselling not a good idea?', a: 'When there is violence, threats or heavy control and one of you is afraid of the other. Safety comes first; contact a local support service, or call 112 in an emergency.' },
      ],
      cta: {
        heading: 'Clarity instead of endless wavering',
        text: 'In a free intro call we look at where you stand and whether joint sessions are the right step now. Online in English or German, evenings included.',
        to: '/paartherapie-online',
        label: 'More about online couples therapy',
      },
      sources: [
        { label: 'The Gottman Institute: The Magic Relationship Ratio, According to Science', url: 'https://www.gottman.com/blog/the-magic-relationship-ratio-according-science/' },
        { label: 'Gottman & Levenson (1992): Marital processes predictive of later dissolution. Journal of Personality and Social Psychology', url: 'https://doi.org/10.1037/0022-3514.63.2.221' },
        { label: 'Amato, Loomis & Booth (1995): Parental divorce, marital conflict, and offspring well-being during early adulthood. Social Forces', url: 'https://doi.org/10.2307/2580551' },
      ],
    },
  },
  /* ------------------------------------------------------------------ 9. The first couples therapy session */
  {
    slug: 'erste-sitzung-paartherapie',
    enSlug: 'first-couples-therapy-session',
    published: '2026-12-13',
    updated: '2026-12-13',
    image: '/illustrations/where-it-began.webp',
    de: {
      title: 'Was passiert in der ersten Sitzung Paartherapie? Ablauf, Fragen, Vorbereitung',
      metaTitle: 'Erste Sitzung Paartherapie: Ablauf & Vorbereitung | Brandt',
      metaDesc: 'Was passiert in der ersten Sitzung Paartherapie? Ablauf vom kostenlosen Kennenlernen bis zur Bestandsaufnahme, häufige Sorgen und wie ihr euch vorbereitet.',
      lead: 'In der ersten Sitzung Paartherapie lernt ihr euch und die Beraterin kennen, erzählt, was euch herführt, und legt gemeinsam erste Ziele fest; niemand wird beschuldigt und niemand muss etwas sagen, wozu er nicht bereit ist. Bei mir beginnt alles mit einem kostenlosen 30-minütigen Kennenlernen online, danach folgen die erste Sitzung von 50 Minuten und eine kurze Bestandsaufnahme nach der Gottman-Methode.',
      readMin: 7,
      sections: [
        {
          h: 'Vor dem Start: das kostenlose Kennenlernen',
          p: [
            'Bevor die eigentliche Arbeit beginnt, gibt es ein kostenloses Kennenlernen von 30 Minuten, online per Video. Es ist unverbindlich und dient vor allem einer Frage: Passt das hier für euch?',
            'Ihr erzählt kurz, worum es geht, ich erkläre, wie ich arbeite, und ihr könnt alles fragen, was euch wichtig ist: zu Ablauf, Kosten, Vertraulichkeit oder Terminen. Ihr könnt das Kennenlernen zu zweit machen oder allein, wenn dein Partner oder deine Partnerin noch zögert. Danach entscheidet ihr in Ruhe, ob ihr weitermachen wollt.',
          ],
        },
        {
          h: 'Was in der ersten Sitzung passiert',
          p: [
            'Die erste Sitzung dauert 50 Minuten. Ich möchte verstehen, was euch herführt, und zwar aus beiden Blickwinkeln. Jeder bekommt Raum, seine Sicht zu schildern, ohne dass der andere sofort widerspricht. Ich frage auch danach, was gut läuft, wie ihr euch kennengelernt habt und was euch aneinander wichtig ist, denn eine Beziehung besteht nicht nur aus ihren Problemen.',
            'Oft achte ich darauf, wie ihr miteinander sprecht, nicht nur worüber. In der Gottman-Forschung zeigte eine Studie von Sybil Carrère und John Gottman (1999), dass schon die ersten drei Minuten eines Streitgesprächs viel darüber verrieten, wie es dem Paar Jahre später ging. Deshalb ist es hilfreich, wenn ich ein Stück eures echten Umgangs erlebe. Das ist keine Prüfung, sondern der Ausgangspunkt für gezielte Arbeit.',
          ],
        },
        {
          h: 'Die Bestandsaufnahme nach der Gottman-Methode',
          p: [
            'In der Tradition der Gottman-Methode steht am Anfang eine gründliche Bestandsaufnahme. Sie verteilt sich auf die ersten Termine und sieht bei mir so aus:',
          ],
          list: [
            { t: 'Gemeinsames Gespräch', d: 'Eure Geschichte, eure Anliegen, eure Stärken und die Situationen, in denen es immer wieder schwierig wird.' },
            { t: 'Wenn sinnvoll: Einzelgespräche', d: 'Mit jedem von euch ein Gespräch allein, um die persönliche Geschichte und die eigene Sicht auf die Beziehung besser zu verstehen. Wie mit Inhalten aus diesen Gesprächen umgegangen wird, klären wir vorher gemeinsam.' },
            { t: 'Fragebögen', d: 'Kurze Fragebögen, angelehnt an die Gottman-Forschung, zum Beispiel über die App RELA by Brandt. Ihr füllt sie getrennt aus, in eurem Tempo und zu Hause.' },
            { t: 'Rückmeldung und Ziele', d: 'Ich fasse zusammen, was ich sehe: wo eure Beziehung stark ist und wo sie Unterstützung braucht. Daraus legen wir gemeinsam Ziele fest, die zu euch passen.' },
          ],
          link: { label: 'RELA by Brandt: der Beziehungscheck', to: '/rela' },
        },
        {
          h: 'Typische Sorgen vor dem ersten Termin',
          list: [
            { t: '„Ergreift sie Partei?“', d: 'Nein. Meine Aufgabe ist es, beide Seiten zu verstehen und die Beziehung als Ganzes im Blick zu behalten. Wenn sich einer von euch nicht gehört fühlt, darf er das jederzeit sagen.' },
            { t: '„Wird geklärt, wer schuld ist?“', d: 'Nein. In festgefahrenen Mustern reagieren beide aufeinander. Es geht darum, den Kreislauf zu verstehen, nicht einen Schuldigen zu finden.' },
            { t: '„Was, wenn wir in der Sitzung streiten?“', d: 'Das darf passieren. Ich greife ein, bevor es verletzend wird, und wir nutzen den Moment, um zu verstehen, was zwischen euch abläuft.' },
            { t: '„Muss ich alles erzählen?“', d: 'Nein. Ihr bestimmt das Tempo. Alles, was ihr erzählt, bleibt vertraulich, ich schreibe keine Berichte und arbeite nicht im Auftrag Dritter.' },
          ],
        },
        {
          h: 'Was ihr vorbereiten könnt',
          p: [
            'Ihr müsst nichts vorbereiten. Wer möchte, kann sich vorher ein paar Gedanken machen, das macht den Einstieg oft leichter:',
          ],
          list: [
            { t: 'Ein bis drei Themen', d: 'Was belastet dich am meisten? Schreib es in ein, zwei Sätzen auf, ohne Vorwurf.' },
            { t: 'Ein Wunschbild', d: 'Woran würdet ihr in sechs Monaten merken, dass sich etwas verbessert hat? Je konkreter, desto besser.' },
            { t: 'Was gut läuft', d: 'Auch wenn es gerade schwerfällt: Was schätzt du am anderen, was funktioniert noch?' },
            { t: 'Für online: ein ruhiger Ort', d: 'Ein Raum, in dem euch niemand hört, eine stabile Verbindung und Kopfhörer, wenn ihr euch von zwei Orten aus zuschaltet.' },
          ],
        },
        {
          h: 'Online oder persönlich in Paphos?',
          p: [
            'Beides funktioniert. Online per Video sitzt ihr gemeinsam vor einem Bildschirm oder schaltet euch von zwei Orten aus zu, etwa wenn einer beruflich unterwegs ist. Für viele Paare ist es leichter, aus der vertrauten Umgebung heraus zu sprechen, ohne Anfahrt und ohne Babysitter für den Weg.',
            'Wenn ihr auf Zypern lebt oder dort Urlaub macht, sind auch Sitzungen persönlich in Paphos möglich. Abendtermine gibt es nach Absprache, online wie vor Ort. Eine Paarsitzung von 50 Minuten kostet 180 €, eine Einzelsitzung 140 €.',
          ],
          link: { label: 'Paartherapie in Paphos auf Zypern', to: '/paartherapie-zypern' },
        },
        {
          h: 'Wann Unterstützung hilft',
          p: [
            'Den ersten Termin zu vereinbaren ist für viele Paare der schwerste Schritt. Wenn ihr ihn geht, habt ihr schon etwas Wichtiges getan: Ihr nehmt eure Beziehung ernst.',
            'Ich begleite Paare und Einzelne auf Deutsch und Englisch, online per Video, auch abends nach Absprache, und persönlich in Paphos auf Zypern. Ich arbeite mit der Gottman-Methode und Ansätzen aus der Sexualtherapie; meine Arbeit ist strukturiertes Beziehungscoaching, ohne Diagnosen und ohne Behandlung psychischer Erkrankungen. Bei Gewalt, Suizidgedanken oder einer akuten Krise braucht es zuerst andere Hilfe, im Notfall den Notruf 112. Das Kennenlernen ist kostenlos.',
          ],
          link: { label: 'Ablauf und Preise ansehen', to: '/coaching' },
        },
      ],
      faq: [
        { q: 'Wie lange dauert die erste Sitzung Paartherapie?', a: 'Bei mir dauert sie 50 Minuten. Davor gibt es ein kostenloses Kennenlernen von 30 Minuten online.' },
        { q: 'Müssen beide zur ersten Sitzung kommen?', a: 'Idealerweise ja, weil es um die Beziehung von zwei Menschen geht. Wenn einer noch zögert, kann der andere aber auch allein beginnen.' },
        { q: 'Was wird in der ersten Sitzung Paartherapie gefragt?', a: 'Was euch herführt, wie jeder die Lage sieht, was gut läuft, wie ihr euch kennengelernt habt und was ihr euch wünscht. Niemand muss etwas erzählen, wozu er noch nicht bereit ist.' },
        { q: 'Wie viele Sitzungen braucht man?', a: 'Das hängt von eurem Anliegen ab. Für ein festgefahrenes Thema reichen manchmal wenige Sitzungen, bei tieferen Mustern sind es eher acht bis zwölf über einige Monate.' },
      ],
      cta: {
        heading: 'Der erste Schritt ist ein Gespräch',
        text: 'Im kostenlosen Kennenlernen (30 Minuten, online) klären wir, ob die Zusammenarbeit für euch passt. Auch abends nach Absprache.',
        to: '/contact',
        label: 'Kennenlernen vereinbaren',
      },
      sources: [
        { label: 'Carrère & Gottman (1999): Predicting divorce among newlyweds from the first three minutes of a marital conflict discussion. Family Process', url: 'https://doi.org/10.1111/j.1545-5300.1999.00293.x' },
        { label: 'The Gottman Institute: The Empirical Basis for Gottman Method Couples Therapy', url: 'https://www.gottman.com/blog/the-empirical-basis-for-gottman-method-couples-therapy/' },
      ],
    },
    en: {
      title: 'What happens in the first couples therapy session? Process, questions, preparation',
      metaTitle: 'First Couples Therapy Session: What Happens | Brandt',
      metaDesc: 'What happens in a first couples therapy session? From the free intro call to the Gottman-style assessment, common worries and how to prepare as a couple.',
      lead: 'In a first couples therapy session you get to know each other and the counsellor, describe what brings you and agree on first goals together; nobody is blamed and nobody has to share more than they are ready to. With me, everything starts with a free 30-minute intro call online, followed by a first 50-minute session and a short assessment based on the Gottman Method.',
      readMin: 7,
      sections: [
        {
          h: 'Before you start: the free intro call',
          p: [
            'Before the actual work begins, there is a free 30-minute intro call by video. There is no obligation, and it is mainly about one question: is this a good fit for you?',
            'You briefly describe what is going on, I explain how I work, and you can ask anything that matters to you: about the process, costs, confidentiality or scheduling. You can join as a couple or on your own if your partner is still hesitant. Afterwards you decide in your own time whether to continue.',
          ],
        },
        {
          h: 'What happens in the first session',
          p: [
            'The first session lasts 50 minutes. I want to understand what brings you, from both perspectives. Each of you gets space to describe your view without the other jumping in straight away. I also ask what is going well, how you met and what you value in each other, because a relationship is more than its problems.',
            'I often pay attention to how you talk to each other, not just what about. A study by Sybil Carrère and John Gottman (1999) found that the first three minutes of a conflict conversation said a great deal about how a couple was doing years later. So it helps if I see a little of how you really interact. It is not a test, but the starting point for focused work.',
          ],
        },
        {
          h: 'The assessment in the Gottman tradition',
          p: [
            'In the Gottman Method, the work begins with a thorough assessment. It is spread over the first few appointments, and with me it looks like this:',
          ],
          list: [
            { t: 'A joint conversation', d: 'Your story, your concerns, your strengths and the situations where things keep getting difficult.' },
            { t: 'Individual conversations if helpful', d: 'A conversation with each of you on your own, to understand your personal history and your own view of the relationship. We agree beforehand how anything said in these conversations will be handled.' },
            { t: 'Questionnaires', d: 'Short questionnaires drawing on the Gottman research, for example in the RELA by Brandt app. You fill them in separately, at home and at your own pace.' },
            { t: 'Feedback and goals', d: 'I summarise what I see: where your relationship is strong and where it needs support. From that we set goals together that fit you.' },
          ],
          link: { label: 'RELA by Brandt: the relationship check', to: '/rela' },
        },
        {
          h: 'Common worries before the first appointment',
          list: [
            { t: '"Will she take sides?"', d: 'No. My job is to understand both of you and keep the relationship as a whole in view. If one of you feels unheard, you can say so at any time.' },
            { t: '"Will we find out who is to blame?"', d: 'No. In stuck patterns, both partners react to each other. The aim is to understand the cycle, not to find a culprit.' },
            { t: '"What if we argue in the session?"', d: 'That is allowed. I step in before it becomes hurtful, and we use the moment to understand what is happening between you.' },
            { t: '"Do I have to tell everything?"', d: 'No. You set the pace. Everything you share stays confidential; I write no reports and do not work on behalf of third parties.' },
          ],
        },
        {
          h: 'What you can prepare',
          p: [
            'You do not need to prepare anything. If you like, a few thoughts beforehand often make it easier to get started:',
          ],
          list: [
            { t: 'One to three topics', d: 'What weighs on you most? Write it down in a sentence or two, without blame.' },
            { t: 'A picture of what you want', d: 'How would you notice in six months that things have improved? The more concrete, the better.' },
            { t: 'What is going well', d: 'Even if it is hard right now: what do you appreciate about your partner, and what still works?' },
            { t: 'For online sessions: a quiet place', d: 'A room where nobody can overhear you, a stable connection, and headphones if you join from two places.' },
          ],
        },
        {
          h: 'Online or in person in Paphos?',
          p: [
            'Both work. Online by video, you sit together in front of one screen or join from two places, for example if one of you travels for work. Many couples find it easier to talk from familiar surroundings, with no commute and no babysitter needed for the journey.',
            'If you live in Cyprus or are visiting, sessions in person in Paphos are also possible. Evening appointments are available by arrangement, online and in person. A 50-minute couple session is €180, an individual session €140.',
          ],
          link: { label: 'Couples therapy in Paphos, Cyprus', to: '/paartherapie-zypern' },
        },
        {
          h: 'When support helps',
          p: [
            'Booking the first appointment is the hardest step for many couples. Once you take it, you have already done something important: you are taking your relationship seriously.',
            'I work with couples and individuals in English and German, online by video, evenings by arrangement, and in person in Paphos, Cyprus. I use the Gottman Method and approaches from sex therapy; my work is structured relationship coaching, without diagnoses and without treatment of mental illness. With violence, suicidal thoughts or an acute crisis, other help comes first; in an emergency, call your local emergency number (112 in Cyprus and the EU). The intro call is free.',
          ],
          link: { label: 'See process and prices', to: '/coaching' },
        },
      ],
      faq: [
        { q: 'How long is the first couples therapy session?', a: 'With me it lasts 50 minutes. Before that there is a free 30-minute intro call online.' },
        { q: 'Do both partners have to come to the first session?', a: 'Ideally yes, because it is about a relationship between two people. If one of you is still hesitant, the other can start alone.' },
        { q: 'What are you asked in the first session?', a: 'What brings you, how each of you sees the situation, what is going well, how you met and what you hope for. Nobody has to share anything they are not ready for.' },
        { q: 'How many sessions will we need?', a: 'That depends on what you come with. A stuck issue sometimes needs only a few sessions; deeper patterns usually take 8 to 12 over a few months.' },
      ],
      cta: {
        heading: 'The first step is a conversation',
        text: 'In a free intro call (30 minutes, online) we find out whether working together is right for you. Evenings by arrangement.',
        to: '/contact',
        label: 'Book an intro call',
      },
      sources: [
        { label: 'Carrère & Gottman (1999): Predicting divorce among newlyweds from the first three minutes of a marital conflict discussion. Family Process', url: 'https://doi.org/10.1111/j.1545-5300.1999.00293.x' },
        { label: 'The Gottman Institute: The Empirical Basis for Gottman Method Couples Therapy', url: 'https://www.gottman.com/blog/the-empirical-basis-for-gottman-method-couples-therapy/' },
      ],
    },
  },
  /* ------------------------------------------------------------------ 10. Does online couples therapy work? */
  {
    slug: 'paartherapie-online-wirkt-das',
    enSlug: 'does-online-couples-therapy-work',
    published: '2026-12-13',
    updated: '2026-12-13',
    image: '/illustrations/into-their-world.webp',
    de: {
      title: 'Paartherapie online: Wirkt das genauso gut? Studienlage, Ablauf, Erfahrungen',
      metaTitle: 'Paartherapie online: Wirkt das genauso gut? | Brandt',
      metaDesc: 'Wirkt Paartherapie per Video so gut wie in der Praxis? Was Studien zeigen, wie eine Online-Sitzung abläuft und für wen online weniger passt.',
      lead: 'Nach heutigem Forschungsstand wirkt Paartherapie per Video für die meisten Paare ähnlich gut wie im Praxisraum: Studien finden vergleichbare Verbesserungen bei Beziehungszufriedenheit und Wohlbefinden. Die Datenlage ist kleiner als bei Präsenzsitzungen, und bei akuten Krisen oder Gewalt in der Beziehung ist online nicht die richtige Form.',
      readMin: 8,
      sections: [
        {
          h: 'Wirkt Paartherapie überhaupt?',
          p: [
            'Ja, Paartherapie gehört zu den gut untersuchten Formen psychologischer Unterstützung. Eine Übersichtsarbeit von Shadish und Baldwin (2003) hat 20 Meta-Analysen zu Paar- und Familientherapien zusammengefasst: Die Verfahren wirken, und bei etwa 40 bis 50 Prozent der Behandelten zeigen sich klinisch bedeutsame Verbesserungen. Die Effekte werden nach dem Ende etwas kleiner, bleiben aber messbar.',
            'Das heißt auch: Paartherapie ist kein Zaubermittel. Ein guter Teil der Paare profitiert deutlich, andere weniger. Die Frage, ob es online wirkt, ist deshalb eigentlich die Frage, ob der Bildschirm etwas an dieser Wirkung ändert.',
          ],
        },
        {
          h: 'Online oder in der Praxis: Was Studien vergleichen',
          p: [
            'Die bisherigen Studien kommen zu einem ähnlichen Ergebnis: Per Video verbessern sich Paare in vergleichbarem Maß wie im Praxisraum. Die wichtigsten Befunde im Überblick:',
          ],
          list: [
            { t: 'Systematische Übersicht (de Boer und Kolleg*innen, 2021)', d: 'Ein Team aus Melbourne hat 37 Arbeiten zu Paar- und Familientherapie per Video ausgewertet. Ergebnis: Die Form ist machbar, wird gut angenommen, und die eingeschlossenen Studien sprechen für ihre Wirksamkeit. Eine Meta-Analyse war mit den vorhandenen Daten noch nicht möglich.' },
            { t: 'Randomisierte Studie (Kysely und Kolleg*innen, 2022)', d: '30 Paare wurden per Zufall entweder in die Praxis oder zur Videositzung eingeteilt und durchliefen dasselbe strukturierte Programm mit sechs Sitzungen. Beziehungszufriedenheit und psychisches Wohlbefinden verbesserten sich in beiden Gruppen, ohne Unterschied zwischen den Formen. Auch die Arbeitsbeziehung zur Beraterin wurde gleich gut bewertet.' },
            { t: 'Große Praxisstudie (Bradford und Kolleg*innen, 2024)', d: 'Daten von 1.157 verheirateten Klient*innen in Paartherapie in den USA: Teletherapie war insgesamt ähnlich wirksam wie Präsenztherapie, auch bei der sexuellen Zufriedenheit. Ein Unterschied: Die Arbeitsbeziehung zur Therapeutin oder zum Therapeuten wuchs in der Praxis doppelt so schnell wie online.' },
            { t: 'Online-Programm (Doss und Kolleg*innen, 2016)', d: 'Im OurRelationship-Programm bearbeiteten 300 Paare in den USA rund acht Stunden Online-Übungen mit vier kurzen Telefonaten. Verglichen mit einer Wartegruppe stieg ihre Beziehungszufriedenheit deutlich. Das ist keine Live-Paartherapie, zeigt aber, dass Beziehungsarbeit auch digital tragen kann.' },
          ],
          after: [
            'Ehrlich gesagt: Viele dieser Studien sind klein, stammen aus den USA oder Australien und arbeiten oft mit strukturierten Programmen. Der Befund zur langsamer wachsenden Arbeitsbeziehung ist ein guter Hinweis für die Praxis: Online braucht bewusst etwas mehr Aufmerksamkeit für Kontakt und Vertrauen, besonders in den ersten Sitzungen.',
          ],
        },
        {
          h: 'Vor- und Nachteile von Paartherapie per Video',
          p: [
            'Der größte Vorteil von Online-Paartherapie ist, dass sie überhaupt stattfindet: kein Anfahrtsweg, keine Babysitter-Suche, Termine auch abends. Die Nachteile sind meist praktisch und lassen sich gut lösen.',
          ],
          list: [
            { t: 'Vorteil: Zeit und Wege', d: 'Kein Pendeln, kein Parkplatz, kein Wartezimmer. Viele Paare schaffen einen Abendtermin nach dem Zubettbringen der Kinder, der in der Praxis nie möglich wäre.' },
            { t: 'Vorteil: Ort und Sprache', d: 'Für Expats und Paare im Ausland ist online oft die einzige Möglichkeit, in der eigenen Sprache zu arbeiten. Ihr könnt sogar von zwei verschiedenen Orten aus teilnehmen, etwa in einer Fernbeziehung.' },
            { t: 'Vorteil: vertraute Umgebung', d: 'Zu Hause fällt es manchen leichter, sich zu öffnen. Was ihr in der Sitzung übt, findet gleich dort statt, wo eure Gespräche sonst auch passieren.' },
            { t: 'Nachteil: Technik', d: 'Eine wackelige Verbindung oder ein Ton, der hängt, kann gerade in emotionalen Momenten stören. Ein stabiles Netz und ein Laptop statt Handy helfen viel.' },
            { t: 'Nachteil: Privatsphäre', d: 'Ihr braucht einen ruhigen Raum, in dem niemand mithört, auch keine Kinder im Nebenzimmer. Nicht in jeder Wohnung ist das selbstverständlich.' },
            { t: 'Nachteil: weniger Körpersprache', d: 'Auf dem Bildschirm ist weniger zu sehen als im Raum. Eine erfahrene Begleitung fragt deshalb öfter nach, was gerade in euch vorgeht.' },
          ],
          link: { label: 'Paartherapie für Expats und binationale Paare', to: '/ratgeber/paartherapie-auswandern-binationale-paare' },
        },
        {
          h: 'Wie läuft eine Online-Sitzung ab?',
          p: [
            'Eine Online-Paarsitzung läuft im Kern genauso ab wie in der Praxis: Ihr sitzt zusammen vor einem Bildschirm, sprecht über das, was euch beschäftigt, und werdet durch das Gespräch geführt. Eine Sitzung dauert in der Regel 50 Minuten.',
          ],
          list: [
            { t: 'Vorher', d: 'Ihr bekommt einen Link, eine Software müsst ihr meist nicht installieren. Stellt den Laptop auf Augenhöhe, sodass ihr beide gut im Bild seid, und testet Ton und Kamera kurz vorher.' },
            { t: 'Der Raum', d: 'Ein Zimmer mit geschlossener Tür, Handys stumm, Benachrichtigungen aus. Ein Glas Wasser und Taschentücher in Reichweite sind keine schlechte Idee.' },
            { t: 'Die Sitzung', d: 'Jede Seite kommt zu Wort. Oft geht es darum, ein typisches Streitmuster zu verstehen oder ein schwieriges Gespräch direkt vor dem Bildschirm anders zu führen als sonst.' },
            { t: 'Danach', d: 'Viele Paare bekommen eine kleine Übung für die Zeit bis zur nächsten Sitzung. Plant nach dem Termin ein paar ruhige Minuten ein, statt sofort in den Alltag zu springen.' },
          ],
        },
        {
          h: 'Erfahrungen: Was Paare über Online-Paartherapie berichten',
          p: [
            'In Studien berichten Paare häufig, dass sie vor der ersten Videositzung skeptisch waren und danach angenehm überrascht. In einer Interviewstudie von Kysely und Kolleg*innen (2020) mit 15 Paaren gab es zu Beginn vor allem zwei Sorgen: ob echtes Einfühlen über einen Bildschirm möglich ist und ob die Technik hält. Am Ende beschrieben die meisten Paare die Erfahrung als hilfreich und positiv.',
            'Interessant: Einige Paare empfanden den Bildschirm als angenehmen Abstand, der ihnen mehr Kontrolle und Ruhe gab. Andere vermissen die Atmosphäre eines Praxisraums. Beides ist normal, und es lohnt sich, im Kennenlerngespräch offen zu sagen, was euch wichtig ist.',
            'Hier stehen bewusst keine Kundenstimmen. Bewertungen von Klient*innen findet ihr auf Google.',
          ],
        },
        {
          h: 'Für wen ist Online-Paartherapie weniger geeignet?',
          p: [
            'Online ist nicht die richtige Form, wenn es in der Beziehung Gewalt gibt, wenn eine Person sich bedroht fühlt oder wenn eine akute Krise besteht. In solchen Situationen braucht es zuerst Schutz und Hilfe vor Ort, nicht eine gemeinsame Videositzung im selben Wohnzimmer.',
          ],
          list: [
            { t: 'Gewalt oder Angst vor dem Partner', d: 'Wenn eine Seite nicht frei sprechen kann, weil die andere danach im selben Raum ist, ist gemeinsame Paararbeit nicht sicher. In Deutschland erreichst du das Hilfetelefon Gewalt gegen Frauen rund um die Uhr unter 116 016.' },
            { t: 'Akute Krise', d: 'Bei Suizidgedanken, einer schweren psychischen Krise oder einer Suchterkrankung, die den Alltag bestimmt, braucht es medizinische oder psychotherapeutische Hilfe. Im Notfall: 112.' },
            { t: 'Kein geschützter Raum', d: 'Wenn ihr zu Hause keinen Ort habt, an dem euch niemand hört, ist eine Sitzung in der Praxis oder an einem anderen ruhigen Ort besser.' },
          ],
        },
        {
          h: 'Wann Unterstützung hilft',
          p: [
            'Wenn ihr euch bei einem Thema im Kreis dreht, wenn Nähe fehlt oder Vertrauen verletzt ist, spricht nach der Studienlage wenig dagegen, damit online zu beginnen. Wichtiger als die Form ist, dass ihr euch gut aufgehoben fühlt.',
            'Ich begleite Paare und Einzelne auf Deutsch und Englisch, online per Video, auch abends, und persönlich in Paphos auf Zypern. Ich arbeite mit der Gottman-Methode und Ansätzen aus der Sexualtherapie; meine Arbeit ist strukturiertes Beziehungscoaching, ohne Diagnosen und ohne Behandlung psychischer Erkrankungen. Das Kennenlernen ist kostenlos.',
          ],
          link: { label: 'Mehr über Paartherapie online', to: '/paartherapie-online' },
        },
      ],
      faq: [
        { q: 'Wirkt Paartherapie online genauso gut wie in der Praxis?', a: 'Die bisherigen Studien finden ähnliche Verbesserungen bei Beziehungszufriedenheit und Wohlbefinden. Die Datenlage ist noch kleiner als bei Präsenzsitzungen, spricht aber klar für Video als gleichwertige Möglichkeit.' },
        { q: 'Können wir von zwei verschiedenen Orten aus teilnehmen?', a: 'Ja. In einer Fernbeziehung oder auf Reisen kann jede Seite von einem eigenen Gerät aus teilnehmen. Wichtig ist, dass beide ungestört sind.' },
        { q: 'Was brauchen wir für eine Online-Sitzung?', a: 'Einen Laptop oder ein Tablet mit Kamera, eine stabile Internetverbindung und einen ruhigen Raum, in dem niemand mithört.' },
        { q: 'Wann ist Paartherapie online nicht geeignet?', a: 'Bei Gewalt in der Beziehung, wenn eine Person Angst vor der anderen hat, oder in einer akuten Krise. Dann braucht es zuerst Schutz und Hilfe vor Ort, im Notfall den Notruf 112.' },
      ],
      cta: {
        heading: 'Paartherapie online, auch abends',
        text: 'Auf Deutsch oder Englisch, von zu Hause aus, egal wo ihr lebt. Das Kennenlerngespräch ist kostenlos.',
        to: '/paartherapie-online',
        label: 'Mehr über Paartherapie online',
      },
      sources: [
        { label: 'Shadish & Baldwin (2003): Meta-analysis of MFT interventions. Journal of Marital and Family Therapy', url: 'https://doi.org/10.1111/j.1752-0606.2003.tb01694.x' },
        { label: 'de Boer et al. (2021): Videoconferencing psychotherapy for couples and families, a systematic review. Journal of Marital and Family Therapy', url: 'https://doi.org/10.1111/jmft.12518' },
        { label: 'Kysely et al. (2022): Couples therapy delivered through videoconferencing. Frontiers in Psychology', url: 'https://doi.org/10.3389/fpsyg.2021.773030' },
        { label: 'Bradford et al. (2024): Call me maybe? In-person vs. teletherapy outcomes among married couples. Psychotherapy Research', url: 'https://doi.org/10.1080/10503307.2023.2256465' },
        { label: 'Doss et al. (2016): A randomized controlled trial of the web-based OurRelationship program. Journal of Consulting and Clinical Psychology', url: 'https://doi.org/10.1037/ccp0000063' },
        { label: 'Kysely et al. (2020): Expectations and experiences of couples receiving therapy through videoconferencing. Frontiers in Psychology', url: 'https://doi.org/10.3389/fpsyg.2019.02992' },
      ],
    },
    en: {
      title: 'Does online couples therapy work? Research, how it works and what couples report',
      metaTitle: 'Does Online Couples Therapy Work? The Evidence | Brandt',
      metaDesc: 'Is couples therapy by video as effective as in person? What the research shows, how an online session works, the pros and cons, and who it suits less well.',
      lead: 'According to current research, couples therapy by video works about as well as in person for most couples: studies find similar improvements in relationship satisfaction and wellbeing. The evidence base is smaller than for face-to-face sessions, and online is not the right format during an acute crisis or when there is violence in the relationship.',
      readMin: 8,
      sections: [
        {
          h: 'Does couples therapy work at all?',
          p: [
            'Yes, couples therapy is one of the better-researched forms of psychological support. A review by Shadish and Baldwin (2003) brought together 20 meta-analyses of couple and family therapies: they work, and around 40 to 50 percent of those treated show clinically meaningful improvement. The effects shrink a little after therapy ends but remain measurable.',
            'It also means couples therapy is not magic. Many couples benefit clearly, some less so. So the real question is whether a screen changes that effect.',
          ],
        },
        {
          h: 'Online versus in person: what studies compare',
          p: [
            'The research so far points the same way: couples improve by video to a similar degree as in the room. The key findings:',
          ],
          list: [
            { t: 'Systematic review (de Boer and colleagues, 2021)', d: 'A team in Melbourne reviewed 37 papers on couple and family therapy by video. The format proved feasible and well accepted, and the included studies support its effectiveness. The data were not yet strong enough for a meta-analysis.' },
            { t: 'Randomised trial (Kysely and colleagues, 2022)', d: '30 couples were randomly assigned to either in-person or video sessions of the same structured six-session programme. Relationship satisfaction and mental wellbeing improved in both groups, with no difference between formats. The working relationship with the counsellor was rated equally well.' },
            { t: 'Large practice study (Bradford and colleagues, 2024)', d: 'Data from 1,157 married clients in couples therapy in the US: teletherapy was about as effective as in-person therapy overall, including for sexual satisfaction. One difference: the working relationship with the therapist grew twice as fast in person as online.' },
            { t: 'Online programme (Doss and colleagues, 2016)', d: 'In the OurRelationship programme, 300 US couples worked through about eight hours of online activities plus four short phone calls. Compared with a waitlist group, their relationship satisfaction rose clearly. This is not live couples therapy, but it shows relationship work can hold up in a digital format.' },
          ],
          after: [
            'To be fair: many of these studies are small, come from the US or Australia and often use structured programmes. The finding on the slower-growing working relationship is a useful pointer for practice: online needs a little more deliberate attention to connection and trust, especially in the first sessions.',
          ],
        },
        {
          h: 'Pros and cons of couples therapy by video',
          p: [
            'The biggest advantage of online couples therapy is that it actually happens: no commute, no hunt for a babysitter, appointments in the evening too. The downsides are mostly practical and easy to solve.',
          ],
          list: [
            { t: 'Pro: time and travel', d: 'No commute, no parking, no waiting room. Many couples can manage an evening slot after the children are in bed that would never work at a practice.' },
            { t: 'Pro: place and language', d: 'For expats and couples abroad, online is often the only way to work in their own language. You can even join from two different places, for example in a long-distance relationship.' },
            { t: 'Pro: familiar surroundings', d: 'Some people open up more easily at home. What you practise in the session happens right where your conversations usually take place.' },
            { t: 'Con: technology', d: 'A shaky connection or frozen audio can be disruptive, especially in emotional moments. A stable connection and a laptop rather than a phone help a lot.' },
            { t: 'Con: privacy', d: 'You need a quiet room where nobody can overhear, including children next door. Not every home makes that easy.' },
            { t: 'Con: less body language', d: 'A screen shows less than a room. An experienced counsellor will therefore check in more often about what is going on for you.' },
          ],
          link: { label: 'Couples therapy for expats and binational couples', to: '/ratgeber/paartherapie-auswandern-binationale-paare' },
        },
        {
          h: 'How does an online session work?',
          p: [
            'An online couples session works much like one in a practice: you sit together in front of a screen, talk about what is on your minds and are guided through the conversation. A session usually lasts 50 minutes.',
          ],
          list: [
            { t: 'Before', d: 'You receive a link and usually do not need to install anything. Put the laptop at eye level so you are both clearly in frame, and test sound and camera beforehand.' },
            { t: 'The room', d: 'A room with the door shut, phones on silent, notifications off. A glass of water and tissues within reach are not a bad idea.' },
            { t: 'The session', d: 'Each of you gets to speak. Often the work is about understanding a typical argument pattern, or having a difficult conversation differently, right there in front of the screen.' },
            { t: 'Afterwards', d: 'Many couples take away a small exercise for the time until the next session. Plan a few quiet minutes afterwards rather than jumping straight back into everyday life.' },
          ],
        },
        {
          h: 'What couples report about online couples therapy',
          p: [
            'In studies, couples often say they were sceptical before their first video session and pleasantly surprised afterwards. In an interview study by Kysely and colleagues (2020) with 15 couples, the two main worries at the start were whether real empathy is possible through a screen and whether the technology would hold up. By the end, most couples described the experience as helpful and positive.',
            'Interestingly, some couples experienced the screen as a welcome bit of distance that gave them more control and calm. Others miss the atmosphere of a room. Both are normal, and it is worth saying openly in the intro call what matters to you.',
            'There are deliberately no client testimonials here. You can find client reviews on Google.',
          ],
        },
        {
          h: 'Who is online couples therapy less suitable for?',
          p: [
            'Online is not the right format when there is violence in the relationship, when one partner feels threatened, or during an acute crisis. In those situations safety and local help come first, not a joint video session in the same living room.',
          ],
          list: [
            { t: 'Violence or fear of your partner', d: 'If one of you cannot speak freely because the other will be in the same room afterwards, joint couples work is not safe. Please contact local domestic violence support services.' },
            { t: 'Acute crisis', d: 'Suicidal thoughts, a severe mental health crisis or an addiction that dominates daily life need medical or psychotherapeutic help. In an emergency, call your local emergency number (112 in Cyprus and the EU).' },
            { t: 'No private space', d: 'If there is nowhere at home where nobody can hear you, a session in person or from another quiet place is the better choice.' },
          ],
        },
        {
          h: 'When support helps',
          p: [
            'If you keep going round in circles on one issue, closeness is missing or trust has been hurt, the research gives little reason not to start online. What matters more than the format is that you both feel in good hands.',
            'I work with couples and individuals in English and German, online by video, evenings included, and in person in Paphos, Cyprus. I use the Gottman Method and approaches from sex therapy; my work is structured relationship coaching, without diagnoses and without treatment of mental illness. The intro call is free.',
          ],
          link: { label: 'More about online couples therapy', to: '/paartherapie-online' },
        },
      ],
      faq: [
        { q: 'Is online couples therapy as effective as in person?', a: 'Studies so far find similar improvements in relationship satisfaction and wellbeing. The evidence base is still smaller than for in-person sessions, but it clearly supports video as an equivalent option.' },
        { q: 'Can we join from two different places?', a: 'Yes. In a long-distance relationship or while travelling, each of you can join from your own device. What matters is that you are both undisturbed.' },
        { q: 'What do we need for an online session?', a: 'A laptop or tablet with a camera, a stable internet connection and a quiet room where nobody can overhear.' },
        { q: 'When is online couples therapy not suitable?', a: 'When there is violence in the relationship, when one partner is afraid of the other, or during an acute crisis. Then safety and local help come first; in an emergency, call 112 in Cyprus and the EU.' },
      ],
      cta: {
        heading: 'Online couples therapy, evenings included',
        text: 'In English or German, from home, wherever you live. The intro call is free.',
        to: '/paartherapie-online',
        label: 'More about online couples therapy',
      },
      sources: [
        { label: 'Shadish & Baldwin (2003): Meta-analysis of MFT interventions. Journal of Marital and Family Therapy', url: 'https://doi.org/10.1111/j.1752-0606.2003.tb01694.x' },
        { label: 'de Boer et al. (2021): Videoconferencing psychotherapy for couples and families, a systematic review. Journal of Marital and Family Therapy', url: 'https://doi.org/10.1111/jmft.12518' },
        { label: 'Kysely et al. (2022): Couples therapy delivered through videoconferencing. Frontiers in Psychology', url: 'https://doi.org/10.3389/fpsyg.2021.773030' },
        { label: 'Bradford et al. (2024): Call me maybe? In-person vs. teletherapy outcomes among married couples. Psychotherapy Research', url: 'https://doi.org/10.1080/10503307.2023.2256465' },
        { label: 'Doss et al. (2016): A randomized controlled trial of the web-based OurRelationship program. Journal of Consulting and Clinical Psychology', url: 'https://doi.org/10.1037/ccp0000063' },
        { label: 'Kysely et al. (2020): Expectations and experiences of couples receiving therapy through videoconferencing. Frontiers in Psychology', url: 'https://doi.org/10.3389/fpsyg.2019.02992' },
      ],
    },
  },
  /* ------------------------------------------------------------------ 11. Rebuilding trust after betrayal */
  {
    slug: 'vertrauen-wieder-aufbauen',
    enSlug: 'rebuilding-trust-after-betrayal',
    published: '2026-12-13',
    updated: '2026-12-13',
    image: '/illustrations/rebuilding-trust.webp',
    de: {
      title: 'Vertrauen wieder aufbauen nach einem Vertrauensbruch: was Paaren wirklich hilft',
      metaTitle: 'Vertrauen wieder aufbauen nach Vertrauensbruch | Brandt',
      metaDesc: 'Nach Affäre, Lügen oder gebrochenen Versprechen: Wie Paare Vertrauen wieder aufbauen, was beide Seiten brauchen, typische Fehler und wie lange es dauert.',
      lead: 'Vertrauen lässt sich nach einem Vertrauensbruch wieder aufbauen, aber nicht durch Vergessen, sondern durch einen Prozess: volle Ehrlichkeit und Verantwortung der Person, die verletzt hat, echtes Eingehen auf den Schmerz der verletzten Person und über viele Monate verlässliches Verhalten. Studien zeigen, dass auch Paare nach einer Affäre in einer Paarberatung deutlich aufholen können.',
      readMin: 8,
      sections: [
        {
          h: 'Welche Arten von Vertrauensbruch gibt es?',
          p: [
            'Ein Vertrauensbruch ist alles, was die Grundannahme erschüttert, dass der andere auf deiner Seite steht und ehrlich zu dir ist. Das kann eine Affäre sein, aber auch vieles, das leiser daherkommt.',
          ],
          list: [
            { t: 'Affäre und emotionale Affäre', d: 'Sexuelle Untreue, aber auch eine enge, verheimlichte Beziehung zu jemand anderem, etwa über Chats oder Dating-Apps.' },
            { t: 'Geheimnisse und Lügen', d: 'Verschwiegene Kontakte, ein zweites Handy, eine Geschichte, die sich als erfunden herausstellt. Oft schmerzt die Lüge mehr als das, was verheimlicht wurde.' },
            { t: 'Geld', d: 'Heimliche Schulden, verdeckte Ausgaben, Entscheidungen über gemeinsames Geld ohne Absprache.' },
            { t: 'Gebrochene Versprechen', d: 'Wiederholt nicht einhalten, was zugesagt war: beim Trinken, bei der Arbeit, bei der Familie, bei der Rollenverteilung.' },
            { t: 'Langsame Erosion', d: 'Kein großer Knall, sondern viele Momente, in denen einer nicht da war, als es darauf ankam. Auch das kann Vertrauen tief beschädigen.' },
          ],
          after: [
            'Was all diese Formen verbindet: Es geht nicht nur um die Tat, sondern um die Frage dahinter. Bin ich bei dir sicher? Kann ich glauben, was du sagst?',
          ],
        },
        {
          h: 'Kann Vertrauen nach einer Affäre wirklich zurückkommen?',
          p: [
            'Ja, bei vielen Paaren. Eine Studie von Atkins und Kolleg*innen (2010) mit Daten aus Paarberatungsstellen im deutschsprachigen Raum verglich 145 Paare, bei denen Untreue ein Thema war, mit 385 Paaren, die aus anderen Gründen kamen. Die Paare nach einer Affäre starteten deutlich belasteter, verbesserten sich aber bis zum Ende der Beratung und noch sechs Monate danach weiter; bei der Nachbefragung unterschieden sie sich statistisch nicht mehr von den anderen Paaren.',
            'Kleinere Studien aus den USA weisen in eine ähnliche Richtung und zeigen einen wichtigen Unterschied: Paare, bei denen die Affäre offen auf dem Tisch lag, kamen besser voran als Paare, bei denen sie während der Beratung geheim blieb (Atkins und Kolleg*innen, 2005; Marín, Christensen und Atkins, 2014). Die Fallzahlen dort sind klein, die Richtung ist aber eindeutig: Ehrlichkeit ist die Grundlage.',
            'Nicht jedes Paar bleibt zusammen, und das muss auch nicht das einzige gute Ergebnis sein. Auch eine klare, respektvolle Entscheidung in die eine oder andere Richtung kann am Ende einer Paarberatung stehen.',
          ],
        },
        {
          h: 'Die drei Phasen: Aufarbeiten, Einstimmen, neu Verbinden',
          p: [
            'John und Julie Gottman beschreiben die Heilung nach einer Affäre in drei Phasen, auf Englisch „atone, attune, attach“. In eigenen Worten bedeutet das ungefähr Folgendes:',
          ],
          list: [
            { t: 'Aufarbeiten und Verantwortung übernehmen', d: 'Die Person, die verletzt hat, legt die Wahrheit offen, beendet den Kontakt zur Affäre und übernimmt Verantwortung, ohne zu relativieren. Die verletzte Person darf Fragen stellen, Wut und Trauer zeigen. Hier geht es um Ehrlichkeit, nicht um schnelle Versöhnung.' },
            { t: 'Einstimmen', d: 'Wenn der erste Schock nachlässt, schaut ihr gemeinsam darauf, was in der Beziehung schon vorher gefehlt hat: wo ihr aneinander vorbeigeredet, euch zurückgezogen oder Bedürfnisse nicht ausgesprochen habt. Das ist keine Rechtfertigung für den Vertrauensbruch, sondern die Grundlage, damit es nicht wieder passiert.' },
            { t: 'Neu verbinden', d: 'Erst wenn wieder genug Sicherheit da ist, geht es um Nähe, Zärtlichkeit und Sexualität. Ihr baut bewusst etwas Neues auf, statt zur alten Beziehung zurückzukehren.' },
          ],
          after: [
            'Die Phasen laufen nicht sauber nacheinander ab. Rückfälle in alten Schmerz sind normal, gerade an Jahrestagen oder durch Auslöser im Alltag.',
          ],
        },
        {
          h: 'Was die verletzte Seite braucht',
          p: [
            'Wer betrogen oder belogen wurde, braucht vor allem eines: die Erfahrung, dass der eigene Schmerz gesehen und ernst genommen wird, und zwar nicht einmal, sondern immer wieder.',
          ],
          list: [
            { t: 'Wahrheit statt Häppchen', d: 'Jede neue Enthüllung, die später herauskommt, reißt die Wunde wieder auf. Besser einmal ehrlich und vollständig als scheibchenweise.' },
            { t: 'Raum für Gefühle', d: 'Wut, Trauer, Misstrauen, Taubheit: Alles darf da sein, auch nach Wochen noch. Niemand muss „darüber hinweg“ sein, weil es der anderen Seite unangenehm wird.' },
            { t: 'Transparenz auf Zeit', d: 'Viele brauchen für eine Weile mehr Einblick, etwa Bescheid zu wissen, wo der andere ist. Das sollte freiwillig angeboten werden und nicht dauerhaft zu Kontrolle werden.' },
            { t: 'Eigene Stabilität', d: 'Freundinnen und Freunde, Schlaf, Bewegung, vielleicht eigene Unterstützung. Du musst nicht nur Teil des Paares sein, du bist auch du.' },
          ],
        },
        {
          h: 'Was die Person tun kann, die das Vertrauen gebrochen hat',
          p: [
            'Wer verletzt hat, kann Vertrauen nicht einfordern, sondern nur Stück für Stück neu verdienen. Das gelingt durch Ehrlichkeit, Geduld und Verlässlichkeit, nicht durch große Gesten.',
          ],
          list: [
            { t: 'Kontakt beenden', d: 'Bei einer Affäre den Kontakt klar und nachvollziehbar beenden. Halbe Lösungen verhindern jeden Neuanfang.' },
            { t: 'Verantwortung ohne Aber', d: '„Es tut mir leid, aber du warst ja auch ...“ ist keine Entschuldigung. Die Gründe gehören später auf den Tisch, nicht in die Entschuldigung.' },
            { t: 'Fragen aushalten', d: 'Auch die zehnte Frage ruhig beantworten, ohne genervt zu reagieren. Jede gelassene Antwort ist ein kleiner Baustein von Sicherheit.' },
            { t: 'Verlässlich sein', d: 'Ankündigen, was du tust, und tun, was du ankündigst. Vertrauen wächst aus vielen kleinen eingehaltenen Zusagen.' },
            { t: 'Die Scham tragen, ohne zu versinken', d: 'Wer in Selbstvorwürfen versinkt, ist für den anderen nicht mehr erreichbar. Es geht darum, beim Schmerz des anderen zu bleiben, nicht beim eigenen.' },
          ],
          link: { label: 'Kurs: Vertrauen wieder aufbauen', to: '/courses/rebuilding-trust' },
        },
        {
          h: 'Typische Fehler und wie lange es realistisch dauert',
          p: [
            'Die häufigsten Fehler entstehen aus dem verständlichen Wunsch, dass der Schmerz endlich aufhört. Gerade das verlängert ihn oft.',
          ],
          list: [
            { t: 'Zu schnell vergeben', d: 'Eine Versöhnung nach wenigen Tagen fühlt sich erleichternd an, aber der Schmerz kommt später zurück, oft heftiger. Vergebung ist eher das Ende des Weges als sein Anfang.' },
            { t: 'Verhörschleifen', d: 'Immer dieselben Fragen, immer neue Details, Nacht für Nacht. Fragen sind wichtig, doch irgendwann helfen feste Gesprächszeiten mehr als Endlos-Verhöre.' },
            { t: 'Das Thema verbieten', d: '„Wir reden jetzt nicht mehr darüber“ wirkt nur wie Ruhe. Was nicht besprochen werden darf, sucht sich andere Wege.' },
            { t: 'Schuld umverteilen', d: 'Probleme in der Beziehung dürfen später angeschaut werden, aber nicht als Begründung für den Vertrauensbruch.' },
          ],
          after: [
            'Wie lange dauert es? In der Praxis eher viele Monate bis zu ein, zwei Jahren als ein paar Wochen, bis sich Vertrauen wieder selbstverständlich anfühlt. Wichtiger als die Zeit ist die Richtung: Werden die schlechten Tage seltener und die Gespräche ruhiger, seid ihr auf einem guten Weg.',
          ],
        },
        {
          h: 'Wann Unterstützung hilft',
          p: [
            'Wenn ihr euch in Verhören oder im Schweigen festfahrt, wenn die Wut nicht weniger wird oder ihr nicht wisst, ob ihr bleiben wollt, hilft ein Gegenüber, das beide Seiten hört und euch durch die Phasen führt. Wenn Eifersucht in Kontrolle, Drohungen oder Gewalt umschlägt, braucht es andere Hilfe: In Deutschland erreichst du das Hilfetelefon Gewalt gegen Frauen unter 116 016, im Notfall den Notruf 112.',
            'Ich begleite Paare und Einzelne auf Deutsch und Englisch, online per Video, auch abends, und persönlich in Paphos auf Zypern. Ich arbeite mit der Gottman-Methode und Ansätzen aus der Sexualtherapie; meine Arbeit ist strukturiertes Beziehungscoaching, ohne Diagnosen und ohne Behandlung psychischer Erkrankungen. Das Kennenlernen ist kostenlos.',
          ],
          link: { label: 'Paartherapie nach der Gottman-Methode', to: '/paartherapie-gottman-methode' },
        },
      ],
      faq: [
        { q: 'Kann man nach einer Affäre wieder vertrauen?', a: 'Ja, viele Paare schaffen das. Studien zeigen, dass Paare nach einer Affäre in einer Paarberatung deutlich aufholen können, vor allem wenn die Affäre offen auf dem Tisch liegt.' },
        { q: 'Wie lange dauert es, Vertrauen wieder aufzubauen?', a: 'Meist eher viele Monate bis zu ein, zwei Jahren als Wochen. Entscheidend ist, dass die schlechten Tage seltener werden.' },
        { q: 'Soll ich alle Details der Affäre wissen wollen?', a: 'Ehrliche Antworten auf deine Fragen sind wichtig. Sehr bildhafte Einzelheiten helfen dagegen selten und können sich festsetzen; Fragen nach dem Warum und dem Wie-konnte-es-passieren tragen meist weiter.' },
        { q: 'Was tun, wenn ich das Vertrauen gebrochen habe?', a: 'Volle Ehrlichkeit, Kontakt beenden, Verantwortung ohne Aber übernehmen und über lange Zeit verlässlich sein. Vertrauen lässt sich nicht einfordern, nur neu verdienen.' },
      ],
      cta: {
        heading: 'Vertrauen Schritt für Schritt zurückgewinnen',
        text: 'Begleitung für beide Seiten, online auf Deutsch oder Englisch oder persönlich in Paphos. Das Kennenlerngespräch ist kostenlos.',
        to: '/courses/rebuilding-trust',
        label: 'Zum Kurs Vertrauen wieder aufbauen',
      },
      sources: [
        { label: 'Atkins et al. (2010): Outcomes of couples with infidelity in a community-based sample of couple therapy. Journal of Family Psychology', url: 'https://doi.org/10.1037/a0018789' },
        { label: 'Atkins et al. (2005): Infidelity and behavioral couple therapy, optimism in the face of betrayal. Journal of Consulting and Clinical Psychology', url: 'https://doi.org/10.1037/0022-006X.73.1.144' },
        { label: 'Marín, Christensen & Atkins (2014): Infidelity and behavioral couple therapy, relationship outcomes over 5 years. Couple and Family Psychology', url: 'https://doi.org/10.1037/cfp0000012' },
        { label: 'The Gottman Institute: Can a Relationship Survive an Affair?', url: 'https://www.gottman.com/blog/can-a-relationship-survive-an-affair/' },
      ],
    },
    en: {
      title: 'Rebuilding trust after betrayal: what really helps couples',
      metaTitle: 'Rebuilding Trust After Betrayal or Cheating | Brandt',
      metaDesc: 'After an affair, lies or broken promises: how couples rebuild trust, what each partner needs, common mistakes and how long recovery realistically takes.',
      lead: 'Trust can be rebuilt after betrayal, not by forgetting but through a process: full honesty and responsibility from the partner who broke trust, real attention to the hurt partner\'s pain, and many months of reliable behaviour. Research shows that couples recovering from an affair can catch up considerably in couples counselling.',
      readMin: 8,
      sections: [
        {
          h: 'What kinds of betrayal are there?',
          p: [
            'A breach of trust is anything that shakes the basic assumption that your partner is on your side and honest with you. That can be an affair, but also many quieter things.',
          ],
          list: [
            { t: 'Affairs and emotional affairs', d: 'Sexual infidelity, but also a close, hidden connection with someone else, for example through chats or dating apps.' },
            { t: 'Secrets and lies', d: 'Hidden contacts, a second phone, a story that turns out to be made up. Often the lie hurts more than what was hidden.' },
            { t: 'Money', d: 'Secret debts, concealed spending, decisions about shared money without agreement.' },
            { t: 'Broken promises', d: 'Repeatedly not doing what was agreed: around drinking, work, family or how responsibilities are shared.' },
            { t: 'Slow erosion', d: 'No single blow-up, but many moments when one partner was not there when it mattered. That too can damage trust deeply.' },
          ],
          after: [
            'What all of these share: it is not only about the act, but about the question behind it. Am I safe with you? Can I believe what you say?',
          ],
        },
        {
          h: 'Can trust really come back after an affair?',
          p: [
            'Yes, for many couples. A study by Atkins and colleagues (2010) using data from couples counselling services in German-speaking countries compared 145 couples for whom infidelity was an issue with 385 couples who came for other reasons. Couples dealing with an affair started out considerably more distressed, but kept improving through the end of counselling and for six months afterwards; at follow-up they were statistically indistinguishable from the other couples.',
            'Smaller US studies point in a similar direction and highlight one important difference: couples whose affair was out in the open did better than couples where it stayed secret during therapy (Atkins and colleagues, 2005; Marín, Christensen and Atkins, 2014). The numbers in those studies are small, but the direction is clear: honesty is the foundation.',
            'Not every couple stays together, and that does not have to be the only good outcome. A clear, respectful decision in either direction can also come out of counselling.',
          ],
        },
        {
          h: 'The three phases: atone, attune, attach',
          p: [
            'John and Julie Gottman describe recovery from an affair in three phases: atone, attune and attach. In plain terms, this means roughly the following:',
          ],
          list: [
            { t: 'Atone: honesty and responsibility', d: 'The partner who broke trust tells the truth, ends contact with the affair partner and takes responsibility without minimising. The hurt partner is allowed to ask questions and to show anger and grief. This phase is about honesty, not quick reconciliation.' },
            { t: 'Attune: understanding what was missing', d: 'Once the first shock eases, you look together at what was already missing in the relationship: where you talked past each other, withdrew or left needs unspoken. This does not justify the betrayal; it lays the groundwork so it does not happen again.' },
            { t: 'Attach: building something new', d: 'Only when there is enough safety again does the focus turn to closeness, affection and sex. You deliberately build something new rather than going back to the old relationship.' },
          ],
          after: [
            'The phases do not run neatly one after another. Falling back into old pain is normal, especially around anniversaries or everyday triggers.',
          ],
        },
        {
          h: 'What the hurt partner needs',
          p: [
            'If you have been cheated on or lied to, what you need most is the experience that your pain is seen and taken seriously, not once but again and again.',
          ],
          list: [
            { t: 'The truth, not drip-feeding', d: 'Every new revelation that comes out later reopens the wound. One honest, complete account is better than the truth in instalments.' },
            { t: 'Room for feelings', d: 'Anger, grief, suspicion, numbness: all of it is allowed, even weeks later. Nobody has to be "over it" because it makes the other person uncomfortable.' },
            { t: 'Temporary transparency', d: 'Many people need more openness for a while, such as knowing where the other person is. It works best when offered voluntarily, and it should not turn into permanent control.' },
            { t: 'Your own stability', d: 'Friends, sleep, movement, perhaps support of your own. You are not only half of a couple; you are also you.' },
          ],
        },
        {
          h: 'What the partner who broke trust can do',
          p: [
            'If you caused the hurt, you cannot demand trust; you can only earn it back, bit by bit. That happens through honesty, patience and reliability, not grand gestures.',
          ],
          list: [
            { t: 'End the contact', d: 'With an affair, end contact clearly and in a way your partner can see. Half-measures block any fresh start.' },
            { t: 'Responsibility without a "but"', d: '"I\'m sorry, but you were also ..." is not an apology. The reasons belong on the table later, not inside the apology.' },
            { t: 'Stay with the questions', d: 'Answer even the tenth question calmly, without irritation. Every calm answer is a small building block of safety.' },
            { t: 'Be reliable', d: 'Say what you will do, and do what you said. Trust grows from many small kept promises.' },
            { t: 'Carry the shame without drowning in it', d: 'If you sink into self-blame, your partner can no longer reach you. The task is to stay with their pain, not your own.' },
          ],
          link: { label: 'Course: Rebuilding Trust', to: '/courses/rebuilding-trust' },
        },
        {
          h: 'Common mistakes, and how long it realistically takes',
          p: [
            'The most common mistakes come from the understandable wish for the pain to finally stop. That very wish often makes it last longer.',
          ],
          list: [
            { t: 'Forgiving too fast', d: 'Making up after a few days brings relief, but the pain comes back later, often harder. Forgiveness is more the end of the road than its beginning.' },
            { t: 'Interrogation loops', d: 'The same questions, ever more details, night after night. Questions matter, but at some point agreed times to talk help more than endless interrogations.' },
            { t: 'Banning the topic', d: '"We are not talking about this any more" only looks like calm. What cannot be spoken about finds other ways out.' },
            { t: 'Shifting the blame', d: 'Problems in the relationship can be looked at later, but not as a justification for the betrayal.' },
          ],
          after: [
            'How long does it take? In practice, more like many months up to a year or two than a few weeks before trust feels natural again. More important than the time is the direction: if the bad days become rarer and your conversations calmer, you are on a good path.',
          ],
        },
        {
          h: 'When support helps',
          p: [
            'If you get stuck in interrogations or silence, if the anger is not easing or you do not know whether you want to stay, it helps to have someone who hears both sides and guides you through the phases. If jealousy turns into control, threats or violence, you need a different kind of help: contact local support services, and in an emergency call 112 in Cyprus and the EU.',
            'I work with couples and individuals in English and German, online by video, evenings included, and in person in Paphos, Cyprus. I use the Gottman Method and approaches from sex therapy; my work is structured relationship coaching, without diagnoses and without treatment of mental illness. The intro call is free.',
          ],
          link: { label: 'Gottman Method couples therapy', to: '/paartherapie-gottman-methode' },
        },
      ],
      faq: [
        { q: 'Can you trust again after an affair?', a: 'Yes, many couples manage it. Research shows that couples recovering from an affair can catch up considerably in couples counselling, especially when the affair is out in the open.' },
        { q: 'How long does it take to rebuild trust?', a: 'Usually more like many months up to a year or two than weeks. What matters is that the bad days become rarer.' },
        { q: 'Should I want to know every detail of the affair?', a: 'Honest answers to your questions matter. Very graphic details rarely help and can stick; questions about why and how it could happen usually take you further.' },
        { q: 'What should I do if I broke the trust?', a: 'Be fully honest, end the contact, take responsibility without a "but" and be reliable over a long time. Trust cannot be demanded, only earned back.' },
      ],
      cta: {
        heading: 'Winning back trust, step by step',
        text: 'Support for both partners, online in English or German or in person in Paphos. The intro call is free.',
        to: '/courses/rebuilding-trust',
        label: 'Go to the Rebuilding Trust course',
      },
      sources: [
        { label: 'Atkins et al. (2010): Outcomes of couples with infidelity in a community-based sample of couple therapy. Journal of Family Psychology', url: 'https://doi.org/10.1037/a0018789' },
        { label: 'Atkins et al. (2005): Infidelity and behavioral couple therapy, optimism in the face of betrayal. Journal of Consulting and Clinical Psychology', url: 'https://doi.org/10.1037/0022-006X.73.1.144' },
        { label: 'Marín, Christensen & Atkins (2014): Infidelity and behavioral couple therapy, relationship outcomes over 5 years. Couple and Family Psychology', url: 'https://doi.org/10.1037/cfp0000012' },
        { label: 'The Gottman Institute: Can a Relationship Survive an Affair?', url: 'https://www.gottman.com/blog/can-a-relationship-survive-an-affair/' },
      ],
    },
  },
  /* ------------------------------------------------------------------ 12. Same argument over and over */
  {
    slug: 'immer-derselbe-streit',
    enSlug: 'same-argument-over-and-over',
    published: '2026-12-13',
    updated: '2026-12-13',
    image: '/illustrations/beneath-the-argument.webp',
    de: {
      title: 'Immer derselbe Streit: warum Konflikte eskalieren und was wirklich hilft',
      metaTitle: 'Immer derselbe Streit? Was wirklich hilft | Brandt',
      metaDesc: 'Immer der gleiche Streit? Warum sich Konflikte wiederholen, was darunter liegt und wie ihr den nächsten Streit anders führt. In 7 Schritten.',
      lead: 'Wenn ihr immer wieder über dasselbe streitet, geht es meist um ein Dauerthema, das aus unterschiedlichen Persönlichkeiten und Bedürfnissen entsteht und sich nicht endgültig lösen lässt; nach der Gottman-Forschung betrifft das etwa zwei Drittel aller Paarkonflikte. Was hilft, ist deshalb nicht, den Streit zu gewinnen, sondern das Bedürfnis dahinter zu verstehen, sanft zu beginnen, bei Überflutung eine Pause von mindestens 20 Minuten zu machen und Reparaturversuche anzunehmen.',
      readMin: 8,
      sections: [
        {
          h: 'Warum streiten wir immer wieder über dasselbe?',
          p: [
            'Die meisten wiederkehrenden Streits drehen sich nicht um ein Problem, das ihr nur noch nicht gelöst habt, sondern um ein Dauerthema. John und Julie Gottman unterscheiden lösbare Probleme von solchen, die aus stabilen Unterschieden zwischen zwei Menschen entstehen: wie ordentlich, wie gesellig, wie sparsam, wie nah oder wie unabhängig jemand sein möchte. Nach ihrer Forschung gehören etwa zwei Drittel aller Paarkonflikte zu dieser zweiten Gruppe.',
            'Lösbare Probleme sind eher praktisch und an eine Situation gebunden, etwa wer am Samstag die Kinder zum Sport bringt. Sie lassen sich mit einem klaren Kompromiss erledigen, sobald ihr ruhig darüber sprecht.',
            'Dass so viele Konflikte bleiben, klingt entmutigend, ist aber eine Entlastung. Auch glückliche Paare haben Dauerthemen. Der Unterschied liegt darin, wie sie darüber sprechen: mit Humor, Neugier und der Bereitschaft, sich ein Stück entgegenzukommen. Ein festgefahrenes Dauerthema erkennt ihr daran, dass das Gespräch jedes Mal gleich verläuft, ihr euch danach einsamer fühlt als vorher und die Positionen härter werden.',
          ],
        },
        {
          h: 'Was liegt unter dem Streit?',
          p: [
            'Hinter fast jeder festgefahrenen Position steht ein Bedürfnis oder ein Lebenstraum, der dem anderen oft gar nicht bewusst ist. Wer beim Geld auf jeden Euro achtet, sucht vielleicht Sicherheit, weil es früher zu Hause knapp war. Wer gern spontan ausgibt, verteidigt vielleicht ein Stück Freiheit und Lebensfreude. Solange ihr nur über die Positionen streitet, fühlt sich jedes Nachgeben an, als würde man sich selbst verraten.',
            'Nach John und Julie Gottman sitzt ein Paar genau dann fest, wenn ein Kompromiss etwas Wesentliches zu bedrohen scheint. Der Weg heraus führt über Neugier. Statt zu klären, wer recht hat, fragt ihr nach der Geschichte hinter der Haltung:',
          ],
          list: [
            { t: 'Was bedeutet dir das wirklich?', d: 'Fragt nach dem Wert hinter der Forderung, nicht nach weiteren Argumenten.' },
            { t: 'Woher kennst du das?', d: 'Viele Bedürfnisse haben eine Geschichte, aus der Herkunftsfamilie oder aus früheren Beziehungen.' },
            { t: 'Wovor hast du Angst, wenn wir es anders machen?', d: 'Wer die Befürchtung des anderen kennt, findet leichter einen Kompromiss, der sie ernst nimmt.' },
            { t: 'Was wäre ein erster kleiner Schritt für dich?', d: 'Nicht die ganze Lösung, sondern ein Bereich, in dem ihr euch entgegenkommen könnt.' },
          ],
          after: [
            'Ziel ist nicht, dass einer seinen Traum aufgibt, sondern dass ihr einen Rahmen findet, in dem beide Platz haben.',
          ],
          link: { label: 'Kurs: Unter dem Streit', to: '/courses/beneath-the-argument' },
        },
        {
          h: 'Wie ein Streit beginnt, so endet er oft auch',
          p: [
            'Die ersten Sätze eines Konfliktgesprächs haben enorme Wirkung. In einer Studie von Sybil Carrère und John Gottman mit 124 frisch verheirateten Paaren ließ sich schon aus den ersten drei Minuten eines Konfliktgesprächs vorhersagen, welche Paare sich in den folgenden sechs Jahren trennten. Beginnt ein Gespräch mit einem Vorwurf, mit Sarkasmus oder einem Angriff auf die Person, spricht die Gottman-Forschung von einem harten Einstieg, und das Gespräch kippt danach meist ins Negative.',
            'Ein sanfter Einstieg beschreibt dagegen die Situation statt den Charakter des anderen, spricht von dir selbst und endet mit einem konkreten Wunsch. Das ist kein Weichspülen: Du darfst klar sagen, was dich stört, nur eben ohne Anklage.',
          ],
          list: [
            { t: 'Harter Einstieg', d: '„Du denkst echt nie an andere, schon wieder liegt dein Zeug überall herum.“' },
            { t: 'Sanfter Einstieg', d: '„Ich bin heute total erschöpft, und der volle Flur stresst mich gerade. Kannst du deine Sachen bis heute Abend wegräumen?“' },
          ],
          after: [
            'Die Formel dahinter: Ich fühle ..., weil ..., und ich wünsche mir ... Das fühlt sich anfangs ungewohnt an. Mit etwas Übung wird daraus eine Sprache, in der ihr auch heikle Themen ansprechen könnt, ohne dass der andere sofort in die Verteidigung geht.',
          ],
          link: { label: 'Kurs: Sag, was du brauchst', to: '/courses/say-what-you-need' },
        },
        {
          h: 'Wenn der Körper übernimmt: Überflutung erkennen',
          p: [
            'Viele Streits eskalieren, weil einer oder beide körperlich überflutet sind. Gottman nennt das Flooding: Der Puls steigt, Stresshormone werden ausgeschüttet, der Körper schaltet auf Kampf oder Flucht. In diesem Zustand hört man schlechter zu, versteht Humor nicht mehr und denkt eher an alte Kränkungen als an das, was der andere gerade sagt.',
            'Typische Anzeichen sind Herzklopfen, ein heißer Kopf, flacher Atem, Tunnelblick oder der dringende Wunsch, lauter zu werden oder den Raum zu verlassen. Dann hilft kein weiteres Argument, sondern nur eine echte Pause.',
          ],
          list: [
            { t: 'Pause ankündigen', d: 'Sagt, dass ihr eine Pause braucht und wann ihr zurückkommt, zum Beispiel: „Ich bin gerade zu aufgewühlt. Lass uns in einer halben Stunde weiterreden.“ Wer einfach geht, löst beim anderen oft Panik aus.' },
            { t: 'Mindestens 20 Minuten', d: 'So lange braucht der Körper ungefähr, um sich wirklich zu beruhigen. Fünf Minuten am Fenster reichen meist nicht.' },
            { t: 'Wirklich abschalten', d: 'Geht spazieren, atmet langsam aus, hört Musik. Wer in der Pause innerlich weiter Argumente sammelt, bleibt im Alarmzustand.' },
            { t: 'Zurückkommen', d: 'Die Pause ist kein Ende des Gesprächs. Dass ihr verlässlich zurückkommt, schafft Vertrauen.' },
          ],
        },
        {
          h: 'Reparaturversuche: kleine Gesten, die einen Streit retten',
          p: [
            'Ein Reparaturversuch ist jede kleine Geste, mit der jemand mitten im Streit die Eskalation bremst: ein Lachen, eine Entschuldigung, eine Hand auf dem Arm. Nach der Gottman-Forschung streiten stabile Paare nicht seltener als andere, aber sie reparieren früher, und vor allem nehmen sie die Reparaturversuche des anderen an.',
            'Genau daran hakt es in festgefahrenen Beziehungen. Ist die Grundstimmung negativ, wird selbst ein freundlicher Satz als Taktik gehört. Deshalb lohnt es sich, Reparatursätze bewusst zu vereinbaren, zum Beispiel diese:',
          ],
          list: [
            { t: '„Können wir noch mal von vorn anfangen?“', d: 'Ein Neustart, ohne dass jemand verlieren muss.' },
            { t: '„Da hast du recht, dieser Teil stimmt.“', d: 'Kleine Zustimmung senkt die Spannung oft sofort.' },
            { t: '„Ich merke, ich werde laut. Entschuldige.“', d: 'Verantwortung für den eigenen Ton, nicht für das ganze Thema.' },
            { t: '„Ich will nicht gegen dich kämpfen.“', d: 'Erinnert beide daran, dass ihr auf derselben Seite steht.' },
          ],
          after: [
            'Auch ein Codewort, auf das ihr euch in ruhigen Zeiten einigt, kann helfen. Wer es sagt, zeigt: Ich will nicht gewinnen, ich will uns schützen.',
          ],
        },
        {
          h: 'Schritt für Schritt: So führt ihr den nächsten Streit anders',
          p: [
            'Wenn das Dauerthema das nächste Mal auftaucht, probiert diesen Ablauf aus. Er funktioniert am besten, wenn ihr ihn vorher gemeinsam in Ruhe lest und euch darauf einigt.',
          ],
          list: [
            { t: 'Den richtigen Moment wählen', d: 'Nicht zwischen Tür und Angel, nicht hungrig, nicht nach Mitternacht. Fragt: „Hast du gerade Kopf für ein schwieriges Thema?“' },
            { t: 'Sanft beginnen', d: 'Ich-Satz, konkrete Situation, konkreter Wunsch. Kein „immer“, kein „nie“.' },
            { t: 'Erst verstehen, dann lösen', d: 'Eine Person spricht, die andere fasst zusammen, was sie gehört hat, bevor sie selbst antwortet. Dann wechselt ihr.' },
            { t: 'Nach dem Bedürfnis fragen', d: 'Was bedeutet dir das? Was steckt dahinter? Hört zu, ohne gleich zu widersprechen.' },
            { t: 'Auf den Körper achten', d: 'Wenn einer überflutet ist: Pause von mindestens 20 Minuten, mit fester Zeit für die Rückkehr.' },
            { t: 'Einen vorläufigen Kompromiss suchen', d: 'Klärt, was für jeden unverhandelbar ist und wo ihr flexibel seid. Vereinbart einen Versuch für ein paar Wochen, nicht eine Lösung für immer.' },
            { t: 'Gut abschließen', d: 'Sagt einander, was am Gespräch gut war, auch wenn es nicht perfekt lief.' },
          ],
        },
        {
          h: 'Wann Unterstützung hilft',
          p: [
            'Wenn ihr euch bei einem Thema seit Monaten im Kreis dreht, Streits regelmäßig in Verletzungen enden, einer sich innerlich zurückzieht oder ihr wichtige Themen gar nicht mehr ansprecht, ist ein Gegenüber von außen sinnvoll. In der Begleitung wird sichtbar, was ihr mitten im Streit nicht sehen könnt: das Muster zwischen euch und die Bedürfnisse darunter.',
            'Wenn Streits in Drohungen, Einschüchterung oder körperliche Gewalt übergehen, ist das kein Kommunikationsproblem, und gemeinsame Paargespräche sind dann nicht der richtige erste Schritt. Hol dir Schutz und Unterstützung, in Deutschland zum Beispiel beim Hilfetelefon Gewalt gegen Frauen unter 116 016. Im Notfall: 112.',
            'Ich begleite Paare und Einzelne auf Deutsch und Englisch, online per Video, auch abends, und persönlich in Paphos auf Zypern. Ich arbeite mit der Gottman-Methode und Ansätzen aus der Sexualtherapie; meine Arbeit ist strukturiertes Beziehungscoaching, ohne Diagnosen und ohne Behandlung psychischer Erkrankungen. Das Kennenlernen ist kostenlos.',
          ],
          link: { label: 'Paartherapie nach der Gottman-Methode', to: '/paartherapie-gottman-methode' },
        },
      ],
      faq: [
        { q: 'Ist es normal, immer über dasselbe zu streiten?', a: 'Ja. Nach der Gottman-Forschung sind etwa zwei Drittel aller Paarkonflikte Dauerthemen, die aus unterschiedlichen Persönlichkeiten entstehen. Entscheidend ist, ob ihr darüber im Gespräch bleiben könnt, ohne euch jedes Mal zu verletzen.' },
        { q: 'Was tun, wenn ein Streit eskaliert?', a: 'Macht eine angekündigte Pause von mindestens 20 Minuten, in der ihr euch wirklich beruhigt, und vereinbart, wann ihr weiterredet.' },
        { q: 'Wie fange ich ein schwieriges Gespräch am besten an?', a: 'Mit einem sanften Einstieg: Beschreibe die Situation, sag, wie es dir damit geht, und formuliere einen konkreten Wunsch, ohne die Person anzugreifen.' },
        { q: 'Sollten wir uns trennen, wenn wir ein Problem nie lösen?', a: 'Nicht unbedingt. Viele zufriedene Paare leben gut mit Dauerthemen. Schwierig wird es, wenn jedes Gespräch in Verachtung oder Rückzug endet; dann lohnt sich Unterstützung von außen.' },
      ],
      cta: {
        heading: 'Raus aus der Streitschleife',
        text: 'Gemeinsam schauen wir, was unter eurem Dauerstreit liegt, online auf Deutsch oder Englisch, auch abends, oder persönlich in Paphos. Das Kennenlernen ist kostenlos.',
        to: '/paartherapie-online',
        label: 'Mehr über Paartherapie online',
      },
      sources: [
        { label: 'The Gottman Institute: Managing Conflict, Solvable vs. Perpetual Problems', url: 'https://www.gottman.com/blog/managing-conflict-solvable-vs-perpetual/' },
        { label: 'Carrère & Gottman (1999): Predicting divorce among newlyweds from the first three minutes of a marital conflict discussion. Family Process', url: 'https://doi.org/10.1111/j.1545-5300.1999.00293.x' },
        { label: 'The Gottman Institute: The 6 Things That Predict Divorce', url: 'https://www.gottman.com/blog/the-6-things-that-predict-divorce/' },
        { label: 'The Gottman Institute: Physiological Self-Soothing', url: 'https://www.gottman.com/blog/weekend-homework-assignment-physiological-self-soothing/' },
        { label: 'The Gottman Institute: Repair Attempts', url: 'https://www.gottman.com/blog/repair-attempts-the-secret-weapon-of-emotionally-intelligent-couples/' },
      ],
    },
    en: {
      title: 'The same argument over and over: why conflicts escalate and what really helps',
      metaTitle: 'Same Argument Over and Over? What Helps | Brandt',
      metaDesc: 'Having the same fight over and over? Why couples keep repeating the same argument, what lies beneath it and how to handle the next one differently.',
      lead: 'If you keep having the same argument, it is usually about a perpetual problem: one that grows out of different personalities and needs and will never be solved once and for all. According to Gottman research, about two thirds of couple conflicts are like this, so what helps is not winning, but understanding the need underneath, starting gently, taking a break of at least 20 minutes when you are flooded and accepting each other\'s repair attempts.',
      readMin: 8,
      sections: [
        {
          h: 'Why do we keep having the same fight?',
          p: [
            'Most recurring arguments are not about a problem you simply have not solved yet, but about a perpetual one. John and Julie Gottman distinguish solvable problems from those rooted in lasting differences between two people: how tidy, sociable, careful with money, close or independent each of you wants to be. According to their research, about two thirds of couple conflicts fall into this second group.',
            'Solvable problems tend to be practical and tied to a situation, such as who takes the kids to football on Saturday. Once you talk about them calmly, a clear compromise usually settles them.',
            'That so many conflicts stay may sound discouraging, but it is actually a relief. Happy couples have perpetual problems too. The difference lies in how they talk about them: with humour, curiosity and a willingness to meet each other part of the way. You can tell a perpetual problem has become gridlocked when the conversation always runs the same course, you feel lonelier afterwards and your positions keep hardening.',
          ],
        },
        {
          h: 'What lies beneath the argument?',
          p: [
            'Behind almost every entrenched position there is a need or a life dream that the other person is often not even aware of. Someone who watches every penny may be looking for security because money was tight growing up. Someone who likes to spend spontaneously may be defending a sense of freedom and joy. As long as you only argue about positions, every concession feels like betraying yourself.',
            'In the work of John and Julie Gottman, a couple is gridlocked when a compromise seems to threaten something essential. The way out is curiosity. Instead of settling who is right, ask about the story behind the stance:',
          ],
          list: [
            { t: 'What does this really mean to you?', d: 'Ask about the value behind the demand, not for more arguments.' },
            { t: 'Where does this come from for you?', d: 'Many needs have a history, in the family you grew up in or in earlier relationships.' },
            { t: 'What are you afraid of if we do it differently?', d: 'Knowing your partner\'s fear makes it easier to find a compromise that takes it seriously.' },
            { t: 'What would be a small first step for you?', d: 'Not the whole solution, just one area where you can meet each other.' },
          ],
          after: [
            'The goal is not for one of you to give up a dream, but to find a frame with room for both.',
          ],
          link: { label: 'Course: Beneath the argument', to: '/courses/beneath-the-argument' },
        },
        {
          h: 'How an argument starts is often how it ends',
          p: [
            'The first sentences of a conflict conversation carry enormous weight. In a study of 124 newlywed couples, Sybil Carrère and John Gottman found that the first three minutes of a conflict conversation predicted which couples would separate within six years. If a conversation opens with blame, sarcasm or an attack on the person, Gottman research calls it a harsh start-up, and the conversation usually turns negative from there.',
            'A gentle start-up describes the situation rather than the other person\'s character, speaks about yourself and ends with a concrete request. This is not about watering things down: you can say clearly what bothers you, just without accusation.',
          ],
          list: [
            { t: 'Harsh start-up', d: '"You never think about anyone else, your stuff is all over the place again."' },
            { t: 'Gentle start-up', d: '"I am completely worn out today and the cluttered hallway is stressing me. Could you put your things away by this evening?"' },
          ],
          after: [
            'The pattern behind it: I feel ..., because ..., and I would like ... It feels awkward at first. With a little practice it becomes a way of talking that lets you raise sensitive topics without your partner going straight on the defensive.',
          ],
          link: { label: 'Course: Say what you need', to: '/courses/say-what-you-need' },
        },
        {
          h: 'When your body takes over: recognising flooding',
          p: [
            'Many arguments escalate because one or both of you are physically flooded. Gottman calls this flooding: your heart rate rises, stress hormones are released, your body switches to fight or flight. In this state you listen less well, stop picking up on humour and think of old hurts rather than what your partner is actually saying.',
            'Typical signs are a pounding heart, a hot face, shallow breathing, tunnel vision or an urgent need to raise your voice or leave the room. At that point another argument will not help, only a real break will.',
          ],
          list: [
            { t: 'Announce the break', d: 'Say that you need a pause and when you will come back, for example: "I am too wound up right now. Let us carry on in half an hour." Simply walking out often leaves the other person panicking.' },
            { t: 'At least 20 minutes', d: 'That is roughly how long your body needs to calm down properly. Five minutes at the window is usually not enough.' },
            { t: 'Actually switch off', d: 'Go for a walk, breathe out slowly, listen to music. If you spend the break rehearsing your case, you stay on high alert.' },
            { t: 'Come back', d: 'The break is not the end of the conversation. Reliably coming back is what builds trust.' },
          ],
        },
        {
          h: 'Repair attempts: small gestures that save an argument',
          p: [
            'A repair attempt is any small gesture that slows down escalation in the middle of a fight: a laugh, an apology, a hand on the arm. Gottman research shows that stable couples do not argue less than others, but they repair earlier, and above all they accept each other\'s repair attempts.',
            'This is exactly where stuck relationships struggle. When the overall mood is negative, even a kind sentence is heard as a tactic. That is why it helps to agree on repair phrases deliberately, for example:',
          ],
          list: [
            { t: '"Can we start again?"', d: 'A fresh start without anyone having to lose.' },
            { t: '"You are right, that part is true."', d: 'A small agreement often lowers the tension straight away.' },
            { t: '"I can hear myself getting loud. Sorry."', d: 'Taking responsibility for your tone, not for the whole issue.' },
            { t: '"I do not want to fight against you."', d: 'Reminds you both that you are on the same side.' },
          ],
          after: [
            'A code word you agree on in calm times can help too. Whoever says it is signalling: I do not want to win, I want to protect us.',
          ],
        },
        {
          h: 'Step by step: handling the next argument differently',
          p: [
            'The next time the perpetual issue comes up, try this sequence. It works best if you read it through together beforehand and agree to it.',
          ],
          list: [
            { t: 'Choose the right moment', d: 'Not in passing, not hungry, not after midnight. Ask: "Do you have the headspace for something difficult right now?"' },
            { t: 'Start gently', d: 'An I-statement, a concrete situation, a concrete request. No "always", no "never".' },
            { t: 'Understand first, solve later', d: 'One person speaks, the other sums up what they heard before replying. Then swap.' },
            { t: 'Ask about the need', d: 'What does this mean to you? What is behind it? Listen without contradicting straight away.' },
            { t: 'Watch your body', d: 'If one of you is flooded: a break of at least 20 minutes, with a set time to come back.' },
            { t: 'Look for a temporary compromise', d: 'Clarify what is non-negotiable for each of you and where you can be flexible. Agree on a trial for a few weeks, not a solution for ever.' },
            { t: 'End well', d: 'Tell each other what went well in the conversation, even if it was not perfect.' },
          ],
        },
        {
          h: 'When support helps',
          p: [
            'If you have been going round in circles on one issue for months, if arguments regularly end in hurt, if one of you withdraws or you no longer raise important topics at all, an outside perspective makes sense. In counselling you get to see what you cannot see in the middle of a fight: the pattern between you and the needs underneath.',
            'If arguments turn into threats, intimidation or physical violence, that is not a communication problem, and joint couple sessions are not the right first step. Please seek protection and support from a local support service, and in an emergency call your local emergency number (112 in Cyprus and the EU).',
            'I work with couples and individuals in English and German, online by video, evenings included, and in person in Paphos, Cyprus. I use the Gottman Method and approaches from sex therapy; my work is structured relationship coaching, without diagnoses and without treatment of mental illness. The intro call is free.',
          ],
          link: { label: 'Gottman Method couples therapy', to: '/paartherapie-gottman-methode' },
        },
      ],
      faq: [
        { q: 'Is it normal to keep having the same argument?', a: 'Yes. According to Gottman research, about two thirds of couple conflicts are perpetual problems rooted in different personalities. What matters is whether you can keep talking about them without hurting each other every time.' },
        { q: 'What should we do when an argument escalates?', a: 'Take an announced break of at least 20 minutes in which you genuinely calm down, and agree on when you will pick the conversation up again.' },
        { q: 'How do I start a difficult conversation?', a: 'With a gentle start-up: describe the situation, say how you feel about it and make a concrete request, without attacking the person.' },
        { q: 'Should we split up if we never solve a problem?', a: 'Not necessarily. Many happy couples live well with perpetual problems. It becomes difficult when every conversation ends in contempt or withdrawal; then outside support is worth it.' },
      ],
      cta: {
        heading: 'Out of the argument loop',
        text: 'Together we look at what lies beneath your recurring argument, online in English or German, evenings included, or in person in Paphos. The intro call is free.',
        to: '/paartherapie-online',
        label: 'More about online couples therapy',
      },
      sources: [
        { label: 'The Gottman Institute: Managing Conflict, Solvable vs. Perpetual Problems', url: 'https://www.gottman.com/blog/managing-conflict-solvable-vs-perpetual/' },
        { label: 'Carrère & Gottman (1999): Predicting divorce among newlyweds from the first three minutes of a marital conflict discussion. Family Process', url: 'https://doi.org/10.1111/j.1545-5300.1999.00293.x' },
        { label: 'The Gottman Institute: The 6 Things That Predict Divorce', url: 'https://www.gottman.com/blog/the-6-things-that-predict-divorce/' },
        { label: 'The Gottman Institute: Physiological Self-Soothing', url: 'https://www.gottman.com/blog/weekend-homework-assignment-physiological-self-soothing/' },
        { label: 'The Gottman Institute: Repair Attempts', url: 'https://www.gottman.com/blog/repair-attempts-the-secret-weapon-of-emotionally-intelligent-couples/' },
      ],
    },
  },
  /* ------------------------------------------------------------------ 13. The Four Horsemen */
  {
    slug: 'vier-apokalyptische-reiter-beziehung',
    enSlug: 'four-horsemen-relationship',
    published: '2026-12-13',
    updated: '2026-12-13',
    image: '/illustrations/your-patterns-decoded.webp',
    de: {
      title: 'Die vier apokalyptischen Reiter: vier Muster, die Beziehungen zerstören, und ihre Gegenmittel',
      metaTitle: 'Die vier apokalyptischen Reiter nach Gottman | Brandt',
      metaDesc: 'Kritik, Verachtung, Rechtfertigung, Mauern: die vier apokalyptischen Reiter nach Gottman. Wie sie klingen, warum sie schaden, was hilft. Mit Selbstcheck.',
      lead: 'Die vier apokalyptischen Reiter sind vier Kommunikationsmuster, die John Gottman in seiner Paarforschung als besonders schädlich für Beziehungen erkannt hat: Kritik, Verachtung, Rechtfertigung und Mauern. Für jedes gibt es ein Gegenmittel, das sich üben lässt: ein sanfter Einstieg mit Ich-Botschaft, eine Kultur der Wertschätzung, Verantwortung übernehmen und eine Pause zur Selbstberuhigung.',
      readMin: 8,
      sections: [
        {
          h: 'Was sind die vier apokalyptischen Reiter?',
          p: [
            'Der Paarforscher John Gottman hat über Jahrzehnte Paare im Gespräch beobachtet und untersucht, was zufriedene von unglücklichen Beziehungen unterscheidet. Vier Muster tauchten bei Paaren, die sich später trennten, besonders häufig auf. Er nannte sie in Anlehnung an die Offenbarung des Johannes die vier apokalyptischen Reiter, weil sie oft nacheinander auftreten und einer dem nächsten den Weg bereitet.',
            'In seinen Studien, unter anderem gemeinsam mit seinem Forschungskollegen Robert Levenson, konnte Gottman anhand beobachteter Konfliktgespräche mit hoher Treffsicherheit vorhersagen, welche Paare sich in den folgenden Jahren trennen würden. Zu den beständigsten Warnzeichen gehörten Verachtung, Rechtfertigung und Mauern; Gottman selbst bezeichnet Verachtung als den stärksten einzelnen Vorhersagefaktor für eine Trennung.',
            'Wichtig: Die Reiter kommen in fast jeder Beziehung gelegentlich vor. Gefährlich werden sie, wenn sie zur Gewohnheit werden und Reparaturversuche nicht mehr gelingen. Die gute Nachricht ist, dass jedes Muster ein konkretes Gegenmittel hat.',
          ],
        },
        {
          h: 'Kritik: wenn aus einer Beschwerde ein Angriff wird',
          p: [
            'Kritik im Sinne Gottmans bedeutet, nicht ein Verhalten anzusprechen, sondern den Charakter des anderen anzugreifen. Eine Beschwerde sagt: Das hat mich gestört. Kritik sagt: So bist du. Typisch sind Verallgemeinerungen mit „immer“ und „nie“.',
          ],
          list: [
            { t: 'So klingt es', d: '„Du bist so egoistisch, du denkst nie an mich.“ Oder: „Typisch, auf dich kann man sich einfach nicht verlassen.“' },
            { t: 'Warum es schadet', d: 'Wer sich als Person angegriffen fühlt, verteidigt sich, statt zuzuhören. Das eigentliche Anliegen geht unter, und bald dreht sich der Streit um die Frage, wer der schlechtere Mensch ist.' },
            { t: 'Das Gegenmittel: ein sanfter Einstieg', d: 'Sprich von dir, beschreibe die konkrete Situation und sag, was du brauchst: „Ich war enttäuscht, als du gestern nicht angerufen hast. Mir ist wichtig, dass du kurz Bescheid gibst, wenn es später wird.“' },
          ],
        },
        {
          h: 'Verachtung: der gefährlichste der vier Reiter',
          p: [
            'Verachtung heißt, sich über den anderen zu stellen: ihn lächerlich machen, verspotten, mit Augenrollen oder beißendem Sarkasmus reagieren. Sie ist mehr als Ärger, denn sie sendet die Botschaft: Ich bin besser als du. Gottman selbst bezeichnet Verachtung als den stärksten einzelnen Vorhersagefaktor für eine Trennung.',
          ],
          list: [
            { t: 'So klingt es', d: '„Ach, und das soll jetzt eine Entschuldigung sein?“, mit spöttischem Lächeln. Oder: „Nicht mal das kriegst du hin.“ Auch Augenrollen und ein verächtliches Schnauben gehören dazu.' },
            { t: 'Warum es schadet', d: 'Verachtung wächst aus lange angestauten negativen Gedanken über den anderen. Wer sie abbekommt, fühlt sich klein, wertlos und nicht mehr gesehen. Damit trifft sie die Grundlage jeder Beziehung: das Gefühl, respektiert zu werden.' },
            { t: 'Das Gegenmittel: eine Kultur der Wertschätzung', d: 'Achtet bewusst auf das, was der andere richtig macht, und sprecht es aus. Kleine Momente von Dank, Anerkennung und Zuneigung im Alltag bauen ein Polster auf, das auch im Konflikt trägt. Hinter verächtlichen Sätzen steckt fast immer ein unerfülltes Bedürfnis: Sprecht dieses Bedürfnis aus, statt den anderen kleinzumachen.' },
          ],
          link: { label: 'Kurs: Deine Muster, entschlüsselt', to: '/courses/your-patterns-decoded' },
        },
        {
          h: 'Rechtfertigung: sich verteidigen statt zuhören',
          p: [
            'Rechtfertigung ist die Reaktion auf einen gefühlten Angriff: Man weist jede Schuld von sich, kontert mit einem Gegenvorwurf oder macht sich zum unschuldigen Opfer. Das ist menschlich verständlich, sendet aber die Botschaft: Das Problem bist du, nicht ich.',
          ],
          list: [
            { t: 'So klingt es', d: '„Ich hatte doch gar keine Zeit, du weißt genau, wie mein Tag war.“ Oder: „Und du? Du hast letzte Woche auch vergessen, die Rechnung zu bezahlen.“' },
            { t: 'Warum es schadet', d: 'Der andere fühlt sich nicht gehört, wiederholt seine Beschwerde lauter, und ihr dreht euch im Kreis. Selbst wenn eine Rechtfertigung sachlich stimmt, heizt sie den Streit an.' },
            { t: 'Das Gegenmittel: Verantwortung übernehmen', d: 'Sucht den Teil, der stimmt, auch wenn er klein ist, und sprecht ihn aus: „Du hast recht, ich hätte mich melden sollen. Ich war im Stress, das tut mir leid.“ Ein einziger Satz dieser Art nimmt oft die Spannung aus dem ganzen Gespräch.' },
          ],
        },
        {
          h: 'Mauern: wenn einer innerlich abschaltet',
          p: [
            'Mauern bedeutet, sich aus dem Gespräch zurückzuziehen: schweigen, wegschauen, aufs Handy starren, einsilbig antworten oder wortlos den Raum verlassen. Oft ist es kein bewusstes Bestrafen, sondern eine Reaktion auf Überflutung: Der Körper ist so im Alarm, dass Reden nicht mehr geht.',
          ],
          list: [
            { t: 'So klingt es', d: 'Eigentlich nach fast nichts. Ein „Hm“, ein Schulterzucken, ein „Mach doch, was du willst“, dann Stille. Oder: „Ich hab keine Lust mehr, darüber zu reden“, und die Tür fällt zu.' },
            { t: 'Warum es schadet', d: 'Für den anderen fühlt sich Mauern wie Ablehnung an. Er oder sie wird oft lauter, um überhaupt eine Reaktion zu bekommen, und der Rückzug wird noch stärker. So entsteht ein Kreislauf aus Drängen und Zurückweichen.' },
            { t: 'Das Gegenmittel: eine Pause zur Selbstberuhigung', d: 'Sagt rechtzeitig, dass ihr eine Pause braucht, und wann ihr zurückkommt. Nehmt euch mindestens 20 Minuten, um wirklich ruhig zu werden, etwa mit einem Spaziergang oder langsamem Atmen, statt innerlich weiterzustreiten. Dann setzt das Gespräch fort.' },
          ],
        },
        {
          h: 'Selbstcheck: Welche Reiter kennt ihr?',
          p: [
            'Dieser kurze Check ist keine Diagnose, sondern ein Anstoß zum Gespräch. Geht die Fragen erst jeder für sich durch und sprecht dann darüber. Am meisten bringt er, wenn du auf dein eigenes Verhalten schaust, nicht auf das des anderen.',
          ],
          list: [
            { t: 'Kritik', d: 'Sage ich im Streit oft „immer“ oder „nie“? Geht es eher darum, wie der andere ist, als um eine konkrete Situation?' },
            { t: 'Verachtung', d: 'Rolle ich mit den Augen, werde sarkastisch oder mache mich über meinen Partner oder meine Partnerin lustig, vielleicht sogar vor anderen?' },
            { t: 'Rechtfertigung', d: 'Antworte ich auf eine Beschwerde sofort mit „Ja, aber“ oder mit einem Gegenvorwurf?' },
            { t: 'Mauern', d: 'Schalte ich ab, schweige oder gehe ich, wenn es schwierig wird, ohne zu sagen, wann ich wiederkomme?' },
            { t: 'Reparatur', d: 'Finden wir nach einem Streit wieder zueinander, etwa mit einer Entschuldigung, einer Umarmung oder einem gemeinsamen Lachen?' },
          ],
          after: [
            'Wenn du dich in mehreren Punkten wiedererkennst, ist das kein Urteil über eure Beziehung, aber ein guter Grund, gezielt an den Gegenmitteln zu arbeiten. Einen ausführlicheren Blick auf eure Beziehung, angelehnt an die Gottman-Forschung, bietet die App RELA by Brandt.',
          ],
          link: { label: 'Zum Beziehungscheck RELA', to: '/rela' },
        },
        {
          h: 'Wann Unterstützung hilft',
          p: [
            'Wenn Verachtung zum Alltag gehört, einer sich immer öfter zurückzieht oder ihr die Muster zwar erkennt, im Streit aber nicht aus ihnen herauskommt, hilft ein Gegenüber von außen. In der Begleitung übt ihr die Gegenmittel nicht nur in der Theorie, sondern direkt im Gespräch miteinander.',
            'Ich begleite Paare und Einzelne auf Deutsch und Englisch, online per Video, auch abends, und persönlich in Paphos auf Zypern. Ich arbeite mit der Gottman-Methode und Ansätzen aus der Sexualtherapie; meine Arbeit ist strukturiertes Beziehungscoaching, ohne Diagnosen und ohne Behandlung psychischer Erkrankungen. Das Kennenlernen ist kostenlos.',
            'Wenn Streits in Drohungen, Einschüchterung oder Gewalt übergehen, braucht es zuerst andere Hilfe, zum Beispiel das Hilfetelefon Gewalt gegen Frauen unter 116 016 in Deutschland. Im Notfall: 112.',
          ],
          link: { label: 'Paartherapie nach der Gottman-Methode', to: '/paartherapie-gottman-methode' },
        },
      ],
      faq: [
        { q: 'Was sind die vier apokalyptischen Reiter nach Gottman?', a: 'Vier Kommunikationsmuster, die in der Paarforschung von John Gottman als besonders schädlich gelten: Kritik, Verachtung, Rechtfertigung und Mauern.' },
        { q: 'Welcher Reiter ist am gefährlichsten?', a: 'Verachtung. Gottman bezeichnet sie als den stärksten einzelnen Vorhersagefaktor für eine Trennung, weil sie dem anderen den Respekt abspricht.' },
        { q: 'Haben glückliche Paare gar keine Reiter?', a: 'Doch, gelegentlich. Der Unterschied ist, dass die Muster seltener auftreten und die Paare schneller einlenken und reparieren.' },
        { q: 'Kann man die vier Reiter wieder loswerden?', a: 'Ja, mit Übung. Jedes Muster hat ein Gegenmittel, und schon kleine Veränderungen wie ein sanfterer Einstieg oder ein Satz der Verantwortung verändern die Stimmung im Streit spürbar.' },
      ],
      cta: {
        heading: 'Die Gegenmittel gemeinsam üben',
        text: 'In der Begleitung übt ihr die Gegenmittel direkt miteinander, online auf Deutsch oder Englisch oder persönlich in Paphos. Das Kennenlernen ist kostenlos.',
        to: '/contact',
        label: 'Kostenloses Kennenlernen anfragen',
      },
      sources: [
        { label: 'The Gottman Institute: The Four Horsemen, Criticism, Contempt, Defensiveness and Stonewalling', url: 'https://www.gottman.com/blog/the-four-horsemen-recognizing-criticism-contempt-defensiveness-and-stonewalling/' },
        { label: 'Gottman & Levenson (1992): Marital processes predictive of later dissolution. Journal of Personality and Social Psychology', url: 'https://doi.org/10.1037/0022-3514.63.2.221' },
        { label: 'Gottman & Levenson (1999): How stable is marital interaction over time? Family Process', url: 'https://doi.org/10.1111/j.1545-5300.1999.00159.x' },
        { label: 'Carrère & Gottman (1999): Predicting divorce among newlyweds from the first three minutes of a marital conflict discussion. Family Process', url: 'https://doi.org/10.1111/j.1545-5300.1999.00293.x' },
        { label: 'The Gottman Institute: Physiological Self-Soothing', url: 'https://www.gottman.com/blog/weekend-homework-assignment-physiological-self-soothing/' },
      ],
    },
    en: {
      title: 'The Four Horsemen: four patterns that destroy relationships, and their antidotes',
      metaTitle: 'The Four Horsemen (Gottman) and Their Antidotes | Brandt',
      metaDesc: 'Criticism, contempt, defensiveness, stonewalling: the Four Horsemen from Gottman research. How they sound, why they hurt and what helps. With a self-check.',
      lead: 'The Four Horsemen are four communication patterns that John Gottman identified in his couples research as especially damaging to relationships: criticism, contempt, defensiveness and stonewalling. Each one has an antidote you can practise: a gentle start-up with an I-statement, a culture of appreciation, taking responsibility and a break to calm yourself down.',
      readMin: 8,
      sections: [
        {
          h: 'What are the Four Horsemen?',
          p: [
            'Couples researcher John Gottman spent decades observing couples in conversation and studying what sets satisfied relationships apart from unhappy ones. Four patterns showed up especially often in couples who later separated. Borrowing from the Book of Revelation, he called them the Four Horsemen of the Apocalypse, because they often arrive one after another, each paving the way for the next.',
            'In his studies, including work with his research colleague Robert Levenson, Gottman was able to predict with high accuracy, from observed conflict conversations, which couples would separate in the following years. Contempt, defensiveness and stonewalling were among the most consistent warning signs; Gottman himself calls contempt the single strongest predictor of separation.',
            'It is important to know that the horsemen turn up occasionally in almost every relationship. They become dangerous when they turn into habits and repair attempts stop working. The good news is that each pattern has a concrete antidote.',
          ],
        },
        {
          h: 'Criticism: when a complaint becomes an attack',
          p: [
            'Criticism in Gottman\'s sense means attacking your partner\'s character rather than addressing a behaviour. A complaint says: this bothered me. Criticism says: this is what you are like. Sweeping words like "always" and "never" are typical.',
          ],
          list: [
            { t: 'How it sounds', d: '"You are so selfish, you never think about me." Or: "Typical, you just cannot be relied on."' },
            { t: 'Why it hurts', d: 'When you feel attacked as a person, you defend yourself instead of listening. The actual concern gets lost, and soon the argument is about who is the worse human being.' },
            { t: 'The antidote: a gentle start-up', d: 'Talk about yourself, describe the specific situation and say what you need: "I was disappointed when you did not call yesterday. It matters to me that you let me know when you are running late."' },
          ],
        },
        {
          h: 'Contempt: the most dangerous of the four',
          p: [
            'Contempt means placing yourself above your partner: mocking, ridiculing, eye-rolling or cutting sarcasm. It is more than anger, because it sends the message: I am better than you. Gottman himself calls contempt the single strongest predictor of separation.',
          ],
          list: [
            { t: 'How it sounds', d: '"Oh, and that is supposed to be an apology?", with a mocking smile. Or: "You cannot even manage that." Eye-rolling and a scornful snort count too.' },
            { t: 'Why it hurts', d: 'Contempt grows out of negative thoughts about your partner that have built up over a long time. Being on the receiving end makes you feel small, worthless and unseen. It strikes at the foundation of any relationship: feeling respected.' },
            { t: 'The antidote: a culture of appreciation', d: 'Deliberately notice what your partner does well, and say it out loud. Small moments of thanks, recognition and affection in everyday life build a cushion that holds even in conflict. Behind contemptuous remarks there is almost always an unmet need: name that need instead of cutting your partner down.' },
          ],
          link: { label: 'Course: Your patterns, decoded', to: '/courses/your-patterns-decoded' },
        },
        {
          h: 'Defensiveness: defending instead of listening',
          p: [
            'Defensiveness is the response to a perceived attack: denying any responsibility, firing back with a counter-accusation or playing the innocent victim. It is a very human reaction, but it sends the message: the problem is you, not me.',
          ],
          list: [
            { t: 'How it sounds', d: '"I had no time at all, you know exactly what my day was like." Or: "What about you? You forgot to pay the bill last week too."' },
            { t: 'Why it hurts', d: 'Your partner does not feel heard, repeats the complaint more loudly, and you go round in circles. Even when a defence is factually correct, it fuels the argument.' },
            { t: 'The antidote: taking responsibility', d: 'Look for the part that is true, however small, and say it: "You are right, I should have got in touch. I was stressed, and I am sorry." A single sentence like this often takes the heat out of the whole conversation.' },
          ],
        },
        {
          h: 'Stonewalling: when one of you shuts down',
          p: [
            'Stonewalling means withdrawing from the conversation: going silent, looking away, staring at your phone, giving one-word answers or leaving the room without a word. Often it is not deliberate punishment but a reaction to flooding: the body is so alarmed that talking is no longer possible.',
          ],
          list: [
            { t: 'How it sounds', d: 'Like almost nothing. A "hm", a shrug, a "do whatever you want", then silence. Or: "I am done talking about this", and the door closes.' },
            { t: 'Why it hurts', d: 'For the other person, stonewalling feels like rejection. They often get louder just to get any response at all, and the withdrawal deepens. This creates a cycle of pursuing and retreating.' },
            { t: 'The antidote: a self-soothing break', d: 'Say early on that you need a pause, and when you will come back. Take at least 20 minutes to genuinely calm down, for example with a walk or slow breathing, instead of carrying on the argument in your head. Then pick the conversation up again.' },
          ],
        },
        {
          h: 'Self-check: which horsemen do you recognise?',
          p: [
            'This short check is not a diagnosis but a prompt for conversation. Go through the questions on your own first, then talk about them together. It is most useful when you look at your own behaviour, not your partner\'s.',
          ],
          list: [
            { t: 'Criticism', d: 'Do I often say "always" or "never" in arguments? Is it more about what my partner is like than about a specific situation?' },
            { t: 'Contempt', d: 'Do I roll my eyes, get sarcastic or make fun of my partner, perhaps even in front of others?' },
            { t: 'Defensiveness', d: 'Do I respond to a complaint straight away with "yes, but" or a counter-accusation?' },
            { t: 'Stonewalling', d: 'Do I shut down, go quiet or leave when things get difficult, without saying when I will be back?' },
            { t: 'Repair', d: 'Do we find our way back to each other after an argument, with an apology, a hug or a shared laugh?' },
          ],
          after: [
            'If you recognise yourself in several of these, it is not a verdict on your relationship, but a good reason to work on the antidotes. For a more detailed look at your relationship based on Gottman research, try the RELA by Brandt app.',
          ],
          link: { label: 'Try the RELA relationship check', to: '/rela' },
        },
        {
          h: 'When support helps',
          p: [
            'If contempt has become part of everyday life, one of you withdraws more and more, or you recognise the patterns but cannot get out of them in the heat of an argument, an outside perspective helps. In counselling you practise the antidotes not just in theory, but directly in conversation with each other.',
            'I work with couples and individuals in English and German, online by video, evenings included, and in person in Paphos, Cyprus. I use the Gottman Method and approaches from sex therapy; my work is structured relationship coaching, without diagnoses and without treatment of mental illness. The intro call is free.',
            'If arguments turn into threats, intimidation or violence, other help comes first: please contact a local support service, and in an emergency call your local emergency number (112 in Cyprus and the EU).',
          ],
          link: { label: 'Gottman Method couples therapy', to: '/paartherapie-gottman-methode' },
        },
      ],
      faq: [
        { q: 'What are Gottman\'s Four Horsemen?', a: 'Four communication patterns that John Gottman\'s couples research found to be especially damaging: criticism, contempt, defensiveness and stonewalling.' },
        { q: 'Which horseman is the most dangerous?', a: 'Contempt. Gottman calls it the single strongest predictor of separation, because it denies the other person respect.' },
        { q: 'Do happy couples never show the Four Horsemen?', a: 'They do, occasionally. The difference is that the patterns appear less often and these couples back down and repair more quickly.' },
        { q: 'Can you get rid of the Four Horsemen?', a: 'Yes, with practice. Each pattern has an antidote, and even small changes such as a gentler start-up or one sentence of responsibility noticeably change the mood of an argument.' },
      ],
      cta: {
        heading: 'Practise the antidotes together',
        text: 'In sessions you practise the antidotes directly with each other, online in English or German or in person in Paphos. The intro call is free.',
        to: '/contact',
        label: 'Book a free intro call',
      },
      sources: [
        { label: 'The Gottman Institute: The Four Horsemen, Criticism, Contempt, Defensiveness and Stonewalling', url: 'https://www.gottman.com/blog/the-four-horsemen-recognizing-criticism-contempt-defensiveness-and-stonewalling/' },
        { label: 'Gottman & Levenson (1992): Marital processes predictive of later dissolution. Journal of Personality and Social Psychology', url: 'https://doi.org/10.1037/0022-3514.63.2.221' },
        { label: 'Gottman & Levenson (1999): How stable is marital interaction over time? Family Process', url: 'https://doi.org/10.1111/j.1545-5300.1999.00159.x' },
        { label: 'Carrère & Gottman (1999): Predicting divorce among newlyweds from the first three minutes of a marital conflict discussion. Family Process', url: 'https://doi.org/10.1111/j.1545-5300.1999.00293.x' },
        { label: 'The Gottman Institute: Physiological Self-Soothing', url: 'https://www.gottman.com/blog/weekend-homework-assignment-physiological-self-soothing/' },
      ],
    },
  },
]

export const articleBySlug = (slug: string, lang: 'de' | 'en'): Article | undefined =>
  ARTICLES.find((a) => (lang === 'de' ? a.slug : a.enSlug) === slug)
