REV.add({
  level: "4e",
  subject: "anglais",
  chapters: [
  {
    id: "4e-anglais-present",
    title: "Present simple ou be + -ing ?",
    theme: "Grammaire",
    emoji: "🏃",
    art: "gears",
    sheet: {
      hook: "« I play tennis » et « I'm playing tennis » : l'un est une habitude, l'autre explique pourquoi tu ne peux pas répondre au téléphone !",
      blocks: [
        { h: "Present simple", t: "Habitudes, vérités générales. **He / she / it** prend un **-s** : she play**s**. Question et négation avec **do / does**." },
        { h: "Present continuous", t: "Action en cours : **am / is / are + verbe-ing**. I**'m** read**ing**. Indices : **now, at the moment, look!**" },
        { h: "Les indices", t: "Simple : **always, often, usually, never, every day**.\nOrthographe : make → mak**ing**, swim → swim**ming**." }
      ],
      example: "I usually play singles, but today I'm playing doubles.",
      keys: ["3e personne : -s", "be + -ing = en ce moment", "Does she like...? (sans -s au verbe)"],
      trap: "Écrire « Does he plays? » : le -s est déjà dans does.",
      tip: "He, she, it : le S s'invite !"
    },
    videos: [ { label: "Present simple vs continuous", q: "present simple present continuous explication collège anglais" } ],
    quiz: [
        { type: "qcm", q: "Lina ___ tennis every Saturday.", a: ["plays", "play", "is play", "playing"], why: "Habitude, 3e personne : -s.", emoji: "🎾" },
        { type: "qcm", q: "Look! Inès ___ on court 2 right now.", a: ["is training", "trains", "train", "is train"], why: "Look! et right now : action en cours.", emoji: "👀", art: "court" },
        { type: "vf", q: "« Does Noah plays on clay? » est correct.", ok: false, why: "Does Noah play on clay?", emoji: "🤔" },
        { type: "input", q: "Complète avec « swim » : Yanis is ___ in lane 4.", ok: ["swimming"], why: "On double le m.", emoji: "🏊" },
        { type: "match", q: "Le coach compte tes victoires : associe.", pairs: [["I always win", "je gagne toujours"], ["I often win", "je gagne souvent"], ["I never win", "je ne gagne jamais"], ["I sometimes win", "je gagne parfois"]], why: "Les adverbes de fréquence.", emoji: "🔁" },
        { type: "order", q: "Remets dans l'ordre.", items: ["My coach", "never", "misses", "a match"], why: "L'adverbe de fréquence se place avant le verbe.", emoji: "📅" },
        { type: "qcm", q: "___ you like tennis?", a: ["Do", "Does", "Are", "Is"], why: "Question au present simple avec you : do.", emoji: "🎾", art: "tennis" },
        { type: "vf", q: "« at the moment » va souvent avec be + -ing, comme dans « Jade is serving at the moment ».", ok: true, why: "Il indique une action en cours.", emoji: "⏱️" }
      ]
  },
  {
    id: "4e-anglais-past",
    title: "Le prétérit",
    theme: "Grammaire",
    emoji: "🕰️",
    art: "timeline",
    sheet: {
      hook: "« Yesterday, I won my match! » Le prétérit raconte tes exploits (ou tes catastrophes) d'hier.",
      blocks: [
        { h: "Affirmation", t: "Réguliers : verbe + **-ed** (play → played, stop → stop**ped**, study → stud**ied**). Même forme à toutes les personnes." },
        { h: "Irréguliers", t: "go → **went**, see → **saw**, eat → **ate**, buy → **bought**, have → **had**, take → **took**.\nbe → **was** (I, he, she, it) / **were**." },
        { h: "Négation et question", t: "**didn't** + base verbale ; **Did** you **go**? Jamais de -ed après did." }
      ],
      example: "Last Saturday, we went to a tennis match but we didn't see the end.",
      keys: ["Passé terminé et daté", "did + base verbale", "was / were pour be"],
      trap: "« I didn't went » : après didn't, c'est « go ».",
      tip: "Did a déjà « pris » le passé : le verbe se repose."
    },
    videos: [ { label: "Le prétérit simple", q: "prétérit simple anglais explication collège verbes irréguliers" } ],
    quiz: [
        { type: "input", q: "Prétérit de « go » ? (Yesterday, I ___ to the tennis club.)", ok: ["went"], why: "go, went, gone.", emoji: "🎾" },
        { type: "qcm", q: "Did you ___ the tennis final?", a: ["watch", "watched", "watching", "watches"], why: "Après did : base verbale.", emoji: "📺" },
        { type: "match", q: "Journée à Roland-Garros : associe chaque verbe à son prétérit.", pairs: [["see", "saw"], ["eat", "ate"], ["buy", "bought"], ["take", "took"]], why: "Les irréguliers stars.", emoji: "⭐" },
        { type: "qcm", q: "The players ___ on court yesterday.", a: ["were", "was", "are", "did be"], why: "The players = they → were.", emoji: "🏟️" },
        { type: "vf", q: "« Lina studied the rules » : le prétérit de « study » est bien « studied ».", ok: true, why: "y → ied après une consonne.", emoji: "📖" },
        { type: "order", q: "Remets la question dans l'ordre.", items: ["Where", "did", "you", "play tennis", "last summer?"], why: "Mot interrogatif, did, sujet, verbe.", emoji: "🏖️", art: "tennis" },
        { type: "vf", q: "« Tom didn't scored a goal » est correct.", ok: false, why: "Tom didn't score a goal.", emoji: "⚽" },
        { type: "qcm", q: "Dans un compte rendu de match, quel mot annonce le prétérit ?", a: ["yesterday", "now", "tomorrow", "usually"], why: "Moment passé et terminé.", emoji: "📰" }
      ]
  },
  {
    id: "4e-anglais-future",
    title: "Parler du futur",
    theme: "Grammaire",
    emoji: "🔮",
    art: "robot",
    sheet: {
      hook: "Ton prochain tournoi, le sport de 2050, tes plans du week-end : bienvenue dans le futur.",
      blocks: [
        { h: "will", t: "Prédiction, décision sur le moment, promesse : **will + base verbale**. Négation : **won't**. I**'ll** help you!" },
        { h: "be going to", t: "Projet décidé ou événement qu'on voit venir : I**'m going to** visit London. Look at the clouds, it**'s going to** rain." },
        { h: "Après when / if", t: "Pas de will juste après **when** ou **if** : When I **am** 18, I **will** drive." }
      ],
      example: "I think robots will play tennis with us. This weekend, I'm going to train!",
      keys: ["will + base verbale", "won't = will not", "going to = intention"],
      trap: "« I will to go » : pas de to après will.",
      tip: "Going to : tu « vas » déjà vers ton projet."
    },
    videos: [ { label: "will et going to", q: "will ou be going to explication anglais collège" } ],
    quiz: [
        { type: "qcm", q: "Look at those clouds over the court! It ___ rain.", a: ["is going to", "will to", "going to", "is go to"], why: "On voit venir l'événement.", emoji: "☁️", art: "court" },
        { type: "input", q: "Forme contractée de « will not » ? (We will not give up!)", ok: ["won't", "won’t", "wont"], why: "won't.", emoji: "💪" },
        { type: "qcm", q: "Coach, I promise I ___ harder.", a: ["will train", "am train", "training", "will to train"], why: "Promesse : will.", emoji: "🤞" },
        { type: "vf", q: "« When I will be older, I will play Wimbledon » est correct.", ok: false, why: "When I am older, I will play Wimbledon.", emoji: "🎾" },
        { type: "order", q: "Remets dans l'ordre.", items: ["We", "are", "going to", "visit", "Wimbledon"], why: "be going to + verbe.", emoji: "🇬🇧" },
        { type: "vf", q: "Après will, le verbe reste à la base verbale : « Noah will win ».", ok: true, why: "Ni -s ni to après will.", emoji: "🥇" },
        { type: "match", q: "Calendrier du tournoi : associe.", pairs: [["tomorrow", "demain"], ["next week", "la semaine prochaine"], ["soon", "bientôt"], ["tonight", "ce soir"]], why: "Les repères du futur.", emoji: "📅" },
        { type: "qcm", q: "The balls are all over the court! — I ___ pick them up!", a: ["'ll", "'m going", "am", "was"], why: "Décision prise sur le moment.", emoji: "🎾", art: "tennis" }
      ]
  },
  {
    id: "4e-anglais-modals",
    title: "Can, must, should",
    theme: "Grammaire",
    emoji: "🚦",
    art: "scales",
    sheet: {
      hook: "« Can I play? » « You should warm up first. » La négociation avec le coach est ouverte.",
      blocks: [
        { h: "Les rôles", t: "- **can** : capacité, permission\n- **must** : obligation forte\n- **should** : conseil\n- **may** : permission polie, possibilité" },
        { h: "Les règles", t: "Modal + **base verbale**, pas de -s, pas de do : He **can** swim. **Can** you help?" },
        { h: "Attention", t: "**mustn't** = interdiction. **don't have to** = pas obligé." }
      ],
      example: "At a tennis match, you mustn't shout during a point, but you can cheer after it.",
      keys: ["Pas de -s ni de to après un modal", "mustn't = interdit", "should = conseil"],
      trap: "Confondre « mustn't » (interdit) et « don't have to » (pas nécessaire).",
      tip: "Should : le modal de mamie, qui donne des conseils."
    },
    videos: [ { label: "Les modaux can must should", q: "modaux anglais can must should explication collège" } ],
    quiz: [
        { type: "qcm", q: "You look tired after your match. You ___ go to bed.", a: ["should", "can't", "mustn't", "may not"], why: "Conseil.", emoji: "😴" },
        { type: "vf", q: "« Lina cans serve very fast » est correct.", ok: false, why: "Pas de -s : Lina can serve very fast.", emoji: "🎾" },
        { type: "qcm", q: "À la piscine : « You mustn't run here. » Cela signifie :", a: ["interdiction de courir", "tu n'es pas obligé de courir", "tu ne sais pas courir", "tu devrais courir"], why: "mustn't = interdit.", emoji: "🏊" },
        { type: "match", q: "Les consignes du coach : associe le modal à son emploi.", pairs: [["can", "capacité"], ["must", "obligation"], ["should", "conseil"], ["might", "éventualité"]], why: "Chacun son job.", emoji: "📋" },
        { type: "input", q: "Forme contractée de « cannot » ? (I cannot return this serve!)", ok: ["can't", "can’t", "cant"], why: "can't.", emoji: "😵" },
        { type: "order", q: "Remets la question dans l'ordre.", items: ["Can", "I", "borrow", "your racket?"], why: "Modal, sujet, verbe.", emoji: "🎾", art: "tennis" },
        { type: "vf", q: "« You don't have to come to training » veut dire « tu n'es pas obligé de venir à l'entraînement ».", ok: true, why: "Absence d'obligation.", emoji: "🤷" },
        { type: "qcm", q: "Laquelle est correcte ?", a: ["He must train.", "He must to train.", "He musts train.", "He does must train."], why: "Modal + base verbale.", emoji: "🏃" }
      ]
  },
  {
    id: "4e-anglais-comparatives",
    title: "Comparatifs et superlatifs",
    theme: "Grammaire",
    emoji: "🥇",
    art: "stats",
    sheet: {
      hook: "Le meilleur joueur, le service le plus rapide, le match le plus long : place au classement !",
      blocks: [
        { h: "Adjectifs courts", t: "- comparatif : **-er + than** (tall**er than**)\n- superlatif : **the -est** (**the** tall**est**)\nbig → bigger ; happy → happier." },
        { h: "Adjectifs longs", t: "**more** + adj + **than** ; **the most** + adj : more interesting than, the most expensive." },
        { h: "Irréguliers", t: "good → **better** → **the best**\nbad → **worse** → **the worst**\nÉgalité : **as ... as**." }
      ],
      example: "Lina is faster than Tom. She is the fastest player in the tennis club.",
      keys: ["court : -er / -est", "long : more / the most", "good, better, the best"],
      trap: "Cumuler « more taller » : on choisit l'un ou l'autre.",
      tip: "than = que (et pas « then », qui veut dire « ensuite »)."
    },
    videos: [ { label: "Comparatifs et superlatifs", q: "comparatifs superlatifs anglais explication collège" } ],
    quiz: [
        { type: "qcm", q: "My tennis bag is ___ than yours.", a: ["bigger", "more big", "biggest", "biger"], why: "On double le g.", emoji: "🎒" },
        { type: "input", q: "Superlatif de « good » : Noah is the ___ player in the club.", ok: ["best"], why: "good, better, the best.", emoji: "🏆" },
        { type: "qcm", q: "This final is ___ than the semi-final.", a: ["more exciting", "excitinger", "most exciting", "the more exciting"], why: "Adjectif long : more.", emoji: "🎾" },
        { type: "vf", q: "« My backhand is worse than my forehand » : le comparatif de « bad » est bien « worse ».", ok: true, why: "bad, worse, the worst.", emoji: "👎" },
        { type: "order", q: "Remets dans l'ordre.", items: ["It", "is", "the fastest", "serve", "of the match"], why: "the + -est.", emoji: "⚡", art: "tennis" },
        { type: "qcm", q: "Tom is as fast ___ his coach.", a: ["as", "than", "that", "like"], why: "as ... as.", emoji: "🏃" },
        { type: "match", q: "Échauffement : associe chaque adjectif à son comparatif.", pairs: [["happy", "happier"], ["far", "farther"], ["little", "less"], ["many", "more"]], why: "Réguliers et irréguliers.", emoji: "📊" },
        { type: "vf", q: "« Yanis is more faster than me » est correct.", ok: false, why: "Simplement faster.", emoji: "🚴" }
      ]
  },
  {
    id: "4e-anglais-food",
    title: "Food : some, any, much, many",
    theme: "Grammaire",
    emoji: "🍔",
    art: "market",
    sheet: {
      hook: "Frigo vide après le match ? Apprends à le dire avec précision : « There isn't any cheese! »",
      blocks: [
        { h: "Dénombrable ou pas ?", t: "On compte : **an apple, two eggs**. On ne compte pas : **bread, milk, rice, water, money**." },
        { h: "some / any", t: "**some** : phrases affirmatives et offres (Would you like some tea?).\n**any** : négations et questions." },
        { h: "much / many", t: "**many** + pluriel, **much** + indénombrable. **How many** eggs? **How much** milk? **a lot of** marche partout." }
      ],
      example: "There are some bananas for the players, but there isn't any juice. How much water do you need?",
      keys: ["bread, milk : indénombrables", "any dans les négations", "many = on compte"],
      trap: "Écrire « a bread » : on dit « some bread » ou « a slice of bread ».",
      tip: "Many se compte sur les doigts, much se verse."
    },
    videos: [ { label: "some any much many", q: "some any much many explication anglais collège" } ],
    quiz: [
        { type: "qcm", q: "How ___ bananas do we need for the tennis camp?", a: ["many", "much", "any", "a"], why: "Les bananes se comptent.", emoji: "🍌" },
        { type: "qcm", q: "How ___ water do you drink during a match?", a: ["much", "many", "a", "few"], why: "Indénombrable.", emoji: "💧" },
        { type: "qcm", q: "There isn't ___ milk for the team's breakfast.", a: ["any", "some", "many", "a"], why: "Négation : any.", emoji: "🥛" },
        { type: "vf", q: "Menu du sportif : « bread » est indénombrable.", ok: true, why: "some bread.", emoji: "🍞" },
        { type: "match", q: "Menu d'un jour de match : associe.", pairs: [["vegetables", "légumes"], ["chips (GB)", "frites"], ["sweets (GB)", "bonbons"], ["breakfast", "petit-déjeuner"]], why: "Le vocabulaire gourmand.", emoji: "🍟" },
        { type: "input", q: "Avant le match, complète l'offre : Would you like ___ pasta?", ok: ["some"], why: "Dans une offre : some.", emoji: "🍝" },
        { type: "order", q: "Au changement de côté, remets la demande dans l'ordre.", items: ["Can", "I", "have", "a bottle", "of water?"], why: "Une demande polie.", emoji: "🎾", art: "tennis" },
        { type: "vf", q: "« I have much rackets » est la tournure correcte.", ok: false, why: "I have many / a lot of rackets.", emoji: "🙅" }
      ]
  },
  {
    id: "4e-anglais-london",
    title: "London and the UK",
    theme: "Rencontres avec d'autres cultures",
    emoji: "🇬🇧",
    art: "london",
    sheet: {
      hook: "Bus rouges, reine puis roi, et une pluie qui guette même les courts de Wimbledon. Welcome!",
      blocks: [
        { h: "Le Royaume-Uni", t: "**England, Scotland, Wales, Northern Ireland**. Capitales : **London, Edinburgh, Cardiff, Belfast**. Great Britain = l'île (Angleterre, Écosse, pays de Galles)." },
        { h: "À voir à Londres", t: "**Big Ben** (la cloche de l'Elizabeth Tower), **Tower Bridge**, **Buckingham Palace** (résidence du monarque), le métro : **the Tube**, la **Thames**." },
        { h: "Institutions", t: "Une **monarchie parlementaire** : le roi **Charles III** (depuis 2022) règne, le **Prime Minister** gouverne." }
      ],
      example: "I took the Tube to Wimbledon, then I went to Westminster to see Big Ben.",
      keys: ["UK = 4 nations", "Tamise = the Thames", "Le Premier ministre gouverne"],
      trap: "Dire « England » pour tout le Royaume-Uni : les Écossais n'apprécient pas.",
      tip: "UK à 4, Great Britain à 3 : l'Irlande du Nord n'est pas sur la grande île."
    },
    videos: [ { label: "Discover London", q: "discover London landmarks for students video" } ],
    quiz: [
        { type: "match", q: "Chaque nation a son équipe de foot : associe-la à sa capitale.", pairs: [["England", "London"], ["Scotland", "Edinburgh"], ["Wales", "Cardiff"], ["Northern Ireland", "Belfast"]], why: "Les quatre nations.", emoji: "⚽" },
        { type: "qcm", q: "Sur quel fleuve de Londres se dispute la course d'aviron Oxford-Cambridge ?", a: ["the Thames", "the Severn", "the Mersey", "the Seine"], why: "La Tamise.", emoji: "🚣", art: "london" },
        { type: "vf", q: "Question pour un fan de foot : Great Britain, la grande île, comprend l'Irlande du Nord.", ok: false, why: "Elle fait partie du UK, pas de l'île de Grande-Bretagne.", emoji: "🗺️" },
        { type: "qcm", q: "Pour aller voir Wimbledon, on peut prendre « the Tube ». Qu'est-ce que c'est ?", a: ["le métro de Londres", "la télévision", "un tunnel sous la Manche", "un pont"], why: "Surnom du métro.", emoji: "🚇" },
        { type: "input", q: "Wimbledon et Buckingham Palace sont dans la même ville. Laquelle ? (en anglais)", ok: ["London"], why: "Les deux sont à Londres.", emoji: "👑" },
        { type: "vf", q: "Au Royaume-Uni, le « capitaine » du gouvernement est le Premier ministre.", ok: true, why: "Le monarque a un rôle symbolique.", emoji: "🏏" },
        { type: "qcm", q: "Le marathon de Londres passe près de Big Ben. À l'origine, ce nom désigne :", a: ["la grande cloche", "un pont", "un roi", "un bus"], why: "La cloche de la tour de l'horloge.", emoji: "🔔" },
        { type: "vf", q: "Le stade de rugby de Murrayfield est à Édimbourg, capitale de l'Écosse.", ok: true, why: "Edinburgh.", emoji: "🏉" }
      ]
  },
  {
    id: "4e-anglais-arts",
    title: "Films, music and street art",
    theme: "Langages",
    emoji: "🎬",
    art: "theatre",
    sheet: {
      hook: "Ton pote a adoré le film sur le tennis, toi tu t'es endormi au bout de dix minutes. Il est temps de défendre ton avis… en anglais !",
      blocks: [
        { h: "Le vocabulaire", t: "**a film / a movie** (un film), **a song** (une chanson), **lyrics** (les paroles), **a band** (un groupe), **a painting** (un tableau), **street art** (art urbain)." },
        { h: "Dire ses goûts", t: "- **I love / I enjoy + -ing** : I love draw**ing**.\n- **I'm into** rap. (Je suis à fond dans le rap.)\n- **I can't stand** horror films. (Je ne supporte pas.)\n- **My favourite song is**..." },
        { h: "-ed ou -ing ?", t: "**-ed** = ce que tu **ressens** : I'm **bored**.\n**-ing** = ce qui **provoque** l'émotion : The film is **boring**.\nMême duo : excited / exciting, interested / interesting." }
      ],
      example: "I was really excited about the half-time show, but the band was so boring!",
      keys: ["love / enjoy + -ing", "-ed : ce que je ressens", "-ing : ce qui fait ressentir"],
      trap: "« I am boring » veut dire « je suis ennuyeux » ! Pour « je m'ennuie », dis « I am bored ».",
      tip: "ED = Émotion Dedans. Le -ing, lui, vient de la chose."
    },
    videos: [ { label: "Adjectifs en -ed et -ing", q: "adjectifs en ed ou ing anglais explication collège" } ],
    quiz: [
        { type: "qcm", q: "The film about tennis was so ___ that I fell asleep.", a: ["boring", "bored", "bore", "boredom"], why: "Le film provoque l'ennui : -ing.", emoji: "😴" },
        { type: "qcm", q: "I'm really ___ in the street art on the stadium walls.", a: ["interested", "interesting", "interest", "interests"], why: "Ce que je ressens : interested in.", emoji: "🎨" },
        { type: "vf", q: "Sur le banc de touche, « I am boring » veut dire « je m'ennuie ».", ok: false, why: "Cela veut dire « je suis ennuyeux ». Je m'ennuie : I am bored.", emoji: "🥱" },
        { type: "input", q: "Complète avec « listen » : Lina enjoys ___ to music before a match.", ok: ["listening"], why: "enjoy + -ing.", emoji: "🎧" },
        { type: "match", q: "Concert à la mi-temps : associe l'anglais et le français.", pairs: [["lyrics", "les paroles"], ["a band", "un groupe de musique"], ["a painting", "un tableau"], ["a song", "une chanson"]], why: "Le kit du critique culturel.", emoji: "🎤" },
        { type: "qcm", q: "« I can't stand sports films » signifie :", a: ["Je ne supporte pas les films de sport.", "Je ne tiens pas debout devant un film de sport.", "J'adore les films de sport.", "Je ne comprends rien aux films de sport."], why: "can't stand = ne pas supporter.", emoji: "🍿" },
        { type: "order", q: "Remets la question dans l'ordre.", items: ["What", "kind of sports films", "do you", "like?"], why: "Mot interrogatif, puis do + sujet + verbe.", emoji: "🎬" },
        { type: "vf", q: "Au stade, on chante les « lyrics » d'une chanson : ce mot désigne les paroles.", ok: true, why: "L'air, lui, se dit « the tune ».", emoji: "🏟️" }
      ]
  },
  {
    id: "4e-anglais-school",
    title: "School life in the UK and the US",
    theme: "École et société",
    emoji: "🏫",
    art: "book",
    sheet: {
      hook: "Des « maisons » qui s'affrontent au Sports Day, un uniforme, un casier dans le couloir : bienvenue à l'école version anglophone.",
      blocks: [
        { h: "Au Royaume-Uni", t: "Beaucoup d'élèves portent un **uniform**. La **secondary school** commence vers 11 ans (**Year 7**). Beaucoup d'écoles répartissent les élèves en **houses**." },
        { h: "Aux États-Unis", t: "Après la **middle school** vient la **high school**, en général à partir du **9th grade** (vers 14 ans). On y a son **locker** (casier)." },
        { h: "Le règlement", t: "- **We have to** wear a uniform. (obligation)\n- **We are allowed to** use laptops. (autorisation)\n- **We aren't allowed to** eat in class. (interdiction)" }
      ],
      example: "At my school, we don't have to join a sports team, but we aren't allowed to skip PE.",
      keys: ["have to = être obligé de", "be allowed to = avoir le droit de", "Year 9 (en Angleterre) ≈ la 4e"],
      trap: "En Angleterre, une « public school » (comme Eton) est une école **privée** très chère ! L'école publique s'appelle « state school ».",
      tip: "« Not allowed » = le panneau sens interdit du règlement."
    },
    videos: [ { label: "School life in the UK", q: "school life in the UK uniforms houses video for students" } ],
    quiz: [
        { type: "vf", q: "Beaucoup d'élèves britanniques portent un uniforme en classe, puis une tenue de sport en EPS.", ok: true, why: "Blazer et cravate sont fréquents.", emoji: "👔" },
        { type: "qcm", q: "It's the rule: we ___ wear trainers in the gym.", a: ["have to", "has to", "must to", "are allow to"], why: "Obligation : have to (must, lui, s'emploie sans to).", emoji: "👟" },
        { type: "qcm", q: "We aren't ___ to eat on the tennis court.", a: ["allowed", "allow", "allowing", "allows"], why: "be allowed to = avoir le droit de.", emoji: "🚫", art: "court" },
        { type: "input", q: "Yanis range sa raquette dans « un casier ». Comment le dit-on en anglais ?", ok: ["locker", "a locker"], why: "a locker.", emoji: "🔒" },
        { type: "match", q: "Journée avec entraînement au collège : associe.", pairs: [["uniform", "uniforme"], ["timetable", "emploi du temps"], ["break", "récréation"], ["canteen", "cantine"]], why: "Une journée de cours en quatre mots.", emoji: "🎒" },
        { type: "qcm", q: "En Angleterre, le cousin de Jade joue au cricket dans son école publique et gratuite. C'est :", a: ["a state school", "a public school", "a private school", "a middle school"], why: "Les « public schools » anglaises sont en réalité privées.", emoji: "🏏" },
        { type: "order", q: "Remets la question dans l'ordre.", items: ["Are you", "allowed to", "wear", "trainers", "at school?"], why: "Are + sujet + allowed to + verbe.", emoji: "👟" },
        { type: "vf", q: "Les high schools américaines, connues pour leurs équipes de sport, commencent en général au 9th grade.", ok: true, why: "Les élèves de 9th grade sont les « freshmen ».", emoji: "🏈" }
      ]
  },
  {
    id: "4e-anglais-migration",
    title: "Ellis Island: arriving in America",
    theme: "Voyages et migrations",
    emoji: "🗽",
    art: "ocean",
    sheet: {
      hook: "Des jours de bateau, une seule valise, un vieux ballon, et la statue de la Liberté dans la brume. Welcome to New York!",
      blocks: [
        { h: "La porte d'entrée", t: "**Ellis Island**, dans la baie de New York, accueille les immigrants de **1892 à 1954** : environ **12 millions** de personnes. Juste à côté, la **Statue of Liberty**, offerte par la France (1886)." },
        { h: "Les mots du voyage", t: "- **to leave** (quitter), **to arrive** (arriver), **to settle** (s'installer)\n- **a journey / a trip** (un voyage), **luggage** (les bagages)\n- **abroad** (à l'étranger)" },
        { h: "Emigrant ou immigrant ?", t: "On est **emigrant** quand on **quitte** son pays, **immigrant** quand on **arrive** dans un autre. To move **from** Italy **to** the USA." }
      ],
      example: "My great-grandfather left Italy in 1910, settled in New York and became a boxing coach.",
      keys: ["Ellis Island : 1892-1954", "leave → left, come → came", "to move from ... to ..."],
      trap: "« Travel » ne se compte pas : on ne dit pas « a travel » mais « a trip » ou « a journey ».",
      tip: "E comme emigrant et exit (on sort) ; I comme immigrant et in (on entre)."
    },
    videos: [ { label: "Ellis Island", q: "Ellis Island immigration history explained for students" } ],
    quiz: [
        { type: "qcm", q: "Lina, en tournoi aux États-Unis, visite Ellis Island. Où est-elle ?", a: ["in New York", "in London", "in Sydney", "in San Francisco"], why: "Dans la baie de New York.", emoji: "🗽" },
        { type: "input", q: "Prétérit de « leave » ? (Tom ___ the tennis court.)", ok: ["left"], why: "leave, left, left.", emoji: "🚪" },
        { type: "vf", q: "La statue de la Liberté, inaugurée dix ans avant les JO d'Athènes de 1896, a été offerte par la France.", ok: true, why: "Cadeau de la France, inaugurée en 1886.", emoji: "🎁" },
        { type: "qcm", q: "A swimmer who comes to live in a new country is...", a: ["an immigrant", "a tourist", "a native", "a guide"], why: "Celui qui arrive pour s'installer.", emoji: "🏊" },
        { type: "match", q: "L'équipe fait ses valises : associe.", pairs: [["to leave", "quitter"], ["to settle", "s'installer"], ["luggage", "les bagages"], ["abroad", "à l'étranger"]], why: "Les mots du grand départ.", emoji: "🧳" },
        { type: "vf", q: "« Our team had a great travel » : « a travel » est la bonne façon de dire « un voyage ».", ok: false, why: "On dit a trip ou a journey : travel ne se compte pas.", emoji: "✈️" },
        { type: "order", q: "Remets la question dans l'ordre.", items: ["When", "did", "the players", "arrive", "in New York?"], why: "Question au prétérit : did + sujet + base verbale.", emoji: "🎾" },
        { type: "qcm", q: "Colle du guide à l'équipe : Ellis Island accueille les immigrants à partir de :", a: ["1892", "1492", "1776", "1950"], why: "Et jusqu'en 1954.", emoji: "📅" }
      ]
  }
  ]
});
REV.add({
  level: "3e",
  subject: "anglais",
  chapters: [
  {
    id: "3e-anglais-perfect",
    title: "Present perfect ou prétérit ?",
    theme: "Grammaire",
    emoji: "✅",
    art: "timeline",
    sheet: {
      hook: "« Have you ever played on grass? » La question qui lance tous les débats au club de tennis.",
      blocks: [
        { h: "Present perfect", t: "**have / has + participe passé**. Lien avec le présent : bilan, expérience, résultat. I **have lost** my keys (je ne les ai toujours pas)." },
        { h: "Prétérit", t: "Fait **terminé** avec un moment précis : **yesterday, in 2020, last week, ... ago**. I **lost** my keys yesterday." },
        { h: "Les mots signaux", t: "- **ever, never, already, yet, just** : present perfect\n- **since** (point de départ) / **for** (durée) : I have lived here **since** 2019 / **for** five years." }
      ],
      example: "I have been to Roland-Garros twice. I went there in 2023 and last summer.",
      keys: ["Moment daté → prétérit", "since = départ, for = durée", "yet : questions et négations"],
      trap: "« I have seen him yesterday » : avec yesterday, c'est « I saw him ».",
      tip: "Present perfect : une passerelle entre hier et maintenant."
    },
    videos: [ { label: "Present perfect vs preterit", q: "present perfect ou prétérit explication anglais 3ème" } ],
    quiz: [
        { type: "qcm", q: "I ___ two tennis matches yesterday.", a: ["won", "have won", "have win", "win"], why: "yesterday : prétérit.", emoji: "🎾" },
        { type: "qcm", q: "Have you ever ___ a Grand Slam final?", a: ["seen", "saw", "see", "seeing"], why: "Participe passé : seen.", emoji: "👀", art: "trophy" },
        { type: "input", q: "since ou for ? Jade has known her coach ___ ten years.", ok: ["for"], why: "Une durée : for.", emoji: "🤝" },
        { type: "input", q: "since ou for ? He has played basketball ___ 2021.", ok: ["since"], why: "Un point de départ : since.", emoji: "🏀" },
        { type: "match", q: "Le kit du commentateur : associe base et participe passé.", pairs: [["write", "written"], ["see", "seen"], ["go", "gone"], ["break", "broken"]], why: "Les participes à connaître.", emoji: "🎙️" },
        { type: "order", q: "Remets dans l'ordre.", items: ["She", "has", "just", "finished", "her match"], why: "just entre has et le participe.", emoji: "🥵" },
        { type: "vf", q: "« Noah has arrived at the stadium two hours ago » est correct.", ok: false, why: "ago impose le prétérit : Noah arrived two hours ago.", emoji: "🏟️" },
        { type: "vf", q: "Comme dans « Have you won yet? », « yet » s'emploie dans les questions et les négations.", ok: true, why: "I haven't finished my match yet.", emoji: "❓" }
      ]
  },
  {
    id: "3e-anglais-continuous",
    title: "Prétérit be + -ing",
    theme: "Grammaire",
    emoji: "🎬",
    art: "theatre",
    sheet: {
      hook: "« Je menais tranquillement 5-0 quand il s'est mis à pleuvoir… » Le temps des rebondissements !",
      blocks: [
        { h: "Formation", t: "**was / were + verbe-ing** : I was sleeping. They were playing." },
        { h: "Emploi", t: "Action **en cours** à un moment du passé. Souvent interrompue par une action courte au **prétérit simple**." },
        { h: "while / when", t: "**While** I **was walking**, I **saw** a fox. I was eating **when** the phone **rang**." }
      ],
      example: "Yesterday at 5 pm, I was playing tennis when it started to rain.",
      keys: ["was / were + -ing", "Longue action : -ing ; courte : simple", "while = pendant que"],
      trap: "Mettre be + -ing sur l'action soudaine : on dit « when the phone rang », pas « when the phone was ringing ».",
      tip: "Le -ing, c'est le décor ; le prétérit simple, c'est le coup de théâtre."
    },
    videos: [ { label: "Past continuous", q: "prétérit be + ing explication anglais collège" } ],
    quiz: [
        { type: "qcm", q: "They ___ tennis at 5 o'clock.", a: ["were playing", "was playing", "were play", "are played"], why: "they → were + -ing.", emoji: "🎾", art: "tennis" },
        { type: "qcm", q: "I was warming up when the coach ___.", a: ["arrived", "was arriving", "arrives", "has arrived"], why: "Action brève qui interrompt.", emoji: "🚪" },
        { type: "vf", q: "« was » s'emploie avec I, he, she, it, comme dans « Lina was serving ».", ok: true, why: "were avec you, we, they.", emoji: "✅" },
        { type: "input", q: "Complète : While she ___ serving, a bird landed on the court. (be)", ok: ["was"], why: "she → was.", emoji: "🐦" },
        { type: "order", q: "Remets dans l'ordre.", items: ["What", "were", "you", "doing", "during the match?"], why: "Question : were + sujet + -ing.", emoji: "🤔" },
        { type: "match", q: "Raconte le match : associe.", pairs: [["while", "pendant que"], ["when", "quand"], ["suddenly", "soudain"], ["then", "ensuite"]], why: "Les mots du récit.", emoji: "📖" },
        { type: "vf", q: "« We was watching the final » est correct.", ok: false, why: "We were watching the final.", emoji: "📺" },
        { type: "qcm", q: "Participe -ing de « run » ? (The striker was ___ fast.)", a: ["running", "runing", "runeing", "ranning"], why: "On double le n.", emoji: "⚽" }
      ]
  },
  {
    id: "3e-anglais-passive",
    title: "La voix passive",
    theme: "Grammaire",
    emoji: "🕵️",
    art: "factory",
    sheet: {
      hook: "« The window has been broken. » Une balle, peut-être ? La voix passive n'accuse personne. Bien joué.",
      blocks: [
        { h: "Formation", t: "**be** (au temps voulu) + **participe passé**. The room **is cleaned** every day." },
        { h: "Les temps", t: "- présent : is / are made\n- prétérit : was / were made\n- futur : will be made\n- present perfect : has been made" },
        { h: "L'agent", t: "**by** + auteur : Hamlet **was written by** Shakespeare. On l'omet s'il est inconnu ou évident." }
      ],
      example: "Active: James Naismith invented basketball. → Passive: Basketball was invented by James Naismith.",
      keys: ["be + participe passé", "by = par", "Le temps se lit sur be"],
      trap: "Oublier be : « The book written by... » n'est pas une phrase complète.",
      tip: "Le COD prend la place du sujet : il monte sur le podium."
    },
    videos: [ { label: "La voix passive", q: "voix passive anglais explication collège" } ],
    quiz: [
        { type: "qcm", q: "The first Wimbledon tournament ___ in 1877.", a: ["was held", "held", "is hold", "was hold"], why: "Passé : was + participe passé.", emoji: "🎾", art: "trophy" },
        { type: "qcm", q: "Tennis ___ all over the world.", a: ["is played", "plays", "is playing", "is play"], why: "Présent passif.", emoji: "🌍" },
        { type: "input", q: "Complète : This point was won ___ a young player. (par)", ok: ["by"], why: "L'agent : by.", emoji: "⭐" },
        { type: "order", q: "Remets dans l'ordre.", items: ["The final", "will", "be", "played", "tomorrow"], why: "Futur passif : will be + participe.", emoji: "🏟️" },
        { type: "vf", q: "Pour dire « la balle est frappée », on utilise l'auxiliaire have seul.", ok: false, why: "On utilise be + participe passé.", emoji: "🏓" },
        { type: "match", q: "Victoire à tous les temps : associe le temps et la forme.", pairs: [["présent", "it is won"], ["prétérit", "it was won"], ["futur", "it will be won"], ["present perfect", "it has been won"]], why: "Le temps est porté par be.", emoji: "🥇" },
        { type: "qcm", q: "Passif de « Someone stole my racket. »", a: ["My racket was stolen.", "My racket stolen.", "My racket was stole.", "My racket is stealing."], why: "steal, stole, stolen.", emoji: "🕵️" },
        { type: "vf", q: "« Roland-Garros is played on clay » est au passif.", ok: true, why: "is + participe passé.", emoji: "🧱", art: "court" }
      ]
  },
  {
    id: "3e-anglais-conditionals",
    title: "If : conditions 0, 1 et 2",
    theme: "Grammaire",
    emoji: "🔀",
    art: "dice",
    sheet: {
      hook: "If I were a tennis champion... Avoue, tu as déjà ta liste.",
      blocks: [
        { h: "Vérité générale (0)", t: "**If + présent, présent** : If you heat ice, it melts." },
        { h: "Possible (1)", t: "**If + présent, will + base** : If it rains, we **will stay** home." },
        { h: "Imaginaire (2)", t: "**If + prétérit, would + base** : If I **had** a dragon, I **would fly** to school. Avec be : If I **were** you..." }
      ],
      example: "If you train, you will improve. If I trained all night, I would be a zombie.",
      keys: ["Jamais will après if (condition)", "Irréel : prétérit + would", "If I were you = à ta place"],
      trap: "« If I will see him » : c'est « If I see him ».",
      tip: "Will et would attendent dans l'autre moitié de la phrase."
    },
    videos: [ { label: "If clauses", q: "conditionnels if anglais 0 1 2 explication" } ],
    quiz: [
        { type: "qcm", q: "If it rains, we ___ indoors.", a: ["will play", "would play", "played", "playing"], why: "Condition possible.", emoji: "☔" },
        { type: "qcm", q: "If I ___ a tennis pro, I would travel all year.", a: ["were", "am", "will be", "would be"], why: "Irréel : prétérit (were).", emoji: "🎾" },
        { type: "qcm", q: "If you don't drink during sport, you ___ thirsty.", a: ["get", "would get", "got", "getting"], why: "Vérité générale : présent.", emoji: "🥤" },
        { type: "vf", q: "« If she will win, I will be happy » est correct.", ok: false, why: "If she wins...", emoji: "🥇" },
        { type: "input", q: "Complète : If I were you, I ___ shake hands with the umpire. (conditionnel)", ok: ["would", "'d"], why: "would + base.", emoji: "🤝" },
        { type: "order", q: "Remets dans l'ordre.", items: ["If I had time,", "I", "would", "play", "more tennis"], why: "would + base verbale.", emoji: "⏳" },
        { type: "match", q: "Associe le début et la fin.", pairs: [["If you serve a double fault,", "you lose the point."], ["If it snows,", "we will ski."], ["If I could fly,", "I would never miss a smash."]], why: "Zéro, un et deux.", emoji: "🏸" },
        { type: "vf", q: "La condition imaginaire utilise would dans la principale : « If I were you, I would train. »", ok: true, why: "would + base.", emoji: "💪" }
      ]
  },
  {
    id: "3e-anglais-relatives",
    title: "Who, which, whose",
    theme: "Grammaire",
    emoji: "🔗",
    art: "network",
    sheet: {
      hook: "« The girl who serves, the shot which wins » : relie tes idées comme un pro.",
      blocks: [
        { h: "Les pronoms", t: "- **who** : personnes\n- **which** : choses, animaux\n- **that** : les deux (relatives déterminatives)\n- **whose** : possession (dont)\n- **where** : lieu" },
        { h: "Effacement", t: "Quand le pronom est **complément**, on peut l'omettre : The film (that) I saw was great." },
        { h: "Virgules", t: "Une relative entre virgules ajoute une info : My aunt, **who** lives in York, is a vet. (pas de « that » ici)" }
      ],
      example: "Althea Gibson is the woman who won Wimbledon in 1957.",
      keys: ["who = personne", "which = chose", "whose = dont (possession)"],
      trap: "Confondre whose (dont) et who's (who is).",
      tip: "Who se cherche une personne, which un objet."
    },
    videos: [ { label: "Les relatives", q: "pronoms relatifs anglais who which whose explication" } ],
    quiz: [
        { type: "qcm", q: "The girl ___ plays on court 3 is Irish.", a: ["who", "which", "whose", "where"], why: "Une personne, sujet.", emoji: "👧", art: "court" },
        { type: "qcm", q: "This is the racket ___ I bought.", a: ["which", "who", "whose", "where"], why: "Un objet.", emoji: "🛍️" },
        { type: "qcm", q: "That's the boy ___ mother is a judo coach.", a: ["whose", "who's", "which", "who"], why: "Possession.", emoji: "🥋" },
        { type: "input", q: "Complète : This is the club ___ I learnt to swim.", ok: ["where"], why: "Un lieu.", emoji: "🏊" },
        { type: "vf", q: "Dans « The match that I watched », on peut supprimer « that ».", ok: true, why: "Il est complément.", emoji: "📺" },
        { type: "vf", q: "Dans « Who's serving? », « who's » a le même sens que « whose ».", ok: false, why: "who's = who is / who has.", emoji: "🎾" },
        { type: "order", q: "Remets dans l'ordre.", items: ["I know", "a girl", "who", "plays", "three sports"], why: "Antécédent puis relatif.", emoji: "🏅" },
        { type: "match", q: "Le résumé du coach : associe.", pairs: [["who", "une personne"], ["which", "une chose"], ["whose", "la possession"], ["where", "un lieu"]], why: "Les relatifs à connaître.", emoji: "📋" }
      ]
  },
  {
    id: "3e-anglais-civilrights",
    title: "The Civil Rights Movement",
    theme: "Rencontres avec d'autres cultures",
    emoji: "✊",
    art: "dove",
    sheet: {
      hook: "En 1956, Althea Gibson est la première personne noire à gagner un tournoi de tennis du Grand Chelem, alors que la ségrégation sévit dans son pays.",
      blocks: [
        { h: "La ségrégation", t: "Dans le Sud des États-Unis, les lois **Jim Crow** séparaient Noirs et Blancs : écoles, bus, restaurants." },
        { h: "Les moments clés", t: "- **1954** : la Cour suprême juge la ségrégation scolaire inconstitutionnelle\n- **1955** : **Rosa Parks**, boycott des bus de Montgomery\n- **1963** : **Martin Luther King**, « I Have a Dream » à Washington" },
        { h: "Les victoires", t: "**Civil Rights Act (1964)** : fin légale de la ségrégation dans les lieux publics. **Voting Rights Act (1965)** : protection du droit de vote." }
      ],
      example: "Rosa Parks refused to give up her seat. This was the start of a long boycott.",
      keys: ["1955 : Rosa Parks", "1963 : discours de MLK", "1964 et 1965 : grandes lois"],
      trap: "Confondre la fin de l'esclavage (1865) et la fin de la ségrégation légale (années 1960).",
      tip: "55 le bus, 63 le rêve, 64 la loi."
    },
    videos: [ { label: "Civil Rights Movement", q: "Civil Rights Movement explained for students Rosa Parks Martin Luther King" } ],
    quiz: [
        { type: "qcm", q: "En 1956, Althea Gibson est la première personne noire à remporter un tournoi du Grand Chelem. Un an plus tôt, en 1955, qu'a fait Rosa Parks ?", a: ["She refused to give up her seat on a bus.", "She became President.", "She wrote the Constitution.", "She went to the Moon."], why: "À Montgomery, Alabama.", emoji: "🚌" },
        { type: "input", q: "Qui a prononcé « I Have a Dream » ? (nom de famille)", ok: ["King", "Martin Luther King", "Luther King", "Martin Luther King Jr", "Martin Luther King Junior"], why: "Martin Luther King Jr.", emoji: "🎤" },
        { type: "order", q: "Remets dans l'ordre chronologique.", items: ["End of slavery", "Rosa Parks", "I Have a Dream", "Voting Rights Act"], why: "1865, 1955, 1963, 1965.", emoji: "📅" },
        { type: "vf", q: "Les lois Jim Crow organisaient la ségrégation.", ok: true, why: "Surtout dans le Sud." },
        { type: "match", q: "Associe.", pairs: [["boycott", "refus d'utiliser ou d'acheter"], ["rights", "droits"], ["law", "loi"], ["march", "marche de protestation"]], why: "Le lexique de la lutte.", emoji: "✊" },
        { type: "vf", q: "Le Civil Rights Act date de 1864.", ok: false, why: "Il date de 1964." },
        { type: "qcm", q: "Que signifie « freedom » ?", a: ["la liberté", "l'égalité", "la paix", "la justice"], why: "free = libre.", emoji: "🕊️" },
        { type: "qcm", q: "Dans quelle ville a eu lieu le boycott des bus ?", a: ["Montgomery", "Boston", "Chicago", "Seattle"], why: "En Alabama.", emoji: "🏙️" }
      ]
  },
  {
    id: "3e-anglais-media",
    title: "Screens and social media",
    theme: "Langages",
    emoji: "📲",
    art: "phone",
    sheet: {
      hook: "Une vidéo de balle de match vue des millions de fois : likes, stories, scroll… sais-tu en débattre in English ?",
      blocks: [
        { h: "Vocabulaire", t: "**to post** (publier), **to share** (partager), **a follower** (abonné), **a screen** (écran), **fake news**, **privacy** (vie privée), **cyberbullying** (cyberharcèlement)." },
        { h: "Donner son avis", t: "**In my opinion**, ... / **I think (that)** ... / **I agree** / **I disagree** / **On the one hand... On the other hand...**" },
        { h: "Verbe + -ing", t: "Après **enjoy, spend time, stop** (arrêter de) : I enjoy **watching** videos. I spend hours **chatting**." }
      ],
      example: "In my opinion, social media can help young athletes, but they should protect their privacy.",
      keys: ["I agree (sans « am »)", "enjoy + -ing", "privacy = vie privée"],
      trap: "Dire « I am agree » : c'est « I agree ».",
      tip: "Agree est un verbe, pas un adjectif : il se débrouille seul."
    },
    videos: [ { label: "Social media debate", q: "social media vocabulary for students English debate" } ],
    quiz: [
        { type: "qcm", q: "Noah dit : « Sport is good for your health. » Tu es d'accord. Que réponds-tu ?", a: ["I agree with you.", "I am agree with you.", "I am agreed with you.", "I agreeing with you."], why: "agree est un verbe.", emoji: "🤝" },
        { type: "match", q: "Tu gères le compte du club de tennis : associe.", pairs: [["screen", "écran"], ["privacy", "vie privée"], ["follower", "abonné"], ["to share", "partager"]], why: "Le lexique du web.", emoji: "🌐" },
        { type: "input", q: "Complète : She enjoys ___ photos of matches. (take)", ok: ["taking"], why: "enjoy + -ing ; on enlève le e.", emoji: "📸" },
        { type: "vf", q: "« cyberbullying » désigne le cyberharcèlement.", ok: true, why: "bully = harceleur.", emoji: "🛡️" },
        { type: "order", q: "Remets dans l'ordre.", items: ["In my opinion,", "team sports", "are", "very", "useful"], why: "Avis, sujet, verbe.", emoji: "🏐" },
        { type: "qcm", q: "Débat sur la VAR au foot : « On the other hand » signifie :", a: ["d'un autre côté", "de l'autre main seulement", "en plus", "pour conclure"], why: "Pour nuancer.", emoji: "⚖️" },
        { type: "vf", q: "Une « fake news » sur ton joueur préféré, c'est une information vérifiée.", ok: false, why: "C'est une fausse information.", emoji: "📰" },
        { type: "qcm", q: "Stop ___ on your phone and join the team!", a: ["playing", "to playing", "played", "plays"], why: "stop + -ing = arrêter de.", emoji: "✋" }
      ]
  },
  {
    id: "3e-anglais-education",
    title: "Malala and the right to education",
    theme: "École et société",
    emoji: "📚",
    art: "book",
    sheet: {
      hook: "Tu râles quand le réveil sonne pour aller en cours ? Une ado a risqué sa vie pour avoir ce droit.",
      blocks: [
        { h: "Qui est Malala ?", t: "**Malala Yousafzai**, née au **Pakistan** en **1997**, défend le droit des filles à l'école. En **2012**, des talibans tirent sur elle. Elle survit et continue son combat. **Prix Nobel de la paix en 2014**." },
        { h: "make, let, allow", t: "- **make** someone **do** (obliger) : Mum makes me **tidy** my room.\n- **let** someone **do** (laisser) : Dad lets me **go** out.\n- **allow** someone **to do** (autoriser) : School allows us **to use** laptops." },
        { h: "Les mots du débat", t: "**a right** (un droit), **equality** (l'égalité), **to fight for** (se battre pour), **to deserve** (mériter), **free** (libre ou gratuit)." }
      ],
      example: "Every child should be allowed to go to school and to play sport.",
      keys: ["make / let + base verbale", "allow + to + verbe", "Malala : Nobel de la paix 2014"],
      trap: "« My father lets me to watch TV » : après let, pas de « to » !",
      tip: "Make et let filent sans « to » ; allow, lui, l'emmène avec lui."
    },
    videos: [ { label: "Malala's story", q: "Malala Yousafzai story in English for students" } ],
    quiz: [
        { type: "qcm", q: "My parents let me ___ to the tennis tournament.", a: ["go", "to go", "going", "went"], why: "let + base verbale, sans to.", emoji: "🎾" },
        { type: "qcm", q: "The coach doesn't allow us ___ phones during practice.", a: ["to use", "use", "using", "used"], why: "allow someone to do.", emoji: "📵" },
        { type: "qcm", q: "The coach made me ___ three laps.", a: ["run", "to run", "running", "ran"], why: "make + base verbale.", emoji: "🏃" },
        { type: "input", q: "« Faire du sport est un droit pour les filles comme pour les garçons. » Comment dit-on « un droit » ?", ok: ["right", "a right"], why: "a right.", emoji: "⚖️" },
        { type: "vf", q: "Malala Yousafzai a reçu le prix Nobel de la paix en 2014.", ok: true, why: "Elle avait 17 ans.", emoji: "🏅" },
        { type: "match", q: "Sur les terrains comme en classe : associe ces mots.", pairs: [["to fight for", "se battre pour"], ["equality", "l'égalité"], ["to deserve", "mériter"], ["free", "libre ou gratuit"]], why: "Les mots d'un grand combat.", emoji: "✊" },
        { type: "order", q: "Remets dans l'ordre.", items: ["My sister", "lets", "me", "borrow", "her racket"], why: "let + personne + base verbale.", emoji: "🎾", art: "tennis" },
        { type: "vf", q: "« The coach allowed me leave early » est correct.", ok: false, why: "Il manque to : allowed me to leave.", emoji: "🚪" }
      ]
  },
  {
    id: "3e-anglais-ireland",
    title: "Leaving Ireland",
    theme: "Voyages et migrations",
    emoji: "☘️",
    art: "ocean",
    sheet: {
      hook: "Chaque 17 mars, des villes du monde entier se parent de vert. Pourquoi ? Parce que des foules d'Irlandais ont un jour fait leurs valises.",
      blocks: [
        { h: "La Grande Famine", t: "De **1845** à **1852** environ, une maladie détruit les récoltes de **pommes de terre**, base de l'alimentation. Près d'**un million** de personnes meurent et plus d'un million émigrent." },
        { h: "Une diaspora", t: "Beaucoup partent vers les **États-Unis**, le Canada ou la Grande-Bretagne. Aujourd'hui, des millions de gens ont des ancêtres irlandais. On fête **St Patrick's Day** le **17 mars**." },
        { h: "had to, couldn't", t: "- **had to** : obligation dans le passé. They **had to** leave.\n- **could / couldn't** : possibilité passée. They **couldn't** find food.\nQuestion : **Did** they **have to** leave?" }
      ],
      example: "Many families had to leave because they couldn't afford food.",
      keys: ["Grande Famine : 1845-1852", "had to = passé de have to et de must", "St Patrick's Day : 17 mars"],
      trap: "« They musted leave » n'existe pas : au passé, on dit « had to ».",
      tip: "Must n'a pas de passé : il envoie son remplaçant, had to."
    },
    videos: [ { label: "The Great Famine", q: "Irish potato famine emigration explained for students" } ],
    quiz: [
        { type: "qcm", q: "Quelle culture est détruite par la maladie pendant la Grande Famine ?", a: ["potatoes", "wheat", "rice", "corn"], why: "La pomme de terre.", emoji: "🥔" },
        { type: "input", q: "Complète au passé (obligation) : It was raining, so the players ___ to stop.", ok: ["had"], why: "had to.", emoji: "🌧️" },
        { type: "qcm", q: "Les rugbymen irlandais jouent en vert. La fête irlandaise du 17 mars s'appelle :", a: ["St Patrick's Day", "Halloween", "Thanksgiving", "Bonfire Night"], why: "En l'honneur de saint Patrick.", emoji: "☘️" },
        { type: "vf", q: "« Did the players had to stop? » est correct.", ok: false, why: "Après did : Did the players have to stop?", emoji: "❓" },
        { type: "match", q: "Associe.", pairs: [["crop", "récolte"], ["to starve", "mourir de faim"], ["hope", "espoir"], ["ship", "navire"]], why: "Les mots de la traversée.", emoji: "🚢" },
        { type: "vf", q: "La Grande Famine irlandaise a eu lieu au XIXe siècle.", ok: true, why: "Elle commence en 1845.", emoji: "📅" },
        { type: "order", q: "Remets la question dans l'ordre.", items: ["Why", "did", "so many people", "leave", "Ireland?"], why: "Why + did + sujet + base verbale.", emoji: "🧳" },
        { type: "qcm", q: "« Yanis couldn't find his racket » signifie :", a: ["Yanis ne pouvait pas trouver sa raquette.", "Yanis ne devait pas trouver sa raquette.", "Yanis ne voulait pas sa raquette.", "Yanis n'aura pas sa raquette."], why: "couldn't = ne pouvait pas.", emoji: "🎾" }
      ]
  }
  ]
});
REV.add({
  level: "2de",
  subject: "anglais",
  chapters: [
  {
    id: "2de-anglais-perfectcontinuous",
    title: "Present perfect be + -ing",
    theme: "Grammaire",
    emoji: "⏳",
    art: "timeline",
    sheet: {
      hook: "« I've been waiting for a court for two hours! » La phrase officielle du club de tennis le samedi.",
      blocks: [
        { h: "Formation", t: "**have / has been + verbe-ing** : She has been studying." },
        { h: "Emploi", t: "Une activité commencée dans le passé qui **dure encore** (avec **for / since**) ou qui vient de cesser et laisse une **trace** : You're red. Have you been running?" },
        { h: "Simple ou continu ?", t: "Résultat ou quantité : I **have read** three books. Durée de l'activité : I **have been reading** all day. Verbes d'état (**know, like, own**) : forme simple." }
      ],
      example: "I have been playing tennis since 2020, and I have changed clubs only once.",
      keys: ["have been + -ing", "for = durée, since = départ", "know : jamais en -ing ici"],
      trap: "« I am waiting since one hour » : c'est « I have been waiting for an hour ».",
      tip: "Depuis + action encore en cours ? Pense « have been ...ing »."
    },
    videos: [ { label: "Present perfect continuous", q: "present perfect be + ing explication anglais lycée" } ],
    quiz: [
        { type: "qcm", q: "Inès started at 2. It's 4 now: she ___ for two hours.", a: ["has been training", "is training", "have been training", "has been train"], why: "3e personne : has been + -ing.", emoji: "🥵" },
        { type: "qcm", q: "I ___ my doubles partner since primary school.", a: ["have known", "have been knowing", "know", "am knowing"], why: "know est un verbe d'état.", emoji: "🎾" },
        { type: "input", q: "for ou since ? It's been raining on the court ___ this morning.", ok: ["since"], why: "Point de départ.", emoji: "🌧️", art: "court" },
        { type: "order", q: "Remets la question dans l'ordre.", items: ["How long", "have", "you", "been", "playing tennis?"], why: "How long + have + sujet + been + -ing.", emoji: "⏱️" },
        { type: "vf", q: "« I have been playing three matches » insiste sur le nombre de matchs terminés.", ok: false, why: "Pour la quantité : I have played three matches.", emoji: "🔢" },
        { type: "vf", q: "« Il s'échauffe depuis une heure » : « depuis une heure » se rend par « for an hour ».", ok: true, why: "Une durée : for.", emoji: "⏰" },
        { type: "match", q: "Préparation d'un marathon : associe les repères de durée.", pairs: [["for", "three weeks"], ["since", "Monday"], ["ago", "prétérit"], ["how long", "depuis combien de temps"]], why: "Les repères de durée.", emoji: "🏃" },
        { type: "qcm", q: "Your shoes are covered in clay. What ___ ?", a: ["have you been doing", "do you do", "did you been doing", "are you do"], why: "Trace visible d'une activité récente.", emoji: "👟" }
      ]
  },
  {
    id: "2de-anglais-pastperfect",
    title: "Past perfect",
    theme: "Grammaire",
    emoji: "⏮️",
    art: "quill",
    sheet: {
      hook: "Tu arrives : le match avait déjà commencé. Le past perfect, c'est le flashback d'avant le passé.",
      blocks: [
        { h: "Formation", t: "**had + participe passé**, à toutes les personnes : I had left, she had gone. Forme courte : **'d**." },
        { h: "Emploi", t: "Action **antérieure** à une autre action passée : When we arrived, the film **had started**." },
        { h: "Mots amis", t: "**already, just, never... before, after, by the time, as soon as**." }
      ],
      example: "By the time I got to the stadium, the match had started.",
      keys: ["had + participe passé", "Le passé du passé", "by the time = le temps que"],
      trap: "Utiliser le past perfect pour un seul fait passé isolé : le prétérit suffit.",
      tip: "Deux faits passés ? Le plus ancien prend « had »."
    },
    videos: [ { label: "Past perfect", q: "past perfect pluperfect explication anglais lycée" } ],
    quiz: [
        { type: "qcm", q: "When I arrived at the court, the match ___ already ___ .", a: ["had / started", "have / started", "did / start", "had / start"], why: "Antériorité : had + participe.", emoji: "🚪", art: "court" },
        { type: "input", q: "Participe passé de « begin » ? (The final had ___.)", ok: ["begun"], why: "begin, began, begun.", emoji: "🎬" },
        { type: "vf", q: "Au past perfect, l'auxiliaire reste « had » à toutes les personnes, même pour un champion.", ok: true, why: "I had, she had, they had.", emoji: "✅" },
        { type: "order", q: "Remets dans l'ordre.", items: ["She", "had", "never", "seen", "a tennis match"], why: "never entre had et le participe.", emoji: "🎾" },
        { type: "qcm", q: "Dans « After he had trained, he ate », qu'a-t-il fait en premier ?", a: ["s'entraîner", "manger", "les deux en même temps", "dormir"], why: "had trained est antérieur.", emoji: "🍽️" },
        { type: "match", q: "Tournoi à l'étranger : associe base et participe passé.", pairs: [["leave", "left"], ["fly", "flown"], ["choose", "chosen"], ["drive", "driven"]], why: "Irréguliers.", emoji: "✈️" },
        { type: "vf", q: "« He'd won » peut signifier « he had won ».", ok: true, why: "'d + participe = had.", emoji: "🥇" },
        { type: "qcm", q: "I was tired because I ___ two matches.", a: ["had played", "have played", "play", "had play"], why: "La cause précède.", emoji: "😓" }
      ]
  },
  {
    id: "2de-anglais-reported",
    title: "Le discours indirect",
    theme: "Grammaire",
    emoji: "🗯️",
    art: "newspaper",
    sheet: {
      hook: "« Il paraît qu'elle a dit qu'elle gagnerait le tournoi… » : la base de tout bon potin, en version grammaticale.",
      blocks: [
        { h: "say / tell", t: "**say** (to someone) / **tell someone** : He **said** (that)... / He **told me** (that)..." },
        { h: "Concordance", t: "Verbe introducteur au passé :\n- présent → prétérit\n- prétérit / present perfect → past perfect\n- will → would ; can → could" },
        { h: "Questions et ordres", t: "Question : ordre sujet-verbe, avec **if / whether** si réponse oui/non. Ordre : **tell / ask + someone + (not) to** + verbe." }
      ],
      example: "“I will train with you,” she said. → She said she would train with me.",
      keys: ["will → would", "Pas d'inversion dans la question indirecte", "told me to / not to"],
      trap: "« He said me » : on dit « He told me » ou « He said to me ».",
      tip: "Tell veut toujours quelqu'un à qui raconter."
    },
    videos: [ { label: "Reported speech", q: "discours indirect anglais reported speech explication lycée" } ],
    quiz: [
        { type: "qcm", q: "“I am ready to serve.” → He said he ___ ready to serve.", a: ["was", "is being", "has", "were being"], why: "présent → prétérit.", emoji: "🎾" },
        { type: "qcm", q: "The coach ___ me that I was in the team.", a: ["told", "said", "say", "spoke"], why: "tell + personne.", emoji: "📢" },
        { type: "qcm", q: "“Where do you train?” → He asked me where ___.", a: ["I trained", "did I train", "do I train", "trained I"], why: "Pas d'inversion.", emoji: "🏟️" },
        { type: "input", q: "“I can swim.” → She said she ___ swim.", ok: ["could"], why: "can → could.", emoji: "🏊" },
        { type: "order", q: "“Don't move!” → Remets dans l'ordre.", items: ["The umpire", "told", "him", "not", "to move"], why: "told + personne + not to.", emoji: "✋" },
        { type: "match", q: "Conférence de presse : associe direct et indirect.", pairs: [["will", "would"], ["can", "could"], ["may", "might"], ["am", "was"]], why: "Le recul d'un temps.", emoji: "🎙️" },
        { type: "vf", q: "« He asked if I played rugby » : une question oui/non est introduite par « if » (ou « whether »).", ok: true, why: "if / whether : réponse oui ou non.", emoji: "🏉" },
        { type: "vf", q: "« The coach said me the score » est correct.", ok: false, why: "The coach told me the score.", emoji: "🤷" }
      ]
  },
  {
    id: "2de-anglais-conditionals",
    title: "Conditionnels 2 et 3, I wish",
    theme: "Grammaire",
    emoji: "🌀",
    art: "dice",
    sheet: {
      hook: "« Si seulement j'avais servi plus fort… » : le conditionnel des regrets du lendemain de match.",
      blocks: [
        { h: "Irréel du présent", t: "**If + prétérit, would + base** : If I knew, I would tell you." },
        { h: "Irréel du passé", t: "**If + past perfect, would have + participe** : If I **had revised**, I **would have passed**." },
        { h: "I wish", t: "- souhait présent : I wish I **had** more time.\n- regret passé : I wish I **had listened**." }
      ],
      example: "If we had left earlier, we would not have missed the match.",
      keys: ["Jamais would dans la subordonnée en if", "would have + participe", "I wish + temps décalé"],
      trap: "« If I would have known » : correct : « If I had known ».",
      tip: "Chaque conditionnel recule d'un cran dans le temps."
    },
    videos: [ { label: "Third conditional", q: "third conditional I wish explication anglais lycée" } ],
    quiz: [
        { type: "qcm", q: "If I had seen you at the stadium, I ___ hello.", a: ["would have said", "would say", "had said", "will say"], why: "Irréel du passé.", emoji: "👋" },
        { type: "qcm", q: "If she ___ harder, she would have won.", a: ["had trained", "would train", "trains", "has trained"], why: "If + past perfect.", emoji: "🏅" },
        { type: "qcm", q: "I wish I ___ serve like a pro.", a: ["could", "can", "will", "am able"], why: "Souhait : prétérit de can.", emoji: "🎾", art: "tennis" },
        { type: "vf", q: "« If I would have trained » est la forme recommandée.", ok: false, why: "If I had trained.", emoji: "🤔" },
        { type: "input", q: "Complète : If I ___ you, I would join the team. (be)", ok: ["were", "was"], why: "were (was à l'oral).", emoji: "🤝" },
        { type: "order", q: "Remets dans l'ordre.", items: ["I wish", "I", "had", "trained", "more"], why: "Regret : past perfect.", emoji: "😩" },
        { type: "match", q: "Avant la finale : associe.", pairs: [["If I win,", "I will be happy."], ["If I won,", "I would be happy."], ["If I had won,", "I would have been happy."]], why: "Possible, irréel présent, irréel passé.", emoji: "🏆" },
        { type: "vf", q: "« I wish I had a new racket » signifie que je n'en ai pas.", ok: true, why: "Souhait contraire à la réalité.", emoji: "🏸" }
      ]
  },
  {
    id: "2de-anglais-gerund",
    title: "-ing ou to + verbe ?",
    theme: "Grammaire",
    emoji: "🧲",
    art: "gears",
    sheet: {
      hook: "Comme les supporters, chaque verbe a son équipe : -ing ou to. Il faut connaître ses couleurs !",
      blocks: [
        { h: "+ -ing", t: "**enjoy, avoid, finish, mind, keep, suggest** et après une **préposition** : good **at** draw**ing**." },
        { h: "+ to", t: "**want, decide, hope, promise, learn, refuse** : I decided **to leave**." },
        { h: "Le sens change", t: "- **stop smoking** (arrêter de) / **stop to smoke** (s'arrêter pour)\n- **remember to call** (penser à) / **remember calling** (se souvenir d'avoir)" }
      ],
      example: "I'm looking forward to seeing you play. (ici « to » est une préposition)",
      keys: ["préposition + -ing", "enjoy -ing ; want to", "look forward to + -ing"],
      trap: "« I look forward to see you » : il faut « seeing ».",
      tip: "Envie d'avenir (want, hope, decide) : souvent « to »."
    },
    videos: [ { label: "Gerund or infinitive", q: "gérondif ou infinitif anglais explication lycée" } ],
    quiz: [
        { type: "qcm", q: "I enjoy ___.", a: ["swimming", "to swim", "swim", "swam"], why: "enjoy + -ing.", emoji: "🏊" },
        { type: "qcm", q: "She decided ___ abroad.", a: ["to train", "training", "train", "trained"], why: "decide + to.", emoji: "✈️" },
        { type: "qcm", q: "He is good at ___ tennis.", a: ["playing", "play", "to play", "played"], why: "Après une préposition : -ing.", emoji: "🎾", art: "tennis" },
        { type: "vf", q: "À la mi-temps, « I stopped to drink » signifie que j'ai arrêté de boire.", ok: false, why: "Je me suis arrêté pour boire.", emoji: "🥤" },
        { type: "input", q: "Complète : I look forward to ___ you on court. (see)", ok: ["seeing"], why: "look forward to + -ing.", emoji: "👀" },
        { type: "match", q: "Associe le verbe et la suite.", pairs: [["avoid", "getting injured"], ["hope", "to win the final"], ["finish", "doing my warm-up"], ["refuse", "to give up"]], why: "Chacun sa construction.", emoji: "🧲" },
        { type: "vf", q: "Pour dire « gagner sans perdre un set » : après « without », on met la forme en -ing.", ok: true, why: "without losing a set.", emoji: "🥇" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Do you", "mind", "passing", "the ball?"], why: "mind + -ing.", emoji: "⚽" }
      ]
  },
  {
    id: "2de-anglais-selfimage",
    title: "Selfies and self-image",
    theme: "Représentation de soi et rapport à autrui",
    emoji: "🤳",
    art: "palette",
    sheet: {
      hook: "Douze selfies après le match, trois filtres et un « je suis pas terrible » : l'image de soi, les peintres y pensaient bien avant toi.",
      blocks: [
        { h: "Image et normes", t: "**self-image** (image de soi), **beauty standards** (canons de beauté), **peer pressure** (pression du groupe), **to fit in** (se fondre dans le groupe), **to stand out** (se démarquer)." },
        { h: "look, look like, look as if", t: "- **look** + adjectif : You look **tired**.\n- **look like** + nom : She looks like **her mother**.\n- **look as if** + phrase : It looks as if **he has won**." },
        { h: "L'ordre des adjectifs", t: "**Opinion, size, age, shape, colour, origin, material**, puis le nom :\na **beautiful old French** painting ; a **small red leather** bag." }
      ],
      example: "In Victorian England, the Pre-Raphaelite painters often showed women with long flowing hair: a very particular idea of beauty.",
      keys: ["look + adjectif, look like + nom", "L'opinion passe avant la couleur et l'origine", "to fit in est le contraire de to stand out"],
      trap: "« She looks like tired » : devant un adjectif seul, on dit « She looks tired ».",
      tip: "Retiens OSASCOM : Opinion, Size, Age, Shape, Colour, Origin, Material."
    },
    videos: [ { label: "look, look like, look as if", q: "look, look like, look as if explication anglais lycée" }, { label: "Beauty standards", q: "beauty standards and social media English lesson B1" } ],
    quiz: [
        { type: "qcm", q: "You look ___ after that match!", a: ["exhausted", "like exhausted", "as exhausted", "like to be exhausted"], why: "look + adjectif.", emoji: "😵" },
        { type: "qcm", q: "With that cup, he looks ___ a champion.", a: ["like", "as", "as if", "likely"], why: "look like + nom.", emoji: "🏆", art: "trophy" },
        { type: "qcm", q: "Quel est le bon ordre ?", a: ["a nice big red sports bag", "a red big nice sports bag", "a big red nice sports bag", "a red nice big sports bag"], why: "Opinion, taille, puis couleur.", emoji: "🎒" },
        { type: "input", q: "Complète : It looks ___ if she's going to win.", ok: ["as"], why: "look as if + phrase.", emoji: "🎾" },
        { type: "match", q: "Dans un vestiaire comme ailleurs : associe.", pairs: [["to fit in", "se fondre dans le groupe"], ["to stand out", "se démarquer"], ["peer pressure", "pression du groupe"], ["self-esteem", "estime de soi"]], why: "Le lexique de l'image de soi.", emoji: "🪞" },
        { type: "vf", q: "« She looks like a tennis star » signifie « elle ressemble à une star du tennis ».", ok: true, why: "look like + nom = ressembler à.", emoji: "⭐" },
        { type: "order", q: "Remets dans l'ordre.", items: ["She", "is wearing", "a beautiful", "long", "white skirt"], why: "Opinion, longueur, couleur, nom.", emoji: "👗" },
        { type: "vf", q: "La confrérie des peintres préraphaélites naît en Angleterre au XIXe siècle, comme le tournoi de Wimbledon.", ok: true, why: "En 1848, avec notamment Rossetti et Millais.", emoji: "🎨" }
      ]
  },
  {
    id: "2de-anglais-generations",
    title: "Boomers, Gen Z and co",
    theme: "Vivre entre générations",
    emoji: "👵",
    art: "network",
    sheet: {
      hook: "« À mon époque, on jouait avec des raquettes en bois ! » Voici de quoi répondre à table… en anglais.",
      blocks: [
        { h: "Les générations", t: "Repères courants (les dates varient un peu selon les auteurs) :\n- **baby boomers** : nés vers 1946-1964\n- **Generation X** : vers 1965-1980\n- **millennials** : vers 1981-1996\n- **Gen Z** : vers 1997-2012" },
        { h: "used to", t: "**used to + base verbale** : une habitude ou un état **passés**, terminés.\nMy gran **used to** write letters.\nNégation : **didn't use to** ; question : **Did** you **use to**...?" },
        { h: "be used to, get used to", t: "**be used to + nom ou -ing** : être habitué à. I'm used to **getting** up early.\n**get used to** : s'habituer à. Grandpa is getting used to his tablet." }
      ],
      example: "My grandparents used to play tennis with wooden rackets. Now they are getting used to lighter ones.",
      keys: ["used to + base : avant (mais plus maintenant)", "be used to + -ing : être habitué à", "get used to : s'habituer à"],
      trap: "« I'm used to wake up early » : après be used to, il faut -ing : « waking up ».",
      tip: "Be ou get devant « used to » ? Alors -ing derrière."
    },
    videos: [ { label: "used to et be used to", q: "used to, be used to, get used to explication anglais lycée" } ],
    quiz: [
        { type: "qcm", q: "My grandfather ___ play tennis when he was young.", a: ["used to", "was used to", "is used to", "uses to"], why: "Habitude passée : used to + base verbale.", emoji: "👴" },
        { type: "qcm", q: "I'm not used to ___ so early for training.", a: ["getting up", "get up", "got up", "gets up"], why: "be used to + -ing.", emoji: "⏰" },
        { type: "vf", q: "« Did you used to play rugby? » est la forme correcte.", ok: false, why: "Après did : use to, sans d.", emoji: "🏉" },
        { type: "input", q: "Complète avec « get » : She is slowly ___ used to her new tennis club.", ok: ["getting"], why: "get used to = s'habituer à.", emoji: "🎾", art: "tennis" },
        { type: "match", q: "Tournoi des familles : associe.", pairs: [["grandparents", "les grands-parents"], ["grandchildren", "les petits-enfants"], ["a teenager", "un adolescent"], ["the elderly", "les personnes âgées"]], why: "La famille au grand complet.", emoji: "👨‍👩‍👧‍👦" },
        { type: "qcm", q: "« I used to play in Leeds » signifie :", a: ["Avant, je jouais à Leeds (ce n'est plus le cas).", "Je suis habitué à jouer à Leeds.", "Je m'habitue à jouer à Leeds.", "J'ai l'habitude d'aller à Leeds."], why: "used to = avant.", emoji: "🏟️" },
        { type: "order", q: "Remets dans l'ordre.", items: ["My grandparents", "didn't use to", "watch", "matches online"], why: "Négation : didn't use to + base verbale.", emoji: "📵" },
        { type: "vf", q: "Au grand match des générations, les millennials sont nés avant les baby boomers.", ok: false, why: "Bien après : vers 1981-1996.", emoji: "📅" }
      ]
  },
  {
    id: "2de-anglais-australia",
    title: "Australia: facing the past",
    theme: "Le passé dans le présent",
    emoji: "🪃",
    art: "earth",
    sheet: {
      hook: "En 2000, à Sydney, l'athlète aborigène Cathy Freeman allume la flamme olympique. L'Australie apprend à regarder son histoire en face.",
      blocks: [
        { h: "Les premiers habitants", t: "Les **Aborigènes** (**Aboriginal Australians**) vivent en Australie depuis des dizaines de milliers d'années, bien avant la colonisation britannique commencée en **1788**. Peintures rupestres et récits transmis en témoignent." },
        { h: "Les « Stolen Generations »", t: "Pendant une grande partie du XXe siècle, des enfants aborigènes ont été **enlevés à leurs familles**. En **2008**, le Premier ministre **Kevin Rudd** présente des excuses officielles." },
        { h: "Deviner le passé", t: "**Modal + have + participe passé** :\n- **must have** : c'est presque sûr (ils ont dû…)\n- **might have** : c'est possible\n- **can't have** : c'est impossible" }
      ],
      example: "These rock paintings are very old: they must have been important to the people who made them.",
      keys: ["1788 : début de la colonisation britannique", "2008 : excuses officielles", "must have + participe = a sûrement"],
      trap: "« He must has forgotten » : après un modal, c'est toujours « have », jamais « has ».",
      tip: "Must have : le détective sûr de lui. Might have : le détective qui hésite."
    },
    videos: [ { label: "The Stolen Generations", q: "Stolen Generations Australia apology explained for students" }, { label: "must have, might have", q: "must have might have can't have explication anglais lycée" } ],
    quiz: [
        { type: "qcm", q: "The tennis courts are all wet. It ___ rained during the night.", a: ["must have", "must has", "must to have", "must"], why: "Déduction sur le passé : must have + participe.", emoji: "🌧️", art: "court" },
        { type: "qcm", q: "He was at home all day, so he ___ been at the match.", a: ["can't have", "must have", "can't has", "didn't have"], why: "C'est impossible : can't have.", emoji: "🏠" },
        { type: "input", q: "Sydney a accueilli les JO de 2000. En quelle année commence la colonisation britannique de l'Australie ?", ok: ["1788"], why: "Arrivée de la « First Fleet », la première flotte.", emoji: "⛵" },
        { type: "vf", q: "En 2008, le Premier ministre australien a présenté des excuses aux Stolen Generations.", ok: true, why: "Kevin Rudd, devant le Parlement.", emoji: "🤝" },
        { type: "vf", q: "Les Aborigènes, peuple de la championne de tennis Evonne Goolagong, sont arrivés après les Britanniques.", ok: false, why: "Ils y vivent depuis des dizaines de milliers d'années.", emoji: "🌏" },
        { type: "match", q: "Après le match, le détective enquête : associe.", pairs: [["must have", "c'est presque certain"], ["might have", "c'est possible"], ["can't have", "c'est impossible"], ["should have", "on aurait dû"]], why: "Le kit du détective.", emoji: "🔍" },
        { type: "qcm", q: "Tom offers « an apology » to the umpire. Que signifie « an apology » ?", a: ["des excuses", "une apologie", "un mensonge", "une fête"], why: "Faux ami : an apology = des excuses.", emoji: "🙇" },
        { type: "order", q: "Remets dans l'ordre.", items: ["She", "might", "have", "left", "her racket"], why: "Modal + have + participe passé.", emoji: "🎾" }
      ]
  },
  {
    id: "2de-anglais-commonwealth",
    title: "India and the Commonwealth",
    theme: "Les pays du Commonwealth",
    emoji: "🪷",
    art: "globe",
    sheet: {
      hook: "Thé, cricket, anglais parlé sur plusieurs continents : un héritage à décrypter.",
      blocks: [
        { h: "L'Empire britannique", t: "Au XIXe et au début du XXe siècle, il est très étendu. L'**Inde** en est un territoire majeur (**the Raj**, sous la Couronne à partir de **1858**)." },
        { h: "L'indépendance", t: "**Gandhi** prône la **non-violence** (Salt March, **1930**). L'Inde devient indépendante le **15 août 1947**, avec la **partition** et la création du Pakistan." },
        { h: "Le Commonwealth", t: "Association volontaire d'**États** (plus de cinquante), dont beaucoup d'anciennes colonies. **English** reste une langue officielle en Inde, avec le **hindi**." }
      ],
      example: "India gained independence in 1947 after a long struggle against British rule, but it kept its love of cricket.",
      keys: ["Raj : 1858-1947", "Gandhi et la non-violence", "Commonwealth : adhésion volontaire"],
      trap: "Confondre Commonwealth et Empire : les membres actuels sont des États souverains.",
      tip: "47 : l'Inde prend son envol."
    },
    videos: [ { label: "Indian independence", q: "Indian independence 1947 Gandhi explained for students" } ],
    quiz: [
        { type: "input", q: "L'Inde, grande nation du cricket, devient indépendante en quelle année ?", ok: ["1947"], why: "Le 15 août 1947.", emoji: "🏏" },
        { type: "qcm", q: "Quelle méthode Gandhi défendait-il ?", a: ["non-violent resistance", "armed revolution", "exile", "military alliance"], why: "La résistance non violente.", emoji: "🕊️" },
        { type: "vf", q: "Le Pakistan, autre grande nation du cricket, est créé par la partition de 1947.", ok: true, why: "En même temps que l'indépendance de l'Inde.", emoji: "🗺️" },
        { type: "order", q: "Trois étapes, comme trois sets : remets dans l'ordre.", items: ["The Raj begins", "The Salt March", "Independence"], why: "1858, 1930, 1947.", emoji: "📅" },
        { type: "match", q: "Cricket et hockey sont arrivés en Inde avec les Britanniques. Associe ces mots d'histoire.", pairs: [["rule", "domination, pouvoir"], ["struggle", "lutte"], ["heritage", "héritage, patrimoine"], ["freedom", "liberté"]], why: "Le lexique historique.", emoji: "📚" },
        { type: "vf", q: "Toutes les anciennes colonies britanniques sont obligées d'adhérer au Commonwealth, connu pour ses Jeux.", ok: false, why: "L'adhésion est volontaire.", emoji: "🥇" },
        { type: "qcm", q: "La Salt March protestait contre :", a: ["the British salt tax and monopoly", "the price of tea", "the railway", "cricket rules"], why: "Un impôt très symbolique.", emoji: "🧂" },
        { type: "vf", q: "En Inde, où le cricket est roi, l'anglais est une des langues officielles de l'Union.", ok: true, why: "Avec le hindi.", emoji: "🗣️" }
      ]
  },
  {
    id: "2de-anglais-environment",
    title: "Saving the planet",
    theme: "Défis et transitions",
    emoji: "🌍",
    art: "ecosystem",
    sheet: {
      hook: "Gourde au bord du court, vélo pour l'entraînement, maillot de seconde main : ton quotidien mérite son vocabulaire anglais.",
      blocks: [
        { h: "Vocabulaire", t: "**climate change**, **global warming** (réchauffement), **greenhouse gases** (gaz à effet de serre), **renewable energy**, **waste** (déchets, gaspillage), **endangered species**." },
        { h: "Proposer des solutions", t: "**We should** recycle. **We could** cycle to school. **How about** planting trees? (+ -ing) **Why don't we** save water?" },
        { h: "Cause et conséquence", t: "**because of** + nom, **due to**, **therefore** (par conséquent), **so**, **in order to** (afin de)." }
      ],
      example: "Some ski resorts are struggling because of global warming. Therefore, we must act.",
      keys: ["waste = déchets / gaspiller", "How about + -ing", "because of + nom"],
      trap: "Dire « because of it is hot » : devant une phrase, c'est « because ».",
      tip: "Reduce, reuse, recycle : les trois R."
    },
    videos: [ { label: "Climate change in English", q: "climate change vocabulary explained for students" } ],
    quiz: [
        { type: "match", q: "Après le match, on trie ! Associe ces mots verts.", pairs: [["waste", "déchets"], ["renewable", "renouvelable"], ["endangered", "menacé"], ["greenhouse", "serre"]], why: "Le vocabulaire vert.", emoji: "♻️" },
        { type: "qcm", q: "How about ___ your bike to go to practice?", a: ["using", "use", "to use", "used"], why: "How about + -ing.", emoji: "🚴" },
        { type: "qcm", q: "The match was cancelled ___ the storm.", a: ["because of", "because", "so", "therefore"], why: "Suivi d'un nom.", emoji: "⛈️", art: "court" },
        { type: "vf", q: "Les skieurs le savent : « global warming » désigne le réchauffement climatique mondial.", ok: true, why: "warm = chaud.", emoji: "⛷️" },
        { type: "input", q: "Au club, on suit les 3 R : Reduce, reuse, ___", ok: ["recycle"], why: "Réduire, réutiliser, recycler.", emoji: "🔄" },
        { type: "order", q: "Remets dans l'ordre.", items: ["We", "should", "walk", "to the stadium"], why: "should + base verbale.", emoji: "🚶" },
        { type: "vf", q: "Dans « It rained. Therefore, the match stopped. », « therefore » signifie « pourtant ».", ok: false, why: "Il signifie « par conséquent ».", emoji: "☔" },
        { type: "qcm", q: "Pour éclairer le stade, laquelle de ces énergies est renouvelable ?", a: ["wind power", "coal", "oil", "natural gas"], why: "Le vent se renouvelle.", emoji: "💡" }
      ]
  },
  {
    id: "2de-anglais-remix",
    title: "Old stories, new remixes",
    theme: "Créer et recréer",
    emoji: "🎭",
    art: "theatre",
    sheet: {
      hook: "Deux clubs rivaux, deux ados amoureux : encore un remix ! Il y a plus de 400 ans, avec « Roméo et Juliette », Shakespeare remixait déjà une histoire plus ancienne.",
      blocks: [
        { h: "Des classiques recyclés", t: "- **Romeo and Juliet** (Shakespeare, vers 1595) inspire la comédie musicale **West Side Story** (1957)\n- **Emma** (Jane Austen) inspire le film **Clueless** (1995)\n- la légende de **Robin Hood** revient sans cesse à l'écran" },
        { h: "Les mots de la création", t: "**to be based on** (être adapté de), **to be inspired by** (s'inspirer de), **a remake**, **an adaptation**, **the plot** (l'intrigue), **a character** (un personnage)." },
        { h: "Nuancer", t: "- **although** + phrase : Although it is old, I love it.\n- **despite** + nom ou -ing : Despite **its age**, it still works.\n- **whereas** (alors que), **however** (cependant)" }
      ],
      example: "West Side Story is based on Romeo and Juliet. However, it takes place in New York, whereas the play is set in Verona.",
      keys: ["be based on = être adapté de", "although + sujet + verbe", "despite + nom ou -ing"],
      trap: "« Despite of » n'existe pas : c'est « despite » tout seul, ou « in spite of ».",
      tip: "Despite est un solitaire (pas de « of ») ; in spite of voyage à trois."
    },
    videos: [ { label: "although ou despite ?", q: "although despite in spite of explication anglais lycée" }, { label: "Romeo and Juliet remixed", q: "Romeo and Juliet modern adaptations West Side Story explained" } ],
    quiz: [
        { type: "qcm", q: "___ it was raining, we played tennis.", a: ["Although", "Despite", "In spite of", "However"], why: "Devant une phrase (sujet + verbe) : although.", emoji: "☔" },
        { type: "qcm", q: "___ the rain, they finished the match.", a: ["Despite", "Although", "Whereas", "However"], why: "Devant un nom : despite.", emoji: "🌧️", art: "court" },
        { type: "vf", q: "« Despite of the crowd » est correct.", ok: false, why: "Despite the crowd, ou in spite of the crowd.", emoji: "📣" },
        { type: "input", q: "Complète : The sports film is based ___ a famous novel.", ok: ["on", "upon"], why: "be based on.", emoji: "📖" },
        { type: "qcm", q: "Deux familles rivales comme deux clubs ennemis ! Qui a écrit « Romeo and Juliet » ?", a: ["William Shakespeare", "Jane Austen", "Charles Dickens", "Mary Shelley"], why: "Vers 1595.", emoji: "✒️" },
        { type: "match", q: "Critique d'un film de sport : associe.", pairs: [["the plot", "l'intrigue"], ["a character", "un personnage"], ["a play", "une pièce de théâtre"], ["a novel", "un roman"]], why: "Les mots de la critique.", emoji: "🎟️" },
        { type: "vf", q: "Soirée ciné après le tournoi : le film « Clueless » s'inspire du roman « Emma » de Jane Austen.", ok: true, why: "Une Emma version lycée de Beverly Hills.", emoji: "🍿" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Although", "the rain", "is heavy,", "they", "keep playing"], why: "Although + phrase, puis la principale.", emoji: "🏸" }
      ]
  }
  ]
});
