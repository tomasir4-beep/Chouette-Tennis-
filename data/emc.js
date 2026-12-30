REV.add({
level: "4e", subject: "emc", chapters: [
{ id: "4e-emc-libertes", theme: "L'État de droit et les libertés", title: "Les libertés et les droits fondamentaux", emoji: "🗽", art: "dove",
sheet: { hook: "Dire ce que tu penses, choisir tes amis, t'inscrire au tennis ou au judo : des libertés si normales qu'on les oublie.",
blocks: [
{ h: "Les grands textes", t: "**Déclaration des droits de l'homme et du citoyen** (1789), **Déclaration universelle des droits de l'homme** (1948), **Convention internationale des droits de l'enfant** (1989)." },
{ h: "Individuelles et collectives", t: "- **Individuelles** : circuler, avoir ses opinions et ses croyances, se marier\n- **Collectives** : se réunir, s'associer, manifester, se syndiquer" },
{ h: "Des limites", t: "« La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui » (DDHC, article 4). La loi limite aussi les libertés au nom de l'**ordre public** (sécurité, tranquillité, salubrité, dignité)." } ],
example: "Un maire peut fermer le city-stade la nuit : la liberté de jouer est limitée pour la tranquillité de tous.",
keys: ["Des droits garantis par des textes", "Libertés individuelles et collectives", "Limites : les droits d'autrui et l'ordre public"],
trap: "Être libre ne veut pas dire faire n'importe quoi : la liberté est encadrée par la loi.",
tip: "Ma liberté s'arrête là où commence celle des autres." },
videos: [ { label: "Les libertés et les droits", q: "EMC 4ème libertés individuelles et collectives droits fondamentaux" } ],
quiz: [
        { type: "match", q: "Trois grands textes sur les droits : associe chacun à sa date.", pairs: [["Droits de l'homme et du citoyen", "1789"], ["Déclaration universelle", "1948"], ["Droits de l'enfant", "1989"]], why: "Trois grands repères.", emoji: "📜" },
        { type: "qcm", q: "Taper ta balle, oui ; casser la vitre du voisin, non ! Selon la DDHC, la liberté permet de faire...", a: ["Tout ce qui ne nuit pas à autrui", "Tout ce qu'on veut", "Seulement ce que décide le voisin", "Rien sans autorisation"], why: "C'est l'article 4.", emoji: "🎾" },
        { type: "qcm", q: "Au tennis, le double se joue à plusieurs. Laquelle de ces libertés est, elle aussi, collective ?", a: ["La liberté d'association", "La liberté de circuler", "La liberté de conscience", "La liberté de se marier"], why: "On l'exerce à plusieurs, par exemple pour créer un club.", emoji: "🤝", art: "court" },
        { type: "vf", q: "La Convention des droits de l'enfant, qui protège aussi le droit de jouer, concerne en principe les moins de 18 ans.", ok: true, why: "Elle protège les mineurs ; son article 31 parle du jeu et des loisirs.", emoji: "🧒" },
        { type: "input", q: "Un match de tennis en pleine rue à minuit ? La loi peut l'interdire au nom de l'ordre ... (complète)", ok: ["public", "ordre public", "l'ordre public"], why: "Sécurité, tranquillité, salubrité : il justifie certaines limites.", emoji: "🌙" },
        { type: "vf", q: "Sur le court comme en classe, la liberté de conscience permet de croire ou de ne pas croire.", ok: true, why: "Elle est protégée en France.", emoji: "🕊️" },
        { type: "qcm", q: "Une administration ne respecte pas les droits d'Inès et de son club de tennis. Qui peut les aider ?", a: ["Le Défenseur des droits", "La Banque de France", "L'Insee", "Météo-France"], why: "Il veille aussi aux droits de l'enfant.", emoji: "🛡️" },
        { type: "vf", q: "Future championne de tennis ou non, Jade a droit à l'éducation : c'est l'un des droits de l'enfant.", ok: true, why: "Il est inscrit dans la Convention de 1989.", emoji: "📚" }
      ] },

{ id: "4e-emc-expression", theme: "L'État de droit et les libertés", title: "La liberté d'expression et de la presse", emoji: "📰", art: "newspaper",
sheet: { hook: "Après le match, tu postes, tu commentes, tu critiques l'arbitrage. Mais peux-tu vraiment tout dire ?",
blocks: [
{ h: "Une liberté fondamentale", t: "La **liberté d'expression** est affirmée par la DDHC (article 11). La **liberté de la presse** est organisée par la grande loi de **1881**." },
{ h: "Ses menaces", t: "La **censure**, les pressions et les violences contre les journalistes. Des médias variés et indépendants (**pluralisme**) sont essentiels." },
{ h: "Ses limites", t: "La loi punit l'**injure**, la **diffamation**, l'incitation à la haine et le **harcèlement**, y compris **en ligne**." } ],
example: "« Ce match était ennuyeux » : c'est une opinion. Insulter l'arbitre sur les réseaux : c'est une infraction.",
keys: ["DDHC, article 11", "1881 : loi sur la liberté de la presse", "La loi s'applique aussi en ligne"],
trap: "« C'était pour rire » ou « c'était un pseudo » ne protège pas de la loi.",
tip: "Avant de poster : est-ce que je le dirais à voix haute devant toute la classe ?" },
videos: [ { label: "La liberté d'expression et ses limites", q: "EMC 4ème liberté d'expression et de la presse limites Lumni" } ],
quiz: [
        { type: "input", q: "La grande loi sur la liberté de la presse protège aussi les reporters de Roland-Garros. De quelle année date-t-elle ?", ok: ["1881"], why: "Sous la IIIe République.", emoji: "📰" },
        { type: "vf", q: "Après une décision contestée de l'arbitre, la liberté d'expression autorise à l'injurier.", ok: false, why: "L'injure est punie par la loi ; on peut contester sans insulter.", emoji: "🎾" },
        { type: "qcm", q: "Au club de tennis comme en ligne : qu'est-ce que la diffamation ?", a: ["Accuser quelqu'un d'un fait qui porte atteinte à son honneur", "Dire qu'on n'aime pas un match", "Annoncer le score", "Se moquer de soi-même"], why: "C'est une infraction.", emoji: "🗣️" },
        { type: "qcm", q: "Un journaliste veut publier une enquête sur un tournoi. Qu'est-ce que la censure ?", a: ["L'interdiction par un pouvoir de publier ou diffuser", "Une balle annoncée faute", "Une publicité sur un maillot", "Un prix pour un journaliste"], why: "Elle menace la liberté de la presse.", emoji: "🚫" },
        { type: "match", q: "Associe.", pairs: [["Opinion", "Je préfère ce club"], ["Injure", "Mots blessants visant quelqu'un"], ["Harcèlement", "Violences répétées contre une personne"]], why: "Toutes les paroles ne se valent pas." },
        { type: "vf", q: "Insulter un joueur de tennis sous pseudonyme permet d'échapper à la loi.", ok: false, why: "L'auteur peut être identifié et poursuivi.", emoji: "📱" },
        { type: "qcm", q: "Que faire face à un cyberharcèlement ?", a: ["En parler à un adulte et garder les preuves", "Répondre par des insultes", "Partager le message", "Ne rien dire à personne"], why: "Le 3018 est un numéro d'aide contre le harcèlement.", emoji: "🆘" },
        { type: "qcm", q: "Débattre d'un arbitrage, c'est permis ! Quel article de la DDHC protège la libre communication des pensées et des opinions ?", a: ["L'article 11", "L'article 1", "L'article 17", "L'article 4"], why: "Il la présente comme un des droits les plus précieux.", emoji: "💬" }
      ] },

{ id: "4e-emc-justice", theme: "L'État de droit et les libertés", title: "La justice et l'État de droit", emoji: "⚖️", art: "scales",
sheet: { hook: "La justice n'est pas un coup de sifflet d'arbitre : pas de « coupable ! » lancé en trente secondes.",
blocks: [
{ h: "L'État de droit", t: "Tout le monde doit respecter la loi, **l'État aussi**. La **Constitution** est au sommet de la **hiérarchie des normes**." },
{ h: "Des principes", t: "**Présomption d'innocence**, droit à un **avocat**, égalité devant la loi, juges **indépendants**, possibilité de faire **appel**." },
{ h: "Deux ordres de juges", t: "- Justice **judiciaire** : conflits entre personnes et infractions ; au sommet, la **Cour de cassation**\n- Justice **administrative** : litiges avec l'administration ; au sommet, le **Conseil d'État**" },
{ h: "Infractions et mineurs", t: "**Contravention**, **délit**, **crime**. Les mineurs ont une justice adaptée (**juge des enfants**) où l'**éducatif** passe avant la punition." } ],
example: "Un club conteste une décision de la mairie : tribunal administratif. Un vol commis au vestiaire par un adulte : tribunal correctionnel.",
keys: ["Présumé innocent jusqu'au jugement définitif", "Contravention, délit, crime", "Justice judiciaire et justice administrative"],
trap: "Un suspect n'est pas un coupable.",
tip: "Du moins grave au plus grave : C-D-C." },
videos: [ { label: "La justice expliquée", q: "EMC 4ème la justice en France principes tribunaux" } ],
quiz: [
        { type: "order", q: "Au tennis, les sanctions sont graduées. En justice aussi : classe ces infractions de la moins grave à la plus grave.", items: ["Contravention", "Délit", "Crime"], why: "Les trois catégories d'infractions.", emoji: "🎾", art: "court" },
        { type: "qcm", q: "Un joueur de tennis est soupçonné d'avoir truqué un match. Que veut dire la présomption d'innocence ?", a: ["On est innocent tant qu'on n'est pas condamné définitivement", "On est coupable jusqu'à preuve du contraire", "La police décide de la culpabilité", "Les mineurs ne peuvent rien commettre"], why: "Un principe fondamental.", emoji: "⚖️" },
        { type: "match", q: "Au tribunal comme sur un court, chacun son rôle : associe.", pairs: [["Juge", "Rend la décision"], ["Avocat", "Défend et conseille"], ["Procureur", "Représente la société et demande une peine"]], why: "Les acteurs d'un procès.", emoji: "👩‍⚖️" },
        { type: "vf", q: "Comme après une sanction sportive, on peut contester un jugement en faisant appel.", ok: true, why: "L'affaire est alors rejugée.", emoji: "🔁" },
        { type: "qcm", q: "La justice administrative peut juger des décisions de la fédération de tennis. Quelle juridiction coiffe cette justice ?", a: ["Le Conseil d'État", "La Cour de cassation", "Le Sénat", "La mairie"], why: "La Cour de cassation coiffe la justice judiciaire.", emoji: "🎾" },
        { type: "input", q: "Quel juge spécialisé s'occupe des mineurs ? Le juge des ...", ok: ["enfants", "des enfants", "juge des enfants"], why: "Il protège et il juge.", emoji: "🧒" },
        { type: "vf", q: "On tire au sort les tableaux de tennis ; des citoyens tirés au sort peuvent aussi être jurés à la cour d'assises.", ok: true, why: "C'est le jury populaire.", emoji: "🎲" },
        { type: "vf", q: "Même champion junior de tennis, un mineur ne peut jamais être sanctionné par la justice.", ok: false, why: "Il peut l'être, avec des mesures adaptées à son âge.", emoji: "🧑" }
      ] },

{ id: "4e-emc-securite", theme: "Sécurité et défense nationale", title: "Sécurité et défense : protéger la démocratie", emoji: "🛡️", art: "dove",
sheet: { hook: "Dans un stade comme ailleurs, la sécurité, on la remarque surtout quand elle n'est plus là.",
blocks: [
{ h: "La sûreté, un droit", t: "La DDHC (article 2) cite la **sûreté**. Dans le pays, **police**, **gendarmerie**, **pompiers** et **douanes** protègent les personnes." },
{ h: "La défense", t: "Les **forces armées** défendent la souveraineté nationale ; le **Président de la République** est le chef des armées. Elles participent aussi à des missions avec l'**ONU**, l'**OTAN** ou l'**UE**." },
{ h: "Nouveaux enjeux", t: "**Cyberdéfense** et **guerre informationnelle** (le service **VIGINUM** repère les manipulations venues de l'étranger), risques naturels (**sécurité civile**), protection de l'environnement." },
{ h: "Et toi ?", t: "**Recensement** à 16 ans, puis **Journée défense et citoyenneté** (JDC)." } ],
example: "Pendant un feu de forêt, pompiers et sécurité civile interviennent ; débroussailler autour des maisons aide à prévenir le danger.",
keys: ["Sécurité intérieure et défense nationale", "Président : chef des armées", "Recensement à 16 ans puis JDC"],
trap: "Le recensement citoyen n'est pas le recensement de la population fait par l'Insee.",
tip: "17 police, 18 pompiers, 15 SAMU, et 112 partout en Europe." },
videos: [ { label: "Sécurité et défense nationale", q: "EMC 4ème sécurité et défense nationale missions armées police" } ],
quiz: [
        { type: "qcm", q: "En Coupe Davis, l'équipe a un capitaine. Et les armées, qui en est le chef ?", a: ["Le Président de la République", "Le Premier ministre", "Le ministre de l'Intérieur", "Le Sénat"], why: "Article 15 de la Constitution.", emoji: "🎖️" },
        { type: "input", q: "Champion junior ou non, chaque jeune Français doit se faire recenser. À quel âge ?", ok: ["16", "16 ans"], why: "À la mairie ou en ligne.", emoji: "📝" },
        { type: "input", q: "Mauvaise chute sur un court en Italie : quel numéro d'urgence fonctionne dans toute l'Union européenne ?", ok: ["112"], why: "Il est gratuit.", emoji: "🚑" },
        { type: "match", q: "Associe chaque sigle à sa signification.", pairs: [["ONU", "Organisation des Nations unies"], ["OTAN", "Alliance de l'Atlantique nord"], ["JDC", "Journée défense et citoyenneté"]], why: "Les sigles à connaître.", emoji: "🔤" },
        { type: "qcm", q: "Des manipulations venues de l'étranger ont visé les JO de Paris 2024. Quel service les repère ?", a: ["VIGINUM", "La CNIL", "L'Insee", "La SNCF"], why: "La guerre informationnelle est un enjeu de défense.", emoji: "🏅" },
        { type: "vf", q: "Aujourd'hui, le service militaire est obligatoire pour tous les garçons, même les futurs champions de tennis.", ok: false, why: "Il est suspendu depuis la fin des années 1990.", emoji: "🎾" },
        { type: "qcm", q: "Les JO et les grands tournois redoutent les cyberattaques. De quoi s'agit-il ?", a: ["Une attaque contre des systèmes informatiques", "Une attaque de robots géants", "Un débat en ligne", "Une panne due à un orage"], why: "La cyberdéfense vise à la contrer.", emoji: "💻" },
        { type: "vf", q: "La gendarmerie, qui secourt aussi des alpinistes en haute montagne, participe à la sécurité intérieure.", ok: true, why: "Comme la police.", emoji: "⛰️" }
      ] }
]});

REV.add({
level: "3e", subject: "emc", chapters: [
{ id: "3e-emc-republique", theme: "Les règles du jeu démocratique", title: "Constitution, République et laïcité", emoji: "🇫🇷", art: "temple",
sheet: { hook: "Sur la façade de ton collège, trois mots. Tu passes devant tous les jours : que veulent-ils dire ?",
blocks: [
{ h: "La Constitution", t: "C'est la **norme suprême**. Article 1 : la France est une République **indivisible, laïque, démocratique et sociale**. Devise : **Liberté, Égalité, Fraternité**." },
{ h: "Un texte qui évolue", t: "1958 : Ve République. 1962 : président élu au suffrage direct. 1999 : parité. 2000 : quinquennat. 2005 : **Charte de l'environnement**." },
{ h: "La laïcité", t: "Loi de **1905** : liberté de conscience et neutralité de l'État. À l'école publique, la loi de **2004** interdit aux élèves les signes religieux **ostensibles**." } ],
example: "Une élève peut croire ce qu'elle veut ; son professeur d'EPS, comme les autres, doit rester neutre dans son travail.",
keys: ["La Constitution garantit les droits et libertés", "Indivisible, laïque, démocratique et sociale", "Laïcité : liberté et neutralité"],
trap: "La laïcité ne signifie pas l'interdiction des religions.",
tip: "I-L-D-S : « Il Laisse Des Souvenirs »." },
videos: [ { label: "Constitution et laïcité", q: "EMC 3ème Constitution valeurs de la République laïcité brevet" } ],
quiz: [
        { type: "input", q: "Une devise à connaître sur le bout de la raquette ! Complète : Liberté, Égalité, ...", ok: ["Fraternité", "fraternite"], why: "La devise de la République.", emoji: "🤝" },
        { type: "qcm", q: "Cherche l'intrus : quel adjectif ne figure pas à l'article 1 pour qualifier la République ?", a: ["Royale", "Indivisible", "Laïque", "Sociale"], why: "Indivisible, laïque, démocratique et sociale.", emoji: "🔍" },
        { type: "vf", q: "Chaque joueur de ton club peut croire ou ne pas croire : la laïcité garantit cette liberté.", ok: true, why: "C'est la liberté de conscience.", emoji: "🕊️" },
        { type: "vf", q: "Un professeur d'EPS d'un collège public peut faire la promotion de sa religion pendant son cours.", ok: false, why: "Il doit rester neutre.", emoji: "🤸" },
        { type: "match", q: "Associe la date au texte.", pairs: [["1905", "Séparation des Églises et de l'État"], ["2004", "Signes religieux à l'école"], ["1958", "Constitution de la Ve République"]], why: "Des dates à connaître.", emoji: "📅" },
        { type: "order", q: "Remets ces évolutions dans l'ordre.", items: ["Constitution de la Ve République", "Président élu au suffrage direct", "Quinquennat", "Charte de l'environnement"], why: "1958, 1962, 2000, 2005.", emoji: "🗓️" },
        { type: "qcm", q: "Avant un match de l'équipe de France, on entend l'hymne national. Lequel est-ce ?", a: ["La Marseillaise", "Le Chant du départ", "L'Internationale", "L'Ode à la joie"], why: "L'Ode à la joie est l'hymne européen.", emoji: "🎶" },
        { type: "qcm", q: "Une sorte d'arbitrage vidéo pour les lois : que permet la question prioritaire de constitutionnalité (QPC) ?", a: ["Contester une loi qui porterait atteinte aux droits et libertés", "Choisir le Premier ministre", "Dissoudre l'Assemblée", "Modifier le programme scolaire"], why: "Elle est possible depuis 2010.", emoji: "📺" }
      ] },

{ id: "3e-emc-institutions", theme: "Les règles du jeu démocratique", title: "Les institutions : qui fait quoi ?", emoji: "🏛️", art: "temple",
sheet: { hook: "Sur un terrain, arbitre, capitaine et entraîneur ont chacun leur rôle. Et dans la République, qui fait les lois et qui gouverne ?",
blocks: [
{ h: "La séparation des pouvoirs", t: "**Exécutif** : Président et Gouvernement. **Législatif** : Parlement (Assemblée nationale, 577 députés, et Sénat, 348 sénateurs). **Judiciaire** : les juges." },
{ h: "Contrôler", t: "Le Parlement contrôle le Gouvernement (questions, **commissions d'enquête**, **motion de censure**). Le **Conseil constitutionnel** vérifie que les lois respectent la Constitution." },
{ h: "Le niveau européen", t: "La France est membre du **Conseil de l'Europe** et de l'**Union européenne** (Parlement, Commission, Conseil, Cour de justice). Tu es aussi **citoyen européen**." } ],
example: "Le trajet d'une loi, sur le sport par exemple : texte déposé, débats à l'Assemblée et au Sénat, vote, promulgation par le Président.",
keys: ["Séparation des pouvoirs", "Le Parlement vote la loi et contrôle le Gouvernement", "Citoyenneté française et européenne"],
trap: "Le Président ne vote pas les lois : il les promulgue.",
tip: "Parlement = là où l'on « parle » avant de voter." },
videos: [ { label: "Les institutions de la Ve République", q: "EMC 3ème institutions de la Ve République séparation des pouvoirs brevet" } ],
quiz: [
        { type: "qcm", q: "Une loi de 2022 veut démocratiser le sport. En France, qui vote les lois ?", a: ["Le Parlement", "Le Président seul", "Les préfets", "Le conseil municipal"], why: "L'Assemblée nationale et le Sénat.", emoji: "🏛️" },
        { type: "match", q: "Comme en double au tennis, chacun sa zone : associe chaque pouvoir à son rôle.", pairs: [["Exécutif", "Fait appliquer les lois"], ["Législatif", "Vote les lois"], ["Judiciaire", "Juge"]], why: "La séparation des pouvoirs.", emoji: "🎾" },
        { type: "order", q: "Une loi avance tour après tour, comme dans un tournoi : remets son parcours dans l'ordre.", items: ["Texte déposé", "Débats au Parlement", "Vote", "Promulgation"], why: "La promulgation la rend applicable.", emoji: "🏆" },
        { type: "qcm", q: "Bien plus que les 128 joueurs d'un tableau de Roland-Garros : combien de députés à l'Assemblée nationale ?", a: ["577", "348", "100", "1 000"], why: "348 est le nombre de sénateurs.", emoji: "🔢" },
        { type: "qcm", q: "Un capitaine de Coupe Davis choisit ses joueurs. Et qui nomme le Premier ministre ?", a: ["Le Président de la République", "Le Sénat", "Les maires", "Le Conseil constitutionnel"], why: "Article 8 de la Constitution.", emoji: "🎽" },
        { type: "vf", q: "Balle bonne ou faute ? Les sénateurs sont élus au suffrage universel direct.", ok: false, why: "Ils sont élus par de grands électeurs.", emoji: "🗳️" },
        { type: "vf", q: "L'Assemblée nationale peut renverser le Gouvernement par une motion de censure.", ok: true, why: "C'est un moyen de contrôle majeur.", emoji: "💥" },
        { type: "qcm", q: "En 1995, l'arrêt Bosman a bouleversé le football. Quelle cour veille au droit de l'Union européenne ?", a: ["La Cour de justice de l'Union européenne", "La Cour de cassation", "La Cour des comptes", "La cour d'assises"], why: "C'est elle qui l'a rendu ; elle siège à Luxembourg.", emoji: "⚽" }
      ] },

{ id: "3e-emc-opinion", theme: "Les acteurs : l'opinion", title: "Opinion publique, médias et désinformation", emoji: "📱", art: "phone",
sheet: { hook: "Une vidéo « choc » d'une championne à 2 millions de vues : vraie, truquée ou sortie de son contexte ?",
blocks: [
{ h: "L'opinion publique", t: "En démocratie, elle compte : elle s'exprime par les **médias**, dont les médias sociaux, et on tente de la mesurer par des **sondages** (sur un **échantillon**, avec une marge d'erreur)." },
{ h: "Vérifier", t: "Qui publie ? Quelle **source** ? Quelle date ? D'autres médias sérieux le confirment-ils ? Distingue **croyance**, **opinion** et **savoir**." },
{ h: "Les pièges", t: "**Désinformation**, **complotisme** (souvent lié au racisme et à l'antisémitisme), images ou voix fabriquées par **IA**. Une loi de **2018** lutte contre la manipulation de l'information." },
{ h: "Alerter", t: "Un **lanceur d'alerte** révèle, parfois à ses risques, une menace pour l'intérêt général ; la loi le protège (protection renforcée en **2022**)." } ],
example: "La pneumologue Irène Frachon a alerté sur les dangers du médicament Mediator.",
keys: ["Croiser les sources", "Un sondage n'est pas un vote", "Les lanceurs d'alerte sont protégés par la loi"],
trap: "Beaucoup de partages ne prouvent rien.",
tip: "QQOQCP : Qui, Quoi, Où, Quand, Comment, Pourquoi." },
videos: [ { label: "Déjouer les infox", q: "Lumni éducation aux médias désinformation complotisme vérifier une information" } ],
quiz: [
        { type: "qcm", q: "« Lina a servi à 400 km/h ! », lit-on en ligne. Quel est le premier réflexe face à une info pareille ?", a: ["Vérifier la source", "La partager vite", "La croire si elle est drôle", "Compter les émojis"], why: "On vérifie avant de diffuser.", emoji: "🔎" },
        { type: "match", q: "Après un match de tennis, on lit de tout : associe chaque mot à sa définition.", pairs: [["Fait", "Vérifiable"], ["Opinion", "Point de vue personnel"], ["Infox", "Information fausse présentée comme vraie"]], why: "Il faut bien les distinguer.", emoji: "🎾" },
        { type: "vf", q: "Une vidéo d'un point de tennis « incroyable », partagée un million de fois, est forcément vraie.", ok: false, why: "La viralité n'est pas une preuve.", emoji: "📱" },
        { type: "vf", q: "Une photo très réaliste d'un joueur de tennis brandissant un trophée peut avoir été créée par une IA.", ok: true, why: "D'où l'intérêt de chercher la source.", emoji: "🏆", art: "trophy" },
        { type: "qcm", q: "On sonde des Français sur leur sport préféré. Qu'est-ce que l'échantillon de ce sondage ?", a: ["Un petit groupe choisi pour représenter une population", "Le score d'un match", "La liste des champions", "Un parfum gratuit"], why: "On interroge une partie pour estimer le tout.", emoji: "📊" },
        { type: "input", q: "Une personne révèle un dopage organisé, qui menace l'intérêt général. Comment l'appelle-t-on ? Un lanceur ...", ok: ["d'alerte", "lanceur d'alerte", "d alerte", "alerte"], why: "La loi prévoit sa protection.", emoji: "📣" },
        { type: "order", q: "Une rumeur de transfert circule : remets une bonne vérification dans l'ordre.", items: ["Repérer l'auteur", "Chercher d'autres sources", "Comparer les informations", "Décider de partager ou non"], why: "On partage en dernier.", emoji: "⚽" },
        { type: "vf", q: "Un sondage donne le résultat certain de la prochaine élection, comme un score final.", ok: false, why: "C'est une photographie à un moment donné, avec une marge d'erreur.", emoji: "📉" }
      ] },

{ id: "3e-emc-engagement", theme: "Les acteurs : l'engagement collectif", title: "Voter et s'engager", emoji: "🗳️", art: "ballot",
sheet: { hook: "Délégué de classe, bénévole au club de tennis ou électeur à 18 ans : il y a mille façons de faire vivre la démocratie.",
blocks: [
{ h: "Voter", t: "Suffrage **universel**, égal et **secret** à partir de 18 ans. Élections présidentielle, législatives, municipales, départementales, régionales, européennes ; et le **référendum** (répondre oui ou non)." },
{ h: "S'engager", t: "Dans un **parti**, un **syndicat**, une **association** ou l'humanitaire ; en **manifestant** ; en servant dans une institution (armée, police, justice, éducation)." },
{ h: "À ton niveau", t: "La **démocratie scolaire** : délégués, conseil de la vie collégienne (**CVC**), éco-délégués." } ],
example: "Des élèves du CVC proposent des tables de ping-pong au foyer : ils débattent, votent et présentent le projet au chef d'établissement.",
keys: ["Vote à 18 ans, secret", "Des engagements très variés", "La démocratie commence au collège"],
trap: "En France, les citoyens ne sont pas obligés de voter : c'est un droit et un devoir civique.",
tip: "S'abstenir, c'est laisser les autres choisir le film pour toi." },
videos: [ { label: "Citoyenneté et engagement", q: "EMC 3ème engagement citoyen vote associations démocratie scolaire brevet" } ],
quiz: [
        { type: "input", q: "À partir de quel âge vote-t-on en France ?", ok: ["18", "18 ans"], why: "C'est la majorité.", emoji: "🗳️" },
        { type: "vf", q: "Contrairement au score affiché au bord du court, le vote est secret.", ok: true, why: "D'où l'isoloir.", emoji: "🤫" },
        { type: "vf", q: "En France, les citoyens sont obligés de voter à l'élection présidentielle.", ok: false, why: "Le vote des citoyens n'est pas obligatoire.", emoji: "📜" },
        { type: "qcm", q: "La mairie organise un référendum sur un nouveau stade. De quoi s'agit-il ?", a: ["Un vote où l'on répond oui ou non à une question", "L'élection d'un député", "Une grève", "Un sondage dans un journal"], why: "Les citoyens décident directement.", emoji: "✅" },
        { type: "match", q: "Un club de tennis est souvent une association. Associe chaque groupe à son but.", pairs: [["Syndicat", "Défendre les intérêts des travailleurs"], ["Parti politique", "Conquérir et exercer le pouvoir"], ["Association", "Se regrouper autour d'une activité ou d'une cause"]], why: "Trois formes d'engagement.", emoji: "🤝", art: "tennis" },
        { type: "qcm", q: "Les courts de tennis municipaux relèvent de la mairie. Mais qui élit le maire ?", a: ["Le conseil municipal", "Le Président", "Le préfet", "Les députés"], why: "Les habitants élisent les conseillers, qui élisent le maire.", emoji: "🏟️" },
        { type: "qcm", q: "Yanis veut un tournoi de tennis au collège. Quelle instance permet aux collégiens de faire des propositions ?", a: ["Le conseil de la vie collégienne", "Le Conseil constitutionnel", "Le Conseil d'État", "Le Sénat"], why: "C'est un outil de démocratie scolaire.", emoji: "🎒" },
        { type: "order", q: "Des élèves veulent des tables de ping-pong au collège : remets leur projet collectif dans l'ordre.", items: ["Repérer un problème", "Proposer une idée", "Débattre et voter", "Agir"], why: "De l'idée à l'action.", emoji: "🏓" }
      ] }
]});

REV.add({
level: "2de", subject: "emc", chapters: [
{ id: "2de-emc-etat-de-droit", theme: "L'État de droit et le pluralisme", title: "L'État de droit, garant des libertés", emoji: "⚖️", art: "scales",
sheet: { hook: "Sécurité ou liberté ? Ce débat revient à chaque caméra installée autour d'un stade ou dans ta rue.",
blocks: [
{ h: "L'État de droit", t: "La justice est **indépendante**, les pouvoirs publics sont **soumis au droit** et les citoyens **égaux devant la loi**. La **hiérarchie des normes** place la Constitution au sommet." },
{ h: "Des protections", t: "**Conseil constitutionnel**, **Conseil d'État**, **Défenseur des droits**, textes européens (**Convention européenne des droits de l'homme**, Charte des droits fondamentaux de l'UE)." },
{ h: "Laïcité et pluralisme", t: "Loi de **1905** : la République ne reconnaît, ne salarie ni ne subventionne aucun culte. La **laïcité** protège la liberté de conscience et le **pluralisme**." } ],
example: "Un arrêté municipal interdit le vélo partout et sans limite de temps : atteinte excessive à une liberté, le juge administratif peut l'annuler.",
keys: ["Nul n'est au-dessus de la loi", "Des juges contrôlent le pouvoir", "Les restrictions doivent être nécessaires et proportionnées"],
trap: "La Cour européenne des droits de l'homme dépend du Conseil de l'Europe, pas de l'Union européenne.",
tip: "Strasbourg : droits de l'homme ; Luxembourg : Cour de justice de l'UE." },
videos: [ { label: "L'État de droit", q: "EMC seconde État de droit libertés fondamentales pluralisme" } ],
quiz: [
        { type: "qcm", q: "Sur un court, même le juge de chaise doit suivre le règlement. Qu'est-ce qu'un État de droit ?", a: ["Un État où le pouvoir lui-même doit respecter la loi", "Un État sans lois", "Un État dirigé par des avocats", "Un État où le chef est au-dessus des lois"], why: "La règle s'impose à tous.", emoji: "🎾" },
        { type: "qcm", q: "Jeu, set et droits ! Où siège la Cour européenne des droits de l'homme ?", a: ["Strasbourg", "Bruxelles", "Luxembourg", "Genève"], why: "Elle dépend du Conseil de l'Europe.", emoji: "🏛️" },
        { type: "vf", q: "La Cour européenne des droits de l'homme est une institution de l'Union européenne.", ok: false, why: "Elle relève du Conseil de l'Europe.", emoji: "🎽" },
        { type: "vf", q: "Le Conseil constitutionnel peut sortir un « carton rouge » : censurer une loi contraire à la Constitution.", ok: true, why: "Avant sa promulgation ou à la suite d'une QPC.", emoji: "🟥" },
        { type: "match", q: "L'équipe des gardiens des droits : associe chacun à son poste.", pairs: [["Conseil d'État", "Sommet de la justice administrative"], ["Cour de cassation", "Sommet de la justice judiciaire"], ["Conseil constitutionnel", "Contrôle des lois"], ["Défenseur des droits", "Aide aux personnes lésées"]], why: "Des gardiens des droits.", emoji: "🧤" },
        { type: "input", q: "Pendant un procès, un club sportif estime qu'une loi viole ses libertés. Quel sigle désigne la procédure à utiliser ?", ok: ["QPC", "la QPC"], why: "Question prioritaire de constitutionnalité, depuis 2010.", emoji: "🏟️" },
        { type: "vf", q: "Adoptée deux mois après le serment du Jeu de paume, la DDHC a toujours une valeur constitutionnelle.", ok: true, why: "Le préambule de la Constitution de 1958 y renvoie.", emoji: "📜" },
        { type: "qcm", q: "Un préfet limite le déplacement de supporters. Pour être acceptable, cette restriction de liberté doit être...", a: ["Prévue par la loi et proportionnée", "Décidée au hasard", "Secrète", "Illimitée"], why: "Sinon un juge peut la censurer.", emoji: "🚌" }
      ] },

{ id: "2de-emc-information", theme: "Liberté et responsabilité : l'information", title: "S'informer librement et de façon responsable", emoji: "📡", art: "newspaper",
sheet: { hook: "Transferts, blessures, scandales : tu reçois des dizaines d'infos sport par jour. Lesquelles ont vraiment été vérifiées ?",
blocks: [
{ h: "Deux libertés", t: "**Informer** et **s'informer** reposent sur la liberté d'opinion et d'expression, avec la liberté de la presse (loi de 1881). Le **pluralisme** est indispensable." },
{ h: "Le travail des journalistes", t: "Chercher, **recouper** les sources, respecter une **déontologie**. Les difficultés : pressions, censure, autocensure, violences." },
{ h: "Les réseaux sociaux", t: "Des **algorithmes** choisissent ce que tu vois. Le règlement européen sur les services numériques (**DSA**) impose des obligations aux plateformes ; **Pharos** recueille les signalements de contenus illicites." },
{ h: "L'IA", t: "Textes, images et voix **générés** peuvent tromper : vérifier reste indispensable." } ],
example: "Avant de relayer une « info » sur un transfert : trouve la source d'origine, la date, et au moins un autre média fiable.",
keys: ["Pluralisme et liberté de la presse", "Un journaliste vérifie et recoupe", "Les plateformes ont des obligations"],
trap: "Un algorithme ne montre pas « le plus vrai » : il montre souvent ce qui retient l'attention.",
tip: "Source, date, recoupement : les trois réflexes." },
videos: [ { label: "La liberté de l'information", q: "EMC seconde liberté de l'information journalisme réseaux sociaux régulation" } ],
quiz: [
        { type: "input", q: "La grande loi sur la liberté de la presse vaut aussi pour les journaux sportifs. De quelle année date-t-elle ?", ok: ["1881"], why: "Elle est toujours en vigueur, modifiée.", emoji: "📰" },
        { type: "qcm", q: "Après une finale de tennis, tu peux lire plusieurs journaux. Que désigne le pluralisme des médias ?", a: ["La diversité des médias et des points de vue", "Un seul journal d'État", "Des journaux écrits au pluriel", "L'absence de presse"], why: "Il est essentiel en démocratie.", emoji: "🗞️" },
        { type: "qcm", q: "À quoi sert la plateforme Pharos ?", a: ["Signaler des contenus illicites sur internet", "Commander des livres", "Voter en ligne", "Prévoir la météo"], why: "Les signalements sont examinés par des enquêteurs.", emoji: "🚨" },
        { type: "vf", q: "Les géants du web ont aussi leur arbitre : un règlement européen impose des obligations aux grandes plateformes.", ok: true, why: "C'est le règlement sur les services numériques (DSA).", emoji: "🌐" },
        { type: "match", q: "Un reporter sportif doit connaître ces mots : associe chacun à son sens.", pairs: [["Censure", "Interdiction imposée par un pouvoir"], ["Autocensure", "Se taire soi-même par crainte"], ["Recoupement", "Vérifier avec plusieurs sources"]], why: "Le vocabulaire de l'information.", emoji: "🎤" },
        { type: "vf", q: "Si tu adores le tennis, les algorithmes te montrent toujours les infos de tennis les plus fiables.", ok: false, why: "Ils favorisent surtout ce qui capte l'attention.", emoji: "🎾" },
        { type: "qcm", q: "La FIFA classe les équipes de football. Qui publie un classement mondial de la liberté de la presse ?", a: ["Reporters sans frontières", "Le CIO", "Le FMI", "L'Insee"], why: "Le classement est annuel.", emoji: "🌍" },
        { type: "order", q: "« Inès remonte de 0-6, 0-5 ! » Face à cette info, remets les bons réflexes dans l'ordre.", items: ["Lire en entier", "Identifier la source", "Recouper", "Partager ou non"], why: "On décide à la fin.", emoji: "🔎" }
      ] },

{ id: "2de-emc-environnement", theme: "Droits et responsabilité : l'environnement", title: "Environnement et biodiversité : droits et devoirs", emoji: "🌱", art: "ecosystem",
sheet: { hook: "Courir dans un air sain est un droit, préserver la nature où tu cours est un devoir. Les deux vont ensemble.",
blocks: [
{ h: "La Charte de l'environnement", t: "Intégrée à la Constitution en **2005**. Article 1 : « Chacun a le droit de vivre dans un environnement équilibré et respectueux de la santé. » Article 2 : chacun a le **devoir** de le préserver." },
{ h: "Des principes", t: "**Prévention** des atteintes, **réparation** des dommages et **précaution** : face à un risque grave et irréversible, on agit même si la science n'est pas encore certaine." },
{ h: "À toutes les échelles", t: "Conférences internationales (**COP**), **Accord de Paris** (2015), Objectifs de développement durable, responsabilité des entreprises, **Office français de la biodiversité**, engagements individuels." } ],
example: "Des habitants saisissent la justice contre un projet de stade menaçant une zone humide : le juge vérifie que le droit de l'environnement est respecté.",
keys: ["La Charte a une valeur constitutionnelle", "Principe de précaution", "Responsabilité individuelle et collective"],
trap: "Protéger l'environnement n'est pas seulement une affaire de gestes personnels : États et entreprises ont aussi des responsabilités.",
tip: "Droit d'en profiter, devoir de protéger : deux faces d'une même pièce." },
videos: [ { label: "La Charte de l'environnement", q: "EMC seconde protection de l'environnement biodiversité Charte de l'environnement" } ],
quiz: [
        { type: "vf", q: "La Charte de l'environnement a une valeur constitutionnelle.", ok: true, why: "Le préambule de la Constitution y renvoie.", emoji: "🌱" },
        { type: "qcm", q: "Tennis en plein air, vélo, course… Que reconnaît l'article 1 de la Charte de l'environnement ?", a: ["Le droit de vivre dans un environnement équilibré et respectueux de la santé", "Le droit de polluer librement", "Le droit de posséder une forêt", "Le droit de voyager gratuitement"], why: "C'est un droit de chacun.", emoji: "🌳" },
        { type: "qcm", q: "Que demande le principe de précaution ?", a: ["Agir face à un risque grave même sans certitude scientifique", "Attendre d'être sûr à 100 %", "Interdire toute recherche", "Réparer seulement après coup"], why: "Il vise les dommages graves et irréversibles.", emoji: "🌍" },
        { type: "input", q: "Les sports d'hiver souffrent du réchauffement. En quelle année est adopté l'Accord de Paris sur le climat ?", ok: ["2015"], why: "Il vise à limiter le réchauffement bien en dessous de 2 °C.", emoji: "⛷️" },
        { type: "match", q: "Associe chaque sigle à sa signification.", pairs: [["COP", "Conférence mondiale climat ou biodiversité"], ["OFB", "Office français de la biodiversité"], ["ODD", "Objectifs de développement durable"]], why: "Des sigles de l'action environnementale.", emoji: "♻️" },
        { type: "vf", q: "Un club de tennis n'a aucune responsabilité envers l'environnement : seuls les États en ont une.", ok: false, why: "Clubs, entreprises, collectivités et citoyens aussi.", emoji: "🎾" },
        { type: "qcm", q: "En randonnée, la biodiversité est partout autour de toi. De quoi s'agit-il ?", a: ["La variété du vivant : espèces, gènes et milieux", "La météo d'une région", "Une agriculture sans eau", "La pollution de l'air"], why: "Sa sauvegarde est un enjeu majeur.", emoji: "🦋" },
        { type: "vf", q: "Comme au club, la Charte de l'environnement ne donne pas que des droits : elle fixe aussi des devoirs.", ok: true, why: "Par exemple celui de préserver l'environnement.", emoji: "📋" }
      ] }
]});
