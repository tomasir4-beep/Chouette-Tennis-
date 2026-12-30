REV.add({
  level: "4e",
  subject: "techno",
  chapters: [
    {
      id: "4e-techno-besoin", title: "Besoins, fonctions et évolution des objets", theme: "Les objets et les systèmes techniques", emoji: "🛴", art: "gears",
      sheet: {
        hook: "De la raquette en bois de tes grands-parents à la raquette en carbone : pourquoi les objets changent-ils autant ?",
        blocks: [
          { h: "Besoin et fonction", t: "Un objet technique répond à un **besoin**. Sa **fonction d'usage** dit à quoi il sert.\n- Vélo : se déplacer" },
          { h: "Contraintes", t: "Le **cahier des charges** liste les fonctions et les **contraintes** à respecter : coût, sécurité, taille, environnement, esthétique." },
          { h: "Évolution", t: "Les objets évoluent avec les **inventions**, les **innovations** (améliorations mises sur le marché), les matériaux et les énergies disponibles." }
        ],
        example: "Raquette de tennis : bois → métal → composite carbone. La fonction d'usage « frapper la balle » reste.",
        keys: ["Besoin → fonction d'usage", "Cahier des charges = fonctions + contraintes", "Une même fonction, plusieurs solutions techniques"],
        trap: "Confondre la fonction (se déplacer) et la solution technique (la roue).",
        tip: "Fonction : « à quoi ça sert ? ». Solution : « avec quoi on le fait ? »."
      },
      videos: [{ label: "Besoin et cahier des charges", q: "technologie collège besoin fonction d'usage cahier des charges" }],
      quiz: [
        { type: "qcm", q: "La fonction d'usage d'une raquette de tennis est :", a: ["renvoyer la balle", "le cordage", "être en carbone", "coûter peu"], why: "C'est le service rendu.", emoji: "🎾" },
        { type: "vf", q: "Pour une nouvelle raquette, le cahier des charges liste les fonctions et les contraintes du produit.", ok: true, why: "C'est la feuille de route des concepteurs.", emoji: "🎾" },
        { type: "qcm", q: "« Mesurer au plus 73,7 cm de long », règle imposée à une raquette de tennis, est :", a: ["une contrainte", "une fonction d'usage", "une solution technique", "un matériau"], why: "C'est une limite à respecter.", emoji: "🎾" },
        { type: "vf", q: "À vélo, la fonction « freiner » peut être assurée par plusieurs solutions techniques différentes.", ok: true, why: "Freins à patins, à disque ou par rétropédalage.", emoji: "🚴" },
        { type: "order", q: "Pour annoncer au loin un résultat de tennis : range ces moyens du plus ancien au plus récent.", items: ["Télégraphe", "Téléphone fixe", "Téléphone mobile", "Smartphone"], why: "XIXe siècle pour les deux premiers, fin XXe puis XXIe.", emoji: "🎾" },
        { type: "match", q: "Dans le sac de sport, associe chaque objet à son besoin.", pairs: [["Chronomètre", "mesurer un temps"], ["Casque de vélo", "protéger la tête"], ["Gourde", "boire pendant l'effort"], ["Raquette", "renvoyer la balle"]], why: "Un besoin, un objet.", emoji: "🏃" },
        { type: "input", q: "Une raquette plus légère arrive en magasin. Comment appelle-t-on une amélioration nouvelle mise sur le marché ?", ok: ["innovation", "une innovation", "l'innovation"], why: "L'invention devient innovation quand elle est diffusée.", emoji: "🎾" },
        { type: "qcm", q: "Pour une raquette de tennis, laquelle est une solution technique ?", a: ["un cordage tendu dans le cadre", "renvoyer la balle", "jouer au tennis", "être facile à manier"], why: "C'est un moyen concret.", emoji: "🎾", art: "tennis" }
      ]
    },
    {
      id: "4e-techno-chaines", title: "Chaînes d'énergie et d'information", theme: "Structure, fonctionnement, comportement", emoji: "🔋", art: "circuit",
      sheet: {
        hook: "Un lance-balles de tennis a des muscles et un cerveau. Découvre qui fait quoi.",
        blocks: [
          { h: "Chaîne d'énergie", t: "**Alimenter → Distribuer → Convertir → Transmettre**\n- Pile, interrupteur commandé, moteur, engrenages" },
          { h: "Chaîne d'information", t: "**Acquérir → Traiter → Communiquer**\n- Capteur, microcontrôleur (carte programmable), voyant ou liaison sans fil" },
          { h: "Capteur ou actionneur ?", t: "- **Capteur** : détecte et informe\n- **Actionneur** : agit (moteur, lampe, vérin)" }
        ],
        example: "Porte du gymnase : le détecteur voit la joueuse (acquérir), la carte décide (traiter), le moteur ouvre (convertir).",
        keys: ["Énergie : ADCT", "Information : ATC", "Le capteur informe, l'actionneur agit"],
        trap: "Dire qu'un moteur est un capteur.",
        tip: "Le capteur, ce sont les sens ; la carte, le cerveau ; l'actionneur, les muscles."
      },
      videos: [{ label: "Chaîne d'information et d'énergie", q: "technologie collège chaîne d'information chaîne d'énergie" }],
      quiz: [
        { type: "order", q: "Un lance-balles de tennis : remets sa chaîne d'énergie dans l'ordre.", items: ["Alimenter", "Distribuer", "Convertir", "Transmettre"], why: "De la source jusqu'au mouvement.", emoji: "🎾", art: "tennis" },
        { type: "order", q: "L'arbitrage électronique au tennis : remets sa chaîne d'information dans l'ordre.", items: ["Acquérir", "Traiter", "Communiquer"], why: "On capte, on décide, on transmet.", emoji: "🎾" },
        { type: "qcm", q: "Dans un gymnase connecté, lequel de ces composants est un capteur ?", a: ["détecteur de présence", "moteur", "haut-parleur", "ampoule"], why: "Il recueille une information.", emoji: "🏀" },
        { type: "qcm", q: "Dans un lance-balles, que convertit le moteur électrique ?", a: ["l'énergie électrique en énergie mécanique", "l'énergie mécanique en lumière", "la chaleur en son", "l'information en énergie"], why: "Il produit un mouvement.", emoji: "🎾" },
        { type: "vf", q: "Dans un tableau de score électronique, le microcontrôleur sert à traiter les informations.", ok: true, why: "Il exécute le programme.", emoji: "🏆" },
        { type: "vf", q: "Les DEL (LED) du tableau d'affichage d'un court de tennis sont des capteurs de température.", ok: false, why: "Elles émettent de la lumière.", emoji: "🎾" },
        { type: "match", q: "Un lance-balles de tennis de table : associe chaque composant à sa fonction.", pairs: [["Batterie", "alimenter"], ["Moteur", "convertir"], ["Engrenages", "transmettre"], ["Capteur", "acquérir"]], why: "Chacun son rôle.", emoji: "🏓" },
        { type: "qcm", q: "À l'arrivée d'un sprint, une cellule photoélectrique permet de détecter :", a: ["la lumière ou le passage d'un objet", "le goût", "le poids", "l'humidité du sol"], why: "Elle réagit à la lumière.", emoji: "🏃" }
      ]
    },
    {
      id: "4e-techno-reseaux", title: "Réseaux et données", theme: "Structure, fonctionnement, comportement", emoji: "📶", art: "network",
      sheet: {
        hook: "Quand tu envoies la vidéo de ton plus beau revers, elle voyage en petits paquets. Suis-les à la trace.",
        blocks: [
          { h: "Un réseau", t: "Des appareils reliés pour échanger : câble, **Wi-Fi**, Bluetooth, fibre.\n- **Switch** : relie les appareils d'un réseau local\n- **Routeur** : relie des réseaux entre eux" },
          { h: "S'identifier", t: "Chaque appareil connecté possède une **adresse IP**." },
          { h: "Les données", t: "Tout est codé en **bits** (0 ou 1). **1 octet = 8 bits**. 1 ko = 1000 octets." }
        ],
        example: "Au club : la tablette de l'arbitre → borne Wi-Fi → switch → routeur → Internet.",
        keys: ["1 octet = 8 bits", "Une adresse IP identifie un appareil sur le réseau", "Le routeur ouvre vers l'extérieur"],
        trap: "Confondre Wi-Fi et Internet : le Wi-Fi n'est qu'une liaison sans fil.",
        tip: "Octet comme « octo » : huit bras, huit bits."
      },
      videos: [{ label: "Les réseaux informatiques", q: "technologie collège réseau informatique adresse IP routeur" }],
      quiz: [
        { type: "input", q: "La montre de Lina, joueuse de tennis, compte ses données en octets. Combien de bits dans un octet ?", ok: ["8", "huit", "8 bits"], why: "Une valeur à connaître.", emoji: "🎾" },
        { type: "qcm", q: "Au club de tennis, qu'est-ce qui identifie la tablette des scores sur le réseau ?", a: ["son adresse IP", "sa couleur", "son mot de passe", "sa marque"], why: "Comme une adresse postale.", emoji: "🎾" },
        { type: "vf", q: "Au bord du court comme à la maison, le Wi-Fi est une liaison sans fil.", ok: true, why: "Le Wi-Fi utilise des ondes radio.", emoji: "🎾" },
        { type: "qcm", q: "Au club-house, quel appareil relie le réseau local à Internet ?", a: ["le routeur (la box)", "le clavier", "l'imprimante", "le tableau des scores"], why: "La box fait office de routeur.", emoji: "🏟️" },
        { type: "match", q: "Retransmettre un match de tennis : associe chaque liaison à son support.", pairs: [["Fibre optique", "lumière"], ["Câble Ethernet", "signal électrique"], ["Wi-Fi", "ondes radio"]], why: "Trois façons de transporter les données.", emoji: "🎾" },
        { type: "order", q: "Des stats aux vidéos d'un tournoi de tennis : range ces unités de la plus petite à la plus grande.", items: ["bit", "octet", "kilooctet", "mégaoctet", "gigaoctet"], why: "Chaque étage est plus gros.", emoji: "🎾" },
        { type: "vf", q: "Dans la montre de sport de Jade, un bit peut prendre dix valeurs différentes.", ok: false, why: "Seulement deux : 0 ou 1.", emoji: "🏃" },
        { type: "input", q: "Un score de match est stocké sur 3 octets. Combien de bits cela représente-t-il ?", ok: ["24", "24 bits"], why: "3 × 8 = 24.", emoji: "🎾" }
      ]
    },
    {
      id: "4e-techno-materiaux", title: "Les matériaux des objets techniques", theme: "Structure, fonctionnement, comportement", emoji: "🧱", art: "factory",
      sheet: {
        hook: "Pourquoi une raquette a-t-elle souvent un cadre en carbone et un manche entouré d'un grip souple ? Chaque matériau a ses super-pouvoirs.",
        blocks: [
          { h: "Les grandes familles", t: "- **Métaux et alliages** : acier, aluminium, cuivre\n- **Matières plastiques** : PET, PVC, polypropylène\n- **Céramiques et verres** : porcelaine, brique, verre\n- **Matériaux naturels** : bois, coton, cuir\n- **Composites** : des fibres (verre, carbone) noyées dans une résine" },
          { h: "Les propriétés qui comptent", t: "- **Masse volumique** : léger ou lourd à volume égal\n- **Résistance mécanique** : flexion, torsion, chocs\n- **Conductivité** électrique et thermique : conducteur ou isolant\n- **Résistance à la corrosion** et à l'eau" },
          { h: "Mettre en forme", t: "**Pliage**, **moulage**, **thermoformage**, **usinage** (on enlève de la matière), **impression 3D** (on en ajoute)." },
          { h: "Choisir", t: "On choisit selon le **cahier des charges** : propriétés, coût, procédé de fabrication, impact sur l'environnement et **recyclabilité**." }
        ],
        example: "Un cadre de vélo : en acier (solide et abordable), en aluminium (plus léger, ne rouille pas) ou en composite carbone (très léger et rigide, mais cher).",
        keys: ["Métaux, plastiques, céramiques et verres, naturels, composites", "Le choix du matériau suit le cahier des charges", "Une propriété se vérifie par un test"],
        trap: "Croire que tous les métaux rouillent : la rouille concerne le fer et l'acier, pas l'aluminium ni le cuivre.",
        tip: "Regarde les objets de ta chambre : pour chacun, trouve le matériau et la propriété qui justifie ce choix."
      },
      videos: [{ label: "Les familles de matériaux", q: "technologie collège familles de matériaux propriétés" }],
      quiz: [
        { type: "qcm", q: "Les projecteurs d'un court de tennis sont alimentés par des fils en cuivre, car ce métal :", a: ["conduit bien l'électricité", "est un isolant", "flotte sur l'eau", "est transparent"], why: "C'est un excellent conducteur.", emoji: "🎾" },
        { type: "qcm", q: "Après le match, on cuisine : pourquoi le manche d'une casserole est-il souvent en plastique ou en bois ?", a: ["Ce sont des isolants thermiques", "Ce sont de très bons conducteurs de chaleur", "Ils sont plus lourds que le métal", "Ils sont attirés par un aimant"], why: "La chaleur les traverse mal : on ne se brûle pas.", emoji: "⚽" },
        { type: "vf", q: "Certains cadres de vélo sont en acier : un alliage surtout de fer, avec un peu de carbone.", ok: true, why: "Au-delà d'environ 2 % de carbone, on parle de fonte.", emoji: "🚴" },
        { type: "vf", q: "Un aimant attire tous les métaux, même le cadre en aluminium d'une raquette.", ok: false, why: "Il n'attire ni l'aluminium ni le cuivre, par exemple.", emoji: "🎾" },
        { type: "match", q: "Du matériel de sport à la cuisine : associe chaque matériau à sa famille.", pairs: [["Aluminium", "métaux"], ["PVC", "matières plastiques"], ["Porcelaine", "céramiques"], ["Bois", "matériaux naturels"], ["Fibres de carbone + résine", "composites"]], why: "Cinq familles à connaître.", emoji: "🎾", art: "tennis" },
        { type: "input", q: "Coque de protège-tibia : chauffer une plaque de plastique puis lui donner la forme d'un moule, c'est le …", ok: ["thermoformage", "le thermoformage"], why: "« Thermo » = chaleur, « formage » = mise en forme.", emoji: "⚽" },
        { type: "input", q: "Pour un vélo : 1 cm³ d'aluminium pèse environ 2,7 g, 1 cm³ d'acier 7,8 g. Lequel est le plus léger à volume égal ?", ok: ["aluminium", "l'aluminium", "alu", "l'alu"], why: "2,7 g contre 7,8 g : l'aluminium est environ trois fois plus léger.", emoji: "🚴" },
        { type: "order", q: "Tous ces matériaux servent au sport : range-les du moins dense au plus dense.", items: ["Liège", "Aluminium", "Acier", "Plomb"], why: "Liège (volants) 0,2 ; aluminium 2,7 ; acier 7,8 ; plomb (lest) 11,3 g/cm³.", emoji: "🏸" }
      ]
    },
    {
      id: "4e-techno-depannage", title: "Diagnostiquer une panne et réparer", theme: "Structure, fonctionnement, comportement", emoji: "🔧", art: "gears",
      sheet: {
        hook: "Le compteur de ton vélo reste éteint : poubelle ? Surtout pas, mène l'enquête comme un détective !",
        blocks: [
          { h: "La démarche", t: "**Constater** le symptôme → **formuler des hypothèses** → **tester** une hypothèse à la fois → **réparer** → **vérifier** que tout refonctionne." },
          { h: "Tester", t: "- Commencer par le plus simple : pile, câble, interrupteur\n- Un **multimètre** mesure une tension (V), une intensité (A) ou une résistance (Ω), et teste la **continuité** d'un fil\n- Essayer avec un élément qui marche (une pile neuve)" },
          { h: "Réparer en sécurité", t: "- **Débrancher** ou retirer les piles avant d'ouvrir\n- Porter les protections adaptées (**EPI**)\n- Ne jamais percer ni écraser une batterie au lithium\n- Un appareil branché sur le secteur se confie à un adulte qualifié" },
          { h: "Réparable ?", t: "Un assemblage **démontable** (vis, clips) se répare plus facilement qu'un assemblage collé ou soudé. En France, des notes sur 10 (**réparabilité**, ou **durabilité** pour certains appareils) informent l'acheteur." }
        ],
        example: "La lampe de vélo est éteinte : pile vide ? On la remplace. Toujours rien ? On nettoie les contacts oxydés, puis on teste l'interrupteur, puis la DEL.",
        keys: ["Une hypothèse, un test", "Commencer par le plus simple : l'alimentation", "Toujours vérifier après la réparation"],
        trap: "Changer plusieurs pièces d'un coup : on ne sait plus quelle était la panne.",
        tip: "Avant de démonter, prends une photo : le remontage te remerciera."
      },
      videos: [{ label: "Diagnostiquer et réparer un objet", q: "technologie collège diagnostic de panne réparation objet technique" }],
      quiz: [
        { type: "order", q: "Le lance-balles du club est en panne ! Remets la démarche de dépannage dans l'ordre.", items: ["Constater le symptôme", "Formuler des hypothèses", "Tester les hypothèses", "Réparer", "Vérifier le fonctionnement"], why: "On ne répare qu'après avoir trouvé la cause.", emoji: "🎾" },
        { type: "qcm", q: "La télécommande du lance-balles ne réagit plus. Que vérifier en premier ?", a: ["les piles", "la carte électronique", "la couleur du boîtier", "la prise de l'antenne"], why: "On commence par le plus simple et le plus probable.", emoji: "🎾" },
        { type: "qcm", q: "La pile du chronomètre semble faible. Quel appareil mesure sa tension ?", a: ["un multimètre", "un thermomètre", "un dynamomètre", "un pied à coulisse"], why: "Réglé en voltmètre, il mesure des volts.", emoji: "⏱️" },
        { type: "input", q: "Le porte-bidon du vélo est fixé par vis. Un assemblage qu'on défait sans rien casser est un assemblage …", ok: ["démontable", "demontable"], why: "On peut le défaire et le refaire.", emoji: "🚴" },
        { type: "vf", q: "Avant d'ouvrir le tableau de score pour le réparer, on coupe son alimentation.", ok: true, why: "On débranche ou on retire les piles : pas de choc ni de court-circuit.", emoji: "🏆" },
        { type: "vf", q: "Percer la batterie au lithium gonflée d'un vélo électrique est sans danger.", ok: false, why: "Elle peut prendre feu : on la dépose dans un point de collecte.", emoji: "🚴" },
        { type: "match", q: "Pannes de sportif : associe chaque symptôme à une cause probable.", pairs: [["Frontale de trail qui faiblit", "piles presque vides"], ["Vélo qui freine mal", "patins de frein usés"], ["Chaîne de vélo qui saute", "dérailleur mal réglé"], ["Casque audio : un seul côté marche", "fil abîmé"]], why: "Le symptôme guide les hypothèses.", emoji: "🏃" },
        { type: "qcm", q: "Une petite pièce en plastique du lance-balles est cassée et introuvable. Comment sauver l'appareil ?", a: ["la modéliser puis l'imprimer en 3D", "tout jeter sans réfléchir", "la remplacer par du carton mouillé", "chauffer l'appareil entier"], why: "Fabriquer la pièce sur mesure prolonge la vie de l'appareil.", emoji: "🎾" }
      ]
    },
    {
      id: "4e-techno-programmer", title: "Programmer et prototyper", theme: "Création, conception, réalisation, innovations", emoji: "🤖", art: "robot",
      sheet: {
        hook: "Ton robot ramasseur de balles fonce dans le grillage ? C'est le programme qu'il faut gronder, pas lui.",
        blocks: [
          { h: "Algorithme et programme", t: "Un **algorithme** est une suite d'instructions. Un **programme** l'écrit dans un langage (blocs, Python)." },
          { h: "Les structures", t: "- **Séquence** : l'une après l'autre\n- **Condition** : si… alors… sinon\n- **Boucle** : répéter\n- **Variable** : valeur mémorisée" },
          { h: "Prototype", t: "Une première version réelle pour **tester**, mesurer les écarts avec le cahier des charges et **améliorer**." }
        ],
        example: "Robot tondeur du stade : répéter indéfiniment → si obstacle alors tourner, sinon avancer.",
        keys: ["Tester, corriger, recommencer", "La condition choisit, la boucle répète", "Un événement déclenche des actions"],
        trap: "Oublier la boucle : le robot ne vérifie l'obstacle qu'une seule fois.",
        tip: "Un bug ? Relis ton programme comme si tu étais le robot, ligne par ligne."
      },
      videos: [{ label: "Programmer un robot", q: "technologie collège programmation par blocs robot mBot" }],
      quiz: [
        { type: "qcm", q: "Pour qu'un lance-balles tire balle après balle sans fin, le programme utilise :", a: ["une boucle", "une variable", "un capteur", "une condition seule"], why: "La boucle infinie relance les instructions.", emoji: "🎾" },
        { type: "vf", q: "Comme un échauffement bien réglé, un algorithme est une suite ordonnée d'instructions.", ok: true, why: "Des étapes dans un ordre précis.", emoji: "🏃" },
        { type: "qcm", q: "Robot ramasse-balles : « Si obstacle alors tourner sinon avancer » est :", a: ["une structure conditionnelle", "une variable", "une boucle", "un capteur"], why: "Le programme choisit.", emoji: "🎾" },
        { type: "vf", q: "Un prototype de raquette sert à tester le produit avant la fabrication en série.", ok: true, why: "On corrige avant qu'il soit trop tard.", emoji: "🎾" },
        { type: "input", q: "Jeu vidéo de sport : points = 2, puis répéter 3 fois : ajouter 4 à points. Valeur finale ?", ok: ["14"], why: "2 + 3 × 4 = 14.", emoji: "🏆" },
        { type: "order", q: "Programmer un robot ramasse-balles : remets la démarche dans l'ordre.", items: ["Lire le cahier des charges", "Écrire l'algorithme", "Programmer", "Tester", "Corriger"], why: "On réfléchit avant de coder.", emoji: "🎾" },
        { type: "match", q: "Le programme d'un tableau de score de tennis : associe chaque brique à son rôle.", pairs: [["Variable", "mémorise une valeur"], ["Boucle", "répète"], ["Condition", "choisit"], ["Événement", "déclenche"]], why: "Les briques d'un programme.", emoji: "🎾" },
        { type: "qcm", q: "Au premier point d'un jeu de tennis, le programme affiche « 16 » au lieu de « 15 ». Cette erreur s'appelle :", a: ["un bug", "un octet", "un pixel", "un routeur"], why: "Et la corriger, c'est déboguer.", emoji: "🎾" }
      ]
    }
  ]
});

REV.add({
  level: "3e",
  subject: "techno",
  chapters: [
    {
      id: "3e-techno-cycledevie", title: "Cycle de vie et impacts", theme: "Les objets et les systèmes techniques", emoji: "♻️", art: "ecosystem",
      sheet: {
        hook: "Tes baskets ont peut-être fait la moitié du tour du monde avant leur premier match.",
        blocks: [
          { h: "Les étapes", t: "**Extraction** des matières → **fabrication** → **transport** → **utilisation** → **fin de vie**." },
          { h: "Analyser les impacts", t: "On regarde l'énergie consommée, les gaz à effet de serre, l'eau, les déchets, à **chaque** étape." },
          { h: "Agir", t: "**Écoconception**, réparer, réemployer, puis recycler. L'**indice de réparabilité** ou de durabilité aide à choisir." }
        ],
        example: "Pour le smartphone qui filme tes matchs, l'essentiel de l'empreinte carbone vient de la fabrication : le garder plus longtemps est très efficace.",
        keys: ["5 grandes étapes", "Réparer avant de remplacer", "DEEE : déchets électriques et électroniques"],
        trap: "Croire qu'un objet « zéro émission » à l'usage n'a aucun impact.",
        tip: "Du berceau à la tombe (ou mieux : au berceau suivant, grâce au recyclage)."
      },
      videos: [{ label: "Le cycle de vie d'un smartphone", q: "cycle de vie d'un smartphone impact environnement collège" }],
      quiz: [
        { type: "order", q: "La vie d'une raquette de tennis : remets son cycle de vie dans l'ordre.", items: ["Extraction", "Fabrication", "Transport", "Utilisation", "Fin de vie"], why: "De la mine à la déchèterie.", emoji: "🎾", art: "tennis" },
        { type: "qcm", q: "Noah suit ses entraînements sur son smartphone. Quelle étape de la vie de l'appareil pèse le plus sur le climat ?", a: ["la fabrication", "la recharge", "la vente en magasin", "le tri"], why: "Extraire et produire les composants coûte beaucoup.", emoji: "🏃" },
        { type: "vf", q: "Garder sa montre de sport plus longtemps réduit son impact.", ok: true, why: "On évite d'en fabriquer une nouvelle.", emoji: "⏱️" },
        { type: "vf", q: "On peut jeter un vieux chronomètre électronique dans les ordures ménagères.", ok: false, why: "C'est un DEEE : point de collecte.", emoji: "⏱️" },
        { type: "qcm", q: "Une marque de raquettes pratique l'écoconception. Cela consiste à :", a: ["réduire les impacts dès la conception", "peindre en vert", "vendre plus cher", "fabriquer des objets jetables"], why: "On agit avant de fabriquer.", emoji: "🎾" },
        { type: "match", q: "Au club de tennis, associe chaque action à son exemple.", pairs: [["Réparer", "changer un cordage cassé"], ["Réemployer", "donner sa raquette à un débutant"], ["Recycler", "fondre l'aluminium d'un vieux cadre"]], why: "Trois gestes différents.", emoji: "🎾" },
        { type: "input", q: "Montre GPS ou chrono : que signifie le second E de DEEE (déchets d'équipements électriques et …) ?", ok: ["électroniques", "electroniques", "électronique", "electronique"], why: "Ils suivent une filière spéciale.", emoji: "⏱️" },
        { type: "qcm", q: "Le tennis-club achète du matériel. Quel indicateur aide à choisir un appareil réparable ?", a: ["l'indice de réparabilité ou de durabilité", "le nombre de pixels", "la couleur", "le poids de la boîte"], why: "Affiché sur certains produits en France.", emoji: "🎾" }
      ]
    },
    {
      id: "3e-techno-ia", title: "Intelligence artificielle : comment elle apprend", theme: "Les objets et les systèmes techniques", emoji: "🧠", art: "robot",
      sheet: {
        hook: "Une appli distingue un coup droit d'un revers sur ta vidéo, ta messagerie trie les spams : mais qui leur a appris ?",
        blocks: [
          { h: "Apprendre avec des données", t: "Une IA à **apprentissage automatique** n'est pas programmée règle par règle : elle ajuste ses réglages à partir de très nombreux **exemples**, les données d'entraînement." },
          { h: "Les grands types", t: "- **Supervisé** : exemples **étiquetés** (une photo et le mot « chat »)\n- **Non supervisé** : pas d'étiquettes, l'IA forme des **groupes** qui se ressemblent\n- **Par renforcement** : essais, erreurs et **récompenses**\n- **Auto-supervisé** : elle s'entraîne à deviner un morceau caché des données, comme le mot suivant d'une phrase" },
          { h: "Des usages", t: "Reconnaître une image ou une voix, traduire, prévoir le trafic, recommander une vidéo, filtrer les spams, générer du texte ou des images." },
          { h: "Garder l'œil ouvert", t: "- **Biais** : des données déséquilibrées donnent des réponses déséquilibrées\n- Une IA peut **se tromper** avec aplomb : on vérifie\n- On protège ses **données personnelles**" }
        ],
        example: "Vidéos de tennis : on montre à l'IA des milliers d'images marquées « coup droit » ou « revers » (apprentissage supervisé). Elle classe ensuite les nouvelles.",
        keys: ["Supervisé : données étiquetées", "Non supervisé : des groupes sans étiquettes", "Renforcement : récompenses et pénalités"],
        trap: "Croire que l'IA comprend comme toi : elle calcule à partir de ses données, et peut inventer.",
        tip: "Des étiquettes ? Supervisé. Pas d'étiquettes ? Non supervisé. Des points à gagner ? Renforcement."
      },
      videos: [{ label: "Comment apprend une IA ?", q: "intelligence artificielle apprentissage supervisé non supervisé par renforcement expliqué collège" }],
      quiz: [
        { type: "qcm", q: "On entraîne une IA avec des milliers de vidéos marquées « coup droit » ou « revers ». C'est un apprentissage :", a: ["supervisé", "non supervisé", "par renforcement", "sans données"], why: "Chaque exemple porte une étiquette.", emoji: "🎾" },
        { type: "qcm", q: "Une IA reçoit des stats de joueurs sans étiquette et regroupe ceux qui se ressemblent. C'est un apprentissage :", a: ["non supervisé", "supervisé", "par renforcement", "par cœur"], why: "Elle découvre seule les groupes.", emoji: "⚽" },
        { type: "input", q: "Un robot apprend le ping-pong par essais et erreurs, avec des récompenses : c'est l'apprentissage par …", ok: ["renforcement", "le renforcement", "par renforcement"], why: "Il cherche à gagner le plus de récompenses.", emoji: "🏓" },
        { type: "vf", q: "Une IA qui sélectionne des joueurs peut reproduire les biais de ses données d'entraînement.", ok: true, why: "Des exemples déséquilibrés donnent des réponses déséquilibrées.", emoji: "🏀" },
        { type: "vf", q: "Interrogée sur les règles du tennis, une IA générative répond toujours juste.", ok: false, why: "Elle peut produire des erreurs très convaincantes : on vérifie avec des sources fiables.", emoji: "🎾" },
        { type: "match", q: "L'IA au club : associe chaque usage à un exemple.", pairs: [["Identification", "reconnaître un coup en vidéo"], ["Traduction", "passer d'une langue à une autre"], ["Recommandation", "proposer la prochaine vidéo d'entraînement"], ["Filtrage", "écarter les messages indésirables"]], why: "L'IA est déjà partout dans ton quotidien.", emoji: "🎾" },
        { type: "order", q: "Une IA doit juger si la balle est « in » ou « out » : remets l'apprentissage supervisé dans l'ordre.", items: ["Rassembler des exemples", "Étiqueter les exemples", "Entraîner le modèle", "Tester sur des exemples nouveaux", "Utiliser le modèle"], why: "On teste sur des données jamais vues avant de s'en servir.", emoji: "🎾", art: "court" },
        { type: "qcm", q: "Une IA n'a vu que des balles jaunes pendant son entraînement. Face à une balle orange, elle :", a: ["risque de se tromper", "réussit à coup sûr", "devient plus intelligente", "efface ses données"], why: "Elle reconnaît mal ce qu'elle n'a jamais vu.", emoji: "🎾" }
      ]
    },
    {
      id: "3e-techno-reseaux", title: "Réseaux, protocoles et cybersécurité", theme: "Structure, fonctionnement, comportement", emoji: "🔐", art: "network",
      sheet: {
        hook: "Ton mot de passe « tennis123 » ? Les pirates te remercient : monte ta garde !",
        blocks: [
          { h: "Protocoles", t: "Un **protocole** est un ensemble de règles pour communiquer.\n- **IP** : adresser et acheminer\n- **HTTP/HTTPS** : pages web\n- **DNS** : traduit un nom de domaine en adresse IP" },
          { h: "Client et serveur", t: "Le **client** demande, le **serveur** répond." },
          { h: "Se protéger", t: "Mots de passe longs et différents, **double authentification**, mises à jour, méfiance envers l'**hameçonnage**." }
        ],
        example: "Un SMS « votre licence sportive est bloquée, payez 1,99 € » avec un lien bizarre : hameçonnage. Ne clique pas.",
        keys: ["HTTPS = échanges chiffrés", "DNS = annuaire d'Internet", "Les mises à jour corrigent des failles"],
        trap: "Croire que le cadenas HTTPS garantit que le site est honnête : il garantit le chiffrement.",
        tip: "Un mot de passe est comme une brosse à dents : on ne le prête pas."
      },
      videos: [{ label: "Cybersécurité et hameçonnage", q: "Lumni cybersécurité hameçonnage mot de passe collège" }],
      quiz: [
        { type: "qcm", q: "Tu tapes l'adresse du site de ton club de tennis. Que fait le DNS ?", a: ["Il traduit un nom de domaine en adresse IP", "Il supprime les virus", "Il recharge la batterie", "Il compresse les images"], why: "C'est l'annuaire du réseau.", emoji: "🎾" },
        { type: "vf", q: "Avec HTTPS, les échanges entre ton navigateur et le site de réservation des courts sont chiffrés.", ok: true, why: "Le S signifie sécurisé.", emoji: "🎾" },
        { type: "qcm", q: "Ce serveur-là ne sert pas au tennis ! Pour une page web, le serveur :", a: ["répond aux demandes du client", "est toujours ton téléphone", "tape au clavier", "remplace l'écran"], why: "Le client demande, le serveur sert.", emoji: "🎾" },
        { type: "qcm", q: "Pour ton compte sur le site du club, quel est le mot de passe le plus solide ?", a: ["Une longue phrase secrète avec chiffres et symboles", "Ta date de naissance", "123456", "Le nom de ton club"], why: "Long et imprévisible.", emoji: "🏆" },
        { type: "input", q: "SMS piège : « Billets gagnés pour la finale, connecte-toi ! » Comment appelle-t-on cette arnaque ?", ok: ["hameçonnage", "hameconnage", "phishing", "l'hameçonnage", "l'hameconnage", "le phishing", "smishing", "le smishing"], why: "Le pirate « pêche » tes données.", emoji: "🎣" },
        { type: "vf", q: "Utiliser le même mot de passe pour le club, la messagerie et les jeux est une bonne idée.", ok: false, why: "Une fuite ouvrirait tous tes comptes.", emoji: "🏆" },
        { type: "match", q: "Le réseau du club-house : associe chaque terme à sa mission.", pairs: [["IP", "adressage"], ["HTTP", "pages web"], ["DNS", "noms de domaine"], ["Wi-Fi", "liaison radio"]], why: "Chacun sa mission.", emoji: "⚽" },
        { type: "vf", q: "Mettre à jour l'appli de ton club aide à corriger des failles de sécurité.", ok: true, why: "Ne repousse pas éternellement les mises à jour.", emoji: "🏃" }
      ]
    },
    {
      id: "3e-techno-systemes", title: "Systèmes automatisés et comportement", theme: "Structure, fonctionnement, comportement", emoji: "🏠", art: "circuit",
      sheet: {
        hook: "Les projecteurs du court qui s'allument tout seuls à la nuit tombée : magie ? Non, automatisme.",
        blocks: [
          { h: "Signaux", t: "- **Logique (tout ou rien)** : deux états (bouton appuyé ou non)\n- **Analogique** : varie en continu (température)\n- **Numérique** : suite de 0 et de 1" },
          { h: "Boucle de décision", t: "Le **capteur** mesure, la carte compare à une **consigne** (seuil), l'**actionneur** agit." },
          { h: "Écarts", t: "On compare les **performances mesurées** à celles du cahier des charges ou de la **simulation**." }
        ],
        example: "Chauffage du vestiaire : si température < 19 °C alors allumer, sinon éteindre.",
        keys: ["Consigne = valeur visée", "Analogique : continu ; logique : 2 états", "Mesurer pour valider"],
        trap: "Confondre la consigne (ce qu'on veut) et la mesure (ce qu'on a).",
        tip: "Logique = interrupteur ; analogique = variateur."
      },
      videos: [{ label: "Capteurs et signaux", q: "technologie 3ème signal logique analogique numérique capteur" }],
      quiz: [
        { type: "qcm", q: "Sur un lance-balles, le bouton poussoir « tir » délivre un signal :", a: ["logique (tout ou rien)", "analogique", "sonore", "thermique"], why: "Appuyé ou non.", emoji: "🎾" },
        { type: "vf", q: "La température d'un gymnase est une grandeur qui varie de façon continue.", ok: true, why: "On parle de grandeur analogique.", emoji: "🏀" },
        { type: "qcm", q: "Chauffage du vestiaire réglé sur 19 °C : la valeur 19 °C est :", a: ["la consigne", "la mesure", "l'actionneur", "le capteur"], why: "C'est la valeur visée.", emoji: "⚽" },
        { type: "qcm", q: "Au gymnase : si température < 19 alors chauffer sinon arrêter. À 21 °C :", a: ["le chauffage s'arrête", "le chauffage s'allume", "rien n'est mesuré", "la consigne change"], why: "21 n'est pas inférieur à 19.", emoji: "🏐" },
        { type: "match", q: "Dans un complexe de tennis connecté, associe chaque capteur à sa grandeur.", pairs: [["Thermistance", "température"], ["Photorésistance", "lumière"], ["Microphone", "son"], ["Capteur à ultrasons", "distance"]], why: "À chaque grandeur son capteur.", emoji: "🎾" },
        { type: "order", q: "Éclairage automatique d'un court : remets son fonctionnement dans l'ordre.", items: ["Mesurer la luminosité", "Comparer au seuil", "Commander les projecteurs", "Les projecteurs s'allument"], why: "Acquérir, traiter, agir.", emoji: "🎾", art: "court" },
        { type: "vf", q: "Simuler la trajectoire d'une balle sur ordinateur remplace toujours les essais réels.", ok: false, why: "On compare les deux pour vérifier.", emoji: "🎾" },
        { type: "input", q: "Dans un lance-balles, comment appelle-t-on le composant qui agit, comme le moteur ?", ok: ["actionneur", "un actionneur", "l'actionneur"], why: "Il réalise l'action.", emoji: "🎾" }
      ]
    },
    {
      id: "3e-techno-projet", title: "Démarche de projet et modélisation", theme: "Création, conception, réalisation, innovations", emoji: "🛠️", art: "cube",
      sheet: {
        hook: "Imaginer, dessiner en 3D, imprimer : et si ton support pour filmer tes services devenait réel ?",
        blocks: [
          { h: "La démarche", t: "Besoin → cahier des charges → **recherche de solutions** → choix → **prototype** → tests → amélioration." },
          { h: "Travailler en équipe", t: "Répartir les **rôles** et planifier les tâches (un **diagramme de Gantt** les place dans le temps)." },
          { h: "Modéliser", t: "La **CAO** (conception assistée par ordinateur) crée un modèle 3D. Ensuite : **impression 3D** (ajout de matière) ou usinage (retrait de matière)." }
        ],
        example: "Support de téléphone pour filmer au tennis : croquis → modèle 3D → impression → il bascule → on élargit la base → nouvel essai.",
        keys: ["CAO = modèle 3D", "Impression 3D = fabrication additive", "Tester puis améliorer"],
        trap: "Se jeter sur la première idée sans comparer de solutions.",
        tip: "Raté au premier essai ? Bravo, tu as un prototype et une piste."
      },
      videos: [{ label: "CAO et impression 3D", q: "technologie collège CAO impression 3D prototype" }],
      quiz: [
        { type: "qcm", q: "La future raquette de Jade se dessine en CAO. Que signifie CAO ?", a: ["conception assistée par ordinateur", "calcul automatique d'objets", "carte d'acquisition officielle", "contrôle après opération"], why: "On modélise à l'écran.", emoji: "🎾" },
        { type: "vf", q: "Imprimer en 3D une pièce de vélo, c'est de la fabrication additive.", ok: true, why: "La matière est ajoutée couche par couche.", emoji: "🚴" },
        { type: "qcm", q: "Pour fabriquer une pièce de vélo, on peut utiliser le fraisage. Ce procédé :", a: ["enlève de la matière", "ajoute des couches", "colle deux pièces", "peint la pièce"], why: "L'outil coupe des copeaux.", emoji: "🚴" },
        { type: "qcm", q: "Dans l'équipe projet « raquette », un diagramme de Gantt sert à :", a: ["planifier les tâches dans le temps", "dessiner une pièce en 3D", "mesurer une tension", "programmer un robot"], why: "Chaque tâche a sa barre.", emoji: "🎾" },
        { type: "order", q: "Projet « porte-raquettes » : remets la démarche de projet dans l'ordre.", items: ["Identifier le besoin", "Rédiger le cahier des charges", "Chercher des solutions", "Réaliser un prototype", "Tester"], why: "Du besoin à la validation.", emoji: "🎾" },
        { type: "vf", q: "Après les essais sur le court, on ne doit plus modifier le prototype de raquette.", ok: false, why: "Les tests servent justement à l'améliorer.", emoji: "🎾" },
        { type: "match", q: "De l'idée à la raquette en magasin : associe chaque étape à sa définition.", pairs: [["Croquis", "dessin rapide à main levée"], ["Modèle 3D", "objet virtuel"], ["Prototype", "premier objet réel"], ["Série", "production en nombre"]], why: "De l'idée à l'usine.", emoji: "🎾", art: "tennis" },
        { type: "input", q: "Pour créer un support de raquette couche par couche, on utilise une imprimante …", ok: ["3D", "3 D", "imprimante 3D"], why: "L'imprimante 3D.", emoji: "🎾" }
      ]
    }
  ]
});
