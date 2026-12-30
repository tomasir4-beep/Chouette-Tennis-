REV.add({
level: "4e", subject: "physique", chapters: [
{ id: "4e-physique-matiere", theme: "Organisation et transformations de la matière", title: "La matière : états et masse volumique", emoji: "🧊", art: "flask",
  sheet: {
    hook: "À la piscine, ta planche flotte mais ta médaille coule. Ce n'est pas de la magie : c'est la masse volumique !",
    blocks: [
      { h: "Les trois états", t: "La matière peut être **solide**, **liquide** ou **gazeuse**.\n- fusion : solide → liquide\n- vaporisation : liquide → gaz\n- solidification : liquide → solide\n- liquéfaction : gaz → liquide" },
      { h: "Masse et volume", t: "Lors d'un changement d'état, la **masse se conserve** mais le **volume change**. 1 L = 1 dm³ et 1 mL = 1 cm³." },
      { h: "La masse volumique", t: "**ρ = m / V** (en g/cm³ ou kg/m³). L'eau liquide : environ 1 g/cm³. Un solide moins dense que l'eau **flotte**, un solide plus dense **coule**." }
    ],
    example: "Une pièce de vélo de 54 g occupe 20 cm³. ρ = 54 / 20 = 2,7 g/cm³ : c'est la valeur de l'aluminium !",
    keys: ["ρ = m / V", "Changement d'état : masse conservée, volume modifié", "Eau : 1 g/cm³ = 1000 kg/m³"],
    trap: "Confondre masse (en kg) et volume (en L). 1 L ne pèse 1 kg que pour l'eau (ou presque).",
    tip: "Dans ρ = m / V, la masse est au-dessus et le volume en dessous : « Ma Voisine », m sur V."
  },
  videos: [ { label: "Masse volumique", q: "masse volumique collège physique chimie 4ème" }, { label: "Changements d'état", q: "Lumni changements d'état de l'eau collège" } ],
  quiz: [
        { type: "qcm", q: "Après le match, la poche de glace fond. Comment s'appelle ce passage de solide à liquide ?", a: ["La fusion", "La solidification", "La vaporisation", "La liquéfaction"], why: "La glace qui fond : c'est la fusion.", emoji: "🧊" },
        { type: "vf", q: "La gourde de Lina gèle sur les pistes : la masse d'eau qu'elle contient augmente.", ok: false, why: "La masse se conserve ; c'est le volume qui augmente.", emoji: "🎿" },
        { type: "input", q: "Une boule de pétanque de 660 g occupe 220 cm³. Sa masse volumique moyenne en g/cm³ ?", ok: ["3", "3 g/cm³", "3 g/cm3"], why: "ρ = 660 / 220 = 3 g/cm³.", emoji: "⚖️" },
        { type: "qcm", q: "Une raquette de plage en bois de 0,6 g/cm³ tombe à la mer. Que fait-elle ?", a: ["Elle flotte", "Elle coule", "Elle disparaît", "Elle s'évapore"], why: "Elle est moins dense que l'eau (1 g/cm³).", emoji: "🏖️" },
        { type: "match", q: "Sur le court : glaçons, sueur, buée… Associe chaque changement d'état.", pairs: [["Solide → liquide", "Fusion"], ["Liquide → gaz", "Vaporisation"], ["Gaz → liquide", "Liquéfaction"], ["Liquide → solide", "Solidification"]], why: "Quatre mots à connaître par cœur.", emoji: "💦" },
        { type: "input", q: "La gourde de tennis de Tom contient 1 L. Combien de mL cela fait-il ?", ok: ["1000", "1 000", "1000 mL", "1 000 mL"], why: "1 L = 1000 mL = 1000 cm³.", emoji: "🥤" },
        { type: "qcm", q: "Pour calculer la masse volumique d'une balle, quelle formule est correcte ?", a: ["ρ = m / V", "ρ = V / m", "ρ = m × V", "ρ = m + V"], why: "Masse divisée par volume.", emoji: "🎾" },
        { type: "vf", q: "Le gaz enfermé dans un ballon de basket occupe tout le volume disponible.", ok: true, why: "Un gaz n'a ni forme ni volume propres.", emoji: "🏀" }
      ]
},
{ id: "4e-physique-chimie", theme: "Organisation et transformations de la matière", title: "Atomes, molécules et réactions chimiques", emoji: "⚗️", art: "molecule",
  sheet: {
    hook: "La flamme olympique, ce sont des molécules qui se démontent : leurs atomes se réassemblent en nouvelles molécules, comme des briques de LEGO.",
    blocks: [
      { h: "Atomes et molécules", t: "Une **molécule** est un assemblage d'**atomes**. Symboles : **H** hydrogène, **O** oxygène, **C** carbone, **N** azote.\n- dioxygène O₂\n- eau H₂O\n- dioxyde de carbone CO₂\n- méthane CH₄" },
      { h: "Transformation chimique", t: "Des **réactifs** disparaissent, des **produits** apparaissent. Les atomes se **réarrangent** : ni créés, ni détruits. La **masse totale est conservée**." },
      { h: "Équation et combustion", t: "Exemple : **CH₄ + 2 O₂ → CO₂ + 2 H₂O**. La combustion complète du méthane donne du CO₂ et de l'eau. Une combustion incomplète peut donner du **monoxyde de carbone CO**, gaz mortel et inodore." },
      { h: "L'air", t: "Environ **78 % de diazote N₂** et **21 % de dioxygène O₂**." }
    ],
    example: "Charbon de bois du barbecue d'après-match : C + O₂ → CO₂. À gauche 1 C et 2 O, à droite 1 C et 2 O : l'équation est équilibrée.",
    keys: ["Les atomes se conservent", "La masse se conserve", "Air : ≈ 78 % N₂ et 21 % O₂"],
    trap: "Changer les petits chiffres d'une formule pour équilibrer : on ajuste seulement les nombres devant.",
    tip: "Une équation, c'est une balance : autant d'atomes de chaque côté."
  },
  videos: [ { label: "Équilibrer une équation", q: "équilibrer une équation chimique 4ème" } ],
  quiz: [
        { type: "qcm", q: "Dans la gourde d'un joueur de tennis, il y a surtout de l'eau. Quelle est sa formule ?", a: ["H₂O", "CO₂", "O₂", "CH₄"], why: "2 atomes d'hydrogène, 1 atome d'oxygène.", emoji: "💧" },
        { type: "match", q: "Jeu, set et chimie : associe chaque nom à sa formule.", pairs: [["Dioxygène", "O₂"], ["Dioxyde de carbone", "CO₂"], ["Méthane", "CH₄"], ["Diazote", "N₂"]], why: "Des formules à connaître.", emoji: "🔬", art: "molecule" },
        { type: "vf", q: "Dans les muscles d'un joueur, lors d'une réaction chimique, des atomes peuvent disparaître.", ok: false, why: "Ils se réarrangent mais se conservent.", emoji: "⚗️" },
        { type: "input", q: "Arbitre de chaise, à toi : combien d'atomes au total dans une molécule CH₄ ?", ok: ["5", "cinq"], why: "1 C + 4 H = 5.", emoji: "🎾" },
        { type: "qcm", q: "Réchaud de randonneur dans une tente fermée : quel gaz toxique peut produire une combustion incomplète ?", a: ["Le monoxyde de carbone CO", "Le dioxygène O₂", "Le diazote N₂", "Le dihydrogène H₂"], why: "Le CO est inodore et toxique : toujours aérer !", emoji: "⚠️" },
        { type: "input", q: "Le vélo à hydrogène de Yanis rejette de l'eau : 2 H₂ + O₂ → ? H₂O. Quel nombre manque ?", ok: ["2", "deux"], why: "4 H et 2 O à gauche → 2 H₂O.", emoji: "🚲" },
        { type: "vf", q: "Torche de course : si 10 g de réactifs réagissent entièrement, on obtient 10 g de produits.", ok: true, why: "La masse se conserve (gaz compris).", emoji: "🔥" },
        { type: "qcm", q: "Après un long échange, Jade inspire à fond. Quel est le gaz le plus abondant dans l'air ?", a: ["Le diazote", "Le dioxygène", "Le dioxyde de carbone", "L'hydrogène"], why: "Environ 78 %.", emoji: "🌬️" }
      ]
},
{ id: "4e-physique-mouvement", theme: "Mouvement et interactions", title: "Mouvement et vitesse", emoji: "🛹", art: "forces",
  sheet: {
    hook: "Assis dans le car de l'équipe, tu es immobile… et pourtant tu fonces à 90 km/h. Tout dépend de qui regarde !",
    blocks: [
      { h: "Le référentiel", t: "Un mouvement se décrit **par rapport à un objet de référence** : c'est le **référentiel**." },
      { h: "La trajectoire", t: "- **rectiligne** : une droite\n- **circulaire** : un cercle\n- **curviligne** : une courbe quelconque" },
      { h: "La vitesse", t: "**v = d / t**. En m/s ou km/h. Pour convertir : **m/s × 3,6 = km/h**.\nMouvement **uniforme** (vitesse constante), **accéléré** ou **ralenti**." }
    ],
    example: "Jade court 100 m en 20 s : v = 100 / 20 = 5 m/s, soit 5 × 3,6 = 18 km/h.",
    keys: ["v = d / t", "1 m/s = 3,6 km/h", "Le mouvement dépend du référentiel"],
    trap: "Mélanger les unités : des km avec des secondes. Convertis avant de calculer.",
    tip: "Pour passer de m/s à km/h, le nombre grimpe : on multiplie par 3,6."
  },
  videos: [ { label: "Vitesse et référentiel", q: "mouvement vitesse référentiel 4ème physique" } ],
  quiz: [
        { type: "input", q: "Lina pédale 30 km en 2 h jusqu'au club. Quelle vitesse moyenne en km/h ?", ok: ["15", "15 km/h"], why: "30 / 2 = 15 km/h.", emoji: "🚲" },
        { type: "qcm", q: "La balle de Noah file à 10 m/s. Cela correspond à :", a: ["36 km/h", "10 km/h", "3,6 km/h", "100 km/h"], why: "10 × 3,6 = 36.", emoji: "🎾" },
        { type: "vf", q: "Assise dans le car de l'équipe de tennis, Jade est immobile par rapport au car.", ok: true, why: "Sa position ne change pas par rapport au car.", emoji: "🚌" },
        { type: "qcm", q: "Vue par rapport au cadre du vélo, la trajectoire d'une pédale est :", a: ["Circulaire", "Rectiligne", "Un point", "En zigzag"], why: "Elle décrit un cercle autour du pédalier.", emoji: "🚴" },
        { type: "match", q: "Sprint vers la balle : associe.", pairs: [["Vitesse constante", "Uniforme"], ["Vitesse qui augmente", "Accéléré"], ["Vitesse qui diminue", "Ralenti"]], why: "Les trois types de mouvement.", emoji: "🏃" },
        { type: "input", q: "En descente, un cycliste roule à 20 m/s. Quelle distance en m parcourt-il en 5 s ?", ok: ["100", "100 m"], why: "d = v × t = 20 × 5 = 100 m.", emoji: "⛰️" },
        { type: "qcm", q: "Pour prévoir la durée de ton footing, quelle formule donne la durée ?", a: ["t = d / v", "t = v / d", "t = v × d", "t = d × d"], why: "Depuis v = d / t.", emoji: "⏱️" },
        { type: "order", q: "Allures à l'entraînement de tennis : classe de la plus petite à la plus grande vitesse.", items: ["5 km/h", "5 m/s", "30 km/h", "20 m/s"], why: "5 m/s = 18 km/h et 20 m/s = 72 km/h.", emoji: "🐢" }
      ]
},
{ id: "4e-physique-electricite", theme: "L'énergie, ses transferts et ses conversions", title: "Intensité, tension et lois des circuits", emoji: "💡", art: "circuit",
  sheet: {
    hook: "Une ampoule grille dans la vieille guirlande de la buvette et tout s'éteint ? Bienvenue dans le monde des circuits en série.",
    blocks: [
      { h: "Deux grandeurs", t: "**Intensité I** en **ampères (A)**, mesurée avec un **ampèremètre en série**.\n**Tension U** en **volts (V)**, mesurée avec un **voltmètre en dérivation**." },
      { h: "En série", t: "Une seule boucle. L'intensité est **la même partout**. La tension du générateur se **partage** : U = U₁ + U₂." },
      { h: "En dérivation", t: "Plusieurs branches. La tension est **la même** aux bornes de chaque branche. Les intensités **s'ajoutent** : I = I₁ + I₂." }
    ],
    example: "Guirlande à piles de la buvette : pile de 6 V et deux lampes en série. Si la première reçoit 2 V, la seconde reçoit 6 − 2 = 4 V.",
    keys: ["Série : même I, les U s'ajoutent", "Dérivation : même U, les I s'ajoutent", "Ampèremètre en série, voltmètre en dérivation"],
    trap: "Brancher un ampèremètre en dérivation : risque de court-circuit !",
    tip: "Ampèremètre « à la queue leu leu », voltmètre « sur le côté »."
  },
  videos: [ { label: "Lois des circuits", q: "lois des tensions et des intensités 4ème" } ],
  quiz: [
        { type: "qcm", q: "Pour l'éclairage d'un court, quelle est l'unité de l'intensité du courant ?", a: ["L'ampère", "Le volt", "Le watt", "L'ohm"], why: "Symbole A.", emoji: "🔌" },
        { type: "vf", q: "Pour vérifier le circuit du tableau de score, le voltmètre se branche en dérivation.", ok: true, why: "Aux bornes du dipôle étudié.", emoji: "📏", art: "circuit" },
        { type: "input", q: "Tableau de score : générateur 12 V, deux lampes en série. L'une reçoit 5 V. Tension de l'autre en V ?", ok: ["7", "7 V"], why: "12 − 5 = 7 V.", emoji: "🔋" },
        { type: "input", q: "Deux lampes du vestiaire en dérivation : I₁ = 0,2 A et I₂ = 0,3 A. Intensité totale en A ?", ok: ["0,5", "0.5", "0,5 A", "0.5 A"], why: "Les intensités s'ajoutent.", emoji: "⚡" },
        { type: "qcm", q: "Dans une guirlande en série au club-house, l'intensité est :", a: ["La même partout", "Plus forte avant la lampe", "Nulle après la lampe", "Différente dans chaque dipôle"], why: "Le courant ne s'use pas.", emoji: "🎄" },
        { type: "vf", q: "Projecteurs d'un stade en dérivation : si l'un grille, les autres peuvent rester allumés.", ok: true, why: "Chaque branche a sa propre boucle.", emoji: "🏟️" },
        { type: "match", q: "Matériel électrique du gymnase : associe.", pairs: [["Intensité", "Ampère"], ["Tension", "Volt"], ["Appareil pour I", "Ampèremètre"], ["Appareil pour U", "Voltmètre"]], why: "Le vocabulaire de base.", emoji: "🧰" },
        { type: "qcm", q: "Un fil relie les deux bornes de la pile du compteur de score. Que se passe-t-il ?", a: ["Un court-circuit", "La pile se recharge", "Rien du tout", "La tension double"], why: "Forte intensité, échauffement : danger.", emoji: "🔥" }
      ]
},
{ id: "4e-physique-lumiere", theme: "Des signaux pour observer et communiquer", title: "La lumière", emoji: "🔦", art: "solar",
  sheet: {
    hook: "La balle jaune qui file vers toi ne produit aucune lumière : elle renvoie celle du Soleil, partie de là-haut il y a environ 8 minutes !",
    blocks: [
      { h: "Sources et objets", t: "Une **source primaire** produit sa lumière (Soleil, lampe). Un objet **diffusant** renvoie la lumière reçue (Lune, cahier)." },
      { h: "Propagation", t: "Dans un milieu transparent et homogène, la lumière se propage **en ligne droite**. On la représente par un **rayon** avec une flèche." },
      { h: "Vitesse", t: "Dans le vide : environ **300 000 km/s** (3 × 10⁸ m/s). Une **année-lumière** est une **distance**." },
      { h: "Voir", t: "On voit un objet quand la lumière qui en vient **entre dans l'œil**. Ne jamais regarder un laser ou le Soleil." }
    ],
    example: "La lumière parcourt environ 300 000 km en 1 s ; pendant un échange de tennis de 3 s, elle fait 900 000 km.",
    keys: ["Propagation rectiligne", "c ≈ 300 000 km/s", "La Lune diffuse, elle ne produit pas de lumière"],
    trap: "Croire que l'année-lumière est une durée : c'est une distance.",
    tip: "La Lune est un miroir un peu paresseux : elle renvoie la lumière du Soleil."
  },
  videos: [ { label: "La lumière au collège", q: "Lumni propagation de la lumière collège" } ],
  quiz: [
        { type: "qcm", q: "Sur un court en plein jour, laquelle est une source primaire de lumière ?", a: ["Le Soleil", "La Lune", "La balle jaune", "Un mur blanc"], why: "Le Soleil produit sa propre lumière.", emoji: "☀️" },
        { type: "vf", q: "La lumière du Soleil qui éclaire le court peut se propager dans le vide.", ok: true, why: "Sinon elle ne nous arriverait pas.", emoji: "🚀" },
        { type: "input", q: "Bien plus rapide qu'un service ! Vitesse de la lumière dans le vide, en km/s (environ) ?", ok: ["300000", "300 000", "300 000 km/s", "300000 km/s"], why: "Environ 300 000 km/s.", emoji: "💨" },
        { type: "vf", q: "Pour chronométrer un match de tennis interminable : l'année-lumière est une unité de durée.", ok: false, why: "C'est la distance parcourue par la lumière en un an.", emoji: "🌌" },
        { type: "qcm", q: "La lumière d'un projecteur de stade, dans l'air homogène, se propage :", a: ["En ligne droite", "En cercle", "En zigzag", "Seulement vers le bas"], why: "Propagation rectiligne.", emoji: "📏" },
        { type: "match", q: "Match en nocturne : quel type d'objet ?", pairs: [["Étoile", "Source primaire naturelle"], ["Projecteur", "Source primaire artificielle"], ["Lune", "Objet diffusant"]], why: "Seuls l'étoile et le projecteur produisent de la lumière.", emoji: "🌙" },
        { type: "qcm", q: "Pourquoi voit-on la balle de tennis ?", a: ["Elle diffuse la lumière vers nos yeux", "Nos yeux envoient des rayons", "Elle produit de la lumière", "Elle est transparente"], why: "La lumière doit entrer dans l'œil.", emoji: "🎾", art: "tennis" },
        { type: "order", q: "Aucun lob n'y arrive ! Classe du plus proche au plus lointain de la Terre.", items: ["La Lune", "Le Soleil", "L'étoile Proxima du Centaure"], why: "La lumière met environ 1 s, 8 min et 4 ans.", emoji: "🔭" }
      ]
},
{ id: "4e-physique-son", theme: "Des signaux pour observer et communiquer", title: "Le son", emoji: "🎧", art: "wave",
  sheet: {
    hook: "Le « toc » de la balle sur la raquette, c'est de l'air qui vibre jusqu'à tes tympans. Dans un stade trop bruyant, ils disent stop !",
    blocks: [
      { h: "Naissance d'un son", t: "Un son est produit par un objet qui **vibre**. Il a besoin d'un **milieu matériel** (air, eau, solide). **Pas de son dans le vide**." },
      { h: "Vitesse", t: "Dans l'air : environ **340 m/s**. Dans l'eau : environ **1500 m/s**." },
      { h: "Grave, aigu, fort", t: "La **fréquence** (en hertz, Hz) donne la hauteur : élevée = aigu. Le niveau sonore se mesure en **décibels (dB)**. Danger à partir d'environ 80 dB en exposition longue." }
    ],
    example: "Sur le court, tu vois l'éclair puis entends le tonnerre 3 s après : distance ≈ 340 × 3 = 1020 m, environ 1 km. Match arrêté !",
    keys: ["Pas de son dans le vide", "v ≈ 340 m/s dans l'air", "Fréquence en Hz : grave ou aigu"],
    trap: "Confondre aigu et fort : un son aigu peut être très faible.",
    tip: "Orage : compte les secondes et divise par 3 pour avoir environ la distance en km."
  },
  videos: [ { label: "Le son et ses dangers", q: "le son vibration fréquence décibels collège" } ],
  quiz: [
        { type: "vf", q: "Dans le vide de l'espace, on entendrait le « ploc » d'une balle de tennis frappée au loin.", ok: false, why: "Sans matière, pas de propagation du son.", emoji: "💥" },
        { type: "qcm", q: "Le « ploc » d'une raquette voyage dans l'air à environ :", a: ["340 m/s", "34 m/s", "3 000 km/s", "300 000 km/s"], why: "Environ 340 m/s.", emoji: "🎾" },
        { type: "qcm", q: "Un coup de sifflet d'arbitre de foot à fréquence élevée produit un son :", a: ["Aigu", "Grave", "Forcément fort", "Toujours inaudible"], why: "La fréquence donne la hauteur.", emoji: "🎵" },
        { type: "match", q: "Tribunes en folie : associe chaque grandeur à son unité.", pairs: [["Fréquence", "hertz"], ["Niveau sonore", "décibel"], ["Vitesse", "m/s"]], why: "Hz, dB, m/s.", emoji: "📣", art: "wave" },
        { type: "input", q: "Le son d'un coup de sifflet parcourt 340 m chaque seconde. Distance en m parcourue en 2 s ?", ok: ["680", "680 m"], why: "340 × 2 = 680 m.", emoji: "🏟️" },
        { type: "vf", q: "Sous l'eau du bassin, le son va plus vite que dans l'air.", ok: true, why: "Environ 1500 m/s contre 340 m/s.", emoji: "🏊" },
        { type: "qcm", q: "Que faut-il pour que le cordage d'une raquette produise un son ?", a: ["Une vibration", "De la lumière", "Un aimant", "Le vide"], why: "Le cordage vibre.", emoji: "🏸" },
        { type: "order", q: "Du vestiaire à la sono du tournoi : classe du moins fort au plus fort.", items: ["Chuchotement", "Conversation", "Concert amplifié", "Décollage d'un avion proche"], why: "Environ 30 dB, 60 dB, 100 dB, 130 dB.", emoji: "🔊" }
      ]
}
]});

REV.add({
level: "3e", subject: "physique", chapters: [
{ id: "3e-physique-atomes", theme: "Organisation et transformations de la matière", title: "Atomes et ions", emoji: "⚛️", art: "atom",
  sheet: {
    hook: "La balle, la raquette et toi : des milliards de milliards d'atomes presque entièrement vides… et pourtant, ça renvoie !",
    blocks: [
      { h: "La structure de l'atome", t: "Un **noyau** (protons **+** et neutrons neutres) entouré d'**électrons (−)**. L'atome est **électriquement neutre** : autant de protons que d'électrons." },
      { h: "Le numéro atomique", t: "**Z** = nombre de protons. H : 1, C : 6, O : 8, Na : 11, Cl : 17. La masse est presque entièrement dans le noyau." },
      { h: "Les ions", t: "Un atome qui **perd** des électrons devient un **cation** (+). S'il en **gagne**, un **anion** (−). Exemples : Na⁺, Cl⁻, Cu²⁺, Fe²⁺, Fe³⁺." }
    ],
    example: "Dans ta sueur, il y a des ions sodium. Na a 11 protons et 11 électrons ; Na⁺ a perdu 1 électron : 11 protons et 10 électrons.",
    keys: ["Atome neutre : protons = électrons", "Perte d'électrons → ion positif", "Gain d'électrons → ion négatif"],
    trap: "Croire que Na⁺ a gagné un proton : seuls les électrons bougent !",
    tip: "Perdre un « moins », ça rend plus positif !"
  },
  videos: [ { label: "Atomes et ions", q: "Les Bons Profs atome et ions 3ème" } ],
  quiz: [
        { type: "qcm", q: "Au cœur de l'atome, comme au centre d'une cible : que contient le noyau ?", a: ["Des protons et des neutrons", "Des électrons seulement", "Des protons et des électrons", "Des molécules"], why: "Les électrons sont autour.", emoji: "🎯" },
        { type: "input", q: "Fibre de carbone de ta raquette : un atome de carbone a 6 protons. Combien d'électrons ?", ok: ["6", "six"], why: "Un atome est neutre.", emoji: "🎾" },
        { type: "vf", q: "Dans la boisson que tu bois au changement de côté, un anion est chargé positivement.", ok: false, why: "Il a gagné des électrons : il est négatif.", emoji: "🥤" },
        { type: "input", q: "Match de chimie : l'ion Cu²⁺ a perdu combien d'électrons ?", ok: ["2", "deux"], why: "La charge 2+ indique 2 électrons perdus.", emoji: "🏆" },
        { type: "match", q: "Trio sur le court : associe chaque particule à sa charge.", pairs: [["Proton", "Positive"], ["Électron", "Négative"], ["Neutron", "Nulle"]], why: "Neutron = neutre.", emoji: "🔬", art: "atom" },
        { type: "qcm", q: "L'eau de la piscine contient des ions chlorure Cl⁻ (Z = 17). Combien d'électrons pour un ion ?", a: ["18", "17", "16", "1"], why: "Un électron en plus : 17 + 1.", emoji: "🏊" },
        { type: "order", q: "Du noyau à la goutte de sueur sur le court : range du plus petit au plus grand.", items: ["Noyau", "Atome", "Molécule d'eau", "Goutte de sueur"], why: "Le noyau est environ 100 000 fois plus petit que l'atome.", emoji: "💦" },
        { type: "vf", q: "Quand tu pèses ta raquette : l'essentiel de la masse de ses atomes est dans leurs noyaux.", ok: true, why: "L'électron est environ 2000 fois plus léger qu'un proton.", emoji: "⚖️" }
      ]
},
{ id: "3e-physique-acides", theme: "Organisation et transformations de la matière", title: "pH, acides et métaux", emoji: "🍋", art: "flask",
  sheet: {
    hook: "La boisson au citron de la pause pique la langue, le savon de la douche glisse : bienvenue dans le monde du pH !",
    blocks: [
      { h: "Le pH", t: "De 0 à 14 environ.\n- **pH < 7** : acide\n- **pH = 7** : neutre\n- **pH > 7** : basique\nLes solutions acides contiennent plus d'ions **H⁺** que d'ions **HO⁻** ; les solutions basiques, l'inverse." },
      { h: "La dilution", t: "Diluer une solution acide fait **remonter** son pH vers 7. On verse **l'acide dans l'eau**, jamais l'inverse." },
      { h: "Acide + métal", t: "L'acide chlorhydrique attaque le fer : il se forme des ions **Fe²⁺** et du **dihydrogène H₂** (détonation à la flamme).\n**Fe + 2 H⁺ → Fe²⁺ + H₂**" },
      { h: "Tests", t: "Nitrate d'argent + ions chlorure : précipité blanc. Soude + ions cuivre(II) : précipité bleu ; fer(II) : vert ; fer(III) : rouille." }
    ],
    example: "Le cola bu après le match a un pH proche de 3 : il est acide. L'eau de Javel, pour nettoyer le vestiaire, a un pH d'environ 11 : elle est basique.",
    keys: ["pH < 7 acide, = 7 neutre, > 7 basique", "Fer + acide → Fe²⁺ + H₂", "Diluer rapproche le pH de 7"],
    trap: "Croire qu'en diluant un acide on peut le rendre basique : impossible.",
    tip: "Petit pH, ça pique !"
  },
  videos: [ { label: "pH et acides", q: "pH acide basique neutre 3ème physique chimie" } ],
  quiz: [
        { type: "qcm", q: "Après le match, un jus de citron de pH 2 est une solution :", a: ["Acide", "Neutre", "Basique", "Sans eau"], why: "pH < 7.", emoji: "🍋" },
        { type: "input", q: "Match nul entre ions H⁺ et HO⁻ : quel est le pH d'une solution neutre à 25 °C ?", ok: ["7", "sept"], why: "7 : ni acide ni basique.", emoji: "🎾" },
        { type: "qcm", q: "Le fer d'un vieux cadre de vélo réagit avec l'acide chlorhydrique. Quel gaz se forme ?", a: ["Le dihydrogène", "Le dioxygène", "Le dioxyde de carbone", "Le diazote"], why: "Test : petite détonation à la flamme.", emoji: "🚲" },
        { type: "vf", q: "Tom allonge d'eau sa boisson de sport acide : le pH de cette boisson augmente.", ok: true, why: "Il se rapproche de 7 sans le dépasser.", emoji: "🚰" },
        { type: "match", q: "Maillots de couleur ! Associe chaque ion à la couleur de son précipité avec la soude.", pairs: [["Cu²⁺", "Bleu"], ["Fe²⁺", "Vert"], ["Fe³⁺", "Rouille"]], why: "Des tests classiques au brevet.", emoji: "👕" },
        { type: "qcm", q: "Pour détecter les ions chlorure dans l'eau d'une piscine, quel réactif utiliser ?", a: ["Le nitrate d'argent", "La soude", "L'eau de chaux", "Le sulfate de cuivre anhydre"], why: "Précipité blanc qui noircit à la lumière.", emoji: "🧪" },
        { type: "order", q: "Du vestiaire au labo : classe par pH croissant.", items: ["Jus de citron", "Eau pure", "Eau savonneuse", "Soude concentrée"], why: "Du plus acide au plus basique.", emoji: "📊" },
        { type: "vf", q: "Au changement de côté, Inès boit un jus acide : il contient plus d'ions HO⁻ que d'ions H⁺.", ok: false, why: "C'est l'inverse.", emoji: "🧃" }
      ]
},
{ id: "3e-physique-univers", theme: "Organisation et transformations de la matière", title: "La matière dans l'Univers", emoji: "🌌", art: "solar",
  sheet: {
    hook: "Le fer de ton vélo a été fabriqué dans une étoile il y a des milliards d'années. Trop stylé, non ?",
    blocks: [
      { h: "Le Système solaire", t: "Une étoile, le **Soleil**, et 8 planètes : Mercure, Vénus, Terre, Mars (rocheuses), Jupiter, Saturne, Uranus, Neptune (géantes)." },
      { h: "Des échelles", t: "Le Soleil appartient à la galaxie appelée **Voie lactée**. L'Univers contient des milliards de galaxies. Il a environ **13,8 milliards d'années**." },
      { h: "Les éléments", t: "Les plus abondants dans l'Univers : **hydrogène** puis **hélium**. Les éléments comme le carbone, l'oxygène ou le fer sont formés dans les étoiles." },
      { h: "Les distances", t: "On utilise les **puissances de 10** et l'**année-lumière** (environ 9,5 × 10¹⁵ m)." }
    ],
    example: "Distance Terre-Soleil ≈ 150 000 000 km = 1,5 × 10⁸ km. À vélo à 20 km/h, il faudrait environ 850 ans sans pause !",
    keys: ["8 planètes : 4 rocheuses et 4 géantes", "H et He dominent l'Univers", "Année-lumière = distance"],
    trap: "Ranger Pluton parmi les planètes : depuis 2006, c'est une planète naine.",
    tip: "« Me Voici Tout Mouillé, J'ai Suivi Un Nuage » : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune."
  },
  videos: [ { label: "Le Système solaire et l'Univers", q: "Lumni système solaire univers collège" } ],
  quiz: [
        { type: "order", q: "Grand tour du Système solaire : range ces planètes de la plus proche à la plus éloignée du Soleil.", items: ["Mercure", "Vénus", "Terre", "Mars", "Jupiter"], why: "Ordre du Système solaire.", emoji: "🚴" },
        { type: "qcm", q: "N° 1 au classement des éléments : quel est le plus abondant dans l'Univers ?", a: ["L'hydrogène", "L'oxygène", "Le fer", "Le carbone"], why: "Vient ensuite l'hélium.", emoji: "🥇" },
        { type: "vf", q: "Jupiter, le plus gros « ballon » parmi les planètes, est une planète rocheuse.", ok: false, why: "C'est une géante gazeuse.", emoji: "🎾" },
        { type: "input", q: "Tournoi autour du Soleil : combien de planètes « jouent » dans le Système solaire ?", ok: ["8", "huit"], why: "Pluton est une planète naine.", emoji: "🏆" },
        { type: "qcm", q: "Aucun service ne porte aussi loin : 150 000 000 km s'écrit :", a: ["1,5 × 10⁸ km", "1,5 × 10⁶ km", "15 × 10⁵ km", "1,5 × 10⁹ km"], why: "8 rangs après le premier chiffre.", emoji: "📐" },
        { type: "match", q: "Des terrains de jeu de toutes tailles : associe.", pairs: [["Soleil", "Étoile"], ["Terre", "Planète"], ["Voie lactée", "Galaxie"], ["Lune", "Satellite naturel"]], why: "Des objets de tailles différentes.", emoji: "🔭" },
        { type: "vf", q: "Bien avant la première balle de tennis : l'Univers a environ 13,8 milliards d'années.", ok: true, why: "C'est l'âge estimé depuis le Big Bang.", emoji: "🕰️" },
        { type: "qcm", q: "Le carbone de ta raquette et le fer de ton vélo se sont surtout formés :", a: ["Dans les étoiles", "Dans les océans", "Dans l'atmosphère", "Dans les volcans"], why: "Les étoiles sont des usines à éléments.", emoji: "⭐" }
      ]
},
{ id: "3e-physique-gravitation", theme: "Mouvement et interactions", title: "Gravitation, poids et forces", emoji: "🍎", art: "forces",
  sheet: {
    hook: "Sur la Lune, tes lobs monteraient très haut et tu sauterais comme un kangourou. Ta masse serait la même, ton poids non !",
    blocks: [
      { h: "Les forces", t: "Une force modélise une action. Elle a un **point d'application**, une **direction**, un **sens** et une **valeur en newtons (N)**. L'action est de contact ou à distance." },
      { h: "La gravitation", t: "Deux corps qui ont une masse **s'attirent**. Plus les masses sont grandes et proches, plus l'attraction est forte : **F = G × m₁ × m₂ / d²**." },
      { h: "Poids et masse", t: "**P = m × g** avec P en N, m en kg. Sur Terre g ≈ **9,8 N/kg** (souvent arrondi à 10), sur la Lune ≈ 1,6 N/kg." }
    ],
    example: "Une judoka de 50 kg, avec g = 10 N/kg : P = 50 × 10 = 500 N.",
    keys: ["P = m × g", "La masse (kg) ne change pas, le poids (N) oui", "Le poids est vertical, vers le centre de la Terre"],
    trap: "Dire « je pèse 50 kg » en physique : 50 kg, c'est ta masse.",
    tip: "Newton, la pomme, le newton : tout se tient !"
  },
  videos: [ { label: "Poids et masse", q: "Les Bons Profs poids et masse gravitation 3ème" } ],
  quiz: [
        { type: "qcm", q: "Le poids d'une balle de tennis est une force. Quelle est son unité ?", a: ["Le newton", "Le kilogramme", "Le joule", "Le watt"], why: "Le poids est une force.", emoji: "🎾" },
        { type: "input", q: "Un médecine-ball de 3 kg, avec g = 10 N/kg : quel est son poids en N ?", ok: ["30", "30 N"], why: "P = 3 × 10 = 30 N.", emoji: "🏋️" },
        { type: "vf", q: "En 1971, Alan Shepard a tapé des balles de golf sur la Lune : sa masse y était plus petite.", ok: false, why: "La masse ne change pas ; c'est le poids qui diminue.", emoji: "⛳" },
        { type: "qcm", q: "Si on éloigne l'une de l'autre deux balles de tennis, leur attraction gravitationnelle :", a: ["Diminue", "Augmente", "Ne change pas", "Devient répulsive"], why: "Plus la distance est grande, plus elle est faible.", emoji: "↔️" },
        { type: "match", q: "Pesanteur sur le court : associe chaque grandeur à son unité.", pairs: [["Masse", "kg"], ["Poids", "N"], ["g", "N/kg"]], why: "Chaque grandeur a son unité.", emoji: "🧮" },
        { type: "vf", q: "Sur une balle en plein vol, la gravitation terrestre agit à distance.", ok: true, why: "Pas besoin de contact : la Terre retient aussi la Lune.", emoji: "🌍" },
        { type: "qcm", q: "Quelle est la direction du poids d'une balle lancée en l'air ?", a: ["Verticale", "Horizontale", "Oblique", "Variable au hasard"], why: "Vers le centre de la Terre.", emoji: "⬇️", art: "forces" },
        { type: "input", q: "Une barre de musculation a un poids de 98 N sur Terre (g = 9,8 N/kg). Sa masse en kg ?", ok: ["10", "10 kg"], why: "m = P / g = 98 / 9,8 = 10 kg.", emoji: "💪" }
      ]
},
{ id: "3e-physique-energie", theme: "L'énergie, ses transferts et ses conversions", title: "Les formes d'énergie", emoji: "🎢", art: "gears",
  sheet: {
    hook: "En haut de la piste de ski, tu stockes de l'énergie. En bas, tu l'as changée en vitesse et en cris !",
    blocks: [
      { h: "Des formes variées", t: "Cinétique, potentielle (position), thermique, électrique, chimique, lumineuse, nucléaire. L'énergie se mesure en **joules (J)**." },
      { h: "Conversion", t: "L'énergie **se conserve** : elle se transforme ou se transfère. Une partie finit souvent en chaleur (pertes)." },
      { h: "Énergie cinétique", t: "**Ec = 1/2 × m × v²** (m en kg, v en m/s). Si la vitesse double, Ec est **multipliée par 4**." },
      { h: "Sources", t: "**Renouvelables** : Soleil, vent, eau, biomasse, géothermie. **Non renouvelables** : pétrole, gaz, charbon, uranium." }
    ],
    example: "Un ballon lesté de 2 kg lancé à 3 m/s : Ec = 0,5 × 2 × 3² = 9 J.",
    keys: ["Ec = 1/2 × m × v²", "Énergie mécanique = cinétique + potentielle", "L'énergie se conserve"],
    trap: "Oublier le carré de la vitesse, ou la laisser en km/h.",
    tip: "Vitesse × 2, énergie × 4 : voilà pourquoi la distance de freinage grimpe si vite."
  },
  videos: [ { label: "Énergie cinétique", q: "énergie cinétique conversion 3ème brevet" } ],
  quiz: [
        { type: "input", q: "Une boule de bowling de 4 kg roule à 5 m/s. Son énergie cinétique en J ?", ok: ["50", "50 J"], why: "0,5 × 4 × 25 = 50 J.", emoji: "🎳" },
        { type: "qcm", q: "La balle de Jade part deux fois plus vite : son énergie cinétique est multipliée par :", a: ["4", "2", "8", "1"], why: "Elle dépend de v².", emoji: "🎾" },
        { type: "match", q: "Au stade : associe chaque appareil à sa conversion.", pairs: [["Panneau photovoltaïque", "Lumière → électricité"], ["Éolienne", "Vent → électricité"], ["Radiateur du vestiaire", "Électricité → chaleur"], ["Moteur de vélo électrique", "Électricité → mouvement"]], why: "L'énergie change de forme.", emoji: "🔄" },
        { type: "vf", q: "Le pétrole qui fait rouler le car de l'équipe de tennis est une énergie renouvelable.", ok: false, why: "Il met des millions d'années à se former.", emoji: "🛢️" },
        { type: "qcm", q: "En haut de la rampe, Tom immobile sur son skate possède surtout de l'énergie :", a: ["Potentielle", "Cinétique", "Nucléaire", "Électrique"], why: "Liée à son altitude.", emoji: "🛹" },
        { type: "input", q: "La frappe de Lina donne de l'énergie à la balle. Nom de l'unité d'énergie (système international) ?", ok: ["joule", "le joule", "joules", "J"], why: "Le joule, symbole J.", emoji: "⚡" },
        { type: "vf", q: "Le moteur d'un lance-balles de tennis peut détruire de l'énergie.", ok: false, why: "Elle se convertit ; rien ne disparaît.", emoji: "⚙️" },
        { type: "order", q: "Le barrage qui éclaire les courts de tennis : remets les étapes dans l'ordre.", items: ["Eau retenue en hauteur", "Eau en mouvement", "Turbine qui tourne", "Électricité produite"], why: "Potentielle → cinétique → mécanique → électrique.", emoji: "🌊" }
      ]
},
{ id: "3e-physique-puissance", theme: "L'énergie, ses transferts et ses conversions", title: "Puissance et énergie électriques", emoji: "⚡", art: "circuit",
  sheet: {
    hook: "Les projecteurs du court restés allumés toute la nuit, ça se voit sur la facture. Apprends à compter les watts !",
    blocks: [
      { h: "La puissance", t: "**P = U × I** (W = V × A), en courant continu ou pour un appareil de chauffage." },
      { h: "La loi d'Ohm", t: "Pour une résistance (dipôle ohmique) : **U = R × I**, avec R en **ohms (Ω)**." },
      { h: "L'énergie", t: "**E = P × t**. En joules (W × s) ou en **kilowattheures (kWh)** (kW × h). La facture est en kWh." },
      { h: "Sécurité", t: "Un fusible ou un disjoncteur coupe le courant si l'intensité est trop forte." }
    ],
    example: "Un projecteur de stade de 2 kW allumé 3 h : E = 2 × 3 = 6 kWh.",
    keys: ["P = U × I", "U = R × I", "E = P × t"],
    trap: "Confondre kW (puissance) et kWh (énergie).",
    tip: "« PUI » comme un puits d'énergie : P = U × I."
  },
  videos: [ { label: "Puissance et loi d'Ohm", q: "puissance électrique loi d'Ohm énergie 3ème" } ],
  quiz: [
        { type: "input", q: "Un ventilateur de la salle de tennis : U = 230 V et I = 2 A. Quelle puissance en W ?", ok: ["460", "460 W"], why: "230 × 2 = 460 W.", emoji: "🌀" },
        { type: "input", q: "Capteur du radar de service : R = 100 Ω et I = 0,05 A. Quelle tension U en V ?", ok: ["5", "5 V"], why: "100 × 0,05 = 5 V.", emoji: "🎾" },
        { type: "qcm", q: "La facture d'éclairage des courts est en kilowattheures. Le kWh est une unité :", a: ["D'énergie", "De puissance", "De tension", "D'intensité"], why: "kW × h.", emoji: "🧾" },
        { type: "input", q: "Une lampe de 100 W éclaire un terrain de pétanque pendant 10 h. Énergie en kWh ?", ok: ["1", "1 kWh"], why: "0,1 kW × 10 h = 1 kWh.", emoji: "💡" },
        { type: "match", q: "Tableau de score d'un court : associe chaque grandeur à son unité.", pairs: [["Puissance", "watt"], ["Résistance", "ohm"], ["Tension", "volt"], ["Intensité", "ampère"]], why: "W, Ω, V, A.", emoji: "🧰" },
        { type: "vf", q: "Au gymnase, un fusible protège le circuit en le coupant si l'intensité est trop forte.", ok: true, why: "Son fil fond.", emoji: "🛡️" },
        { type: "qcm", q: "Le résistor d'un chrono est ohmique. Sa caractéristique U en fonction de I est :", a: ["Une droite passant par l'origine", "Un cercle", "Une droite horizontale", "Une parabole"], why: "U est proportionnelle à I.", emoji: "📈", art: "graph" },
        { type: "vf", q: "Un projecteur de court de 1 kW a une puissance de 100 W.", ok: false, why: "1 kW = 1000 W.", emoji: "🔢" }
      ]
},
{ id: "3e-physique-signaux", theme: "Des signaux pour observer et communiquer", title: "Signaux : ultrasons et ondes", emoji: "📡", art: "wave",
  sheet: {
    hook: "La chauve-souris « voit » avec ses oreilles, et ta montre de sport capte des ondes invisibles. Espionnage garanti !",
    blocks: [
      { h: "Des fréquences", t: "L'oreille humaine entend d'environ **20 Hz à 20 000 Hz**. En dessous : **infrasons**. Au-dessus : **ultrasons**." },
      { h: "Sonar et écho", t: "Le signal fait un **aller-retour** : **d = v × t / 2**." },
      { h: "Les ondes électromagnétiques", t: "Radio, Wi-Fi, infrarouge, lumière visible, ultraviolets, rayons X. Dans le vide, elles vont à **c ≈ 3 × 10⁸ m/s**." },
      { h: "Transmettre une information", t: "Un **signal** porte une information : lumineux (fibre optique), sonore ou radio." }
    ],
    example: "Au club de voile, le sondeur reçoit l'écho après 0,4 s dans l'eau (1500 m/s) : d = 1500 × 0,4 / 2 = 300 m.",
    keys: ["Audible : 20 Hz à 20 kHz", "Écho : diviser par 2", "Ultrasons : sonar, échographie"],
    trap: "Oublier l'aller-retour dans un calcul d'écho.",
    tip: "Ultra = au-delà (trop aigu), infra = en dessous (trop grave)."
  },
  videos: [ { label: "Ultrasons et signaux", q: "signaux sonores ultrasons sonar 3ème" } ],
  quiz: [
        { type: "qcm", q: "En agility, un sifflet pour chien émet un son de 40 000 Hz. C'est :", a: ["Un ultrason", "Un infrason", "Un son audible grave", "Une onde lumineuse"], why: "Au-dessus de 20 000 Hz.", emoji: "🐕" },
        { type: "vf", q: "Dans les tribunes d'un tournoi de tennis, les spectateurs entendent les infrasons.", ok: false, why: "En dessous d'environ 20 Hz, on n'entend pas.", emoji: "🐘" },
        { type: "input", q: "En randonnée, Jade crie et entend l'écho 2 s après (340 m/s). Distance de la paroi en m ?", ok: ["340", "340 m"], why: "340 × 2 / 2 = 340 m.", emoji: "⛰️" },
        { type: "qcm", q: "Cheville foulée au tennis : quelle technique médicale utilise les ultrasons ?", a: ["L'échographie", "La radiographie", "La prise de sang", "Le vaccin"], why: "La radiographie utilise les rayons X.", emoji: "🩺" },
        { type: "vf", q: "La montre GPS d'un coureur reçoit des ondes radio qui peuvent traverser le vide.", ok: true, why: "Ce sont des ondes électromagnétiques.", emoji: "🛰️" },
        { type: "match", q: "Au club de tennis : associe chaque usage à son onde.", pairs: [["Télécommande de la télé", "Infrarouge"], ["Radiographie d'un poignet", "Rayons X"], ["Bronzage sur le court", "Ultraviolets"], ["Box internet", "Wi-Fi"]], why: "Les ondes sont partout.", emoji: "📺" },
        { type: "order", q: "Oreille d'arbitre : classe ces trois domaines par fréquence croissante.", items: ["Infrason", "Son audible", "Ultrason"], why: "Moins de 20 Hz, puis audible, puis plus de 20 kHz.", emoji: "📶", art: "wave" },
        { type: "qcm", q: "Le match en streaming arrive par fibre optique : l'information y voyage sous forme de :", a: ["Lumière", "Son", "Courant d'eau", "Ultrasons"], why: "Impulsions lumineuses.", emoji: "🌐" }
      ]
}
]});

REV.add({
level: "2de", subject: "physique", chapters: [
{ id: "2de-physique-melanges", theme: "Constitution et transformations de la matière", title: "Corps purs et mélanges", emoji: "🧪", art: "flask",
  sheet: {
    hook: "L'« eau pure » de ta gourde ? En fait un joli mélange d'eau et de minéraux, et ta boisson d'effort encore plus !",
    blocks: [
      { h: "Corps pur ou mélange", t: "Un **corps pur** contient une seule espèce chimique ; un **mélange** en contient plusieurs. Mélange **homogène** (une seule phase) ou **hétérogène**." },
      { h: "Identifier", t: "Températures de **fusion** et **d'ébullition**, **masse volumique**, **CCM** (chromatographie), tests : eau (sulfate de cuivre anhydre → bleu), CO₂ (eau de chaux → trouble), H₂ (détonation), O₂ (ravive une bûchette)." },
      { h: "Composition", t: "Fraction massique : **w = m(espèce) / m(mélange)**. Masse volumique : **ρ = m / V**. Air : ≈ 78 % N₂ et 21 % O₂ en volume." },
      { h: "CCM", t: "**Rf = distance parcourue par la tache / distance parcourue par l'éluant**, entre 0 et 1." }
    ],
    example: "CCM du colorant d'une boisson de sport : la tache monte de 3 cm, le front de l'éluant de 6 cm. Rf = 3 / 6 = 0,5.",
    keys: ["Corps pur : palier lors d'un changement d'état", "w = m espèce / m totale", "Rf entre 0 et 1"],
    trap: "Confondre masse volumique du mélange et concentration en masse d'un soluté.",
    tip: "Palier plat : corps pur. Palier penché : mélange (en général)."
  },
  videos: [ { label: "Identifier des espèces chimiques", q: "corps pur mélange CCM seconde physique chimie" } ],
  quiz: [
        { type: "match", q: "Match au labo : associe chaque test à l'espèce détectée.", pairs: [["Sulfate de cuivre anhydre", "Eau"], ["Eau de chaux", "Dioxyde de carbone"], ["Bûchette incandescente", "Dioxygène"], ["Détonation à la flamme", "Dihydrogène"]], why: "Les quatre tests à connaître.", emoji: "🔬" },
        { type: "input", q: "CCM du colorant d'une boisson d'effort : tache à 2 cm, front de l'éluant à 8 cm. Rf ?", ok: ["0,25", "0.25"], why: "2 / 8 = 0,25.", emoji: "📏" },
        { type: "vf", q: "La boue collée aux crampons, un mélange hétérogène, présente au moins deux phases.", ok: true, why: "On les distingue à l'œil ou au microscope.", emoji: "🏉" },
        { type: "input", q: "Boisson du match : 5 g de sucre dans 100 g de boisson. Fraction massique en % ?", ok: ["5", "5 %", "5%"], why: "5 / 100 = 0,05 = 5 %.", emoji: "🎾" },
        { type: "qcm", q: "La patinoire fait geler de l'eau pure. La courbe de refroidissement présente :", a: ["Un palier de température", "Une température qui monte", "Aucune particularité", "Des oscillations"], why: "La température reste constante pendant le changement d'état.", emoji: "⛸️", art: "graph" },
        { type: "qcm", q: "L'air qu'un joueur essoufflé inspire contient quelle proportion de dioxygène, en volume ?", a: ["21 %", "78 %", "1 %", "50 %"], why: "78 % de diazote, 21 % de dioxygène.", emoji: "🌬️" },
        { type: "vf", q: "Sur la CCM du colorant d'un maillot, un rapport frontal Rf peut valoir 1,5.", ok: false, why: "La tache ne dépasse pas l'éluant.", emoji: "👕" },
        { type: "qcm", q: "Un bout d'acier d'haltère de 20 cm³ pèse 158 g. Sa masse volumique est :", a: ["7,9 g/cm³", "0,13 g/cm³", "3 160 g/cm³", "138 g/cm³"], why: "158 / 20 = 7,9 g/cm³ (comme l'acier).", emoji: "🏋️" }
      ]
},
{ id: "2de-physique-solutions", theme: "Constitution et transformations de la matière", title: "Solutions aqueuses et dilution", emoji: "🥤", art: "flask",
  sheet: {
    hook: "Trop de sirop dans ta gourde avant l'entraînement ? Ajoute de l'eau : tu viens de faire une dilution !",
    blocks: [
      { h: "Vocabulaire", t: "**Solvant** (souvent l'eau) + **soluté** (espèce dissoute) = **solution**." },
      { h: "Concentration en masse", t: "**t = m(soluté) / V(solution)** en g/L. À ne pas confondre avec la masse volumique de la solution." },
      { h: "Préparer une solution", t: "Par **dissolution** (balance, fiole jaugée) ou par **dilution** (pipette jaugée, fiole jaugée)." },
      { h: "La dilution", t: "La masse de soluté se conserve : **t mère × V mère = t fille × V fille**. Facteur de dilution **F = t mère / t fille = V fille / V mère**." }
    ],
    example: "Boisson d'effort : 10 mL de concentré à 50 g/L complétés à 100 mL. F = 10, t fille = 5 g/L.",
    keys: ["t = m / V", "t mère × V mère = t fille × V fille", "F = V fille / V mère"],
    trap: "Prendre le volume d'eau ajouté à la place du volume final de la solution.",
    tip: "La solution fille est toujours moins concentrée que sa mère."
  },
  videos: [ { label: "Dilution et concentration", q: "dilution concentration en masse seconde Paul Olivier" } ],
  quiz: [
        { type: "input", q: "Boisson du changement de côté : 10 g de glucose dans 0,5 L. Concentration en g/L ?", ok: ["20", "20 g/L"], why: "10 / 0,5 = 20 g/L.", emoji: "🥤" },
        { type: "qcm", q: "La préparatrice dilue 20 mL d'une solution à 40 g/L jusqu'à 200 mL. Concentration finale ?", a: ["4 g/L", "400 g/L", "40 g/L", "2 g/L"], why: "F = 10, donc 40 / 10.", emoji: "🚰" },
        { type: "vf", q: "Noah ajoute de l'eau à sa boisson trop sucrée : la masse de sucre est conservée.", ok: true, why: "On ajoute seulement du solvant.", emoji: "⚖️" },
        { type: "match", q: "Dans la gourde de tennis : associe.", pairs: [["Solvant", "Espèce majoritaire"], ["Soluté", "Espèce dissoute"], ["Solution", "Mélange obtenu"]], why: "Le vocabulaire des solutions.", emoji: "🎾" },
        { type: "qcm", q: "Au labo antidopage, quelle verrerie donne précisément le volume final d'une solution préparée ?", a: ["La fiole jaugée", "Le bécher", "L'erlenmeyer", "Le tube à essai"], why: "Un trait de jauge, très précis.", emoji: "🧫", art: "flask" },
        { type: "input", q: "5 mL de concentré de boisson sont dilués jusqu'à 100 mL. Facteur de dilution ?", ok: ["20", "F = 20"], why: "100 / 5 = 20.", emoji: "🔢" },
        { type: "order", q: "Au labo, on dissout la poudre d'une boisson d'effort pour l'analyser : remets les étapes dans l'ordre.", items: ["Peser le soluté", "Verser dans la fiole jaugée", "Ajouter de l'eau et agiter", "Compléter au trait de jauge"], why: "Puis on homogénéise.", emoji: "👩‍🔬" },
        { type: "input", q: "Gourde de Jade : solution à 8 g/L de glucose. Quelle masse de glucose (en g) dans 250 mL ?", ok: ["2", "2 g"], why: "8 × 0,250 = 2 g.", emoji: "🥄" }
      ]
},
{ id: "2de-physique-atome", theme: "Constitution et transformations de la matière", title: "Atome, ions et quantité de matière", emoji: "⚛️", art: "atom",
  sheet: {
    hook: "Les balles se vendent par petites boîtes ; les atomes se comptent par paquets géants, les moles : environ 6 × 10²³ d'un coup !",
    blocks: [
      { h: "Le noyau", t: "Notation : **Z** protons, **A** nucléons, donc **A − Z** neutrons. Les **isotopes** ont le même Z et des A différents." },
      { h: "Configuration électronique", t: "Sous-couches **1s (2 e⁻), 2s (2), 2p (6), 3s (2), 3p (6)**. Les électrons de la dernière couche sont les **électrons de valence**." },
      { h: "Stabilité", t: "Les gaz nobles sont très stables. Les atomes forment des ions ou des molécules (liaisons covalentes) pour leur ressembler : règle du duet ou de l'octet." },
      { h: "La mole", t: "1 mol contient **N_A ≈ 6,02 × 10²³** entités. **n = N / N_A**." }
    ],
    example: "Le sodium, Z = 11 : 1s² 2s² 2p⁶ 3s¹. Il perd 1 électron et donne Na⁺, l'ion présent dans ta sueur.",
    keys: ["Neutrons = A − Z", "1 mol ≈ 6,02 × 10²³ entités", "n = N / N_A"],
    trap: "Confondre A (nucléons) et Z (protons).",
    tip: "A comme « Addition de tout le noyau », Z pour les seuls protons."
  },
  videos: [ { label: "Configuration électronique et mole", q: "configuration électronique mole seconde Paul Olivier" } ],
  quiz: [
        { type: "input", q: "Le bois d'une vieille raquette contient du carbone 14 (Z = 6, A = 14). Nombre de neutrons ?", ok: ["8", "huit"], why: "14 − 6 = 8.", emoji: "🎾" },
        { type: "qcm", q: "Le sprinteur respire du dioxygène. Configuration électronique de l'oxygène (Z = 8) :", a: ["1s² 2s² 2p⁴", "1s² 2s² 2p⁶", "1s⁴ 2s⁴", "1s² 2p⁶"], why: "2 + 2 + 4 = 8.", emoji: "🏃" },
        { type: "input", q: "Le chlore désinfecte la piscine. Combien d'électrons de valence a l'atome Cl (Z = 17) ?", ok: ["7", "sept"], why: "3s² 3p⁵ : 7.", emoji: "🏊" },
        { type: "vf", q: "Comme deux équipiers au même maillot, deux isotopes ont le même nombre de protons.", ok: true, why: "Ils diffèrent par le nombre de neutrons.", emoji: "👕" },
        { type: "match", q: "Jeu, set et ions : associe chaque atome à son ion stable.", pairs: [["Na", "Na⁺"], ["Mg", "Mg²⁺"], ["Cl", "Cl⁻"], ["Al", "Al³⁺"]], why: "Ils rejoignent la structure d'un gaz noble.", emoji: "🎾" },
        { type: "qcm", q: "Bien plus que tous les supporters de la Terre ! Nombre d'entités dans 2 mol :", a: ["≈ 1,2 × 10²⁴", "≈ 3,0 × 10²³", "≈ 6,0 × 10⁴⁶", "≈ 2 × 10²³"], why: "2 × 6,02 × 10²³.", emoji: "🏟️" },
        { type: "vf", q: "L'hélium des ballons de la fête du club doit avoir 8 électrons externes pour être stable.", ok: false, why: "Il est stable avec 2 électrons : règle du duet.", emoji: "🎈" },
        { type: "qcm", q: "Dans le nylon d'un cordage de raquette, combien de liaisons covalentes forme en général un carbone ?", a: ["4", "1", "2", "8"], why: "4 électrons de valence, 4 liaisons.", emoji: "🔗" }
      ]
},
{ id: "2de-physique-transformations", theme: "Constitution et transformations de la matière", title: "Transformations physiques, chimiques et nucléaires", emoji: "🔥", art: "molecule",
  sheet: {
    hook: "La neige des pistes fond, la flamme olympique brûle, au cœur du Soleil des noyaux fusionnent : la matière adore se transformer.",
    blocks: [
      { h: "Physique", t: "Changement d'état : les espèces restent les mêmes. La **fusion** et la **vaporisation** absorbent de l'énergie (**endothermiques**) ; la solidification en libère (**exothermique**). Q = m × L." },
      { h: "Chimique", t: "Des réactifs donnent des produits ; les **éléments** et la **charge** se conservent. Le **réactif limitant** est entièrement consommé en premier. Une espèce **spectatrice** ne réagit pas." },
      { h: "Nucléaire", t: "Les **noyaux** changent : **fission** (un gros noyau se casse), **fusion** (des petits s'assemblent, comme dans le Soleil), désintégration radioactive. Conservation de A et de Z." }
    ],
    example: "Vélo à hydrogène : 2 H₂ + O₂ → 2 H₂O. Avec 2 mol de H₂ et 2 mol de O₂, H₂ est limitant : il reste 1 mol de O₂.",
    keys: ["Chimie : éléments conservés", "Nucléaire : les éléments peuvent changer", "Limitant = celui qui s'épuise en premier"],
    trap: "Croire que le réactif limitant est forcément celui en plus petite quantité : il faut tenir compte des coefficients.",
    tip: "Fusion nucléaire : des noyaux qui se font un câlin. Fission : la séparation."
  },
  videos: [ { label: "Les trois transformations", q: "transformations physiques chimiques nucléaires seconde" } ],
  quiz: [
        { type: "match", q: "Jour de tournoi : de quel type de transformation s'agit-il ?", pairs: [["Glaçon qui fond", "Physique"], ["Gaz du barbecue qui brûle", "Chimique"], ["Fusion d'hydrogène dans le Soleil", "Nucléaire"]], why: "C'est l'état, les espèces ou les noyaux qui changent.", emoji: "🔥" },
        { type: "vf", q: "En s'évaporant, la sueur libère de l'énergie vers la peau : la vaporisation est exothermique.", ok: false, why: "Elle en absorbe (endothermique) : la peau se rafraîchit.", emoji: "💦" },
        { type: "input", q: "L'ammoniac sert aux engrais, même pour le gazon des courts : N₂ + 3 H₂ → ? NH₃. Coefficient ?", ok: ["2", "deux"], why: "2 N et 6 H de chaque côté.", emoji: "🌱" },
        { type: "qcm", q: "Vélo à hydrogène : 2 H₂ + O₂ → 2 H₂O, avec 1 mol de H₂ et 1 mol de O₂. Réactif limitant ?", a: ["H₂", "O₂", "H₂O", "Aucun"], why: "1 mol de H₂ ne consomme que 0,5 mol de O₂.", emoji: "🚲" },
        { type: "qcm", q: "Le Soleil qui chauffe le court : que se conserve lors de ses réactions nucléaires ?", a: ["Le nombre de nucléons A et la charge Z", "La nature des éléments", "Le nombre de molécules", "Exactement la masse"], why: "Lois de Soddy ; un peu de masse devient énergie.", emoji: "☀️" },
        { type: "vf", q: "Comme un supporter en tribune, une espèce spectatrice n'apparaît pas dans l'équation.", ok: true, why: "Elle est présente mais ne réagit pas.", emoji: "📣" },
        { type: "input", q: "Des glaçons pour le match : faire fondre 2 kg de glace (L = 334 kJ/kg). Énergie en kJ ?", ok: ["668", "668 kJ"], why: "Q = 2 × 334 = 668 kJ.", emoji: "🧊" },
        { type: "qcm", q: "Aucune raquette à casser ici, seulement des noyaux ! La fission consiste à :", a: ["Casser un gros noyau en plus petits", "Assembler des petits noyaux", "Faire fondre un solide", "Dissoudre un sel"], why: "Utilisée dans les centrales nucléaires.", emoji: "☢️" }
      ]
},
{ id: "2de-physique-mouvement", theme: "Mouvement et interactions", title: "Décrire un mouvement", emoji: "🏹", art: "graph",
  sheet: {
    hook: "Ta montre connectée trace ton jogging point par point : voici comment les physiciens le lisent.",
    blocks: [
      { h: "Système et référentiel", t: "On choisit un **système** (souvent réduit à un point) et un **référentiel** (terrestre, géocentrique, héliocentrique)." },
      { h: "Le vecteur vitesse", t: "Entre deux positions proches M et M' : **v = vecteur MM' / Δt**. Il est **tangent à la trajectoire**, dans le sens du mouvement." },
      { h: "Types de mouvements", t: "- **rectiligne uniforme** : vecteur vitesse constant\n- **circulaire uniforme** : valeur constante mais direction qui change\n- **accéléré** ou **ralenti** : la valeur varie" }
    ],
    example: "Chronophotographie d'un sprint (1 cm pour 0,5 m) : deux positions distantes de 4 cm, Δt = 0,2 s. d = 2 m, v = 10 m/s.",
    keys: ["Vitesse : vecteur (direction, sens, valeur)", "Tangent à la trajectoire", "Le mouvement dépend du référentiel"],
    trap: "Dire qu'un mouvement circulaire uniforme a un vecteur vitesse constant.",
    tip: "Le vecteur vitesse montre où tu partirais si on lâchait la corde."
  },
  videos: [ { label: "Vecteur vitesse", q: "vecteur vitesse description du mouvement seconde" } ],
  quiz: [
        { type: "qcm", q: "Pour une balle de tennis en vol, le vecteur vitesse en un point de sa trajectoire est :", a: ["Tangent à la trajectoire", "Toujours dirigé vers le centre", "Toujours vertical", "Perpendiculaire au mouvement"], why: "Et dans le sens du mouvement.", emoji: "➡️", art: "tennis" },
        { type: "vf", q: "Un coureur tourne à allure constante sur un virage circulaire : son vecteur vitesse est constant.", ok: false, why: "Sa direction change sans cesse.", emoji: "🏃", art: "circle" },
        { type: "input", q: "Yanis monte au filet : 12 m en 4 s. Valeur de sa vitesse en m/s ?", ok: ["3", "3 m/s"], why: "12 / 4 = 3.", emoji: "🎾" },
        { type: "qcm", q: "La montre GPS d'un skieur utilise des satellites. Quel référentiel pour étudier leur mouvement autour de la Terre ?", a: ["Géocentrique", "Héliocentrique", "Lié au satellite", "Lié à la Lune"], why: "Centré sur la Terre.", emoji: "⛷️" },
        { type: "match", q: "Associe l'objet étudié au référentiel adapté.", pairs: [["Balle de tennis", "Terrestre"], ["Satellite GPS", "Géocentrique"], ["Planète Mars", "Héliocentrique"]], why: "On choisit selon l'échelle.", emoji: "🌍" },
        { type: "vf", q: "Chronophotographie d'un sprint : des points de plus en plus écartés indiquent une accélération.", ok: true, why: "Plus de distance par intervalle de temps égal.", emoji: "📸" },
        { type: "input", q: "Un cycliste file à 72 km/h en descente. Convertis cette vitesse en m/s.", ok: ["20", "20 m/s"], why: "72 / 3,6 = 20.", emoji: "🚴" },
        { type: "qcm", q: "Une pierre de curling glisse en mouvement rectiligne uniforme. Elle a :", a: ["Une trajectoire droite et une vitesse de valeur constante", "Une trajectoire circulaire", "Une vitesse forcément nulle", "Une vitesse qui augmente"], why: "Le vecteur vitesse est constant.", emoji: "🥌" }
      ]
},
{ id: "2de-physique-forces", theme: "Mouvement et interactions", title: "Forces et principe d'inertie", emoji: "🪂", art: "forces",
  sheet: {
    hook: "Ton vélo freine net, tu pars vers l'avant : ton corps applique le principe d'inertie sans te demander ton avis.",
    blocks: [
      { h: "Actions réciproques", t: "Si A agit sur B, B agit sur A : **F(A sur B) = − F(B sur A)** (vecteurs). Même direction, même valeur, sens opposés." },
      { h: "Forces à connaître", t: "- poids **P = m × g**\n- réaction du support\n- tension d'un fil\n- gravitation **F = G × m₁ × m₂ / d²** avec G ≈ 6,67 × 10⁻¹¹ N·m²/kg²" },
      { h: "Principe d'inertie", t: "Dans un référentiel galiléen, si les forces **se compensent**, le système est **au repos** ou en **mouvement rectiligne uniforme**, et réciproquement." },
      { h: "Chute libre", t: "Seul le **poids** agit : le vecteur vitesse varie." }
    ],
    example: "Une balle posée sur une raquette tenue immobile à plat : son poids et la réaction des cordes se compensent, elle reste au repos.",
    keys: ["Forces compensées ⇔ repos ou mouvement rectiligne uniforme", "F(A sur B) = − F(B sur A)", "Vitesse qui change = forces non compensées"],
    trap: "Confondre les deux forces d'une interaction (sur deux corps différents) avec deux forces qui se compensent (sur le même corps).",
    tip: "Inertie : « si rien ne me dérange, je continue tout droit »."
  },
  videos: [ { label: "Principe d'inertie", q: "principe d'inertie forces seconde" } ],
  quiz: [
        { type: "vf", q: "Dans un référentiel galiléen, un palet qui file droit à vitesse constante subit des forces qui se compensent.", ok: true, why: "Principe d'inertie.", emoji: "🏒" },
        { type: "qcm", q: "La balle d'un lob suit une courbe. Les forces qui s'exercent sur elle :", a: ["Ne se compensent pas", "Se compensent", "Sont toutes nulles", "N'existent pas"], why: "La trajectoire n'est pas rectiligne.", emoji: "🎾" },
        { type: "qcm", q: "La raquette frappe la balle avec une force F. La balle agit sur la raquette avec :", a: ["Une force de même valeur, de sens opposé", "Une force plus petite", "Aucune force", "Une force de même sens"], why: "Actions réciproques.", emoji: "💥" },
        { type: "input", q: "Quel est le poids en N d'un sac de tennis de 4 kg, avec g = 9,8 N/kg ?", ok: ["39,2", "39.2", "39,2 N"], why: "4 × 9,8 = 39,2 N.", emoji: "🎒" },
        { type: "qcm", q: "Si la distance entre deux boules de pétanque double, leur attraction gravitationnelle est :", a: ["Divisée par 4", "Divisée par 2", "Doublée", "Inchangée"], why: "Elle varie en 1/d².", emoji: "📐" },
        { type: "vf", q: "Un plongeur en chute libre (air négligé) n'est soumis qu'à son poids.", ok: true, why: "On néglige les frottements de l'air.", emoji: "🤿" },
        { type: "match", q: "En plein effort : associe chaque force à sa description.", pairs: [["Poids", "Attraction de la Terre"], ["Réaction du support", "Action du sol sur les baskets"], ["Tension", "Action d'une corde d'escalade"], ["Frottement", "S'oppose au glissement"]], why: "Savoir identifier les actions.", emoji: "🧗" },
        { type: "vf", q: "Un palet de hockey lancé, sans aucune force sur lui, finirait obligatoirement par s'arrêter.", ok: false, why: "Il continuerait en ligne droite à vitesse constante.", emoji: "🛷" }
      ]
},
{ id: "2de-physique-son", theme: "Ondes et signaux", title: "Émission et perception d'un son", emoji: "🎸", art: "wave",
  sheet: {
    hook: "Dans les tribunes, trompette et flûte jouent le même La, et tu les distingues quand même. Merci le timbre !",
    blocks: [
      { h: "Signal périodique", t: "La **période T** (s) est la durée d'un motif. La **fréquence f = 1 / T** (Hz)." },
      { h: "Perception", t: "- **hauteur** : liée à la fréquence\n- **timbre** : lié à la forme du signal\n- **intensité** : liée à l'amplitude, niveau en **dB**" },
      { h: "Propagation", t: "Vibration d'une source, propagation dans un milieu matériel (≈ 340 m/s dans l'air). Audible : **20 Hz à 20 kHz**." },
      { h: "Santé", t: "Au-delà d'environ 80 dB, l'exposition prolongée est risquée ; vers 120 dB, c'est la douleur." }
    ],
    example: "Tom frappe son cordage : période T = 2 ms = 0,002 s, donc f = 1 / 0,002 = 500 Hz.",
    keys: ["f = 1 / T", "Hauteur ↔ fréquence, timbre ↔ forme", "Pas de son dans le vide"],
    trap: "Oublier de convertir les millisecondes en secondes.",
    tip: "Courte période = grande fréquence = son aigu."
  },
  videos: [ { label: "Son : période et fréquence", q: "son période fréquence timbre seconde physique" } ],
  quiz: [
        { type: "input", q: "Le tambour d'un supporter vibre avec une période T = 0,01 s. Fréquence en Hz ?", ok: ["100", "100 Hz"], why: "1 / 0,01 = 100.", emoji: "🥁" },
        { type: "match", q: "Chants des tribunes : associe chaque perception à sa grandeur.", pairs: [["Hauteur", "Fréquence"], ["Timbre", "Forme du signal"], ["Volume sonore", "Amplitude"]], why: "Trois qualités d'un son.", emoji: "📣", art: "wave" },
        { type: "vf", q: "Un son de 200 Hz est plus aigu qu'un sifflet d'arbitre à 2 000 Hz.", ok: false, why: "Plus la fréquence est grande, plus c'est aigu.", emoji: "🎤" },
        { type: "qcm", q: "Le « bip » de départ d'une course est périodique. Quelle est l'unité de sa période ?", a: ["La seconde", "Le hertz", "Le décibel", "Le mètre"], why: "C'est une durée.", emoji: "🏁" },
        { type: "input", q: "Le bip d'un chrono d'entraînement a une fréquence de 1 000 Hz. Sa période en ms ?", ok: ["1", "1 ms"], why: "T = 1 / 1000 s = 1 ms.", emoji: "⏱️" },
        { type: "qcm", q: "Deux sifflets d'arbitre différents jouant la même note se distinguent par :", a: ["Le timbre", "La fréquence fondamentale", "La vitesse du son", "Le référentiel"], why: "La forme du signal diffère.", emoji: "🎵" },
        { type: "input", q: "Match de tennis interrompu : le tonnerre arrive 5 s après l'éclair (340 m/s). Distance en m ?", ok: ["1700", "1 700", "1700 m"], why: "340 × 5 = 1700 m.", emoji: "⛈️" },
        { type: "vf", q: "L'oreille d'un spectateur de tennis perçoit environ de 20 Hz à 20 000 Hz.", ok: true, why: "Ce domaine se réduit avec l'âge.", emoji: "👂" }
      ]
},
{ id: "2de-physique-lumiere", theme: "Ondes et signaux", title: "Lumière : réfraction, spectres, lentilles", emoji: "🌈", art: "solar",
  sheet: {
    hook: "À la piscine, tes jambes semblent raccourcies sous l'eau ? Pas de panique, c'est juste la réfraction.",
    blocks: [
      { h: "Réflexion et réfraction", t: "Angles mesurés par rapport à la **normale**. Réflexion : **i = r**. Réfraction : **n₁ sin i₁ = n₂ sin i₂**. Indice : air ≈ 1,00 ; eau ≈ 1,33." },
      { h: "Dispersion et spectres", t: "Un prisme décompose la lumière blanche. Corps chaud : spectre **continu**. Gaz excité : spectre de **raies d'émission**, signature d'un élément. Visible : **400 à 800 nm** environ." },
      { h: "Lentille convergente", t: "Elle a un **centre optique O** et une **distance focale f'**. Un rayon passant par O n'est pas dévié ; un rayon parallèle à l'axe passe par le foyer image F'. L'œil est modélisé par une lentille et un écran (rétine)." },
      { h: "Grandissement", t: "**γ = taille image / taille objet** (en valeur absolue)." }
    ],
    example: "Une figurine de joueuse de 2 cm donne, à travers une lentille, une image de 6 cm : grandissement 6 / 2 = 3.",
    keys: ["n₁ sin i₁ = n₂ sin i₂", "Spectre de raies = carte d'identité d'un élément", "Rayon par O non dévié"],
    trap: "Mesurer l'angle par rapport à la surface au lieu de la normale.",
    tip: "Du violet (400 nm) au rouge (800 nm) : l'arc-en-ciel tient entre les deux."
  },
  videos: [ { label: "Réfraction et lentilles", q: "réfraction Snell-Descartes lentille convergente seconde" } ],
  quiz: [
        { type: "qcm", q: "Un rayon frappe le miroir de la salle de sport. L'angle d'incidence se mesure par rapport :", a: ["À la normale", "À la surface", "À l'horizontale", "Au rayon réfléchi"], why: "Perpendiculaire à la surface au point d'incidence.", emoji: "🏋️" },
        { type: "input", q: "Miroir de la salle de sport : angle d'incidence 35°. Angle de réflexion en degrés ?", ok: ["35", "35°"], why: "i = r.", emoji: "🪞" },
        { type: "vf", q: "Au bord du bassin, la lumière passe de l'air à l'eau (en biais) : elle se rapproche de la normale.", ok: true, why: "L'eau a un indice plus grand.", emoji: "🏊" },
        { type: "qcm", q: "L'enseigne au néon du club de tennis brille. Le spectre d'un gaz excité à basse pression est :", a: ["Un spectre de raies d'émission", "Un spectre continu", "Totalement noir", "Toujours blanc"], why: "Les raies identifient l'élément.", emoji: "🌈" },
        { type: "qcm", q: "Objectif d'un photographe au bord du court : un rayon passant par le centre optique d'une lentille mince :", a: ["N'est pas dévié", "Passe toujours par F'", "Est réfléchi", "Ressort parallèle à l'axe"], why: "Propriété de O.", emoji: "📷" },
        { type: "input", q: "Une lentille donne d'une balle de ping-pong (4 cm) une image de 2 cm. Grandissement (valeur absolue) ?", ok: ["0,5", "0.5", "1/2"], why: "γ = 2 / 4 = 0,5.", emoji: "🏓" },
        { type: "order", q: "Couleurs de maillots de tennis : range par longueur d'onde croissante.", items: ["Violet", "Bleu", "Vert", "Jaune", "Rouge"], why: "De 400 nm à 800 nm environ.", emoji: "🎨" },
        { type: "match", q: "Les yeux rivés sur la balle : associe chaque partie de l'œil à son modèle.", pairs: [["Cristallin", "Lentille convergente"], ["Rétine", "Écran"], ["Iris", "Diaphragme"]], why: "Le modèle réduit de l'œil.", emoji: "👁️" }
      ]
},
{ id: "2de-physique-circuits", theme: "Ondes et signaux", title: "Circuits et capteurs", emoji: "🌡️", art: "circuit",
  sheet: {
    hook: "Ta montre de sport lit ton pouls et règle sa luminosité toute seule : des capteurs ont parlé à des circuits.",
    blocks: [
      { h: "Loi des nœuds", t: "La somme des intensités qui **arrivent** à un nœud égale la somme de celles qui **repartent**." },
      { h: "Loi des mailles", t: "La somme algébrique des tensions dans une **maille** est **nulle**. Dans une boucle série, U générateur = somme des U des récepteurs." },
      { h: "Loi d'Ohm", t: "**U = R × I**. La caractéristique d'un résistor est une droite passant par l'origine." },
      { h: "Capteurs", t: "Une grandeur physique (température, lumière) modifie une grandeur électrique : thermistance, photorésistance. On établit une **courbe d'étalonnage**." }
    ],
    example: "Tableau d'affichage du gymnase, à un nœud : 0,5 A arrivent et 0,2 A partent dans une branche ; l'autre porte 0,3 A.",
    keys: ["Nœud : ce qui entre = ce qui sort", "Maille : somme des tensions nulle", "U = R × I"],
    trap: "Oublier de convertir les mA en A dans U = R × I.",
    tip: "Un nœud, c'est un carrefour : aucune voiture ne disparaît."
  },
  videos: [ { label: "Lois des nœuds et des mailles", q: "loi des mailles loi des noeuds seconde physique" } ],
  quiz: [
        { type: "input", q: "Tableau de score de tennis : un nœud reçoit 0,8 A, une branche emporte 0,5 A. L'autre, en A ?", ok: ["0,3", "0.3", "0,3 A", "0.3 A"], why: "0,8 − 0,5 = 0,3 A.", emoji: "🔀" },
        { type: "input", q: "Circuit d'une montre de sport : R = 220 Ω et I = 10 mA. Tension U en V ?", ok: ["2,2", "2.2", "2,2 V"], why: "220 × 0,010 = 2,2 V.", emoji: "⌚" },
        { type: "qcm", q: "Dans le circuit du buzzer de basket, la loi des mailles porte sur :", a: ["Les tensions dans une boucle", "Les intensités à un carrefour", "Les masses des fils", "La longueur des câbles"], why: "La somme algébrique est nulle.", emoji: "🏀", art: "circuit" },
        { type: "vf", q: "La caractéristique d'un résistor du compteur de score passe par l'origine.", ok: true, why: "I = 0 implique U = 0.", emoji: "📈" },
        { type: "match", q: "Capteurs d'un complexe sportif : associe chacun à la grandeur mesurée.", pairs: [["Thermistance", "Température de la piscine"], ["Photorésistance", "Éclairement du court"], ["Microphone", "Son des tribunes"]], why: "Un capteur convertit en signal électrique.", emoji: "📱" },
        { type: "input", q: "Le buzzer d'un match : U = 6 V et I = 0,02 A. Résistance en Ω ?", ok: ["300", "300 Ω"], why: "R = 6 / 0,02 = 300.", emoji: "🔔" },
        { type: "qcm", q: "Radar de service à pile de 9 V, deux résistors en série ; U₁ = 3,5 V. U₂ vaut :", a: ["5,5 V", "12,5 V", "9 V", "3,5 V"], why: "9 − 3,5 = 5,5 V.", emoji: "🎾" },
        { type: "vf", q: "Au bassin, une courbe d'étalonnage permet de retrouver la température à partir d'une mesure électrique.", ok: true, why: "Par exemple la température à partir d'une résistance.", emoji: "🌡️" }
      ]
}
]});
