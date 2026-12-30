REV.add({
  level: "4e",
  subject: "latin",
  chapters: [
    {
      id: "4e-latin-declinaisons",
      title: "1re et 2e déclinaisons",
      theme: "Étude de la langue",
      emoji: "🌹",
      art: "quill",
      sheet: {
        hook: "En latin, un mot change de maillot selon son rôle dans la phrase. Six maillots au singulier, six au pluriel : le vestiaire est prêt !",
        blocks: [
          { h: "Les cas", t: "- **Nominatif** : sujet, attribut\n- **Vocatif** : on appelle\n- **Accusatif** : COD\n- **Génitif** : complément du nom (de)\n- **Datif** : COI (à, pour)\n- **Ablatif** : complément circonstanciel" },
          { h: "1re : rosa, rosae (féminin surtout)", t: "Singulier : rosa, rosa, rosam, rosae, rosae, rosa\nPluriel : rosae, rosae, rosas, rosarum, rosis, rosis\n(ordre N, V, Ac, G, D, Ab)" },
          { h: "2e : dominus, domini / templum, templi", t: "Singulier : dominus, domine, dominum, domini, domino, domino\nPluriel : domini, domini, dominos, dominorum, dominis, dominis\nLe **neutre** templum a N = V = Ac : templum, pluriel templa." }
        ],
        example: "« Dominus pilam amat » : dominus (nominatif, sujet), pilam (accusatif, COD) → Le maître aime la balle.",
        keys: ["Nominatif = sujet, accusatif = COD", "On reconnaît la déclinaison au génitif singulier : -ae (1re), -i (2e)", "Neutres : nominatif = accusatif, pluriel en -a"],
        trap: "« rosae » peut être un génitif, un datif, ou un nominatif pluriel : le reste de la phrase tranche.",
        tip: "Accusatif singulier : souvent un -m. « M comme la Main qui attrape le COD. »"
      },
      videos: [{ label: "Les déclinaisons latines", q: "cours de latin 1ère et 2ème déclinaison collège" }],
      quiz: [
        { type: "qcm", q: "« Lina attrape la balle de tennis » : en latin, le COD « la balle » se met à…", a: ["l'accusatif", "le nominatif", "le datif", "le génitif"], why: "Accusatif = COD : pilam.", emoji: "🎯" },
        { type: "input", q: "En latin, ta balle de tennis serait une « pila ». Son accusatif singulier ?", ok: ["pilam"], why: "pila, accusatif pilam (comme rosa, rosam).", emoji: "🎾" },
        { type: "input", q: "Jeu, set et match ! Génitif pluriel de ludus (le jeu) :", ok: ["ludorum"], why: "ludorum : des jeux.", emoji: "🏟️" },
        { type: "match", q: "Double mixte grammatical : associe le cas à son rôle.", pairs: [["nominatif", "sujet"], ["génitif", "complément du nom"], ["datif", "COI"], ["vocatif", "appel"]], why: "Les rôles essentiels.", emoji: "🧩" },
        { type: "vf", q: "Le nominatif pluriel du neutre praemium (le prix du vainqueur) est praemia.", ok: true, why: "Les neutres font leur pluriel en -a.", emoji: "🏆", art: "trophy" },
        { type: "qcm", q: "Dans « Puella pilam amat » (pila = balle), qui aime ?", a: ["la jeune fille", "la balle", "le maître", "personne"], why: "puella est au nominatif : sujet.", emoji: "👧" },
        { type: "qcm", q: "Sur la piste de course, pour appeler Marcus, on crie…", a: ["Marce", "Marcus", "Marco", "Marcum"], why: "Vocatif en -e pour les noms en -us.", emoji: "📣" },
        { type: "vf", q: "« Palmarum » (palma = la palme du vainqueur) est un accusatif pluriel.", ok: false, why: "C'est un génitif pluriel ; l'accusatif pluriel est palmas.", emoji: "🥇" }
      ]
    },
    {
      id: "4e-latin-verbes",
      title: "Présent, imparfait et futur",
      theme: "Étude de la langue",
      emoji: "🏃",
      art: "gears",
      sheet: {
        hook: "En latin, pas besoin de dire « je » : comme un dossard, la fin du verbe annonce qui joue.",
        blocks: [
          { h: "Les terminaisons de personne", t: "**-o / -m, -s, -t, -mus, -tis, -nt**\nLe pronom sujet n'est donc pas obligatoire." },
          { h: "Présent", t: "- amo, amas, amat, amamus, amatis, amant\n- moneo, mones, monet… (avertir)\n- lego, legis, legit, legimus, legitis, legunt\n- audio, audis, audit, audimus, auditis, audiunt\n- être : sum, es, est, sumus, estis, sunt" },
          { h: "Imparfait et futur", t: "Imparfait : **-ba-** (amabam, legebam) ; être : eram.\nFutur : **-bo, -bis, -bit** pour amare et monere (amabo) ; **-am, -es, -et** pour legere et audire (legam, leges) ; être : ero, eris, erit." }
        ],
        example: "« Natabamus » = nata (nager) + ba (imparfait) + mus (nous) → nous nagions.",
        keys: ["-mus = nous, -tis = vous, -nt = ils", "-ba- = imparfait", "sum, es, est, sumus, estis, sunt"],
        trap: "« leges » est un futur (tu liras), alors que « legis » est un présent (tu lis).",
        tip: "BA = BAck in time : -ba- ramène dans le passé."
      },
      videos: [{ label: "Conjugaisons latines", q: "latin conjugaison présent imparfait futur débutant" }],
      quiz: [
        { type: "input", q: "Double gagné au tennis ! Complète : « Victores ___ ! » (Nous sommes vainqueurs !)", ok: ["sumus"], why: "Sum, es, est, sumus, estis, sunt.", emoji: "🏆" },
        { type: "qcm", q: "« Pilam amant » (pila = balle) : que signifie « amant » ?", a: ["ils aiment", "il aime", "vous aimez", "nous aimons"], why: "-nt = ils / elles.", emoji: "💕" },
        { type: "qcm", q: "Quelle forme de currere (courir) est à l'imparfait ?", a: ["currebat", "currit", "curret", "currunt"], why: "On repère -ba-.", emoji: "🏃" },
        { type: "qcm", q: "« Natabo » (natare = nager) signifie…", a: ["je nagerai", "je nageais", "je nage", "j'ai nagé"], why: "-bo : futur.", emoji: "🏊" },
        { type: "match", q: "En double au tennis, chacun son côté : associe la forme de currere à la personne.", pairs: [["curris", "tu"], ["currit", "il / elle"], ["currimus", "nous"], ["curritis", "vous"]], why: "-s tu, -t il, -mus nous, -tis vous.", emoji: "🧩" },
        { type: "vf", q: "Dans « Athleta celer erat » (celer = rapide), « erat » signifie « il était ».", ok: true, why: "Imparfait de esse.", emoji: "🥇" },
        { type: "order", q: "Avant ton match de tennis, échauffe ta conjugaison : présent de « sum », de la 1re à la 4e personne.", items: ["sum", "es", "est", "sumus"], why: "Je, tu, il, nous.", emoji: "🔢" },
        { type: "vf", q: "« Ludunt » (ludere = jouer) signifie « vous jouez ».", ok: false, why: "C'est « ils jouent » ; vous jouez = luditis.", emoji: "🎾" }
      ]
    },
    {
      id: "4e-latin-quotidien",
      title: "La vie quotidienne à Rome",
      theme: "Vie privée et vie publique",
      emoji: "🛁",
      art: "temple",
      sheet: {
        hook: "Envie de jouer à la balle ? Direction les thermes : on s'y entraîne, on s'y lave et tout le monde papote.",
        blocks: [
          { h: "Se loger", t: "Les riches habitent une **domus** avec **atrium** ; beaucoup de Romains s'entassent dans des **insulae**, des immeubles à étages." },
          { h: "Loisirs", t: "- **thermes** : frigidarium (froid), tepidarium (tiède), caldarium (chaud)\n- **amphithéâtre** (Colisée) : gladiateurs\n- **cirque** : courses de chars" },
          { h: "La société et la famille", t: "Le **pater familias** dirige la famille. On distingue citoyens, affranchis et **esclaves**. La **toge** est le vêtement du citoyen." }
        ],
        example: "Au Circus Maximus, on encourage son écurie comme son club de foot préféré.",
        keys: ["Domus (maison) / insula (immeuble)", "Thermes : froid, tiède, chaud", "Toge = vêtement du citoyen"],
        trap: "Le Colisée (amphithéâtre) n'est pas le cirque : les courses de chars se font au cirque.",
        tip: "Frigidarium : pense au frigo !"
      },
      videos: [{ label: "Vivre à Rome", q: "Lumni vie quotidienne à Rome antique thermes domus" }],
      quiz: [
        { type: "qcm", q: "Après une partie de pila (balle) aux thermes, direction la salle chaude. Son nom ?", a: ["le caldarium", "le frigidarium", "l'atrium", "le forum"], why: "Calidus = chaud.", emoji: "♨️" },
        { type: "qcm", q: "Marcus, champion de pila du quartier, joue près d'une « insula ». Une insula, c'est…", a: ["un immeuble à étages", "une salle de bains", "un temple", "un char"], why: "Littéralement une « île ».", emoji: "🏢" },
        { type: "vf", q: "Les courses de chars, sport adoré des Romains, avaient lieu au cirque.", ok: true, why: "Comme au Circus Maximus.", emoji: "🐎" },
        { type: "vf", q: "La toge était le vêtement réservé aux esclaves.", ok: false, why: "C'était celui du citoyen romain.", emoji: "👘" },
        { type: "match", q: "Sport et vie à Rome : associe le lieu à l'activité.", pairs: [["thermes", "se baigner"], ["amphithéâtre", "combats de gladiateurs"], ["cirque", "courses de chars"], ["forum", "vie publique"]], why: "La ville romaine en action.", emoji: "🧩" },
        { type: "input", q: "Après ton match de tennis, visite une domus : comment s'appelle sa pièce centrale d'entrée ?", ok: ["atrium", "l'atrium", "un atrium"], why: "L'atrium, avec son bassin à ciel ouvert.", emoji: "🏠" },
        { type: "order", q: "Récupération d'athlète aux thermes : du bain le plus froid au plus chaud.", items: ["frigidarium", "tepidarium", "caldarium"], why: "Froid, tiède, chaud.", emoji: "🌡️" },
        { type: "qcm", q: "Le « capitaine » de la famille romaine, qui dirige la maisonnée, est le…", a: ["pater familias", "consul", "gladiateur", "tribun"], why: "Il a autorité sur la maisonnée.", emoji: "👨‍👩‍👧" }
      ]
    },
    {
      id: "4e-latin-republique",
      title: "Des rois à la République",
      theme: "De la légende à l'histoire",
      emoji: "🏛️",
      art: "timeline",
      sheet: {
        hook: "Rome commence avec des rois, les met dehors, puis élit deux capitaines pour un an. Ambiance club de sport XXL.",
        blocks: [
          { h: "La fondation", t: "Selon la tradition, **Romulus** fonde Rome en **753 av. J.-C.** Sept rois se succèdent." },
          { h: "La République (509 av. J.-C.)", t: "Le dernier roi, **Tarquin le Superbe**, est chassé. Le pouvoir : **deux consuls** élus pour un an, le **Sénat**, les assemblées du peuple." },
          { h: "Les magistratures", t: "Le **cursus honorum** : questeur, édile, préteur, consul. Les **tribuns de la plèbe** peuvent opposer leur **veto**." }
        ],
        example: "SPQR = Senatus Populusque Romanus : « le Sénat et le peuple romain », l'écusson de l'équipe Rome, en somme.",
        keys: ["753 av. J.-C. : fondation (tradition)", "509 av. J.-C. : République", "Deux consuls élus pour un an"],
        trap: "Avant J.-C., on compte à l'envers : 753 est plus ancien que 509.",
        tip: "« Veto » veut dire « je m'oppose » : l'arme anti-décision."
      },
      videos: [{ label: "La République romaine", q: "Lumni république romaine consuls sénat" }],
      quiz: [
        { type: "qcm", q: "Les Grecs couraient déjà à Olympie quand Rome est née. En quelle année, selon la tradition, est-elle fondée ?", a: ["753 av. J.-C.", "509 av. J.-C.", "52 av. J.-C.", "476 ap. J.-C."], why: "La date légendaire.", emoji: "🐺" },
        { type: "qcm", q: "Rome élit chaque année ses « têtes de série » : combien de consuls ?", a: ["2", "1", "7", "10"], why: "Deux, pour se contrôler.", emoji: "👥" },
        { type: "vf", q: "Premier service de la République romaine : elle commence en 509 av. J.-C.", ok: true, why: "Après l'expulsion de Tarquin le Superbe.", emoji: "📅" },
        { type: "vf", q: "Les consuls, « champions » de Rome, étaient élus à vie.", ok: false, why: "Pour un an seulement.", emoji: "⏳" },
        { type: "input", q: "Après le tennis, balade dans Rome : SPQR est partout. Que veut dire le « S » ? (mot latin)", ok: ["senatus", "Senatus"], why: "Senatus Populusque Romanus.", emoji: "🦅" },
        { type: "order", q: "« Cursus » veut aussi dire « course » en latin ! Remets le cursus honorum dans l'ordre.", items: ["questeur", "édile", "préteur", "consul"], why: "On gravit les échelons.", emoji: "🏃" },
        { type: "match", q: "Les joueurs clés de la Rome ancienne : associe.", pairs: [["Romulus", "fondateur de Rome"], ["Tarquin le Superbe", "dernier roi"], ["Sénat", "assemblée de notables"], ["tribun de la plèbe", "droit de veto"]], why: "Les acteurs de la Rome ancienne.", emoji: "🧩" },
        { type: "qcm", q: "Sec comme un smash, le tribun lance « veto » ! Ce mot signifie…", a: ["je m'oppose", "je suis d'accord", "je vote", "je viens"], why: "Verbe vetare : interdire.", emoji: "✋" }
      ]
    },
    {
      id: "4e-latin-troie",
      title: "Énée, Romulus et les origines",
      theme: "De la légende à l'histoire",
      emoji: "🐺",
      art: "amphora",
      sheet: {
        hook: "Chez Virgile, Énée organise même une course de bateaux et un combat de boxe pendant son voyage ! Voici l'épopée des origines de Rome.",
        blocks: [
          { h: "Énée", t: "Prince troyen, fils de **Vénus** et d'Anchise, il fuit **Troie** en flammes et gagne l'Italie. **Virgile** raconte son voyage dans l'**Énéide**." },
          { h: "Les jumeaux", t: "**Romulus et Rémus**, fils de **Mars** et de Rhéa Silvia, sont abandonnés, nourris par une **louve**, puis recueillis par un berger." },
          { h: "La fondation", t: "Les deux frères se disputent ; **Romulus tue Rémus** et donne son nom à Rome." }
        ],
        example: "Énée porte son père Anchise sur ses épaules et tient la main de son fils Ascagne (Iule) : modèle de la « piété » romaine.",
        keys: ["Énée : héros troyen de l'Énéide", "Virgile, Ier siècle av. J.-C.", "Romulus fonde Rome"],
        trap: "Ulysse est le héros de l'Odyssée d'Homère ; Énée celui de l'Énéide de Virgile.",
        tip: "ÉNée → ÉNéide, facile !"
      },
      videos: [{ label: "Romulus et Rémus", q: "Lumni mythe de la fondation de Rome Énée Romulus Rémus" }],
      quiz: [
        { type: "qcm", q: "Dans l'Énéide, Énée organise des jeux sportifs. Qui a écrit cette épopée ?", a: ["Virgile", "Homère", "Ovide", "Cicéron"], why: "Virgile, poète du siècle d'Auguste.", emoji: "✒️" },
        { type: "qcm", q: "Question de mascotte : quel animal nourrit Romulus et Rémus ?", a: ["une louve", "une ourse", "une chèvre", "une lionne"], why: "La louve du Capitole, reprise sur le blason de l'AS Roma.", emoji: "🐺" },
        { type: "vf", q: "Énée, organisateur de jeux sportifs dans l'Énéide, est le fils de la déesse Vénus.", ok: true, why: "Et d'Anchise, un mortel.", emoji: "💫" },
        { type: "vf", q: "C'est Rémus qui tue Romulus.", ok: false, why: "C'est l'inverse.", emoji: "⚔️" },
        { type: "input", q: "De quelle ville en flammes Énée s'enfuit-il ?", ok: ["Troie", "troie"], why: "Troie, prise par les Grecs.", emoji: "🔥" },
        { type: "order", q: "Remets la légende dans l'ordre.", items: ["Troie brûle", "Énée arrive en Italie", "naissance des jumeaux", "fondation de Rome"], why: "Des siècles séparent Énée de Romulus.", emoji: "📜" },
        { type: "match", q: "Deux paires de parents, comme en double au tennis : associe.", pairs: [["Anchise", "père d'Énée"], ["Vénus", "mère d'Énée"], ["Mars", "père des jumeaux"], ["Rhéa Silvia", "mère des jumeaux"]], why: "L'arbre généalogique.", emoji: "🌳" },
        { type: "qcm", q: "Dans l'Énéide, Ascagne défile à cheval pendant les jeux. Qui est-il ?", a: ["le fils d'Énée", "le père d'Énée", "le frère de Romulus", "un roi grec"], why: "Appelé aussi Iule.", emoji: "🐎" }
      ]
    },
    {
      id: "4e-latin-carthage",
      title: "Rome contre Carthage",
      theme: "Le monde méditerranéen antique",
      emoji: "🐘",
      art: "war",
      sheet: {
        hook: "Deux puissances, une seule mer : entre Rome et Carthage, le match se joue en trois manches. Avec des éléphants.",
        blocks: [
          { h: "Carthage", t: "Fondée par les **Phéniciens** (814 av. J.-C. selon la tradition), près de l'actuelle **Tunis**, c'est une grande puissance maritime. La légende lui donne une reine : **Didon**." },
          { h: "Trois guerres puniques", t: "- 1re : **264-241** (surtout pour la Sicile)\n- 2e : **218-201** (celle d'Hannibal)\n- 3e : **149-146** (Carthage est détruite)" },
          { h: "Hannibal et Scipion", t: "**Hannibal** franchit les **Alpes** avec des éléphants et écrase les Romains à **Cannes** (216). **Scipion l'Africain** le bat à **Zama** (202)." }
        ],
        example: "Au Sénat, Caton l'Ancien aurait répété : « Delenda est Carthago », il faut détruire Carthage.",
        keys: ["Punique = carthaginois", "218 : Hannibal franchit les Alpes", "146 av. J.-C. : Carthage détruite"],
        trap: "Malgré ses victoires en Italie, Hannibal n'a jamais pris la ville de Rome.",
        tip: "Trois guerres : la Sicile, Hannibal, la destruction."
      },
      videos: [{ label: "Les guerres puniques", q: "Rome contre Carthage guerres puniques Hannibal expliqué collège" }],
      quiz: [
        { type: "qcm", q: "Dans quel pays actuel se trouvait Carthage ?", a: ["la Tunisie", "l'Espagne", "la Grèce", "l'Égypte"], why: "Près de Tunis, au pays de la joueuse de tennis Ons Jabeur.", emoji: "🗺️" },
        { type: "qcm", q: "Les guerres puniques opposent Rome à…", a: ["Carthage", "Athènes", "Troie", "Alexandrie"], why: "Les Romains appelaient les Carthaginois « Poeni ».", emoji: "⚔️" },
        { type: "input", q: "Quel général carthaginois franchit les Alpes avec des éléphants ?", ok: ["Hannibal", "Annibal", "Hannibal Barca"], why: "En 218 av. J.-C.", emoji: "🐘" },
        { type: "vf", q: "Il y a eu trois guerres puniques.", ok: true, why: "Entre 264 et 146 av. J.-C.", emoji: "3️⃣" },
        { type: "vf", q: "Hannibal a conquis la ville de Rome.", ok: false, why: "Il a menacé Rome sans jamais la prendre.", emoji: "🏛️" },
        { type: "match", q: "Associe.", pairs: [["Didon", "reine légendaire de Carthage"], ["Hannibal", "général carthaginois"], ["Scipion", "vainqueur à Zama"], ["Caton", "« Delenda est Carthago »"]], why: "Les têtes d'affiche.", emoji: "🧩" },
        { type: "order", q: "Ordre chronologique.", items: ["début de la 1re guerre punique", "Hannibal franchit les Alpes", "bataille de Zama", "destruction de Carthage"], why: "264, 218, 202 puis 146 av. J.-C.", emoji: "📅" },
        { type: "qcm", q: "« Delenda est Carthago » signifie…", a: ["il faut détruire Carthage", "Carthage est magnifique", "vive Carthage", "Carthage nous a vaincus"], why: "delenda : qui doit être détruite.", emoji: "📢" }
      ]
    },
    {
      id: "4e-latin-etymologie",
      title: "Le latin caché dans le français",
      theme: "Lexique",
      emoji: "🔤",
      art: "book",
      sheet: {
        hook: "« Victoria ! », « stadium »… Sur un terrain de sport, tu parles déjà un peu latin. Ça te dit quelque chose ?",
        blocks: [
          { h: "Des racines partout", t: "- **aqua** (eau) → aquarium, aquatique\n- **terra** (terre) → terrain, territoire\n- **schola** (école) → scolaire\n- **liber** (livre) → librairie" },
          { h: "Préfixes utiles", t: "- **in-** : contraire ou « dans » (inutile, importer)\n- **pre-** : avant (préhistoire)\n- **re-** : à nouveau\n- **trans-** : à travers" },
          { h: "Mots savants et populaires", t: "Un même mot latin peut donner deux mots : **hospitalem** → hôtel (évolution populaire) et hôpital (mot savant). Ce sont des **doublets**." }
        ],
        example: "« Équilibre » = aequus (égal) + libra (balance) : deux plateaux à égalité. Indispensable sur une poutre !",
        keys: ["aqua = eau, terra = terre", "Les préfixes changent le sens", "Doublets : hôtel / hôpital"],
        trap: "Tous les mots ne viennent pas du latin : certains viennent du grec, de l'arabe, de l'anglais…",
        tip: "Manus (main) : tout ce qui est « manuel » passe par les mains."
      },
      videos: [{ label: "Étymologie latine", q: "étymologie racines latines du français collège" }],
      quiz: [
        { type: "qcm", q: "À toi de servir : que veut dire « aqua » ?", a: ["eau", "feu", "air", "terre"], why: "Pense à l'aquagym.", emoji: "💧" },
        { type: "match", q: "Tout le corps joue au tennis : associe le mot latin à son sens.", pairs: [["manus", "main"], ["pes, pedis", "pied"], ["caput", "tête"], ["oculus", "œil"]], why: "manuel, pédestre, capitale, oculiste.", emoji: "🎾" },
        { type: "input", q: "Au changement de côté, petite question : que signifie le latin « liber » (libri) ?", ok: ["livre", "un livre", "le livre"], why: "Comme dans librairie.", emoji: "📚" },
        { type: "vf", q: "L'« hôtel » d'une équipe de tennis et l'« hôpital » viennent du même mot latin.", ok: true, why: "Ce sont des doublets.", emoji: "🏨" },
        { type: "qcm", q: "Une coureuse passe sous un « aqueduc ». Ce mot signifie littéralement…", a: ["qui conduit l'eau", "qui boit l'eau", "maison d'eau", "eau douce"], why: "ducere = conduire.", emoji: "🌉" },
        { type: "qcm", q: "Dans « une joueuse de tennis invaincue », le préfixe in- indique…", a: ["le contraire", "la répétition", "l'antériorité", "la traversée"], why: "Invaincue = pas vaincue (vincere).", emoji: "🚫" },
        { type: "vf", q: "Dans « pré-match », le préfixe « pré- » indique ce qui vient après.", ok: false, why: "Il signifie avant (latin prae).", emoji: "⏪" },
        { type: "qcm", q: "Fini le tennis, retour en classe : quel mot vient de « schola » ?", a: ["scolaire", "sculpture", "squelette", "solaire"], why: "Schola = école.", emoji: "🏫" }
      ]
    }
  ]
});

REV.add({
  level: "3e",
  subject: "latin",
  chapters: [
    {
      id: "3e-latin-troisieme",
      title: "La 3e déclinaison",
      theme: "Étude de la langue",
      emoji: "3️⃣",
      art: "quill",
      sheet: {
        hook: "La 3e déclinaison, c'est l'équipe des rebelles : au nominatif, chacun joue perso. Au génitif, tout le monde rentre dans le rang.",
        blocks: [
          { h: "Trouver le radical", t: "Regarde le **génitif en -is** : consul, consul**is** ; corpus, corpor**is** ; rex, reg**is**." },
          { h: "Masculin / féminin : consul", t: "Sg : consul, consul, consulem, consulis, consuli, consule\nPl : consules, consules, consules, consulum, consulibus, consulibus" },
          { h: "Neutre : corpus", t: "Sg : corpus, corpus, corpus, corporis, corpori, corpore\nPl : corpora, corpora, corpora, corporum, corporibus, corporibus\nCertains noms (civis) font le génitif pluriel en **-ium** : civium." }
        ],
        example: "« Cursores consulem salutant » : cursores (sujet, pluriel), consulem (COD) → Les coureurs saluent le consul.",
        keys: ["Génitif singulier en -is", "Datif et ablatif pluriels en -ibus", "Neutre : N = V = Ac"],
        trap: "Ne pas chercher le radical dans le nominatif : rex donne reg-, miles donne milit-.",
        tip: "Apprends toujours le duo : rex, regis."
      },
      videos: [{ label: "La 3e déclinaison", q: "latin 3ème déclinaison cours collège" }],
      quiz: [
        { type: "qcm", q: "Avant le certamen (le match) : la 3e déclinaison se reconnaît au génitif singulier en…", a: ["-is", "-ae", "-i", "-us"], why: "victor, victoris.", emoji: "🔍" },
        { type: "input", q: "Le roi du court ! Accusatif singulier de rex, regis (le roi) :", ok: ["regem"], why: "Radical reg- (pris au génitif) + -em.", emoji: "👑" },
        { type: "input", q: "Ablatif pluriel de certamen, certaminis (la compétition) :", ok: ["certaminibus"], why: "Datif et ablatif pluriels en -ibus.", emoji: "🏟️" },
        { type: "qcm", q: "Des corps affûtés par le tennis : nominatif pluriel de corpus ?", a: ["corpora", "corpores", "corpi", "corpus"], why: "Neutre : pluriel en -a.", emoji: "🎾" },
        { type: "match", q: "Au stade comme au cirque, associe nominatif et génitif.", pairs: [["victor", "victoris"], ["pes", "pedis"], ["corpus", "corporis"], ["certamen", "certaminis"]], why: "Le radical apparaît au génitif.", emoji: "🧩" },
        { type: "vf", q: "Les « cives » (citoyens) remplissent le cirque : le génitif pluriel de civis est civium.", ok: true, why: "Parisyllabique en -ium.", emoji: "🧑‍🤝‍🧑" },
        { type: "vf", q: "Dans « Athletae victorem salutant », « victorem » est le sujet.", ok: false, why: "victorem est à l'accusatif : c'est le COD.", emoji: "🎯" },
        { type: "qcm", q: "« Victorum » (victor, victoris) signifie…", a: ["des vainqueurs (génitif pluriel)", "le vainqueur (sujet)", "aux vainqueurs", "avec le vainqueur"], why: "-um = génitif pluriel ici.", emoji: "🏆" }
      ]
    },
    {
      id: "3e-latin-parfait",
      title: "Parfait et plus-que-parfait",
      theme: "Étude de la langue",
      emoji: "⌛",
      art: "timeline",
      sheet: {
        hook: "« Veni, vidi, vici » : César a plié le match en trois parfaits.",
        blocks: [
          { h: "Les temps primitifs", t: "amo, amas, amare, **amavi**, amatum\nLe **parfait** fournit le radical : amav-." },
          { h: "Parfait", t: "Terminaisons : **-i, -isti, -it, -imus, -istis, -erunt**\namavi, amavisti, amavit, amavimus, amavistis, amaverunt\nêtre : fui, fuisti, fuit…" },
          { h: "Plus-que-parfait", t: "Radical du parfait + **eram, eras, erat, eramus, eratis, erant** : amaveram (j'avais aimé), fueram." }
        ],
        example: "video → vidi (j'ai vu) ; venio → veni (je suis venu) ; vinco → vici (j'ai vaincu) ; ludo → lusi (j'ai joué).",
        keys: ["Parfait : passé simple ou passé composé en français", "-erunt = ils (parfait)", "PQP = radical du parfait + eram"],
        trap: "Le radical du parfait peut changer beaucoup : lego → legi, capio → cepi, mitto → misi.",
        tip: "-isti, -istis : « tu » et « vous » ont leur « ist » signature."
      },
      videos: [{ label: "Le parfait latin", q: "latin parfait et plus-que-parfait conjugaison" }],
      quiz: [
        { type: "qcm", q: "Victoire express au tennis ? On cite « Veni, vidi, vici », qui signifie…", a: ["je suis venu, j'ai vu, j'ai vaincu", "je viens, je vois, je vis", "viens, vois, vaincs", "je viendrai, je verrai, je vaincrai"], why: "Trois parfaits.", emoji: "🏆", art: "trophy" },
        { type: "input", q: "Parfait de nato, natare (nager), 1re personne du singulier :", ok: ["natavi"], why: "nato, natavi.", emoji: "🏊" },
        { type: "qcm", q: "« Certaverunt » (certare = concourir) signifie…", a: ["ils ont concouru", "ils concourront", "ils concourent", "vous avez concouru"], why: "-erunt : parfait, 3e pluriel.", emoji: "👥" },
        { type: "qcm", q: "Dans « Victor fueram » (victor = vainqueur), « fueram » signifie…", a: ["j'avais été", "j'ai été", "j'étais", "je serai"], why: "Plus-que-parfait de esse.", emoji: "🕰️" },
        { type: "match", q: "Débrief d'après-match de tennis : associe présent et parfait.", pairs: [["capio", "cepi"], ["mitto", "misi"], ["video", "vidi"], ["venio", "veni"]], why: "Des parfaits à connaître.", emoji: "🧩" },
        { type: "order", q: "Parfait de certo (concourir) : de la 1re à la 4e personne.", items: ["certavi", "certavisti", "certavit", "certavimus"], why: "-i, -isti, -it, -imus.", emoji: "🔢" },
        { type: "vf", q: "« Certaveramus » (certare = concourir) est un plus-que-parfait.", ok: true, why: "certav- + eramus : nous avions concouru.", emoji: "✅" },
        { type: "vf", q: "Balle de match : au parfait, « tu as gagné » se termine par -istis.", ok: false, why: "-isti pour tu ; -istis pour vous.", emoji: "☝️" }
      ]
    },
    {
      id: "3e-latin-passif",
      title: "La voix passive",
      theme: "Étude de la langue",
      emoji: "🔄",
      art: "gears",
      sheet: {
        hook: "« Amor » : ce n'est pas seulement l'amour, c'est aussi « je suis aimé »… par tout le stade ! Plutôt sympa comme forme.",
        blocks: [
          { h: "Les désinences passives", t: "**-r, -ris, -tur, -mur, -mini, -ntur**" },
          { h: "Présent et imparfait", t: "amor, amaris, amatur, amamur, amamini, amantur\nImparfait : amabar, amabaris, amabatur…" },
          { h: "Parfait et agent", t: "Parfait passif : participe parfait + sum : **amatus (a, um) sum**.\nL'agent : **a / ab + ablatif** (a consule : par le consul)." }
        ],
        example: "« Victor a populo laudatur » → Le vainqueur est loué par le peuple.",
        keys: ["-tur = il est …, -ntur = ils sont …", "Parfait passif = participe + sum", "Agent : a / ab + ablatif"],
        trap: "« amatus est » se traduit « il a été aimé », pas « il est aimé » (ce serait amatur).",
        tip: "Un -R ou un -UR à la fin ? Alerte passif !"
      },
      videos: [{ label: "Le passif en latin", q: "latin voix passive cours" }],
      quiz: [
        { type: "qcm", q: "« Athleta amatur » : « amatur » signifie…", a: ["il est aimé", "il aime", "il a été aimé", "ils sont aimés"], why: "-tur : passif singulier.", emoji: "💗" },
        { type: "qcm", q: "Au cirque, la foule crie « Laudantur ! ». Cela signifie…", a: ["ils sont loués", "ils louent", "il est loué", "vous êtes loués"], why: "-ntur.", emoji: "👏" },
        { type: "input", q: "Sur le podium : passif, 1re personne du singulier du présent de laudo (je loue) ?", ok: ["laudor"], why: "laudor = je suis loué.", emoji: "🏅" },
        { type: "qcm", q: "« Victor amatus est » : « amatus est » signifie…", a: ["il a été aimé", "il est aimé", "il aimait", "il sera aimé"], why: "Parfait passif.", emoji: "🕰️" },
        { type: "vf", q: "Dans « La balle est lancée par Tom », Tom (l'agent) se traduit avec a ou ab + ablatif.", ok: true, why: "Agent animé : a / ab + ablatif (ab athleta).", emoji: "🎾" },
        { type: "match", q: "Au filet ou au fond du court, chacun sa place : associe désinence et personne.", pairs: [["-ris", "tu"], ["-tur", "il / elle"], ["-mur", "nous"], ["-mini", "vous"]], why: "Les désinences passives.", emoji: "🧩" },
        { type: "order", q: "Pio appelle l'équipe sur le court : présent passif de voco (appeler), 4 premières personnes.", items: ["vocor", "vocaris", "vocatur", "vocamur"], why: "Je, tu, il, nous.", emoji: "📣" },
        { type: "vf", q: "« Exercebar » (exercere = entraîner) est un futur.", ok: false, why: "-ba- : imparfait passif (j'étais entraîné).", emoji: "⏮️" }
      ]
    },
    {
      id: "3e-latin-empire",
      title: "César, Auguste et l'Empire",
      theme: "De la république au principat",
      emoji: "🦅",
      art: "temple",
      sheet: {
        hook: "Guerres civiles, complot, héritier malin : la fin de la République a tout d'une saison finale.",
        blocks: [
          { h: "César", t: "Il conquiert la **Gaule** (bataille d'**Alésia**, 52 av. J.-C.), franchit le **Rubicon** (49) et est assassiné aux **ides de mars 44**." },
          { h: "Auguste", t: "**Octave**, son héritier, vainc Antoine et Cléopâtre à **Actium** (31) et reçoit le titre d'**Auguste** en **27 av. J.-C.** : début de l'Empire." },
          { h: "La vie de l'Empire", t: "**Pax Romana**, romanisation. En **79**, le **Vésuve** ensevelit **Pompéi**. En **212**, l'édit de **Caracalla** donne la citoyenneté aux hommes libres de l'Empire." }
        ],
        example: "« Alea iacta est » : « le sort en est jeté », mot attribué à César au passage du Rubicon.",
        keys: ["44 av. J.-C. : mort de César", "27 av. J.-C. : Auguste", "79 : éruption du Vésuve"],
        trap: "César n'a jamais été empereur : le premier est Auguste.",
        tip: "Ides de mars = 15 mars. Ce jour-là, César aurait dû rester au lit."
      },
      videos: [{ label: "De César à Auguste", q: "Lumni de la République à l'Empire César Auguste" }],
      quiz: [
        { type: "qcm", q: "Selon Suétone, il jouait à la balle pour s'exercer. Qui est le premier empereur romain ?", a: ["Auguste", "Jules César", "Néron", "Cicéron"], why: "Octave devient Auguste en 27 av. J.-C.", emoji: "👑" },
        { type: "qcm", q: "Quand César est-il assassiné ?", a: ["44 av. J.-C.", "27 av. J.-C.", "52 av. J.-C.", "79 ap. J.-C."], why: "Aux ides de mars.", emoji: "🗡️" },
        { type: "input", q: "Quel fleuve César franchit-il en 49 av. J.-C. ?", ok: ["Rubicon", "le Rubicon"], why: "Le Rubicon.", emoji: "🌊" },
        { type: "vf", q: "Pompéi, où l'on a retrouvé une grande palestre, a été ensevelie par le Vésuve en 79 après J.-C.", ok: true, why: "Elle en a été étonnamment conservée.", emoji: "🌋" },
        { type: "order", q: "Ordre chronologique.", items: ["Alésia", "passage du Rubicon", "mort de César", "Auguste"], why: "52, 49, 44, 27 av. J.-C.", emoji: "📅" },
        { type: "match", q: "Associe date et événement.", pairs: [["31 av. J.-C.", "bataille d'Actium"], ["79 ap. J.-C.", "éruption du Vésuve"], ["212", "édit de Caracalla"], ["52 av. J.-C.", "bataille d'Alésia"]], why: "Des repères solides.", emoji: "🧩" },
        { type: "vf", q: "César a ajouté à son palmarès le titre d'empereur en fondant l'Empire.", ok: false, why: "Il fut dictateur ; l'Empire commence avec Auguste.", emoji: "❌" },
        { type: "qcm", q: "Que signifie « Alea iacta est » ?", a: ["le sort en est jeté", "profite du jour", "l'erreur est humaine", "je suis venu"], why: "Alea = le dé.", emoji: "🎲" }
      ]
    },
    {
      id: "3e-latin-metamorphoses",
      title: "Les Métamorphoses d'Ovide",
      theme: "Le monde méditerranéen",
      emoji: "🦋",
      art: "amphora",
      sheet: {
        hook: "Atalante, championne de course, finit changée en lionne : chez Ovide, le filtre photo est définitif !",
        blocks: [
          { h: "Le poète", t: "**Ovide** (43 av. J.-C. - 17/18 ap. J.-C.) raconte dans les **Métamorphoses** des centaines de transformations." },
          { h: "Mythes célèbres", t: "- **Narcisse** s'éprend de son reflet → fleur\n- **Daphné** fuit Apollon → laurier\n- **Arachné** défie Minerve au tissage → araignée\n- **Midas** change tout en or" },
          { h: "Des leçons", t: "Ces récits expliquent le monde et mettent en garde contre l'**orgueil** (démesure). **Icare** vole trop près du soleil et tombe." }
        ],
        example: "Un joueur qui contemple sa photo après chaque point ? Il est « narcissique », un mot venu tout droit de Narcisse.",
        keys: ["Métamorphoses : œuvre d'Ovide", "Daphné → laurier ; Arachné → araignée", "L'orgueil est puni"],
        trap: "Ovide écrit en latin ; les noms des dieux sont romains (Jupiter, pas Zeus).",
        tip: "Arachné → arachnides : impossible d'oublier."
      },
      videos: [{ label: "Les Métamorphoses", q: "Lumni mythes Métamorphoses d'Ovide Narcisse Arachné" }],
      quiz: [
        { type: "qcm", q: "En quoi Daphné est-elle changée ?", a: ["en laurier", "en fleur de narcisse", "en araignée", "en source"], why: "Apollon fait du laurier son arbre : aux jeux de Delphes, les vainqueurs en étaient couronnés.", emoji: "🌿" },
        { type: "qcm", q: "Grand Chelem des transformations : qui a écrit les « Métamorphoses » dont nous parlons ?", a: ["Ovide", "Virgile", "César", "Sénèque"], why: "Publius Ovidius Naso.", emoji: "✒️" },
        { type: "match", q: "Quatre mythes au tableau du tournoi : associe le personnage à son destin.", pairs: [["Narcisse", "devient une fleur"], ["Arachné", "devient une araignée"], ["Icare", "tombe dans la mer"], ["Midas", "change tout en or"]], why: "Quatre mythes incontournables.", emoji: "🧩" },
        { type: "vf", q: "Au concours de tissage, Arachné défie la déesse Minerve.", ok: true, why: "Et le paie cher.", emoji: "🕸️" },
        { type: "input", q: "Les Jeux d'Olympie honoraient Zeus. Quel est son nom romain ?", ok: ["Jupiter"], why: "Roi des dieux.", emoji: "⚡" },
        { type: "match", q: "Double Grèce-Rome : associe chaque divinité grecque à son équivalent romain.", pairs: [["Héra", "Junon"], ["Aphrodite", "Vénus"], ["Athéna", "Minerve"], ["Arès", "Mars"]], why: "Les équivalents.", emoji: "🏛️" },
        { type: "vf", q: "Icare n'a pas écouté son « coach » Dédale : il tombe pour avoir volé trop près du soleil.", ok: true, why: "La cire de ses ailes fond.", emoji: "☀️" },
        { type: "order", q: "Au ralenti, comme à la vidéo : remets le mythe d'Icare dans l'ordre.", items: ["enfermé dans le labyrinthe", "Dédale fabrique des ailes", "Icare monte trop haut", "la cire fond et il tombe"], why: "La démesure mène à la chute.", emoji: "🪽" }
      ]
    },
    {
      id: "3e-latin-croyances",
      title: "Croire et vivre à Rome",
      theme: "Vie familiale, sociale et intellectuelle",
      emoji: "🕯️",
      art: "temple",
      sheet: {
        hook: "À Rome, même les courses de chars faisaient partie de fêtes religieuses ! Et à la maison, il y avait souvent un petit autel pour les dieux du foyer.",
        blocks: [
          { h: "Des dieux partout", t: "La religion romaine est **polythéiste**. À la maison, on honore les **Lares** et les **Pénates**. Pour la cité, les **Vestales** gardent le feu sacré et le **grand pontife** dirige le culte." },
          { h: "Des monothéismes", t: "Juifs et chrétiens croient en un **Dieu unique**. Les chrétiens sont parfois persécutés. En **313**, l'édit de Milan leur accorde la liberté de culte ; à la fin du IVe siècle, le christianisme devient la religion officielle." },
          { h: "Qui est qui ?", t: "- **civis** : citoyen\n- **peregrinus** : homme libre non citoyen\n- **servus** : esclave\n- **libertus** : affranchi (ancien esclave)" }
        ],
        example: "Dans beaucoup de maisons, on déposait des offrandes au laraire, le petit autel des Lares.",
        keys: ["Lares et Pénates protègent la maison", "313 : liberté de culte (édit de Milan)", "Pérégrin = libre mais non citoyen"],
        trap: "Un « païen » n'est pas un athée : il honore les dieux des anciens cultes.",
        tip: "Les Lares au laraire, les Vestales au feu."
      },
      videos: [{ label: "La religion romaine", q: "religion romaine antique dieux Lares Vestales expliqué collège" }],
      quiz: [
        { type: "qcm", q: "Avant d'aller jouer à la pila, le jeune Lucius salue les Lares. Les Lares sont…", a: ["des divinités protectrices de la maison", "des prêtresses", "des magistrats", "des soldats"], why: "On leur rend un culte domestique.", emoji: "🏠" },
        { type: "vf", q: "La religion romaine traditionnelle, qui honorait les dieux par des jeux, est polythéiste.", ok: true, why: "De nombreux dieux.", emoji: "⚡" },
        { type: "input", q: "Comme la flamme olympique, le feu sacré de Rome ne devait pas s'éteindre. Quelles prêtresses le gardaient ?", ok: ["Vestales", "les Vestales", "Vestale"], why: "Au service de la déesse Vesta.", emoji: "🔥" },
        { type: "qcm", q: "En 313, l'édit de Milan…", a: ["accorde la liberté de culte, y compris aux chrétiens", "interdit le christianisme", "donne la citoyenneté à tous", "supprime le Sénat"], why: "Sous Constantin et Licinius.", emoji: "📜" },
        { type: "match", q: "Associe le mot latin à son sens.", pairs: [["civis", "citoyen"], ["servus", "esclave"], ["libertus", "affranchi"], ["peregrinus", "libre non citoyen"]], why: "La société romaine.", emoji: "🧩" },
        { type: "vf", q: "Les juifs et les chrétiens de l'Antiquité sont polythéistes.", ok: false, why: "Ils sont monothéistes : un seul Dieu.", emoji: "☝️" },
        { type: "qcm", q: "La première province romaine est…", a: ["la Sicile", "la Gaule", "l'Égypte", "la Judée"], why: "Après la 1re guerre punique (241 av. J.-C.). Dans l'Énéide, Énée y donne des jeux.", emoji: "🏝️" },
        { type: "order", q: "Ordre chronologique.", items: ["la Sicile devient romaine", "César conquiert la Gaule", "édit de Caracalla", "édit de Milan"], why: "241 et 58-51 av. J.-C., puis 212 et 313.", emoji: "📅" }
      ]
    },
    {
      id: "3e-latin-legions",
      title: "Légions et romanisation",
      theme: "L'empire romain",
      emoji: "🛡️",
      art: "globe",
      sheet: {
        hook: "De l'Angleterre à l'Égypte, un seul maître : bienvenue dans l'Empire romain, construit à coups de légions et de routes.",
        blocks: [
          { h: "L'armée", t: "La **légion** compte environ **5 000 hommes**, encadrés par des **centurions**. Son emblème est l'aigle (**aquila**). Les soldats bâtissent aussi camps (**castra**) et routes (**viae**)." },
          { h: "Les frontières", t: "L'Empire atteint sa plus grande étendue sous **Trajan** (en 117). Son successeur **Hadrien** fait bâtir un grand mur dans le nord de l'île de Bretagne." },
          { h: "La romanisation", t: "Les peuples conquis adoptent peu à peu le latin et le mode de vie romain : **forum**, **thermes**, **aqueducs**, amphithéâtres. En Gaule, on parle de culture **gallo-romaine**." }
        ],
        example: "Le pont du Gard portait un aqueduc qui alimentait Nemausus, l'actuelle Nîmes, célèbre aussi pour ses arènes.",
        keys: ["Légion : environ 5 000 hommes", "Trajan : extension maximale (117)", "476 : chute de l'Empire d'Occident"],
        trap: "La Bretagne des Romains, c'est la Grande-Bretagne, pas la région française.",
        tip: "Trajan agrandit, Hadrien protège."
      },
      videos: [{ label: "L'Empire romain", q: "Lumni Empire romain romanisation légions Pax Romana" }],
      quiz: [
        { type: "qcm", q: "Balle de set : sous quel empereur l'Empire romain est-il le plus étendu ?", a: ["Trajan", "Auguste", "Néron", "Constantin"], why: "En 117.", emoji: "🗺️" },
        { type: "input", q: "Des randonneurs longent aujourd'hui un célèbre mur romain, dans le nord de l'Angleterre. Quel empereur l'a fait bâtir ?", ok: ["Hadrien"], why: "Le mur d'Hadrien, commencé en 122.", emoji: "🥾" },
        { type: "match", q: "Camp d'entraînement romain : associe le mot latin à son sens.", pairs: [["castra", "camp militaire"], ["via", "route"], ["aquila", "aigle"], ["miles", "soldat"]], why: "Le paquetage du légionnaire.", emoji: "🎒" },
        { type: "vf", q: "La romanisation (thermes et palestres compris) est l'adoption du mode de vie romain par les peuples conquis.", ok: true, why: "Langue, villes, coutumes.", emoji: "🏛️" },
        { type: "vf", q: "Des canoës passent aujourd'hui sous le pont du Gard, qui faisait partie d'un aqueduc.", ok: true, why: "Il conduisait l'eau vers Nîmes.", emoji: "🛶" },
        { type: "qcm", q: "Bien avant l'Olympique lyonnais : dans l'Antiquité, comment s'appelle Lyon ?", a: ["Lugdunum", "Lutetia", "Massilia", "Burdigala"], why: "La capitale des Gaules.", emoji: "⚽" },
        { type: "qcm", q: "Chargé d'entraîner ses hommes, un centurion commande…", a: ["une centurie (environ 80 hommes)", "une légion entière", "toute la flotte", "le Sénat"], why: "La centurie ne compte pas exactement 100 hommes.", emoji: "🪖" },
        { type: "order", q: "Ordre chronologique.", items: ["Auguste, premier empereur", "extension maximale sous Trajan", "partage entre Orient et Occident", "chute de l'Empire d'Occident"], why: "27 av. J.-C., puis 117, 395 et 476.", emoji: "📅" }
      ]
    },
    {
      id: "3e-latin-expressions",
      title: "Expressions latines et racines",
      theme: "Lexique",
      emoji: "🗝️",
      art: "book",
      sheet: {
        hook: "« In extremis », « bis », « et cetera » : même au bord du court, tu parles latin sans le savoir.",
        blocks: [
          { h: "Devises et proverbes", t: "- **Carpe diem** : profite du jour (Horace)\n- **Errare humanum est** : l'erreur est humaine\n- **Mens sana in corpore sano** : un esprit sain dans un corps sain (Juvénal)" },
          { h: "Au quotidien", t: "**et cetera** (et le reste), **a priori** (au premier abord), **vice versa** (inversement), **in extremis** (au dernier moment)." },
          { h: "Racines savantes", t: "- **-cide** : qui tue (insecticide)\n- **-vore** : qui mange (herbivore)\n- **-fère** : qui porte (mammifère)\n- **omni-** : tout (omnivore)" }
        ],
        example: "Un sportif omnivore ? Omnis (tout) + vorare (dévorer) : il mange de tout.",
        keys: ["Carpe diem = profite du jour", "-vore : mange ; -cide : tue", "omni- = tout"],
        trap: "« A priori » ne veut pas dire « à la priorité » mais « avant examen ».",
        tip: "Carpe diem : cueille le jour, pas le poisson !"
      },
      videos: [{ label: "Locutions latines", q: "expressions latines utilisées en français expliquées" }],
      quiz: [
        { type: "qcm", q: "Avant ton match de tennis, le coach Pio hulule « Carpe diem ! ». Cela signifie…", a: ["profite du jour présent", "la carpe du jour", "bonne nuit", "le temps est fini"], why: "Carpere = cueillir.", emoji: "🦉" },
        { type: "qcm", q: "La mascotte du club de tennis est « herbivore ». Cela veut dire qu'elle…", a: ["mange de l'herbe", "porte de l'herbe", "tue l'herbe", "craint l'herbe"], why: "-vore = qui mange.", emoji: "🐄" },
        { type: "match", q: "Comme en double au tennis, chaque élément du mot a son rôle : associe.", pairs: [["-cide", "qui tue"], ["-vore", "qui mange"], ["-fère", "qui porte"], ["omni-", "tout"]], why: "Des briques de vocabulaire.", emoji: "🧱" },
        { type: "vf", q: "Double faute au service ? « Errare humanum est » veut dire que l'erreur est humaine.", ok: true, why: "Même les champions se trompent.", emoji: "😅" },
        { type: "input", q: "Raquette, balles, gourde, « et cetera » : quelle est son abréviation ?", ok: ["etc.", "etc"], why: "etc.", emoji: "🎒", art: "tennis" },
        { type: "qcm", q: "Tom gagne son match de tennis « in extremis ». Cela signifie…", a: ["au dernier moment", "à l'extérieur", "en entier", "très loin dans le passé"], why: "Littéralement à l'extrémité.", emoji: "⏱️" },
        { type: "vf", q: "Un « mammifère » (comme le chien qui ramasse tes balles) est un animal qui porte des mamelles.", ok: true, why: "mamma + -fère.", emoji: "🐕" },
        { type: "qcm", q: "Devise parfaite pour un vestiaire : « Carpe diem ». Qui en est l'auteur ?", a: ["Horace", "César", "Ovide", "Romulus"], why: "Dans ses Odes.", emoji: "🎼" }
      ]
    }
  ]
});

REV.add({
  level: "2de",
  subject: "latin",
  chapters: [
    {
      id: "2de-latin-declinaisons45",
      title: "4e et 5e déclinaisons",
      theme: "Étude de la langue",
      emoji: "🖐️",
      art: "quill",
      sheet: {
        hook: "Dernière manche des déclinaisons : après manus (la main qui tient la raquette) et res, tu remportes le match !",
        blocks: [
          { h: "4e : manus, manus (la main)", t: "Sg : manus, manus, manum, manus, manui, manu\nPl : manus, manus, manus, manuum, manibus, manibus\nNeutre : cornu, cornus (pl. cornua)." },
          { h: "5e : res, rei (la chose)", t: "Sg : res, res, rem, rei, rei, re\nPl : res, res, res, rerum, rebus, rebus" },
          { h: "Reconnaître", t: "Au génitif singulier : **-ae** (1re), **-i** (2e), **-is** (3e), **-us** (4e), **-ei** (5e)." }
        ],
        example: "« res publica » : la chose publique, d'où « république ».",
        keys: ["4e : génitif en -us", "5e : génitif en -ei", "manus est féminin"],
        trap: "manus (4e) n'a rien d'un nom en -us de la 2e : son génitif est manus, pas mani.",
        tip: "Cinq génitifs : ae, i, is, us, ei. À chanter en boucle."
      },
      videos: [{ label: "4e et 5e déclinaisons", q: "latin 4ème et 5ème déclinaison manus res" }],
      quiz: [
        { type: "qcm", q: "À toi de servir : génitif singulier d'un nom de la 5e déclinaison ?", a: ["-ei", "-us", "-is", "-ae"], why: "res, rei.", emoji: "5️⃣" },
        { type: "input", q: "Dans ton sac de tennis, chaque chose (res) a sa place. Accusatif singulier de res ?", ok: ["rem"], why: "res, rem.", emoji: "🎒", art: "tennis" },
        { type: "input", q: "Génitif pluriel de cursus, cursus (la course) :", ok: ["cursuum"], why: "cursuum : des courses.", emoji: "🏃" },
        { type: "qcm", q: "Balle de set grammaticale : « rebus » est…", a: ["un datif ou ablatif pluriel", "un nominatif singulier", "un génitif pluriel", "un accusatif singulier"], why: "-ebus.", emoji: "🧩" },
        { type: "match", q: "Balle en main : associe chaque mot à son génitif singulier.", pairs: [["pila (1re)", "pilae"], ["ludus (2e)", "ludi"], ["certamen (3e)", "certaminis"], ["res (5e)", "rei"]], why: "Le génitif est la carte d'identité.", emoji: "🪪" },
        { type: "vf", q: "Tour de piste étymologique : « république » vient de « res publica ».", ok: true, why: "La chose publique.", emoji: "🏛️" },
        { type: "vf", q: "La main qui tient la raquette se dit « manus », un nom neutre.", ok: false, why: "manus est féminin ; cornu, lui, est neutre.", emoji: "✋" },
        { type: "qcm", q: "Le « cornu » est aussi un cor qu'on sonnait aux jeux. Son nominatif pluriel ?", a: ["cornua", "cornus", "corni", "cornuae"], why: "Neutre : -a.", emoji: "📯" }
      ]
    },
    {
      id: "2de-latin-infinitive",
      title: "Infinitive et ablatif absolu",
      theme: "Étude de la langue",
      emoji: "🧩",
      art: "network",
      sheet: {
        hook: "Deux tournures qui font peur, comme un gros service. Une fois le truc compris, tu les renvoies à tous les coups !",
        blocks: [
          { h: "La proposition infinitive", t: "Après dire, savoir, penser… : **sujet à l'accusatif + verbe à l'infinitif**.\nScio Marcum venire : je sais que Marcus vient." },
          { h: "Les infinitifs de amare", t: "- présent : **amare** (simultanéité)\n- parfait : **amavisse** (antériorité)\n- futur : **amaturum esse** (postériorité)" },
          { h: "L'ablatif absolu", t: "Un nom + un participe (ou un nom/adjectif) à l'**ablatif**, détachés de la phrase : **Urbe capta**, la ville ayant été prise. Cicerone consule : sous le consulat de Cicéron." }
        ],
        example: "« Dico puellam celerem esse » : je dis que la jeune fille est rapide (puellam et celerem à l'accusatif).",
        keys: ["Infinitive : sujet à l'accusatif", "Ablatif absolu : détaché du reste", "Cicerone consule = quand Cicéron était consul"],
        trap: "Traduire une infinitive mot à mot : il faut ajouter « que » en français.",
        tip: "Accusatif + infinitif après un verbe de parole ? Pense « que » !"
      },
      videos: [{ label: "Infinitive et ablatif absolu", q: "latin proposition infinitive ablatif absolu explication" }],
      quiz: [
        { type: "qcm", q: "« Je sais que Tom joue au tennis » : dans l'infinitive latine, « Tom » se met à…", a: ["l'accusatif", "le nominatif", "l'ablatif", "le datif"], why: "C'est la marque de la tournure.", emoji: "🎯" },
        { type: "qcm", q: "« Scio Marcum currere » signifie…", a: ["je sais que Marcus court", "Marcus sait courir", "je veux voir Marcus courir", "Marcus sait que je cours"], why: "Marcum est sujet de currere.", emoji: "🏃" },
        { type: "qcm", q: "« Certamine finito » se traduit par…", a: ["le match ayant été terminé", "il termine le match", "le match terminera", "pour terminer le match"], why: "Ablatif absolu avec participe parfait passif.", emoji: "🎾" },
        { type: "input", q: "Infinitif parfait de certare (concourir) :", ok: ["certavisse", "certasse"], why: "Radical certav- + -isse.", emoji: "⌛" },
        { type: "vf", q: "Au changement de côté : « Cicerone consule » signifie « sous le consulat de Cicéron ».", ok: true, why: "Ablatif absolu sans participe.", emoji: "🏛️" },
        { type: "match", q: "Les trois infinitifs actifs de natare (nager) : associe.", pairs: [["natare", "infinitif présent"], ["natavisse", "infinitif parfait"], ["nataturum esse", "infinitif futur"]], why: "Les trois infinitifs actifs.", emoji: "🏊" },
        { type: "vf", q: "Dans « Scio Marcum vicisse », l'infinitif parfait exprime une action postérieure à « scio ».", ok: false, why: "Antérieure : je sais que Marcus a gagné.", emoji: "⏮️" },
        { type: "order", q: "Tactique de champion de tennis pour une infinitive : remets les étapes dans l'ordre.", items: ["repérer le verbe de parole ou de pensée", "chercher l'infinitif qui en dépend", "trouver le sujet de cet infinitif, à l'accusatif", "traduire le tout avec « que »"], why: "Une enquête en quatre étapes.", emoji: "🕵️" }
      ]
    },
    {
      id: "2de-latin-subjonctif",
      title: "Le subjonctif",
      theme: "Étude de la langue",
      emoji: "🌀",
      art: "gears",
      sheet: {
        hook: "« Pourvu que la balle passe ! » Bienvenue au subjonctif, le mode des souhaits et des buts.",
        blocks: [
          { h: "Présent", t: "- amem, ames, amet (amare : la voyelle devient e)\n- moneam, legam, audiam (les autres : a)\n- être : sim, sis, sit, simus, sitis, sint" },
          { h: "Imparfait", t: "**Infinitif présent + désinences** : amarem, legerem, essem." },
          { h: "Emplois fréquents", t: "- **ut** + subj : but (pour que) ; **ne** : pour que… ne pas\n- **cum** + subj (imparfait / plus-que-parfait) : alors que, comme\n- ordre ou souhait : Vivat ! (qu'il vive !)" }
        ],
        example: "« Edo ut vivam, non vivo ut edam » : je mange pour vivre, je ne vis pas pour manger. Sur la piste : « curro ut vincam », je cours pour gagner.",
        keys: ["amem mais moneam, legam, audiam", "Imparfait = infinitif + désinences", "ut = pour que ; ne = pour que ne pas"],
        trap: "« amet » est un subjonctif présent ; « leget » est un futur indicatif.",
        tip: "« Vivat ! » : le subjonctif qu'on crie aux fêtes."
      },
      videos: [{ label: "Le subjonctif latin", q: "latin subjonctif présent imparfait emplois ut cum" }],
      quiz: [
        { type: "input", q: "« Victor ___ ! » (Que je sois vainqueur !) Subjonctif présent de sum, 1re pers. du singulier ?", ok: ["sim"], why: "sim, sis, sit.", emoji: "🏆" },
        { type: "qcm", q: "Cri d'équipe avec certare (concourir) : quelle forme est un subjonctif présent ?", a: ["certemus", "certamus", "certabamus", "certabimus"], why: "La voyelle e, comme pour amare.", emoji: "🤜" },
        { type: "qcm", q: "Balle de match : subjonctif imparfait de sum, 1re personne du singulier ?", a: ["essem", "eram", "fueram", "sim"], why: "esse + m.", emoji: "🕰️" },
        { type: "match", q: "Tactique de match de tennis : associe.", pairs: [["ut vincat", "pour qu'il gagne"], ["ne vincat", "pour qu'il ne gagne pas"], ["cum vinceret", "alors qu'il gagnait"]], why: "ut, ne et cum + subjonctif.", emoji: "🧩" },
        { type: "vf", q: "« Vivat victor ! » signifie « vive le vainqueur ! ».", ok: true, why: "Subjonctif de souhait : qu'il vive !", emoji: "🎉" },
        { type: "vf", q: "« Curret » est un subjonctif présent de currere (courir).", ok: false, why: "C'est un futur ; le subjonctif est currat.", emoji: "🏃" },
        { type: "qcm", q: "Le coach de tennis veut que Marcus écoute : subjonctif présent de audio, 3e pers. du singulier ?", a: ["audiat", "audiet", "audit", "audiebat"], why: "Voyelle a.", emoji: "👂" },
        { type: "order", q: "Avant le service : subjonctif présent de sum, les 4 premières personnes.", items: ["sim", "sis", "sit", "simus"], why: "Je, tu, il, nous.", emoji: "🔢" }
      ]
    },
    {
      id: "2de-latin-citoyen",
      title: "Citoyenneté et éloquence",
      theme: "Soi-même et l'autre",
      emoji: "🎤",
      art: "ballot",
      sheet: {
        hook: "À Rome, savoir parler au forum valait une médaille d'or. Cicéron était le champion du micro… sans micro.",
        blocks: [
          { h: "Être citoyen", t: "Le citoyen romain peut **voter**, être élu, sert dans l'armée et a des protections juridiques. Femmes et esclaves n'ont pas de droits politiques." },
          { h: "Cicéron (106-43 av. J.-C.)", t: "Orateur, avocat, **consul en 63**, il déjoue la conjuration de **Catilina** : « Quo usque tandem abutere, Catilina, patientia nostra ? »" },
          { h: "L'art oratoire", t: "Les trois buts : **docere** (instruire), **placere** (plaire), **movere** (émouvoir). Les **rostres** sont la tribune du forum." }
        ],
        example: "La première phrase des Catilinaires demande : jusqu'à quand, Catilina, abuseras-tu de notre patience ?",
        keys: ["Cicéron consul en 63 av. J.-C.", "Docere, placere, movere", "Droits politiques réservés aux hommes citoyens"],
        trap: "La citoyenneté romaine n'est pas donnée à tous les habitants avant 212.",
        tip: "DPM : Docere, Placere, Movere."
      },
      videos: [{ label: "Cicéron et l'éloquence", q: "Cicéron Catilinaires éloquence Rome explication" }],
      quiz: [
        { type: "qcm", q: "Tête de série de l'éloquence, Cicéron est consul en…", a: ["63 av. J.-C.", "44 av. J.-C.", "27 av. J.-C.", "509 av. J.-C."], why: "L'année de la conjuration de Catilina.", emoji: "🗣️" },
        { type: "qcm", q: "Contre qui Cicéron prononce-t-il ses célèbres discours de 63 ?", a: ["Catilina", "Auguste", "Spartacus", "Tarquin"], why: "Les Catilinaires.", emoji: "😤" },
        { type: "match", q: "Le triplé gagnant de l'orateur : associe le verbe à son sens.", pairs: [["docere", "instruire"], ["placere", "plaire"], ["movere", "émouvoir"]], why: "Les trois buts de l'orateur.", emoji: "🧩" },
        { type: "vf", q: "Les Romaines votaient au Champ de Mars, terrain où l'on s'exerçait aussi au sport.", ok: false, why: "Elles n'avaient pas de droits politiques.", emoji: "🗳️" },
        { type: "input", q: "Ni stade ni cirque : comment s'appelle la place publique centrale de Rome ?", ok: ["forum", "le forum", "forum romain", "le forum romain", "forum romanum"], why: "Le forum romain.", emoji: "🏟️" },
        { type: "vf", q: "En 212, Caracalla (ses thermes avaient des palestres) étend la citoyenneté aux hommes libres de l'Empire.", ok: true, why: "Une étape majeure.", emoji: "📜" },
        { type: "qcm", q: "Pas de chaise d'arbitre au forum : la tribune aux harangues s'appelle…", a: ["les rostres", "l'atrium", "la palestre", "l'arène"], why: "Ornée d'éperons de navires.", emoji: "📢" },
        { type: "order", q: "Ordre chronologique.", items: ["début de la République", "consulat de Cicéron", "mort de César", "édit de Caracalla"], why: "509, 63, 44 av. J.-C. puis 212.", emoji: "📅" }
      ]
    },
    {
      id: "2de-latin-heros",
      title: "Héros et grands mythes",
      theme: "L'Homme et le divin",
      emoji: "🦁",
      art: "amphora",
      sheet: {
        hook: "Selon une légende, Hercule aurait même fondé les Jeux d'Olympie ! Super-force, monstres à battre : voici les premiers super-héros.",
        blocks: [
          { h: "Hercule", t: "Fils de Jupiter et d'Alcmène, il accomplit les **douze travaux** : lion de Némée, hydre de Lerne, écuries d'Augias…" },
          { h: "Orphée", t: "Poète musicien, il descend aux **Enfers** chercher **Eurydice**. Il ne doit pas se retourner… et se retourne." },
          { h: "Thésée", t: "Il tue le **Minotaure** dans le labyrinthe et en ressort grâce au fil d'**Ariane**." }
        ],
        example: "« Nettoyer les écuries d'Augias » : une tâche immense, comme ranger tout le matériel du gymnase.",
        keys: ["Hercule : 12 travaux", "Orphée perd Eurydice en se retournant", "Thésée : Minotaure et fil d'Ariane"],
        trap: "Hercule est le nom romain ; les Grecs disent Héraclès.",
        tip: "Ariane = le GPS en fil de l'Antiquité."
      },
      videos: [{ label: "Les héros antiques", q: "Lumni mythologie Hercule Orphée Thésée" }],
      quiz: [
        { type: "qcm", q: "Selon une tradition, Hercule fonda les Jeux d'Olympie. Combien de travaux doit-il accomplir ?", a: ["12", "7", "10", "3"], why: "Les douze travaux.", emoji: "💪" },
        { type: "input", q: "En double avec Thésée : qui lui donne le fil pour sortir du labyrinthe ?", ok: ["Ariane"], why: "La fille du roi Minos.", emoji: "🧵" },
        { type: "qcm", q: "Qui Orphée veut-il ramener des Enfers ?", a: ["Eurydice", "Proserpine", "Ariane", "Hélène"], why: "Son épouse.", emoji: "🎵" },
        { type: "vf", q: "Orphée réussit à ramener Eurydice à la lumière.", ok: false, why: "Il se retourne et la perd.", emoji: "👀" },
        { type: "match", q: "Le palmarès des héros : associe chaque nom à son épreuve.", pairs: [["Némée", "le lion"], ["Lerne", "l'hydre"], ["Augias", "les écuries"], ["Crète", "le Minotaure"]], why: "La carte des exploits.", emoji: "🗺️" },
        { type: "vf", q: "Un vrai athlète : Héraclès est le nom grec d'Hercule.", ok: true, why: "Même héros.", emoji: "🏺" },
        { type: "qcm", q: "Selon Plutarque, Thésée fonda les Jeux isthmiques. Le Minotaure qu'il affronte a une tête de…", a: ["taureau", "lion", "cheval", "serpent"], why: "Corps d'homme, tête de taureau.", emoji: "🐂" },
        { type: "order", q: "Un parcours digne d'un cross : remets le mythe de Thésée dans l'ordre.", items: ["arrivée en Crète", "Ariane donne le fil", "combat contre le Minotaure", "sortie du labyrinthe"], why: "Le fil se prépare avant d'entrer.", emoji: "🌀" }
      ]
    },
    {
      id: "2de-latin-voyages",
      title: "Naviguer sur « mare nostrum »",
      theme: "Méditerranée : voyager, explorer, découvrir",
      emoji: "⛵",
      art: "ocean",
      sheet: {
        hook: "Rameurs à fond, pas de GPS, et peut-être une sirène au prochain cap : bonne course en Méditerranée antique !",
        blocks: [
          { h: "Notre mer", t: "Les Romains appellent la Méditerranée **mare nostrum**. **Ostie** est le port de Rome. Au bout du monde connu : les **colonnes d'Hercule** (détroit de **Gibraltar**)." },
          { h: "Voyageurs héroïques", t: "- **Ulysse** met dix ans à rentrer à Ithaque\n- **Jason** et les **Argonautes** vont chercher la **Toison d'or** à bord de l'**Argo**\n- **Énée** va de Troie jusqu'au Latium" },
          { h: "Accueillir l'étranger", t: "**hospes** désigne à la fois celui qui reçoit et celui qui est reçu. **Jupiter** protège les hôtes. L'exil est une peine redoutée : **Ovide** est relégué à **Tomes**, sur la mer Noire, en 8 ap. J.-C." }
        ],
        example: "Le français « hôte » garde le double sens de hospes : au tournoi, la famille qui t'héberge est ton hôte, et toi, tu es le sien !",
        keys: ["Mare nostrum = « notre mer »", "Colonnes d'Hercule = Gibraltar", "hospes : hôte qui reçoit ou qui est reçu"],
        trap: "Les « colonnes d'Hercule » ne sont pas un temple à visiter : c'est un détroit.",
        tip: "Jason a l'Argo, Ulysse rame vers Ithaque, Énée fonde l'avenir de Rome."
      },
      videos: [{ label: "Voyages dans l'Antiquité", q: "Ulysse Jason Énée voyages en Méditerranée antique expliqué" }],
      quiz: [
        { type: "qcm", q: "Aviron et voile sur « mare nostrum » : pour les Romains, ce nom désigne…", a: ["la Méditerranée", "la mer Noire", "l'océan Atlantique", "la mer Rouge"], why: "« Notre mer ».", emoji: "🌊" },
        { type: "input", q: "Capitaine d'une équipe de rameurs, il part conquérir la Toison d'or. Quel héros ?", ok: ["Jason"], why: "Avec les Argonautes.", emoji: "🚣" },
        { type: "match", q: "Nausicaa jouait à la balle quand Ulysse l'a rencontrée ! Associe chaque voyageur à son voyage.", pairs: [["Ulysse", "le retour à Ithaque"], ["Jason", "la route de la Colchide"], ["Énée", "de Troie au Latium"], ["Ovide", "l'exil à Tomes"]], why: "Quatre traversées célèbres.", emoji: "🧭" },
        { type: "vf", q: "Les « colonnes d'Hercule » désignent le détroit de Gibraltar, que des nageurs traversent aujourd'hui.", ok: true, why: "La limite du monde familier.", emoji: "🏊" },
        { type: "qcm", q: "Départ de régate au port de Rome, à l'embouchure du Tibre. Quel est ce port ?", a: ["Ostie", "Le Pirée", "Alexandrie", "Massilia"], why: "Ostia.", emoji: "⚓" },
        { type: "vf", q: "Match à domicile ou à l'extérieur : en latin, « hospes » désigne celui qui reçoit comme celui qui est reçu.", ok: true, why: "Une relation à double sens.", emoji: "🤝" },
        { type: "order", q: "Comme une course à étapes : remets le voyage d'Énée dans l'ordre.", items: ["départ de Troie", "escale à Carthage", "arrivée dans le Latium"], why: "C'est le fil de l'Énéide.", emoji: "📜" },
        { type: "qcm", q: "Les rameurs de Jason avaient un sacré bateau. Il s'appelle…", a: ["l'Argo", "la Pinta", "le Nautilus", "la Santa Maria"], why: "D'où les « Argonautes ».", emoji: "🚢" }
      ]
    },
    {
      id: "2de-latin-animal",
      title: "Bêtes, monstres et merveilles",
      theme: "L'homme et l'animal",
      emoji: "🐺",
      art: "amphora",
      sheet: {
        hook: "Des oies qui sauvent une ville, des chevaux de course acclamés au cirque : les Anciens avaient leurs stars animales.",
        blocks: [
          { h: "Amis ou ennemis ?", t: "Le chien **Argos** reconnaît Ulysse à son retour. Les **oies du Capitole** donnent l'alerte contre les Gaulois. Dans l'arène, on organise aussi des chasses aux bêtes sauvages." },
          { h: "Métamorphoses et hybrides", t: "Chez Ovide, **Actéon** devient cerf et **Lycaon** loup. Parmi les hybrides : le **centaure** (homme-cheval), le **Minotaure** (homme-taureau), la **sirène** (femme-oiseau)." },
          { h: "Observer et raconter", t: "**Pline l'Ancien** décrit les animaux dans son **Histoire naturelle**, entre observations et merveilles. Dans les fables de **Phèdre**, ce sont les bêtes qui parlent." }
        ],
        example: "Tu parles de ton rival et le voilà ? « Lupus in fabula » (le loup dans l'histoire) : quand on parle du loup, on en voit la queue.",
        keys: ["Pline l'Ancien : Histoire naturelle", "Sirène antique = femme-oiseau", "canis, equus, lupus, avis"],
        trap: "La sirène à queue de poisson vient plus tard : chez les Grecs et les Romains, elle a un corps d'oiseau.",
        tip: "canis → canin, equus → équestre, avis → aviation."
      },
      videos: [{ label: "Animaux et monstres antiques", q: "animaux fantastiques mythologie antique monstres hybrides expliqués" }],
      quiz: [
        { type: "qcm", q: "Grand Chelem de la curiosité : quel auteur latin a écrit une grande « Histoire naturelle » ?", a: ["Pline l'Ancien", "Virgile", "César", "Horace"], why: "37 livres ; il meurt lors de l'éruption de 79.", emoji: "📚" },
        { type: "input", q: "La louve figure sur le blason de l'AS Roma. Comment dit-on « loup » en latin ?", ok: ["lupus"], why: "lupus ; la louve : lupa.", emoji: "🐺" },
        { type: "match", q: "Mascottes d'équipe : associe le mot latin à l'animal.", pairs: [["canis", "chien"], ["equus", "cheval"], ["leo", "lion"], ["avis", "oiseau"]], why: "La ménagerie en latin.", emoji: "🐾" },
        { type: "vf", q: "Oublie la natation artistique : chez les Anciens, les Sirènes sont des femmes-oiseaux.", ok: true, why: "La queue de poisson est plus tardive.", emoji: "🎶" },
        { type: "qcm", q: "Selon la légende, quels animaux ont sauvé le Capitole des Gaulois ?", a: ["des oies", "des chiens", "des louves", "des éléphants"], why: "Leurs cris donnent l'alerte.", emoji: "🪿" },
        { type: "qcm", q: "Dans les Métamorphoses, Actéon est changé en…", a: ["cerf", "loup", "ours", "taureau"], why: "Une punition de Diane.", emoji: "🦌" },
        { type: "vf", q: "Prêt pour l'hippodrome ? Le Minotaure est moitié homme, moitié cheval.", ok: false, why: "Moitié taureau ; l'homme-cheval est le centaure.", emoji: "🏇" },
        { type: "qcm", q: "Avant le concours de tir à l'arc, le vieux chien d'Ulysse le reconnaît. Il s'appelle…", a: ["Argos", "Cerbère", "Pégase", "Actéon"], why: "Dans l'Odyssée.", emoji: "🏹" }
      ]
    },
    {
      id: "2de-latin-lexique",
      title: "Vocabulaire du droit et de la politique",
      theme: "Lexique",
      emoji: "⚖️",
      art: "scales",
      sheet: {
        hook: "Candidat au brassard de capitaine, vote du club, règlement : même ton équipe de sport parle latin !",
        blocks: [
          { h: "La politique", t: "- **candidatus** : vêtu de blanc (toge blanche) → candidat\n- **senex** : vieillard → sénat\n- **suffragium** : vote → suffrage" },
          { h: "Le droit", t: "- **jus, juris** : le droit → juridique, juriste\n- **lex, legis** : la loi → légal\n- **testis** : témoin → attester, témoignage" },
          { h: "La cité", t: "- **civis** : citoyen → civique, civil\n- **populus** : peuple → populaire\n- **urbs** : ville → urbain" }
        ],
        example: "Les candidats romains portaient une toge blanchie, leur maillot pour se faire remarquer : d'où « candidat ».",
        keys: ["jus = droit, lex = loi", "senex → sénat", "civis → civique"],
        trap: "« Urbain » vient de urbs (la ville), pas d'un prénom ou de « turbin ».",
        tip: "Lex → légal, jus → juste : les deux piliers."
      },
      videos: [{ label: "Latin et vocabulaire politique", q: "étymologie vocabulaire politique origine latine" }],
      quiz: [
        { type: "qcm", q: "Candidat au capitanat de l'équipe de tennis ! À l'origine, « candidat » évoque…", a: ["une toge blanche", "un bonbon", "une couronne", "un bouclier"], why: "candidus = blanc éclatant.", emoji: "🤍" },
        { type: "match", q: "Le règlement du club, version romaine : associe le mot latin à son sens.", pairs: [["lex", "loi"], ["civis", "citoyen"], ["urbs", "ville"], ["senex", "vieillard"]], why: "La boîte à outils civique.", emoji: "🧰" },
        { type: "input", q: "Tout le stade se lève comme un seul peuple. Quel mot latin signifie « peuple » ?", ok: ["populus"], why: "populus → populaire.", emoji: "👥" },
        { type: "vf", q: "Comme la catégorie « seniors » en sport, « sénat » vient du latin senex, le vieillard.", ok: true, why: "Le conseil des anciens.", emoji: "👴" },
        { type: "qcm", q: "Après un trail, un peu d'étymologie : quel adjectif vient de « urbs » ?", a: ["urbain", "rural", "civil", "marin"], why: "urbs = ville.", emoji: "🌆" },
        { type: "vf", q: "Arbitre, à toi de trancher : « jus, juris » désigne seulement la loi écrite et donne « légal ».", ok: false, why: "jus = le droit (juridique) ; lex donne légal.", emoji: "🧑‍⚖️" },
        { type: "qcm", q: "Au changement de côté, un mot savant : le « suffrage » désigne…", a: ["le vote", "la souffrance", "le tribunal", "le soldat"], why: "suffragium.", emoji: "🗳️" },
        { type: "qcm", q: "Le « civisme » compte aussi dans les tribunes d'un court ! Il est de la même famille que…", a: ["civis", "cibus (nourriture)", "cinis (cendre)", "cithara (cithare)"], why: "civis = citoyen.", emoji: "🤝" }
      ]
    }
  ]
});
