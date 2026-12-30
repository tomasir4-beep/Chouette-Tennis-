REV.add({
level: "2de", subject: "ses", chapters: [
{ id: "2de-ses-raisonnement", theme: "La démarche des sciences sociales", title: "Comment raisonnent économistes, sociologues et politistes ?", emoji: "🔍", art: "stats",
sheet: { hook: "« Les basketteurs sont souvent grands : jouer au basket fait donc grandir ? » Les SES évitent ce genre de piège.",
blocks: [
{ h: "Trois regards", t: "**Économie** : production, consommation, choix avec des ressources **rares**. **Sociologie** : comportements et relations sociales. **Science politique** : le **pouvoir**." },
{ h: "Méthodes", t: "Enquêtes **quantitatives** (questionnaires, statistiques) et **qualitatives** (entretiens, observation), modèles, analyse de données." },
{ h: "Raisonner", t: "**Corrélation** (deux choses varient ensemble) n'est pas **causalité** (l'une provoque l'autre). Un **modèle** simplifie la réalité pour mieux la comprendre." } ],
example: "Les ventes de boissons à la buvette et les coups de soleil augmentent ensemble : la cause commune est le beau temps, pas la boisson.",
keys: ["Rareté et choix", "Méthodes quantitatives et qualitatives", "Corrélation ≠ causalité"],
trap: "Une opinion personnelle n'est pas un résultat d'enquête.",
tip: "Cherche toujours le « troisième larron » caché." },
videos: [ { label: "La démarche en SES", q: "SES seconde comment raisonnent les économistes sociologues politistes" } ],
quiz: [
        { type: "qcm", q: "Au club de tennis, Inès étudie deux variables. Que dit une corrélation entre elles ?", a: ["Elles évoluent de façon liée", "L'une cause forcément l'autre", "Elles sont identiques", "Elles n'ont aucun lien"], why: "Il peut y avoir une cause commune.", emoji: "🎾" },
        { type: "match", q: "Trois regards sur le tennis : associe chaque discipline à son objet.", pairs: [["Économie", "Production et échanges"], ["Sociologie", "Comportements sociaux"], ["Science politique", "Pouvoir"]], why: "Les trois sciences des SES.", emoji: "🎾", art: "court" },
        { type: "vf", q: "Interroger longuement une joueuse sur sa passion, en entretien approfondi, est une méthode qualitative.", ok: true, why: "On cherche à comprendre en détail.", emoji: "🎤" },
        { type: "vf", q: "Au club, casquettes vendues et coups de soleil montent ensemble : corrélation et causalité sont donc synonymes.", ok: false, why: "Deux variables liées ne se causent pas forcément : ici, le soleil explique les deux.", emoji: "⛳" },
        { type: "input", q: "Un lot de balles coûtait 20 € et coûte maintenant 25 €. Quel est le taux de variation en % ?", ok: ["25", "25 %", "25%", "+25", "+25 %", "+25%"], why: "(25 − 20) ÷ 20 × 100 = 25 %.", emoji: "🎾" },
        { type: "qcm", q: "Sur le marché des balles comme ailleurs : qu'est-ce que la rareté en économie ?", a: ["Des ressources limitées face à des besoins nombreux", "Un objet de collection uniquement", "L'absence totale de biens", "Un prix gratuit"], why: "Elle oblige à faire des choix.", emoji: "🎾" },
        { type: "qcm", q: "Question de coach Pio : qu'est-ce qu'un coût d'opportunité ?", a: ["Ce à quoi on renonce en faisant un choix", "Une promotion sur les raquettes", "Le prix d'un billet de loterie", "Un impôt"], why: "Aller à l'entraînement, c'est peut-être renoncer au cinéma.", emoji: "🦉" },
        { type: "qcm", q: "Sur 200 élèves, 50 jouent au tennis. Quelle est la proportion ?", a: ["25 %", "50 %", "4 %", "20 %"], why: "50 ÷ 200 × 100 = 25 %.", emoji: "🎾" }
      ] },

{ id: "2de-ses-richesses", theme: "Science économique", title: "Comment crée-t-on des richesses et comment les mesure-t-on ?", emoji: "💶", art: "factory",
sheet: { hook: "De la gomme, du feutre et du travail : l'usine de balles de tennis vient de créer de la richesse.",
blocks: [
{ h: "Qui produit ?", t: "**Entreprises** (production marchande, but lucratif), **administrations** (non marchande : école, hôpital public), organisations de l'**économie sociale et solidaire**." },
{ h: "Comment ?", t: "Avec des **facteurs de production** : **travail** et **capital** (machines, locaux). La **productivité** = production ÷ quantité de facteur utilisée." },
{ h: "Mesurer", t: "**Valeur ajoutée** (VA) = valeur de la production − **consommations intermédiaires**. Le **PIB** additionne (pour l'essentiel) les VA du pays. La croissance est la hausse du PIB." },
{ h: "Limites", t: "Le PIB ignore le travail domestique, les inégalités et la plupart des dégâts environnementaux." } ],
example: "La buvette d'un club vend pour 1 000 € de sandwichs et a utilisé pour 400 € de pain, de garnitures et d'électricité. VA = 1 000 − 400 = 600 €.",
keys: ["VA = production − consommations intermédiaires", "PIB : somme des valeurs ajoutées", "Le PIB ne mesure pas le bien-être"],
trap: "Les machines ne sont pas des consommations intermédiaires : elles font partie du capital, utilisé plusieurs années.",
tip: "VA : ce que tu ajoutes, pas ce que tu as acheté." },
videos: [ { label: "Valeur ajoutée et PIB", q: "SES seconde création de richesses valeur ajoutée PIB" } ],
quiz: [
        { type: "input", q: "Atelier de cordage : production 1 000 €, consommations intermédiaires 400 €. Valeur ajoutée en € ?", ok: ["600", "600 €", "600€", "600 euros"], why: "1 000 − 400 = 600.", emoji: "🎾" },
        { type: "qcm", q: "Pour un cordeur de raquettes, laquelle est une consommation intermédiaire ?", a: ["Le cordage posé", "La machine à corder", "Le local", "Le salaire de l'apprenti"], why: "Le cordage est utilisé et incorporé pendant la production.", emoji: "🎾" },
        { type: "match", q: "Autour du sport, associe chaque producteur à son type de production.", pairs: [["Magasin de sport privé", "Marchande à but lucratif"], ["Lycée public", "Non marchande"], ["Club en association", "Économie sociale et solidaire"]], why: "Trois grandes organisations productives.", emoji: "⚽" },
        { type: "vf", q: "Le PIB mesure le bien-être d'un pays aussi parfaitement qu'un chrono mesure un sprint.", ok: false, why: "Il mesure la production, pas le bien-être.", emoji: "⏱️" },
        { type: "vf", q: "Chez un fabricant de raquettes, travail et capital sont des facteurs de production.", ok: true, why: "On les combine pour produire.", emoji: "🎾" },
        { type: "input", q: "4 salariés fabriquent 200 raquettes en une journée. Productivité par salarié ?", ok: ["50", "50 raquettes"], why: "200 ÷ 4 = 50.", emoji: "🎾" },
        { type: "qcm", q: "Pas la poussée de croissance d'un basketteur ! Qu'est-ce que la croissance économique ?", a: ["L'augmentation durable de la production (PIB)", "La hausse de la taille des habitants", "La baisse des prix", "La création d'une loi"], why: "On la mesure avec le PIB en volume.", emoji: "🏀" },
        { type: "qcm", q: "Lequel de ces exemples n'est pas compté dans le PIB ?", a: ["Laver soi-même son maillot à la maison", "La production d'une usine de balles", "Un cours de tennis payant", "L'enseignement public"], why: "Le travail domestique n'est pas compté.", emoji: "🎾" }
      ] },

{ id: "2de-ses-prix", theme: "Science économique", title: "Comment se forment les prix sur un marché ?", emoji: "🛒", art: "market",
sheet: { hook: "Billets de finale qui s'envolent, maillots bradés en fin de saison : derrière, l'offre et la demande.",
blocks: [
{ h: "Le marché", t: "Lieu (réel ou virtuel) où se rencontrent l'**offre** (vendeurs) et la **demande** (acheteurs)." },
{ h: "Les lois", t: "Quand le prix **monte**, la quantité demandée **baisse** et la quantité offerte **augmente**. Au **prix d'équilibre**, les deux sont égales." },
{ h: "Les chocs", t: "Une demande plus forte (effet de mode) fait monter le prix ; une offre plus forte (bonne récolte) le fait baisser." },
{ h: "L'État", t: "Une **taxe** renchérit un produit (tabac) ; une **subvention** l'encourage (rénovation, transports)." } ],
example: "Au stade, à 3 € on propose et on demande 100 boissons : équilibre. À 5 €, les vendeurs en proposent 140 mais les clients n'en veulent que 60 : il reste des invendus et le prix tend à baisser.",
keys: ["Prix d'équilibre : offre = demande", "Prix ↑ : demande ↓, offre ↑", "Taxes et subventions modifient le marché"],
trap: "Ne confonds pas un déplacement le long de la courbe (le prix change) et un déplacement de la courbe (une autre cause).",
tip: "La demande descend, l'offre monte : les deux courbes font une croix." },
videos: [ { label: "Offre, demande et prix", q: "SES seconde formation des prix sur un marché offre demande" } ],
quiz: [
        { type: "qcm", q: "Si le prix des raquettes augmente, en général la quantité demandée...", a: ["Diminue", "Augmente", "Ne change jamais", "Double"], why: "C'est la loi de la demande.", emoji: "🎾", art: "market" },
        { type: "vf", q: "Sur le marché des balles, au prix d'équilibre, les quantités offertes et demandées sont égales.", ok: true, why: "C'est sa définition.", emoji: "🎾" },
        { type: "qcm", q: "Une panne arrête une grande usine de balles de tennis. Que devient leur prix, toutes choses égales par ailleurs ?", a: ["Il tend à monter", "Il tend à baisser", "Il devient nul", "Il est forcément inchangé"], why: "L'offre diminue.", emoji: "🎾" },
        { type: "input", q: "Boutique du club : 140 casquettes offertes, 60 demandées. Combien d'invendus ?", ok: ["80", "80 casquettes"], why: "140 − 60 = 80.", emoji: "🎾" },
        { type: "vf", q: "Une taxe sur le tabac, ennemi du souffle des sportifs, vise à en augmenter la consommation.", ok: false, why: "Elle renchérit le tabac pour réduire la consommation.", emoji: "🏃" },
        { type: "match", q: "Chocs sur le marché du tennis : associe chaque événement à son effet probable.", pairs: [["Mode soudaine d'une raquette", "Demande en hausse"], ["Production record de balles", "Offre en hausse"], ["Subvention aux fabricants", "Coût de production allégé"]], why: "Les chocs de marché.", emoji: "🎾" },
        { type: "qcm", q: "Finale de tennis : plus d'acheteurs que de billets. Quand la demande dépasse l'offre, on parle de...", a: ["Pénurie", "Excédent", "Équilibre", "Monopole"], why: "Le prix a tendance à monter.", emoji: "🎾" },
        { type: "qcm", q: "Au stade comme au marché, qu'est-ce qu'un monopole ?", a: ["Une situation avec un seul vendeur", "Une situation avec un seul acheteur", "Un marché avec de nombreux petits vendeurs", "Une taxe sur les jeux"], why: "Ce vendeur peut peser fortement sur le prix.", emoji: "🏟️" }
      ] },

{ id: "2de-ses-socialisation", theme: "Sociologie et science politique", title: "Comment devenons-nous des acteurs sociaux ?", emoji: "🧑‍🤝‍🧑", art: "network",
sheet: { hook: "Serrer la main au filet, saluer l'arbitre, s'excuser d'une gaffe : rien de tout ça n'est écrit dans tes gènes.",
blocks: [
{ h: "La socialisation", t: "Processus par lequel on apprend et intériorise les **normes** (règles de conduite) et les **valeurs** (idéaux) d'une société." },
{ h: "Les agents", t: "**Famille**, **école**, **pairs** (les amis), médias, puis travail et couple." },
{ h: "Primaire et secondaire", t: "**Primaire** : enfance et adolescence. **Secondaire** : à l'âge adulte, elle prolonge ou transforme la première." },
{ h: "Différenciée", t: "Elle varie selon le **milieu social** et le **genre** : jouets, loisirs, attentes envers les filles et les garçons." } ],
example: "Inscrire d'office un garçon au rugby et une fille à la danse transmet, sans le dire, des rôles différents.",
keys: ["Normes et valeurs", "Agents : famille, école, pairs, médias", "Socialisation primaire puis secondaire"],
trap: "La socialisation n'est pas un copier-coller : l'individu garde une marge de choix.",
tip: "F-E-P-M : Famille, École, Pairs, Médias." },
videos: [ { label: "La socialisation", q: "SES seconde socialisation primaire secondaire" } ],
quiz: [
        { type: "match", q: "Au club de tennis, associe chaque notion à sa définition.", pairs: [["Norme", "Règle de conduite"], ["Valeur", "Idéal collectif"], ["Sanction", "Récompense ou punition"]], why: "Le trio de base.", emoji: "🎾" },
        { type: "qcm", q: "Le sport contribue souvent à la socialisation primaire. Quand a-t-elle lieu ?", a: ["Pendant l'enfance et l'adolescence", "Après la retraite", "Uniquement au travail", "Seulement à la naissance"], why: "Elle est très marquante.", emoji: "🏃" },
        { type: "vf", q: "Les copains de l'équipe de hand sont un agent de socialisation.", ok: true, why: "On les appelle le groupe de pairs.", emoji: "🤾" },
        { type: "vf", q: "Au tennis comme ailleurs, filles et garçons sont toujours socialisés exactement de la même façon.", ok: false, why: "La socialisation est souvent différenciée selon le genre.", emoji: "🎾" },
        { type: "input", q: "Tes partenaires d'entraînement, de même âge et de même situation que toi, forment un groupe de ...", ok: ["pairs", "de pairs", "groupe de pairs"], why: "Il compte beaucoup à l'adolescence.", emoji: "🎾" },
        { type: "qcm", q: "Au club de tennis, laquelle de ces choses est une valeur ?", a: ["Le fair-play", "Serrer la main au filet", "Ramasser ses balles", "Arriver à l'heure à l'entraînement"], why: "Les autres sont des normes.", emoji: "🎾" },
        { type: "qcm", q: "À 30 ans, un adulte apprend les codes de son nouveau métier d'entraîneur. C'est la socialisation...", a: ["Secondaire", "Primaire", "Génétique", "Scolaire obligatoire"], why: "Elle se produit à l'âge adulte.", emoji: "🎾" },
        { type: "vf", q: "La tenue de tennis le montre : les normes sont les mêmes dans toutes les sociétés et à toutes les époques.", ok: false, why: "Elles varient : vers 1900, les joueuses de tennis jouaient en robe longue.", emoji: "🎾" }
      ] },

{ id: "2de-ses-politique", theme: "Sociologie et science politique", title: "Comment s'organise la vie politique ?", emoji: "🏛️", art: "ballot",
sheet: { hook: "Qui décide de construire la piscine ou le gymnase de ta ville ? Pas le hasard : des élus et des institutions.",
blocks: [
{ h: "Pouvoir et État", t: "Le **pouvoir politique** s'exerce sur toute la société. Pour **Max Weber**, l'**État** détient le **monopole de la violence physique légitime**." },
{ h: "Les régimes", t: "Pouvoirs **législatif**, **exécutif**, **judiciaire**. Régime **parlementaire** (le gouvernement est responsable devant le Parlement) ou **présidentiel** (États-Unis). La France combine des traits des deux." },
{ h: "Les élections", t: "**Modes de scrutin** : **majoritaire** (qui arrive en tête gagne le siège) ou **proportionnel** (sièges répartis selon les voix)." },
{ h: "Participer", t: "Voter, mais aussi manifester, adhérer à un parti, signer une pétition. L'**abstention** est aussi étudiée." } ],
example: "Comité d'un club, 10 sièges : liste A 60 % des voix, liste B 40 %. En proportionnelle pure : 6 sièges et 4 sièges.",
keys: ["État : monopole de la violence physique légitime", "Séparation des pouvoirs", "Scrutin majoritaire ou proportionnel"],
trap: "Abstention (ne pas voter) n'est pas vote blanc (voter sans choisir de candidat).",
tip: "Proportionnel : le gâteau est coupé selon les parts de voix." },
videos: [ { label: "La vie politique", q: "SES seconde comment s'organise la vie politique" } ],
quiz: [
        { type: "qcm", q: "Qui définit l'État par le monopole de la violence physique légitime ?", a: ["Max Weber", "Adam Smith", "Montesquieu", "Karl Marx"], why: "C'est une définition classique de la sociologie." },
        { type: "input", q: "Comité du club : 10 sièges à la proportionnelle pure, la liste A a 60 % des voix. Combien de sièges pour A ?", ok: ["6", "six", "6 sièges"], why: "60 % de 10 = 6.", emoji: "🎾" },
        { type: "match", q: "Élections du club ou du pays : associe chaque notion.", pairs: [["Scrutin majoritaire", "Qui arrive en tête l'emporte"], ["Scrutin proportionnel", "Sièges répartis selon les voix"], ["Abstention", "Ne pas aller voter"]], why: "Le vocabulaire électoral.", emoji: "🏆" },
        { type: "vf", q: "Voter blanc, c'est la même chose que s'abstenir pour aller jouer au tennis.", ok: false, why: "Voter blanc suppose d'être allé voter.", emoji: "🎾" },
        { type: "vf", q: "Signer une pétition pour rénover le gymnase est une forme de participation politique.", ok: true, why: "La participation ne se limite pas au vote.", emoji: "🏀" },
        { type: "qcm", q: "Chaque pays a ses règles du jeu politique. Lequel est l'exemple type du régime présidentiel ?", a: ["Les États-Unis", "Le Royaume-Uni", "L'Italie", "L'Allemagne"], why: "Les trois autres sont des régimes parlementaires.", emoji: "⚽" },
        { type: "qcm", q: "Une équipe de campagne n'est pas une équipe de foot. Qu'est-ce qu'un parti politique ?", a: ["Une organisation qui cherche à conquérir et exercer le pouvoir", "Une entreprise commerciale", "Un tribunal", "Un service de l'État"], why: "Il présente des candidats.", emoji: "⚽" },
        { type: "vf", q: "L'arbitre ne joue pas le match : de même, la séparation des pouvoirs vise à éviter qu'un seul acteur les concentre tous.", ok: true, why: "Le pouvoir arrête le pouvoir.", emoji: "🎾" }
      ] },

{ id: "2de-ses-diplome", theme: "Regards croisés", title: "Diplôme, emploi et salaire : quelles relations ?", emoji: "🎓", art: "money",
sheet: { hook: "Même les sportifs de haut niveau pensent à l'après-carrière : en moyenne, le diplôme pèse lourd sur l'emploi et la paie.",
blocks: [
{ h: "Le capital humain", t: "Ensemble des **connaissances et compétences** d'une personne. Se former est un **investissement** : des coûts aujourd'hui pour des gains plus tard (Gary Becker)." },
{ h: "Emploi et chômage", t: "**Population active** = actifs occupés + **chômeurs**. **Taux de chômage** = chômeurs ÷ population active × 100. Il est plus faible chez les diplômés." },
{ h: "Salaire", t: "**Salaire brut** − cotisations et contributions salariales = **salaire net**. En moyenne, il augmente avec le diplôme, avec des écarts selon la filière, le sexe, l'origine sociale." } ],
example: "Une ville compte 90 actifs occupés (moniteurs de tennis compris) et 10 chômeurs : population active 100, taux de chômage 10 %.",
keys: ["La formation : un investissement en capital humain", "Taux de chômage calculé sur la population active", "Le diplôme protège, mais pas totalement"],
trap: "Le taux de chômage se calcule sur les actifs, pas sur toute la population.",
tip: "Brut = avant retenues ; net = ce qui reste, pour de vrai." },
videos: [ { label: "Diplôme, emploi et salaire", q: "SES seconde diplôme emploi salaire capital humain" } ],
quiz: [
        { type: "input", q: "Dans la ville du tournoi : 90 actifs occupés et 10 chômeurs. Taux de chômage en % ?", ok: ["10", "10 %", "10%"], why: "10 ÷ 100 × 100 = 10 %.", emoji: "🏆" },
        { type: "qcm", q: "Lina prépare un diplôme de monitrice de tennis. Que désigne le capital humain ?", a: ["Les connaissances et compétences d'une personne", "L'argent des salariés à la banque", "Le nombre d'employés", "Les actions d'une entreprise"], why: "On l'acquiert notamment par la formation.", emoji: "🎾" },
        { type: "vf", q: "En moyenne, les diplômés du supérieur, sportifs ou non, sont moins touchés par le chômage que les non-diplômés.", ok: true, why: "Les statistiques de l'Insee le montrent régulièrement.", emoji: "🥇" },
        { type: "qcm", q: "Au club de tennis, qui est inactif au sens économique ?", a: ["Un lycéen qui ne cherche pas de travail", "Un chômeur qui cherche un poste de coach", "Un vendeur de raquettes", "Une kiné à temps partiel"], why: "L'inactif n'est ni en emploi ni au chômage.", emoji: "🎾" },
        { type: "vf", q: "Sur la fiche de paie d'une coach sportive, le salaire net est supérieur au salaire brut.", ok: false, why: "Le net est obtenu après retrait des cotisations.", emoji: "🏃" },
        { type: "match", q: "Au bord du court, associe chaque catégorie de population.", pairs: [["Actif occupé", "A un emploi"], ["Chômeur", "Sans emploi et en recherche"], ["Inactif", "Ni en emploi ni au chômage"]], why: "Les catégories de la population.", emoji: "🎾" },
        { type: "input", q: "Une préparatrice physique : salaire brut 2 000 €, retenues 440 €. Salaire net en € ?", ok: ["1560", "1 560", "1560 €", "1 560 €", "1560 euros"], why: "2 000 − 440 = 1 560.", emoji: "🏃" },
        { type: "vf", q: "Dans le sport comme ailleurs, à diplôme égal, des écarts de salaire femmes-hommes peuvent subsister.", ok: true, why: "Le diplôme n'explique pas tout.", emoji: "⚽" }
      ] }
]});
