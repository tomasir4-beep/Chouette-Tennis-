REV.add({
level: "4e", subject: "svt", chapters: [
{ id: "4e-svt-tectonique", theme: "La planète Terre, l'environnement et l'action humaine", title: "Séismes, volcans et plaques", emoji: "🌋", art: "volcano",
  sheet: {
    hook: "Sous le court de tennis, le sol bouge de quelques centimètres par an, à peu près comme tes ongles qui poussent !",
    blocks: [
      { h: "Les plaques", t: "La surface de la Terre est découpée en **plaques lithosphériques** qui se déplacent sur l'**asthénosphère**, plus déformable." },
      { h: "Les séismes", t: "Une **rupture des roches** en profondeur, au **foyer**, libère de l'énergie en **ondes sismiques**. L'**épicentre** est le point en surface à la verticale du foyer." },
      { h: "Les volcans", t: "Le **magma** remonte. Éruption **effusive** (lave fluide, coulées) ou **explosive** (magma visqueux, riche en gaz, nuées ardentes)." },
      { h: "Aux frontières", t: "- **divergence** : les plaques s'écartent (dorsales)\n- **convergence** : elles se rapprochent (subduction, montagnes)" }
    ],
    example: "Au Japon, une plaque océanique plonge sous une autre : c'est la subduction, avec séismes et volcans explosifs.",
    keys: ["Plaques lithosphériques mobiles", "Foyer en profondeur, épicentre en surface", "Séismes et volcans surtout aux frontières de plaques"],
    trap: "Croire que les plaques flottent sur une mer de magma : l'asthénosphère est solide, mais déformable.",
    tip: "Épicentre : « épi » veut dire « au-dessus »."
  },
  videos: [ { label: "La tectonique des plaques", q: "Lumni tectonique des plaques collège SVT" } ],
  quiz: [
        { type: "qcm", q: "Le Japon, hôte des JO de Tokyo, connaît de nombreux séismes. Lors d'un séisme, où les roches se rompent-elles ?", a: ["Au foyer", "À l'épicentre", "Au cratère", "Au sismographe"], why: "Le foyer est en profondeur.", emoji: "🥇" },
        { type: "vf", q: "Imagine un séisme sous un court de tennis : l'épicentre est le point de la surface à la verticale du foyer.", ok: true, why: "C'est là que les secousses sont souvent les plus fortes.", emoji: "🎾", art: "court" },
        { type: "qcm", q: "À La Réunion, on court des trails près d'un volcan. Une éruption effusive se caractérise par :", a: ["Des coulées de lave fluide", "Des explosions violentes", "L'absence de lave", "Un raz-de-marée obligatoire"], why: "Lave peu visqueuse.", emoji: "🏃", art: "volcano" },
        { type: "match", q: "Après le match de tennis, révision express : associe chaque mot de la tectonique.", pairs: [["Dorsale", "Plaques qui s'écartent"], ["Subduction", "Une plaque plonge sous une autre"], ["Sismographe", "Enregistre les séismes"]], why: "Le vocabulaire de la tectonique.", emoji: "🎾" },
        { type: "vf", q: "En un an, le court où joue Noah se déplace de plusieurs kilomètres avec sa plaque.", ok: false, why: "De quelques centimètres par an.", emoji: "🎾" },
        { type: "order", q: "Comme un cordage trop tendu qui casse : remets le séisme dans l'ordre.", items: ["Contraintes accumulées", "Rupture au foyer", "Propagation des ondes", "Secousses en surface"], why: "L'énergie stockée se libère brusquement.", emoji: "🎾" },
        { type: "qcm", q: "Un magma très visqueux, riche en gaz sous pression comme une boîte de balles neuves, donne plutôt une éruption :", a: ["Explosive", "Effusive", "Sous-marine calme", "Sans aucun danger"], why: "Les gaz s'échappent difficilement.", emoji: "🎾" },
        { type: "input", q: "Tous les courts de tennis reposent sur elle : nom de la couche rigide découpée en plaques ?", ok: ["lithosphère", "la lithosphère", "lithosphere", "la lithosphere"], why: "Lithos = pierre.", emoji: "🎾" }
      ]
},
{ id: "4e-svt-climat", theme: "La planète Terre, l'environnement et l'action humaine", title: "Météo, climat et risques", emoji: "🌦️", art: "globe",
  sheet: {
    hook: "« Il gèle le jour du tournoi, donc pas de réchauffement » ? Faux : la météo et le climat, ce n'est pas la même histoire !",
    blocks: [
      { h: "Météo ou climat", t: "La **météo** : le temps à court terme, en un lieu. Le **climat** : des moyennes sur au moins **30 ans**, sur une région." },
      { h: "Les vents", t: "L'air se déplace des **hautes pressions** (anticyclone) vers les **basses pressions** (dépression). Le Soleil chauffe inégalement la Terre : cela met l'air et l'eau en mouvement." },
      { h: "Effet de serre", t: "Des gaz (vapeur d'eau, **CO₂**, **méthane**) retiennent de la chaleur. Les activités humaines en ajoutent : le climat se réchauffe." },
      { h: "Risques", t: "**Aléa** (le phénomène) + **enjeux** (personnes, biens) = **risque**. On le réduit par la prévention et la protection." }
    ],
    example: "Une crue dans une plaine déserte : aléa sans grand enjeu. Dans une ville, avec ses maisons et son stade : risque élevé.",
    keys: ["Climat = moyenne sur 30 ans", "Vent : des hautes vers les basses pressions", "Risque = aléa + enjeux"],
    trap: "Tirer une conclusion sur le climat à partir d'une seule journée froide.",
    tip: "La météo, c'est ta tenue du jour ; le climat, c'est ta garde-robe."
  },
  videos: [ { label: "Météo et climat", q: "différence météo climat effet de serre collège" } ],
  quiz: [
        { type: "vf", q: "Toute la semaine, l'entraînement de tennis a été glacial : cela suffit à prouver que le climat se refroidit.", ok: false, why: "Le climat se juge sur des décennies.", emoji: "🎾" },
        { type: "qcm", q: "Pour fixer les dates d'un tournoi de tennis, on regarde le climat. Sur quelle durée minimale le calcule-t-on ?", a: ["30 ans", "La durée d'un match", "1 mois", "1 an"], why: "La référence est de 30 ans.", emoji: "🏆" },
        { type: "qcm", q: "Le vent dévie la balle de Jade ! Le vent souffle des zones de :", a: ["Haute pression vers basse pression", "Basse pression vers haute pression", "Froid absolu vers vide", "Nuit vers jour"], why: "L'air va vers la dépression.", emoji: "🎾" },
        { type: "match", q: "Orage annoncé sur le tournoi de tennis : associe les mots des risques.", pairs: [["Aléa", "Phénomène naturel possible"], ["Enjeu", "Ce qui peut être touché"], ["Prévention", "Réduire le danger à l'avance"]], why: "Les mots des risques.", emoji: "🏟️" },
        { type: "input", q: "Le car du club de tennis brûle du carburant issu du pétrole. Formule du principal gaz à effet de serre émis ?", ok: ["CO2", "CO₂"], why: "Le dioxyde de carbone.", emoji: "🎾" },
        { type: "vf", q: "Sans effet de serre naturel, la Terre, courts de tennis compris, serait beaucoup plus froide.", ok: true, why: "Environ −18 °C en moyenne au lieu d'environ 15 °C.", emoji: "🎾" },
        { type: "qcm", q: "Temps calme annoncé pour la finale de tennis : un anticyclone est associé à :", a: ["Une haute pression", "Une basse pression", "Un séisme", "Une éruption"], why: "Souvent un temps stable.", emoji: "🎾" },
        { type: "order", q: "Soleil sur le court ! Effet de serre : remets les étapes dans l'ordre.", items: ["Le Soleil éclaire le sol", "Le sol se réchauffe", "Le sol émet des infrarouges", "Des gaz retiennent une partie de ce rayonnement"], why: "La chaleur est piégée en partie.", emoji: "🎾" }
      ]
},
{ id: "4e-svt-nutrition", theme: "Le vivant et son évolution", title: "Nutrition des êtres vivants", emoji: "🌱", art: "ecosystem",
  sheet: {
    hook: "Le gazon de Wimbledon fabrique son repas avec de la lumière. Toi, après le match, tu dois ouvrir le frigo.",
    blocks: [
      { h: "Les végétaux verts", t: "Par la **photosynthèse**, à la lumière, ils fabriquent de la matière organique avec de l'**eau**, des **sels minéraux** et du **CO₂**, et rejettent du **dioxygène**. Ce sont des **producteurs**." },
      { h: "Les animaux", t: "Ils se nourrissent de matière fabriquée par d'autres êtres vivants : ce sont des **consommateurs**. Leur appareil digestif et leurs dents sont adaptés à leur régime." },
      { h: "La respiration", t: "Animaux **et** végétaux absorbent du dioxygène et rejettent du CO₂ pour libérer de l'énergie." },
      { h: "Les décomposeurs", t: "Champignons, bactéries, vers : ils transforment la matière morte en **matière minérale**." }
    ],
    example: "Au bord du terrain de foot : herbe → lapin → renard. Dans cette chaîne alimentaire, la flèche signifie « est mangé par ».",
    keys: ["Photosynthèse : lumière, CO₂, eau → matière organique + O₂", "Les végétaux respirent aussi", "Les décomposeurs recyclent la matière"],
    trap: "Croire que les plantes ne respirent que la nuit : elles respirent tout le temps.",
    tip: "Photo = lumière, synthèse = fabrication."
  },
  videos: [ { label: "La photosynthèse", q: "Lumni photosynthèse collège" } ],
  quiz: [
        { type: "qcm", q: "Le gazon de Wimbledon fait la photosynthèse. Quel gaz absorbe-t-il pour cela ?", a: ["Le dioxyde de carbone", "Le dioxygène", "Le diazote", "Le méthane"], why: "Et il rejette du dioxygène.", emoji: "🎾" },
        { type: "vf", q: "De jour comme de nuit, le gazon d'un court de tennis respire.", ok: true, why: "La photosynthèse, elle, a besoin de lumière.", emoji: "🎾" },
        { type: "order", q: "Près du stade, une chaîne alimentaire : du producteur au dernier consommateur.", items: ["Chêne (glands)", "Mulot", "Chouette"], why: "Le chêne produit, le mulot mange, la chouette chasse.", emoji: "🦉", art: "ecosystem" },
        { type: "match", q: "Autour des courts de tennis, chacun son poste : associe chaque être vivant à son rôle.", pairs: [["Gazon", "Producteur"], ["Renard", "Consommateur"], ["Champignon", "Décomposeur"]], why: "Les trois grands rôles.", emoji: "🎾" },
        { type: "vf", q: "Un champignon pousse sur le gazon d'un court de tennis : comme l'herbe, il fait la photosynthèse.", ok: false, why: "Il n'a pas de chlorophylle.", emoji: "🎾" },
        { type: "input", q: "La pelouse naturelle d'un stade de rugby est verte grâce à un pigment qui capte la lumière. Son nom ?", ok: ["chlorophylle", "la chlorophylle"], why: "Il est dans les chloroplastes.", emoji: "🏉" },
        { type: "qcm", q: "Au basket, une flèche en pointillés peut montrer une passe. Dans une chaîne alimentaire, que désigne la flèche ?", a: ["Est mangé par", "Mange", "Ressemble à", "Est plus grand que"], why: "Elle suit le trajet de la matière.", emoji: "🏀" },
        { type: "qcm", q: "La mascotte du tennis-club est un animal aux molaires plates et larges, sans canines développées. C'est sans doute :", a: ["Un herbivore", "Un carnivore", "Un décomposeur", "Un producteur"], why: "Ses dents broient les végétaux.", emoji: "🎾" }
      ]
},
{ id: "4e-svt-reproduction", theme: "Le vivant et son évolution", title: "La reproduction des êtres vivants", emoji: "🐣", art: "cell",
  sheet: {
    hook: "À Wimbledon, on déguste des fraises. Le fraisier, lui, sait se cloner, et la grenouille pond des centaines d'œufs !",
    blocks: [
      { h: "Sexuée", t: "Un **spermatozoïde** (ou un grain de pollen qui apporte les gamètes mâles) et un **ovule** s'unissent : c'est la **fécondation**, qui donne une **cellule-œuf**." },
      { h: "Asexuée", t: "Un seul parent, **sans fécondation** : bouturage, stolons du fraisier, tubercules de la pomme de terre. Les descendants sont **identiques** au parent." },
      { h: "Externe ou interne", t: "Fécondation **externe** (dans l'eau : truite, grenouille) ou **interne** (dans le corps : oiseaux, mammifères)." },
      { h: "Chez les plantes à fleurs", t: "La **pollinisation** transporte le pollen. Après fécondation, l'ovule devient **graine** et l'ovaire devient **fruit**." }
    ],
    example: "Près du stade, une abeille passe de fleur en fleur : elle pollinise, et plus tard on récolte des cerises.",
    keys: ["Fécondation → cellule-œuf", "Asexuée : descendants identiques", "Ovaire → fruit, ovule → graine"],
    trap: "Confondre pollinisation (transport du pollen) et fécondation (union des gamètes).",
    tip: "La pollinisation, c'est la livraison ; la fécondation, c'est l'ouverture du colis."
  },
  videos: [ { label: "Reproduction des plantes à fleurs", q: "pollinisation fécondation fleur fruit graine collège" } ],
  quiz: [
        { type: "qcm", q: "Chaque championne de tennis a commencé par une seule cellule. Que résulte-t-il de la fécondation ?", a: ["Une cellule-œuf", "Un grain de pollen", "Un ovule", "Un spermatozoïde"], why: "Première cellule du nouvel individu.", emoji: "🎾", art: "cell" },
        { type: "vf", q: "Le jardinier du club bouture un arbuste près des courts : c'est une reproduction asexuée.", ok: true, why: "Aucune fécondation.", emoji: "🎾" },
        { type: "match", q: "Un cerisier près des courts : après la fécondation, que devient chaque partie ?", pairs: [["Ovaire", "Fruit"], ["Ovule", "Graine"], ["Graine qui germe", "Plantule"]], why: "Après la fécondation.", emoji: "🍒" },
        { type: "order", q: "Le gazon des courts se sème avec des graines. Remets leur histoire : de la fleur à la nouvelle plante.", items: ["Pollinisation", "Fécondation", "Formation de la graine", "Germination"], why: "Le cycle de la plante à fleurs.", emoji: "🎾" },
        { type: "qcm", q: "La truite, championne de nage à contre-courant : chez elle, la fécondation est :", a: ["Externe", "Interne", "Absente", "Faite par un insecte"], why: "Les gamètes sont libérés dans l'eau.", emoji: "🏊" },
        { type: "vf", q: "La reproduction asexuée donne des descendants aussi différents entre eux que les joueurs d'un club de tennis.", ok: false, why: "Ils sont génétiquement identiques (sauf mutation).", emoji: "🎾" },
        { type: "input", q: "Question d'échauffement : comment appelle-t-on les cellules reproductrices ?", ok: ["gamètes", "les gamètes", "gametes", "gamète", "gamete", "les gametes", "des gamètes"], why: "Ovules et spermatozoïdes par exemple.", emoji: "🏃" },
        { type: "qcm", q: "Jade joue au tennis près d'un verger en fleurs. Qu'est-ce qui peut transporter le pollen ?", a: ["Une abeille", "Une racine", "Un caillou", "Un noyau de cerise"], why: "Les insectes et le vent sont les grands pollinisateurs.", emoji: "🎾" }
      ]
},
{ id: "4e-svt-nerveux", theme: "Le corps humain et la santé", title: "Le système nerveux", emoji: "🧠", art: "body",
  sheet: {
    hook: "Une balle fuse au filet et ta raquette la bloque avant que tu aies « réfléchi ». Qui a donné l'ordre ?",
    blocks: [
      { h: "Le trajet d'un message", t: "**Organe des sens** (récepteur) → **nerf sensitif** → **centre nerveux** (cerveau, moelle épinière) → **nerf moteur** → **muscle**." },
      { h: "Les neurones", t: "Ce sont les cellules nerveuses. Elles communiquent au niveau des **synapses**, grâce à des **neurotransmetteurs**." },
      { h: "Hygiène de vie", t: "Le **sommeil** aide à mémoriser. **Alcool, drogues**, manque de sommeil ralentissent les réactions. Les sons trop forts abîment l'audition." }
    ],
    example: "Service adverse : l'œil capte la balle, le nerf optique transmet, le cerveau décide, les muscles du bras frappent.",
    keys: ["Récepteur → nerf sensitif → centre nerveux → nerf moteur → muscle", "Synapse : jonction entre neurones", "Le cerveau a besoin de sommeil"],
    trap: "Confondre nerf sensitif (vers le centre) et nerf moteur (vers le muscle).",
    tip: "Sensitif : « sens → cerveau ». Moteur : il fait bouger."
  },
  videos: [ { label: "Le message nerveux", q: "message nerveux neurone synapse collège SVT" } ],
  quiz: [
        { type: "order", q: "Lina voit la balle arriver et frappe : remets le trajet du message nerveux dans l'ordre.", items: ["Récepteur sensoriel", "Nerf sensitif", "Centre nerveux", "Nerf moteur", "Muscle"], why: "De la perception à l'action.", emoji: "🎾", art: "body" },
        { type: "qcm", q: "Au retour de service, tout va très vite. Quelle cellule du système nerveux transmet les messages ?", a: ["Le neurone", "Le globule rouge", "La cellule musculaire", "Le spermatozoïde"], why: "Le neurone.", emoji: "🎾" },
        { type: "vf", q: "Chez un joueur de tennis comme chez toi, la moelle épinière est un centre nerveux.", ok: true, why: "Comme le cerveau.", emoji: "🎾" },
        { type: "input", q: "Comme au relais, un neurone passe le message au suivant. Nom de la zone où ils communiquent ?", ok: ["synapse", "la synapse", "une synapse"], why: "Le message passe grâce à des molécules.", emoji: "🏃" },
        { type: "match", q: "Sur le court, Noah voit, entend, sent et touche. Associe chaque récepteur à son stimulus.", pairs: [["Œil", "Lumière"], ["Oreille", "Son"], ["Nez", "Odeur"], ["Peau", "Contact"]], why: "Chaque sens son stimulus.", emoji: "🎾", art: "tennis" },
        { type: "vf", q: "Dormir très peu la veille d'un tournoi de tennis améliore les réflexes de Yanis.", ok: false, why: "Le manque de sommeil les ralentit et gêne la mémoire.", emoji: "🎾" },
        { type: "qcm", q: "Au badminton, pour déclencher un smash, le nerf moteur conduit le message :", a: ["Du centre nerveux au muscle", "De l'œil au cerveau", "Du muscle à l'oreille", "Du cœur au poumon"], why: "Il commande le mouvement.", emoji: "🏸" },
        { type: "qcm", q: "Les « relayeurs » du système nerveux : les neurotransmetteurs sont :", a: ["Des molécules chimiques libérées au niveau des synapses", "Des os du crâne", "Des globules blancs", "Des hormones de la digestion"], why: "Ils passent le relais.", emoji: "🏃" }
      ]
},
{ id: "4e-svt-effort", theme: "Le corps humain et la santé", title: "L'effort musculaire", emoji: "🏃", art: "body",
  sheet: {
    hook: "Après un échange de 30 coups, ton cœur cogne et tu souffles comme un phoque. Que se passe-t-il là-dedans ?",
    blocks: [
      { h: "Des muscles gourmands", t: "Pendant l'effort, les muscles consomment **plus de dioxygène et de glucose**. Ils rejettent **plus de dioxyde de carbone** et produisent de la chaleur." },
      { h: "Respirer davantage", t: "La **fréquence** et l'**amplitude** des mouvements respiratoires augmentent. Dans les **alvéoles pulmonaires**, le dioxygène passe dans le sang et le CO₂ en sort." },
      { h: "Le cœur accélère", t: "Le **rythme cardiaque** augmente : le sang circule plus vite. Il est aussi dirigé **en priorité vers les muscles** au travail." },
      { h: "Le chef d'orchestre", t: "Le **système nerveux** commande la contraction des muscles et ajuste, sans que tu y penses, le rythme du cœur et de la respiration." }
    ],
    example: "Au repos, Nour a 70 battements par minute. Après un sprint : 170. Pendant la récupération, le rythme redescend peu à peu.",
    keys: ["Effort : plus de O₂ et de glucose consommés, plus de CO₂ rejeté", "Le cœur et la respiration accélèrent", "Le système nerveux commande et coordonne"],
    trap: "Croire que le cœur fabrique le dioxygène : il vient de l'air, par les poumons, et le sang le transporte.",
    tip: "Échauffement, eau, sommeil et progression : l'entraînement repousse tes limites, le dopage met la santé en danger."
  },
  videos: [ { label: "L'effort et le corps", q: "SVT collège effort physique rythme cardiaque respiratoire muscles" } ],
  quiz: [
        { type: "qcm", q: "Pendant un long échange au tennis, les muscles consomment davantage :", a: ["de dioxygène et de glucose", "de dioxyde de carbone et d'azote", "d'os et de cartilage", "de globules blancs"], why: "C'est ce qui leur fournit de l'énergie.", emoji: "🎾" },
        { type: "vf", q: "Quand Lina enchaîne les sprints sur le court, son rythme cardiaque augmente.", ok: true, why: "Le sang apporte plus vite dioxygène et nutriments aux muscles.", emoji: "🏃" },
        { type: "qcm", q: "Tom reprend son souffle entre deux points. Où le dioxygène passe-t-il de l'air au sang ?", a: ["dans les alvéoles pulmonaires", "dans la trachée", "dans l'estomac", "dans les biceps"], why: "De minuscules sacs à la paroi très fine.", emoji: "🎾" },
        { type: "order", q: "En plein échange, remets dans l'ordre le trajet du dioxygène jusqu'au muscle.", items: ["Air inspiré", "Alvéoles pulmonaires", "Sang", "Cellules du muscle"], why: "De l'air jusqu'au muscle en action.", emoji: "🎾" },
        { type: "match", q: "Pendant un match de basket, associe chaque système à son rôle.", pairs: [["Système respiratoire", "fait entrer le dioxygène, rejette le CO₂"], ["Système cardiovasculaire", "transporte les substances par le sang"], ["Système nerveux", "commande et coordonne"]], why: "Trois équipes qui travaillent ensemble.", emoji: "🏀" },
        { type: "input", q: "Après un set, Jade compte 40 battements en 15 secondes. Quelle est sa fréquence cardiaque en battements par minute ?", ok: ["160", "160 bpm", "160 battements", "160 battements par minute", "160 battements/min"], why: "Une minute, c'est 4 fois 15 secondes : 40 × 4 = 160.", emoji: "⏱️" },
        { type: "vf", q: "Se doper est un moyen sans danger de servir plus fort au tennis.", ok: false, why: "Le dopage est interdit et dangereux pour la santé.", emoji: "🚫" },
        { type: "qcm", q: "Chez un cycliste très entraîné en endurance, le cœur au repos bat en général :", a: ["moins vite", "beaucoup plus vite", "seulement la nuit", "exactement comme à l'effort"], why: "Son cœur envoie plus de sang à chaque battement.", emoji: "🚴" }
      ]
},
{ id: "4e-svt-puberte", theme: "Le corps humain et la santé", title: "Puberté et reproduction humaine", emoji: "🧬", art: "body",
  sheet: {
    hook: "Voix qui déraille, boutons surprise : bienvenue dans la puberté, le grand chantier du corps.",
    blocks: [
      { h: "La puberté", t: "Les organes reproducteurs deviennent fonctionnels. Des **hormones** (dont la **testostérone**, les **œstrogènes** et la **progestérone**) provoquent les transformations." },
      { h: "Appareils reproducteurs", t: "- masculin : **testicules** (spermatozoïdes), pénis\n- féminin : **ovaires** (ovules), trompes, **utérus**, vagin" },
      { h: "Cycle et fécondation", t: "Cycle d'environ **28 jours** (variable), ovulation vers son milieu. La **fécondation** a lieu dans une **trompe**, la **nidation** dans l'utérus." },
      { h: "Respect et protection", t: "Toute relation suppose le **consentement**. **Contraception** (pilule, préservatif...) et **préservatif** pour se protéger des **IST**." }
    ],
    example: "Après la fécondation, la cellule-œuf se divise en descendant la trompe puis s'installe dans la paroi de l'utérus.",
    keys: ["Hormones → puberté", "Fécondation dans la trompe, nidation dans l'utérus", "Seul le préservatif protège aussi des IST"],
    trap: "Croire que la pilule protège des infections : elle n'empêche que la grossesse.",
    tip: "Trompe = lieu de rencontre, utérus = chambre à coucher de l'embryon."
  },
  videos: [ { label: "Puberté et reproduction", q: "Lumni puberté reproduction humaine SVT collège" } ],
  quiz: [
        { type: "qcm", q: "Quels organes produisent les spermatozoïdes ?", a: ["Les testicules", "Les ovaires", "Les reins", "La vessie"], why: "Production à partir de la puberté.", emoji: "🔬" },
        { type: "qcm", q: "Où a lieu la fécondation ?", a: ["Dans une trompe", "Dans l'utérus seulement", "Dans le vagin", "Dans l'ovaire fermé"], why: "La cellule-œuf descend ensuite vers l'utérus.", emoji: "🥚" },
        { type: "vf", q: "Le préservatif protège contre les IST.", ok: true, why: "C'est le seul moyen de contraception qui le fait.", emoji: "🛡️" },
        { type: "order", q: "Début d'une grossesse.", items: ["Ovulation", "Fécondation", "Divisions de la cellule-œuf", "Nidation"], why: "De l'ovaire à l'utérus.", emoji: "👶" },
        { type: "match", q: "Associe.", pairs: [["Ovaires", "Ovules"], ["Testicules", "Spermatozoïdes"], ["Utérus", "Accueille l'embryon"]], why: "Chaque organe sa fonction.", emoji: "🧬" },
        { type: "vf", q: "Tous les cycles durent exactement 28 jours.", ok: false, why: "La durée varie d'une personne à l'autre et d'un cycle à l'autre.", emoji: "📅" },
        { type: "input", q: "Chez les jeunes sportifs comme chez tous, quels messagers chimiques transportés par le sang déclenchent la puberté ?", ok: ["hormones", "les hormones", "hormone", "des hormones", "hormones sexuelles", "les hormones sexuelles"], why: "Des hormones.", emoji: "💌" },
        { type: "qcm", q: "Les règles correspondent à :", a: ["L'élimination d'une partie de la paroi de l'utérus", "L'ovulation", "La fécondation", "La nidation"], why: "Elles surviennent sans grossesse.", emoji: "🩸" }
      ]
}
]});

REV.add({
level: "3e", subject: "svt", chapters: [
{ id: "3e-svt-climat", theme: "La planète Terre, l'environnement et l'action humaine", title: "Changement climatique et action humaine", emoji: "🌡️", art: "globe",
  sheet: {
    hook: "Neige qui manque sur des pistes, canicules pendant des tournois : la Terre a de la fièvre. On connaît la cause, et on peut agir.",
    blocks: [
      { h: "Le constat", t: "La température moyenne monte, les glaciers fondent, le **niveau de la mer s'élève**, les vagues de chaleur sont plus fréquentes." },
      { h: "La cause principale", t: "Les activités humaines émettent des **gaz à effet de serre** : CO₂ (énergies fossiles, déforestation), méthane (élevage, rizières)." },
      { h: "Agir", t: "**Atténuation** : émettre moins (sobriété, énergies renouvelables, forêts). **Adaptation** : se préparer (digues, végétaliser les villes)." }
    ],
    example: "Planter des arbres autour d'un stade le rafraîchit (adaptation) et stocke un peu de CO₂ (atténuation).",
    keys: ["Réchauffement surtout d'origine humaine", "CO₂ et méthane, gaz à effet de serre", "Atténuer et s'adapter"],
    trap: "Confondre trou de la couche d'ozone et effet de serre : ce sont deux problèmes différents.",
    tip: "Atténuer : baisser le feu. S'adapter : mettre des gants."
  },
  videos: [ { label: "Le changement climatique", q: "changement climatique causes conséquences 3ème Lumni" } ],
  quiz: [
        { type: "qcm", q: "Les tournois de tennis surveillent la chaleur de près. Quelle est la principale cause du réchauffement actuel ?", a: ["Les gaz à effet de serre émis par les activités humaines", "Le trou de la couche d'ozone", "La rotation de la Lune", "Les séismes"], why: "Surtout la combustion des énergies fossiles.", emoji: "🎾" },
        { type: "match", q: "Agir pour le climat, comme dans une équipe : associe chaque action à son effet.", pairs: [["Aller au club à vélo", "Émettre moins de CO₂"], ["Construire une digue", "S'adapter à la montée de la mer"], ["Protéger les forêts", "Conserver du carbone stocké"]], why: "Deux leviers complémentaires.", emoji: "🚴" },
        { type: "vf", q: "La fonte des glaciers continentaux, bien connus des alpinistes, fait monter le niveau de la mer.", ok: true, why: "L'eau rejoint l'océan.", emoji: "🧗" },
        { type: "vf", q: "Raser une forêt pour bâtir un grand complexe de tennis diminue la quantité de CO₂ dans l'air.", ok: false, why: "La déforestation en libère et réduit la photosynthèse.", emoji: "🎾" },
        { type: "input", q: "Après le match de tennis, un burger de bœuf. L'élevage émet du méthane : quelle est sa formule ?", ok: ["CH4", "CH₄"], why: "Un puissant gaz à effet de serre.", emoji: "🎾" },
        { type: "qcm", q: "Pour éclairer les courts de tennis, quelle énergie est renouvelable ?", a: ["L'éolien", "Le charbon", "Le pétrole", "Le gaz naturel"], why: "Le vent ne s'épuise pas.", emoji: "🎾" },
        { type: "qcm", q: "Avis aux beach-volleyeurs : la dilatation de l'eau des océans quand elle se réchauffe :", a: ["Élève le niveau de la mer", "Abaisse le niveau de la mer", "N'a aucun effet", "Refroidit l'air"], why: "L'eau chaude occupe plus de place.", emoji: "🏐" },
        { type: "order", q: "Chaleur sur les courts : remets l'enchaînement logique du réchauffement.", items: ["Combustion d'énergies fossiles", "Plus de CO₂ dans l'air", "Effet de serre renforcé", "Température moyenne en hausse"], why: "La chaîne de cause à effet.", emoji: "🎾" }
      ]
},
{ id: "3e-svt-ressources", theme: "La planète Terre, l'environnement et l'action humaine", title: "Exploiter les ressources naturelles", emoji: "⛏️", art: "ecosystem",
  sheet: {
    hook: "Eau pour arroser la terre battue, bois, sable, métaux de ton vélo : la planète offre beaucoup, mais pas sans limites.",
    blocks: [
      { h: "Deux sortes de ressources", t: "- **Renouvelables** si on leur laisse le temps : bois, poissons, eau\n- **Non renouvelables** à l'échelle humaine : pétrole, charbon, gaz, métaux\n- Une ressource renouvelable peut **s'épuiser** si on prélève plus vite qu'elle ne se reconstitue." },
      { h: "Les enjeux", t: "- **Environnement** : habitats détruits, pollutions, gaz à effet de serre, biodiversité menacée\n- **Santé** : eau et air pollués\n- **Société et économie** : emplois, revenus, partage et conflits d'usage" },
      { h: "Exploiter durablement", t: "Répondre aux besoins d'aujourd'hui **sans compromettre** ceux des générations futures : quotas de pêche, forêts gérées, recyclage des métaux, économies d'eau." }
    ],
    example: "En 1992, le Canada a dû interdire la pêche à la morue au large de Terre-Neuve : le stock s'était effondré.",
    keys: ["Renouvelable ne veut pas dire inépuisable", "Exploiter a des effets sur les écosystèmes et la santé", "Gestion durable : économiser, recycler, laisser se renouveler"],
    trap: "Croire qu'une ressource renouvelable ne peut jamais manquer.",
    tip: "Pense à la baignoire : si tu la vides plus vite qu'elle ne se remplit, elle finit à sec."
  },
  videos: [ { label: "Ressources naturelles et développement durable", q: "SVT collège exploitation des ressources naturelles enjeux développement durable" } ],
  quiz: [
        { type: "qcm", q: "Les raquettes d'autrefois étaient en bois. Laquelle de ces ressources n'est pas renouvelable à l'échelle humaine ?", a: ["le pétrole", "le bois", "le vent", "la lumière du Soleil"], why: "Il a mis des millions d'années à se former.", emoji: "🎾" },
        { type: "vf", q: "Comme un joueur sans repos, une ressource renouvelable peut s'épuiser si on la prélève trop vite.", ok: true, why: "C'est le cas de certains stocks de poissons.", emoji: "🎾" },
        { type: "input", q: "Même la pêche sportive a ses règles ! Nom de la pêche qui prélève plus de poissons que la reproduction n'en remplace ?", ok: ["surpêche", "la surpêche", "surpeche", "la surpeche"], why: "Le stock diminue d'année en année.", emoji: "🎣" },
        { type: "qcm", q: "Les parquets de basket sont en bois. Une forêt est exploitée durablement quand on :", a: ["prélève moins de bois qu'il n'en repousse", "rase toute la forêt d'un coup", "coupe aussi tous les jeunes arbres", "brûle le terrain après la coupe"], why: "La ressource reste disponible pour les suivants.", emoji: "🏀" },
        { type: "match", q: "Échauffement d'avant-match : associe chaque ressource à un problème lié à son exploitation.", pairs: [["Sable marin", "érosion des plages"], ["Métaux", "mines et pollutions"], ["Pétrole", "gaz à effet de serre en brûlant"], ["Eau d'irrigation", "baisse des nappes et des rivières"]], why: "Chaque ressource a ses impacts.", emoji: "🏃" },
        { type: "qcm", q: "Une vieille raquette en aluminium part au recyclage. Recycler l'aluminium permet surtout :", a: ["d'économiser de l'énergie et du minerai", "de créer du pétrole", "de faire disparaître toute pollution", "d'extraire davantage de minerai"], why: "Il faut bien moins d'énergie que pour le produire à partir du minerai.", emoji: "🎾" },
        { type: "order", q: "Bien plus long qu'un match en cinq sets ! Du végétal à la cheminée d'usine : remets dans l'ordre.", items: ["Des végétaux s'accumulent", "Ils sont enfouis sous des sédiments", "Ils se transforment en charbon", "Le charbon est extrait puis brûlé"], why: "Des millions d'années pour se former, quelques instants pour brûler.", emoji: "🎾" },
        { type: "vf", q: "La terre battue a soif ! L'eau douce est répartie de façon égale sur toute la planète.", ok: false, why: "Certaines régions en manquent beaucoup plus que d'autres.", emoji: "🎾" }
      ]
},
{ id: "3e-svt-genetique", theme: "Le vivant et son évolution", title: "Chromosomes, ADN et gènes", emoji: "🧬", art: "dna",
  sheet: {
    hook: "Tu as les yeux de ta mère… mais son revers au tennis, il faudra le travailler. Qu'est-ce qui se lit dans tes gènes ?",
    blocks: [
      { h: "Les chromosomes", t: "Dans le **noyau**. L'être humain a **23 paires**, soit **46 chromosomes**. La 23e paire : **XX** chez la femme, **XY** chez l'homme." },
      { h: "ADN et gènes", t: "Un chromosome est fait d'**ADN**, en double hélice. Un **gène** est une portion d'ADN qui porte une information pour un caractère." },
      { h: "Allèles", t: "Un gène existe en versions différentes : les **allèles**. Exemple : groupe sanguin, allèles A, B, O. Une **mutation** crée un nouvel allèle." },
      { h: "Caractères", t: "Les caractères **héréditaires** viennent des gènes ; l'**environnement** peut les modifier (bronzage), sans les transmettre." }
    ],
    example: "Noah, le basketteur, a les allèles A et O : il est de groupe A. L'allèle A s'exprime, O reste discret.",
    keys: ["46 chromosomes, 23 paires", "ADN → gènes → allèles", "XX femme, XY homme"],
    trap: "Croire que le bronzage se transmet aux enfants : il n'est pas héréditaire.",
    tip: "Chromosome = livre, gène = chapitre, allèle = version du chapitre."
  },
  videos: [ { label: "Gènes et chromosomes", q: "Les Bons Profs ADN gène allèle 3ème" } ],
  quiz: [
        { type: "input", q: "Tom, joueur de tennis : combien de chromosomes dans une de ses cellules non reproductrices ?", ok: ["46", "quarante-six", "quarante six", "46 chromosomes"], why: "23 paires.", emoji: "🎾" },
        { type: "order", q: "Zoom sur une championne de judo : range du plus grand au plus petit.", items: ["Cellule", "Noyau", "Chromosome", "Gène"], why: "Emboîtés comme des poupées russes.", emoji: "🥋", art: "dna" },
        { type: "qcm", q: "Dans un club de tennis, les caractères varient d'un joueur à l'autre. Que sont les allèles ?", a: ["Des versions d'un même gène", "Des types de cellules", "Des organes", "Des chromosomes sexuels uniquement"], why: "Comme les groupes A, B, O.", emoji: "🎾" },
        { type: "vf", q: "Un homme possède les chromosomes sexuels XY.", ok: true, why: "La femme possède XX.", emoji: "👨" },
        { type: "vf", q: "La cicatrice au genou d'une joueuse de tennis se transmettra génétiquement à ses enfants.", ok: false, why: "C'est un caractère acquis.", emoji: "🎾" },
        { type: "match", q: "Échauffement de généticien : associe chaque mot à sa définition.", pairs: [["ADN", "Molécule en double hélice"], ["Mutation", "Modification de l'ADN"], ["Caryotype", "Photo classée des chromosomes"]], why: "Vocabulaire de génétique.", emoji: "🏃" },
        { type: "qcm", q: "Aux Special Olympics, certains athlètes ont une trisomie 21. À quoi correspond-elle ?", a: ["Trois chromosomes 21", "21 chromosomes au total", "Trois noyaux", "L'absence du chromosome 21"], why: "47 chromosomes au lieu de 46.", emoji: "🥇" },
        { type: "input", q: "Chez une nageuse comme chez toi, dans quelle partie de la cellule se trouvent les chromosomes ?", ok: ["noyau", "le noyau", "dans le noyau", "un noyau"], why: "Le noyau.", emoji: "🏊" }
      ]
},
{ id: "3e-svt-divisions", theme: "Le vivant et son évolution", title: "Divisions cellulaires et diversité", emoji: "➗", art: "cell",
  sheet: {
    hook: "Deux sœurs d'une même équipe peuvent être très différentes : à part les vrais jumeaux, chacun est un exemplaire unique !",
    blocks: [
      { h: "La mitose", t: "Une cellule donne **deux cellules identiques**, à 46 chromosomes chacune, après **copie** de l'ADN. Elle sert à grandir et réparer." },
      { h: "La méiose", t: "Elle produit les **gamètes** à **23 chromosomes**, en répartissant au hasard les chromosomes de chaque paire." },
      { h: "La fécondation", t: "23 + 23 = **46**. La rencontre au hasard de deux gamètes crée un individu **unique**." }
    ],
    example: "Après une glissade sur le court, ton genou écorché cicatrise : des mitoses fabriquent de nouvelles cellules de peau.",
    keys: ["Mitose : 2 cellules identiques", "Gamètes : 23 chromosomes", "Méiose et fécondation créent la diversité"],
    trap: "Confondre mitose (copie conforme) et méiose (brassage).",
    tip: "Mitose : « même ». Méiose : « moitié »."
  },
  videos: [ { label: "Mitose et méiose", q: "mitose méiose fécondation 3ème SVT" } ],
  quiz: [
        { type: "input", q: "Combien de chromosomes dans un spermatozoïde humain ?", ok: ["23", "vingt-trois"], why: "La moitié de 46.", emoji: "🔢" },
        { type: "qcm", q: "Genou éraflé sur la terre battue : la peau se répare par mitose. La mitose produit :", a: ["Deux cellules identiques à la cellule de départ", "Des gamètes à 23 chromosomes", "Une cellule à 92 chromosomes", "Des bactéries"], why: "Copie puis partage.", emoji: "🎾", art: "cell" },
        { type: "vf", q: "Ampoule à la main après un long match de tennis : avant chaque mitose réparatrice, l'ADN est copié.", ok: true, why: "Chaque chromosome devient double.", emoji: "🎾" },
        { type: "vf", q: "Deux sœurs joueuses de tennis (non jumelles) ont forcément reçu les mêmes allèles de leurs parents.", ok: false, why: "La méiose brasse au hasard.", emoji: "🎾" },
        { type: "match", q: "Trois étapes clés, comme les trois touches au volley : associe.", pairs: [["Mitose", "Croissance et réparation"], ["Méiose", "Formation des gamètes"], ["Fécondation", "Retour à 46 chromosomes"]], why: "Trois étapes clés.", emoji: "🏐" },
        { type: "order", q: "Derrière chaque champion de tennis, la même histoire : remets le cycle de vie dans l'ordre.", items: ["Méiose chez les parents", "Fécondation", "Cellule-œuf", "Mitoses et croissance"], why: "Puis le nouvel individu produira à son tour des gamètes.", emoji: "🎾" },
        { type: "qcm", q: "La toute première cellule d'une future judoka, la cellule-œuf : combien de chromosomes ?", a: ["46", "23", "92", "22"], why: "23 de chaque parent.", emoji: "🥋" },
        { type: "qcm", q: "En double au tennis, Jade et sa sœur jumelle se ressemblent trait pour trait. Des vrais jumeaux proviennent :", a: ["D'une seule cellule-œuf", "De deux ovules et deux spermatozoïdes", "De deux mères", "D'une méiose ratée"], why: "L'embryon se sépare en deux.", emoji: "🎾" }
      ]
},
{ id: "3e-svt-evolution", theme: "Le vivant et son évolution", title: "L'évolution des êtres vivants", emoji: "🦕", art: "earth",
  sheet: {
    hook: "Le pigeon qui traverse le court en plein match descend des dinosaures. Respecte-le !",
    blocks: [
      { h: "Des indices", t: "Les **fossiles** montrent que les espèces apparaissent et disparaissent au cours des temps géologiques." },
      { h: "La parenté", t: "Des **caractères partagés** (vertèbres, 4 membres, poils) indiquent un **ancêtre commun**. On construit des arbres de parenté." },
      { h: "La sélection naturelle", t: "Les individus sont variés. Ceux dont les caractères sont avantageux dans un milieu ont **plus de descendants** ; ces caractères deviennent plus fréquents. Le hasard joue aussi (**dérive génétique**)." }
    ],
    example: "Des bactéries : quelques-unes résistent à un antibiotique ; après traitement, ce sont surtout elles qui se multiplient.",
    keys: ["Fossiles = archives du vivant", "Caractères communs = parenté", "Variation + sélection + hasard → évolution"],
    trap: "Dire « l'homme descend du chimpanzé » : ils ont un ancêtre commun.",
    tip: "L'évolution n'a pas de but : c'est un tri, pas un projet."
  },
  videos: [ { label: "Sélection naturelle", q: "évolution sélection naturelle collège SVT" } ],
  quiz: [
        { type: "vf", q: "Champion d'escalade ou non, l'être humain descend du chimpanzé actuel.", ok: false, why: "Nous avons un ancêtre commun.", emoji: "🧗" },
        { type: "qcm", q: "Oublie la vieille raquette en bois de papy : en SVT, qu'est-ce qu'un fossile ?", a: ["Une trace ou un reste d'être vivant conservé dans les roches", "Une roche volcanique fondue", "Un animal actuel très vieux", "Une espèce d'insecte"], why: "Des archives du passé.", emoji: "🎾" },
        { type: "qcm", q: "En 1859, quinze ans avant le brevet du lawn tennis, qui propose la sélection naturelle dans L'Origine des espèces ?", a: ["Darwin", "Newton", "Pasteur", "Einstein"], why: "Charles Darwin.", emoji: "🎾" },
        { type: "order", q: "Chute à vélo, plaie infectée, antibiotique : remets l'histoire de la résistance dans l'ordre.", items: ["Des bactéries variées", "Traitement antibiotique", "Les résistantes survivent", "Elles deviennent majoritaires"], why: "La sélection en direct.", emoji: "🚴" },
        { type: "vf", q: "Les oiseaux, qui fournissent les plumes des volants de badminton, sont apparentés aux dinosaures.", ok: true, why: "Ils en descendent.", emoji: "🏸" },
        { type: "match", q: "Les mascottes sportives sont variées : associe chaque caractère à son groupe.", pairs: [["Plumes", "Oiseaux"], ["Poils et mamelles", "Mammifères"], ["Six pattes", "Insectes"]], why: "Les attributs des groupes.", emoji: "🏆" },
        { type: "qcm", q: "Lion et tigre, mascottes de choix, partagent beaucoup de caractères dérivés. De telles espèces sont :", a: ["Proches parentes", "Sans lien", "Forcément identiques", "Forcément disparues"], why: "Elles ont un ancêtre commun récent.", emoji: "🏉" },
        { type: "vf", q: "Au tennis, on choisit sa tactique. Dans l'évolution aussi : un individu décide de se transformer pour s'adapter à son milieu.", ok: false, why: "Les variations apparaissent au hasard.", emoji: "🎾" }
      ]
},
{ id: "3e-svt-immunite", theme: "Le corps humain et la santé", title: "Microbes et défenses immunitaires", emoji: "🦠", art: "virus",
  sheet: {
    hook: "Ton corps a sa propre défense, comme au handball : une équipe de choc 24 h sur 24, sans temps mort.",
    blocks: [
      { h: "Les micro-organismes", t: "**Bactéries** et **virus** peuvent être pathogènes. La peau et les muqueuses font **barrière**. **Contamination** puis **infection** (multiplication)." },
      { h: "Défense rapide", t: "La **phagocytose** : des globules blancs (**phagocytes**) avalent et digèrent les microbes." },
      { h: "Défense spécifique", t: "**Lymphocytes B** : produisent des **anticorps**. **Lymphocytes T** : détruisent les cellules infectées. Une **mémoire** est conservée." },
      { h: "Se protéger", t: "Hygiène, **asepsie**, **antiseptique**, **vaccin** (prépare la mémoire). Les **antibiotiques** agissent sur les bactéries, **pas sur les virus**." }
    ],
    example: "Le vaccin, c'est un entraînement : si le vrai microbe arrive, les anticorps sont produits plus vite et en plus grande quantité.",
    keys: ["Phagocytes, lymphocytes B et T", "Vaccin → mémoire immunitaire", "Antibiotiques inefficaces contre les virus"],
    trap: "Réclamer des antibiotiques pour un rhume : c'est un virus.",
    tip: "B comme « Balance des anticorps », T comme « Tueurs »."
  },
  videos: [ { label: "Le système immunitaire", q: "système immunitaire anticorps vaccination 3ème" } ],
  quiz: [
        { type: "qcm", q: "Genou écorché sur la terre battue, des microbes entrent. Quelle cellule produit les anticorps ?", a: ["Le lymphocyte B", "Le globule rouge", "Le phagocyte", "Le neurone"], why: "Les lymphocytes B.", emoji: "🎾" },
        { type: "vf", q: "Yanis a la grippe avant son tournoi de tennis : des antibiotiques vont la soigner.", ok: false, why: "La grippe est due à un virus.", emoji: "🎾" },
        { type: "order", q: "Glissade au tennis, genou écorché, microbes : remets la phagocytose dans l'ordre.", items: ["Le phagocyte s'approche", "Il entoure le microbe", "Il l'absorbe", "Il le digère"], why: "Un nettoyage efficace.", emoji: "🎾", art: "virus" },
        { type: "match", q: "Santé au tennis-club : associe chaque mot à son rôle.", pairs: [["Antiseptique", "Élimine des microbes sur la peau blessée"], ["Asepsie", "Empêche l'arrivée des microbes"], ["Vaccin", "Prépare la mémoire immunitaire"], ["Antibiotique", "Agit contre des bactéries"]], why: "Chacun son rôle.", emoji: "🎾" },
        { type: "input", q: "Chez la nageuse comme chez le rugbyman, nom de la première barrière qui recouvre tout le corps ?", ok: ["peau", "la peau", "épiderme", "l'épiderme", "epiderme"], why: "Intacte, elle bloque les microbes.", emoji: "🏊" },
        { type: "vf", q: "Comme un entraînement de tennis, un vaccin permet à l'organisme de répondre plus vite lors d'un contact ultérieur.", ok: true, why: "Grâce aux cellules mémoire.", emoji: "🎾" },
        { type: "qcm", q: "Le VIH attaque principalement :", a: ["Des lymphocytes T (dits CD4)", "Les globules rouges", "Les os", "Les neurones moteurs"], why: "Il affaiblit les défenses : c'est le sida à un stade avancé.", emoji: "🎗️" },
        { type: "qcm", q: "Qui a mis au point un vaccin contre la rage en 1885 ?", a: ["Louis Pasteur", "Marie Curie", "Charles Darwin", "Gregor Mendel"], why: "Pasteur.", emoji: "🐕" }
      ]
},
{ id: "3e-svt-digestion", theme: "Le corps humain et la santé", title: "Digestion, microbiote et santé", emoji: "🍔", art: "body",
  sheet: {
    hook: "Ton sandwich d'après-match va voyager plusieurs mètres et rencontrer des milliards de bactéries. Aventure garantie !",
    blocks: [
      { h: "Le trajet", t: "Bouche → œsophage → estomac → **intestin grêle** → gros intestin → anus." },
      { h: "La digestion", t: "Des **enzymes** découpent les grosses molécules en petits **nutriments** (glucose, acides aminés, acides gras)." },
      { h: "L'absorption", t: "Les nutriments passent dans le sang (ou la lymphe) surtout au niveau de l'intestin grêle, couvert de **villosités**." },
      { h: "Le microbiote", t: "Des milliards de micro-organismes, surtout dans le gros intestin, aident à digérer et à se défendre. Une alimentation variée et riche en fibres les chouchoute." }
    ],
    example: "L'amidon des pâtes d'avant-match est découpé par des enzymes (dès la salive) jusqu'au glucose, qui passe dans le sang.",
    keys: ["Enzymes : découpent les aliments", "Absorption surtout dans l'intestin grêle", "Microbiote utile à la santé"],
    trap: "Croire que toutes les bactéries sont nos ennemies.",
    tip: "Intestin grêle : le grand guichet d'entrée des nutriments."
  },
  videos: [ { label: "Digestion et microbiote", q: "digestion microbiote intestinal collège SVT" } ],
  quiz: [
        { type: "order", q: "La banane avalée entre deux jeux suit quel chemin ? Remets le trajet dans l'ordre.", items: ["Bouche", "Œsophage", "Estomac", "Intestin grêle", "Gros intestin"], why: "Le tube digestif.", emoji: "🎾", art: "body" },
        { type: "qcm", q: "Le plat de pâtes avant le match de tennis : où ses nutriments sont-ils surtout absorbés ?", a: ["Dans l'intestin grêle", "Dans la bouche", "Dans l'œsophage", "Dans le gros orteil"], why: "Grande surface grâce aux villosités.", emoji: "🎾" },
        { type: "vf", q: "Chez un champion comme chez toi, le microbiote intestinal est toujours dangereux.", ok: false, why: "Il est en grande partie utile.", emoji: "🥇" },
        { type: "input", q: "Tom mange avant de jouer au tennis. Comment appelle-t-on les molécules qui découpent ses aliments ?", ok: ["enzymes", "les enzymes", "enzyme", "une enzyme", "des enzymes", "enzymes digestives", "les enzymes digestives"], why: "Des enzymes digestives.", emoji: "🎾" },
        { type: "match", q: "Repas de joueur de tennis : quel nutriment obtient-on ?", pairs: [["Amidon", "Glucose"], ["Protéines", "Acides aminés"], ["Graisses", "Acides gras"]], why: "Les grosses molécules sont découpées.", emoji: "🎾" },
        { type: "vf", q: "La barre de céréales d'Inès au changement de côté : sa digestion commence dès la bouche.", ok: true, why: "Mastication et salive.", emoji: "🎾" },
        { type: "qcm", q: "Le coach Pio chouchoute son microbiote. Que favorise ce dernier ?", a: ["La digestion de certaines fibres et la défense contre des pathogènes", "La formation des os du crâne", "La vision nocturne", "La respiration des poumons"], why: "Un allié discret.", emoji: "🦉" },
        { type: "qcm", q: "Pendant un match de tennis, quel transporteur emmène le glucose vers les organes ?", a: ["Le sang", "La salive", "L'air", "La bile"], why: "La circulation sanguine.", emoji: "🎾" }
      ]
}
]});

REV.add({
level: "2de", subject: "svt", chapters: [
{ id: "2de-svt-cellule", theme: "La Terre, la vie et l'organisation du vivant", title: "L'organisation du vivant : la cellule", emoji: "🔬", art: "cell",
  sheet: {
    hook: "Tu es un club géant : des milliers de milliards de cellules qui jouent collectif, chacune à son poste.",
    blocks: [
      { h: "Des échelles", t: "Organisme → organe → **tissu** → **cellule** → organite → molécule. Les cellules **spécialisées** n'expriment qu'une partie de leurs gènes." },
      { h: "La cellule", t: "Membrane, cytoplasme. **Eucaryote** : un noyau (animaux, végétaux). **Procaryote** : pas de noyau (bactéries)." },
      { h: "Cellule végétale", t: "Elle a en plus une **paroi**, des **chloroplastes** et une grande **vacuole**. Autour des cellules animales : une **matrice extracellulaire**." },
      { h: "L'ADN", t: "Double hélice de nucléotides **A, T, C, G** ; A s'associe avec T, C avec G. La séquence porte l'information." }
    ],
    example: "Comme des partenaires de double, A va avec T et C avec G : pour le brin ATGC, le brin complémentaire est TACG.",
    keys: ["Eucaryote : noyau ; procaryote : pas de noyau", "A-T et C-G", "Toutes nos cellules ont (presque) le même ADN"],
    trap: "Croire que la cellule musculaire a d'autres gènes que le neurone : elle en exprime d'autres.",
    tip: "A-T comme « Ami de Toujours », C-G comme « Cher Guide »."
  },
  videos: [ { label: "La cellule et l'ADN", q: "organisation du vivant cellule ADN seconde SVT" } ],
  quiz: [
        { type: "order", q: "Zoom dans le biceps d'une joueuse de tennis : range du plus grand au plus petit.", items: ["Organe", "Tissu", "Cellule", "Mitochondrie", "Molécule d'eau"], why: "Les niveaux d'organisation.", emoji: "🎾" },
        { type: "qcm", q: "Sur le vieux grip de ta raquette vivent des bactéries. Une bactérie est :", a: ["Un procaryote", "Un eucaryote", "Un virus", "Un tissu"], why: "Pas de noyau.", emoji: "🎾" },
        { type: "match", q: "Cellules du gazon d'un court : associe chaque organite à sa fonction.", pairs: [["Noyau", "Contient l'ADN"], ["Mitochondrie", "Respiration cellulaire"], ["Chloroplaste", "Photosynthèse"]], why: "Chacun sa spécialité.", emoji: "🎾", art: "cell" },
        { type: "input", q: "Comme en double, les bases vont par paires. Dans l'ADN, laquelle s'apparie avec G ?", ok: ["C", "cytosine", "la cytosine"], why: "C avec G.", emoji: "🎾" },
        { type: "input", q: "Dans l'ADN d'une joueuse de tennis, un brin porte AAGC. Quel est le brin complémentaire ?", ok: ["TTCG", "T T C G", "T-T-C-G"], why: "A→T, A→T, G→C, C→G.", emoji: "🎾" },
        { type: "vf", q: "Les cellules des muscles d'un sprinteur, comme toute cellule animale, ont une paroi.", ok: false, why: "Elle est typique des végétaux (et d'autres, comme les bactéries et champignons).", emoji: "🏃" },
        { type: "vf", q: "Comme un joueur a son poste, une cellule spécialisée n'exprime qu'une partie de ses gènes.", ok: true, why: "C'est ce qui la spécialise.", emoji: "⚽" },
        { type: "qcm", q: "Pas le tissu du maillot ! En biologie, qu'est-ce qu'un tissu ?", a: ["Un ensemble de cellules assurant une même fonction", "Une seule cellule géante", "Une molécule d'ADN", "Un organisme entier"], why: "Exemple : le tissu musculaire.", emoji: "⚽" }
      ]
},
{ id: "2de-svt-metabolisme", theme: "La Terre, la vie et l'organisation du vivant", title: "Le métabolisme des cellules", emoji: "🔋", art: "cell",
  sheet: {
    hook: "Pendant ton match comme pendant ta sieste, chaque cellule est une petite usine chimique qui ne ferme jamais.",
    blocks: [
      { h: "Le métabolisme", t: "L'ensemble des **réactions chimiques** d'une cellule. Elles sont accélérées par des **enzymes**." },
      { h: "Autotrophe ou hétérotrophe", t: "**Autotrophe** : fabrique sa matière organique à partir de matière minérale (plantes, par photosynthèse). **Hétérotrophe** : a besoin de matière organique (animaux, champignons)." },
      { h: "Les réactions clés", t: "- **photosynthèse** : 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ (avec lumière)\n- **respiration** : C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + énergie\n- **fermentation** : sans dioxygène, rend moins d'énergie" },
      { h: "Contrôle", t: "Le métabolisme dépend des **gènes** (enzymes) et de l'**environnement**." }
    ],
    example: "La pâte à pizza de la buvette : sans O₂, la levure fait une fermentation alcoolique, éthanol et CO₂, le gaz qui la fait lever.",
    keys: ["Autotrophe : part du minéral", "Photosynthèse dans les chloroplastes, respiration dans les mitochondries", "Les enzymes catalysent les réactions"],
    trap: "Croire qu'une cellule végétale fait la photosynthèse mais ne respire pas : elle fait les deux.",
    tip: "Auto = tout seul ; hétéro = avec l'aide des autres."
  },
  videos: [ { label: "Métabolisme cellulaire", q: "métabolisme des cellules autotrophe hétérotrophe seconde" } ],
  quiz: [
        { type: "qcm", q: "Le gazon d'un court de tennis est autotrophe. Un organisme autotrophe :", a: ["Fabrique sa matière organique à partir de matière minérale", "Mange uniquement des animaux", "N'a pas de cellules", "Ne possède pas d'enzymes"], why: "Exemple : une plante verte.", emoji: "🎾" },
        { type: "input", q: "Photosynthèse du gazon de Wimbledon : combien de molécules de O₂ pour un glucose formé ?", ok: ["6", "six"], why: "6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.", emoji: "🎾" },
        { type: "vf", q: "La fermentation lactique dans les muscles d'un sprinteur nécessite du dioxygène.", ok: false, why: "Elle se déroule sans O₂.", emoji: "🏃" },
        { type: "match", q: "Muscles, gazon, pain d'avant-match : associe chaque réaction.", pairs: [["Photosynthèse", "Chloroplaste"], ["Respiration", "Mitochondrie"], ["Fermentation alcoolique", "Éthanol et CO₂"]], why: "Lieux et produits.", emoji: "⚽" },
        { type: "vf", q: "En plein échange, tes muscles comptent sur les enzymes, qui accélèrent les réactions chimiques.", ok: true, why: "Ce sont des catalyseurs biologiques.", emoji: "🎾" },
        { type: "qcm", q: "Autour d'un court de tennis, quel organisme est hétérotrophe ?", a: ["Un champignon de la pelouse", "Un chêne", "Une algue verte", "Un brin de gazon"], why: "Il prélève de la matière organique.", emoji: "🎾" },
        { type: "input", q: "La boisson du sportif contient souvent du glucose. Quelle est sa formule brute ?", ok: ["C6H12O6", "C₆H₁₂O₆"], why: "La molécule énergie.", emoji: "🚴" },
        { type: "qcm", q: "Dans les muscles d'une cycliste, la respiration cellulaire produit :", a: ["Du CO₂, de l'eau et de l'énergie utilisable", "Du glucose et du O₂", "De l'ADN", "De la chlorophylle"], why: "L'inverse global de la photosynthèse.", emoji: "🚴" }
      ]
},
{ id: "2de-svt-biodiversite", theme: "La Terre, la vie et l'organisation du vivant", title: "Biodiversité et évolution", emoji: "🐢", art: "ecosystem",
  sheet: {
    hook: "Une équipe gagne avec des profils variés, le vivant aussi : coccinelles à points, escargots à rayures, la diversité est son super-pouvoir.",
    blocks: [
      { h: "Trois niveaux", t: "Diversité des **écosystèmes**, des **espèces**, et **génétique** au sein d'une espèce (allèles)." },
      { h: "Au fil du temps", t: "La biodiversité change : il y a eu des **crises** (ex. il y a environ 66 millions d'années, disparition des dinosaures non aviens). Aujourd'hui, l'action humaine provoque une érosion rapide." },
      { h: "Les forces évolutives", t: "- **mutations** : créent de nouveaux allèles\n- **sélection naturelle** : avantage selon le milieu\n- **dérive génétique** : hasard, forte dans les petites populations\n- **sélection sexuelle**" },
      { h: "Spéciation", t: "Des populations isolées peuvent diverger jusqu'à ne plus pouvoir se reproduire entre elles : nouvelle **espèce**." }
    ],
    example: "La queue du paon gêne la fuite mais séduit les femelles : sélection sexuelle.",
    keys: ["Écosystèmes, espèces, gènes", "Mutation, sélection, dérive", "La dérive agit surtout sur les petites populations"],
    trap: "Penser que seul le « plus fort » survit : compte le nombre de descendants.",
    tip: "Sélection = tri selon le milieu ; dérive = loterie."
  },
  videos: [ { label: "Forces évolutives", q: "dérive génétique sélection naturelle spéciation seconde SVT" } ],
  quiz: [
        { type: "qcm", q: "Aucun rapport avec le drift en course auto ! La dérive génétique est :", a: ["Une variation au hasard des fréquences d'allèles", "Un choix des individus", "La mutation d'un seul organe", "Le déplacement des continents"], why: "Surtout sensible en petit effectif.", emoji: "🏁" },
        { type: "vf", q: "Balle de match ! La dérive génétique a un effet plus marqué dans les petites populations.", ok: true, why: "Le hasard pèse plus lourd.", emoji: "🎾" },
        { type: "match", q: "Avant un stage de plongée, associe chaque niveau de biodiversité à un exemple.", pairs: [["Écosystèmes", "Forêt et récif corallien"], ["Espèces", "Lion et tigre"], ["Génétique", "Allèles des groupes sanguins"]], why: "Trois niveaux emboîtés.", emoji: "🤿" },
        { type: "input", q: "Bien avant le premier Wimbledon : il y a environ combien de millions d'années ont disparu les dinosaures non aviens ?", ok: ["66", "66 millions", "65", "66 millions d'années", "65 millions", "65 millions d'années"], why: "Crise Crétacé-Paléogène.", emoji: "🎾" },
        { type: "qcm", q: "Dans le match de l'évolution, qu'est-ce qui crée de nouveaux allèles ?", a: ["Les mutations", "La sélection naturelle", "La dérive génétique", "La spéciation"], why: "Les autres ne font que trier.", emoji: "🎾" },
        { type: "order", q: "Comme deux clubs de tennis qui évoluent chacun de leur côté : remets la spéciation dans l'ordre.", items: ["Une population unique", "Séparation en deux groupes isolés", "Différences qui s'accumulent", "Plus de reproduction possible entre eux"], why: "Deux espèces sont nées.", emoji: "🎾" },
        { type: "vf", q: "Les plongeurs d'aujourd'hui observent la même biodiversité que dans les mers d'il y a 100 millions d'années.", ok: false, why: "Elle évolue sans cesse.", emoji: "🤿" },
        { type: "qcm", q: "Plus voyant qu'un maillot fluo ! Des plumes colorées qui attirent les partenaires illustrent :", a: ["La sélection sexuelle", "La photosynthèse", "La fermentation", "La nidation"], why: "Avantage pour se reproduire.", emoji: "🎽" }
      ]
},
{ id: "2de-svt-geosciences", theme: "Les enjeux contemporains de la planète", title: "Érosion et paysages", emoji: "🏔️", art: "earth",
  sheet: {
    hook: "La falaise où tu grimpes paraît éternelle ? Le vent, la pluie et le gel la grignotent sans pause.",
    blocks: [
      { h: "L'altération", t: "Les roches sont **altérées** par l'eau (chimique) et fragmentées (gel, racines). Les minéraux résistent plus ou moins : le quartz tient bon." },
      { h: "Érosion et transport", t: "Eau, vent, glace arrachent et déplacent les débris et les ions dissous." },
      { h: "Sédimentation", t: "Les particules se déposent quand le courant faiblit (les grosses en premier). Elles forment des **sédiments**, puis des **roches sédimentaires**." },
      { h: "Ressources et risques", t: "Sables, granulats : ressources. Érosion, glissements : **risques** qu'on limite (végétation, aménagements)." }
    ],
    example: "En kayak vers un delta, tu le sens : le fleuve ralentit en arrivant à la mer et dépose ses sédiments.",
    keys: ["Altération → érosion → transport → dépôt", "Gros grains déposés en premier", "La végétation freine l'érosion"],
    trap: "Confondre altération (transformation sur place) et érosion (enlèvement).",
    tip: "Courant fort, gros cailloux ; courant calme, vase fine."
  },
  videos: [ { label: "Érosion et sédimentation", q: "érosion transport sédimentation paysages seconde SVT" } ],
  quiz: [
        { type: "order", q: "La montagne des cyclistes s'use ! Remets dans l'ordre : du relief à la roche sédimentaire.", items: ["Altération", "Transport", "Dépôt", "Roche sédimentaire"], why: "Le grand recyclage des roches.", emoji: "🚵" },
        { type: "qcm", q: "En kayak, le courant ralentit. Quelles particules se déposent alors en premier ?", a: ["Les plus grosses", "Les plus fines", "Les ions dissous", "Aucune"], why: "Elles demandent plus d'énergie pour être portées.", emoji: "🛶" },
        { type: "vf", q: "Au bord d'un sentier de trail, la végétation favorise en général l'érosion du sol.", ok: false, why: "Les racines retiennent le sol.", emoji: "🏃" },
        { type: "vf", q: "Les grimpeurs le savent : le gel peut fragmenter une roche.", ok: true, why: "L'eau augmente de volume en gelant.", emoji: "🧗" },
        { type: "match", q: "Spots d'escalade : grès à Fontainebleau, calcaire au Verdon. Associe chaque roche à ce qui la compose.", pairs: [["Grès", "Grains de sable consolidés"], ["Argilite", "Argiles consolidées"], ["Calcaire", "Carbonate de calcium"]], why: "Des roches sédimentaires.", emoji: "🧗" },
        { type: "input", q: "Sous les pieds des beach-volleyeurs : quel minéral très résistant compose l'essentiel de nombreux sables ?", ok: ["quartz", "le quartz"], why: "Il résiste bien à l'altération.", emoji: "🏐" },
        { type: "qcm", q: "Pour bâtir les gradins d'un court de tennis, on exploite une ressource née de l'érosion et du dépôt. Laquelle ?", a: ["Les sables et graviers", "La lave en fusion", "Le dioxygène des nuages", "Le noyau terrestre"], why: "Utilisés dans le béton.", emoji: "🎾" },
        { type: "qcm", q: "Les falaises d'escalade s'altèrent. L'altération chimique est favorisée par :", a: ["Un climat chaud et humide", "Un climat froid et sec", "Le vide spatial", "L'absence d'eau"], why: "Eau et chaleur accélèrent les réactions.", emoji: "🧗" }
      ]
},
{ id: "2de-svt-agrosystemes", theme: "Les enjeux contemporains de la planète", title: "Agrosystèmes et développement durable", emoji: "🌾", art: "ecosystem",
  sheet: {
    hook: "Derrière ton bol de céréales d'avant-match, il y a un écosystème piloté par des humains.",
    blocks: [
      { h: "Un agrosystème", t: "Un écosystème **géré** pour produire. La récolte **exporte** de la matière : il faut apporter des **intrants** (engrais, eau, pesticides)." },
      { h: "Rendements", t: "Seule une petite partie de l'énergie passe d'un niveau alimentaire à l'autre (ordre de grandeur **10 %**) : produire de la viande demande plus de ressources." },
      { h: "Le sol", t: "Il se forme **lentement**, contient roche altérée, **humus** et êtres vivants (vers, bactéries, champignons). Il peut s'épuiser ou s'éroder." },
      { h: "Durabilité", t: "Rotation des cultures, légumineuses (fixent l'azote avec des bactéries), lutte biologique, moins d'intrants." }
    ],
    example: "Les coccinelles mangent les pucerons : une lutte biologique qui réduit les insecticides.",
    keys: ["La récolte exporte de la matière", "Pertes à chaque niveau alimentaire", "Le sol est précieux et lent à se former"],
    trap: "Penser qu'un sol se reforme en une saison.",
    tip: "Légumineuses : les pois et trèfles sont des engrais sur pattes."
  },
  videos: [ { label: "Agrosystèmes", q: "agrosystèmes sols développement durable seconde SVT" } ],
  quiz: [
        { type: "qcm", q: "Les céréales du petit-déjeuner d'un champion poussent dans un champ. Pourquoi y apporte-t-on des engrais ?", a: ["La récolte exporte des éléments minéraux", "Les plantes mangent des engrais au lieu de la lumière", "Pour chauffer le sol", "Pour chasser les nuages"], why: "Il faut compenser les pertes.", emoji: "🥇" },
        { type: "vf", q: "Menu du sportif : produire 1 kg de viande de bœuf demande plus de ressources que 1 kg de blé.", ok: true, why: "Il y a des pertes à chaque niveau de la chaîne.", emoji: "🏃" },
        { type: "match", q: "Entretenir un golf ou un champ : associe chaque mot à son rôle.", pairs: [["Engrais", "Apporte des éléments nutritifs"], ["Herbicide", "Détruit des plantes indésirables"], ["Lutte biologique", "Utilise un être vivant contre un ravageur"]], why: "Les outils de l'agriculture.", emoji: "⛳" },
        { type: "qcm", q: "La pelouse du club manque d'azote. Quelles plantes en apportent au sol grâce à des bactéries ?", a: ["Les légumineuses", "Les céréales", "Les cactus", "Les fougères"], why: "Pois, haricots, trèfle, luzerne.", emoji: "⚽" },
        { type: "vf", q: "Sur un sentier de randonnée, le sol emporté par l'érosion se reforme naturellement en quelques semaines.", ok: false, why: "Cela prend des siècles ou des millénaires.", emoji: "🥾" },
        { type: "input", q: "Sous les feuilles du parcours de cross, quelle matière organique sombre naît de la décomposition ?", ok: ["humus", "l'humus", "de l'humus"], why: "L'humus nourrit la fertilité.", emoji: "🏃" },
        { type: "order", q: "Le yaourt d'après le match de tennis : remets la chaîne du producteur au consommateur.", items: ["Herbe", "Vache", "Être humain"], why: "Avec des pertes d'énergie à chaque étape.", emoji: "🎾" },
        { type: "qcm", q: "Fair-play envers le sol : quelle pratique agricole est la plus durable ?", a: ["La rotation des cultures", "Cultiver la même plante à jamais", "Supprimer tous les vers de terre", "Laisser le sol nu en hiver"], why: "Elle limite maladies et épuisement.", emoji: "⚽" }
      ]
},
{ id: "2de-svt-procreation", theme: "Corps humain et santé", title: "Procréation et sexualité", emoji: "💞", art: "body",
  sheet: {
    hook: "Les hormones : des SMS chimiques qui circulent dans ton sang, sans accusé de lecture.",
    blocks: [
      { h: "Le sexe biologique", t: "Il se met en place dès la vie fœtale. Le gène **SRY** du chromosome **Y** oriente les gonades vers des testicules." },
      { h: "La commande hormonale", t: "**Hypothalamus** (GnRH) → **hypophyse** (**FSH** et **LH**) → gonades (testostérone, œstradiol, progestérone), avec **rétrocontrôles**." },
      { h: "Cycle féminin", t: "Un **pic de LH** déclenche l'**ovulation**. Après elle, le **corps jaune** sécrète surtout la progestérone." },
      { h: "Maîtriser", t: "**Contraception** hormonale ou non, contraception d'urgence, **préservatif** contre les IST, **PMA** en cas d'infertilité, respect et **consentement**." }
    ],
    example: "La pilule apporte des hormones de synthèse qui freinent FSH et LH : pas de pic de LH, pas d'ovulation.",
    keys: ["Hypothalamus → hypophyse → gonades", "Pic de LH → ovulation", "SRY oriente vers les testicules"],
    trap: "Confondre contraception (empêcher la grossesse) et protection contre les IST.",
    tip: "LH : « Lâcher l'ovule, Hop ! »"
  },
  videos: [ { label: "Régulation hormonale", q: "régulation hormonale FSH LH procréation seconde SVT" } ],
  quiz: [
    { type: "order", q: "Commande hormonale de haut en bas.", items: ["Hypothalamus", "Hypophyse", "Gonades", "Hormones sexuelles"], why: "Une chaîne de commandement.", emoji: "📡" },
    { type: "qcm", q: "Quel événement déclenche l'ovulation ?", a: ["Le pic de LH", "La chute de la testostérone", "Les règles", "La nidation"], why: "La LH monte brutalement.", emoji: "📈", art: "graph" },
    { type: "input", q: "Nom du gène du chromosome Y qui oriente la formation des testicules ?", ok: ["SRY", "gène SRY", "le gène SRY", "gene SRY", "le gene SRY"], why: "SRY : Sex-determining Region of Y.", emoji: "🧬" },
    { type: "match", q: "Associe.", pairs: [["Testostérone", "Testicules"], ["Œstradiol", "Ovaires"], ["FSH et LH", "Hypophyse"], ["GnRH", "Hypothalamus"]], why: "Qui sécrète quoi.", emoji: "🏭" },
    { type: "vf", q: "La pilule œstroprogestative bloque l'ovulation.", ok: true, why: "Elle freine FSH et LH.", emoji: "💊" },
    { type: "vf", q: "La contraception d'urgence remplace une contraception régulière.", ok: false, why: "Elle reste exceptionnelle et à prendre le plus tôt possible.", emoji: "⏰" },
    { type: "qcm", q: "La PMA sert à :", a: ["Aider à obtenir une grossesse", "Prévenir les IST", "Déclencher la puberté", "Soigner la grippe"], why: "Procréation médicalement assistée.", emoji: "👶" },
    { type: "qcm", q: "Après l'ovulation, le corps jaune sécrète surtout :", a: ["La progestérone", "La FSH", "L'insuline", "La GnRH"], why: "Elle prépare la muqueuse utérine.", emoji: "🟡" }
  ]
},
{ id: "2de-svt-microbes", theme: "Corps humain et santé", title: "Microbes et santé", emoji: "🦟", art: "virus",
  sheet: {
    hook: "Le moustique n'est pas juste agaçant : il peut aussi jouer les livreurs de parasites.",
    blocks: [
      { h: "Les agents pathogènes", t: "Virus, bactéries, champignons, parasites. Certains sont transmis directement, d'autres par un **vecteur**." },
      { h: "Le paludisme", t: "Dû à un parasite, le **Plasmodium**, transmis par la femelle du moustique **anophèle**. Il se multiplie dans le foie puis dans les globules rouges." },
      { h: "Le microbiote", t: "Peau, intestin, vagin hébergent des micro-organismes souvent **utiles** ; un déséquilibre peut favoriser des maladies." },
      { h: "Prévenir", t: "Hygiène, moustiquaires, vaccination, préservatif, usage raisonné des **antibiotiques** (contre l'**antibiorésistance**)." }
    ],
    example: "Le VIH se transmet par le sang, les rapports sexuels et de la mère à l'enfant ; pas par une poignée de main.",
    keys: ["Vecteur = transporteur de l'agent pathogène", "Paludisme : Plasmodium + anophèle", "Antibiotiques : contre les bactéries seulement"],
    trap: "Dire que le moustique « est » le paludisme : il n'en est que le vecteur.",
    tip: "Pathogène = le colis ; vecteur = le livreur."
  },
  videos: [ { label: "Paludisme et microbiote", q: "agents pathogènes paludisme microbiote seconde SVT" } ],
  quiz: [
        { type: "qcm", q: "Quel est l'agent responsable du paludisme ?", a: ["Un parasite, le Plasmodium", "Un virus de la grippe", "Une bactérie de la peau", "Un champignon des arbres"], why: "Le moustique le transporte.", emoji: "🦠" },
        { type: "input", q: "Nom du genre de moustique vecteur du paludisme ?", ok: ["anophèle", "anopheles", "anophele", "l'anophèle", "l'anophele", "anophèles"], why: "Seule la femelle pique.", emoji: "🦟" },
        { type: "vf", q: "Une poignée de main avec son adversaire, au filet, transmet le VIH.", ok: false, why: "Sang, rapports sexuels, mère-enfant.", emoji: "🤝" },
        { type: "order", q: "Cycle simplifié du Plasmodium chez l'être humain.", items: ["Piqûre du moustique", "Multiplication dans le foie", "Invasion des globules rouges", "Fièvres"], why: "Puis un autre moustique peut se contaminer.", emoji: "🌡️" },
        { type: "match", q: "Chez les sportifs comme chez tous : associe la maladie à sa cause.", pairs: [["Grippe", "Virus"], ["Tétanos", "Bactérie"], ["Paludisme", "Parasite"], ["Mycose", "Champignon"]], why: "Des agents pathogènes variés.", emoji: "🔬" },
        { type: "vf", q: "Prendre des antibiotiques à chaque petit bobo après un match favorise les bactéries résistantes.", ok: true, why: "La sélection naturelle à l'œuvre.", emoji: "⚽" },
        { type: "qcm", q: "Lina part disputer un tournoi de tennis dans une zone à paludisme. Quelle mesure est efficace ?", a: ["Dormir sous une moustiquaire imprégnée", "Boire plus de soda", "Se laver les cheveux", "Porter des lunettes"], why: "On bloque le vecteur.", emoji: "🎾" },
        { type: "vf", q: "Le microbiote d'une sportive est constitué uniquement d'agents pathogènes.", ok: false, why: "La plupart sont inoffensifs ou utiles.", emoji: "🏊" }
      ]
}
]});
