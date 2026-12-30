REV.add({
  level: "4e",
  subject: "allemand",
  chapters: [
  {
    id: "4e-allemand-famille",
    title: "Me présenter et ma famille",
    theme: "École et société",
    emoji: "👨‍👩‍👧",
    art: "city",
    sheet: {
      hook: "Nouveau partenaire de double à Hambourg ? Présente-toi avant qu'il croie que ton chat est ton frère.",
      blocks: [
        { h: "Me présenter", t: "- **Ich heiße** Léa. (Je m'appelle Léa.)\n- **Ich bin** 13 Jahre alt. (J'ai 13 ans.)\n- **Ich wohne in** Lyon. (J'habite à Lyon.)\n- **Ich komme aus** Frankreich. (Je viens de France.)" },
        { h: "La famille", t: "**der Vater** (père), **die Mutter** (mère), **der Bruder** (frère), **die Schwester** (sœur), **die Eltern** (parents), **die Großeltern** (grands-parents)." },
        { h: "Mon, ma, mes", t: "- masculin et neutre : **mein** Bruder, **mein** Kind\n- féminin et pluriel : **meine** Schwester, **meine** Eltern\nAvec **ton**, même principe : **dein**, **deine**." }
      ],
      example: "Ich heiße Tom. Ich bin vierzehn Jahre alt und spiele Tennis. Mein Vater heißt Paul und meine Schwester heißt Emma.",
      keys: ["Les noms communs prennent une majuscule", "mein / meine selon le genre et le nombre", "Pour l'âge : ich BIN ... Jahre alt"],
      trap: "Dire « Ich habe 13 Jahre » : en allemand, on EST âgé, on n'« a » pas son âge.",
      tip: "Die Mutter, die Schwester, die Tante : les femmes de la famille sont « die ». Facile !"
    },
    videos: [ { label: "Se présenter en allemand", q: "se présenter en allemand collège cours" } ],
    quiz: [
        { type: "qcm", q: "Au club de tennis, comment dire « J'ai 13 ans » ?", a: ["Ich bin 13 Jahre alt.", "Ich habe 13 Jahre.", "Ich bin 13 alt Jahre.", "Ich habe 13 alt."], why: "L'âge se dit avec sein : ich bin ... Jahre alt.", emoji: "🎂" },
        { type: "qcm", q: "Complète : Das ist ___ Schwester. Sie spielt Tennis.", a: ["meine", "mein", "meinen", "meinem"], why: "Schwester est féminin : meine.", emoji: "🎾" },
        { type: "match", q: "Toute la famille joue au volley ! Associe.", pairs: [["der Vater", "le père"], ["die Mutter", "la mère"], ["der Bruder", "le frère"], ["die Schwester", "la sœur"]], why: "La base de la famille !", emoji: "🏐" },
        { type: "input", q: "Complète (je viens de France) : Ich spiele Tennis und komme ___ Frankreich.", ok: ["aus"], why: "kommen aus = venir de.", emoji: "🇫🇷" },
        { type: "vf", q: "Dans « Meine Eltern spielen Golf », « die Eltern » désigne les parents.", ok: true, why: "die Eltern est un pluriel.", emoji: "⛳" },
        { type: "vf", q: "On dit « meine Bruder spielt Fußball ».", ok: false, why: "Bruder est masculin : mein Bruder.", emoji: "⚽" },
        { type: "order", q: "Une handballeuse se présente : remets la phrase dans l'ordre (commence par Ich).", items: ["Ich", "wohne", "in", "Berlin"], why: "Sujet, verbe en 2e position, puis le complément.", emoji: "🤾" },
        { type: "input", q: "Au tournoi, tu te présentes. Écris en allemand « Je m'appelle » (2 mots).", ok: ["Ich heiße", "ich heiße", "Ich heisse", "ich heisse"], why: "heißen = s'appeler.", emoji: "🙋" }
      ]
  },
  {
    id: "4e-allemand-ecole",
    title: "À l'école",
    theme: "École et société",
    emoji: "🎒",
    art: "book",
    sheet: {
      hook: "En Allemagne, beaucoup de cours finissent tôt : l'après-midi, direction le club ! Jaloux ? Apprends d'abord à dire « Mathe ».",
      blocks: [
        { h: "Les matières", t: "**Mathe**, **Deutsch**, **Englisch**, **Geschichte** (histoire), **Erdkunde** (géographie), **Sport**, **Kunst** (arts plastiques)." },
        { h: "Le matériel", t: "- **der** Bleistift (crayon), **der** Kuli (stylo bille)\n- **die** Schere (ciseaux), **die** Tasche (sac)\n- **das** Heft (cahier), **das** Buch (livre)" },
        { h: "Dire ses goûts", t: "- **Ich mag** Sport. (J'aime le sport.)\n- **Mein Lieblingsfach ist** Kunst. (Ma matière préférée est...)\n- un : **ein** (masc. / neutre), **eine** (fém.)" }
      ],
      example: "Am Montag habe ich Mathe und Deutsch. Mein Lieblingsfach ist Sport.",
      keys: ["der = masculin, die = féminin, das = neutre", "Lieblings- + nom = ... préféré", "am Montag = le lundi"],
      trap: "Le genre ne suit pas le français : das Buch est neutre, die Schere est un singulier alors qu'on dit « les ciseaux ».",
      tip: "Apprends chaque nom AVEC son article, comme un duo inséparable."
    },
    videos: [ { label: "L'école en allemand", q: "vocabulaire école allemand collège die Schule" } ],
    quiz: [
        { type: "qcm", q: "Yanis lit un livre sur le tennis. Quel est l'article de « Buch » (livre) ?", a: ["das", "der", "die", "den"], why: "das Buch : neutre.", emoji: "📕" },
        { type: "match", q: "Avant le cours de sport : associe les matières.", pairs: [["Geschichte", "histoire"], ["Erdkunde", "géographie"], ["Kunst", "arts plastiques"], ["Deutsch", "allemand"]], why: "Ton emploi du temps en version allemande.", emoji: "🗓️" },
        { type: "qcm", q: "On demande à un champion « Was ist dein Lieblingsfach? ». On veut connaître :", a: ["sa matière préférée", "son professeur préféré", "son livre préféré", "son camarade préféré"], why: "Fach = matière, Liebling = chouchou.", emoji: "🎤" },
        { type: "vf", q: "Pour couper le grip de sa raquette, Lina prend « die Schere » : ce nom est singulier.", ok: true, why: "Le pluriel est die Scheren.", emoji: "✂️" },
        { type: "input", q: "Complète : ___ Montag habe ich Tennis. (le lundi)", ok: ["Am", "am", "Jeden", "jeden"], why: "am + jour de la semaine.", emoji: "🎾" },
        { type: "qcm", q: "Complète : Das ist ___ Sporttasche.", a: ["eine", "ein", "einen", "einem"], why: "Tasche est féminin : eine.", emoji: "🎒", art: "tennis" },
        { type: "order", q: "Semaine d'entraînement : remets les jours dans l'ordre.", items: ["Montag", "Dienstag", "Mittwoch", "Donnerstag"], why: "lundi, mardi, mercredi, jeudi.", emoji: "📅" },
        { type: "vf", q: "Le coach note les scores dans « das Heft » : ce mot signifie le cahier.", ok: true, why: "Heft = cahier.", emoji: "📝" }
      ]
  },
  {
    id: "4e-allemand-present",
    title: "Loisirs et verbes au présent",
    theme: "Grammaire",
    emoji: "🎮",
    art: "music",
    sheet: {
      hook: "Tennis, foot ou natation : raconte ton week-end en allemand, sans mimer tes coups droits !",
      blocks: [
        { h: "Les terminaisons", t: "Radical + :\n- ich **-e**, du **-st**, er/sie/es **-t**\n- wir **-en**, ihr **-t**, sie/Sie **-en**\nspielen : ich spiele, du spielst, er spielt." },
        { h: "Verbes à voyelle qui change", t: "Seulement avec **du** et **er/sie/es** :\n- fahren → du **fährst**, er **fährt**\n- lesen → du **liest**, er **liest**\n- sehen → du **siehst**, er **sieht**" },
        { h: "Aimer faire", t: "On ajoute **gern** après le verbe : Ich tanze **gern**. (J'aime danser.) Préférer : **lieber**." }
      ],
      example: "Ich spiele gern Tennis, aber mein Bruder fährt lieber Rad.",
      keys: ["Verbe en 2e position", "verbe + gern = aimer faire", "du liest, er fährt : la voyelle change"],
      trap: "Écrire « ich mag tanzen gern » : le plus simple et naturel est « ich tanze gern ».",
      tip: "Chante « e, st, t, en, t, en » sur l'air de ton choix : les terminaisons restent collées."
    },
    videos: [ { label: "Le présent en allemand", q: "conjugaison présent allemand verbes réguliers et irréguliers collège" } ],
    quiz: [
        { type: "qcm", q: "Complète : Du ___ Tennis. (spielen)", a: ["spielst", "spielt", "spiele", "spielen"], why: "du → -st.", emoji: "🎾", art: "tennis" },
        { type: "input", q: "Conjugue : er ___ Rad. (fahren)", ok: ["fährt", "faehrt"], why: "a → ä avec er : er fährt.", emoji: "🚴" },
        { type: "match", q: "Avant le match, associe le pronom et la forme de « lesen ».", pairs: [["ich", "lese"], ["du", "liest"], ["wir", "lesen"], ["ihr", "lest"]], why: "La voyelle change avec du et er, pas avec ihr.", emoji: "📚" },
        { type: "qcm", q: "« Ich schwimme gern » signifie :", a: ["J'aime nager.", "Je nage vite.", "Je vais nager.", "Je sais nager."], why: "gern exprime le goût.", emoji: "🏊" },
        { type: "vf", q: "« Er siehst den Ball » est correct.", ok: false, why: "Avec er : er sieht.", emoji: "👀" },
        { type: "order", q: "Remets dans l'ordre (commence par Am Samstag).", items: ["Am Samstag", "spiele", "ich", "Tennis"], why: "Le verbe reste en 2e position, le sujet passe après.", emoji: "🎾" },
        { type: "qcm", q: "Complète : Ihr ___ den Trainer. (hören)", a: ["hört", "hören", "hörst", "höre"], why: "ihr → -t.", emoji: "📣" },
        { type: "vf", q: "Dans « Ich spiele lieber Handball », « lieber » sert à dire qu'on préfère.", ok: true, why: "gern → lieber → am liebsten.", emoji: "🤾" }
      ]
  },
  {
    id: "4e-allemand-manger",
    title: "À table et l'accusatif",
    theme: "Grammaire",
    emoji: "🥨",
    art: "market",
    sheet: {
      hook: "Après le match, une faim de loup : commander un Brötchen sans te tromper d'article, voilà la vraie balle de match.",
      blocks: [
        { h: "Au menu", t: "**der** Apfel (pomme), **der** Kuchen (gâteau), **die** Wurst (saucisse), **die** Milch (lait), **das** Brot (pain), **das** Ei (œuf)." },
        { h: "L'accusatif (COD)", t: "Seul le **masculin** change :\n- der → **den**, ein → **einen**\n- die, das, ein (neutre), eine : ne bougent pas\nIch esse **einen** Apfel." },
        { h: "Commander", t: "- **Ich möchte** ein Eis, bitte. (Je voudrais une glace.)\n- **Ich habe Hunger / Durst.** (J'ai faim / soif.)\n- ne... pas de : **kein, keine, keinen**" }
      ],
      example: "Nach dem Training habe ich Hunger. Ich möchte einen Apfel und eine Banane, bitte.",
      keys: ["Au masculin : der → den, ein → einen", "möchten = voudrais", "kein = pas de, pas un"],
      trap: "Dire « Ich esse ein Apfel » : Apfel est masculin, donc « einen Apfel ».",
      tip: "Le masculin est le seul à mettre un « N » à l'accusatif : N comme « Nouveau look »."
    },
    videos: [ { label: "L'accusatif expliqué simplement", q: "accusatif allemand expliqué collège" } ],
    quiz: [
        { type: "qcm", q: "Vor dem Match esse ich ___ Apfel.", a: ["einen", "ein", "eine", "einem"], why: "COD masculin : einen.", emoji: "🍎" },
        { type: "qcm", q: "Après le sport : « Ich trinke ___ Milch nicht gern, ich nehme Saft. » Quel article ?", a: ["die", "den", "das", "dem"], why: "die Milch ne change pas à l'accusatif.", emoji: "🥛" },
        { type: "vf", q: "Petit-déjeuner du tournoi : à l'accusatif, « das Brot » devient « den Brot ».", ok: false, why: "Le neutre ne change pas : das Brot.", emoji: "🍞" },
        { type: "input", q: "Complète : Ich habe ___ Schläger. (pas de, masculin)", ok: ["keinen"], why: "COD masculin : keinen.", emoji: "🙅", art: "tennis" },
        { type: "match", q: "À la buvette du club : associe.", pairs: [["der Kuchen", "le gâteau"], ["die Wurst", "la saucisse"], ["das Ei", "l'œuf"], ["das Brot", "le pain"]], why: "Miam.", emoji: "🍰" },
        { type: "qcm", q: "Après le match, Noah dit « Ich habe Durst ». Cela signifie :", a: ["J'ai soif.", "J'ai faim.", "J'ai sommeil.", "J'ai peur."], why: "Durst = soif.", emoji: "🥤" },
        { type: "order", q: "À la buvette du stade, remets la commande dans l'ordre (commence par Ich).", items: ["Ich", "möchte", "ein Eis,", "bitte"], why: "Sujet, verbe, COD, politesse.", emoji: "🍦" },
        { type: "vf", q: "À la buvette, dire « Ich möchte » est une façon polie de demander.", ok: true, why: "Équivalent de « je voudrais ».", emoji: "🏟️" }
      ]
  },
  {
    id: "4e-allemand-modaux",
    title: "Les verbes de modalité",
    theme: "Grammaire",
    emoji: "🔑",
    art: "gears",
    sheet: {
      hook: "Pouvoir, vouloir, devoir : le trio parfait pour négocier avec ton coach le match de samedi.",
      blocks: [
        { h: "Les six", t: "**können** (savoir, pouvoir), **dürfen** (avoir le droit), **müssen** (devoir, obligation), **sollen** (devoir, consigne), **wollen** (vouloir), **mögen** (bien aimer)." },
        { h: "Conjugaison", t: "Au singulier, la voyelle change souvent et **ich = er** sans terminaison :\n- ich kann, du kannst, er kann\n- ich muss, du musst, er muss\n- ich darf, du darfst, er darf\n- ich will, du willst, er will" },
        { h: "Place des verbes", t: "Modal en **2e position**, infinitif **à la fin** : Ich **kann** heute nicht **kommen**." }
      ],
      example: "Ich muss meine Hausaufgaben machen, dann darf ich Tennis spielen.",
      keys: ["Infinitif à la fin de la phrase", "ich kann / er kann : pas de -t", "nicht dürfen = interdiction"],
      trap: "« Ich will » veut dire « je veux », pas le futur anglais « I will ».",
      tip: "Le modal ouvre la porte, l'infinitif la referme tout au bout : une phrase sandwich !"
    },
    videos: [ { label: "Les modaux en allemand", q: "verbes de modalité allemand können müssen dürfen explication" } ],
    quiz: [
        { type: "qcm", q: "Er ___ gut Tennis spielen. (können)", a: ["kann", "kannt", "könnt", "kannst"], why: "er kann, sans -t.", emoji: "🎾" },
        { type: "vf", q: "Au foot comme au tennis, on le dit : avec un modal, l'infinitif se place à la fin.", ok: true, why: "Ich will heute spielen.", emoji: "⚽" },
        { type: "match", q: "Les règles du club : associe le modal à son sens.", pairs: [["können", "savoir, pouvoir"], ["dürfen", "avoir le droit"], ["müssen", "être obligé"], ["wollen", "vouloir"]], why: "Quatre nuances à ne pas mélanger.", emoji: "📋" },
        { type: "input", q: "Conjugue : ich ___ trainieren. (müssen)", ok: ["muss", "muß"], why: "ich muss.", emoji: "😩" },
        { type: "order", q: "Remets dans l'ordre (commence par Ich).", items: ["Ich", "will", "Tennis", "spielen"], why: "Modal en 2e position, infinitif à la fin.", emoji: "🎾", art: "tennis" },
        { type: "qcm", q: "Au bord de la piscine : « Du darfst hier nicht laufen. » Cela signifie :", a: ["Tu n'as pas le droit de courir ici.", "Tu n'es pas obligé de courir ici.", "Tu ne sais pas courir ici.", "Tu ne veux pas courir ici."], why: "nicht dürfen = interdiction.", emoji: "🏊" },
        { type: "qcm", q: "Du ___ Basketball spielen. (wollen)", a: ["willst", "wollst", "will", "wollt"], why: "du willst.", emoji: "🏀" },
        { type: "vf", q: "« Ich will gewinnen » traduit le futur « je gagnerai ».", ok: false, why: "Ich will = je veux.", emoji: "🥇" }
      ]
  },
  {
    id: "4e-allemand-journee",
    title: "L'heure et ma journée",
    theme: "Grammaire",
    emoji: "⏰",
    art: "gears",
    sheet: {
      hook: "Le réveil sonne à 7 h, le tournoi commence à 8 h : en allemand aussi, il faut bien finir par se lever !",
      blocks: [
        { h: "L'heure", t: "- **Wie spät ist es?** (Quelle heure est-il ?)\n- Es ist acht Uhr. (8 h)\n- **Viertel nach** acht (8 h 15), **Viertel vor** neun (8 h 45)\n- **halb** neun = **8 h 30** !" },
        { h: "Verbes à particule séparable", t: "**auf**stehen, **an**rufen, **fern**sehen, **ein**kaufen. La particule file **à la fin** : Ich **stehe** um sieben Uhr **auf**." },
        { h: "Les moments", t: "**am Morgen** (le matin), **am Nachmittag** (l'après-midi), **am Abend** (le soir), **in der Nacht** (la nuit). « à 7 h » = **um** sieben Uhr." }
      ],
      example: "Ich stehe um halb sieben auf (6 h 30). Am Nachmittag spiele ich Tennis, am Abend sehe ich fern.",
      keys: ["halb neun = 8 h 30", "um + heure", "La particule séparable va à la fin"],
      trap: "halb neun n'est PAS 9 h 30 : c'est la moitié en route VERS neuf heures.",
      tip: "Halb = « on est à mi-chemin de la prochaine heure »."
    },
    videos: [ { label: "Dire l'heure en allemand", q: "dire l'heure en allemand collège" }, { label: "Les verbes à particule", q: "verbes à particule séparable allemand explication" } ],
    quiz: [
        { type: "qcm", q: "Ton match commence à « halb zehn ». C'est à :", a: ["9 h 30", "10 h 30", "10 h 05", "9 h 45"], why: "La demie avant dix heures.", emoji: "🎾" },
        { type: "input", q: "Jour de tournoi ! Ich stehe um 7 Uhr ___. (aufstehen)", ok: ["auf"], why: "La particule part à la fin.", emoji: "⏰" },
        { type: "qcm", q: "L'entraînement est à « Viertel nach drei ». C'est à :", a: ["3 h 15", "2 h 45", "3 h 45", "2 h 15"], why: "nach = après.", emoji: "🏃" },
        { type: "order", q: "Journée de compétition : remets les moments dans l'ordre.", items: ["am Morgen", "am Nachmittag", "am Abend", "in der Nacht"], why: "matin, après-midi, soir, nuit.", emoji: "🌙" },
        { type: "vf", q: "Dans « Das Spiel beginnt um acht Uhr », « um acht Uhr » veut dire « à huit heures ».", ok: true, why: "um + heure.", emoji: "🕗" },
        { type: "order", q: "Remets dans l'ordre (commence par Er).", items: ["Er", "ruft", "seinen Trainer", "an"], why: "anrufen : ruft ... an.", emoji: "📞" },
        { type: "match", q: "La journée d'une joueuse : associe.", pairs: [["aufstehen", "se lever"], ["anrufen", "téléphoner à"], ["einkaufen", "faire les courses"], ["fernsehen", "regarder la télé"]], why: "Des séparables très utiles.", emoji: "🏸" },
        { type: "vf", q: "Échauffement à « Viertel vor neun » : cela veut dire 9 h 15.", ok: false, why: "vor = avant : 8 h 45.", emoji: "🔥" }
      ]
  },
  {
    id: "4e-allemand-dach",
    title: "Les pays germanophones",
    theme: "Rencontres avec d'autres cultures",
    emoji: "🏔️",
    art: "globe",
    sheet: {
      hook: "L'allemand, ce n'est pas que l'Allemagne : le champion de tennis Roger Federer vient de Bâle, en Suisse germanophone !",
      blocks: [
        { h: "Le trio DACH", t: "**D**eutschland, **A** pour Österreich (Autriche), **CH** pour la Suisse. L'allemand est aussi officiel au Liechtenstein, au Luxembourg et en Belgique." },
        { h: "Capitales et symboles", t: "- **Berlin** : porte de Brandebourg (Brandenburger Tor)\n- **Wien** (Vienne) : Mozart y a vécu, Sachertorte\n- **Bern** (Berne) : siège du gouvernement suisse" },
        { h: "À savoir", t: "L'Allemagne compte **16 Länder**, l'Autriche **9**, la Suisse **26 cantons**. La Suisse a quatre langues nationales : allemand, français, italien, romanche." }
      ],
      example: "Ich komme aus Österreich. Ich wohne in Wien und fahre gern Ski. / Ich komme aus der Schweiz.",
      keys: ["DACH = Allemagne, Autriche, Suisse", "16 Länder en Allemagne", "aus der Schweiz (avec article)"],
      trap: "La Suisse prend un article : « in der Schweiz », « aus der Schweiz », contrairement à Deutschland.",
      tip: "DACH veut aussi dire « toit » en allemand : les trois pays sous le même toit linguistique."
    },
    videos: [ { label: "Les pays germanophones", q: "Lumni pays germanophones Allemagne Autriche Suisse" } ],
    quiz: [
        { type: "qcm", q: "Lina part disputer un tournoi en Autriche. Quelle est la capitale du pays ?", a: ["Wien (Vienne)", "Salzburg", "Bern", "München"], why: "Vienne est la capitale autrichienne.", emoji: "🎾" },
        { type: "qcm", q: "Le FC Bayern joue en Bavière, un des Länder. Combien l'Allemagne en compte-t-elle ?", a: ["16", "9", "26", "13"], why: "16 Länder depuis la réunification.", emoji: "⚽" },
        { type: "match", q: "Tournoi des quatre nations : associe le mot allemand au pays.", pairs: [["Deutschland", "Allemagne"], ["Österreich", "Autriche"], ["die Schweiz", "Suisse"], ["Frankreich", "France"]], why: "La carte en allemand.", emoji: "🌍" },
        { type: "vf", q: "Roger Federer vient de Suisse, un pays qui a quatre langues nationales.", ok: true, why: "Allemand, français, italien et romanche.", emoji: "🇨🇭" },
        { type: "input", q: "Complète : Ich bin Tennisspielerin und komme aus ___ Schweiz.", ok: ["der"], why: "die Schweiz → aus der Schweiz (datif).", emoji: "🎾" },
        { type: "vf", q: "Noah veut courir sous la porte de Brandebourg : il doit aller à Munich.", ok: false, why: "Elle est à Berlin.", emoji: "🏃", art: "berlin" },
        { type: "qcm", q: "Un tournoi « DACH » réunit des équipes germanophones. Les lettres CH désignent :", a: ["la Suisse", "la Chine", "la Tchéquie", "la Croatie"], why: "CH = Confoederatio Helvetica.", emoji: "🏒" },
        { type: "vf", q: "Le Liechtenstein a sa propre équipe de foot. L'allemand y est langue officielle.", ok: true, why: "C'est même la seule.", emoji: "⚽" }
      ]
  },
  {
    id: "4e-allemand-fetes",
    title: "Les fêtes et traditions",
    theme: "Rencontres avec d'autres cultures",
    emoji: "🎄",
    art: "theatre",
    sheet: {
      hook: "Marché de Noël, carnaval, lapin de Pâques : chez les germanophones, on fête tout et on se régale. Prévois un footing après !",
      blocks: [
        { h: "L'hiver", t: "- **der Advent** : **der Adventskranz** (couronne à 4 bougies)\n- **6. Dezember** : **der Nikolaus** remplit les bottes\n- **Weihnachten** (Noël), **der Weihnachtsmarkt**" },
        { h: "Carnaval et Pâques", t: "**der Karneval** (Cologne) ou **Fasching** (surtout Bavière, Autriche). **Ostern** : **der Osterhase** cache les œufs (**die Ostereier**)." },
        { h: "Rentrée et fêtes", t: "Le premier jour d'école, les enfants reçoivent une **Schultüte**, un grand cornet de surprises. **Alles Gute zum Geburtstag!** = Joyeux anniversaire !" }
      ],
      example: "Frohe Weihnachten! (Joyeux Noël !) Frohe Ostern! (Joyeuses Pâques !)",
      keys: ["Nikolaus : 6 décembre", "Schultüte : entrée à l'école primaire", "Frohe ... = Joyeux ..."],
      trap: "Le Nikolaus (6 décembre) n'est pas le Weihnachtsmann (le père Noël).",
      tip: "Tüte = sachet : la Schultüte est LE sachet de la mort qui tue de bonbons."
    },
    videos: [ { label: "Les traditions de Noël en Allemagne", q: "traditions de Noël en Allemagne documentaire collège" } ],
    quiz: [
        { type: "qcm", q: "Le petit frère de Tom, fan de tennis, entre à l'école primaire en Allemagne. Que reçoit-il ce jour-là ?", a: ["une Schultüte", "un Adventskranz", "un Osterei", "un Lebkuchen géant"], why: "Un cornet rempli de surprises.", emoji: "🍬" },
        { type: "input", q: "Cette année, le Nikolaus glisse des balles de tennis dans les bottes de Jade. Quel jour de décembre passe-t-il ? (un nombre)", ok: ["6"], why: "Le 6 décembre.", emoji: "🎅" },
        { type: "match", q: "Calendrier du club : associe les fêtes.", pairs: [["Weihnachten", "Noël"], ["Ostern", "Pâques"], ["Silvester", "le 31 décembre"], ["Geburtstag", "anniversaire"]], why: "Le calendrier des fêtes.", emoji: "🎉" },
        { type: "vf", q: "Pour décorer son dojo, le club de judo choisit un Adventskranz : cette couronne porte quatre bougies.", ok: true, why: "Une de plus chaque dimanche de l'Avent.", emoji: "🕯️" },
        { type: "qcm", q: "Après son tournoi, Jade veut voir un grand carnaval. Dans quelle ville allemande aller ?", a: ["Köln (Cologne)", "Berlin", "Hamburg", "Dresden"], why: "Le carnaval de Cologne est mondialement connu.", emoji: "🎭" },
        { type: "vf", q: "Chasse aux œufs au club de foot : l'Osterhase est un lapin (ou lièvre) de Pâques.", ok: true, why: "Hase = lièvre.", emoji: "🐰" },
        { type: "order", q: "Calendrier sportif : remets ces fêtes dans l'ordre de l'année civile.", items: ["Karneval", "Ostern", "Nikolaus", "Weihnachten"], why: "Hiver, printemps, puis 6 et 24-25 décembre.", emoji: "📅" },
        { type: "qcm", q: "Comment souhaiter « Joyeux Noël » à toute ton équipe ?", a: ["Frohe Weihnachten!", "Frohe Ostern!", "Guten Appetit!", "Gute Reise!"], why: "Weihnachten = Noël.", emoji: "🎄" }
      ]
  },
  {
    id: "4e-allemand-politesse",
    title: "Saluer, questionner, être poli",
    theme: "Langages",
    emoji: "💬",
    art: "network",
    sheet: {
      hook: "Dire « Hallo » à ton partenaire de double, c'est facile. Le dire à la présidente du club… moins recommandé !",
      blocks: [
        { h: "Saluer", t: "- entre amis : **Hallo!** (salut) et **Tschüss!** (salut, à plus)\n- plus poli : **Guten Morgen** (le matin), **Guten Tag** (en journée), **Auf Wiedersehen** (au revoir)" },
        { h: "du ou Sie ?", t: "**du** : amis, famille, enfants. **Sie** (avec majuscule) : adultes qu'on ne connaît pas, professeurs. Avec Sie, le verbe se conjugue comme au pluriel : **Kommen Sie** aus Berlin?" },
        { h: "Les questions en W", t: "**wer** (qui), **was** (quoi), **wo** (où), **wann** (quand), **wie** (comment), **warum** (pourquoi).\nLe verbe vient juste après : **Wo wohnst** du?" }
      ],
      example: "— Guten Tag! Ich bin Frau Weber, die Trainerin. Und wie heißt du? — Ich heiße Lina. Wo wohnen Sie, Frau Weber?",
      keys: ["du = familier, Sie = poli", "wer = qui, wo = où", "Le verbe suit le mot interrogatif"],
      trap: "**Wer** ne veut pas dire « où » mais « qui » ! « Où » se dit **wo**.",
      tip: "Wer = qui, wo = où : les faux jumeaux du cours d'allemand."
    },
    videos: [ { label: "Les mots interrogatifs", q: "allemand mots interrogatifs W-Fragen collège" } ],
    quiz: [
        { type: "qcm", q: "Comment saluer poliment la présidente du club de tennis en pleine journée ?", a: ["Guten Tag!", "Gute Nacht!", "Tschüss!", "Prost!"], why: "Guten Tag = bonjour.", emoji: "👋", art: "tennis" },
        { type: "qcm", q: "Complète : ___ spielst du Tennis? — In Köln.", a: ["Wo", "Wer", "Wann", "Was"], why: "wo = où.", emoji: "📍" },
        { type: "vf", q: "Au tournoi, un joueur demande « Wer bist du? » : il veut savoir où tu es.", ok: false, why: "Il demande qui tu es.", emoji: "🕵️" },
        { type: "input", q: "Nouveau partenaire de double : ___ heißt du? (comment)", ok: ["Wie"], why: "Wie heißt du? = Comment t'appelles-tu ?", emoji: "🙋" },
        { type: "match", q: "Interview d'après-match : associe le mot et son sens.", pairs: [["wer", "qui"], ["wann", "quand"], ["warum", "pourquoi"], ["was", "quoi"]], why: "Les mots en W.", emoji: "🎤" },
        { type: "qcm", q: "Tu demandes à un arbitre que tu ne connais pas s'il vient de France :", a: ["Kommen Sie aus Frankreich?", "Kommst du aus Frankreich?", "Kommt ihr aus Frankreich?", "Komme ich aus Frankreich?"], why: "Avec Sie, on dit kommen.", emoji: "🎩" },
        { type: "order", q: "Remets la question dans l'ordre.", items: ["Wann", "kommst", "du", "zum Training?"], why: "Mot interrogatif, verbe, sujet, complément.", emoji: "🏃" },
        { type: "vf", q: "Pour vouvoyer un arbitre, on écrit « Sie » avec une majuscule, même au milieu d'une phrase.", ok: true, why: "Le Sie de politesse a toujours une majuscule.", emoji: "🔠" }
      ]
  },
  {
    id: "4e-allemand-chemin",
    title: "Demander son chemin",
    theme: "Voyages et migrations",
    emoji: "🧭",
    art: "city",
    sheet: {
      hook: "Perdu à Munich, match dans 10 minutes et portable à plat : il va falloir demander ton chemin. Courage !",
      blocks: [
        { h: "La ville", t: "**der Bahnhof** (gare), **die Haltestelle** (arrêt), **das Rathaus** (mairie), **die Kirche** (église), **der Supermarkt**, **das Schwimmbad** (piscine)." },
        { h: "Demander", t: "- **Entschuldigung!** (Excusez-moi !)\n- **Wo ist** der Bahnhof? (Où est la gare ?)\n- **Wie komme ich zum** Rathaus? (Comment aller à la mairie ?)\n- zu + dem → **zum** ; zu + der (féminin) → **zur**" },
        { h: "Indiquer", t: "- **Gehen Sie geradeaus.** (Allez tout droit.)\n- **links / rechts** (à gauche / à droite)\n- **die erste Straße** (la première rue), **die zweite** (la deuxième)" }
      ],
      example: "— Entschuldigung, wie komme ich zur Sporthalle? — Gehen Sie geradeaus, dann nehmen Sie die zweite Straße links.",
      keys: ["links = à gauche, rechts = à droite", "geradeaus = tout droit", "zum (der, das), zur (die)"],
      trap: "Ne confonds pas **geradeaus** (tout droit) et **rechts** (à droite) : en français aussi, « droit » et « droite » se ressemblent !",
      tip: "Rechts ressemble à l'anglais « right » : la droite !"
    },
    videos: [ { label: "Demander son chemin", q: "allemand demander son chemin Wegbeschreibung collège" } ],
    quiz: [
        { type: "qcm", q: "Tu cherches le stade : « Gehen Sie geradeaus. » Cela signifie :", a: ["Allez tout droit.", "Tournez à droite.", "Tournez à gauche.", "Faites demi-tour."], why: "geradeaus = tout droit.", emoji: "🏟️" },
        { type: "match", q: "Balade à vélo : associe les repères de la ville.", pairs: [["der Bahnhof", "la gare"], ["das Rathaus", "la mairie"], ["die Kirche", "l'église"], ["die Haltestelle", "l'arrêt"], ["das Schwimmbad", "la piscine"]], why: "Les repères de la ville.", emoji: "🚴" },
        { type: "input", q: "Complète avec un seul mot : Wie komme ich ___ Tennisplatz?", ok: ["zum"], why: "zu dem Tennisplatz → zum Tennisplatz.", emoji: "🎾", art: "court" },
        { type: "qcm", q: "Complète : Wie komme ich ___ Sporthalle?", a: ["zur", "zum", "zu die", "nach die"], why: "die Sporthalle → zu der → zur.", emoji: "🏀" },
        { type: "vf", q: "Dans « Der Ball fliegt nach links », « links » veut dire « à droite ».", ok: false, why: "links = à gauche ; rechts = à droite.", emoji: "↔️" },
        { type: "qcm", q: "Perdu sur le chemin du stade, tu abordes poliment un passant en disant :", a: ["Entschuldigung!", "Gute Besserung!", "Guten Appetit!", "Viel Glück!"], why: "Entschuldigung = pardon, excusez-moi.", emoji: "🙏" },
        { type: "order", q: "Pour aller au terrain : remets dans l'ordre (commence par Nehmen).", items: ["Nehmen", "Sie", "die erste", "Straße rechts"], why: "Impératif de politesse : verbe + Sie.", emoji: "➡️" },
        { type: "vf", q: "Le coach dit à un parent « Gehen Sie links » : il le vouvoie.", ok: true, why: "C'est l'impératif avec Sie.", emoji: "🎩" }
      ]
  }
  ]
});
REV.add({
  level: "3e",
  subject: "allemand",
  chapters: [
  {
    id: "3e-allemand-perfekt",
    title: "Le Perfekt (passé composé)",
    theme: "Grammaire",
    emoji: "⏪",
    art: "timeline",
    sheet: {
      hook: "Raconter ton tournoi du week-end sans Perfekt, c'est comme un match sans balle !",
      blocks: [
        { h: "La formule", t: "**haben** ou **sein** (2e position) + **participe II** (à la fin). Ich **habe** Pizza **gegessen**." },
        { h: "Former le participe", t: "- faibles : **ge** + radical + **t** → gespielt, gemacht\n- forts : souvent **ge** + ... + **en** → gesehen, gegessen\n- séparables : **ein**ge**kauft**, auf**ge**standen\n- verbes en -ieren : **sans ge** → studiert" },
        { h: "Quand prendre sein ?", t: "Mouvement ou changement d'état : **gehen, fahren, fliegen, kommen, aufstehen** + **sein** et **bleiben**. Ex. : Ich **bin** nach Köln **gefahren**." }
      ],
      example: "Gestern habe ich ein Tennismatch gesehen und dann bin ich früh ins Bett gegangen.",
      keys: ["Participe II à la fin", "Mouvement / changement d'état → sein", "-ieren → pas de ge-"],
      trap: "« Ich habe gegangen » : aller est un mouvement, donc « Ich bin gegangen ».",
      tip: "Si tu peux dessiner une flèche (tu changes de place), pense SEIN."
    },
    videos: [ { label: "Le Perfekt en allemand", q: "Perfekt allemand haben ou sein explication collège" } ],
    quiz: [
        { type: "qcm", q: "Ich ___ zum Turnier gefahren.", a: ["bin", "habe", "hat", "ist"], why: "Mouvement → sein, avec ich : bin.", emoji: "🚆" },
        { type: "input", q: "Participe II de « machen » ? (Ich habe Sport ___.)", ok: ["gemacht"], why: "Verbe faible : ge + mach + t.", emoji: "🏋️" },
        { type: "qcm", q: "Participe II de « essen » ? (Nach dem Spiel habe ich Pasta ___.)", a: ["gegessen", "geesst", "gegesst", "geessen"], why: "Forme forte : gegessen.", emoji: "🍝" },
        { type: "match", q: "Souvenirs de tournoi : associe l'infinitif et le participe.", pairs: [["sehen", "gesehen"], ["schreiben", "geschrieben"], ["trinken", "getrunken"], ["studieren", "studiert"]], why: "Forts à connaître, et -ieren sans ge-.", emoji: "✍️", art: "trophy" },
        { type: "vf", q: "Remplaçant sur le banc : « bleiben » se conjugue avec sein au Perfekt.", ok: true, why: "Ich bin geblieben.", emoji: "🪑" },
        { type: "order", q: "Remets dans l'ordre (commence par Ich).", items: ["Ich", "habe", "gestern", "Tennis", "gespielt"], why: "Auxiliaire en 2e position, participe à la fin.", emoji: "🎾" },
        { type: "qcm", q: "Participe II de « aufstehen » ? (Am Turniertag bin ich früh ___.)", a: ["aufgestanden", "geaufstanden", "aufgesteht", "aufstanden"], why: "ge s'insère entre particule et radical.", emoji: "⏰" },
        { type: "vf", q: "Le participe de « trainieren » est « getrainiert ».", ok: false, why: "-ieren : trainiert, sans ge-.", emoji: "💪" }
      ]
  },
  {
    id: "3e-allemand-datif",
    title: "Datif et prépositions mixtes",
    theme: "Grammaire",
    emoji: "🛋️",
    art: "cube",
    sheet: {
      hook: "La balle est posée SUR la ligne ou elle tombe SUR la ligne ? En allemand, ça change tout.",
      blocks: [
        { h: "Le datif", t: "- der / das → **dem**\n- die → **der**\n- pluriel → **den** (+ **n** au nom)\n- ein → **einem**, eine → **einer**" },
        { h: "Toujours datif", t: "**mit** (avec), **nach** (après, vers), **bei** (chez), **von** (de), **zu** (vers, chez), **aus** (hors de), **seit** (depuis)." },
        { h: "Prépositions mixtes", t: "**in, an, auf, unter, über, vor, hinter, neben, zwischen**\n- **Wo?** (lieu, sans changement de place) → **datif**\n- **Wohin?** (direction) → **accusatif**" }
      ],
      example: "Der Ball liegt auf der Linie. (Wo?) / Der Ball fällt auf die Linie. (Wohin?)",
      keys: ["Wo? → datif", "Wohin? → accusatif", "mit, nach, bei, von, zu, aus, seit → datif"],
      trap: "Croire que « in » impose toujours le même cas : in der Schule (j'y suis) / in die Schule (j'y vais).",
      tip: "Chante « aus, bei, mit, nach, seit, von, zu » : la playlist du datif."
    },
    videos: [ { label: "Wo ou Wohin ?", q: "prépositions mixtes allemand datif accusatif Wo Wohin explication" } ],
    quiz: [
        { type: "qcm", q: "Ich fahre ___ Bus zum Turnier.", a: ["mit dem", "mit den", "mit der", "mit das"], why: "der Bus → mit dem Bus.", emoji: "🚌" },
        { type: "qcm", q: "Der Ball liegt ___ Platz.", a: ["auf dem", "auf den", "auf der", "auf das"], why: "Wo? → datif ; der Platz → dem.", emoji: "🎾", art: "court" },
        { type: "qcm", q: "Ich gehe ___ Sporthalle. (direction)", a: ["in die", "in der", "in den", "in dem"], why: "Wohin? → accusatif, die Sporthalle.", emoji: "🏀" },
        { type: "input", q: "Complète avec l'article : Er spielt Tennis mit ___ Schwester. (die)", ok: ["der"], why: "Datif féminin : der.", emoji: "👭" },
        { type: "vf", q: "Pour dire depuis quand tu fais du judo : « seit » est suivi du datif.", ok: true, why: "seit einem Jahr.", emoji: "🥋" },
        { type: "match", q: "Où est passée la balle ? Associe la préposition.", pairs: [["unter", "sous"], ["neben", "à côté de"], ["hinter", "derrière"], ["zwischen", "entre"], ["vor", "devant"]], why: "Pour retrouver ta balle.", emoji: "🔍" },
        { type: "vf", q: "Au datif pluriel, on dit « mit den Spieler ».", ok: false, why: "Il faut un n au nom : mit den Spielern.", emoji: "⚽" },
        { type: "qcm", q: "Question du coach : laquelle de ces prépositions demande toujours le datif ?", a: ["bei", "für", "ohne", "durch"], why: "für, ohne, durch sont suivies de l'accusatif.", emoji: "📣" }
      ]
  },
  {
    id: "3e-allemand-subordonnees",
    title: "weil, dass, wenn : les subordonnées",
    theme: "Grammaire",
    emoji: "🔗",
    art: "network",
    sheet: {
      hook: "« J'ai perdu parce que le soleil m'éblouissait » : excuse parfaite, à condition de mettre le verbe au bout… en allemand !",
      blocks: [
        { h: "La règle d'or", t: "Dans la subordonnée, le **verbe conjugué va à la fin**. Une **virgule** la sépare toujours. Ich bleibe zu Hause, **weil** ich krank **bin**." },
        { h: "Les mots de liaison", t: "**weil** (parce que), **dass** (que), **wenn** (quand, si), **obwohl** (bien que), **als** (quand, une fois dans le passé)." },
        { h: "Attention à denn", t: "**denn** veut aussi dire « car » mais ne change **rien** à l'ordre : ..., denn ich bin krank. Subordonnée en tête → le verbe principal vient juste après la virgule." }
      ],
      example: "Ich glaube, dass sie morgen gewinnt. / Wenn es regnet, spiele ich in der Halle.",
      keys: ["weil/dass/wenn → verbe à la fin", "Virgule obligatoire", "denn → ordre normal"],
      trap: "« ..., weil ich bin müde » : à l'écrit, c'est « weil ich müde bin ».",
      tip: "Le verbe est timide dans la subordonnée : il se cache tout au fond."
    },
    videos: [ { label: "weil et dass", q: "subordonnées allemand weil dass wenn place du verbe" } ],
    quiz: [
        { type: "qcm", q: "Forfait pour le match ! Choisis la phrase correcte.", a: ["Ich spiele nicht, weil ich krank bin.", "Ich spiele nicht, weil ich bin krank.", "Ich spiele nicht, weil bin ich krank.", "Ich spiele nicht weil, ich krank bin."], why: "Verbe à la fin de la subordonnée.", emoji: "🤒" },
        { type: "order", q: "Remets dans l'ordre (commence par Ich denke,).", items: ["Ich denke,", "dass", "das Spiel", "toll", "ist"], why: "dass + ... + verbe à la fin.", emoji: "🎾", art: "trophy" },
        { type: "vf", q: "Pour expliquer une défaite avec « denn », on met le verbe à la fin.", ok: false, why: "denn coordonne : ordre normal.", emoji: "😅" },
        { type: "match", q: "Interview d'après-match : associe les connecteurs.", pairs: [["weil", "parce que"], ["dass", "que"], ["obwohl", "bien que"], ["wenn", "si, chaque fois que"]], why: "Les connecteurs stars.", emoji: "🎙️" },
        { type: "input", q: "Complète : ___ ich klein war, spielte ich Fußball. (une période unique du passé)", ok: ["Als", "als"], why: "Passé, période unique → als.", emoji: "⚽" },
        { type: "qcm", q: "Wenn es regnet, ___.", a: ["spiele ich in der Halle", "ich spiele in der Halle", "ich in der Halle spiele", "in der Halle ich spiele"], why: "Après la subordonnée, le verbe vient tout de suite.", emoji: "🌧️" },
        { type: "vf", q: "Dans « Ich hoffe, dass wir gewinnen », la virgule avant « dass » est obligatoire.", ok: true, why: "Toujours avant une subordonnée.", emoji: "🤞" },
        { type: "qcm", q: "Er trainiert viel, ___ er gewinnen will.", a: ["weil", "denn", "aber", "und"], why: "Le verbe « will » est à la fin : il faut weil.", emoji: "📈" }
      ]
  },
  {
    id: "3e-allemand-comparaison",
    title: "Comparer : plus, le plus",
    theme: "Grammaire",
    emoji: "🏆",
    art: "stats",
    sheet: {
      hook: "Qui sert le plus vite, qui court le plus longtemps, qui râle le plus fort sur le court ? Comparons !",
      blocks: [
        { h: "Comparatif", t: "Adjectif + **er** + **als** : Tom ist **schneller als** Max. Souvent avec **Umlaut** : alt → **älter**, groß → **größer**." },
        { h: "Égalité", t: "**so ... wie** : Lea ist **so** groß **wie** ich." },
        { h: "Superlatif", t: "**am** + adjectif + **sten** : am schnellsten (am ältesten après t).\nIrréguliers : gut → **besser** → **am besten** ; viel → **mehr** → **am meisten** ; gern → **lieber** → **am liebsten**." }
      ],
      example: "Ich schwimme gern, ich tanze lieber, aber am liebsten spiele ich Basketball.",
      keys: ["plus ... que = -er als", "aussi ... que = so ... wie", "gut, besser, am besten"],
      trap: "Utiliser « wie » après un comparatif : « größer als », jamais « größer wie » à l'écrit.",
      tip: "als = différent, wie = pareil."
    },
    videos: [ { label: "Comparatif et superlatif", q: "comparatif superlatif allemand explication" } ],
    quiz: [
        { type: "qcm", q: "Der Trainer ist ___ als Tom. (alt)", a: ["älter", "alter", "altst", "mehr alt"], why: "Umlaut + er.", emoji: "👴" },
        { type: "input", q: "Comparatif de « gut » ? (Lina spielt Tennis ___ als ich.)", ok: ["besser"], why: "Irrégulier.", emoji: "👍" },
        { type: "qcm", q: "Lea ist so schnell ___ ich.", a: ["wie", "als", "wenn", "dass"], why: "Égalité : so ... wie.", emoji: "🏃" },
        { type: "match", q: "Avant l'entraînement : associe adjectif et comparatif.", pairs: [["groß", "größer"], ["viel", "mehr"], ["gern", "lieber"], ["jung", "jünger"]], why: "Umlauts et irréguliers.", emoji: "🏀" },
        { type: "vf", q: "« Noah läuft am schnellsten » signifie que Noah court le plus vite.", ok: true, why: "Superlatif avec am ... -sten.", emoji: "🥇" },
        { type: "order", q: "Comme sur un podium : remets du positif au superlatif.", items: ["viel", "mehr", "am meisten"], why: "viel, mehr, am meisten.", emoji: "🏆", art: "trophy" },
        { type: "vf", q: "Pour dire « mon service est plus rapide », on dit « Mein Aufschlag ist mehr schnell ».", ok: false, why: "On dit schneller.", emoji: "🎾" },
        { type: "qcm", q: "« Ich spiele am liebsten Tennis. » Que veut dire « am liebsten » ?", a: ["ce que je préfère par-dessus tout", "avec beaucoup d'amour", "le plus gentil", "de temps en temps"], why: "Superlatif de gern.", emoji: "💚" }
      ]
  },
  {
    id: "3e-allemand-sante",
    title: "Le corps et la santé",
    theme: "École et société",
    emoji: "🤒",
    art: "body",
    sheet: {
      hook: "Footing demain et soudain « Bauchschmerzen » ? Apprends au moins à le dire avec style.",
      blocks: [
        { h: "Le corps", t: "**der Kopf** (tête), **der Bauch** (ventre), **der Rücken** (dos), **der Arm**, **die Hand**, **das Bein** (jambe), **das Auge** (œil)." },
        { h: "Avoir mal", t: "- Ich habe **Kopfschmerzen**. (mal à la tête)\n- Mein Bein **tut weh**. (ma jambe me fait mal)\n- Ich habe **Fieber** / **eine Erkältung** (rhume)." },
        { h: "Les conseils", t: "**Du sollst** viel trinken. (consigne) **Du musst** zum Arzt gehen. Impératif : **Bleib** im Bett! **Gute Besserung!** (Bon rétablissement !)" }
      ],
      example: "— Was fehlt dir? — Ich habe Halsschmerzen. — Trink Tee und spiel heute kein Tennis. Gute Besserung!",
      keys: ["-schmerzen = mal à ...", "tut weh = fait mal", "zum Arzt = chez le médecin"],
      trap: "Calquer « j'ai mal à la tête » mot à mot : dis « Ich habe Kopfschmerzen ».",
      tip: "Colle le mot du corps + schmerzen : un Lego de la douleur."
    },
    videos: [ { label: "Le corps et la santé en allemand", q: "vocabulaire corps santé allemand collège" } ],
    quiz: [
        { type: "match", q: "Petits bobos du sportif : associe les parties du corps.", pairs: [["der Kopf", "la tête"], ["der Bauch", "le ventre"], ["der Rücken", "le dos"], ["das Bein", "la jambe"]], why: "Anatomie express.", emoji: "🤕" },
        { type: "qcm", q: "Ton partenaire de double est malade. Que lui dis-tu ?", a: ["Gute Besserung!", "Guten Appetit!", "Viel Spaß!", "Herzlichen Glückwunsch!"], why: "Bon rétablissement.", emoji: "💊" },
        { type: "input", q: "Après cent services : Mein Arm tut ___.", ok: ["weh"], why: "wehtun = faire mal.", emoji: "💪", art: "tennis" },
        { type: "qcm", q: "Le gardien de but a des « Halsschmerzen ». Cela signifie :", a: ["mal de gorge", "mal de dents", "mal de ventre", "mal d'oreille"], why: "der Hals = cou, gorge.", emoji: "🧤" },
        { type: "vf", q: "Le coach dit à Tom, fiévreux : « Bleib im Bett! » C'est un impératif.", ok: true, why: "Impératif de bleiben, à « du ».", emoji: "🛌" },
        { type: "order", q: "Conseil du coach : remets dans l'ordre (commence par Du).", items: ["Du", "sollst", "viel Wasser", "trinken"], why: "Modal + infinitif à la fin.", emoji: "🚰" },
        { type: "vf", q: "Yanis a pris une balle sur « das Auge » : il a été touché à l'oreille.", ok: false, why: "Auge = œil ; oreille = das Ohr.", emoji: "👁️" },
        { type: "qcm", q: "Je me suis tordu la cheville au foot : Ich muss ___ Arzt gehen.", a: ["zum", "zur", "in", "nach"], why: "zu dem → zum.", emoji: "🩺" }
      ]
  },
  {
    id: "3e-allemand-voyages",
    title: "Voyages et vacances",
    theme: "Voyages et migrations",
    emoji: "✈️",
    art: "ocean",
    sheet: {
      hook: "Valise, raquette, train : raconte tes vacances de rêve (même si c'est un stage de tennis chez mamie).",
      blocks: [
        { h: "Dire où l'on va", t: "- pays et villes sans article : **nach** Spanien, **nach** Wien\n- pays avec article : **in die** Schweiz, **in die** Türkei\n- mer : **ans** Meer ; montagne : **in die** Berge" },
        { h: "Transports", t: "**der Zug** (train), **das Flugzeug** (avion), **das Auto**, **das Fahrrad**. « en train » = **mit dem Zug**." },
        { h: "Le futur", t: "Souvent un **présent + indication de temps** : Im Sommer fahre ich nach Italien. Ou **werden** + infinitif : Ich **werde** viel **schwimmen**." }
      ],
      example: "In den Ferien fliege ich nach Portugal. Ich werde am Strand Volleyball spielen.",
      keys: ["nach + ville ou pays sans article", "in die Schweiz", "mit dem Zug"],
      trap: "Dire « nach die Schweiz » : avec un pays à article féminin, c'est « in die ».",
      tip: "Nach pour les noms tout nus, in pour les pays « habillés » d'un article."
    },
    videos: [ { label: "Parler de ses vacances", q: "parler de ses vacances en allemand collège" } ],
    quiz: [
        { type: "qcm", q: "Zum Tennisturnier fahre ich ___ Italien.", a: ["nach", "in die", "zu", "bei"], why: "Italien est sans article : nach.", emoji: "🎾" },
        { type: "qcm", q: "Für das Turnier fahren wir ___ Schweiz.", a: ["in die", "nach", "nach die", "zu der"], why: "die Schweiz → in die.", emoji: "🏔️" },
        { type: "match", q: "L'équipe part en compétition : associe le transport.", pairs: [["der Zug", "le train"], ["das Flugzeug", "l'avion"], ["das Fahrrad", "le vélo"], ["das Schiff", "le bateau"]], why: "En route !", emoji: "🧳" },
        { type: "input", q: "Complète : Ich fahre mit ___ Zug zum Stadion.", ok: ["dem", "einem"], why: "mit + datif.", emoji: "🚄" },
        { type: "vf", q: "« Ich werde morgen Tennis spielen » : ce futur se forme avec « werden » + infinitif.", ok: true, why: "werden + infinitif = futur.", emoji: "📅" },
        { type: "order", q: "Stage de voile : remets dans l'ordre (commence par Im Sommer).", items: ["Im Sommer", "fahre", "ich", "ans Meer"], why: "Verbe en 2e position.", emoji: "⛵" },
        { type: "vf", q: "Stage de foot pendant les « Ferien » : ce mot s'emploie au pluriel.", ok: true, why: "die Ferien = les vacances.", emoji: "⚽" },
        { type: "qcm", q: "Une joueuse dit « Ich fliege nach Melbourne ». « Ich fliege » signifie :", a: ["je prends l'avion, je vole", "je fuis", "je coule", "je marche"], why: "fliegen = voler.", emoji: "🛫" }
      ]
  },
  {
    id: "3e-allemand-berlin",
    title: "Berlin et le Mur",
    theme: "Rencontres avec d'autres cultures",
    emoji: "🧱",
    art: "berlin",
    sheet: {
      hook: "Imagine un mur au milieu de ta ville : ton club de sport d'un côté, toi de l'autre. C'est arrivé à Berlin.",
      blocks: [
        { h: "Deux Allemagnes", t: "1949 : naissance de la **RFA** (Ouest, **BRD**) et de la **RDA** (Est, **DDR**). Berlin, située en RDA, est elle aussi divisée." },
        { h: "Le Mur (die Mauer)", t: "Construit à partir du **13 août 1961** pour empêcher les Allemands de l'Est de fuir. Il tombe le **9 novembre 1989**." },
        { h: "La réunification", t: "Le **3 octobre 1990** (**die Wiedervereinigung**). Ce jour est la fête nationale. Aujourd'hui, l'**East Side Gallery** est un morceau du Mur couvert de peintures." }
      ],
      example: "Die Mauer fiel 1989. Seit 1990 ist Deutschland wieder vereint.",
      keys: ["1961 : construction", "9 novembre 1989 : chute", "3 octobre 1990 : réunification"],
      trap: "La chute du Mur (1989) n'est pas la réunification (1990).",
      tip: "61 on bâtit, 89 on abat, 90 on rassemble."
    },
    videos: [ { label: "Le mur de Berlin", q: "Lumni mur de Berlin expliqué collège" } ],
    quiz: [
        { type: "input", q: "En quelle année commence la construction du Mur ?", ok: ["1961"], why: "Août 1961.", emoji: "🧱", art: "berlin" },
        { type: "order", q: "Remets dans l'ordre chronologique.", items: ["Naissance RFA et RDA", "Construction du Mur", "Chute du Mur", "Réunification"], why: "1949, 1961, 1989, 1990.", emoji: "📅" },
        { type: "qcm", q: "Question de mi-temps : quel jour est la fête nationale allemande ?", a: ["le 3 octobre", "le 9 novembre", "le 14 juillet", "le 1er août"], why: "Anniversaire de la réunification.", emoji: "🇩🇪" },
        { type: "vf", q: "Au Mondial de foot 1974, la RFA affronte la RDA. La RDA, c'est l'Allemagne de l'Ouest.", ok: false, why: "La RDA (DDR) était à l'Est.", emoji: "⚽" },
        { type: "match", q: "Associe.", pairs: [["die Mauer", "le mur"], ["die Freiheit", "la liberté"], ["die Grenze", "la frontière"], ["die Wiedervereinigung", "la réunification"]], why: "Les mots de l'histoire.", emoji: "🗝️" },
        { type: "vf", q: "Le Mur tombe en novembre 1989, quelques mois avant que la RFA gagne le Mondial de foot 1990.", ok: true, why: "Dans la nuit du 9 novembre 1989.", emoji: "🕊️" },
        { type: "qcm", q: "Qu'est-ce que l'East Side Gallery ?", a: ["un morceau du Mur couvert de peintures", "un musée à Vienne", "une station de métro à Hambourg", "un château en Bavière"], why: "Une galerie en plein air.", emoji: "🎨" },
        { type: "qcm", q: "En 1974, la « BRD » gagne le Mondial de football. Que signifie ce sigle ?", a: ["la République fédérale d'Allemagne", "la République démocratique allemande", "la Banque de Berlin", "l'armée allemande"], why: "Bundesrepublik Deutschland.", emoji: "🏆" }
      ]
  },
  {
    id: "3e-allemand-medias",
    title: "Médias, écrans et planète",
    theme: "Langages",
    emoji: "📱",
    art: "phone",
    sheet: {
      hook: "Ton Handy te suit jusque sur le court ? Parfait, on va parler de lui (en allemand).",
      blocks: [
        { h: "Le numérique", t: "**das Handy** (portable), **der Computer**, **das Internet**, **die App**. **chatten**, **herunterladen** (télécharger), **im Internet surfen**." },
        { h: "Donner son avis", t: "- **Ich finde**, dass ... (Je trouve que)\n- **Meiner Meinung nach** ist ... (À mon avis)\n- **Ich bin dafür / dagegen.** (pour / contre)\n- **der Vorteil / der Nachteil**" },
        { h: "L'environnement", t: "**die Umwelt**, **den Müll trennen** (trier les déchets), **Wasser sparen**, **mit dem Rad fahren**." }
      ],
      example: "Meiner Meinung nach ist die Sport-App praktisch, aber ich finde, dass man zu viel Zeit damit verbringt.",
      keys: ["das Handy = le portable", "Ich finde, dass ... + verbe à la fin", "Müll trennen = trier"],
      trap: "« Meiner Meinung nach » est suivi directement du verbe : « Meiner Meinung nach ist das gut ».",
      tip: "Handy ressemble à « handy » anglais (pratique) : le portable pratique dans la main."
    },
    videos: [ { label: "Donner son avis en allemand", q: "exprimer son opinion en allemand collège médias" } ],
    quiz: [
        { type: "qcm", q: "Au vestiaire, Inès cherche « das Handy ». Ce mot désigne :", a: ["le téléphone portable", "la main", "le sac à main", "la tablette"], why: "Faux ami de l'anglais.", emoji: "📱" },
        { type: "match", q: "Débat au club : associe ces mots.", pairs: [["der Vorteil", "l'avantage"], ["der Nachteil", "l'inconvénient"], ["die Umwelt", "l'environnement"], ["der Müll", "les déchets"]], why: "Pour débattre.", emoji: "♻️" },
        { type: "vf", q: "Débat sur l'arbitrage vidéo : « Ich bin dagegen » signifie « je suis d'accord ».", ok: false, why: "dagegen = contre.", emoji: "📺" },
        { type: "order", q: "Remets dans l'ordre (commence par Meiner Meinung nach).", items: ["Meiner Meinung nach", "ist", "Tennis", "sehr spannend"], why: "Verbe en 2e position.", emoji: "🎾", art: "tennis" },
        { type: "input", q: "Complète : Ich finde, dass Sport gesund ___. (sein)", ok: ["ist"], why: "Verbe à la fin de la subordonnée.", emoji: "🏃" },
        { type: "qcm", q: "Noah dit « Ich will das Video vom Match herunterladen ». Que veut dire « herunterladen » ?", a: ["télécharger", "éteindre", "recharger la batterie", "effacer"], why: "Verbe à particule séparable.", emoji: "⬇️" },
        { type: "vf", q: "Aux douches du club, « Wasser sparen » veut dire économiser l'eau.", ok: true, why: "sparen = économiser.", emoji: "💧" },
        { type: "qcm", q: "Après le match, on doit « den Müll trennen ». Cela signifie :", a: ["trier les déchets", "jeter par terre", "brûler les ordures", "acheter en vrac"], why: "trennen = séparer.", emoji: "🗑️" }
      ]
  }
  ]
});
REV.add({
  level: "2de",
  subject: "allemand",
  chapters: [
  {
    id: "2de-allemand-praeteritum",
    title: "Le prétérit",
    theme: "Grammaire",
    emoji: "📜",
    art: "quill",
    sheet: {
      hook: "Le temps des contes et des récits de match : « Es war einmal ein Tennisspieler... »",
      blocks: [
        { h: "Emploi", t: "Le **Präteritum** sert au **récit écrit**. À l'oral, on préfère le Perfekt, sauf pour **sein** (war), **haben** (hatte) et les modaux." },
        { h: "Verbes faibles", t: "Radical + **te** + terminaisons : ich mach**te**, du mach**test**, er mach**te**, wir mach**ten**, ihr mach**tet**, sie mach**ten**." },
        { h: "Verbes forts", t: "La voyelle change ; **ich et er sans terminaison** : gehen → **ging**, kommen → **kam**, sehen → **sah**, fahren → **fuhr**, schreiben → **schrieb**." }
      ],
      example: "Es war einmal ein Mädchen. Es lebte im Wald, spielte Tennis und hatte eine rote Kappe.",
      keys: ["ich = er au prétérit", "Faibles : -te", "war, hatte, konnte, musste"],
      trap: "Les modaux perdent leur Umlaut : konnte, musste, durfte (pas « könnte », qui est le Konjunktiv II).",
      tip: "Sans Umlaut = passé réel. Avec Umlaut = rêve éveillé (könnte)."
    },
    videos: [ { label: "Le prétérit allemand", q: "prétérit allemand verbes forts faibles lycée explication" } ],
    quiz: [
        { type: "input", q: "Prétérit : er ___ zum Training. (gehen)", ok: ["ging"], why: "gehen, ging, gegangen.", emoji: "🚶" },
        { type: "qcm", q: "Ich ___ gestern beim Turnier. (sein, prétérit)", a: ["war", "warst", "wäre", "waren"], why: "ich war.", emoji: "🏟️" },
        { type: "match", q: "Compte rendu de match : associe infinitif et prétérit.", pairs: [["kommen", "kam"], ["sehen", "sah"], ["fahren", "fuhr"], ["schreiben", "schrieb"]], why: "Les forts à savoir par cœur.", emoji: "📰" },
        { type: "vf", q: "« Er könnte gewinnen » est au prétérit et signifie « il pouvait gagner ».", ok: false, why: "konnte = pouvait ; könnte = pourrait.", emoji: "🤔" },
        { type: "qcm", q: "Du ___ gern Tennis. (spielen, prétérit)", a: ["spieltest", "spielte", "spieltet", "gespielt"], why: "du + -test.", emoji: "🎾" },
        { type: "order", q: "Remets dans l'ordre le début du conte.", items: ["Es", "war", "einmal", "ein Tennisstar"], why: "« Il était une fois une star du tennis ».", emoji: "⭐", art: "tennis" },
        { type: "vf", q: "Le prétérit est très utilisé dans les récits écrits, comme un article sur un match.", ok: true, why: "Romans, contes, presse.", emoji: "🗞️" },
        { type: "qcm", q: "Wir ___ keine Zeit zum Trainieren. (haben, prétérit)", a: ["hatten", "hätten", "haben", "hattet"], why: "wir hatten.", emoji: "⌛" }
      ]
  },
  {
    id: "2de-allemand-relatives",
    title: "Les propositions relatives",
    theme: "Grammaire",
    emoji: "🧩",
    art: "network",
    sheet: {
      hook: "« Le pote qui a envoyé la balle chez le voisin » : un grand classique, à placer en relative.",
      blocks: [
        { h: "Le pronom relatif", t: "Il ressemble à l'article : **der, die, das, die**. Genre et nombre : ceux de l'**antécédent**. Cas : celui de sa **fonction dans la relative**." },
        { h: "Les formes clés", t: "Ordre masculin, féminin, neutre, pluriel :\n- nom. : der, die, das, die\n- acc. : **den**, die, das, die\n- dat. : **dem**, **der**, **dem**, **denen**\n- gén. : **dessen**, **deren**, **dessen**, **deren**" },
        { h: "La place du verbe", t: "Virgule + pronom + ... + **verbe à la fin**. Avec préposition : Der Freund, **mit dem** ich spiele, ..." }
      ],
      example: "Das ist der Spieler, den ich gestern gesehen habe. (accusatif : je vois LE joueur)",
      keys: ["Genre = antécédent", "Cas = fonction dans la relative", "Datif pluriel : denen"],
      trap: "Recopier le cas de l'antécédent : c'est la fonction DANS la relative qui compte.",
      tip: "Demande : « dans la petite phrase, il fait quoi ? » Sujet, COD ou complément ?"
    },
    videos: [ { label: "La relative en allemand", q: "pronom relatif allemand lycée explication" } ],
    quiz: [
        { type: "qcm", q: "Das ist die Frau, ___ hier trainiert.", a: ["die", "der", "den", "das"], why: "Féminin, sujet : die.", emoji: "🏃" },
        { type: "qcm", q: "Der Aufschlag, ___ ich übe, ist schwer.", a: ["den", "der", "dem", "das"], why: "Masculin, COD : den.", emoji: "🎾" },
        { type: "qcm", q: "Der Freund, mit ___ ich Doppel spiele, heißt Jonas.", a: ["dem", "den", "der", "denen"], why: "mit + datif masculin.", emoji: "👬" },
        { type: "input", q: "Complète : Die Kinder, ___ ich beim Training helfe, sind nett.", ok: ["denen"], why: "helfen + datif ; pluriel : denen.", emoji: "🧒" },
        { type: "vf", q: "Dans « der Ball, den ich suche », comme dans toute relative, le verbe conjugué est à la fin.", ok: true, why: "C'est une subordonnée.", emoji: "🔍" },
        { type: "order", q: "Remets dans l'ordre (commence par Das Spiel,).", items: ["Das Spiel,", "das", "ich sehe,", "ist super"], why: "Antécédent, pronom, relative, verbe principal.", emoji: "📺" },
        { type: "match", q: "Feuille de match : associe le cas et le relatif.", pairs: [["datif masculin", "dem"], ["datif féminin", "der"], ["datif pluriel", "denen"], ["génitif masculin", "dessen"]], why: "Les formes à retenir.", emoji: "📋" },
        { type: "vf", q: "Dans « die Spielerin, die gewinnt », le genre du relatif dépend de l'antécédent.", ok: true, why: "Seul le cas dépend de la relative.", emoji: "🏸" }
      ]
  },
  {
    id: "2de-allemand-konjunktiv",
    title: "Konjunktiv II : et si...",
    theme: "Grammaire",
    emoji: "💭",
    art: "dice",
    sheet: {
      hook: "Si tu jouais la finale à Wimbledon... Le mode officiel des rêves et de la politesse !",
      blocks: [
        { h: "würde + infinitif", t: "La forme passe-partout : Ich **würde** viel **reisen**. (Je voyagerais beaucoup.)" },
        { h: "Formes à connaître", t: "**wäre** (serais), **hätte** (aurais), **könnte** (pourrais), **müsste** (devrais, obligation), **sollte** (devrais, conseil), **dürfte**." },
        { h: "La condition", t: "**Wenn** ich Zeit **hätte**, **würde** ich kommen. Politesse : **Könnten** Sie mir helfen? **Ich hätte gern** ..." }
      ],
      example: "Wenn ich reich wäre, würde ich einen Tennisplatz im Garten bauen.",
      keys: ["würde + infinitif", "wäre, hätte, könnte", "Wenn ..., + verbe principal en tête"],
      trap: "Mettre « würde » avec sein ou haben : on préfère « wäre » et « hätte ».",
      tip: "L'Umlaut, c'est deux petits yeux qui regardent vers le rêve."
    },
    videos: [ { label: "Le Konjunktiv II", q: "Konjunktiv II allemand lycée explication" } ],
    quiz: [
        { type: "qcm", q: "Wenn ich Profi ___, würde ich überall spielen.", a: ["wäre", "war", "bin", "würde"], why: "Irréel : wäre.", emoji: "🎾" },
        { type: "input", q: "Konjunktiv II de « haben » : Ich ___ gern einen Pokal.", ok: ["hätte", "haette"], why: "hatte → hätte.", emoji: "🏆", art: "trophy" },
        { type: "qcm", q: "À l'arbitre, avec « Könnten Sie mir helfen? », que demande-t-on poliment ?", a: ["de l'aide", "l'heure", "de l'argent", "l'addition"], why: "helfen = aider.", emoji: "🙏" },
        { type: "order", q: "Remets dans l'ordre (commence par Ich).", items: ["Ich", "würde", "gern Wimbledon", "besuchen"], why: "würde en 2e position, infinitif à la fin.", emoji: "🇬🇧" },
        { type: "match", q: "Le champion rêve à voix haute : associe.", pairs: [["wäre", "serais"], ["hätte", "aurais"], ["könnte", "pourrais"], ["würde spielen", "jouerais"]], why: "Le quatuor du conditionnel.", emoji: "💭" },
        { type: "vf", q: "« Ich war Sieger » et « Ich wäre Sieger » ont le même sens.", ok: false, why: "war : j'étais ; wäre : je serais.", emoji: "🥇" },
        { type: "vf", q: "« Du solltest vor dem Match schlafen » est un conseil.", ok: true, why: "Tu devrais dormir avant le match.", emoji: "😴" },
        { type: "qcm", q: "Wenn ich Zeit hätte, ___.", a: ["würde ich trainieren", "ich würde trainieren", "ich trainiere würde", "trainieren ich würde"], why: "Après la subordonnée : verbe en tête.", emoji: "🕰️" }
      ]
  },
  {
    id: "2de-allemand-passif",
    title: "Le passif",
    theme: "Grammaire",
    emoji: "🏗️",
    art: "factory",
    sheet: {
      hook: "« La dernière balle neuve a été perdue » : le passif, parfait quand tu ne veux pas dire par qui.",
      blocks: [
        { h: "Formation", t: "**werden** conjugué + **participe II** à la fin : Das Haus **wird gebaut**. (La maison est en train d'être construite.)" },
        { h: "Les temps", t: "- présent : es **wird** gemacht\n- prétérit : es **wurde** gemacht\n- parfait : es **ist** gemacht **worden**" },
        { h: "L'agent", t: "**von** + datif pour la personne : Der Kuchen wird **von meiner Oma** gebacken. Le COD de l'actif devient le **sujet**." }
      ],
      example: "Actif : Der Spieler schlägt den Ball. → Passif : Der Ball wird von dem Spieler geschlagen.",
      keys: ["werden + participe II", "wurde au prétérit", "von + datif = par"],
      trap: "Confondre « ist gebaut » (état : c'est fini) et « wird gebaut » (action en cours).",
      tip: "Werden = « devenir » : le gâteau « devient mangé »."
    },
    videos: [ { label: "Le passif en allemand", q: "voix passive allemand werden participe explication lycée" } ],
    quiz: [
        { type: "qcm", q: "Der Schläger ___ repariert. (présent passif)", a: ["wird", "werdet", "werden", "wirst"], why: "der Schläger = er : wird.", emoji: "🎾" },
        { type: "qcm", q: "Der Sportverein ___ 1900 gegründet. (prétérit passif)", a: ["wurde", "würde", "worden", "wurden"], why: "Singulier : wurde.", emoji: "🏟️" },
        { type: "input", q: "Complète : Der Ball wird ___ meinem Vater geschlagen. (par)", ok: ["von"], why: "von + datif.", emoji: "🏓" },
        { type: "order", q: "Remets dans l'ordre (commence par Das Tor).", items: ["Das Tor", "wird", "von Tom", "geschossen"], why: "werden en 2e, participe à la fin.", emoji: "⚽" },
        { type: "vf", q: "Pour dire « le match est joué », le passif se forme avec « sein » + infinitif.", ok: false, why: "Avec werden + participe II.", emoji: "🤾" },
        { type: "match", q: "Associe temps et forme.", pairs: [["présent", "es wird gewonnen"], ["prétérit", "es wurde gewonnen"], ["parfait", "es ist gewonnen worden"]], why: "Les trois temps essentiels.", emoji: "🏆", art: "trophy" },
        { type: "vf", q: "Au passif, le COD de l'actif devient sujet : « den Ball » devient « der Ball ».", ok: true, why: "Der Ball wird geschlagen.", emoji: "🏸" },
        { type: "qcm", q: "Passif de « Man baut eine Sporthalle. »", a: ["Eine Sporthalle wird gebaut.", "Eine Sporthalle baut.", "Eine Sporthalle wird bauen.", "Eine Sporthalle ist bauen."], why: "« man » disparaît.", emoji: "🏗️" }
      ]
  },
  {
    id: "2de-allemand-adjectifs",
    title: "Adjectifs déclinés et génitif",
    theme: "Grammaire",
    emoji: "🎨",
    art: "palette",
    sheet: {
      hook: "L'adversaire le plus coriace de la grammaire. Bonne nouvelle : il a des points faibles !",
      blocks: [
        { h: "Après der, die, das", t: "Seulement **-e** ou **-en** :\n- nom. sing. : der klein**e** Hund (die, das : -e aussi)\n- acc. masc. : den klein**en** Hund\n- datif, génitif, pluriel : **-en**" },
        { h: "Après ein, kein, mein", t: "L'adjectif montre le genre quand l'article ne le fait pas : ein klein**er** Hund, ein klein**es** Kind, eine klein**e** Katze." },
        { h: "Le génitif", t: "Possession : **des** (masc./neutre + **s** ou **es** au nom) et **der** (fém./pluriel). das Auto **des** Vaters ; die Tasche **der** Frau." }
      ],
      example: "Ein junger Spieler trägt den schwarzen Schläger des kleinen Bruders.",
      keys: ["ein kleiner Hund / der kleine Hund", "den kleinen Hund", "génitif masc. : des ...s"],
      trap: "Décliner l'adjectif attribut : « Der Hund ist klein » sans terminaison !",
      tip: "Quelqu'un doit porter la marque du genre : si l'article ne le fait pas, l'adjectif s'y colle."
    },
    videos: [ { label: "La déclinaison de l'adjectif", q: "déclinaison adjectif allemand lycée tableau explication" } ],
    quiz: [
        { type: "qcm", q: "Ein ___ Ball fliegt übers Netz. (klein)", a: ["kleiner", "kleine", "kleines", "kleinen"], why: "ein ne marque rien : -er.", emoji: "🎾" },
        { type: "qcm", q: "Ich sehe den ___ Trainer. (alt)", a: ["alten", "alte", "alter", "altes"], why: "Accusatif masculin : -en.", emoji: "👴" },
        { type: "input", q: "Complète au nominatif : das ___ Stadion (neu)", ok: ["neue"], why: "Après das au nominatif : -e.", emoji: "🏟️" },
        { type: "vf", q: "Dans « Der Tennisball ist gelb », « gelb » reste invariable.", ok: true, why: "Adjectif attribut.", emoji: "🟡", art: "tennis" },
        { type: "qcm", q: "Das ist der Schläger ___ Trainers.", a: ["des", "der", "dem", "den"], why: "Génitif masculin.", emoji: "🏓" },
        { type: "match", q: "Visite du gymnase : associe.", pairs: [["ein ... Stadion", "kleines"], ["eine ... Halle", "kleine"], ["ein ... Ball", "kleiner"], ["mit dem ... Ball", "kleinen"]], why: "Genre et cas.", emoji: "🏀" },
        { type: "vf", q: "Raquette neuve ou pas : au datif, après un article, l'adjectif prend -en.", ok: true, why: "mit dem neuen Schläger.", emoji: "🎾" },
        { type: "qcm", q: "die Farbe ___ Medaille", a: ["der", "des", "den", "dem"], why: "Génitif féminin : der.", emoji: "🏅" }
      ]
  },
  {
    id: "2de-allemand-migration",
    title: "Vivre ensemble et identité",
    theme: "Représentation de soi et rapport à autrui",
    emoji: "🤝",
    art: "dove",
    sheet: {
      hook: "Dans un club de sport de Berlin, Vienne ou Zurich, on peut entendre plein de langues rien que dans les vestiaires !",
      blocks: [
        { h: "Une société diverse", t: "Des années 1950 à 1973, l'Allemagne de l'Ouest recrute des **Gastarbeiter** (travailleurs invités), notamment d'**Italie** puis de **Turquie**." },
        { h: "Vocabulaire", t: "**die Heimat** (chez-soi, patrie), **die Herkunft** (origine), **die Vielfalt** (diversité), **die Toleranz**, **der Respekt**, **zusammenleben**." },
        { h: "Argumenter", t: "**einerseits ... andererseits** (d'un côté... de l'autre), **außerdem** (en outre), **trotzdem** (malgré tout), **deshalb** (c'est pourquoi). Quand ils ouvrent la phrase : **verbe** juste après." }
      ],
      example: "Im Verein ist Vielfalt wichtig, deshalb sollen wir uns gegenseitig respektieren.",
      keys: ["die Heimat, die Herkunft, die Vielfalt", "deshalb + verbe + sujet", "Gastarbeiter : travailleurs invités"],
      trap: "Dire « deshalb ich bin » : c'est « deshalb bin ich ».",
      tip: "Deshalb, trotzdem, außerdem : ils prennent la 1re place, le verbe suit."
    },
    videos: [ { label: "Gastarbeiter en Allemagne", q: "Gastarbeiter histoire immigration Allemagne documentaire" }, { label: "Les connecteurs", q: "connecteurs logiques allemand deshalb trotzdem" } ],
    quiz: [
        { type: "match", q: "Dans une équipe, chacun a son histoire : associe.", pairs: [["die Herkunft", "l'origine"], ["die Vielfalt", "la diversité"], ["die Sprache", "la langue"], ["die Heimat", "le chez-soi, la patrie"]], why: "Le lexique du thème.", emoji: "🤝" },
        { type: "qcm", q: "Que désigne « Gastarbeiter » ?", a: ["des travailleurs étrangers recrutés", "des touristes", "des serveurs de restaurant", "des étudiants en échange"], why: "Littéralement : travailleurs invités.", emoji: "🧰" },
        { type: "qcm", q: "Es regnet, ___ trainiere ich in der Halle.", a: ["deshalb", "weil", "dass", "obwohl"], why: "deshalb + verbe juste après.", emoji: "☔" },
        { type: "order", q: "Remets dans l'ordre (commence par Trotzdem).", items: ["Trotzdem", "gehe", "ich", "joggen"], why: "Adverbe en tête, verbe en 2e.", emoji: "🏃" },
        { type: "vf", q: "« Fußball macht Spaß. Außerdem ist er gesund. » Ici, « außerdem » signifie « en outre ».", ok: true, why: "Il ajoute un argument.", emoji: "⚽" },
        { type: "input", q: "Complète : Einerseits ist Tennis toll, ___ ist es teuer.", ok: ["andererseits", "anderseits", "andrerseits"], why: "einerseits ... andererseits.", emoji: "🎾" },
        { type: "vf", q: "Des travailleurs turcs sont venus en Allemagne de l'Ouest dans les années 1960.", ok: true, why: "Accord de recrutement de 1961." },
        { type: "vf", q: "« Deshalb ich spiele Tennis » est correct.", ok: false, why: "Deshalb spiele ich Tennis.", emoji: "🙅" }
      ]
  },
  {
    id: "2de-allemand-generations",
    title: "Jeunes et vieux sous un même toit",
    theme: "Vivre entre générations",
    emoji: "👵",
    art: "city",
    sheet: {
      hook: "Partager une colocation avec une mamie qui te bat au ping-pong ? En Allemagne, des jeunes logent vraiment chez des seniors.",
      blocks: [
        { h: "Vivre ensemble", t: "**die WG** (colocation), **das Mehrgenerationenhaus** (lieu où les générations se retrouvent et s'entraident), **die Großeltern** (grands-parents), **die Enkel** (petits-enfants)." },
        { h: "Les verbes pronominaux", t: "**sich verstehen** (s'entendre), **sich streiten** (se disputer), **sich kümmern um** (s'occuper de).\nich verstehe **mich**, du verstehst **dich**, er versteht **sich**, wir verstehen **uns**, ihr versteht **euch**, sie verstehen **sich**" },
        { h: "1968, le choc", t: "En Allemagne de l'Ouest, des étudiants contestent l'autorité et interrogent la génération de leurs parents sur le passé nazi." }
      ],
      example: "Ich verstehe mich gut mit meiner Oma. Am Wochenende kümmere ich mich um ihren Garten und wir spielen Tischtennis.",
      keys: ["sich verstehen mit = s'entendre avec", "mich, dich, sich, uns, euch, sich", "sich kümmern um + accusatif"],
      trap: "Un verbe pronominal en français ne l'est pas forcément en allemand : « se lever » se dit « aufstehen », sans sich.",
      tip: "À la 3e personne et au « Sie » de politesse : toujours « sich »."
    },
    videos: [ { label: "Les verbes pronominaux", q: "allemand verbes pronominaux réfléchis sich explication lycée" }, { label: "Les Mehrgenerationenhäuser", q: "Mehrgenerationenhaus Deutschland einfach erklärt" } ],
    quiz: [
        { type: "qcm", q: "Ich verstehe ___ beim Tennis gut mit meinem Opa.", a: ["mich", "mir", "sich", "dich"], why: "ich → mich.", emoji: "🤝", art: "tennis" },
        { type: "qcm", q: "Wir kümmern ___ im Sportverein um die Kinder.", a: ["uns", "sich", "euch", "wir"], why: "wir → uns.", emoji: "🧒" },
        { type: "input", q: "Complète : Meine Eltern streiten ___ beim Tennis nie.", ok: ["sich"], why: "3e personne : sich.", emoji: "🕊️" },
        { type: "match", q: "Tournoi des trois générations : associe.", pairs: [["die Enkel", "les petits-enfants"], ["die Großeltern", "les grands-parents"], ["die WG", "la colocation"], ["sich streiten", "se disputer"]], why: "La vie à plusieurs.", emoji: "🏠" },
        { type: "vf", q: "« Der Trainer kümmert sich um die Kinder » : ici, « sich kümmern um » signifie « se disputer avec ».", ok: false, why: "Cela veut dire « s'occuper de ».", emoji: "📣" },
        { type: "qcm", q: "Als meine Oma jung ___, spielte sie viel Tennis.", a: ["war", "ist", "wäre", "wird"], why: "als + prétérit pour une période du passé.", emoji: "👵" },
        { type: "order", q: "Remets dans l'ordre (commence par Er).", items: ["Er", "kümmert", "sich", "um", "seine Mannschaft"], why: "Verbe en 2e position, pronom juste après.", emoji: "⚽" },
        { type: "vf", q: "En 1968, une partie de la jeunesse ouest-allemande conteste la génération précédente.", ok: true, why: "Le passé nazi est au cœur du débat.", emoji: "✊" }
      ]
  },
  {
    id: "2de-allemand-umwelt",
    title: "Environnement et avenir",
    theme: "Défis et transitions",
    emoji: "🌱",
    art: "ecosystem",
    sheet: {
      hook: "Après le match, ne jette pas ta bouteille : en Allemagne, elle vaut souvent quelques centimes de consigne !",
      blocks: [
        { h: "Vocabulaire", t: "**der Klimawandel** (changement climatique), **die erneuerbare Energie** (renouvelable), **die Verschmutzung** (pollution), **schützen** (protéger), **verschwenden** (gaspiller)." },
        { h: "Le Pfand", t: "En Allemagne, on paie une **consigne** (**das Pfand**) sur beaucoup de bouteilles et canettes, rendue quand on les rapporte." },
        { h: "um ... zu", t: "Pour exprimer le but : Ich fahre Rad, **um** die Umwelt **zu schützen**. Avec particule : **um** ein**zu**kaufen." }
      ],
      example: "Man sollte mit dem Rad zum Training fahren, um die Natur zu schützen.",
      keys: ["um ... zu + infinitif = pour", "der Klimawandel", "das Pfand = la consigne"],
      trap: "Traduire « pour » + verbe par « für » : il faut « um ... zu ».",
      tip: "um ouvre, zu + infinitif referme : une parenthèse écolo."
    },
    videos: [ { label: "um... zu", q: "um zu infinitif allemand explication lycée" }, { label: "Le Pfand", q: "Pfand consigne bouteilles Allemagne reportage" } ],
    quiz: [
        { type: "qcm", q: "Ich trainiere, ___ das Turnier zu gewinnen.", a: ["um", "für", "damit", "weil"], why: "um ... zu + infinitif.", emoji: "🎯" },
        { type: "match", q: "Le club de ski s'engage : associe ces mots.", pairs: [["der Klimawandel", "le changement climatique"], ["die Verschmutzung", "la pollution"], ["schützen", "protéger"], ["verschwenden", "gaspiller"]], why: "Les mots clés de l'écologie.", emoji: "⛷️" },
        { type: "qcm", q: "Au stade, Yanis paie un « Pfand » avec sa boisson. Qu'est-ce que c'est ?", a: ["une consigne sur les emballages", "une amende pour pollution", "un panneau solaire", "un vélo en libre-service"], why: "On récupère son argent en rapportant.", emoji: "🥤" },
        { type: "order", q: "Remets dans l'ordre (commence par Er spart,).", items: ["Er spart,", "um", "einen Schläger", "zu kaufen"], why: "um + complément + zu + infinitif.", emoji: "🎾", art: "tennis" },
        { type: "input", q: "Complète : um ein___kaufen (pour faire les courses de l'équipe)", ok: ["zu"], why: "einzukaufen.", emoji: "🛒" },
        { type: "vf", q: "Le stade passe à « die erneuerbare Energie », c'est-à-dire à l'énergie fossile.", ok: false, why: "erneuerbar = renouvelable.", emoji: "☀️" },
        { type: "vf", q: "En voile, le vent fait avancer le bateau : c'est une énergie renouvelable.", ok: true, why: "Windenergie.", emoji: "⛵" },
        { type: "qcm", q: "Question bonus du coach : « die Verschmutzung » vient de « Schmutz », qui veut dire :", a: ["la saleté", "la fumée", "le bruit", "la chaleur"], why: "schmutzig = sale.", emoji: "🧽" }
      ]
  },
  {
    id: "2de-allemand-institutions",
    title: "L'Allemagne aujourd'hui",
    theme: "Le passé dans le présent",
    emoji: "🏛️",
    art: "ballot",
    sheet: {
      hook: "Un président, une chancellerie : qui est le vrai capitaine de l'équipe en Allemagne ? Indice : ce n'est pas le président.",
      blocks: [
        { h: "Une république fédérale", t: "La **Bundesrepublik** réunit **16 Länder**, avec leurs parlements. L'éducation dépend des Länder : les vacances diffèrent d'une région à l'autre." },
        { h: "Les institutions", t: "- **Bundestag** : députés élus, à Berlin\n- **Bundesrat** : représente les Länder\n- **Bundeskanzler(in)** : dirige le gouvernement\n- **Bundespräsident** : rôle surtout représentatif" },
        { h: "Repères", t: "La constitution s'appelle le **Grundgesetz** (Loi fondamentale, **1949**). On vote aux élections du Bundestag à partir de **18 ans**." }
      ],
      example: "Angela Merkel war von 2005 bis 2021 Bundeskanzlerin. 2014 sah sie das WM-Finale in Rio.",
      keys: ["16 Länder, État fédéral", "Le chancelier gouverne", "Grundgesetz : 1949"],
      trap: "Croire que le président fédéral dirige le pays : c'est le chancelier.",
      tip: "Kanzler = celui qui commande ; Präsident = celui qui serre des mains."
    },
    videos: [ { label: "Le système politique allemand", q: "Lumni institutions politiques Allemagne expliquées" } ],
    quiz: [
        { type: "qcm", q: "Qui est le « capitaine » du gouvernement allemand ?", a: ["le chancelier ou la chancelière", "le président fédéral", "le président du Bundesrat", "le maire de Berlin"], why: "Le Bundeskanzler.", emoji: "🏛️" },
        { type: "match", q: "La « composition d'équipe » de l'État : associe.", pairs: [["Bundestag", "députés élus"], ["Bundesrat", "représentation des Länder"], ["Grundgesetz", "constitution"], ["Bundeskanzler", "chef du gouvernement"]], why: "Les piliers.", emoji: "🗳️" },
        { type: "input", q: "La RFA gagne son premier Mondial de foot en 1954. En quelle année sa Loi fondamentale a-t-elle été adoptée ?", ok: ["1949"], why: "Naissance de la RFA.", emoji: "📜" },
        { type: "vf", q: "L'Allemagne, pays du FC Bayern, est un État fédéral.", ok: true, why: "16 Länder.", emoji: "⚽" },
        { type: "vf", q: "Stage de tennis en vue : en Allemagne, les vacances scolaires ont les mêmes dates dans tous les Länder.", ok: false, why: "Chaque Land a son calendrier.", emoji: "🎾" },
        { type: "qcm", q: "Après son marathon, Jade visite le Bundestag. Dans quelle ville est-on ?", a: ["à Berlin", "à Bonn", "à Munich", "à Francfort"], why: "Au Reichstag, à Berlin.", emoji: "🏃" },
        { type: "qcm", q: "Quiz de vestiaire : Angela Merkel a été chancelière :", a: ["de 2005 à 2021", "de 1990 à 2000", "de 1982 à 1998", "de 2015 à 2025"], why: "Seize ans au pouvoir.", emoji: "👩‍💼" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Loi fondamentale", "Victoire de la RFA au Mondial 1954", "Construction du Mur", "Réunification", "Fin de l'ère Merkel"], why: "1949, 1954, 1961, 1990, 2021.", emoji: "📅" }
      ]
  },
  {
    id: "2de-allemand-contes",
    title: "Contes et légendes revisités",
    theme: "Créer et recréer",
    emoji: "🐺",
    art: "castle",
    sheet: {
      hook: "Un loup qui fait son footing, un Chaperon rouge en baskets : les contes n'ont pas pris une ride, ils changent juste de tenue.",
      blocks: [
        { h: "Les frères Grimm", t: "**Jacob et Wilhelm Grimm** recueillent des contes et les publient à partir de **1812** : **Rotkäppchen** (le Petit Chaperon rouge), **Schneewittchen** (Blanche-Neige), **Hänsel und Gretel**." },
        { h: "La Loreley", t: "Un rocher au bord du **Rhin** et une légende : une femme aux cheveux d'or dont le chant mène les bateliers au naufrage. Le poème de **Heinrich Heine** l'a rendue célèbre." },
        { h: "Les diminutifs", t: "Avec **-chen** ou **-lein**, tout devient « petit » et **neutre** : das Haus → **das Häuschen**, die Maus → **das Mäuschen**. Voilà pourquoi on dit **das** Mädchen !" }
      ],
      example: "Es war einmal ein kleines Mädchen, das eine rote Kappe trug. Heute trägt es die Kappe vielleicht beim Tennis!",
      keys: ["Grimm : premiers contes publiés en 1812", "Les mots en -chen et -lein sont neutres", "La Loreley domine le Rhin"],
      trap: "**das Mädchen** est neutre même s'il désigne une fille : c'est le **-chen** qui décide.",
      tip: "-chen = « petit » + « das ». Un suffixe, deux effets."
    },
    videos: [ { label: "Les frères Grimm", q: "Brüder Grimm Märchen einfach erklärt" }, { label: "La Loreley", q: "légende de la Loreley Rhin Heine explication" } ],
    quiz: [
        { type: "qcm", q: "Rotkäppchen apporte du gâteau, pas une raquette ! Dans le conte, qui avale la grand-mère ?", a: ["der Wolf", "die Hexe", "der Fuchs", "der Bär"], why: "der Wolf = le loup.", emoji: "🐺" },
        { type: "qcm", q: "Complète : ___ Häuschen neben dem Tennisplatz ist hübsch.", a: ["Das", "Der", "Die", "Den"], why: "-chen → neutre.", emoji: "🏡" },
        { type: "vf", q: "Dans « das Mädchen spielt Tennis », le nom est neutre à cause du suffixe -chen.", ok: true, why: "Le suffixe impose le genre.", emoji: "🎾" },
        { type: "input", q: "Des rameurs passent devant le rocher de la Loreley. Sur quel fleuve rament-ils ?", ok: ["Rhin", "le Rhin", "sur le Rhin", "Rhein", "der Rhein"], why: "Le Rhin, der Rhein.", emoji: "🚣" },
        { type: "match", q: "Soirée contes au club : associe le titre allemand au conte.", pairs: [["Rotkäppchen", "Le Petit Chaperon rouge"], ["Aschenputtel", "Cendrillon"], ["Dornröschen", "La Belle au bois dormant"], ["Schneewittchen", "Blanche-Neige"]], why: "Les classiques des frères Grimm.", emoji: "📚" },
        { type: "qcm", q: "Au carnaval du club de foot, Inès se déguise en « Hexe ». Que signifie « die Hexe » ?", a: ["la sorcière", "la fée", "la princesse", "la reine"], why: "Gare à la maison en pain d'épices !", emoji: "🧙" },
        { type: "order", q: "Après l'entraînement, le coach raconte Hänsel et Gretel : remets l'histoire dans l'ordre.", items: ["perdus dans la forêt", "la maison en pain d'épices", "Hänsel en cage", "la sorcière au four"], why: "La version des frères Grimm.", emoji: "🍪" },
        { type: "vf", q: "Les contes des frères Grimm, lus au coin du feu après le match, paraissent dès le XVIIIe siècle.", ok: false, why: "En 1812, donc au XIXe siècle.", emoji: "📅" }
      ]
  },
  {
    id: "2de-allemand-europe",
    title: "Au cœur de l'Europe",
    theme: "Les pays germanophones au carrefour de l'Europe",
    emoji: "🇪🇺",
    art: "globe",
    sheet: {
      hook: "L'Allemagne a neuf voisins : de quoi passer des vacances « à l'étranger » à vélo !",
      blocks: [
        { h: "Au carrefour", t: "L'Allemagne a **9 pays voisins**. Le **Rhin** (der Rhein) va des Alpes suisses à la mer du Nord ; le **Danube** (die Donau) naît en Allemagne, traverse l'Autriche et file jusqu'à la mer Noire." },
        { h: "L'amitié franco-allemande", t: "**1963** : traité de l'**Élysée** (de Gaulle et Adenauer) et création de l'**OFAJ** pour les échanges de jeunes. **2019** : traité d'**Aix-la-Chapelle**." },
        { h: "Situer un pays", t: "- **grenzen an** + accusatif : Deutschland grenzt an Frankreich, an die Schweiz…\n- **nördlich von** (au nord de), **südlich von**, **östlich von**, **westlich von**\n- **im Norden** (dans le nord)" }
      ],
      example: "Dänemark liegt nördlich von Deutschland. Der HSV spielt in Hamburg im Norden, der FC Bayern in München im Süden.",
      keys: ["9 voisins pour l'Allemagne", "1963 : traité de l'Élysée", "nördlich von = au nord de"],
      trap: "La **Suisse** n'est pas membre de l'Union européenne, et on y paie en **francs suisses**.",
      tip: "« Im Norden » : on est dedans. « Nördlich von » : on est à côté, au nord."
    },
    videos: [ { label: "L'amitié franco-allemande", q: "traité de l'Élysée 1963 amitié franco-allemande expliqué" }, { label: "Situer un pays en allemand", q: "allemand points cardinaux situer un pays grenzt an liegt nördlich von" } ],
    quiz: [
        { type: "qcm", q: "Une équipe de hand veut jouer chez chaque voisin de l'Allemagne. Dans combien de pays ira-t-elle ?", a: ["9", "5", "7", "12"], why: "Danemark, Pologne, Tchéquie, Autriche, Suisse, France, Luxembourg, Belgique, Pays-Bas.", emoji: "🤾" },
        { type: "input", q: "Grâce à l'OFAJ, des clubs de sport français et allemands font des échanges. Année du traité de l'Élysée ?", ok: ["1963"], why: "Par de Gaulle et Adenauer.", emoji: "🤝" },
        { type: "qcm", q: "Roger Federers Heimat ist ein Nachbarland: Deutschland grenzt ___ Schweiz.", a: ["an die", "an der", "an den", "an das"], why: "grenzen an + accusatif.", emoji: "🎾" },
        { type: "vf", q: "La Suisse, patrie de Roger Federer, fait partie de l'Union européenne.", ok: false, why: "Elle n'en est pas membre.", emoji: "🇨🇭" },
        { type: "match", q: "Course d'orientation : associe le point cardinal.", pairs: [["der Norden", "le nord"], ["der Süden", "le sud"], ["der Osten", "l'est"], ["der Westen", "l'ouest"]], why: "La boussole en allemand.", emoji: "🧭" },
        { type: "vf", q: "Un kayakiste qui suit die Donau jusqu'au bout arrive à la mer Noire.", ok: true, why: "Elle traverse une bonne partie de l'Europe.", emoji: "🛶" },
        { type: "qcm", q: "Noah voit le bus d'une équipe avec la plaque « HH ». De quelle ville vient le bus ?", a: ["Hamburg", "Hannover", "Heidelberg", "Halle"], why: "Hansestadt Hamburg : un souvenir de la Hanse.", emoji: "🚌" },
        { type: "order", q: "Un voyage dans le temps en quatre sets : remets dans l'ordre.", items: ["La Hanse au Moyen Âge", "Traité de l'Élysée", "Réunification allemande", "Traité d'Aix-la-Chapelle"], why: "Moyen Âge, 1963, 1990, 2019.", emoji: "📅" }
      ]
  }
  ]
});
