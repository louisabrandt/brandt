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
    metaDesc: 'Wann ist Paartherapie sinnvoll? Kann man sie allein machen? Fundierte, verständliche Antworten von Louisa Brandt, M.Sc. Psychologie. Paartherapie online auf Deutsch und in Paphos.',
    read: 'Lesen',
    minutes: 'Min. Lesezeit',
  },
  en: {
    eyebrow: 'Guide',
    title: 'Couples therapy guide.',
    titleItalic: 'Honest answers to the questions couples actually ask.',
    metaTitle: 'Couples Therapy Guide: Questions and Answers | Brandt',
    metaDesc: 'When is couples therapy worth it? Can you do it alone? Clear, well-founded answers from Louisa Brandt, M.Sc. Psychology. Online couples therapy in English and German, and in person in Paphos.',
    read: 'Read',
    minutes: 'min read',
  },
}

export const ARTICLE_UI = {
  de: {
    back: 'Alle Ratgeber-Artikel',
    by: 'Louisa Brandt, M.Sc. Psychologie',
    minutes: 'Min. Lesezeit',
    updated: 'Aktualisiert',
    faqHeading: 'Häufige Fragen',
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
      metaDesc: 'Paartherapie ist sinnvoll, sobald ihr euch bei einem Thema im Kreis dreht. 7 Zeichen, wann sie hilft, wann sie nicht passt und wie ihr anfangt. Von Louisa Brandt, M.Sc. Psychologie.',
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
    },
    en: {
      title: 'When is couples therapy worth it? 7 signs you could use support',
      metaTitle: 'When Is Couples Therapy Worth It? 7 Clear Signs | Brandt',
      metaDesc: 'Couples therapy is worth it as soon as you keep going round in circles on the same issue. 7 signs it helps, when it is not the right step, and how to start. By Louisa Brandt, M.Sc. Psychology.',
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
      metaTitle: 'Kann man Paartherapie allein machen? Ja, und so geht es | Brandt',
      metaDesc: 'Ja: Auch wenn nur einer kommt, kann sich die Beziehung verändern. Wie Einzelsitzungen wirken, wann sie sinnvoll sind, wo ihre Grenzen liegen und wie du deinen Partner einlädst.',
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
      metaDesc: 'Yes: even if only one partner comes, the relationship can change. How individual sessions work, when they make sense, their limits, and how to invite your partner.',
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
]

export const articleBySlug = (slug: string, lang: 'de' | 'en'): Article | undefined =>
  ARTICLES.find((a) => (lang === 'de' ? a.slug : a.enSlug) === slug)
