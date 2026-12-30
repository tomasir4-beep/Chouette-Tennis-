REV.add({
  level: "4e",
  subject: "maths",
  chapters: [
    {
      id: "4e-maths-relatifs", title: "Les nombres relatifs", theme: "Nombres et calculs", emoji: "🌡️", art: "numbers",
      sheet: {
        hook: "Il gèle à -5 °C sur le stade et ton équipe a une différence de buts de -3 : bienvenue chez les relatifs !",
        blocks: [
          { h: "Additionner et soustraire", t: "- **Mêmes signes** : on ajoute et on garde le signe.\n- **Signes différents** : on soustrait et on prend le signe du plus « lourd ».\n- **Soustraire**, c'est ajouter l'**opposé**." },
          { h: "Multiplier et diviser", t: "La règle des signes :\n- même signe → résultat **positif**\n- signes contraires → résultat **négatif**" },
          { h: "Les priorités", t: "D'abord les **parenthèses**, puis **× et ÷**, enfin **+ et −**." }
        ],
        example: "Au tournoi, Lina a 5 points puis perd 2 fois 8 points : 5 − 8 × 2 = 5 − 16 = -11. La multiplication passe en premier !",
        keys: ["(−) × (−) = (+)", "Soustraire = ajouter l'opposé", "× et ÷ avant + et −"],
        trap: "Appliquer la règle des signes à une addition : (-3) + (-4) fait -7, pas +7.",
        tip: "L'ami de mon ami est mon ami (+ × + = +), l'ennemi de mon ennemi est mon ami (− × − = +)."
      },
      videos: [{ label: "Multiplier des nombres relatifs", q: "Yvan Monka multiplication nombres relatifs 4ème" }],
      quiz: [
        { type: "qcm", q: "Le tableau de score du court bugue et affiche (-7) × (-3). Combien vaut ce calcul ?", a: ["21", "-21", "-10", "10"], why: "Deux négatifs multipliés donnent un positif.", emoji: "🎾" },
        { type: "input", q: "Au golf, un score sous zéro est une bonne nouvelle. Jade totalise -24 en 6 parcours. Moyenne : (-24) ÷ 6 = ?", ok: ["-4", "−4"], why: "Signes contraires : résultat négatif.", emoji: "⛳" },
        { type: "input", q: "Différence de jeux de Lina : -5 en juin, -9 en juillet. Au total : (-5) + (-9) = ?", ok: ["-14", "−14"], why: "Mêmes signes : 5 + 9 et on garde le signe −.", emoji: "🎾" },
        { type: "vf", q: "Différence de jeux : Noah a +3, Tom a -4. Leur écart, 3 − (-4), est égal à 7.", ok: true, why: "Soustraire -4, c'est ajouter 4.", emoji: "🔁" },
        { type: "qcm", q: "Jeu vidéo de tennis : Lina a 5 points, puis reçoit 2 malus de 8 points. Calcule : 5 − 8 × 2", a: ["-11", "-6", "11", "26"], why: "8 × 2 = 16 d'abord, puis 5 − 16 = -11.", emoji: "🎮" },
        { type: "vf", q: "Le coach Pio jure que le produit de trois nombres négatifs est positif.", ok: false, why: "Un nombre impair de facteurs négatifs donne un résultat négatif.", emoji: "🦉" },
        { type: "order", q: "Différences de buts de 5 équipes de foot : range-les de la plus petite à la plus grande.", items: ["-12", "-5", "-1", "0", "3"], why: "Plus un négatif est loin de 0, plus il est petit.", emoji: "⚽" },
        { type: "match", q: "Calculs d'avant-match au vestiaire : associe chacun à son résultat.", pairs: [["(-2) × 5", "-10"], ["(-2) − 5", "-7"], ["(-2) + 5", "3"], ["(-2) × (-5)", "10"]], why: "Attention à l'opération avant d'appliquer les signes !", emoji: "🔗" }
      ]
    },
    {
      id: "4e-maths-fractions", title: "Calculer avec les fractions", theme: "Nombres et calculs", emoji: "🍕", art: "fractions",
      sheet: {
        hook: "Après le match, 3 pizzas pour 8 joueurs : les fractions sont tes alliées pour éviter la dispute.",
        blocks: [
          { h: "Additionner", t: "On met d'abord au **même dénominateur**, puis on ajoute les numérateurs.\n- 2/3 + 1/6 = 4/6 + 1/6 = 5/6" },
          { h: "Multiplier", t: "**Numérateurs entre eux**, **dénominateurs entre eux**. Pense à simplifier." },
          { h: "Diviser", t: "Diviser par une fraction, c'est multiplier par son **inverse**.\n- L'inverse de 4/5 est 5/4." }
        ],
        example: "Noah a 2/3 L de boisson et des gourdes de 4/5 L : 2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6 de gourde.",
        keys: ["Même dénominateur pour + et −", "Pas besoin pour ×", "Diviser = multiplier par l'inverse"],
        trap: "Additionner les dénominateurs : 1/2 + 1/3 ne fait pas 2/5 !",
        tip: "Pour diviser : « je garde la première, je change ÷ en ×, je retourne la seconde »."
      },
      videos: [{ label: "Opérations sur les fractions", q: "Yvan Monka opérations sur les fractions 4ème" }],
      quiz: [
        { type: "qcm", q: "Lina travaille son revers 2/3 d'heure, puis son service 1/6 d'heure. Durée totale : 2/3 + 1/6 = ?", a: ["5/6", "3/9", "3/6", "2/18"], why: "2/3 = 4/6, puis 4/6 + 1/6 = 5/6.", emoji: "🎾", art: "fractions" },
        { type: "input", q: "La gourde de Noah est remplie aux 7/8. Pendant le match, il boit 3/8 de la gourde. Reste : 7/8 − 3/8 = ? (fraction simplifiée)", ok: ["1/2", "0,5", "0.5"], why: "4/8 = 1/2.", emoji: "🥤" },
        { type: "qcm", q: "Au club, 3/4 des membres jouent au tennis et 2/5 de ces joueurs font de la compétition. Part des membres : 3/4 × 2/5 = ?", a: ["3/10", "5/9", "15/8", "6/9"], why: "6/20, qui se simplifie en 3/10.", emoji: "🏆" },
        { type: "vf", q: "Tom joue 1/2 h en simple puis 1/3 h en double : cela fait 2/5 h en tout.", ok: false, why: "1/2 + 1/3 = 3/6 + 2/6 = 5/6.", emoji: "⏱️" },
        { type: "input", q: "Au basket, Inès réussit les 3/4 de ses 20 lancers francs. Combien en réussit-elle ?", ok: ["15"], why: "20 ÷ 4 = 5, puis 5 × 3 = 15.", emoji: "🏀" },
        { type: "qcm", q: "Retourne la fraction comme une raquette : quel est l'inverse de 7/3 ?", a: ["3/7", "-7/3", "7/3", "-3/7"], why: "On échange numérateur et dénominateur.", emoji: "🙃" },
        { type: "match", q: "Réussite au service : associe les fractions égales.", pairs: [["1/2", "4/8"], ["2/3", "10/15"], ["3/4", "9/12"], ["1/5", "3/15"]], why: "On multiplie haut et bas par le même nombre.", emoji: "🎾" },
        { type: "order", q: "Balles de break gagnées par 4 joueuses : range ces parts de la plus petite à la plus grande.", items: ["1/4", "1/3", "1/2", "3/4"], why: "En décimal : 0,25 < 0,33 < 0,5 < 0,75.", emoji: "📈" }
      ]
    },
    {
      id: "4e-maths-puissances", title: "Les puissances", theme: "Nombres et calculs", emoji: "🚀", art: "numbers",
      sheet: {
        hook: "Tournoi de tennis à élimination directe : 64 joueurs au départ et seulement 6 tours pour trouver le vainqueur. Merci les puissances !",
        blocks: [
          { h: "La notation", t: "**aⁿ** = a multiplié par lui-même n fois.\n- 2⁵ = 2×2×2×2×2 = 32\n- a⁰ = 1 (si a ≠ 0)" },
          { h: "Puissances de 10", t: "- 10³ = 1000 (3 zéros)\n- 10⁻³ = 0,001 = 1/10³" },
          { h: "Écriture scientifique", t: "**a × 10ⁿ** avec 1 ≤ a < 10.\n- 52 000 = 5,2 × 10⁴" }
        ],
        example: "8 clubs de 16 joueurs : 2³ × 2⁴ = (2×2×2) × (2×2×2×2) = 2⁷ = 128 joueurs.",
        keys: ["aⁿ = n facteurs égaux à a", "10⁻ⁿ = 1/10ⁿ", "En écriture scientifique : un seul chiffre non nul avant la virgule"],
        trap: "Confondre 2³ (= 8) et 2 × 3 (= 6).",
        tip: "Exposant négatif ? Le nombre file à la cave (au dénominateur)."
      },
      videos: [{ label: "Puissances et écriture scientifique", q: "Les Bons Profs puissances de 10 écriture scientifique 4ème" }],
      quiz: [
        { type: "input", q: "Un tournoi de tennis à élimination directe en 5 tours réunit 2⁵ joueurs. Combien sont-ils ?", ok: ["32"], why: "2×2×2×2×2 = 32.", emoji: "🎾" },
        { type: "qcm", q: "La balle ne reste que quelques 10⁻³ s sur les cordes de la raquette. 10⁻³ est égal à :", a: ["0,001", "-1000", "-30", "0,0001"], why: "10⁻³ = 1/1000.", emoji: "⏱️" },
        { type: "qcm", q: "Un grand tournoi imaginaire utilise 52 000 balles. L'écriture scientifique de 52 000 est :", a: ["5,2 × 10⁴", "52 × 10³", "0,52 × 10⁵", "5,2 × 10³"], why: "Le premier facteur doit être entre 1 et 10.", emoji: "🎾" },
        { type: "vf", q: "Un tapis de judo carré de 3 m de côté a une aire de 3², c'est-à-dire 6 m².", ok: false, why: "3² = 3 × 3 = 9.", emoji: "🥋" },
        { type: "qcm", q: "Au tournoi, 2³ clubs envoient chacun 2⁴ joueurs. Nombre de joueurs : 2³ × 2⁴ = ?", a: ["2⁷", "2¹²", "4⁷", "4¹²"], why: "On compte 3 + 4 = 7 facteurs 2.", emoji: "🏆" },
        { type: "input", q: "10⁶ téléspectateurs suivent la finale de tennis. Combien de zéros dans ce nombre écrit en entier ?", ok: ["6", "six"], why: "10⁶ = 1 000 000.", emoji: "📺" },
        { type: "match", q: "Ta montre de sport parle en préfixes : associe chacun à sa puissance de 10.", pairs: [["giga", "10⁹"], ["méga", "10⁶"], ["kilo", "10³"], ["milli", "10⁻³"]], why: "Gigaoctets, kilomètres, millisecondes : tout y est.", emoji: "⌚" },
        { type: "order", q: "Du centième de chrono à la foule d'un stade : range du plus petit au plus grand.", items: ["10⁻²", "10⁰", "10²", "10⁵"], why: "Plus l'exposant est grand, plus la puissance de 10 est grande.", emoji: "🏟️" }
      ]
    },
    {
      id: "4e-maths-litteral", title: "Calcul littéral et équations", theme: "Nombres et calculs", emoji: "🔤", art: "scales",
      sheet: {
        hook: "Des lettres en maths ? Un mystère à résoudre : combien coûte la boîte de balles que coach Pio cache derrière un x ?",
        blocks: [
          { h: "Développer et réduire", t: "**Distributivité** : k(a + b) = ka + kb.\n- 3(x + 4) = 3x + 12\n- **Réduire** : on regroupe les termes semblables." },
          { h: "Factoriser", t: "C'est l'inverse : on met un **facteur commun** devant des parenthèses.\n- 5x + 10 = 5(x + 2)" },
          { h: "Résoudre une équation", t: "Une équation, c'est une **balance** : on fait la même chose des deux côtés jusqu'à isoler x." }
        ],
        example: "Lina paie 4 boîtes de balles avec 7 € de remise, Tom 2 boîtes et un grip à 9 € : même total. 4x − 7 = 2x + 9 → 2x − 7 = 9 → 2x = 16 → x = 8 € la boîte. Vérif : 4×8 − 7 = 25 et 2×8 + 9 = 25. ✔",
        keys: ["k(a+b) = ka + kb", "Même opération des deux côtés", "Toujours vérifier la solution"],
        trap: "Oublier de distribuer au second terme : 3(x + 4) n'est pas 3x + 4.",
        tip: "Le facteur devant la parenthèse est un prof poli : il salue TOUS les élèves à l'intérieur."
      },
      videos: [{ label: "Résoudre une équation", q: "Yvan Monka résoudre une équation 4ème" }, { label: "Développer avec la distributivité", q: "maths et tiques distributivité 4ème" }],
      quiz: [
        { type: "qcm", q: "3 joueurs achètent chacun un tube de balles à x € et un grip à 4 €. Développe : 3(x + 4)", a: ["3x + 12", "3x + 4", "x + 12", "3x + 7"], why: "Le 3 multiplie x et 4.", emoji: "🎾" },
        { type: "input", q: "2 tubes de balles à x € et un cordage à 5 € coûtent 17 € : 2x + 5 = 17. x = ?", ok: ["6"], why: "2x = 12 donc x = 6.", emoji: "⚖️", art: "scales" },
        { type: "qcm", q: "Le sac de tennis est en vrac ! Range aussi ce calcul, réduis : 7x − 2 + 3x + 5", a: ["10x + 3", "13x", "10x + 7", "4x + 3"], why: "7x + 3x = 10x et -2 + 5 = 3.", emoji: "🧹" },
        { type: "qcm", q: "Pour 5 joueurs, la sortie au tournoi coûte en tout 5x + 10 euros. Factorise : 5x + 10", a: ["5(x + 2)", "5(x + 10)", "x(5 + 10)", "15x"], why: "5 est le facteur commun.", emoji: "🚌" },
        { type: "vf", q: "Le maillot mystère de Yanis porte un numéro x tel que x² + 1 = 10 : le 3 convient.", ok: true, why: "3² + 1 = 10.", emoji: "👕" },
        { type: "input", q: "Enquête au club de foot : le numéro de Jade vérifie 4x − 7 = 2x + 9. x = ?", ok: ["8"], why: "2x = 16 donc x = 8.", emoji: "⚽" },
        { type: "vf", q: "Un mini-court mesure x m sur (x − 2) m. Son aire est x(x − 2) = x² − 2.", ok: false, why: "x(x − 2) = x² − 2x.", emoji: "🚨", art: "court" },
        { type: "order", q: "3 bidons à x € et 2 € de consigne coûtent 14 €. Remets la résolution dans l'ordre.", items: ["3x + 2 = 14", "3x = 12", "x = 12 ÷ 3", "x = 4"], why: "On enlève 2, puis on divise par 3.", emoji: "🚴" }
      ]
    },
    {
      id: "4e-maths-proportion", title: "Proportionnalité et pourcentages", theme: "Organisation et gestion de données, fonctions", emoji: "🛒", art: "graph",
      sheet: {
        hook: "-25 % sur la raquette de tes rêves : bonne affaire ou pas ? Sors ta proportionnalité.",
        blocks: [
          { h: "Reconnaître", t: "Deux grandeurs sont **proportionnelles** si on passe de l'une à l'autre en multipliant par le **même coefficient**.\n- Graphique : droite passant par l'**origine**." },
          { h: "Pourcentages", t: "- 20 % de 45 = 20/100 × 45 = 9\n- Réduire de 25 % = multiplier par **0,75**." },
          { h: "Vitesse", t: "**v = d ÷ t**\n- 1 m/s = 3,6 km/h" }
        ],
        example: "3 boîtes de balles coûtent 16,50 €. 1 boîte coûte 5,50 €, donc 5 boîtes coûtent 27,50 €.",
        keys: ["Coefficient unique", "Produit en croix", "d = v × t"],
        trap: "2 h 30 n'est pas 2,30 h mais 2,5 h.",
        tip: "Produit en croix : on multiplie en diagonale, on divise par le solitaire."
      },
      videos: [{ label: "Proportionnalité et pourcentages", q: "Les Bons Profs proportionnalité pourcentages 4ème" }],
      quiz: [
        { type: "input", q: "Inès tente 45 services et en rate 20 %. Combien de services rate-t-elle ?", ok: ["9"], why: "20 % de 45 = 0,2 × 45 = 9.", emoji: "💯" },
        { type: "qcm", q: "Une raquette à 80 € est soldée à -25 %. Quel est son nouveau prix ?", a: ["60 €", "55 €", "75 €", "20 €"], why: "25 % de 80 = 20, et 80 − 20 = 60.", emoji: "🎾" },
        { type: "input", q: "5 grips à 2,50 € pièce coûtent combien, en euros ?", ok: ["12,5", "12,50", "12.5", "12.50"], why: "5 × 2,50 = 12,50.", emoji: "🛍️" },
        { type: "qcm", q: "Le car du club roule à 90 km/h pendant 2 h 30 vers le tournoi. Quelle distance parcourt-il ?", a: ["225 km", "207 km", "180 km", "230 km"], why: "2 h 30 = 2,5 h et 90 × 2,5 = 225.", emoji: "🚌" },
        { type: "qcm", q: "Au tennis de table, Noah frappe une balle à 15 m/s. En km/h, cela fait :", a: ["54 km/h", "15 km/h", "36 km/h", "90 km/h"], why: "15 × 3,6 = 54.", emoji: "🏓" },
        { type: "vf", q: "La taille d'un joueur de basket est proportionnelle à son âge.", ok: false, why: "À 30 ans, on n'est pas deux fois plus grand qu'à 15 ans.", emoji: "🏀" },
        { type: "vf", q: "Balles au même prix l'unité : le graphique prix / nombre montre des points alignés avec l'origine.", ok: true, why: "C'est la signature de la proportionnalité.", emoji: "📈", art: "graph" },
        { type: "match", q: "Boutique du club de tennis : associe la réduction ou la hausse au coefficient.", pairs: [["-10 %", "× 0,9"], ["+10 %", "× 1,1"], ["-50 %", "× 0,5"], ["+50 %", "× 1,5"]], why: "Coefficient = 1 ± taux/100.", emoji: "🏷️" }
      ]
    },
    {
      id: "4e-maths-stats", title: "Statistiques et probabilités", theme: "Organisation et gestion de données, fonctions", emoji: "🎲", art: "dice",
      sheet: {
        hook: "Ta moyenne de paniers par match, ta chance de gagner le tirage au sort avant le premier service : les stats et les probas répondent.",
        blocks: [
          { h: "Moyenne et médiane", t: "- **Moyenne** : somme ÷ nombre de valeurs.\n- **Médiane** : valeur qui partage la série **rangée** en deux groupes égaux.\n- **Étendue** : max − min." },
          { h: "Probabilité", t: "Quand toutes les issues ont la même chance :\n**P = cas favorables ÷ cas possibles**." },
          { h: "Propriétés", t: "- 0 ≤ P ≤ 1\n- L'**événement contraire** a pour probabilité 1 − P." }
        ],
        example: "Paniers marqués en 5 matchs : 7, 9, 10, 15, 19. Moyenne 60 ÷ 5 = 12, médiane 10, étendue 12.",
        keys: ["Ranger avant de chercher la médiane", "Une probabilité est entre 0 et 1", "P(contraire) = 1 − P"],
        trap: "Croire qu'après trois « pile », « face » devient plus probable. La pièce n'a pas de mémoire !",
        tip: "MÉDiane = au MiliEu de la série rangée."
      },
      videos: [{ label: "Probabilités en 4e", q: "Yvan Monka probabilités 4ème" }],
      quiz: [
        { type: "input", q: "Aces de Lina sur 5 matchs : 7, 9, 10, 15 et 19. Quelle est la moyenne ?", ok: ["12"], why: "60 ÷ 5 = 12.", emoji: "🎾" },
        { type: "input", q: "Points de Jade au basket sur 5 matchs : 7, 9, 10, 15 et 19. Médiane ?", ok: ["10"], why: "C'est la 3e valeur sur 5.", emoji: "🏀" },
        { type: "qcm", q: "Aces de Lina sur 5 matchs : 7, 9, 10, 15 et 19. Quelle est l'étendue ?", a: ["12", "19", "10", "26"], why: "19 − 7 = 12.", emoji: "↔️" },
        { type: "qcm", q: "Un panier contient 6 balles numérotées de 1 à 6. Tu en tires une au hasard : probabilité d'avoir plus de 4 ?", a: ["1/3", "1/2", "2/3", "1/6"], why: "Numéros 5 et 6 : 2/6 = 1/3.", emoji: "🎾", art: "tennis" },
        { type: "vf", q: "On tire au hasard un dossard numéroté de 1 à 6 : la probabilité d'un numéro pair est 1/2.", ok: true, why: "2, 4, 6 : 3 cas sur 6.", emoji: "🏃" },
        { type: "vf", q: "La probabilité que Lina gagne son match peut valoir 1,5.", ok: false, why: "Elle est toujours entre 0 et 1.", emoji: "🚨" },
        { type: "qcm", q: "Tennis en plein air : la probabilité de pluie est 0,3. Probabilité qu'il ne pleuve pas ?", a: ["0,7", "0,3", "1,3", "0,5"], why: "1 − 0,3 = 0,7.", emoji: "☔" },
        { type: "match", q: "Balles numérotées de 1 à 6, une tirée au hasard : associe l'événement à sa probabilité.", pairs: [["Tirer le 7", "0"], ["Tirer le 3", "1/6"], ["Numéro impair", "1/2"], ["Moins de 7", "1"]], why: "Impossible = 0, certain = 1.", emoji: "🎯" }
      ]
    },
    {
      id: "4e-maths-pythagore", title: "Le théorème de Pythagore", theme: "Espace et géométrie", emoji: "📐", art: "triangle",
      sheet: {
        hook: "Pour couper en diagonale à travers le terrain de foot et arriver avant tes potes, demande à Pythagore.",
        blocks: [
          { h: "Le théorème", t: "Si ABC est **rectangle en A** :\n**BC² = AB² + AC²**\nBC est l'**hypoténuse**, le plus grand côté, face à l'angle droit." },
          { h: "La réciproque", t: "Si le carré du plus grand côté **égale** la somme des carrés des deux autres, le triangle est rectangle. Sinon, il ne l'est pas." },
          { h: "Racine carrée", t: "Pour retrouver une longueur : **√**.\n- √25 = 5, √100 = 10, √169 = 13" }
        ],
        example: "Yanis court 6 m, tourne à angle droit et court 8 m. Retour en diagonale : BC² = 36 + 64 = 100, donc BC = 10 m.",
        keys: ["Hypoténuse face à l'angle droit", "Calculer un côté : théorème", "Prouver l'angle droit : réciproque"],
        trap: "Additionner pour trouver un petit côté : il faut SOUSTRAIRE (AB² = BC² − AC²).",
        tip: "3, 4, 5 : le trio star des triangles rectangles."
      },
      videos: [{ label: "Le théorème de Pythagore", q: "Yvan Monka théorème de Pythagore 4ème" }],
      quiz: [
        { type: "input", q: "Triangle rectangle tracé sur le court : côtés de l'angle droit 6 m et 8 m. Hypoténuse en m ?", ok: ["10", "10 m"], why: "36 + 64 = 100 et √100 = 10.", emoji: "📐", art: "triangle" },
        { type: "qcm", q: "Trois plots forment un triangle ABC rectangle en B. Quelle égalité est vraie ?", a: ["AC² = AB² + BC²", "AB² = AC² + BC²", "BC² = AB² + AC²", "AC = AB + BC"], why: "L'hypoténuse est face à B : c'est [AC].", emoji: "🚧" },
        { type: "input", q: "Noah sprinte sur l'hypoténuse (13 m) d'un triangle rectangle ; un côté fait 5 m. L'autre côté, en m ?", ok: ["12", "12 m"], why: "169 − 25 = 144 et √144 = 12.", emoji: "🏃" },
        { type: "vf", q: "Sur le court, trois plots espacés de 9 m, 12 m et 15 m forment un triangle rectangle.", ok: true, why: "81 + 144 = 225 = 15².", emoji: "🎾" },
        { type: "vf", q: "Au handball, trois joueurs à 4 m, 5 m et 6 m les uns des autres forment un triangle rectangle.", ok: false, why: "16 + 25 = 41, mais 6² = 36.", emoji: "🤾" },
        { type: "qcm", q: "Rappel du coach Pio avant le match : l'hypoténuse est…", a: ["le côté face à l'angle droit", "le plus petit côté", "un côté de l'angle droit", "la hauteur"], why: "C'est aussi le plus long côté.", emoji: "🦉" },
        { type: "match", q: "Échauffement avant le tennis : associe chaque nombre à sa racine carrée.", pairs: [["49", "7"], ["64", "8"], ["81", "9"], ["144", "12"]], why: "La racine carrée « défait » le carré.", emoji: "🎾" },
        { type: "order", q: "La balle de Jade suit la diagonale [BC] d'un rectangle de 5 m sur 12 m. Remets le calcul de BC dans l'ordre.", items: ["BC² = 5² + 12²", "BC² = 25 + 144", "BC² = 169", "BC = 13"], why: "Carrés, somme, puis racine.", emoji: "🪜" }
      ]
    },
    {
      id: "4e-maths-thales", title: "Thalès, agrandissements et translations", theme: "Espace et géométrie", emoji: "🔺", art: "thales",
      sheet: {
        hook: "Thalès a mesuré une pyramide avec son ombre. Toi, tu peux mesurer le panneau de basket avec la tienne.",
        blocks: [
          { h: "Thalès (triangles emboîtés)", t: "M sur [AB], N sur [AC] et **(MN) // (BC)** :\n**AM/AB = AN/AC = MN/BC**" },
          { h: "Agrandir, réduire", t: "Avec un coefficient **k** :\n- longueurs × k\n- aires × k²\n- les **angles** ne changent pas." },
          { h: "La translation", t: "Un **glissement** : même direction, même sens, même longueur. La figure ne tourne pas et garde ses dimensions." }
        ],
        example: "Schéma tactique de coach Pio, (MN) // (BC) : AM = 3 m, AB = 9 m, AN = 4 m. AM/AB = 1/3, donc AC = 4 × 3 = 12 m.",
        keys: ["Parallèles obligatoires", "Longueurs × k, aires × k²", "La translation conserve longueurs et angles"],
        trap: "Mélanger les rapports : toujours « petit/grand » partout (ou « grand/petit » partout).",
        tip: "Les trois rapports partent du même sommet A : c'est le chef de la bande."
      },
      videos: [{ label: "Thalès en 4e", q: "Yvan Monka théorème de Thalès 4ème" }],
      quiz: [
        { type: "input", q: "Tracé sur le court : (MN) // (BC), AM = 3 m, AB = 9 m, AN = 4 m. AC en m ?", ok: ["12", "12 m"], why: "Le grand triangle est 3 fois plus grand : 4 × 3 = 12.", emoji: "📏", art: "thales" },
        { type: "qcm", q: "Sur le tableau tactique du coach (configuration de Thalès), AM/AB est égal à :", a: ["MN/BC", "BC/MN", "AC/AN", "MB/AB"], why: "Toujours petit triangle sur grand triangle.", emoji: "📋" },
        { type: "vf", q: "Pour tracer les lignes d'un stade, on peut appliquer Thalès même si (MN) n'est pas parallèle à (BC).", ok: false, why: "Le parallélisme est indispensable.", emoji: "🚨" },
        { type: "qcm", q: "On agrandit le plan d'un court avec k = 3. Son aire est multipliée par :", a: ["9", "3", "6", "27"], why: "k² = 9.", emoji: "🔍", art: "court" },
        { type: "input", q: "Sur une affiche, une raquette dessinée de 4 cm est agrandie avec k = 2,5. Nouvelle longueur en cm ?", ok: ["10", "10 cm"], why: "4 × 2,5 = 10.", emoji: "🎾" },
        { type: "vf", q: "Sur la tablette du coach de tennis, faire glisser un joueur (translation) conserve les longueurs.", ok: true, why: "La figure glisse sans se déformer.", emoji: "📱" },
        { type: "vf", q: "En agrandissant le plan d'un stade avec un coefficient k, on multiplie aussi les angles par k.", ok: false, why: "Les angles sont conservés.", emoji: "🏟️" },
        { type: "match", q: "Poster de tennis agrandi avec k = 2 : associe chaque mesure à sa nouvelle valeur.", pairs: [["Longueur 5 cm", "10 cm"], ["Aire 5 cm²", "20 cm²"], ["Angle 50°", "50°"]], why: "Longueurs ×2, aires ×4, angles inchangés.", emoji: "🖼️" }
      ]
    },
    {
      id: "4e-maths-cosinus", title: "Le cosinus d'un angle aigu", theme: "Espace et géométrie", emoji: "⛷️", art: "trigo",
      sheet: {
        hook: "Quelle longueur de rampe pour ton skatepark de rêve ? Le cosinus te répond.",
        blocks: [
          { h: "Vocabulaire", t: "Dans un triangle rectangle, pour un angle aigu :\n- **hypoténuse** : face à l'angle droit\n- **côté adjacent** : touche l'angle (et n'est pas l'hypoténuse)" },
          { h: "La formule", t: "**cos(angle) = côté adjacent ÷ hypoténuse**\nLe résultat est toujours entre 0 et 1." },
          { h: "Calculatrice", t: "Mode **degrés** ! Pour retrouver l'angle : touche **cos⁻¹** (ou Arccos)." }
        ],
        example: "Mur d'escalade : une corde tendue de 10 m fait 60° avec le sol. Distance au pied du mur = 10 × cos(60°) = 10 × 0,5 = 5 m.",
        keys: ["cos = adjacent / hypoténuse", "cos(60°) = 0,5", "Uniquement dans un triangle rectangle"],
        trap: "Calculatrice en radians : résultats bizarres garantis.",
        tip: "CAH : Cosinus = Adjacent / Hypoténuse."
      },
      videos: [{ label: "Le cosinus", q: "Yvan Monka cosinus 4ème" }],
      quiz: [
        { type: "qcm", q: "Avant de dessiner sa rampe de skate, Tom révise : le cosinus d'un angle aigu est égal à :", a: ["adjacent / hypoténuse", "opposé / hypoténuse", "hypoténuse / adjacent", "opposé / adjacent"], why: "C'est CAH.", emoji: "🛹", art: "trigo" },
        { type: "input", q: "Le coach Pio fait réciter avant le match de tennis : cos(60°) = ?", ok: ["0,5", "0.5", "1/2"], why: "Une valeur à connaître.", emoji: "🦉" },
        { type: "input", q: "Maquette de rampe de skate : hypoténuse 10 cm, angle 60°. Côté adjacent en cm ?", ok: ["5", "5 cm"], why: "10 × 0,5 = 5.", emoji: "📐" },
        { type: "qcm", q: "Sur le schéma d'un lob : côté adjacent 4 cm, angle 60°. Longueur de l'hypoténuse ?", a: ["8 cm", "2 cm", "4 cm", "6 cm"], why: "4 ÷ 0,5 = 8.", emoji: "🎾" },
        { type: "vf", q: "Noah trouve un cosinus égal à 2 pour l'angle aigu de son lob : c'est possible.", ok: false, why: "Le côté adjacent est plus court que l'hypoténuse.", emoji: "🚨" },
        { type: "qcm", q: "Sur le schéma d'une volée : côté adjacent 3 m, hypoténuse 5 m. cos de l'angle ?", a: ["0,6", "0,8", "0,75", "1,67"], why: "3 ÷ 5 = 0,6.", emoji: "🎾" },
        { type: "vf", q: "Pour retrouver l'angle d'un service à partir de son cosinus, on utilise la touche cos⁻¹.", ok: true, why: "Arccos fait le chemin inverse.", emoji: "📱" },
        { type: "order", q: "Calculer une longueur au sol près de la rampe : remets les étapes dans l'ordre.", items: ["Vérifier l'angle droit", "Écrire cos = adjacent / hypoténuse", "Remplacer par les valeurs", "Calculer le côté"], why: "Une rédaction propre rapporte des points.", emoji: "🪜" }
      ]
    },
    {
      id: "4e-maths-espace", title: "Pyramides, cônes et volumes", theme: "Grandeurs et mesures", emoji: "🍦", art: "cube",
      sheet: {
        hook: "Combien de boisson dans un gobelet en cône au ravitaillement, ou de sable dans un plot d'entraînement ? Place aux volumes !",
        blocks: [
          { h: "Les solides", t: "- **Pyramide** : une base polygonale et des faces triangulaires qui se rejoignent au sommet.\n- **Cône** : une base en disque et un sommet." },
          { h: "Volume", t: "**V = aire de la base × hauteur ÷ 3**\nPour le cône : V = π × r² × h ÷ 3." },
          { h: "Les unités", t: "- 1 L = 1 dm³\n- 1 m³ = 1000 L\n- 1 mL = 1 cm³" }
        ],
        example: "Le trophée du tournoi est une pyramide à base carrée : côté 5 cm, hauteur 9 cm. V = 25 × 9 ÷ 3 = 75 cm³.",
        keys: ["Ne pas oublier ÷ 3", "Hauteur perpendiculaire à la base", "1 L = 1 dm³"],
        trap: "Prendre une arête penchée à la place de la hauteur.",
        tip: "Trois cornets pleins remplissent un verre cylindrique de même base et même hauteur."
      },
      videos: [{ label: "Volume de la pyramide et du cône", q: "maths et tiques volume pyramide cône 4ème" }],
      quiz: [
        { type: "input", q: "Un trophée de tennis est une pyramide : aire de base 36 cm², hauteur 10 cm. Volume en cm³ ?", ok: ["120", "120 cm³", "120 cm3"], why: "36 × 10 ÷ 3 = 120.", emoji: "🏆", art: "trophy" },
        { type: "qcm", q: "Au bord du court, un gobelet en cône : rayon 3 cm, hauteur 4 cm. Quel est son volume ?", a: ["12π cm³", "36π cm³", "4π cm³", "48π cm³"], why: "π × 9 × 4 ÷ 3 = 12π.", emoji: "🥤" },
        { type: "vf", q: "La gourde de Lina contient 1 litre d'eau, c'est-à-dire 1 dm³.", ok: true, why: "Un cube de 10 cm de côté contient 1 L.", emoji: "💧" },
        { type: "input", q: "Dans la piscine du club, combien de litres y a-t-il dans 1 m³ d'eau ?", ok: ["1000", "1 000", "1000 L", "1 000 L"], why: "1 m³ = 1000 dm³.", emoji: "🏊" },
        { type: "qcm", q: "Le coach dessine un cône de marquage. En géométrie, la base d'un cône est :", a: ["un disque", "un triangle", "un carré", "un rectangle"], why: "C'est le rond sur lequel il tient.", emoji: "🚧" },
        { type: "vf", q: "Un trophée en pyramide a le même volume qu'un prisme de même base et même hauteur.", ok: false, why: "Elle en a le tiers.", emoji: "🚨" },
        { type: "qcm", q: "Le trophée du tournoi est une pyramide à base carrée. Combien de faces a-t-il en tout ?", a: ["5", "4", "6", "8"], why: "La base carrée + 4 triangles.", emoji: "🎾" },
        { type: "match", q: "Matériel de sport : associe le solide à sa formule de volume.", pairs: [["Cube de côté c (boîte)", "c³"], ["Pavé droit (bassin)", "L × l × h"], ["Cylindre (tube de balles)", "π × r² × h"], ["Cône (plot)", "π × r² × h ÷ 3"]], why: "Le cône est le tiers du cylindre.", emoji: "📦" }
      ]
    }
  ]
});
REV.add({
  level: "3e",
  subject: "maths",
  chapters: [
    {
      id: "3e-maths-arithmetique", title: "Arithmétique et nombres premiers", theme: "Nombres et calculs", emoji: "🔢", art: "numbers",
      sheet: {
        hook: "13 joueurs, et pas moyen de faire plusieurs équipes égales sans que chacun joue seul : 13 est premier. Ces nombres protègent aussi tes paiements en ligne !",
        blocks: [
          { h: "Diviseurs et multiples", t: "Critères de divisibilité :\n- par **2** : chiffre des unités pair\n- par **5** : finit par 0 ou 5\n- par **3** (ou **9**) : somme des chiffres divisible par 3 (ou 9)" },
          { h: "Nombres premiers", t: "Exactement **deux diviseurs** : 1 et lui-même.\n2, 3, 5, 7, 11, 13, 17, 19, 23, 29…" },
          { h: "Décomposition", t: "Tout entier ≥ 2 s'écrit comme un **produit de facteurs premiers**, pratique pour simplifier des fractions." }
        ],
        example: "Lina a gagné 84 de ses 126 matchs : 84 = 2² × 3 × 7 et 126 = 2 × 3² × 7. Facteur commun 2×3×7 = 42, donc 84/126 = 2/3.",
        keys: ["1 n'est pas premier", "2 est le seul premier pair", "Fraction irréductible : plus de facteur commun"],
        trap: "Croire que tous les impairs sont premiers : 91 = 7 × 13.",
        tip: "Premier = nombre « solitaire » : il ne se partage qu'avec 1 et lui-même."
      },
      videos: [{ label: "Décomposer en facteurs premiers", q: "Yvan Monka nombres premiers décomposition 3ème" }],
      quiz: [
        { type: "vf", q: "Tom affirme que le dossard n° 1 de la course porte un nombre premier : 1 est premier.", ok: false, why: "Il n'a qu'un seul diviseur.", emoji: "1️⃣" },
        { type: "qcm", q: "Parmi ces dossards de course, lequel porte un nombre premier ?", a: ["29", "27", "21", "91"], why: "27 = 3³, 21 = 3×7, 91 = 7×13.", emoji: "🏃" },
        { type: "qcm", q: "Le club de tennis range 84 balles en paquets. Décompose 84 en facteurs premiers.", a: ["2² × 3 × 7", "4 × 21", "2 × 3 × 14", "2² × 21"], why: "Tous les facteurs doivent être premiers.", emoji: "🎾" },
        { type: "input", q: "Noah réussit 84 services sur 126. Simplifie au maximum la fraction 84/126.", ok: ["2/3"], why: "On divise par 42.", emoji: "✂️" },
        { type: "vf", q: "On peut répartir 738 coureurs en groupes de 9 sans reste : 738 est divisible par 9.", ok: true, why: "7 + 3 + 8 = 18, divisible par 9.", emoji: "✅" },
        { type: "input", q: "Jeu, set et maths : quel est le plus petit nombre premier ?", ok: ["2", "deux"], why: "Et c'est le seul pair.", emoji: "🎾" },
        { type: "match", q: "Équipes de 12, 18, 20 et 30 sportifs : associe chaque effectif à sa décomposition.", pairs: [["12", "2² × 3"], ["18", "2 × 3²"], ["20", "2² × 5"], ["30", "2 × 3 × 5"]], why: "Recalcule les produits pour vérifier.", emoji: "🏐" },
        { type: "order", q: "Ces numéros de courts sont tous premiers : range-les du plus petit au plus grand.", items: ["7", "11", "13", "17", "19"], why: "Aucun n'a d'autre diviseur que 1 et lui-même.", emoji: "🏁" }
      ]
    },
    {
      id: "3e-maths-litteral", title: "Développer et factoriser", theme: "Nombres et calculs", emoji: "🧩", art: "gears",
      sheet: {
        hook: "Bluffe ton équipe : calcule 101 × 99 de tête avant que la balle ne retombe, grâce à une identité remarquable.",
        blocks: [
          { h: "Double distributivité", t: "**(a + b)(c + d) = ac + ad + bc + bd**" },
          { h: "Identité remarquable", t: "**(a + b)(a − b) = a² − b²**\nDans un sens on développe, dans l'autre on factorise." },
          { h: "Facteur commun", t: "- 6x + 9 = **3**(2x + 3)\n- x² + 5x = **x**(x + 5)" }
        ],
        example: "Tribune de 101 rangées de 99 sièges : 101 × 99 = (100 + 1)(100 − 1) = 10 000 − 1 = 9999 places.",
        keys: ["4 produits pour la double distributivité", "a² − b² = (a+b)(a−b)", "Vérifier en testant une valeur de x"],
        trap: "Oublier les signes : (x − 3)(x + 2) donne −6 à la fin, pas +6.",
        tip: "Dessine des « arcs » d'une parenthèse à l'autre : 4 arcs, 4 produits."
      },
      videos: [{ label: "Identité a² − b²", q: "Yvan Monka identité remarquable a²-b² 3ème" }],
      quiz: [
        { type: "qcm", q: "Un terrain carré de côté x est agrandi : (x + 3) sur (x + 5). Développe (x + 3)(x + 5).", a: ["x² + 8x + 15", "x² + 15", "x² + 8x + 8", "2x + 8"], why: "x² + 5x + 3x + 15.", emoji: "🎾", art: "court" },
        { type: "qcm", q: "Dans un tapis carré de côté x, on découpe un carré de côté 5. Factorise l'aire restante : x² − 25", a: ["(x − 5)(x + 5)", "(x − 5)(x − 5)", "x(x − 25)", "(x − 25)(x + 1)"], why: "a² − b² avec b = 5.", emoji: "🥋" },
        { type: "input", q: "Un grand tournoi vend 101 carnets de 99 billets. Calcule de tête 101 × 99.", ok: ["9999", "9 999"], why: "100² − 1².", emoji: "🏟️" },
        { type: "qcm", q: "Un mur d'escalade mesure (2x − 1) m sur (x + 4) m. Développe (2x − 1)(x + 4).", a: ["2x² + 7x − 4", "2x² + 9x − 4", "2x² − 4", "2x² + 7x + 4"], why: "2x² + 8x − x − 4.", emoji: "🧗" },
        { type: "vf", q: "3 groupes de tennis de 2x + 3 joueurs réunissent 6x + 9 joueurs : 6x + 9 = 3(2x + 3).", ok: true, why: "3 × 2x = 6x et 3 × 3 = 9.", emoji: "✅" },
        { type: "vf", q: "Sur sa feuille d'arbitrage, Noah écrit : (x + 2)(x − 2) = x² + 4.", ok: false, why: "C'est x² − 4.", emoji: "🚨" },
        { type: "match", q: "Double : chaque forme factorisée a sa partenaire développée. Associe-les.", pairs: [["x(x + 3)", "x² + 3x"], ["(x − 3)(x + 3)", "x² − 9"], ["3(x + 3)", "3x + 9"], ["(x + 1)(x + 3)", "x² + 4x + 3"]], why: "Développe chaque expression.", emoji: "🎾" },
        { type: "input", q: "Dans ton jeu de tennis vidéo, le score vaut x² + 5x. Combien pour x = 2 ?", ok: ["14"], why: "4 + 10 = 14.", emoji: "🎮" }
      ]
    },
    {
      id: "3e-maths-equations", title: "Les équations", theme: "Nombres et calculs", emoji: "⚖️", art: "scales",
      sheet: {
        hook: "Combien de paniers à 3 points dans le score de ton équipe ? Mène l'enquête avec une équation.",
        blocks: [
          { h: "Premier degré", t: "On regroupe les x d'un côté, les nombres de l'autre, puis on divise." },
          { h: "Produit nul", t: "**A × B = 0** signifie **A = 0 ou B = 0**.\n- (x − 2)(x + 5) = 0 → x = 2 ou x = −5" },
          { h: "x² = a", t: "- a > 0 : deux solutions, **√a** et **−√a**\n- a = 0 : une solution, 0\n- a < 0 : **aucune** solution" }
        ],
        example: "Problème : 3 places de match + 4 € de goûter = 28 €. 3x + 4 = 28 → x = 8 € la place.",
        keys: ["Choisir l'inconnue et l'écrire", "Produit nul : un facteur est nul", "x² = 49 → 7 ou −7"],
        trap: "Oublier la solution négative de x² = 49.",
        tip: "Mise en équation : « Je choisis, je traduis, je résous, je réponds. »"
      },
      videos: [{ label: "Équation produit nul", q: "Yvan Monka équation produit nul 3ème" }],
      quiz: [
        { type: "input", q: "5 tubes de balles à x € plus 2 € valent 2 tubes plus 14 € : 5x + 2 = 2x + 14. x = ?", ok: ["4"], why: "3x = 12.", emoji: "⚖️", art: "scales" },
        { type: "qcm", q: "Tirs au but d'algèbre : quelles sont les solutions de (x − 2)(x + 5) = 0 ?", a: ["2 et -5", "-2 et 5", "2 et 5", "-2 et -5"], why: "Chaque facteur peut être nul.", emoji: "⚽" },
        { type: "qcm", q: "Question piège après l'entraînement : quelles sont les solutions de x² = 49 ?", a: ["7 et -7", "7 seulement", "24,5", "aucune"], why: "(−7)² vaut aussi 49.", emoji: "🎾" },
        { type: "vf", q: "Au tableau du club-house, Tom écrit : « l'équation x² = -4 a deux solutions ».", ok: false, why: "Un carré n'est jamais négatif.", emoji: "🚨" },
        { type: "input", q: "3 places pour un match de tennis et 4 € de boisson coûtent 28 €. Prix d'une place en euros ?", ok: ["8", "8€", "8 €"], why: "3x + 4 = 28 donne x = 8.", emoji: "🎟️" },
        { type: "vf", q: "L'équipe de Jade a une différence de buts de -1. Ce nombre est solution de 2x + 7 = 5.", ok: true, why: "2×(−1) + 7 = 5.", emoji: "🔎" },
        { type: "match", q: "Gammes de fond de court : associe chaque équation à sa solution.", pairs: [["x + 7 = 3", "-4"], ["3x = 12", "4"], ["x/2 = 6", "12"], ["x − 5 = 1", "6"]], why: "Fais l'opération inverse.", emoji: "🎾" },
        { type: "order", q: "Trouver le prix d'un maillot avec une équation : remets la méthode dans l'ordre.", items: ["Choisir l'inconnue", "Écrire l'équation", "Résoudre", "Vérifier et conclure"], why: "Une méthode qui marche au brevet.", emoji: "👕" }
      ]
    },
    {
      id: "3e-maths-fonctions", title: "Fonctions linéaires et affines", theme: "Organisation et gestion de données, fonctions", emoji: "📈", art: "graph",
      sheet: {
        hook: "Une fonction, c'est un bon relanceur : tu lui envoies un nombre, il t'en renvoie un autre.",
        blocks: [
          { h: "Vocabulaire", t: "f(4) = 10 : **10 est l'image** de 4, et **4 est un antécédent** de 10." },
          { h: "Linéaire et affine", t: "- **Linéaire** : f(x) = ax (proportionnalité, droite passant par l'origine)\n- **Affine** : f(x) = ax + b (droite)" },
          { h: "Lire la droite", t: "- **a** : coefficient directeur (la pente)\n- **b** : ordonnée à l'origine (là où la droite coupe l'axe vertical)" }
        ],
        example: "Jade marque 3 points par victoire, avec 2 points de pénalité : après x victoires, f(x) = 3x − 2. f(4) = 10. Antécédent de 13 : 3x − 2 = 13 → x = 5.",
        keys: ["Une seule image par nombre", "Affine = droite", "+20 % ↔ fonction x → 1,2x"],
        trap: "Confondre image et antécédent.",
        tip: "L'antécédent est AVANT (à l'entrée), l'image est APRÈS (à la sortie)."
      },
      videos: [{ label: "Fonctions affines", q: "Yvan Monka fonction affine linéaire 3ème" }],
      quiz: [
        { type: "input", q: "Jeu du coach : x paniers à 3 points, moins 2 points de pénalité, soit f(x) = 3x − 2. f(4) = ?", ok: ["10"], why: "12 − 2 = 10.", emoji: "🏀" },
        { type: "input", q: "Au jeu du coach, x paniers rapportent f(x) = 3x − 2 points. Quel est l'antécédent de 13 ?", ok: ["5"], why: "3x = 15.", emoji: "⏪" },
        { type: "qcm", q: "Au club de tennis, un tarif « linéaire » n'a pas de frais fixes. Quelle fonction est linéaire ?", a: ["f(x) = 4x", "f(x) = 4x + 1", "f(x) = x²", "f(x) = 4/x"], why: "Forme ax, sans terme constant.", emoji: "🎾" },
        { type: "qcm", q: "Points de Lina à l'entraînement : une droite passe par (0 ; 1) et (2 ; 7). Son coefficient directeur ?", a: ["3", "6", "1", "1/3"], why: "(7 − 1) ÷ (2 − 0) = 3.", emoji: "📈", art: "graph" },
        { type: "vf", q: "La représentation d'une fonction linéaire (comme la distance d'un coureur à allure constante) passe par l'origine.", ok: true, why: "f(0) = a × 0 = 0.", emoji: "🏃" },
        { type: "qcm", q: "La licence de tennis augmente de 20 %. Cela revient à appliquer :", a: ["x → 1,2x", "x → 0,2x", "x → x + 20", "x → 20x"], why: "1 + 20/100 = 1,2.", emoji: "💶" },
        { type: "vf", q: "Tom lit f(2) = 5 sur le tableau du court et conclut : « 2 est l'image de 5 ».", ok: false, why: "5 est l'image de 2.", emoji: "🚨" },
        { type: "match", q: "Bonus d'entraînement au tennis : f(x) = 2x + 3. Associe.", pairs: [["f(0)", "3"], ["f(1)", "5"], ["f(-1)", "1"], ["f(5)", "13"]], why: "On remplace x par le nombre.", emoji: "🎾" }
      ]
    },
    {
      id: "3e-maths-stats", title: "Statistiques", theme: "Organisation et gestion de données, fonctions", emoji: "📊", art: "stats",
      sheet: {
        hook: "Un seul match interminable fait grimper la durée moyenne du tournoi : la moyenne ment parfois, la médiane balance la vérité.",
        blocks: [
          { h: "Positions", t: "- **Moyenne** (pondérée : on multiplie par les effectifs ou coefficients)\n- **Médiane** : milieu de la série rangée" },
          { h: "Médiane paire ou impaire", t: "Effectif impair : la valeur du milieu. Effectif pair : on prend la moyenne des **deux valeurs centrales**." },
          { h: "Dispersion et fréquence", t: "- **Étendue** = max − min\n- **Fréquence** = effectif ÷ effectif total" }
        ],
        example: "En EPS, Tom a 10 en natation (coef 1) et 16 en tennis (coef 2) : (10 + 2×16) ÷ 3 = 14.",
        keys: ["Ranger la série d'abord", "Diviser par la somme des coefficients", "La médiane résiste aux valeurs extrêmes"],
        trap: "Diviser par le nombre de notes au lieu de la somme des coefficients.",
        tip: "La médiane, c'est le terre-plein au milieu de l'autoroute : moitié de chaque côté."
      },
      videos: [{ label: "Moyenne, médiane, étendue", q: "Les Bons Profs statistiques moyenne médiane 3ème" }],
      quiz: [
        { type: "input", q: "Note d'EPS : 10 en course (coef 1) et 16 au tennis (coef 2). Quelle moyenne ?", ok: ["14"], why: "42 ÷ 3 = 14.", emoji: "📝" },
        { type: "qcm", q: "Aces d'Inès en 10 matchs : 3, 5, 6, 8, 9, 11, 12, 14, 15, 17. Quelle est la médiane ?", a: ["10", "9", "11", "8"], why: "Moyenne des 5e et 6e valeurs : (9 + 11) ÷ 2.", emoji: "🎾" },
        { type: "input", q: "Aces d'Inès : 3, 5, 6, 8, 9, 11, 12, 14, 15, 17. Quelle est l'étendue ?", ok: ["14"], why: "17 − 3 = 14.", emoji: "↔️" },
        { type: "qcm", q: "6 licenciés sur 24 viennent au club à vélo. Quelle est la fréquence ?", a: ["25 %", "6 %", "24 %", "40 %"], why: "6 ÷ 24 = 0,25.", emoji: "🚲" },
        { type: "vf", q: "Pour les temps d'une classe au 100 m, la médiane est toujours égale à la moyenne.", ok: false, why: "Elles peuvent être très différentes.", emoji: "⏱️" },
        { type: "vf", q: "Un seul match avec énormément de points peut beaucoup faire monter la moyenne de Jade.", ok: true, why: "La médiane, elle, bouge peu.", emoji: "🚀" },
        { type: "match", q: "Aces de Tom sur 3 matchs : 2, 4 et 9. Associe.", pairs: [["Moyenne", "5"], ["Médiane", "4"], ["Étendue", "7"], ["Effectif", "3"]], why: "15 ÷ 3 = 5 ; milieu 4 ; 9 − 2 = 7.", emoji: "🎾" },
        { type: "order", q: "Trouver le temps médian d'une course de natation : remets les étapes dans l'ordre.", items: ["Ranger les valeurs", "Compter les valeurs rangées", "Repérer le milieu", "Lire la médiane"], why: "Sans tri, pas de médiane !", emoji: "🏊" }
      ]
    },
    {
      id: "3e-maths-probabilites", title: "Probabilités", theme: "Organisation et gestion de données, fonctions", emoji: "🃏", art: "dice",
      sheet: {
        hook: "Tirage au sort à la raquette : quelle chance de le gagner deux matchs de suite ? Le hasard se calcule.",
        blocks: [
          { h: "Équiprobabilité", t: "**P = nombre d'issues favorables ÷ nombre total d'issues**." },
          { h: "Deux épreuves", t: "On fait un **arbre** ou un **tableau** pour lister tous les cas. Deux pièces : PP, PF, FP, FF." },
          { h: "Contraire et fréquence", t: "- P(non A) = 1 − P(A)\n- Sur un très grand nombre d'essais, la **fréquence** se rapproche de la probabilité." }
        ],
        example: "Panier d'entraînement : 3 balles rouges, 5 jaunes, 2 vertes. P(rouge) = 3/10. P(non jaune) = 1 − 5/10 = 1/2.",
        keys: ["0 ≤ P ≤ 1", "Total des probabilités des issues = 1", "Arbre pour deux épreuves"],
        trap: "Avec deux pièces, « un pile et un face » a 2 cas sur 4, pas 1 sur 3.",
        tip: "Favorable en haut, possible en bas : « les élus sur la foule »."
      },
      videos: [{ label: "Probabilités au brevet", q: "Yvan Monka probabilités 3ème" }],
      quiz: [
        { type: "qcm", q: "Panier du coach : 3 balles rouges, 5 bleues, 2 vertes. Tu en prends une au hasard. P(rouge) ?", a: ["3/10", "3/7", "1/3", "3/5"], why: "3 balles sur 10.", emoji: "🔴" },
        { type: "input", q: "Même panier (3 balles rouges, 5 bleues, 2 vertes). P(non bleue) ?", ok: ["1/2", "0,5", "0.5", "5/10", "50%", "50 %"], why: "5 balles non bleues sur 10.", emoji: "🔵" },
        { type: "qcm", q: "Avant deux matchs, l'arbitre lance une pièce à chaque fois. P(deux fois pile) ?", a: ["1/4", "1/2", "1/3", "2/3"], why: "Un cas sur quatre : PP.", emoji: "🪙" },
        { type: "qcm", q: "Deux tirages au sort à pile ou face avant deux matchs : P(un pile et un face) ?", a: ["1/2", "1/3", "1/4", "3/4"], why: "PF et FP : 2 cas sur 4.", emoji: "🎾" },
        { type: "qcm", q: "Pas un ace au service, un as aux cartes ! Jeu de 32 cartes : P(tirer un as) ?", a: ["1/8", "1/32", "1/4", "1/13"], why: "4 as sur 32 cartes.", emoji: "🃏" },
        { type: "vf", q: "Après cinq « face » au tirage au sort, « pile » devient plus probable au match suivant.", ok: false, why: "La pièce n'a pas de mémoire.", emoji: "🧠" },
        { type: "vf", q: "On tire un dossard numéroté de 1 à 10 : « moins de 11 » est certain, sa probabilité vaut 1.", ok: true, why: "Il se réalise à coup sûr.", emoji: "💯" },
        { type: "input", q: "A : « Lina gagne sa balle de break ». P(A) = 0,35. P(non A) = ?", ok: ["0,65", "0.65", "65/100", "65%", "65 %"], why: "1 − 0,35.", emoji: "🎾" }
      ]
    },
    {
      id: "3e-maths-thales", title: "Thalès et sa réciproque", theme: "Espace et géométrie", emoji: "🔺", art: "thales",
      sheet: {
        hook: "Mesurer un poteau de rugby sans grimper dessus ? Thalès s'en charge avec une ombre et une raquette.",
        blocks: [
          { h: "Le théorème", t: "(BM) et (CN) sécantes en A, (MN) // (BC) :\n**AM/AB = AN/AC = MN/BC**\nValable en triangles emboîtés ou en **papillon**." },
          { h: "La réciproque", t: "Si **AM/AB = AN/AC** et les points sont alignés dans le **même ordre**, alors (MN) // (BC)." },
          { h: "La contraposée", t: "Si les rapports sont **différents**, les droites ne sont **pas** parallèles." }
        ],
        example: "Sur le terrain, (MN) // (BC) : AM = 4 m, AB = 10 m, BC = 15 m. Alors MN/15 = 4/10, donc MN = 6 m.",
        keys: ["Citer les droites sécantes et parallèles", "Comparer les rapports séparément", "Ordre des points pour la réciproque"],
        trap: "Utiliser MB à la place de AB dans les rapports.",
        tip: "Tout part de A : dans AM/AB et AN/AC, chaque longueur commence au sommet commun."
      },
      videos: [{ label: "Thalès et réciproque", q: "Yvan Monka réciproque de Thalès 3ème" }],
      quiz: [
        { type: "input", q: "Plan du club de tennis : (MN) // (BC), AM = 4 m, AB = 10 m, BC = 15 m. MN en m ?", ok: ["6", "6 m"], why: "15 × 4 ÷ 10 = 6.", emoji: "📏", art: "thales" },
        { type: "vf", q: "Plots du coach : AM/AB = 2/5 et AN/AC = 3/7,5 (points dans le même ordre). Alors (MN) // (BC).", ok: true, why: "3/7,5 = 0,4 = 2/5.", emoji: "🚧" },
        { type: "qcm", q: "Pour prouver que deux droites tracées sur un court sont parallèles, on utilise :", a: ["la réciproque de Thalès", "le théorème de Pythagore", "le cosinus", "la médiane"], why: "La réciproque conclut au parallélisme.", emoji: "🛤️" },
        { type: "vf", q: "Il n'y a pas qu'en natation : Thalès s'applique aussi à la configuration « papillon ».", ok: true, why: "M et N sont de l'autre côté de A.", emoji: "🦋" },
        { type: "input", q: "Un piquet de 1 m fait 2 m d'ombre. Au même moment, le mur d'escalade en fait 12 m. Sa hauteur en m ?", ok: ["6", "6m", "6 m"], why: "L'ombre est le double de la hauteur.", emoji: "🧗" },
        { type: "qcm", q: "Schéma tactique du coach de tennis, avec (MN) // (BC) : AM = 3, AB = 12, AC = 8. AN = ?", a: ["2", "4", "6", "32"], why: "AM/AB = 1/4 donc AN = 8/4.", emoji: "📋" },
        { type: "vf", q: "Terrain en configuration de Thalès : si AM/AB ≠ AN/AC, alors (MN) et (BC) sont parallèles.", ok: false, why: "Au contraire, elles ne le sont pas.", emoji: "🚨" },
        { type: "order", q: "Match retour contre Thalès : remets la rédaction dans l'ordre.", items: ["Citer les droites sécantes et les parallèles", "Nommer le théorème de Thalès", "Écrire les trois rapports", "Calculer la longueur"], why: "La méthode attendue au brevet.", emoji: "🪜" }
      ]
    },
    {
      id: "3e-maths-trigo", title: "La trigonométrie", theme: "Espace et géométrie", emoji: "🛫", art: "trigo",
      sheet: {
        hook: "Sous quel angle tirer pour marquer ? La trigo aide les ingénieurs, les pilotes et les créateurs de jeux vidéo.",
        blocks: [
          { h: "SOH CAH TOA", t: "- **sin** = opposé / hypoténuse\n- **cos** = adjacent / hypoténuse\n- **tan** = opposé / adjacent" },
          { h: "Calculer une longueur", t: "On choisit le rapport qui contient le côté **connu** et le côté **cherché**." },
          { h: "Calculer un angle", t: "Touches **sin⁻¹**, **cos⁻¹**, **tan⁻¹**, calculatrice en **degrés**." }
        ],
        example: "En BMX, une pente de 12 m inclinée à 30° : dénivelé = côté opposé = 12 × sin(30°) = 6 m.",
        keys: ["Triangle rectangle obligatoire", "sin et cos entre 0 et 1", "Repérer opposé et adjacent selon l'angle"],
        trap: "Le côté opposé à un angle devient adjacent pour l'autre angle aigu.",
        tip: "« SOH CAH TOA » : répète-le comme un refrain."
      },
      videos: [{ label: "Sinus, cosinus, tangente", q: "Yvan Monka trigonométrie 3ème" }],
      quiz: [
        { type: "qcm", q: "Avant de calculer l'angle de son lob, Lina révise : tan(angle) = ?", a: ["opposé / adjacent", "adjacent / opposé", "opposé / hypoténuse", "adjacent / hypoténuse"], why: "C'est TOA.", emoji: "🧠", art: "trigo" },
        { type: "input", q: "Tremplin de ski long de 12 m (hypoténuse), incliné à 30°. Dénivelé (côté opposé) en m ? (sin 30° = 0,5)", ok: ["6", "6 m"], why: "12 × 0,5 = 6.", emoji: "⛷️" },
        { type: "input", q: "À l'entraînement, Noah vise un angle de 45° pour son lob : tan(45°) = ?", ok: ["1"], why: "Triangle rectangle isocèle : opposé = adjacent.", emoji: "🎾" },
        { type: "qcm", q: "Sur le court, un triangle rectangle de côtés 3, 4, 5 m. Sinus de l'angle opposé au côté de 3 m ?", a: ["0,6", "0,8", "0,75", "1,25"], why: "3 ÷ 5 = 0,6.", emoji: "🚧" },
        { type: "qcm", q: "Avec l'angle et la distance au panneau (adjacent), pour trouver sa hauteur (opposé) on utilise :", a: ["la tangente", "le sinus", "le cosinus", "Thalès"], why: "La tangente relie directement ces deux côtés.", emoji: "🏀" },
        { type: "vf", q: "Même pour l'angle d'un smash, le sinus d'un angle aigu est toujours inférieur à 1.", ok: true, why: "L'hypoténuse est le plus grand côté.", emoji: "✅" },
        { type: "vf", q: "Sur un mur d'escalade très raide, la tangente d'un angle aigu ne peut jamais dépasser 1.", ok: false, why: "tan(60°) ≈ 1,73.", emoji: "🧗" },
        { type: "match", q: "SOH CAH TOA, le cri de l'équipe avant le match : associe.", pairs: [["sin", "opposé / hypoténuse"], ["cos", "adjacent / hypoténuse"], ["tan", "opposé / adjacent"]], why: "SOH CAH TOA.", emoji: "📣" }
      ]
    },
    {
      id: "3e-maths-transformations", title: "Transformations et homothéties", theme: "Espace et géométrie", emoji: "🔄", art: "circle",
      sheet: {
        hook: "Zoomer sur la photo d'un smash, faire pivoter un schéma tactique : tu fais déjà des transformations.",
        blocks: [
          { h: "Celles qui conservent tout", t: "**Symétries, translation, rotation** : longueurs, angles et aires sont conservés." },
          { h: "Homothétie", t: "Centre O et rapport **k** : un zoom.\n- k > 0 : même côté de O\n- k < 0 : de l'autre côté" },
          { h: "Effets du rapport", t: "- longueurs × |k|\n- aires × k²\n- volumes (agrandissement) × |k|³" }
        ],
        example: "Homothétie de rapport 3 : le fanion du club, un triangle de 10 cm² sur le croquis, devient un triangle de 90 cm².",
        keys: ["Rotation : centre, angle, sens", "|k| > 1 agrandit, |k| < 1 réduit", "Homothétie de rapport −1 = symétrie centrale"],
        trap: "Multiplier les aires par k au lieu de k².",
        tip: "Longueur 1 D → k ; surface 2 D → k² ; volume 3 D → k³."
      },
      videos: [{ label: "Homothétie", q: "maths et tiques homothétie 3ème" }],
      quiz: [
        { type: "qcm", q: "Sur une affiche, la balle de tennis du logo fait 10 cm². Homothétie de rapport 3 : nouvelle aire ?", a: ["90 cm²", "30 cm²", "60 cm²", "13 cm²"], why: "10 × 3².", emoji: "🔍" },
        { type: "input", q: "Le socle cubique d'un trophée est agrandi avec k = 2. Par combien son volume est-il multiplié ?", ok: ["8"], why: "2³ = 8.", emoji: "🏆", art: "trophy" },
        { type: "vf", q: "Quand Lina fait tourner sa raquette (rotation), les longueurs sont conservées.", ok: true, why: "La figure tourne sans se déformer.", emoji: "🎾" },
        { type: "vf", q: "Une homothétie de rapport 0,5 agrandit le plan du court.", ok: false, why: "Elle le réduit de moitié.", emoji: "🤏", art: "court" },
        { type: "qcm", q: "Sur le plan du court, une homothétie de centre O et de rapport −1 est une :", a: ["symétrie centrale", "symétrie axiale", "translation", "rotation de 90°"], why: "Le point passe de l'autre côté du centre, à la même distance.", emoji: "🪞" },
        { type: "qcm", q: "Pour définir la rotation d'une roue de vélo, il faut :", a: ["un centre, un angle et un sens", "un axe seulement", "un rapport", "une direction et une longueur"], why: "Comme une aiguille d'horloge.", emoji: "🚲" },
        { type: "match", q: "Associe chaque transformation à son image sportive.", pairs: [["Translation", "Patineuse qui glisse sans tourner"], ["Rotation", "Roue de vélo"], ["Symétrie axiale", "Reflet d'un rameur dans l'eau"], ["Homothétie", "Zoom sur la photo d'un but"]], why: "Visualise le mouvement.", emoji: "🎥" },
        { type: "input", q: "Sur un schéma, une raquette mesure 3 cm. Homothétie de rapport -2 : longueur obtenue en cm ?", ok: ["6", "6 cm"], why: "On multiplie par |−2| = 2.", emoji: "📏" }
      ]
    },
    {
      id: "3e-maths-espace", title: "Sphère, volumes et repérage", theme: "Grandeurs et mesures", emoji: "🌍", art: "globe",
      sheet: {
        hook: "Ta balle de tennis, la Terre, le GPS de ton footing : la géométrie dans l'espace est partout.",
        blocks: [
          { h: "Sphère et boule", t: "- Aire de la sphère : **4πr²**\n- Volume de la boule : **4/3 × π × r³**\n- La section par un plan est un **cercle**." },
          { h: "Autres volumes", t: "- Cylindre : πr²h\n- Cône et pyramide : base × h ÷ 3" },
          { h: "Se repérer sur la Terre", t: "- **Latitude** : Nord ou Sud de l'**équateur**\n- **Longitude** : Est ou Ouest du méridien de **Greenwich**" }
        ],
        example: "Balle en mousse de rayon 3 cm : V = 4/3 × π × 27 = 36π cm³ ≈ 113 cm³.",
        keys: ["Sphère = enveloppe, boule = plein", "Aire en r², volume en r³", "Latitude puis longitude"],
        trap: "Mettre le diamètre à la place du rayon.",
        tip: "LATitude : les LATtes horizontales d'un store, comme les parallèles."
      },
      videos: [{ label: "Sphère et boule", q: "Yvan Monka sphère et boule 3ème" }],
      quiz: [
        { type: "qcm", q: "Arrondi au cm, le rayon d'une balle de tennis vaut 3 cm. Volume de cette boule ?", a: ["36π cm³", "12π cm³", "27π cm³", "108π cm³"], why: "4/3 × π × 27.", emoji: "🎾" },
        { type: "qcm", q: "Un petit ballon en mousse est une sphère de rayon 5 cm. Quelle est son aire ?", a: ["100π cm²", "25π cm²", "20π cm²", "500π/3 cm²"], why: "4 × π × 25.", emoji: "🧽" },
        { type: "vf", q: "Couper un ballon de foot (sphérique) par un plan donne une section en forme de cercle.", ok: true, why: "Comme quand on tranche une orange.", emoji: "⚽" },
        { type: "qcm", q: "En voile, franchir la latitude 0°, c'est franchir :", a: ["l'équateur", "le méridien de Greenwich", "le pôle Nord", "le tropique du Cancer"], why: "L'équateur est la référence des latitudes.", emoji: "⛵", art: "globe" },
        { type: "vf", q: "En voile, Tom mesure la longitude de son bateau par rapport à l'équateur.", ok: false, why: "Par rapport au méridien de Greenwich.", emoji: "🧭" },
        { type: "qcm", q: "Un rouleau de grip de raquette est un cylindre de rayon 2 cm et de hauteur 5 cm. Volume ?", a: ["20π cm³", "10π cm³", "40π cm³", "20π/3 cm³"], why: "π × 4 × 5.", emoji: "🥫" },
        { type: "input", q: "Un mini-ballon de basket a un diamètre de 14 cm. Quel est son rayon en cm ?", ok: ["7", "7 cm"], why: "La moitié du diamètre.", emoji: "🏀" },
        { type: "match", q: "Balles, courts et roues : associe chaque grandeur à sa formule.", pairs: [["Aire du disque", "πr²"], ["Aire de la sphère", "4πr²"], ["Volume de la boule", "4/3 πr³"], ["Périmètre du cercle", "2πr"]], why: "Aire en r², volume en r³.", emoji: "🎾" }
      ]
    },
    {
      id: "3e-maths-scratch", title: "Algorithmique et Scratch", theme: "Algorithmique et programmation", emoji: "🐱", art: "robot",
      sheet: {
        hook: "Le chat de Scratch peut tracer tout un terrain de basket, à condition de lui parler correctement.",
        blocks: [
          { h: "Les boucles", t: "**Répéter n fois** évite de recopier des instructions." },
          { h: "Variables et conditions", t: "- Une **variable** est une boîte avec un nom et une valeur.\n- **Si… alors… sinon** permet de choisir." },
          { h: "Tracer des polygones", t: "Pour un polygone régulier à n côtés, on tourne de **360 ÷ n** degrés." }
        ],
        example: "Ring de boxe carré : répéter 4 fois [avancer de 50 ; tourner de 90°].",
        keys: ["Une boucle répète", "Une variable mémorise", "Angle de rotation = 360 / n"],
        trap: "Tourner de 60° pour un triangle équilatéral : il faut 120° (angle extérieur).",
        tip: "Fais le robot toi-même : marche et tourne, tu verras le bon angle."
      },
      videos: [{ label: "Scratch au brevet", q: "Scratch brevet des collèges exercice corrigé 3ème" }],
      quiz: [
        { type: "qcm", q: "Échauffement du lutin : répéter 4 fois [avancer 50 ; tourner 90°]. Son parcours dessine :", a: ["un carré", "un triangle", "un cercle", "une ligne droite"], why: "4 côtés égaux et 4 angles droits.", emoji: "🏃" },
        { type: "input", q: "Le lutin trace un triangle de passes équilatéral : de combien de degrés tourne-t-il à chaque coin ?", ok: ["120", "120°"], why: "360 ÷ 3 = 120.", emoji: "🔺" },
        { type: "input", q: "Pour dessiner un hexagone régulier, comme sur un ballon de foot, de combien de degrés tourne le lutin ?", ok: ["60", "60°"], why: "360 ÷ 6 = 60.", emoji: "⚽" },
        { type: "input", q: "Basket : score = 0, puis répéter 5 fois : ajouter 3 à score (tirs à 3 points). Score final ?", ok: ["15"], why: "5 × 3 = 15.", emoji: "🏀" },
        { type: "qcm", q: "Compteur d'échanges au tennis : x = 4 ; x = x × 2 ; x = x + 1. Que vaut x ?", a: ["9", "10", "8", "5"], why: "4 → 8 → 9.", emoji: "🎾" },
        { type: "vf", q: "Comme le score d'un match de tennis, une variable peut changer de valeur pendant le programme.", ok: true, why: "D'où son nom.", emoji: "🔁" },
        { type: "vf", q: "« Si la balle est dedans alors jouer, sinon annoncer faute » : les deux branches s'exécutent à chaque fois.", ok: false, why: "Une seule, selon la condition.", emoji: "🔀" },
        { type: "order", q: "Programme « points doublés » au tennis : remets-le dans l'ordre.", items: ["Quand le drapeau vert est cliqué", "Demander les points", "Calculer le double", "Dire le résultat"], why: "D'abord démarrer, puis lire, calculer, afficher.", emoji: "🏁" }
      ]
    }
  ]
});
REV.add({
  level: "2de",
  subject: "maths",
  chapters: [
    {
      id: "2de-maths-ensembles", title: "Ensembles de nombres et intervalles", theme: "Nombres et calculs, algèbre", emoji: "🗂️", art: "numbers",
      sheet: {
        hook: "Des joueurs dans une équipe, des équipes dans un club : les nombres aussi sont rangés dans des ensembles emboîtés.",
        blocks: [
          { h: "Les ensembles", t: "**ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ**\n- ℕ naturels, ℤ entiers relatifs\n- 𝔻 décimaux, ℚ rationnels (fractions), ℝ réels" },
          { h: "Intervalles", t: "- [a ; b] : bornes **comprises**\n- ]a ; b[ : bornes exclues\n- ∩ : dans les deux ; ∪ : dans l'un ou l'autre" },
          { h: "Valeur absolue", t: "**|x|** est la distance à zéro.\n|x − a| ≤ r signifie x ∈ [a − r ; a + r]." }
        ],
        example: "Un plot est à 3 m de la ligne. La balle, tombée dans son alignement à x m de la ligne, doit être à 2 m au plus du plot : |x − 3| ≤ 2, donc x ∈ [1 ; 5].",
        keys: ["√2 et π sont irrationnels", "1/3 n'est pas décimal", "Crochet tourné vers l'extérieur = borne exclue"],
        trap: "Fermer un crochet du côté de l'infini : on écrit toujours [a ; +∞[.",
        tip: "∩ ressemble à un pont : on ne garde que ce qui est commun. ∪ comme « Union »."
      },
      videos: [{ label: "Ensembles de nombres et intervalles", q: "Yvan Monka intervalles seconde" }],
      quiz: [
        { type: "qcm", q: "La différence de buts vaut -3 : ce nombre appartient à ℤ mais pas à :", a: ["ℕ", "ℚ", "ℝ", "𝔻"], why: "ℕ ne contient que les entiers positifs ou nuls.", emoji: "⚽" },
        { type: "vf", q: "Lina gagne 1/3 de ses échanges : 1/3 est un nombre décimal.", ok: false, why: "Son écriture 0,333… ne s'arrête pas.", emoji: "🎾" },
        { type: "vf", q: "La diagonale d'un carré d'entraînement de 1 m de côté mesure √2 m, un nombre irrationnel.", ok: true, why: "√2 ne peut pas s'écrire comme une fraction d'entiers.", emoji: "🧠" },
        { type: "qcm", q: "Lina est libre sur [0 ; 4] (en heures), le court sur ]2 ; 7]. Les deux à la fois : [0 ; 4] ∩ ]2 ; 7] = ?", a: ["]2 ; 4]", "[0 ; 7]", "[2 ; 4]", "]4 ; 7]"], why: "Les nombres communs aux deux.", emoji: "🌉", art: "court" },
        { type: "qcm", q: "Deux entraînements : [0 ; 4] et ]2 ; 7] (en heures). L'un ou l'autre : [0 ; 4] ∪ ]2 ; 7] = ?", a: ["[0 ; 7]", "]2 ; 4]", "[0 ; 2]", "]2 ; 7]"], why: "Tout ce qui est dans l'un ou l'autre.", emoji: "🤝" },
        { type: "input", q: "Différence de jeux de Tom : -7. Sa valeur absolue |-7| vaut :", ok: ["7"], why: "La distance de -7 à 0 est 7.", emoji: "🎾" },
        { type: "qcm", q: "La balle doit tomber à 2 m au plus d'une cible placée à 3 m : |x − 3| ≤ 2 équivaut à x ∈ :", a: ["[1 ; 5]", "[-2 ; 2]", "[3 ; 5]", "]-∞ ; 5]"], why: "3 − 2 et 3 + 2.", emoji: "🎯" },
        { type: "match", q: "Chronos et scores : associe chaque inégalité à son intervalle.", pairs: [["-2 ≤ x < 5", "[-2 ; 5["], ["x > 5", "]5 ; +∞["], ["x ≤ -2", "]-∞ ; -2]"], ["-2 < x ≤ 5", "]-2 ; 5]"]], why: "≤ donne un crochet fermé.", emoji: "⏱️" }
      ]
    },
    {
      id: "2de-maths-arithmetique", title: "Arithmétique, puissances et racines", theme: "Nombres et calculs, algèbre", emoji: "🌱", art: "numbers",
      sheet: {
        hook: "Au tennis, on change de côté quand le total des jeux est impair. Pair, impair, puissances, racines : des outils à ressortir toute l'année.",
        blocks: [
          { h: "Multiples, pairs, impairs", t: "- a est multiple de b si a = kb (k entier)\n- pair : **2k** ; impair : **2k + 1**" },
          { h: "Puissances", t: "- aᵐ × aⁿ = aᵐ⁺ⁿ\n- (aᵐ)ⁿ = aᵐˣⁿ\n- a⁻ⁿ = 1/aⁿ" },
          { h: "Racines carrées", t: "- √(ab) = √a × √b (a, b ≥ 0)\n- √(a²) = |a|\n- En général √(a+b) **≠** √a + √b" }
        ],
        example: "Lina et Tom ont chacun un nombre impair de victoires : (2k+1) + (2n+1) = 2(k+n+1), leur total est donc pair.",
        keys: ["Le carré d'un impair est impair", "√50 = 5√2", "Une démonstration vaut pour tous les nombres"],
        trap: "√9 + √16 = 7 alors que √25 = 5.",
        tip: "Pour simplifier une racine, chasse le plus gros carré parfait caché dedans."
      },
      videos: [{ label: "Simplifier des racines carrées", q: "Yvan Monka racines carrées seconde" }],
      quiz: [
        { type: "qcm", q: "La diagonale d'un tapis carré de 5 m de côté mesure √50 m. Sous forme simplifiée, √50 = ?", a: ["5√2", "25√2", "2√5", "10√5"], why: "50 = 25 × 2.", emoji: "🥋" },
        { type: "vf", q: "Le coach Pio calcule trop vite à l'entraînement : √9 + √16 = √25.", ok: false, why: "3 + 4 = 7, mais √25 = 5.", emoji: "🦉" },
        { type: "input", q: "Un grand tournoi de tennis réunit (2³)² joueurs. Combien sont-ils ?", ok: ["64", "2^6", "2⁶"], why: "(2³)² = 2⁶ = 64.", emoji: "🎾" },
        { type: "qcm", q: "Sur 10⁵ supporters, une proportion 10⁻² est en loge. Nombre en loge : 10⁵ × 10⁻² = ?", a: ["10³", "10⁷", "10⁻¹⁰", "10⁻³"], why: "5 + (−2) = 3.", emoji: "🏟️" },
        { type: "vf", q: "Réunir deux équipes d'effectif impair donne toujours un effectif pair.", ok: true, why: "(2k+1)+(2n+1) = 2(k+n+1).", emoji: "🤾" },
        { type: "qcm", q: "Un numéro de maillot impair s'écrit (k entier) :", a: ["2k + 1", "2k", "k + 1", "k²"], why: "Un de plus qu'un pair.", emoji: "👕" },
        { type: "input", q: "La balle de Noah parcourt √12 m, soit a√3 m. Que vaut a ?", ok: ["2"], why: "12 = 4 × 3 donc √12 = 2√3.", emoji: "🎾" },
        { type: "match", q: "Jeu décisif des puissances et des racines : associe.", pairs: [["3⁻²", "1/9"], ["3⁰", "1"], ["3³", "27"], ["√81", "9"]], why: "Exposant négatif = inverse.", emoji: "🔗" }
      ]
    },
    {
      id: "2de-maths-litteral", title: "Identités remarquables et calcul littéral", theme: "Nombres et calculs, algèbre", emoji: "🧩", art: "gears",
      sheet: {
        hook: "Trois formules à travailler comme un coup droit : bien répétées, elles t'évitent des lignes de calcul.",
        blocks: [
          { h: "Les trois identités", t: "- **(a+b)² = a² + 2ab + b²**\n- **(a−b)² = a² − 2ab + b²**\n- **(a+b)(a−b) = a² − b²**" },
          { h: "Choisir la bonne forme", t: "- **Développée** : calculer une valeur\n- **Factorisée** : résoudre f(x) = 0, étudier un signe" },
          { h: "Fractions littérales", t: "Même dénominateur, et les valeurs qui **annulent** un dénominateur sont interdites." }
        ],
        example: "Un carré de pelouse de côté x+1, moins une zone carrée de côté 2 : (x+1)² − 4 = (x+1−2)(x+1+2) = (x−1)(x+3).",
        keys: ["Le double produit 2ab", "Factoriser = écrire un produit", "Jamais diviser par zéro"],
        trap: "(a+b)² n'est PAS a² + b².",
        tip: "Dessine un carré de côté a+b : tu vois a², b² et deux rectangles ab."
      },
      videos: [{ label: "Identités remarquables", q: "Yvan Monka identités remarquables seconde" }],
      quiz: [
        { type: "qcm", q: "Un ring de boxe carré a pour côté x + 4. Développe son aire : (x + 4)² = ?", a: ["x² + 8x + 16", "x² + 16", "x² + 4x + 16", "x² + 8x + 8"], why: "Double produit : 2 × x × 4.", emoji: "🥊" },
        { type: "qcm", q: "Un tatami carré a pour côté 2x − 3. Développe son aire : (2x − 3)² = ?", a: ["4x² − 12x + 9", "4x² − 9", "2x² − 12x + 9", "4x² − 6x + 9"], why: "(2x)² − 2×2x×3 + 3².", emoji: "🥋" },
        { type: "qcm", q: "Dans un carré de côté x + 1, l'arbitre réserve un carré de côté 2. Factorise : (x + 1)² − 4", a: ["(x − 1)(x + 3)", "(x − 3)(x + 5)", "(x + 1)(x − 4)", "(x − 3)(x + 3)"], why: "a² − b² avec a = x+1 et b = 2.", emoji: "🎁" },
        { type: "input", q: "Tribune du court central : 51 rangées de 51 sièges. Calcule astucieusement 51².", ok: ["2601", "2 601"], why: "2500 + 100 + 1.", emoji: "🏟️" },
        { type: "vf", q: "Règle du jeu inventée par Tom : (a + b)² = a² + b² pour tous les réels a et b.", ok: false, why: "Il manque 2ab.", emoji: "🚨" },
        { type: "vf", q: "L'expression du coach de tennis, 5/(x − 2), n'est pas définie pour x = 2.", ok: true, why: "Le dénominateur s'annule.", emoji: "⛔" },
        { type: "match", q: "Double mixte : associe chaque expression à sa partenaire.", pairs: [["(x − 5)²", "x² − 10x + 25"], ["(x − 5)(x + 5)", "x² − 25"], ["(x + 5)²", "x² + 10x + 25"], ["x(x − 5)", "x² − 5x"]], why: "Les identités remarquables.", emoji: "🎾" },
        { type: "qcm", q: "Sprint de calcul pour Noah : 1/x + 1/2 = ? (x ≠ 0)", a: ["(x + 2)/(2x)", "2/(x + 2)", "1/(x + 2)", "2/(2x)"], why: "Dénominateur commun 2x.", emoji: "🏃" }
      ]
    },
    {
      id: "2de-maths-equations", title: "Équations, inéquations et signes", theme: "Nombres et calculs, algèbre", emoji: "⚖️", art: "scales",
      sheet: {
        hook: "À la piscine, carte d'abonnement ou tickets à l'unité ? Une inéquation tranche le débat.",
        blocks: [
          { h: "Inéquations", t: "On procède comme pour une équation, mais multiplier ou diviser par un **négatif inverse le sens**." },
          { h: "Produit et quotient", t: "- Produit nul : un facteur est nul\n- A/B = 0 : **A = 0 et B ≠ 0**" },
          { h: "Tableau de signes", t: "ax + b change de signe en **−b/a**. Si a > 0 : négatif puis positif. On combine les signes ligne par ligne." }
        ],
        example: "Au stade, x heures après 18 h, il fait (−2x + 6) °C. Au-dessus de zéro ? −2x + 6 > 0 → −2x > −6 → x < 3, donc avant 21 h. Solution de l'inéquation : ]−∞ ; 3[.",
        keys: ["Diviser par un négatif inverse", "Valeur interdite : double barre", "x² = a : 2, 1 ou 0 solution"],
        trap: "Oublier de retourner le signe en divisant par un négatif.",
        tip: "Négatif qui divise, inégalité qui se retourne… comme une crêpe."
      },
      videos: [{ label: "Tableau de signes", q: "Yvan Monka tableau de signes seconde" }],
      quiz: [
        { type: "qcm", q: "Échange serré au filet : quelles sont les solutions de −2x + 6 > 0 ?", a: ["]-∞ ; 3[", "]3 ; +∞[", "]-∞ ; -3[", "]-3 ; +∞["], why: "On divise par -2 et on inverse.", emoji: "🥞" },
        { type: "input", q: "Chrono en main à l'entraînement : résous (3x − 6)/(x + 1) = 0. x = ?", ok: ["2"], why: "3x − 6 = 0 et x ≠ −1.", emoji: "⏱️" },
        { type: "vf", q: "Même l'arbitrage vidéo n'y trouvera rien : x² = -1 n'a pas de solution réelle.", ok: true, why: "Un carré est positif ou nul.", emoji: "📺" },
        { type: "qcm", q: "Au jeu décisif du coach : quelles sont les solutions de (x − 4)(2x + 1) = 0 ?", a: ["4 et -1/2", "-4 et 1/2", "4 et -1", "4 et 1/2"], why: "2x + 1 = 0 donne x = −1/2.", emoji: "🎾" },
        { type: "qcm", q: "Jeu vidéo de tennis : le bonus s'active quand (x − 1)(x − 5) < 0. Quelles sont les solutions ?", a: ["]1 ; 5[", "]-∞ ; 1[", "]5 ; +∞[", "[-5 ; -1]"], why: "Le produit est négatif entre les racines.", emoji: "🎮" },
        { type: "vf", q: "En match, l'écart de score suit 2x − 8 : il est négatif pour x < 4.", ok: true, why: "Il s'annule en 4 et a = 2 > 0.", emoji: "🏀" },
        { type: "vf", q: "Le chrono a de Lina et le chrono b de Jade vérifient a < b : alors −3a < −3b.", ok: false, why: "Multiplier par un négatif inverse : −3a > −3b.", emoji: "🚨" },
        { type: "order", q: "Plan de jeu du coach : remets les étapes d'un tableau de signes.", items: ["Trouver les valeurs qui annulent", "Les ranger sur la première ligne", "Signe de chaque facteur", "Règle des signes", "Lire les solutions"], why: "Méthode pas à pas.", emoji: "📋" }
      ]
    },
    {
      id: "2de-maths-fonctions", title: "Généralités sur les fonctions", theme: "Fonctions", emoji: "📈", art: "graph",
      sheet: {
        hook: "La hauteur d'un ballon pendant un tir au basket, c'est une fonction : croissante, puis décroissante, et hop, panier !",
        blocks: [
          { h: "Définir et lire", t: "- **Ensemble de définition** : les x autorisés\n- **Courbe** : les points (x ; f(x))" },
          { h: "Variations", t: "- **Croissante** : quand x augmente, f(x) augmente (l'ordre est conservé)\n- **Décroissante** : l'ordre est inversé\n- **Maximum, minimum** : plus grande, plus petite valeur" },
          { h: "Les fonctions affines", t: "**f(x) = mx + p**\n- **m** : coefficient directeur (taux d'accroissement), m = (f(b) − f(a)) ÷ (b − a)\n- **p** : ordonnée à l'origine\n- croissante si m > 0, décroissante si m < 0" }
        ],
        example: "Plongeon : x secondes après l'entrée dans l'eau, l'altitude en m (négative sous l'eau) est f(x) = x² − 4x. f(−1) = 1 + 4 = 5 : une seconde avant, on était à 5 m. f(x) = 0 ⇔ x(x − 4) = 0 ⇔ x = 0 ou 4 : entrée dans l'eau, puis retour à la surface.",
        keys: ["f(x) = k : intersections avec y = k", "f(x) > g(x) : courbe de f au-dessus", "Tableau de variations"],
        trap: "Donner la valeur de x quand on demande le maximum : le maximum est une valeur de f(x).",
        tip: "Croissante : tu montes la colline de gauche à droite."
      },
      videos: [{ label: "Variations d'une fonction", q: "Yvan Monka variations d'une fonction seconde" }],
      quiz: [
        { type: "input", q: "Au tennis, le coach griffonne : f(x) = x² − 4x. Calcule f(-1).", ok: ["5"], why: "1 + 4 = 5.", emoji: "🎾" },
        { type: "qcm", q: "Un plongeur suit l'altitude f(x) = x² − 4x (0 = surface de l'eau). Antécédents de 0 par f ?", a: ["0 et 4", "0 et -4", "4 seulement", "2 et -2"], why: "x(x − 4) = 0.", emoji: "🤿" },
        { type: "qcm", q: "Le règlement du coach interdit une valeur : ensemble de définition de f(x) = 1/x ?", a: ["ℝ privé de 0", "ℝ", "[0 ; +∞[", "]0 ; +∞["], why: "Seul 0 est interdit.", emoji: "⛔" },
        { type: "input", q: "Score de tennis virtuel : f est affine, f(1) = 4 et f(3) = 14. Coefficient directeur m ?", ok: ["5"], why: "(14 − 4) ÷ (3 − 1) = 10 ÷ 2 = 5.", emoji: "📈", art: "graph" },
        { type: "vf", q: "Le coach applique une fonction croissante aux scores de ses joueurs : elle inverse leur ordre.", ok: false, why: "Elle le conserve.", emoji: "🚨" },
        { type: "qcm", q: "Sur la courbe d'altitude d'un trail, graphiquement, les solutions de f(x) = 3 sont :", a: ["les abscisses des points d'ordonnée 3", "l'image de 3", "les ordonnées des points d'abscisse 3", "le maximum"], why: "On trace y = 3 et on lit les x.", emoji: "⛰️" },
        { type: "qcm", q: "En match, la fréquence cardiaque f de Yanis croît sur [0 ; 10] (minutes). On peut affirmer :", a: ["f(2) ≤ f(7)", "f(2) > f(7)", "f(2) = 2", "f(0) = 0"], why: "2 < 7 et l'ordre est conservé.", emoji: "❤️" },
        { type: "match", q: "Points bonus au tennis vidéo : g(x) = 2x + 1. Associe.", pairs: [["g(0)", "1"], ["g(3)", "7"], ["Antécédent de 5", "2"], ["g(-2)", "-3"]], why: "Image : on calcule. Antécédent : on résout.", emoji: "🎮" }
      ]
    },
    {
      id: "2de-maths-reference", title: "Les fonctions de référence", theme: "Fonctions", emoji: "🌟", art: "graph",
      sheet: {
        hook: "Valeur absolue, carré, inverse : trois courbes vedettes pour un podium de seconde. À l'échauffement !",
        blocks: [
          { h: "La valeur absolue", t: "**|x|** : la distance entre x et 0.\n- si x ≥ 0 : |x| = x ; si x < 0 : |x| = −x\n- courbe en forme de **V**\n- décroît sur ]−∞ ; 0] puis croît sur [0 ; +∞[" },
          { h: "Le carré", t: "**x²** : sa courbe est une **parabole**.\n- toujours positif ou nul\n- décroît sur ]−∞ ; 0] puis croît sur [0 ; +∞[" },
          { h: "L'inverse", t: "**1/x** : définie pour x ≠ 0, sa courbe est une **hyperbole**.\n- même signe que x\n- décroît sur ]−∞ ; 0[ et sur ]0 ; +∞[" },
          { h: "Résoudre (avec k > 0)", t: "- |x| = k : x = k ou x = −k\n- |x| < k : x ∈ ]−k ; k[\n- x² = k : x = √k ou x = −√k\n- x² < k : x ∈ ]−√k ; √k[\n- 1/x = k : x = 1/k" }
        ],
        example: "Une balle reste à 3 m au plus de la ligne centrale (écart x en m, négatif à gauche) : x² ≤ 9. La parabole est sur ou sous la droite y = 9 entre −3 et 3, donc x ∈ [−3 ; 3]. Et pour x positif : x² est sous x entre 0 et 1, au-dessus après 1.",
        keys: ["|x| et x² : jamais négatifs, minimum 0 en 0", "|x| : un V ; x² : une parabole ; 1/x : une hyperbole", "1/x n'est pas définie en 0"],
        trap: "Dire que l'inverse décroît sur ℝ privé de 0 « en un seul morceau » : −1 < 1, et pourtant 1/(−1) < 1/1.",
        tip: "La valeur absolue fait un V, le carré sourit en U, l'inverse fait deux virgules qui se boudent."
      },
      videos: [{ label: "Fonctions de référence", q: "Yvan Monka fonctions de référence carré inverse valeur absolue seconde" }],
      quiz: [
        { type: "input", q: "Écart de jeux : -8. Avec f(x) = |x|, combien vaut f(−8) ?", ok: ["8"], why: "La distance entre −8 et 0 est 8.", emoji: "🎾" },
        { type: "vf", q: "Courir 1 km à x km/h prend 1/x heure : la fonction inverse est décroissante sur ]0 ; +∞[.", ok: true, why: "Plus x est grand, plus 1/x est petit.", emoji: "🏃" },
        { type: "vf", q: "La probabilité x de gagner un point est strictement entre 0 et 1 : alors x² > x.", ok: false, why: "0,5² = 0,25, plus petit que 0,5.", emoji: "🚨" },
        { type: "qcm", q: "La balle est à 4 m du filet, d'un côté ou de l'autre : |x| = 4. Les solutions sont :", a: ["−4 et 4", "4 seulement", "−4 seulement", "0 et 4"], why: "Deux nombres sont à la distance 4 de zéro.", emoji: "👯", art: "court" },
        { type: "qcm", q: "Coup droit d'algèbre : quel est l'ensemble des solutions de x² < 9 ?", a: ["]−3 ; 3[", "]−∞ ; 3[", "]0 ; 3[", "]−9 ; 9["], why: "La parabole passe sous la droite y = 9 entre −3 et 3.", emoji: "🎯" },
        { type: "qcm", q: "Au golf, deux scores a et b vérifient −5 < a < b < 0. Alors :", a: ["a² > b²", "a² < b²", "a² = b²", "1/a < 1/b"], why: "Sur les négatifs, la fonction carré décroît : l'ordre s'inverse.", emoji: "⛳" },
        { type: "match", q: "Comme un lob ou un smash, chaque courbe a son allure : associe fonction et courbe.", pairs: [["x ↦ |x|", "un V"], ["x ↦ x²", "une parabole"], ["x ↦ 1/x", "une hyperbole"], ["x ↦ 2x + 1", "une droite"]], why: "Des silhouettes à reconnaître d'un coup d'œil.", emoji: "🎾" },
        { type: "order", q: "Au tennis de table, Tom est à x = −2 points d'écart. Range du plus petit au plus grand.", items: ["x", "1/x", "|x|", "x²"], why: "−2 < −0,5 < 2 < 4.", emoji: "🏓" }
      ]
    },
    {
      id: "2de-maths-vecteurs", title: "Vecteurs et repérage", theme: "Géométrie", emoji: "🧭", art: "triangle",
      sheet: {
        hook: "« 3 pas à droite, 4 vers le filet » : sur un court, chaque déplacement est un vecteur.",
        blocks: [
          { h: "Un vecteur", t: "Direction, sens et **norme**. ABCD est un parallélogramme ⇔ vecteur AB = vecteur DC." },
          { h: "Coordonnées (repère orthonormé)", t: "- AB (x_B − x_A ; y_B − y_A)\n- Longueur : √((x_B−x_A)² + (y_B−y_A)²)\n- Milieu : moyennes des coordonnées" },
          { h: "Opérations", t: "- **Chasles** : AB + BC = AC (vecteurs)\n- u(x;y) et v(x';y') **colinéaires** ⇔ xy' − yx' = 0" }
        ],
        example: "Inès court de A(1 ; 2) à B(4 ; 6) : vecteur AB(3 ; 4) et distance AB = √(9 + 16) = 5.",
        keys: ["Arrivée moins départ", "Colinéaires : déterminant nul", "Colinéarité → parallélisme ou alignement"],
        trap: "Calculer départ moins arrivée.",
        tip: "Chasles : la lettre du milieu s'annule, comme un relais."
      },
      videos: [{ label: "Vecteurs en seconde", q: "Yvan Monka vecteurs colinéarité seconde" }],
      quiz: [
        { type: "qcm", q: "Une passe va de A(1 ; 2) à B(4 ; 6). Quelles sont les coordonnées du vecteur AB ?", a: ["(3 ; 4)", "(-3 ; -4)", "(5 ; 8)", "(2,5 ; 4)"], why: "(4−1 ; 6−2).", emoji: "⚽" },
        { type: "input", q: "Repère orthonormé : Jade sprinte sur le court de A(1 ; 2) à B(4 ; 6). Longueur AB ?", ok: ["5"], why: "√(9 + 16) = 5.", emoji: "📏", art: "triangle" },
        { type: "qcm", q: "Lina se replace au milieu de [AB], avec A(1 ; 2) et B(4 ; 6). Quelles sont ses coordonnées ?", a: ["(2,5 ; 4)", "(3 ; 4)", "(5 ; 8)", "(1,5 ; 2)"], why: "((1+4)/2 ; (2+6)/2).", emoji: "🎯", art: "court" },
        { type: "vf", q: "Les courses u(2 ; 3) et v(4 ; 6) de deux joueurs sont des vecteurs colinéaires.", ok: true, why: "2×6 − 3×4 = 0.", emoji: "🛤️" },
        { type: "qcm", q: "Une nageuse avance de u(1 ; 2), le courant ajoute v(3 ; −1). u + v = ?", a: ["(4 ; 1)", "(4 ; 3)", "(2 ; -3)", "(3 ; -2)"], why: "On ajoute coordonnée par coordonnée.", emoji: "🏊" },
        { type: "vf", q: "En relais, aller de A à B puis de B à C : en vecteurs, AB + BC = AC.", ok: true, why: "C'est la relation de Chasles.", emoji: "🏃" },
        { type: "qcm", q: "En double, 4 joueurs placés en A, B, C, D forment un parallélogramme ABCD si et seulement si :", a: ["AB = DC", "AB = CD", "AC = BD", "AB = AD"], why: "Vecteurs : attention à l'ordre des lettres.", emoji: "🎾" },
        { type: "vf", q: "Deux balles suivent u(1 ; 3) et v(3 ; 1) : ces vecteurs sont colinéaires.", ok: false, why: "1×1 − 3×3 = −8, non nul.", emoji: "❌" }
      ]
    },
    {
      id: "2de-maths-droites", title: "Les droites du plan", theme: "Géométrie", emoji: "✖️", art: "graph",
      sheet: {
        hook: "Une passe et une course en ligne droite : où le ballon et l'attaquant vont-ils se retrouver ? Les équations de droites répondent.",
        blocks: [
          { h: "Équations de droites", t: "- **y = mx + p** : m pente, p ordonnée à l'origine\n- **x = c** : droite verticale\n- Équation cartésienne : ax + by + c = 0, vecteur directeur (−b ; a)" },
          { h: "Trouver une équation", t: "- Avec deux points : **m = (y_B − y_A)/(x_B − x_A)**, puis on remplace par un des points pour trouver p.\n- Avec un point A et un vecteur directeur u : M est sur la droite si le **déterminant** de AM et u est nul." },
          { h: "Parallèles, sécantes, alignés", t: "- Même pente : droites **parallèles** (non verticales)\n- Pentes différentes : droites **sécantes**\n- A, B, C sont **alignés** si les vecteurs AB et AC sont colinéaires" },
          { h: "Point d'intersection", t: "Avec deux équations réduites, on résout **mx + p = m′x + p′** pour trouver x, puis on calcule y." }
        ],
        example: "Ballon sur y = 2x + 1, joueuse sur y = −x + 7 : 2x + 1 = −x + 7 donne 3x = 6, donc x = 2, puis y = 5. Rendez-vous au point (2 ; 5).",
        keys: ["m = (y_B − y_A)/(x_B − x_A)", "Parallèles = même pente", "Au point d'intersection, les deux équations donnent le même y"],
        trap: "Une droite verticale (x = c) n'a pas de coefficient directeur.",
        tip: "La pente, c'est de combien tu montes (ou descends) quand tu avances de 1."
      },
      videos: [{ label: "Équations de droites", q: "Yvan Monka équation de droite point d'intersection seconde" }],
      quiz: [
        { type: "input", q: "Les progrès de Lina au tennis suivent une droite par (1 ; 2) et (3 ; 8). Quelle est sa pente ?", ok: ["3"], why: "(8−2)/(3−1) = 3.", emoji: "📈" },
        { type: "vf", q: "Sur le repère du court, la balle en (2 ; 1) est sur la droite y = 2x − 3.", ok: true, why: "2×2 − 3 = 1.", emoji: "🎾" },
        { type: "qcm", q: "Sur la piste d'athlétisme, un couloir suit y = 4x + 1. Quelle droite lui est parallèle ?", a: ["y = 4x − 5", "y = −4x + 1", "y = x + 4", "x = 4"], why: "Même pente 4.", emoji: "🏃" },
        { type: "qcm", q: "En double, deux partenaires suivent y = x + 1 et y = −x + 5. Où se croisent leurs courses ?", a: ["(2 ; 3)", "(3 ; 2)", "(1 ; 2)", "(4 ; 5)"], why: "x + 1 = −x + 5 donne x = 2, puis y = 3.", emoji: "🤝" },
        { type: "input", q: "Deux balles suivent y = 3x − 4 et y = x + 2. Abscisse du point où les trajectoires se coupent ?", ok: ["3"], why: "3x − 4 = x + 2 donne 2x = 6, donc x = 3.", emoji: "🔎" },
        { type: "vf", q: "Tom trace une ligne de touche d'équation x = 5 : elle est horizontale.", ok: false, why: "Elle est verticale.", emoji: "🚨" },
        { type: "qcm", q: "Le retour de service de Noah suit la droite 2x + 3y − 1 = 0. Un vecteur directeur ?", a: ["(−3 ; 2)", "(2 ; 3)", "(3 ; 2)", "(−2 ; 3)"], why: "(−b ; a).", emoji: "🎾" },
        { type: "match", q: "Descente d'une skieuse modélisée par y = −2x + 5. Associe.", pairs: [["Pente", "−2"], ["Ordonnée à l'origine", "5"], ["y quand x = 1", "3"], ["x quand y = 1", "2"]], why: "On remplace ou on résout.", emoji: "⛷️" }
      ]
    },
    {
      id: "2de-maths-evolutions", title: "Proportions et évolutions", theme: "Statistiques et probabilités", emoji: "💹", art: "money",
      sheet: {
        hook: "Une raquette augmente de 20 % puis baisse de 20 % : retour au prix de départ ? Spoiler : non.",
        blocks: [
          { h: "Coefficient multiplicateur", t: "- Hausse de t % : **× (1 + t/100)**\n- Baisse de t % : **× (1 − t/100)**" },
          { h: "Taux d'évolution", t: "**(valeur finale − valeur initiale) ÷ valeur initiale**" },
          { h: "Successives et réciproques", t: "- On **multiplie** les coefficients.\n- Évolution réciproque : coefficient **1/CM**." }
        ],
        example: "Raquette à 100 € : +20 % puis −20 % donne 100 × 1,2 × 0,8 = 96 €, soit −4 % au total.",
        keys: ["Ne jamais additionner des pourcentages successifs", "CM < 1 = baisse", "Proportion de proportion : on multiplie"],
        trap: "Croire qu'une hausse de 25 % s'annule par une baisse de 25 % (il faut −20 %).",
        tip: "Traduis chaque pourcentage en coefficient, puis oublie les pourcentages."
      },
      videos: [{ label: "Évolutions successives", q: "Yvan Monka coefficient multiplicateur évolutions seconde" }],
      quiz: [
        { type: "qcm", q: "Des chaussures de tennis sont soldées à -30 %. Quel est le coefficient multiplicateur ?", a: ["0,7", "0,3", "1,3", "-30"], why: "1 − 0,30.", emoji: "👟" },
        { type: "qcm", q: "Le prix d'une raquette monte de 20 % puis baisse de 20 %. Au total :", a: ["−4 %", "0 %", "+4 %", "−40 %"], why: "1,2 × 0,8 = 0,96.", emoji: "🎾" },
        { type: "input", q: "La licence de judo passe de 40 € à 50 €. Quelle est la hausse en % ?", ok: ["25", "25%", "25 %", "+25%", "+25 %"], why: "10 ÷ 40 = 0,25.", emoji: "🥋" },
        { type: "qcm", q: "Le club de tennis gagne 10 % de licenciés deux années de suite. Cela fait au total :", a: ["+21 %", "+20 %", "+11 %", "+100 %"], why: "1,1 × 1,1 = 1,21.", emoji: "🚀" },
        { type: "qcm", q: "Le prix d'un cordage augmente de 25 %. Quelle baisse annule cette hausse ?", a: ["20 %", "25 %", "75 %", "15 %"], why: "1/1,25 = 0,8.", emoji: "↩️" },
        { type: "vf", q: "Une affluence au stade multipliée par 1,05 correspond à une hausse de 5 %.", ok: true, why: "1,05 = 1 + 5/100.", emoji: "🏟️" },
        { type: "vf", q: "Yanis augmente son nombre de pompes de 100 % : il en fait trois fois plus qu'avant.", ok: false, why: "Une hausse de 100 % double (× 2).", emoji: "🏋️" },
        { type: "input", q: "40 % des élèves font du sport en club, dont 50 % du tennis. % des élèves au tennis en club ?", ok: ["20", "20%", "20 %"], why: "0,4 × 0,5 = 0,2.", emoji: "🎾" }
      ]
    },
    {
      id: "2de-maths-statistiques", title: "Statistiques descriptives", theme: "Statistiques et probabilités", emoji: "📊", art: "stats",
      sheet: {
        hook: "Deux archères à 8 points de moyenne peuvent être très différentes, l'une régulière, l'autre imprévisible : l'écart type mène l'enquête.",
        blocks: [
          { h: "Position", t: "Moyenne pondérée, **médiane**, **quartiles** Q1 et Q3 (au moins 25 % et 75 % des valeurs leur sont inférieures ou égales)." },
          { h: "Dispersion", t: "- **Écart type** : éloignement typique autour de la moyenne\n- **Écart interquartile** : Q3 − Q1" },
          { h: "Linéarité", t: "Si on ajoute k à toutes les valeurs : la moyenne augmente de k, l'écart type ne change pas." },
          { h: "Ajouter une valeur, regrouper en classes", t: "- Une valeur ajoutée **au-dessus de la moyenne** la fait monter ; en dessous, elle la fait baisser.\n- Série regroupée en classes : on estime la moyenne avec le **centre** de chaque classe." }
        ],
        example: "Aces sur 8 matchs : 2, 4, 6, 8, 10, 12, 14, 16. Moyenne 9, médiane 9, Q1 = 4, Q3 = 12.",
        keys: ["Couple (médiane ; écart interquartile)", "Couple (moyenne ; écart type)", "Écart type petit = valeurs groupées"],
        trap: "Calculer une médiane ou un quartile sur une série non rangée.",
        tip: "Écart type = « à quel point ça part dans tous les sens »."
      },
      videos: [{ label: "Moyenne, écart type, quartiles", q: "Yvan Monka écart type quartiles seconde" }],
      quiz: [
        { type: "input", q: "Aces sur 8 matchs : 2, 4, 6, 8, 10, 12, 14, 16. Quelle est la médiane ?", ok: ["9"], why: "(8 + 10) ÷ 2.", emoji: "🎾" },
        { type: "input", q: "Aces : 2, 4, 6, 8, 10, 12, 14, 16. Quel est le premier quartile Q1 ?", ok: ["4"], why: "8 × 1/4 = 2 : la 2e valeur.", emoji: "🥉" },
        { type: "input", q: "Aces : 2, 4, 6, 8, 10, 12, 14, 16. Quel est l'écart interquartile ?", ok: ["8"], why: "Q3 − Q1 = 12 − 4.", emoji: "↔️" },
        { type: "qcm", q: "Le prof d'EPS ajoute 2 points à toutes les notes. L'écart type :", a: ["ne change pas", "augmente de 2", "double", "diminue de 2"], why: "La dispersion reste la même.", emoji: "🎁" },
        { type: "qcm", q: "Le jury ajoute 2 points à chaque gymnaste. La moyenne :", a: ["augmente de 2", "ne change pas", "double", "augmente de 1"], why: "Propriété de linéarité.", emoji: "🤸" },
        { type: "vf", q: "Un écart type nul sur des temps de 100 m signifie que tous les temps sont égaux.", ok: true, why: "Aucune dispersion.", emoji: "⏱️" },
        { type: "vf", q: "La médiane des points d'une joueuse est très sensible à un seul match exceptionnel.", ok: false, why: "C'est la moyenne qui l'est.", emoji: "🛡️" },
        { type: "match", q: "Stats de fin de saison au tennis : associe l'indicateur à sa description.", pairs: [["Moyenne", "équilibre de la série"], ["Médiane", "valeur centrale"], ["Écart type", "dispersion autour de la moyenne"], ["Étendue", "max moins min"]], why: "Position ou dispersion.", emoji: "🎾" },
        { type: "qcm", q: "Lina ajoute à sa série un match où elle fait plus d'aces que sa moyenne. La moyenne :", a: ["augmente", "diminue", "ne change pas", "double forcément"], why: "La nouvelle valeur tire la moyenne vers le haut.", emoji: "⬆️" }
      ]
    },
    {
      id: "2de-maths-croisement", title: "Croisement de deux variables qualitatives", theme: "Statistiques et probabilités", emoji: "🔀", art: "stats",
      sheet: {
        hook: "Tennis ou pas tennis, ville ou campagne : un tableau à double entrée fait parler les sondages.",
        blocks: [
          { h: "Deux variables qualitatives", t: "Une variable **qualitative** range les individus en catégories :\n- **nominale** : sans ordre (couleur des yeux, sport préféré)\n- **ordinale** : avec un ordre (jamais, parfois, souvent)" },
          { h: "Le tableau croisé", t: "Chaque case compte les individus qui ont **les deux** caractères. Les totaux des lignes et des colonnes sont dans les **marges**, le total général dans le coin." },
          { h: "Fréquence marginale", t: "**Total d'une ligne ou d'une colonne ÷ total général**." },
          { h: "Fréquence conditionnelle", t: "**Effectif d'une case ÷ total de la ligne (ou de la colonne) choisie**. On la reconnaît à « parmi les… »." }
        ],
        example: "200 élèves. En ville : 30 jouent au tennis et 90 non (120 élèves). À la campagne : 40 y jouent et 40 non (80 élèves). Fréquence marginale « tennis » : 70/200 = 35 %. Parmi les campagnards : 40/80 = 50 % jouent. Parmi les joueurs : 40/70 ≈ 57 % vivent à la campagne.",
        keys: ["Marginale : un total ÷ le total général", "Conditionnelle : une case ÷ le total d'une ligne ou d'une colonne", "Après « parmi », on lit le dénominateur"],
        trap: "Confondre « les musiciens parmi les filles » et « les filles parmi les musiciens » : le dénominateur change.",
        tip: "Repère le mot « parmi » : ce qui le suit donne le dénominateur."
      },
      videos: [{ label: "Tableaux croisés et fréquences", q: "Yvan Monka tableau croisé fréquences marginales conditionnelles seconde" }],
      quiz: [
        { type: "input", q: "Au tennis : en 2de, 18 jouent et 22 non ; en 1re, 12 jouent et 8 non. Combien d'élèves en tout ?", ok: ["60"], why: "18 + 22 + 12 + 8 = 60.", emoji: "🧮" },
        { type: "qcm", q: "Sur 60 élèves, 30 jouent au tennis. La fréquence marginale des joueurs de tennis est :", a: ["50 %", "30 %", "60 %", "75 %"], why: "30 ÷ 60 = 0,5.", emoji: "🎾" },
        { type: "qcm", q: "En 1re, 12 élèves font du handball et 8 non. Parmi les 1res, la fréquence du handball est :", a: ["60 %", "12 %", "20 %", "40 %"], why: "12 ÷ (12 + 8) = 12 ÷ 20 = 0,6.", emoji: "🤾" },
        { type: "input", q: "Sur 40 élèves, 18 font de la natation. Pour compléter le tableau : combien n'en font pas ?", ok: ["22"], why: "40 − 18 = 22.", emoji: "🏊" },
        { type: "vf", q: "« 40 % des joueurs de tennis sont en 1re » et « 40 % des 1res jouent au tennis » veulent dire la même chose.", ok: false, why: "Le dénominateur change : les joueurs d'un côté, les 1res de l'autre.", emoji: "🚨" },
        { type: "match", q: "60 élèves : 40 en 2de (dont 18 au tennis) ; 30 jouent au tennis en tout. Associe.", pairs: [["Part des 2de parmi les élèves", "40/60"], ["Part du tennis parmi les 2de", "18/40"], ["Part des 2de parmi les joueurs", "18/30"], ["Part du tennis parmi les élèves", "30/60"]], why: "Le mot qui suit « parmi » donne le dénominateur.", emoji: "🔗" },
        { type: "qcm", q: "Sondage au club de tennis : quelle variable est qualitative ordinale ?", a: ["Le niveau (débutant, moyen, confirmé)", "Le sport préféré", "La taille en cm", "Le nombre de matchs joués"], why: "Ce sont des catégories que l'on peut ranger dans un ordre.", emoji: "📶" },
        { type: "order", q: "Tennis : en 2de, 18 jouent et 22 non ; en 1re, 12 jouent et 8 non. Range ces fréquences en ordre croissant.", items: ["Joueurs de 1re parmi tous", "Joueurs parmi les 2de", "Joueurs parmi tous", "Joueurs parmi les 1re"], why: "12/60 = 20 %, 18/40 = 45 %, 30/60 = 50 %, 12/20 = 60 %.", emoji: "🎾" }
      ]
    },
    {
      id: "2de-maths-probabilites", title: "Probabilités et conditionnement", theme: "Statistiques et probabilités", emoji: "🎲", art: "dice",
      sheet: {
        hook: "Sachant que la première balle est faute, quelle chance de réussir la seconde ? Bienvenue dans le « sachant que ».",
        blocks: [
          { h: "Les bases", t: "- Une probabilité est entre 0 et 1\n- Événement contraire : **P(Ā) = 1 − P(A)**\n- Équiprobabilité : cas favorables ÷ cas possibles\n- **Loi des grands nombres** : sur un très grand nombre d'essais, la fréquence observée est en général proche de la probabilité" },
          { h: "Conditionnelle", t: "Probabilité de B **sachant** A :\n**P_A(B) = P(A∩B) / P(A)**, avec P(A) ≠ 0." },
          { h: "Arbre et tableau", t: "- On **multiplie** le long d'un chemin.\n- Dans un tableau, « sachant A » = on ne regarde que la ligne A.\n- Pour aller plus loin (non exigé en 2de) : on additionne les chemins qui mènent au même événement." }
        ],
        example: "Au club, 40 jeunes : 25 filles dont 10 jouent en compétition. P_F(C) = 10/25 = 0,4.",
        keys: ["Sachant A : A devient le nouvel univers", "Somme des branches d'un nœud = 1", "P(A∩B) = P(A) × P_A(B)"],
        trap: "Confondre P_A(B) et P_B(A).",
        tip: "La condition va en petit, en bas : elle est le « sol » sur lequel tu te places."
      },
      videos: [{ label: "Probabilités conditionnelles", q: "Yvan Monka probabilités conditionnelles" }],
      quiz: [
        { type: "input", q: "A : « 1er service réussi », B : « point gagné ». P(A) = 0,5 et P(A∩B) = 0,2. P_A(B) = ?", ok: ["0,4", "0.4", "2/5", "40%", "40 %"], why: "0,2 ÷ 0,5.", emoji: "🎾" },
        { type: "qcm", q: "Sur 100 services, une appli annonce 8 fautes, dont 6 réelles. Sachant qu'elle dit « faute », P(faute réelle) ?", a: ["6/8", "6/100", "8/100", "2/8"], why: "Sachant « annoncé faute », on regarde les 8 annonces : 6 sur 8.", emoji: "📱" },
        { type: "qcm", q: "25 filles dont 10 jouent au tennis, et 6 garçons qui y jouent. On choisit au hasard une personne qui joue : P(fille) ?", a: ["5/8", "2/5", "1/4", "3/8"], why: "16 jouent au tennis, dont 10 filles : 10/16.", emoji: "🧮" },
        { type: "vf", q: "A : « ace », B : « point gagné ». On a toujours P_A(B) = P_B(A).", ok: false, why: "Un ace donne le point, mais un point gagné n'est pas toujours un ace.", emoji: "🚨" },
        { type: "vf", q: "Sur l'arbre d'un match, les branches issues d'un même nœud ont une somme de probabilités égale à 1.", ok: true, why: "Elles couvrent tous les cas.", emoji: "🌳" },
        { type: "input", q: "A : « 1er service réussi ». P(A) = 0,6 et P_A(B) = 0,5 (B : « point gagné »). P(A∩B) = ?", ok: ["0,3", "0.3", "3/10", "30%", "30 %"], why: "0,6 × 0,5.", emoji: "✖️" },
        { type: "qcm", q: "A : « panier à 3 points réussi », P(A) = 0,35. Que vaut P(Ā) ?", a: ["0,65", "0,35", "1,35", "0"], why: "1 − 0,35.", emoji: "🏀" },
        { type: "order", q: "Arbre pondéré pour un match de tennis : remets la méthode dans l'ordre.", items: ["Nommer les événements", "Tracer les branches", "Placer les probabilités", "Multiplier le long d'un chemin"], why: "La recette de l'arbre pondéré.", emoji: "🪜" }
      ]
    },
    {
      id: "2de-maths-python", title: "Algorithmique et Python", theme: "Algorithmique et programmation", emoji: "🐍", art: "robot",
      sheet: {
        hook: "Python, le partenaire d'entraînement idéal : il applique tes consignes à la lettre… même quand tu te trompes.",
        blocks: [
          { h: "Variables et types", t: "Une **affectation** range une valeur dans une variable : x = 5 (en langage naturel : x ← 5).\n- **int** : entier (7)\n- **float** : nombre à virgule, écrit avec un point (2.5)\n- **str** : texte ('Pio')\n- **bool** : True ou False" },
          { h: "Conditions", t: "**if** condition : … puis **else** : …\n- **==** teste l'égalité, **!=** la différence\n- Les lignes à exécuter sont **décalées** (indentation)" },
          { h: "Boucles", t: "- **for i in range(5)** : 5 tours, i vaut 0, 1, 2, 3, 4\n- **while** condition : on répète tant que c'est vrai" },
          { h: "Fonctions", t: "**def** nom(paramètres) : … **return** résultat\nAprès « from random import randint », randint(1, 6) tire un entier entre 1 et 6, bornes comprises." }
        ],
        example: "def points(victoires):\n\u00a0\u00a0\u00a0\u00a0return 3 * victoires\npoints(7) renvoie 21.",
        keys: ["= affecte une valeur, == compare", "range(n) : n tours, de 0 à n − 1", "return renvoie le résultat d'une fonction"],
        trap: "range(1, 5) s'arrête à 4 : la borne de fin est exclue.",
        tip: "Exécute le programme à la main, ligne par ligne, en notant la valeur de chaque variable."
      },
      videos: [{ label: "Python en seconde : boucles et fonctions", q: "Yvan Monka Python boucle for while fonction seconde" }],
      quiz: [
        { type: "qcm", q: "Note d'une gymnaste : 2.5. En Python, de quel type est la valeur 2.5 ?", a: ["float", "int", "str", "bool"], why: "Un nombre à virgule est un « flottant ».", emoji: "🤸" },
        { type: "input", q: "def points(x):\n\u00a0\u00a0\u00a0\u00a0return 3 * x - 1\nQue renvoie points(4) ?", ok: ["11"], why: "3 × 4 − 1 = 11.", emoji: "📦" },
        { type: "input", q: "points = 0\nfor jeu in range(4):\n\u00a0\u00a0\u00a0\u00a0points = points + jeu\nQue vaut points à la fin ?", ok: ["6"], why: "0 + 1 + 2 + 3 = 6.", emoji: "🔁" },
        { type: "qcm", q: "joueurs = 1\nwhile joueurs < 10:\n\u00a0\u00a0\u00a0\u00a0joueurs = joueurs * 2\nQue vaut joueurs à la fin ?", a: ["16", "8", "10", "20"], why: "1, 2, 4, 8, puis 16 : 16 n'est plus inférieur à 10.", emoji: "🎾" },
        { type: "vf", q: "En Python, pour tester si un joueur a 6 jeux, on écrit : jeux = 6", ok: false, why: "= affecte une valeur. Pour tester, on écrit ==.", emoji: "🟰" },
        { type: "vf", q: "Pour tirer un court au sort, randint(1, 6) peut renvoyer 6.", ok: true, why: "Les deux bornes sont comprises.", emoji: "🎲" },
        { type: "match", q: "Dans un programme qui tient le score d'un match, associe chaque mot-clé à son rôle.", pairs: [["for", "répéter un nombre de fois connu"], ["while", "répéter tant qu'une condition est vraie"], ["if", "choisir selon une condition"], ["return", "renvoyer le résultat d'une fonction"]], why: "Les quatre mots-clés à connaître sur le bout des doigts.", emoji: "🏓" },
        { type: "order", q: "Total des abdos 1 + 2 + … + n : remets la fonction dans l'ordre.", items: ["def somme(n):", "s = 0", "for k in range(1, n + 1):", "s = s + k", "return s"], why: "On part de 0, on ajoute chaque entier de 1 à n, puis on renvoie le total.", emoji: "🏋️" }
      ]
    }
  ]
});
