REV.add({
  level: "2de",
  subject: "snt",
  chapters: [
    {
      id: "2de-snt-internet", title: "Internet", theme: "Internet", emoji: "🌐", art: "network",
      sheet: {
        hook: "Le résumé d'un match joué à Melbourne arrive sur ton écran en un instant, après avoir peut-être traversé des océans. Comment ?",
        blocks: [
          { h: "Un réseau de réseaux", t: "Internet relie des réseaux du monde entier : câbles (y compris **sous-marins**), fibres, ondes." },
          { h: "TCP/IP", t: "- **IP** : adresse et achemine les **paquets** de routeur en routeur\n- **TCP** : découpe, vérifie et remet les paquets en ordre" },
          { h: "Adresses et noms", t: "- IPv4 : 4 nombres de 0 à 255 (32 bits) ; IPv6 : 128 bits\n- **DNS** : nom de domaine → adresse IP" }
        ],
        example: "La caméra Wi-Fi d'un club de tennis peut avoir l'adresse 192.168.1.10 : une IPv4 typique d'un réseau local.",
        keys: ["Les données voyagent par paquets", "TCP fiabilise, IP achemine", "Le DNS est l'annuaire"],
        trap: "Confondre Internet (le réseau) et le Web (un service qui l'utilise).",
        tip: "Internet, ce sont les routes ; le Web, les boutiques au bord."
      },
      videos: [{ label: "Comment fonctionne Internet", q: "SNT seconde Internet protocole TCP IP paquets DNS" }],
      quiz: [
        { type: "vf", q: "Tom suit un tournoi de tennis en ligne et écrit : « Internet et le Web, c'est la même chose ».", ok: false, why: "Le Web est un des services d'Internet.", emoji: "🕸️" },
        { type: "qcm", q: "Les points d'un match arrivent sur ton mobile. Quel protocole livre tous les paquets, en ordre ?", a: ["TCP", "IP", "DNS", "HTML"], why: "TCP contrôle la transmission.", emoji: "📦" },
        { type: "qcm", q: "Le tableau de score connecté du club a une adresse IPv4. Laquelle est valide ?", a: ["192.168.1.10", "300.12.4.1", "192.168.1", "www.exemple.fr"], why: "Quatre nombres compris entre 0 et 255.", emoji: "🏠" },
        { type: "input", q: "La caméra d'un court a une adresse IPv4. Sur combien de bits est-elle codée ?", ok: ["32", "32 bits"], why: "4 octets = 32 bits.", emoji: "🎥" },
        { type: "qcm", q: "Tu tapes le nom de domaine du site de ton club. Quel service le traduit en adresse IP ?", a: ["DNS", "GPS", "CSV", "HTTP"], why: "Domain Name System.", emoji: "📒" },
        { type: "order", q: "Tu envoies la photo de ton smash : remets l'envoi dans l'ordre.", items: ["Découpage en paquets", "Envoi de routeur en routeur", "Réception des paquets", "Réassemblage"], why: "Comme un puzzle expédié en plusieurs colis.", emoji: "🎾" },
        { type: "vf", q: "Des câbles sous-marins transportent une grande partie du trafic entre continents, scores compris.", ok: true, why: "Bien plus que les satellites.", emoji: "🌊" },
        { type: "match", q: "Dans le réseau, chacun a son poste, comme dans une équipe. Associe.", pairs: [["Routeur", "oriente les paquets"], ["Serveur", "fournit un service"], ["Client", "envoie une demande"], ["FAI", "fournit l'accès à Internet"]], why: "Les acteurs du réseau.", emoji: "🤝" }
      ]
    },
    {
      id: "2de-snt-web", title: "Le Web", theme: "Le Web", emoji: "🕸️", art: "globe",
      sheet: {
        hook: "Scores, vidéos, planning du club : des milliards de pages à portée de pouce, grâce à une idée née dans un labo de physique.",
        blocks: [
          { h: "Naissance", t: "**Tim Berners-Lee** invente le Web au **CERN** à partir de 1989 : des pages reliées par des **liens hypertextes**." },
          { h: "Les briques", t: "- **URL** : l'adresse d'une ressource\n- **HTTP/HTTPS** : le protocole d'échange\n- **HTML** : la structure ; **CSS** : le style" },
          { h: "Moteurs et traces", t: "Un moteur **explore**, **indexe** et **classe** les pages. Les **cookies** gardent des informations sur ta navigation." }
        ],
        example: "Dans https://www.exemple.fr/tennis/scores.html : protocole https, domaine www.exemple.fr, chemin /tennis/scores.html.",
        keys: ["HTML structure, CSS habille", "Le premier résultat n'est pas forcément le plus fiable", "La navigation privée ne rend pas anonyme"],
        trap: "Croire que la navigation privée cache tout au fournisseur d'accès et aux sites.",
        tip: "HTML = le squelette, CSS = les vêtements."
      },
      videos: [{ label: "Le Web en SNT", q: "SNT seconde le Web HTML URL HTTP moteur de recherche" }],
      quiz: [
        { type: "qcm", q: "Avant de lire des scores en ligne, il a fallu inventer le Web. Qui est à son origine ?", a: ["Tim Berners-Lee", "Alan Turing", "Steve Jobs", "Ada Lovelace"], why: "Au CERN, à partir de 1989.", emoji: "👨‍🔬" },
        { type: "qcm", q: "Pour créer la page web du club de tennis, quel langage décrit sa structure ?", a: ["HTML", "CSS", "HTTP", "DNS"], why: "CSS gère la présentation.", emoji: "🏗️" },
        { type: "vf", q: "Tu cherches une raquette en navigation privée : cela te rend totalement anonyme sur le Web.", ok: false, why: "Elle évite surtout de garder l'historique sur l'appareil.", emoji: "🕵️" },
        { type: "input", q: "Une boutique de sport dépose de petits fichiers dans ton navigateur. Comment s'appellent-ils ?", ok: ["cookies", "cookie", "les cookies", "des cookies", "un cookie", "témoins de connexion"], why: "Ils mémorisent préférences ou suivi.", emoji: "🍪" },
        { type: "match", q: "Le site d'un tournoi de tennis : associe.", pairs: [["URL", "adresse d'une ressource"], ["HTTP", "protocole d'échange"], ["HTML", "structure de la page"], ["CSS", "mise en forme"]], why: "Les quatre briques.", emoji: "🎾" },
        { type: "order", q: "Remets dans l'ordre le travail d'un moteur qui répond sur les règles du tennis.", items: ["Explorer les pages", "Les indexer", "Recevoir la requête", "Classer et afficher"], why: "L'index est préparé à l'avance.", emoji: "🔎" },
        { type: "vf", q: "Pour payer ta licence de tennis en ligne : « https » dans l'URL indique un échange chiffré.", ok: true, why: "Le s signifie secure.", emoji: "🔒" },
        { type: "qcm", q: "Sur le site d'un club sportif, un lien hypertexte permet :", a: ["de passer d'une ressource à une autre", "de chiffrer un disque", "de géolocaliser", "de prendre une photo"], why: "C'est le cœur de la « toile ».", emoji: "🔗" }
      ]
    },
    {
      id: "2de-snt-reseauxsociaux", title: "Les réseaux sociaux", theme: "Les réseaux sociaux", emoji: "💬", art: "phone",
      sheet: {
        hook: "Entre toi et ta championne préférée, il n'y a peut-être que quelques poignées de main, comme au filet.",
        blocks: [
          { h: "Des graphes", t: "Les membres sont des **sommets**, les liens des **arêtes**. La **distance** entre deux personnes est le plus petit nombre de liens." },
          { h: "Modèle économique", t: "Souvent gratuits, ils vivent de la **publicité ciblée** grâce à tes données. Des **algorithmes** choisissent ce que tu vois." },
          { h: "Se protéger", t: "Régler la confidentialité, réfléchir avant de publier. **Cyberharcèlement** : en parler et appeler le **3018**." }
        ],
        example: "Lina joue avec Tom et Tom avec Sam : si Lina et Sam ne sont pas liés directement, la distance Lina–Sam est 2.",
        keys: ["Petit monde : de courtes chaînes relient les gens", "Bulle de filtres : on revoit ce qu'on aime déjà", "Ce qui est publié peut rester"],
        trap: "Croire qu'un message supprimé a disparu : il a pu être capturé.",
        tip: "Avant de poster : « Est-ce que je l'afficherais dans le couloir du lycée ? »."
      },
      videos: [{ label: "Réseaux sociaux et graphes", q: "SNT seconde réseaux sociaux graphe petit monde" }],
      quiz: [
        { type: "qcm", q: "Dans le graphe d'un réseau de joueurs de tennis, une personne est représentée par :", a: ["un sommet", "une arête", "un octet", "une URL"], why: "Les liens sont les arêtes.", emoji: "🎾" },
        { type: "input", q: "Lina a joué avec Tom, Tom avec Jade, Lina jamais avec Jade. Distance Lina–Jade dans ce graphe ?", ok: ["2", "deux"], why: "Deux liens à parcourir.", emoji: "📏" },
        { type: "vf", q: "Beaucoup de réseaux gratuits pleins de vidéos de sport vivent de la publicité ciblée.", ok: true, why: "Tes données servent au ciblage.", emoji: "💰" },
        { type: "qcm", q: "Sur les réseaux d'un fan de tennis, la « bulle de filtres » désigne :", a: ["le fait de voir surtout des contenus proches de ses goûts", "un filtre photo rond", "un antivirus", "un forfait mobile"], why: "L'algorithme te ressert ce que tu aimes.", emoji: "🫧" },
        { type: "input", q: "Quel numéro à 4 chiffres aide les jeunes victimes de cyberharcèlement ?", ok: ["3018", "le 3018"], why: "Gratuit et confidentiel.", emoji: "🆘" },
        { type: "vf", q: "Yanis supprime la vidéo de son service raté : elle a disparu partout, c'est garanti.", ok: false, why: "Des copies et captures peuvent exister.", emoji: "📸" },
        { type: "qcm", q: "Combien de poignées de main jusqu'à une star du tennis ? Le « petit monde » (1967) fut testé par :", a: ["Stanley Milgram", "Isaac Newton", "Marie Curie", "Louis Pasteur"], why: "Des lettres transmises de connaissance en connaissance.", emoji: "🤝" },
        { type: "match", q: "Le réseau d'un club : associe le vocabulaire des graphes.", pairs: [["Sommet", "membre"], ["Arête", "lien"], ["Degré", "nombre de liens d'un sommet"], ["Distance", "plus court nombre de liens"]], why: "Le vocabulaire de base.", emoji: "🔗" }
      ]
    },
    {
      id: "2de-snt-donnees", title: "Les données structurées", theme: "Les données structurées et leur traitement", emoji: "🗃️", art: "stats",
      sheet: {
        hook: "Ton carnet de matchs trié par adversaire, c'est déjà une base de données.",
        blocks: [
          { h: "Une table", t: "Des **objets** (lignes) décrits par des **descripteurs** (colonnes). Format simple : **CSV** (valeurs séparées par des virgules ou des points-virgules)." },
          { h: "Traiter", t: "**Filtrer**, **trier**, **calculer**, croiser des tables. Les **métadonnées** sont des données sur les données." },
          { h: "Droits et environnement", t: "Le **RGPD** (appliqué depuis 2018) protège les données personnelles ; en France, la **CNIL** veille. Les **centres de données** consomment de l'énergie." }
        ],
        example: "joueuse;adversaire;durée\nLina;Jade;75 → un objet (le match) avec 3 descripteurs.",
        keys: ["Ligne = objet, colonne = descripteur", "Droit d'accès, de rectification, d'effacement", "Le cloud, ce sont des ordinateurs bien réels"],
        trap: "Penser que « le cloud » n'a pas d'impact matériel.",
        tip: "CSV = « Colonnes Séparées par des Virgules » (à peu près !)."
      },
      videos: [{ label: "Données structurées et CSV", q: "SNT seconde données structurées fichier CSV descripteurs" }],
      quiz: [
        { type: "qcm", q: "Dans la table des licenciés d'un club de tennis, une colonne correspond à :", a: ["un descripteur", "un objet", "un fichier", "un serveur"], why: "Elle décrit une caractéristique.", emoji: "📊" },
        { type: "input", q: "Le coach exporte les scores. Quelle extension signifie « valeurs séparées par des virgules » ?", ok: ["csv", ".csv"], why: "Comma-separated values.", emoji: "📄" },
        { type: "vf", q: "La date et le lieu enregistrés dans le fichier d'une photo de match sont des métadonnées.", ok: true, why: "Ils décrivent la donnée.", emoji: "🏷️" },
        { type: "qcm", q: "La liste des licenciés contient des données personnelles. Quel texte européen les protège ?", a: ["le RGPD", "le DNS", "le HTML", "le GPS"], why: "Règlement général sur la protection des données.", emoji: "🛡️" },
        { type: "qcm", q: "En France, quelle autorité veille sur les données personnelles, sportifs compris ?", a: ["la CNIL", "la SNCF", "l'INSEE", "Météo-France"], why: "Commission nationale de l'informatique et des libertés.", emoji: "🏅" },
        { type: "match", q: "Stats d'un tournoi de tennis : associe l'opération à son exemple.", pairs: [["Trier", "ranger les scores par ordre croissant"], ["Filtrer", "garder les joueuses de 2de B"], ["Calculer", "faire la moyenne des aces"]], why: "Trois traitements courants.", emoji: "🎾" },
        { type: "vf", q: "Les centres de données qui stockent les vidéos de matchs consomment beaucoup d'électricité.", ok: true, why: "Serveurs et refroidissement.", emoji: "🔌" },
        { type: "input", q: "Table de 5 matchs et 3 descripteurs : combien de valeurs (sans la ligne de titres) ?", ok: ["15"], why: "5 × 3 = 15.", emoji: "🧮" }
      ]
    },
    {
      id: "2de-snt-localisation", title: "Localisation, cartographie et mobilité", theme: "Localisation, cartographie et mobilité", emoji: "🗺️", art: "globe",
      sheet: {
        hook: "Ta montre dessine ton footing rue par rue. Mais comment sait-elle où tu es ?",
        blocks: [
          { h: "Satellites", t: "**GPS** (américain), **Galileo** (européen). Le récepteur mesure le temps de trajet des signaux pour calculer des distances. Il faut au moins **4 satellites**." },
          { h: "Cartes numériques", t: "Des couches d'informations superposées. **OpenStreetMap** est une carte collaborative." },
          { h: "Itinéraires", t: "Le réseau routier est un **graphe** ; un algorithme cherche le chemin le plus court. La trame **NMEA** transporte les données de position." }
        ],
        example: "Pendant ton footing, le signal d'un satellite met environ 0,07 s à parcourir 21 000 km (à 300 000 km/s).",
        keys: ["4 satellites au minimum", "Le récepteur GPS reçoit, il n'émet pas vers les satellites", "Couper la localisation protège ta vie privée"],
        trap: "Croire que les satellites te suivent : c'est ton appareil (et ses applis) qui calcule et peut partager ta position.",
        tip: "Trois satellites pour la position, un quatrième pour mettre les montres à l'heure."
      },
      videos: [{ label: "Comment marche le GPS", q: "SNT seconde géolocalisation GPS trilatération satellites" }],
      quiz: [
        { type: "qcm", q: "Ta montre de sport peut utiliser le système européen de navigation par satellites. Lequel ?", a: ["Galileo", "GPS", "GLONASS", "BeiDou"], why: "GPS est américain, GLONASS russe, BeiDou chinois.", emoji: "⌚" },
        { type: "input", q: "Pour situer précisément ta course sur la carte, combien de satellites au minimum ?", ok: ["4", "quatre"], why: "Trois inconnues de position et l'horloge.", emoji: "🏃" },
        { type: "vf", q: "Le récepteur GPS d'une montre de sport doit envoyer un signal aux satellites.", ok: false, why: "Il se contente d'écouter.", emoji: "📡" },
        { type: "qcm", q: "Pour repérer les courts de tennis près de chez toi, tu ouvres OpenStreetMap. C'est :", a: ["une carte libre et collaborative", "un réseau social de photos", "un satellite", "un protocole de messagerie"], why: "Chacun peut contribuer.", emoji: "🗺️" },
        { type: "qcm", q: "Pour calculer l'itinéraire vers un tournoi, le réseau routier est modélisé par :", a: ["un graphe", "une photo", "un fichier audio", "un pixel"], why: "Carrefours = sommets, routes = arêtes.", emoji: "🚏" },
        { type: "vf", q: "La photo d'un ace prise au smartphone peut contenir le lieu de la prise de vue.", ok: true, why: "Dans ses métadonnées, si la localisation est activée.", emoji: "🎾" },
        { type: "order", q: "Ta montre de sport se localise : remets les étapes dans l'ordre.", items: ["Les satellites émettent", "Le récepteur capte les signaux", "Il calcule les distances", "Il en déduit la position"], why: "C'est la trilatération.", emoji: "🧭" },
        { type: "match", q: "La trace d'un trail : associe.", pairs: [["Latitude", "Nord ou Sud"], ["Longitude", "Est ou Ouest"], ["Altitude", "hauteur"], ["NMEA", "format de trame"]], why: "Les coordonnées et leur transport.", emoji: "⛰️" }
      ]
    },
    {
      id: "2de-snt-embarque", title: "Informatique embarquée et objets connectés", theme: "Informatique embarquée et objets connectés", emoji: "⌚", art: "circuit",
      sheet: {
        hook: "Ta montre de sport, le chrono du gymnase, le vélo électrique : des ordinateurs se cachent partout.",
        blocks: [
          { h: "Système embarqué", t: "Un système informatique intégré dans un objet, dédié à des tâches précises." },
          { h: "Ses composants", t: "- **Capteurs** : mesurent\n- **Microcontrôleur** : calcule et décide\n- **Actionneurs** : agissent\n- **IHM** : interface homme-machine" },
          { h: "Objets connectés", t: "Reliés à un réseau, ils échangent des données. Attention à la **sécurité** et à la vie privée." }
        ],
        example: "Montre de sport en plein match : capteur cardiaque → calcul → affichage → envoi au téléphone en Bluetooth.",
        keys: ["Capteur → traitement → actionneur", "IHM : boutons, écran, voix", "Changer le mot de passe par défaut"],
        trap: "Croire qu'un système embarqué est forcément connecté à Internet.",
        tip: "Embarqué = l'ordinateur monte à bord de l'objet."
      },
      videos: [{ label: "Objets connectés et systèmes embarqués", q: "SNT seconde informatique embarquée objets connectés capteurs actionneurs" }],
      quiz: [
        { type: "qcm", q: "Dans un club de tennis, lequel contient un système embarqué ?", a: ["un lance-balles programmable", "un filet", "un tube de balles", "un banc en bois"], why: "Il exécute des programmes.", emoji: "🎾" },
        { type: "vf", q: "Tous les systèmes embarqués, comme un chrono de piscine, sont connectés à Internet.", ok: false, why: "Beaucoup fonctionnent seuls.", emoji: "⏱️" },
        { type: "input", q: "Les boutons d'un lance-balles font partie de son IHM. IHM : interface homme-…", ok: ["machine", "interface homme machine", "interface homme-machine"], why: "Ce qui permet à l'humain d'interagir.", emoji: "🖐️" },
        { type: "qcm", q: "Dans une montre de running, lequel est un actionneur ?", a: ["un moteur vibrant", "un capteur de température", "un bouton", "un microphone"], why: "Il agit sur le monde.", emoji: "📳" },
        { type: "order", q: "Arrosage automatique d'un terrain de foot : remets le fonctionnement dans l'ordre.", items: ["Mesure par un capteur", "Traitement par le microcontrôleur", "Commande d'un actionneur"], why: "Percevoir, décider, agir.", emoji: "⚽" },
        { type: "match", q: "Montre connectée d'une joueuse de tennis : associe.", pairs: [["Capteur optique", "rythme cardiaque"], ["Accéléromètre", "mouvements"], ["Vibreur", "alerte"], ["Bluetooth", "liaison avec le téléphone"]], why: "Chaque composant a son rôle.", emoji: "⌚" },
        { type: "vf", q: "Laisser le mot de passe d'usine à la caméra connectée d'un court est risqué.", ok: true, why: "Il est souvent connu de tous.", emoji: "📹" },
        { type: "qcm", q: "Dans le compteur d'un vélo, un microcontrôleur est :", a: ["un petit circuit qui exécute un programme", "un type de batterie", "un câble sous-marin", "un format d'image"], why: "Le cerveau de l'objet.", emoji: "🚴" }
      ]
    },
    {
      id: "2de-snt-photo", title: "La photographie numérique", theme: "La photographie numérique", emoji: "📸", art: "phone",
      sheet: {
        hook: "La photo de ton plus beau smash n'est qu'un immense tableau de nombres. Même sous ton meilleur profil.",
        blocks: [
          { h: "Pixels", t: "Une image est une grille de **pixels**. **Définition** = nombre total de pixels. **Résolution** = pixels par unité de longueur (ex. par pouce)." },
          { h: "Couleurs", t: "Code **RVB** : rouge, vert, bleu, chacun de 0 à 255 (1 octet)." },
          { h: "Du capteur au fichier", t: "Le **capteur** reçoit la lumière, des **algorithmes** traitent l'image, le fichier garde des métadonnées **EXIF**." }
        ],
        example: "La photo du podium : 4000 × 3000 = 12 000 000 pixels, soit 12 mégapixels.",
        keys: ["(0,0,0) noir ; (255,255,255) blanc", "24 bits = 3 octets par pixel", "EXIF : date, appareil, parfois position"],
        trap: "Penser que plus de mégapixels = forcément meilleure photo.",
        tip: "RVB : trois lampes de couleur ; toutes à fond donnent du blanc."
      },
      videos: [{ label: "L'image numérique", q: "SNT seconde photographie numérique pixel RVB définition résolution" }],
      quiz: [
        { type: "qcm", q: "Tu dessines une balle en RVB (255, 0, 0). De quelle couleur est-elle ?", a: ["rouge", "vert", "bleu", "blanc"], why: "Seul le rouge est au maximum.", emoji: "🔴" },
        { type: "qcm", q: "Sur la photo d'un match, un pixel RVB (0, 0, 0) est :", a: ["noir", "blanc", "gris", "jaune"], why: "Aucune lumière.", emoji: "⚫" },
        { type: "input", q: "La photo de ton service fait 4000 × 3000 pixels. Combien de mégapixels ?", ok: ["12", "12 Mpx", "12 mégapixels"], why: "12 000 000 pixels.", emoji: "🎾" },
        { type: "input", q: "Sur la photo, la part de rouge d'un maillot tient sur un octet. Combien de valeurs possibles ?", ok: ["256"], why: "De 0 à 255, soit 2⁸.", emoji: "👕" },
        { type: "vf", q: "La définition d'une photo de podium est son nombre total de pixels.", ok: true, why: "Largeur × hauteur.", emoji: "🏆" },
        { type: "qcm", q: "Une icône de balle non compressée fait 100 × 100 pixels en 24 bits. Quel est son poids ?", a: ["30 000 octets", "10 000 octets", "240 000 octets", "2 400 octets"], why: "10 000 pixels × 3 octets.", emoji: "⚖️" },
        { type: "order", q: "Photo du smash de Yanis : remets sa fabrication dans l'ordre.", items: ["La lumière traverse l'objectif", "Le capteur la reçoit", "Les algorithmes traitent", "Le fichier est enregistré"], why: "De la scène au stockage.", emoji: "📷" },
        { type: "vf", q: "Les métadonnées EXIF d'une photo d'entraînement de tennis peuvent révéler où elle a été prise.", ok: true, why: "Vérifie avant de partager.", emoji: "📍" }
      ]
    }
  ]
});
