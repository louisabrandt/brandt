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
  /* ------------------------------------------------------------------ 3. What does couples therapy cost? */
  {
    slug: 'paartherapie-kosten',
    enSlug: 'couples-therapy-cost',
    published: '2026-12-13',
    updated: '2026-12-13',
    image: '/illustrations/how-01-consultation.webp',
    de: {
      title: 'Was kostet Paartherapie? Preise, Krankenkasse und was ihr wirklich braucht',
      metaTitle: 'Was kostet Paartherapie? Preise, Krankenkasse, Online | Brandt',
      metaDesc: 'Paartherapie kostet im deutschsprachigen Raum meist 100 bis 250 € pro Sitzung. Was die Krankenkasse zahlt, wie viele Sitzungen üblich sind und was eine Sitzung bei Louisa Brandt kostet.',
      lead: 'Eine Sitzung Paartherapie oder Paarberatung kostet bei Selbstzahler-Praxen im deutschsprachigen Raum meist zwischen etwa 100 und 250 Euro, je nach Dauer, Ort und Qualifikation. Die gesetzliche Krankenkasse übernimmt Paartherapie in der Regel nicht; kostenlose Angebote gibt es bei kirchlichen und öffentlichen Beratungsstellen, oft mit Wartezeit.',
      readMin: 6,
      sections: [
        {
          h: 'Was eine Sitzung kostet',
          p: [
            'Die Preise hängen vor allem von drei Dingen ab: wie lang eine Sitzung dauert (meist 50 bis 90 Minuten), wo die Praxis liegt (in Großstädten ist es teurer) und welche Ausbildung dahintersteht. Online-Sitzungen kosten bei vielen Anbieter*innen ähnlich viel wie Termine vor Ort, ihr spart aber Anfahrt und Babysitter.',
            'Achtet beim Vergleichen auf die Dauer: 120 Euro für 50 Minuten sind etwas anderes als 120 Euro für 90 Minuten. Fragt auch nach Ausfallregeln, denn die meisten Praxen berechnen kurzfristig abgesagte Termine.',
          ],
        },
        {
          h: 'Zahlt die Krankenkasse Paartherapie?',
          p: [
            'In Deutschland gehört Paartherapie nicht zu den Leistungen der gesetzlichen Krankenkassen. Die Kassen bezahlen Psychotherapie, wenn eine psychische Erkrankung behandelt wird, nicht aber die Arbeit an der Beziehung selbst. Private Versicherungen erstatten Paarsitzungen nur selten; ein Blick in euren Vertrag lohnt sich trotzdem.',
            'Auch steuerlich lassen sich die Kosten in der Regel nicht absetzen. Ausnahmen betreffen Behandlungen, die ärztlich verordnet sind, und das trifft auf Paarberatung und Beziehungscoaching normalerweise nicht zu. Im Zweifel fragt eure Steuerberatung.',
          ],
        },
        {
          h: 'Kostenlose und günstige Alternativen',
          p: [
            'Kirchliche und öffentliche Beratungsstellen bieten Paar- und Eheberatung kostenlos oder gegen eine Spende an, in Deutschland zum Beispiel Caritas, Diakonie, pro familia und die Ehe-, Familien- und Lebensberatung, in Österreich die geförderten Familienberatungsstellen, in der Schweiz kantonale Paarberatungsstellen mit einkommensabhängigen Tarifen. Die Beratung dort ist fachlich solide; der Nachteil sind häufig Wartezeiten von mehreren Wochen und weniger Wahl bei Termin und Person.',
            'Wer im Ausland lebt, hat diese Möglichkeiten meist nicht. Dann bleiben Online-Angebote auf Deutsch, für die ihr selbst zahlt.',
          ],
        },
        {
          h: 'Wie viele Sitzungen braucht ein Paar?',
          p: [
            'Das hängt davon ab, womit ihr kommt. Manche Paare brauchen drei oder vier Sitzungen, um ein festgefahrenes Thema zu sortieren. Bei tieferen Mustern oder nach einem Vertrauensbruch sind es eher acht bis zwölf Sitzungen über einige Monate. Am Anfang sehen wir uns meist alle ein bis zwei Wochen, später seltener.',
            'Rechnet also realistisch mit einigen Sitzungen, nicht mit einer. Gleichzeitig muss niemand sich vorab auf ein großes Paket festlegen: Nach den ersten Terminen wisst ihr, ob die Arbeit euch weiterbringt.',
          ],
        },
        {
          h: 'Was Paartherapie bei mir kostet',
          list: [
            { t: 'Kennenlernen: kostenlos', d: '30 Minuten online, unverbindlich. Wir klären, worum es euch geht und ob die Zusammenarbeit passt.' },
            { t: 'Paarsitzung: 180 €', d: '50 Minuten, online per Video auf Deutsch oder Englisch oder persönlich in Paphos auf Zypern.' },
            { t: 'Einzelsitzung: 140 €', d: '50 Minuten, zum Beispiel wenn dein Partner oder deine Partnerin noch nicht mitkommen möchte.' },
            { t: 'Pakete: auf Anfrage', d: 'Für eine längere Begleitung biete ich Pakete an. Die Preise nenne ich im Kennenlernen.' },
          ],
          after: [
            'Die Preise sind Endpreise, es wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung nach § 19 UStG). Meine Arbeit ist strukturiertes Beziehungscoaching und Paarberatung: keine Diagnosen, keine Behandlung psychischer Erkrankungen, daher auch keine Abrechnung über die Krankenkasse.',
          ],
          link: { label: 'Beziehungscoaching oder Paartherapie: Was ist der Unterschied?', to: '/ratgeber/beziehungscoaching-oder-paartherapie' },
        },
      ],
      faq: [
        { q: 'Was kostet eine Stunde Paartherapie?', a: 'Im deutschsprachigen Raum meist zwischen etwa 100 und 250 Euro pro Sitzung. Bei mir kostet eine Paarsitzung von 50 Minuten 180 Euro, online oder in Paphos.' },
        { q: 'Übernimmt die Krankenkasse die Kosten?', a: 'Die gesetzliche Krankenkasse in Deutschland übernimmt Paartherapie in der Regel nicht. Private Versicherungen erstatten Paarsitzungen nur selten.' },
        { q: 'Gibt es kostenlose Paarberatung?', a: 'Ja, bei kirchlichen und öffentlichen Beratungsstellen wie Caritas, Diakonie oder pro familia, oft mit Wartezeit. Im Ausland stehen diese Angebote meist nicht zur Verfügung.' },
        { q: 'Ist Paartherapie online günstiger?', a: 'Nicht unbedingt pro Sitzung, aber insgesamt oft schon: Ihr spart Anfahrt, Zeit und Kinderbetreuung und könnt auch dann zusammen teilnehmen, wenn ihr an verschiedenen Orten seid.' },
      ],
      cta: {
        heading: 'Paartherapie online auf Deutsch',
        text: 'Per Video, wo immer ihr lebt. Das Kennenlernen ist kostenlos.',
        to: '/paartherapie-online',
        label: 'Mehr über Paartherapie online',
      },
    },
    en: {
      title: 'How much does couples therapy cost? Prices, insurance and what you actually need',
      metaTitle: 'How Much Does Couples Therapy Cost? Prices & Insurance | Brandt',
      metaDesc: 'A couples therapy session usually costs €100 to €250 in Europe, US prices are often higher. What insurance covers, how many sessions are typical, and what a session with Louisa Brandt costs.',
      lead: 'A private couples therapy or counselling session usually costs between about €100 and €250 in German-speaking Europe and in Cyprus, depending on length, location and qualification. Public health insurance rarely pays for couples work, so most couples pay themselves; free or low-cost options exist through charities and public counselling centres, often with a waiting list.',
      readMin: 6,
      sections: [
        {
          h: 'What a session costs',
          p: [
            'Prices mainly depend on three things: how long a session lasts (usually 50 to 90 minutes), where the practice is (big cities cost more) and the training behind it. Online sessions often cost about the same as in-person ones, but you save travel time and childcare.',
            'When comparing, check the length: €120 for 50 minutes is not the same as €120 for 90 minutes. Ask about cancellation policies too, since most practices charge for late cancellations.',
          ],
        },
        {
          h: 'Does insurance cover couples therapy?',
          p: [
            'In most European systems, public insurance covers psychotherapy when a mental illness is treated, but not work on the relationship itself. That is true in Germany, and in Cyprus couples usually pay for relationship counselling privately as well. Private insurers only occasionally reimburse couple sessions, so it is worth checking your policy.',
            'Relationship coaching is never billed to insurance, because it is not a medical treatment.',
          ],
        },
        {
          h: 'Free and low-cost alternatives',
          p: [
            'Charities and public counselling centres offer couples counselling for free, for a donation or on a sliding scale, for example church-run services in Germany and Austria or cantonal counselling centres in Switzerland. The work there is solid; the downside is often a wait of several weeks and less choice of time and person.',
            'If you live abroad, these services are usually out of reach, especially if you want to work in your native language. That leaves private online sessions.',
          ],
        },
        {
          h: 'How many sessions does a couple need?',
          p: [
            'It depends on what you bring. Some couples need three or four sessions to sort out one stuck issue. Deeper patterns, or recovering after a breach of trust, usually take eight to twelve sessions over a few months. At first we tend to meet every one or two weeks, later less often.',
            'So plan for a handful of sessions, not one. At the same time, nobody has to commit to a big package up front: after the first few meetings you will know whether the work is moving you forward.',
          ],
        },
        {
          h: 'What couples therapy with me costs',
          list: [
            { t: 'Intro call: free', d: '30 minutes online, no obligation. We clarify what brings you and whether working together is a good fit.' },
            { t: 'Couple session: €180', d: '50 minutes, online by video in English or German, or in person in Paphos, Cyprus.' },
            { t: 'Individual session: €140', d: '50 minutes, for example if your partner is not ready to join yet.' },
            { t: 'Packages: on request', d: 'For longer support I offer packages. I share the prices in the intro call.' },
          ],
          after: [
            'Prices are final; no VAT is charged (small-business scheme). My work is structured relationship coaching and counselling: no diagnoses, no treatment of mental illness, and therefore no billing through health insurance.',
          ],
          link: { label: 'Relationship coaching or couples therapy: what is the difference?', to: '/ratgeber/beziehungscoaching-oder-paartherapie' },
        },
      ],
      faq: [
        { q: 'How much is one hour of couples therapy?', a: 'Usually between about €100 and €250 per session in German-speaking Europe and Cyprus. With me, a 50-minute couple session costs €180, online or in Paphos.' },
        { q: 'Does health insurance pay for couples therapy?', a: 'Public health insurance rarely covers couples therapy, because it treats illness rather than relationships. Private insurers only occasionally reimburse couple sessions.' },
        { q: 'Is there free couples counselling?', a: 'Yes, through charities and public counselling centres in many countries, often with a waiting list. For expats abroad these services are usually not available.' },
        { q: 'Is online couples therapy cheaper?', a: 'Not necessarily per session, but often overall: you save travel, time and childcare, and you can join together even when you are in different places.' },
      ],
      cta: {
        heading: 'Couples therapy in Paphos and online',
        text: 'In person in Paphos, Cyprus, or by video wherever you live. In English and German. The intro call is free.',
        to: '/paartherapie-zypern',
        label: 'More about couples therapy in Paphos',
      },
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
      metaTitle: 'Paartherapie für Auswanderer & binationale Paare, auf Deutsch | Brandt',
      metaDesc: 'Ein Umzug ins Ausland verschiebt Rollen, Sprache und Nähe in der Beziehung. Typische Konflikte von Expat-Paaren und binationalen Paaren und wie deutschsprachige Paartherapie online hilft.',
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
        to: '/paartherapie-online',
        label: 'Mehr über Paartherapie online',
      },
    },
    en: {
      title: 'Moving abroad as a couple: couples therapy for expats and international couples',
      metaTitle: 'Couples Therapy for Expats & International Couples | Brandt',
      metaDesc: 'Moving abroad shifts roles, language and closeness in a relationship. Typical conflicts of expat and binational couples, and how online couples therapy in English or German helps.',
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
        to: '/paartherapie-online',
        label: 'More about online couples therapy',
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
      metaTitle: 'Beziehungscoaching oder Paartherapie? Der Unterschied | Brandt',
      metaDesc: 'Paartherapie, Paarberatung, Beziehungscoaching und Psychotherapie: was die Begriffe bedeuten, was geschützt ist und wann welche Unterstützung passt. Klar erklärt von Louisa Brandt, M.Sc. Psychologie.',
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
        text: 'Sitzungen, Pakete und was dich erwartet. Online oder in Paphos, auf Deutsch und Englisch.',
        to: '/coaching',
        label: 'Mehr über das Coaching',
      },
    },
    en: {
      title: 'Relationship coaching vs couples therapy: what is the difference?',
      metaTitle: 'Relationship Coaching vs Couples Therapy: The Difference | Brandt',
      metaDesc: 'Couples therapy, couples counselling, relationship coaching and psychotherapy: what the terms mean, what is regulated and when each kind of support fits. Explained by Louisa Brandt, M.Sc. Psychology.',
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
        text: 'Sessions, packages and what to expect. Online or in Paphos, in English and German.',
        to: '/coaching',
        label: 'More about coaching',
      },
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
      metaTitle: 'Beziehungsprobleme mit ChatGPT besprechen? Chancen & Grenzen | Brandt',
      metaDesc: 'Immer mehr Menschen fragen ChatGPT um Rat bei Beziehungsproblemen. Wobei KI wirklich hilft, wo sie gefährlich einseitig wird und wann ihr echte Unterstützung braucht. Mit Beispiel-Fragen.',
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
      metaTitle: 'Relationship Problems and ChatGPT: Benefits and Limits | Brandt',
      metaDesc: 'More and more people ask ChatGPT for relationship advice. Where AI genuinely helps, where it becomes dangerously one-sided, and when you need real support. With example prompts.',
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
]

export const articleBySlug = (slug: string, lang: 'de' | 'en'): Article | undefined =>
  ARTICLES.find((a) => (lang === 'de' ? a.slug : a.enSlug) === slug)
