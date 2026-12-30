REV.add({
level: "4e", subject: "geo", chapters: [
{ id: "4e-geo-urbanisation", theme: "L'urbanisation du monde", title: "Une planète de plus en plus urbaine", emoji: "🏙️", art: "city",
sheet: { hook: "Plus d'un humain sur deux vit en ville. Peut-être toi aussi, entre le city-stade et l'arrêt de bus.",
blocks: [
{ h: "La planète des villes", t: "Depuis la fin des années 2000, **plus de la moitié** de la population mondiale est urbaine. La croissance est très rapide en **Afrique** et en **Asie**." },
{ h: "Centres et périphéries", t: "Le centre concentre souvent des emplois et des commerces (parfois un **quartier d'affaires**). La ville **s'étale** vers les périphéries : c'est l'**étalement urbain**." },
{ h: "Des inégalités", t: "Quartiers riches fermés, **bidonvilles** dans de nombreuses villes du Sud. Une **mégapole** compte plus de 10 millions d'habitants." } ],
example: "À Mumbai, les tours de bureaux côtoient Dharavi, grand quartier d'habitat précaire : la ville mondiale est pleine de contrastes.",
keys: ["Plus de 50 % d'urbains", "Étalement urbain", "Mégapole : plus de 10 millions d'habitants"],
trap: "Mégapole (une très grande ville) n'est pas mégalopole (un chapelet de grandes villes).",
tip: "Mégalo-pole : il y a plus de lettres, et plus de villes." },
videos: [ { label: "L'urbanisation du monde", q: "géographie 4ème urbanisation du monde Lumni" } ],
quiz: [
        { type: "qcm", q: "Lina rêve de jouer au tennis à Tokyo, une mégapole. À partir de combien d'habitants parle-t-on de mégapole ?", a: ["10 millions", "1 million", "100 000", "100 millions"], why: "C'est le seuil couramment retenu (ONU).", emoji: "🎾" },
        { type: "vf", q: "Du city-stade au gratte-ciel : plus de la moitié de l'humanité vit aujourd'hui en ville.", ok: true, why: "Depuis la fin des années 2000.", emoji: "🏀" },
        { type: "input", q: "Le club de tennis de Lina s'est bâti sur un champ, en bord de ville. Cette extension est l'étalement ...", ok: ["urbain", "l'étalement urbain", "étalement urbain"], why: "La ville grignote des terres agricoles.", emoji: "🎾" },
        { type: "match", q: "En allant à son club de tennis, Yanis observe sa ville. Associe chaque paysage à sa description.", pairs: [["Bidonville", "Habitat précaire"], ["Quartier d'affaires", "Tours de bureaux"], ["Périphérie", "Autour du centre"]], why: "Les paysages urbains.", emoji: "🎾" },
        { type: "vf", q: "La croissance urbaine la plus rapide concerne aujourd'hui l'Europe, terre de Roland-Garros et de Wimbledon.", ok: false, why: "Elle concerne surtout l'Afrique et l'Asie.", emoji: "🎾" },
        { type: "qcm", q: "Inès part en tournoi de tennis à travers une mégalopole. De quoi s'agit-il ?", a: ["Une vaste région urbaine formée de plusieurs grandes villes reliées", "Un village olympique isolé", "Un stade géant", "Un complexe sportif en centre-ville"], why: "Exemple : de Boston à Washington.", emoji: "🎾", art: "tennis" },
        { type: "qcm", q: "Le sponsor tennis de Tom a ses bureaux dans le CBD. Que signifie CBD en géographie urbaine ?", a: ["Quartier central des affaires", "Centre des bidonvilles", "Club de basket du district", "Carte des banlieues"], why: "Central Business District.", emoji: "🤝" },
        { type: "order", q: "Le tennis se joue partout ! Range ces lieux du plus petit au plus grand.", items: ["Village", "Ville moyenne", "Métropole", "Mégalopole"], why: "Du village au réseau géant de villes.", emoji: "🎾" }
      ] },

{ id: "4e-geo-villes-connectees", theme: "L'urbanisation du monde", title: "Des villes inégalement connectées", emoji: "🔗", art: "network",
sheet: { hook: "Londres, New York, Paris attirent tournois et stars du monde entier ; d'autres villes restent loin du jeu. Question de connexions !",
blocks: [
{ h: "Les métropoles", t: "Une **métropole** concentre des pouvoirs : sièges d'entreprises, banques, universités, culture. La **métropolisation** renforce les plus grandes." },
{ h: "Les villes mondiales", t: "**New York**, **Londres**, **Tokyo**, Paris... : grands aéroports (**hubs**), bourses, institutions internationales." },
{ h: "Des réseaux", t: "Avions, navires, **câbles sous-marins** relient les villes. Celles qui sont mal reliées restent en marge de la **mondialisation**." } ],
example: "Pour des raquettes venues d'Asie : port de Shanghai, porte-conteneurs, port européen, camion. Chaque ville du trajet est un maillon du réseau.",
keys: ["Métropolisation", "Villes mondiales : pouvoir de décision", "Hubs et réseaux"],
trap: "La ville la plus peuplée n'est pas forcément la plus puissante.",
tip: "Hub = le « carrefour » où tout le monde change de train (ou d'avion)." },
videos: [ { label: "Villes et mondialisation", q: "géographie 4ème villes connectées à la mondialisation métropoles" } ],
quiz: [
        { type: "qcm", q: "Au programme de la tournée de tennis : qu'est-ce qu'un hub ?", a: ["Un nœud où se croisent de nombreux réseaux de transport", "Un quartier résidentiel", "Un impôt local", "Un type de maison"], why: "Un aéroport ou un port de correspondance.", emoji: "✈️" },
        { type: "qcm", q: "Jade rêve d'un tournoi de tennis dans une ville mondiale. Laquelle de ces villes en est une ?", a: ["Londres", "Limoges", "Aurillac", "Reykjavik"], why: "Une grande place financière internationale.", emoji: "🎾" },
        { type: "vf", q: "Des grands stades aux sièges sociaux : la métropolisation concentre populations et activités dans les grandes villes.", ok: true, why: "Surtout les fonctions de commandement.", emoji: "🏟️" },
        { type: "vf", q: "Scores de l'Open d'Australie sur ton téléphone : les données internet entre continents passent surtout par des câbles sous-marins.", ok: true, why: "Les satellites n'en transportent qu'une petite part.", emoji: "🎾" },
        { type: "match", q: "Le Comité olympique (CIO) siège à Lausanne. Et ces villes ? Associe-les à un symbole de pouvoir.", pairs: [["New York", "Siège de l'ONU"], ["Bruxelles", "Commission européenne"], ["Paris", "Siège de l'UNESCO"]], why: "Des villes de décision.", emoji: "🥇" },
        { type: "vf", q: "Au grand tournoi de tennis de la mondialisation, toutes les villes du monde jouent à égalité.", ok: false, why: "Il existe de fortes inégalités d'intégration.", emoji: "🎾", art: "trophy" },
        { type: "input", q: "Joueurs de tennis, balles et images font le tour du monde. Comment nomme-t-on cette mise en relation croissante des territoires ?", ok: ["mondialisation", "la mondialisation", "globalisation", "la globalisation"], why: "Échanges de biens, de personnes, de capitaux et d'informations.", emoji: "🌍" },
        { type: "qcm", q: "Une métropole a souvent de grands stades, mais que concentre-t-elle surtout ?", a: ["Des fonctions de commandement", "Surtout des champs", "Uniquement des joueurs à la retraite", "Aucun emploi"], why: "Économie, politique, culture.", emoji: "🏙️" }
      ] },

{ id: "4e-geo-migrations", theme: "Les mobilités humaines transnationales", title: "Un monde de migrants", emoji: "🧳", art: "globe",
sheet: { hook: "Partir pour étudier, travailler, ou fuir : derrière chaque migration, il y a une histoire.",
blocks: [
{ h: "Des chiffres", t: "Environ **300 millions** de migrants internationaux (estimation ONU, 2024), soit moins de 4 % de l'humanité. La plupart des gens ne quittent pas leur pays." },
{ h: "Pourquoi partir ?", t: "Travail, études, famille, mais aussi **guerres**, persécutions, catastrophes. Un **réfugié** fuit une menace et bénéficie d'une protection internationale (Convention de Genève, 1951)." },
{ h: "Des flux variés", t: "Sud → Nord, mais aussi **Sud → Sud**. Les migrants envoient de l'argent à leur famille : les **remises**." } ],
example: "Un entraîneur de tennis argentin qui part travailler en Espagne est un émigré pour l'Argentine et un immigré pour l'Espagne.",
keys: ["Environ 300 millions de migrants internationaux", "Émigré = il part, immigré = il arrive", "Réfugié : protégé car menacé"],
trap: "Tous les migrants ne sont pas des réfugiés.",
tip: "É-migré = Exit ; Im-migré = In." },
videos: [ { label: "Les migrations dans le monde", q: "géographie 4ème un monde de migrants" } ],
quiz: [
        { type: "qcm", q: "Yanis quitte son pays pour s'entraîner au tennis à l'étranger. Pour son pays de départ, il est...", a: ["Un émigré", "Un immigré", "Un touriste", "Un résident"], why: "É- indique la sortie.", emoji: "🧳" },
        { type: "vf", q: "Comme certains joueurs de tennis pros, la majorité de l'humanité vit hors de son pays de naissance.", ok: false, why: "Moins de 4 % des humains sont des migrants internationaux.", emoji: "🎾" },
        { type: "vf", q: "Des joueurs de tennis aux ouvriers, on migre aussi beaucoup d'un pays du Sud vers un autre.", ok: true, why: "Ces flux sont aussi nombreux que les flux Sud-Nord.", emoji: "🎾" },
        { type: "input", q: "Aux JO, une équipe réunit des athlètes ayant fui guerres ou persécutions. Une personne protégée pour cela est un...", ok: ["réfugié", "un réfugié", "refugié", "réfugiée", "réfugiés", "des réfugiés"], why: "Statut défini en 1951. L'équipe olympique des réfugiés existe depuis 2016.", emoji: "🤝" },
        { type: "match", q: "Lina part vivre à l'étranger grâce au tennis. Associe chaque mot des mobilités à son sens.", pairs: [["Émigration", "Départ"], ["Immigration", "Arrivée"], ["Remises", "Argent envoyé au pays"]], why: "Le vocabulaire des mobilités.", emoji: "🎾" },
        { type: "qcm", q: "Les JO comptent une équipe de réfugiés. Quel organisme de l'ONU protège les réfugiés ?", a: ["Le HCR", "L'UNESCO", "Le FMI", "L'OMC"], why: "Le Haut-Commissariat pour les réfugiés.", emoji: "🤝" },
        { type: "qcm", q: "Changer de pays, cela arrive aussi aux joueurs de tennis. Lequel est un motif économique de migration ?", a: ["Trouver un meilleur emploi", "Fuir un bombardement", "Fuir un tsunami", "Fuir une persécution religieuse"], why: "Les autres sont des départs contraints.", emoji: "🎾" },
        { type: "vf", q: "Inès part étudier à l'étranger avec une bourse de tennis : c'est une mobilité internationale.", ok: true, why: "Les mobilités étudiantes ont fortement augmenté.", emoji: "🎾" }
      ] },

{ id: "4e-geo-tourisme", theme: "Les mobilités humaines transnationales", title: "Le tourisme et ses espaces", emoji: "🏖️", art: "earth",
sheet: { hook: "Un grand tournoi, et des milliers de voyageurs débarquent au même endroit en même temps : bienvenue dans le tourisme de masse !",
blocks: [
{ h: "Un phénomène massif", t: "Environ **1,5 milliard** d'arrivées de touristes internationaux en 2019, avant la chute due au Covid-19 puis le rebond." },
{ h: "Les grands bassins", t: "**Europe** (surtout méditerranéenne), Asie orientale, Amérique du Nord et Caraïbes. La **France** est la première destination en nombre de visiteurs étrangers." },
{ h: "Des effets", t: "Emplois et revenus, mais aussi **surtourisme**, pollution, pression sur l'eau. Le **tourisme durable** cherche l'équilibre." } ],
example: "Venise : des millions de visiteurs pour une ville dont le centre historique a moins de 60 000 habitants. La ville a instauré un droit d'entrée certains jours.",
keys: ["Environ 1,5 milliard d'arrivées en 2019", "France : première destination", "Surtourisme et tourisme durable"],
trap: "Un touriste passe au moins une nuit hors de chez lui ; un visiteur à la journée est un excursionniste.",
tip: "Les 3 S des touristes : Sea, Sand, Sun." },
videos: [ { label: "Le tourisme dans le monde", q: "géographie 4ème le tourisme et ses espaces" } ],
quiz: [
        { type: "qcm", q: "Fans de tennis et vacanciers voyagent en masse. Quel pays accueille le plus de touristes internationaux ?", a: ["La France", "La Suisse", "Le Japon", "Le Brésil"], why: "La France est en tête depuis des années.", emoji: "🎾" },
        { type: "input", q: "Tribune pleine, c'est la fête ; ville saturée de touristes, moins. Comment appelle-t-on cette saturation ?", ok: ["surtourisme", "le surtourisme", "sur-tourisme"], why: "Il dégrade la vie locale et les sites.", emoji: "🏟️" },
        { type: "vf", q: "En 2020, Wimbledon a été annulé, et le Covid-19 a aussi fait chuter fortement le tourisme international.", ok: true, why: "Les frontières ont été fermées.", emoji: "🎾" },
        { type: "vf", q: "Un grand tournoi de tennis attire les touristes : le tourisme n'a donc que des effets positifs.", ok: false, why: "Il peut polluer et faire monter les prix.", emoji: "🎾" },
        { type: "match", q: "Surf, ski ou musées ? Associe chaque type de tourisme à un lieu.", pairs: [["Balnéaire", "Cancún"], ["Montagne", "Chamonix"], ["Culturel", "Rome"]], why: "Des espaces variés.", emoji: "🏄" },
        { type: "qcm", q: "Tom organise un stage de tennis « durable ». Que vise le tourisme durable ?", a: ["Respecter l'environnement et les habitants", "Jouer au tennis toute l'année", "Construire le plus possible", "Voyager seulement en avion"], why: "Préserver les lieux pour l'avenir.", emoji: "🌱" },
        { type: "qcm", q: "Stage de voile en vue ! Quel bassin est une grande destination touristique mondiale ?", a: ["La Méditerranée", "L'Antarctique", "Le Sahara central", "La Sibérie"], why: "Soleil, mer et patrimoine.", emoji: "⛵" },
        { type: "qcm", q: "Les fans de tennis voyagent loin. En tourisme, qu'est-ce qu'un bassin émetteur ?", a: ["Une région d'où partent beaucoup de touristes", "Une piscine olympique", "Une antenne qui retransmet les matchs", "Une région sans habitants"], why: "Ce sont surtout les régions riches.", emoji: "🎾" }
      ] },

{ id: "4e-geo-oceans", theme: "Des espaces transformés par la mondialisation", title: "Mers et océans : un monde maritimisé", emoji: "🚢", art: "ocean",
sheet: { hook: "Tes baskets, ta raquette, ton maillot : il y a de fortes chances qu'ils aient pris le bateau.",
blocks: [
{ h: "Le transport maritime", t: "Plus de **80 %** des marchandises échangées dans le monde (en volume) voyagent par mer, souvent en **conteneurs**." },
{ h: "Des points stratégiques", t: "Détroits et canaux : **Malacca**, **Ormuz**, **Suez**, **Panama**. L'Asie orientale domine les grands ports (**Shanghai**, Singapour)." },
{ h: "Ressources et tensions", t: "Pêche, pétrole, gaz. La **ZEE** (jusqu'à 200 milles marins) donne à un État des droits sur les ressources. Surpêche, pollution et litiges." } ],
example: "En 2021, un porte-conteneurs coincé dans le canal de Suez a bloqué des centaines de navires : le commerce mondial a toussé.",
keys: ["Plus de 80 % du commerce en volume par mer", "Détroits et canaux stratégiques", "ZEE : 200 milles marins"],
trap: "La ZEE n'est pas la haute mer : la haute mer n'appartient à aucun État.",
tip: "SuPaMa : Suez, Panama, Malacca." },
videos: [ { label: "Un monde maritimisé", q: "géographie 4ème mers et océans un monde maritimisé" } ],
quiz: [
        { type: "qcm", q: "Un cargo de raquettes fabriquées en Asie file vers Marseille. Quel canal relie la mer Rouge à la Méditerranée ?", a: ["Suez", "Panama", "Corinthe", "Kiel"], why: "Il évite de contourner l'Afrique.", emoji: "🚢" },
        { type: "match", q: "Avant de suivre une course au large, associe chaque passage maritime à sa description.", pairs: [["Panama", "Atlantique et Pacifique"], ["Malacca", "Océan Indien et mer de Chine"], ["Ormuz", "Sortie du golfe Persique"]], why: "Les passages clés.", emoji: "⛵" },
        { type: "input", q: "En course au large, on traverse des ZEE. Jusqu'à combien de milles marins s'étend une ZEE ?", ok: ["200", "200 milles", "200 milles marins"], why: "Zone économique exclusive.", emoji: "⛵" },
        { type: "vf", q: "La majorité des marchandises du monde voyage par avion, comme les joueurs de tennis entre deux tournois.", ok: false, why: "La mer domine largement.", emoji: "🎾" },
        { type: "vf", q: "La France, hôte du surf des JO 2024 à Tahiti, possède l'un des plus vastes domaines maritimes du monde.", ok: true, why: "Grâce aux territoires d'outre-mer.", emoji: "🏄" },
        { type: "qcm", q: "Pas la boîte de balles ! Quelle « boîte » a révolutionné le transport de marchandises ?", a: ["Le conteneur", "La caisse en bois", "Le tonneau", "Le sac de jute"], why: "Il passe du navire au train ou au camion.", emoji: "🎾" },
        { type: "qcm", q: "Raquettes et baskets prennent souvent le bateau. Quelle région concentre les plus grands ports à conteneurs ?", a: ["L'Asie orientale", "L'Afrique centrale", "L'Amérique du Sud", "L'Océanie"], why: "Shanghai, Singapour, Ningbo...", emoji: "👟" },
        { type: "qcm", q: "Même la pêche sportive a des règles. Qu'est-ce que la surpêche ?", a: ["Pêcher plus vite que les poissons ne se reproduisent", "Pêcher sur la plage", "Pêcher la nuit", "Élever des poissons"], why: "Elle menace des espèces.", emoji: "🎣" }
      ] },

{ id: "4e-geo-etats-unis", theme: "Des espaces transformés par la mondialisation", title: "Les États-Unis dans la mondialisation", emoji: "🗽", art: "city",
sheet: { hook: "NBA, US Open, séries, réseaux sociaux : une bonne partie de ta culture (sportive et autre) passe par les États-Unis.",
blocks: [
{ h: "Une grande puissance", t: "Première économie mondiale, grandes **firmes transnationales** (Apple, Google...), dollar, armée." },
{ h: "Un territoire qui s'adapte", t: "Le **Nord-Est** (mégalopole de Boston à Washington) reste un centre de décision. La **Rust Belt** a souffert de la désindustrialisation. La **Sun Belt** (Sud et Ouest) attire habitants et entreprises." },
{ h: "Des interfaces", t: "Façades maritimes, frontière avec le **Mexique**, accord **ACEUM** (ex-ALENA) avec le Canada et le Mexique." } ],
example: "La Silicon Valley, en Californie, réunit universités, ingénieurs et capitaux : un technopôle mondial.",
keys: ["Sun Belt attractive", "Nord-Est : centre de décision", "Ouverture sur l'Atlantique et le Pacifique"],
trap: "La capitale n'est pas New York mais Washington.",
tip: "Sun = soleil au Sud ; Rust = rouille sur les vieilles usines." },
videos: [ { label: "Le territoire des États-Unis", q: "géographie 4ème États-Unis territoire et mondialisation" } ],
quiz: [
        { type: "input", q: "L'US Open se joue à New York. Mais quelle est la capitale des États-Unis ?", ok: ["Washington", "Washington DC", "Washington D.C.", "Washington, DC", "Washington, D.C.", "Washington (D.C.)"], why: "New York est la plus grande ville.", emoji: "🎾" },
        { type: "match", q: "Tournée de tennis aux États-Unis : associe chaque espace.", pairs: [["Sun Belt", "Sud et Ouest dynamiques"], ["Rust Belt", "Anciennes régions industrielles"], ["Silicon Valley", "Hautes technologies"]], why: "Trois espaces clés.", emoji: "🗺️" },
        { type: "qcm", q: "Après le match de tennis, le commerce : avec quels pays les États-Unis sont-ils liés par l'ACEUM ?", a: ["Canada et Mexique", "Brésil et Argentine", "Chine et Japon", "France et Royaume-Uni"], why: "L'accord remplace l'ALENA depuis 2020.", emoji: "🎾" },
        { type: "vf", q: "Comme le tournoi de tennis d'Indian Wells, la Silicon Valley se trouve en Californie.", ok: true, why: "Près de San Francisco.", emoji: "🎾" },
        { type: "vf", q: "La Sun Belt, où se joue le tournoi de tennis de Miami, perd des habitants depuis cinquante ans.", ok: false, why: "Au contraire, elle en gagne.", emoji: "☀️" },
        { type: "qcm", q: "De grandes marques de raquettes de tennis sont des firmes transnationales. Qu'est-ce qu'une firme transnationale ?", a: ["Une entreprise présente dans plusieurs pays", "Une entreprise de transport scolaire", "Un petit club de quartier", "Une administration"], why: "Un siège dans un pays, des activités dans beaucoup d'autres.", emoji: "🎾" },
        { type: "qcm", q: "En tournée de tennis dans le Nord-Est des États-Unis, Noah traverse quelle mégalopole ?", a: ["De Boston à Washington", "De Miami à Houston", "De Seattle à Denver", "De Chicago à Phoenix"], why: "On l'appelle parfois BosWash.", emoji: "🎾", art: "tennis" },
        { type: "qcm", q: "Les surfeurs de Californie rament dans quel océan, sur la côte ouest ?", a: ["Le Pacifique", "L'Atlantique", "L'océan Indien", "L'Arctique"], why: "Il est tourné vers l'Asie.", emoji: "🏄" }
      ] },

{ id: "4e-geo-afrique-ouest", theme: "Des espaces transformés par la mondialisation", title: "Les dynamiques de l'Afrique de l'Ouest", emoji: "🌍", art: "globe",
sheet: { hook: "Une région très jeune, des villes en pleine effervescence et un football qui fait vibrer les foules : cap sur l'Afrique de l'Ouest !",
blocks: [
{ h: "Une population en hausse", t: "La population est **jeune** et croît vite. Le **Nigeria** est le pays le plus peuplé d'Afrique (plus de 200 millions d'habitants)." },
{ h: "Des littoraux attractifs", t: "De grandes villes côtières (**Lagos**, Abidjan, Accra, Dakar) concentrent ports et activités. L'intérieur (**Sahel**) est plus fragile." },
{ h: "Défis et intégration", t: "Pauvreté, accès à l'eau et à l'école, insécurité au Sahel. La **CEDEAO** organise la coopération régionale ; le Mali, le Burkina Faso et le Niger l'ont quittée en 2025." } ],
example: "Lagos : plus de 10 millions d'habitants, une économie numérique et un cinéma (Nollywood) très actifs, mais aussi des quartiers précaires.",
keys: ["Croissance démographique forte", "Contraste littoral / Sahel", "CEDEAO : coopération régionale"],
trap: "L'Afrique n'est pas un pays : 54 États, des réalités très différentes.",
tip: "Lagos = la locomotive." },
videos: [ { label: "L'Afrique de l'Ouest", q: "géographie 4ème dynamiques de l'Afrique de l'Ouest" } ],
quiz: [
        { type: "qcm", q: "Coupe d'Afrique des nations en vue ! Quel est le pays le plus peuplé d'Afrique ?", a: ["Le Nigeria", "L'Égypte", "L'Afrique du Sud", "Le Sénégal"], why: "Plus de 200 millions d'habitants.", emoji: "⚽" },
        { type: "match", q: "Quatre villes qui vibrent pour le foot : associe chacune à son pays.", pairs: [["Lagos", "Nigeria"], ["Abidjan", "Côte d'Ivoire"], ["Accra", "Ghana"], ["Dakar", "Sénégal"]], why: "Des grandes villes du littoral.", emoji: "⚽" },
        { type: "vf", q: "Dans les stades comme dans la rue : la population d'Afrique de l'Ouest est majoritairement âgée.", ok: false, why: "Elle est très jeune.", emoji: "🏟️" },
        { type: "input", q: "Pas idéal pour entretenir un court en gazon ! Quelle vaste bande semi-aride borde le sud du Sahara ?", ok: ["Sahel", "le Sahel"], why: "Une zone fragile face à la sécheresse.", emoji: "🎾" },
        { type: "vf", q: "La CEDEAO n'est pas une équipe de double au tennis, mais une organisation régionale d'Afrique de l'Ouest.", ok: true, why: "Communauté économique des États de l'Afrique de l'Ouest.", emoji: "🎾" },
        { type: "qcm", q: "Lina joue un tournoi de tennis à Lagos, puis à Accra. Sur quel golfe se trouvent ces villes ?", a: ["Golfe de Guinée", "Golfe Persique", "Golfe du Mexique", "Golfe du Lion"], why: "Sur la façade atlantique.", emoji: "🎾" },
        { type: "qcm", q: "Après le match de tennis, Lina entend parler de Nollywood. De quoi s'agit-il ?", a: ["L'industrie du cinéma du Nigeria", "Un stade du Ghana", "Un désert", "Une équipe de basket"], why: "Une très grosse production de films.", emoji: "🎾" },
        { type: "vf", q: "Aux Jeux olympiques, l'Afrique défile comme un seul pays.", ok: false, why: "C'est un continent de 54 États, chacun avec son équipe.", emoji: "🥇" }
      ] }
]});

REV.add({
level: "3e", subject: "geo", chapters: [
{ id: "3e-geo-aires-urbaines", theme: "Dynamiques territoriales de la France contemporaine", title: "Les villes et leurs aires d'attraction", emoji: "🏘️", art: "city",
sheet: { hook: "Tes parents font 30 km pour aller travailler en ville, et toi pour y jouer au tennis ? Vous vivez sans doute dans son aire d'attraction.",
blocks: [
{ h: "Une France urbaine", t: "Environ **9 Français sur 10** vivent dans l'**aire d'attraction d'une ville** : un pôle et sa couronne, dont une partie des actifs vient travailler au pôle (définition Insee, 2020)." },
{ h: "Paris et les métropoles", t: "**Paris** domine (aire d'environ 13 millions d'habitants). Puis **Lyon**, **Marseille-Aix**, Lille, Toulouse, Bordeaux... La **métropolisation** les renforce." },
{ h: "Mobilités et étalement", t: "**Périurbanisation** : on habite plus loin du centre, on fait des **migrations pendulaires** (aller-retour quotidien). Voiture, bouchons, terres agricoles consommées." } ],
example: "Jade vit dans un village à 25 km de Toulouse : ses parents travaillent en ville, où elle joue aussi au handball. C'est la vie périurbaine.",
keys: ["Aire d'attraction : pôle + couronne", "Paris domine le réseau urbain", "Périurbanisation et pendulaires"],
trap: "Habiter un village ne signifie pas être hors de l'influence d'une ville.",
tip: "Pendulaire : comme un pendule, aller... et retour." },
videos: [ { label: "Les aires urbaines en France", q: "géographie 3ème aires d'attraction des villes France brevet" } ],
quiz: [
        { type: "qcm", q: "Lina prend le bus, raquette au dos. Qu'est-ce qu'une migration pendulaire ?", a: ["Un aller-retour quotidien domicile-travail ou école", "Un départ définitif à l'étranger", "Une migration d'oiseaux", "Un stage de tennis l'été"], why: "Le mouvement se répète chaque jour.", emoji: "🚌" },
        { type: "input", q: "Au milieu du court, le filet. Au centre de la plus grande aire d'attraction de France, quelle ville ?", ok: ["Paris"], why: "Environ 13 millions d'habitants.", emoji: "🎾", art: "court" },
        { type: "vf", q: "Supporter de village ou de métropole : la plupart des Français vivent dans l'aire d'attraction d'une ville.", ok: true, why: "Environ 9 sur 10.", emoji: "📣" },
        { type: "qcm", q: "Nouveaux courts, nouveaux voisins ! Qu'est-ce que la périurbanisation ?", a: ["L'installation de citadins dans les campagnes autour des villes", "La destruction des banlieues", "Le retour aux champs de tous", "La construction de tours au centre uniquement"], why: "La ville s'étale.", emoji: "🎾" },
        { type: "match", q: "Le club de tennis de Jade recrute dans toute l'aire d'attraction. Associe chaque mot à son sens.", pairs: [["Pôle", "Ville qui concentre des emplois"], ["Couronne", "Communes sous influence"], ["Métropole", "Grande ville à fonctions de commandement"]], why: "Le vocabulaire Insee et géo.", emoji: "🎾" },
        { type: "vf", q: "L'étalement urbain, avec ses nouveaux courts et parkings, préserve les terres agricoles.", ok: false, why: "Il en consomme.", emoji: "🚧" },
        { type: "qcm", q: "Match à l'extérieur dans une grande métropole française. Laquelle de ces villes en est une ?", a: ["Lyon", "Mende", "Guéret", "Foix"], why: "L'un des tout premiers pôles du pays.", emoji: "⚽" },
        { type: "order", q: "Footing du centre vers la campagne : remets les espaces traversés dans l'ordre.", items: ["Ville-centre", "Banlieue", "Couronne périurbaine", "Campagne éloignée"], why: "On s'éloigne peu à peu du centre.", emoji: "🏃" }
      ] },

{ id: "3e-geo-productifs", theme: "Dynamiques territoriales de la France contemporaine", title: "Les espaces productifs français", emoji: "🌾", art: "factory",
sheet: { hook: "Du champ de blé aux raquettes conçues à Lyon, la France produit sur des espaces très différents.",
blocks: [
{ h: "Agriculture", t: "La France est le premier producteur agricole de l'UE en valeur. Grandes cultures céréalières (Bassin parisien), élevage (Grand Ouest), vignobles, **agriculture biologique**." },
{ h: "Industrie et innovation", t: "Anciennes régions industrielles du Nord et de l'Est en reconversion ; **pôles de compétitivité** et technopôles (**Toulouse** aéronautique, **Grenoble**, Paris-Saclay)." },
{ h: "Services et tourisme", t: "Le **secteur tertiaire** emploie environ les trois quarts des actifs. Quartier d'affaires de **La Défense**, littoraux et montagnes touristiques." } ],
example: "L'Airbus assemblé à Toulouse réunit des pièces venues de plusieurs pays d'Europe : un espace productif mondialisé.",
keys: ["Tertiaire majoritaire", "Métropoles et littoraux attractifs", "Intégration à l'Europe et au monde"],
trap: "L'agriculture emploie très peu d'actifs mais produit beaucoup.",
tip: "Primaire (on prélève), secondaire (on transforme), tertiaire (on rend service)." },
videos: [ { label: "Les espaces productifs", q: "géographie 3ème espaces productifs français brevet" } ],
quiz: [
        { type: "match", q: "Autour d'un tournoi de tennis : associe chaque secteur à un métier.", pairs: [["Primaire", "Producteur de fraises"], ["Secondaire", "Ouvrière d'une usine de raquettes"], ["Tertiaire", "Arbitre de chaise"]], why: "Les trois secteurs. À Wimbledon, on mange des fraises !", emoji: "🍓" },
        { type: "qcm", q: "Les joueurs de tennis volent de tournoi en tournoi. Quelle ville est le grand centre de l'aéronautique française ?", a: ["Toulouse", "Dijon", "Brest", "Limoges"], why: "Le principal site d'Airbus en France.", emoji: "✈️" },
        { type: "vf", q: "Comme les moniteurs de tennis et les kinés, la majorité des actifs français travaillent dans le tertiaire.", ok: true, why: "Environ les trois quarts.", emoji: "🎾" },
        { type: "vf", q: "Côté menu d'avant-match : la France est un petit producteur agricole dans l'UE.", ok: false, why: "Elle est la première en valeur.", emoji: "🍝" },
        { type: "qcm", q: "Des raquettes à capteurs peuvent naître dans un technopôle. Qu'est-ce qu'un technopôle ?", a: ["Un site regroupant recherche, universités et entreprises innovantes", "Une usine textile ancienne", "Un complexe de tennis couvert", "Une zone sans activité"], why: "Exemples : Grenoble ou Paris-Saclay.", emoji: "🎾" },
        { type: "qcm", q: "Le sponsor tennis de Noah a ses bureaux dans le grand quartier d'affaires près de Paris. Lequel ?", a: ["La Défense", "Montmartre", "Le Marais", "Belleville"], why: "Ses tours abritent des sièges sociaux.", emoji: "🤝" },
        { type: "qcm", q: "Un joueur de tennis se reconvertit en coach. Et une région ? Qu'est-ce qu'une reconversion industrielle ?", a: ["Remplacer des activités en déclin par de nouvelles", "Fermer définitivement une région", "Revenir à l'artisanat médiéval", "Changer de monnaie"], why: "Exemple : les anciens bassins miniers.", emoji: "🔄" },
        { type: "input", q: "Arbitres de tennis, kinés et coachs rendent des services. Dans quel secteur d'activité ? (un mot)", ok: ["tertiaire", "le tertiaire", "secteur tertiaire", "le secteur tertiaire"], why: "Commerce, santé, école, banque, sport...", emoji: "🎾" }
      ] },

{ id: "3e-geo-faible-densite", theme: "Dynamiques territoriales de la France contemporaine", title: "Les espaces de faible densité", emoji: "⛰️", art: "ecosystem",
sheet: { hook: "Là où il faut parfois réunir trois villages pour monter une équipe de foot, il se passe quand même plein de choses.",
blocks: [
{ h: "Où ?", t: "Campagnes éloignées des métropoles et montagnes. Une « **diagonale des faibles densités** » va des Ardennes aux Pyrénées." },
{ h: "Des difficultés", t: "Vieillissement, départ des jeunes, fermeture de commerces, d'écoles ou de cabinets médicaux (**désert médical**), internet ou transports insuffisants." },
{ h: "Des atouts", t: "Agriculture, forêt, **tourisme vert**, énergies renouvelables, **parcs naturels**, télétravail et néoruraux." } ],
example: "Un village relance son club de tennis et rouvre une classe grâce à de jeunes familles qui télétravaillent : la fibre a tout changé.",
keys: ["Diagonale des faibles densités", "Services à maintenir", "Atouts : nature, tourisme, agriculture"],
trap: "Faible densité ne veut pas dire désert ni déclin partout : certaines campagnes gagnent des habitants.",
tip: "Densité = habitants ÷ surface (hab./km²)." },
videos: [ { label: "Les espaces de faible densité", q: "géographie 3ème espaces de faible densité France" } ],
quiz: [
        { type: "input", q: "Commune de montagne : 20 km², 300 habitants, un seul court de tennis. Quelle est sa densité en hab./km² ?", ok: ["15", "15 hab./km²", "15 hab/km²"], why: "300 ÷ 20 = 15.", emoji: "🧮" },
        { type: "qcm", q: "Les joueurs de tennis aussi ont besoin de soins. Que désigne un désert médical ?", a: ["Un territoire qui manque de médecins", "Une zone de sable", "Un hôpital fermé la nuit", "Une région sans malades"], why: "L'accès aux soins y est difficile.", emoji: "🩺" },
        { type: "vf", q: "À vélo, tu peux la suivre : la « diagonale des faibles densités » va des Ardennes vers les Pyrénées.", ok: true, why: "Elle traverse notamment le Massif central.", emoji: "🚴" },
        { type: "vf", q: "Le coach Pio affirme : « Toutes les campagnes françaises perdent des habitants ».", ok: false, why: "Certaines sont attractives.", emoji: "🎾" },
        { type: "qcm", q: "Jade, passionnée de VTT, devient « néorurale ». Qu'est-ce qu'un néorural ?", a: ["Un citadin venu s'installer à la campagne", "Un robot agricole", "Un agriculteur à la retraite", "Un touriste d'un jour"], why: "Il cherche souvent un autre cadre de vie.", emoji: "🚵" },
        { type: "match", q: "Le coach Pio s'installe au vert avec ses raquettes. Associe chaque problème à une réponse.", pairs: [["Manque de médecins", "Maison de santé"], ["Manque d'internet", "Fibre optique"], ["Manque de commerces", "Épicerie itinérante"]], why: "Des solutions locales.", emoji: "🎾" },
        { type: "qcm", q: "Randonneurs et cyclistes aiment les espaces de faible densité. Quel est un de leurs atouts ?", a: ["Le tourisme vert", "Les gratte-ciel", "Les grands aéroports internationaux", "La bourse"], why: "La nature et les paysages.", emoji: "🥾" },
        { type: "qcm", q: "4 joueurs sur un court, des habitants sur un territoire : comment calcule-t-on une densité de population ?", a: ["Habitants divisés par la superficie", "Superficie divisée par les communes", "Habitants multipliés par la superficie", "Naissances moins décès"], why: "Elle s'exprime en hab./km².", emoji: "🎾", art: "court" }
      ] },

{ id: "3e-geo-amenagement", theme: "Pourquoi et comment aménager le territoire ?", title: "Aménager pour réduire les inégalités", emoji: "🚧", art: "gears",
sheet: { hook: "Une nouvelle piscine, un tramway, une ligne TGV : quelqu'un a décidé de les mettre là. Pourquoi ?",
blocks: [
{ h: "Pourquoi ?", t: "L'**aménagement du territoire** vise à réduire les **inégalités** entre territoires, les rendre attractifs et préparer la transition écologique." },
{ h: "Qui ?", t: "L'**État**, les **collectivités** (13 **régions** métropolitaines, départements, communes et intercommunalités), l'**Union européenne** (fonds comme le FEDER), les entreprises et les habitants." },
{ h: "Comment ?", t: "Transports (**LGV**), numérique, rénovation urbaine, protection d'espaces naturels. Des **débats** et des oppositions existent : on consulte les citoyens." } ],
example: "Projet de grand stade : les uns voient des matchs et des emplois, les autres des terres agricoles détruites. Il faut arbitrer.",
keys: ["Réduire les inégalités", "Plusieurs acteurs", "Concertation et conflits d'usage"],
trap: "L'aménagement n'est pas décidé par l'État seul.",
tip: "Qui ? Quoi ? Où ? Pour qui ? Les 4 questions d'un projet." },
videos: [ { label: "Aménager le territoire", q: "géographie 3ème pourquoi et comment aménager le territoire" } ],
quiz: [
        { type: "qcm", q: "Fans de tennis en route vers le tournoi : que signifie LGV ?", a: ["Ligne à grande vitesse", "Ligue de gym volontaire", "Liaison gratuite en vélo", "Ligne des grandes vallées"], why: "Le réseau du TGV.", emoji: "🎾" },
        { type: "input", q: "Un tournoi de tennis réunit une équipe par région de métropole (carte de 2016). Combien d'équipes ?", ok: ["13", "treize"], why: "13 régions métropolitaines, Corse comprise.", emoji: "🎾" },
        { type: "vf", q: "La balle est parfois dans le camp européen : l'UE finance certains projets d'aménagement en France.", ok: true, why: "Notamment avec le FEDER.", emoji: "🎾" },
        { type: "vf", q: "Pour un court de tennis comme pour une route, seul l'État peut aménager le territoire.", ok: false, why: "Les collectivités, l'UE et des acteurs privés interviennent.", emoji: "🎾" },
        { type: "qcm", q: "Courts de tennis ou jardins partagés ? Qu'est-ce qu'un conflit d'usage ?", a: ["Un désaccord sur l'utilisation d'un espace", "Une panne de téléphone", "Une balle litigieuse", "Un problème de grammaire"], why: "Plusieurs acteurs veulent des choses différentes.", emoji: "🎾" },
        { type: "order", q: "Du club de tennis communal à l'équipe de France : range ces territoires du plus petit au plus grand.", items: ["Commune", "Département", "Région", "État"], why: "L'emboîtement des territoires.", emoji: "🎾" },
        { type: "match", q: "Qui viendra inaugurer les nouveaux courts de tennis ? Associe chaque élu à sa collectivité.", pairs: [["Maire", "Commune"], ["Président du conseil départemental", "Département"], ["Président du conseil régional", "Région"]], why: "Qui décide où.", emoji: "🎾" },
        { type: "qcm", q: "Des courts de tennis dans une commune qui n'en a pas : quel est un objectif de l'aménagement ?", a: ["Réduire les inégalités entre territoires", "Supprimer toutes les campagnes", "Fermer les stades", "Vider les villes moyennes"], why: "L'équité territoriale.", emoji: "🎾" }
      ] },

{ id: "3e-geo-ultramarins", theme: "Pourquoi et comment aménager le territoire ?", title: "Les territoires ultramarins français", emoji: "🏝️", art: "ocean",
sheet: { hook: "En 2024, le surf olympique s'est disputé à Tahiti : des Antilles à la Polynésie, il y a presque toujours un morceau de France au soleil.",
blocks: [
{ h: "Qui sont-ils ?", t: "5 **départements et régions d'outre-mer** (DROM) : **Guadeloupe, Martinique, Guyane, La Réunion, Mayotte**. D'autres collectivités : Polynésie française, Nouvelle-Calédonie, etc." },
{ h: "Des contraintes", t: "**Éloignement**, insularité (sauf la Guyane), **risques** (cyclones, séismes, volcans), vie chère, chômage élevé." },
{ h: "Des atouts", t: "Biodiversité, immense **ZEE**, tourisme, position stratégique, le **centre spatial de Kourou**. Les DROM sont des régions de l'UE et reçoivent des aides." } ],
example: "À La Réunion, on randonne près du Piton de la Fournaise, volcan très actif : un risque, mais aussi une attraction touristique.",
keys: ["5 DROM", "Atout maritime : la ZEE", "Éloignement et risques"],
trap: "La Guyane n'est pas une île : elle est en Amérique du Sud.",
tip: "« GuaMaGuyReMa » : Guadeloupe, Martinique, Guyane, Réunion, Mayotte." },
videos: [ { label: "La France d'outre-mer", q: "géographie 3ème territoires ultramarins français" } ],
quiz: [
        { type: "input", q: "Tournoi de tennis des outre-mer : une équipe par DROM. Combien d'équipes au départ ?", ok: ["5", "cinq"], why: "Guadeloupe, Martinique, Guyane, La Réunion, Mayotte.", emoji: "🏆" },
        { type: "qcm", q: "Lina part jouer au tennis dans le seul DROM qui n'est pas une île. Lequel ?", a: ["La Guyane", "La Martinique", "La Réunion", "Mayotte"], why: "Elle est sur le continent sud-américain.", emoji: "🎾" },
        { type: "match", q: "Voile, surf et plongée outre-mer : associe le territoire à son océan ou sa mer.", pairs: [["La Réunion", "Océan Indien"], ["Martinique", "Mer des Antilles et Atlantique"], ["Polynésie française", "Océan Pacifique"]], why: "Une présence sur plusieurs océans.", emoji: "🤿" },
        { type: "qcm", q: "Un lob monte haut, une fusée bien plus ! Où se trouve le centre spatial français et européen ?", a: ["Kourou, en Guyane", "Nouméa", "Fort-de-France", "Saint-Denis de La Réunion"], why: "Proche de l'équateur, idéal pour les lancements.", emoji: "🚀" },
        { type: "vf", q: "Un match à Fort-de-France se joue dans l'UE : les DROM font partie de l'Union européenne.", ok: true, why: "Ce sont des régions dites ultrapériphériques.", emoji: "⚽" },
        { type: "vf", q: "Les outre-mer, terres de champions, ne sont exposés à aucun risque naturel.", ok: false, why: "Cyclones, séismes et éruptions sont fréquents.", emoji: "🌀" },
        { type: "qcm", q: "Voiliers et surfeurs ont de la place ! Qu'apportent surtout les outre-mer au domaine maritime français ?", a: ["Une immense ZEE", "Des canaux", "Des lacs salés", "Des ports fluviaux"], why: "L'essentiel de la ZEE française.", emoji: "⛵" },
        { type: "vf", q: "Un match de handball à Mayotte se joue en France : Mayotte est un département français.", ok: true, why: "Depuis 2011.", emoji: "🤾" }
      ] },

{ id: "3e-geo-ue", theme: "La France et l'Union européenne", title: "L'Union européenne, un territoire de référence", emoji: "🇪🇺", art: "globe",
sheet: { hook: "Partir en tournoi de handball à Berlin sans montrer son passeport à chaque frontière : merci l'Europe.",
blocks: [
{ h: "Un territoire de 27 États", t: "Environ **450 millions** d'habitants. **Libre circulation** des biens, services, capitaux et personnes. L'espace **Schengen** supprime les contrôles aux frontières intérieures." },
{ h: "Des contrastes", t: "La « **dorsale** » européenne, de Londres à Milan par le Rhin, est très dense et riche. Les périphéries le sont moins : l'UE les aide (**politique de cohésion**)." },
{ h: "Des frontières vivantes", t: "De nombreux Européens vivent les **échanges transfrontaliers** : par exemple habiter en France et travailler au Luxembourg ou en Suisse (hors UE)." } ],
example: "Un moniteur de tennis habite en Moselle et travaille au Luxembourg : ce frontalier passe la frontière chaque jour.",
keys: ["27 membres, environ 450 millions d'habitants", "Schengen et euro : deux cercles différents", "Cohésion pour réduire les écarts"],
trap: "Union européenne, zone euro et espace Schengen ne regroupent pas les mêmes pays.",
tip: "La Suisse : dans Schengen, mais pas dans l'UE." },
videos: [ { label: "La France et l'Union européenne", q: "géographie 3ème la France dans l'Union européenne brevet" } ],
quiz: [
        { type: "input", q: "Un tournoi de tennis invite une équipe par pays de l'UE. Combien d'équipes ?", ok: ["27", "vingt-sept", "vingt sept"], why: "Depuis le départ du Royaume-Uni en 2020.", emoji: "🎾" },
        { type: "vf", q: "La Suisse, où se joue le tournoi de tennis de Bâle, est membre de l'Union européenne.", ok: false, why: "Elle participe à Schengen mais n'est pas membre.", emoji: "🎾" },
        { type: "qcm", q: "Une équipe de tennis française part jouer à l'étranger. Que permet l'espace Schengen ?", a: ["Circuler sans contrôle systématique aux frontières intérieures", "Payer avec une monnaie unique", "Voter dans tous les pays aux élections nationales", "Voyager gratuitement"], why: "La monnaie, c'est la zone euro.", emoji: "🛂" },
        { type: "vf", q: "La France partage avec l'Espagne une frontière terrestre, parfois franchie par le Tour de France.", ok: true, why: "Le long des Pyrénées.", emoji: "🚴" },
        { type: "match", q: "Tournée de tennis en Europe : associe chaque pays à sa capitale.", pairs: [["Allemagne", "Berlin"], ["Italie", "Rome"], ["Espagne", "Madrid"], ["Portugal", "Lisbonne"]], why: "Des voisins européens.", emoji: "🎾", art: "tennis" },
        { type: "qcm", q: "Aucun lien avec le dos d'un nageur ! Qu'est-ce que la « dorsale européenne » ?", a: ["L'axe le plus dense et riche d'Europe", "Une chaîne de montagnes sous-marine", "Une ligne de train", "La frontière est de l'UE"], why: "Elle va de Londres à Milan.", emoji: "🏊" },
        { type: "qcm", q: "Au club de tennis, la coach de Noah est « frontalière ». Qui est un frontalier ?", a: ["Une personne qui travaille de l'autre côté d'une frontière", "Un douanier", "Un touriste", "Un élu européen"], why: "Il traverse régulièrement la frontière.", emoji: "🎾" },
        { type: "qcm", q: "La cohésion, pas qu'un mot de vestiaire ! Quel est le but de la politique de cohésion de l'UE ?", a: ["Réduire les écarts de développement entre régions", "Imposer une seule langue", "Fermer les frontières", "Créer une équipe de foot"], why: "Elle passe par des fonds européens.", emoji: "🤝" }
      ] },

{ id: "3e-geo-france-monde", theme: "La France et l'Union européenne", title: "La France et l'Europe dans le monde", emoji: "🌐", art: "earth",
sheet: { hook: "Un petit pays sur la carte, mais Roland-Garros et le Tour de France sont suivis très loin : sa voix porte.",
blocks: [
{ h: "La puissance française", t: "Membre **permanent du Conseil de sécurité** de l'ONU, puissance **nucléaire**, territoires sur plusieurs océans, grandes entreprises et un vaste réseau diplomatique." },
{ h: "Le rayonnement culturel", t: "La **francophonie** (le français est parlé sur les cinq continents), les lycées français, le tourisme, la gastronomie, le cinéma." },
{ h: "L'UE, une puissance", t: "Grand marché et grande puissance **commerciale**, aide au développement, mais une puissance **militaire** et diplomatique encore incomplète." } ],
example: "Les Jeux olympiques et paralympiques de Paris 2024 ont été suivis dans le monde entier : une vitrine du « soft power ».",
keys: ["Siège permanent à l'ONU", "Francophonie et soft power", "UE : géant commercial"],
trap: "L'UE n'a pas d'armée unique.",
tip: "Hard power = la force ; soft power = la séduction." },
videos: [ { label: "La France dans le monde", q: "géographie 3ème la France et l'Europe dans le monde" } ],
quiz: [
        { type: "input", q: "Hors du court, côté diplomatie : combien de membres permanents au Conseil de sécurité de l'ONU ?", ok: ["5", "cinq"], why: "États-Unis, Russie, Chine, Royaume-Uni, France.", emoji: "🌐" },
        { type: "qcm", q: "Les JO sont une vitrine du « soft power ». De quoi s'agit-il ?", a: ["L'influence par la culture et l'image", "La puissance des bombes", "Un amorti tout en douceur", "Un logiciel"], why: "Il séduit au lieu de contraindre.", emoji: "🥇" },
        { type: "vf", q: "La France est une puissance nucléaire.", ok: true, why: "Depuis 1960." },
        { type: "vf", q: "L'UE dispose d'une armée unique qui remplace les armées nationales.", ok: false, why: "La défense reste surtout nationale (et, pour beaucoup, liée à l'OTAN)." },
        { type: "qcm", q: "Le français est une langue officielle des JO. Que désigne la francophonie ?", a: ["L'ensemble des personnes et pays qui parlent français", "Les seuls habitants de la France", "Un téléphone français", "Une chaîne de radio"], why: "Elle est présente sur les cinq continents.", emoji: "🥇" },
        { type: "match", q: "Le sport aussi fait rayonner un pays. Associe chaque exemple à sa forme de puissance.", pairs: [["Porte-avions", "Militaire"], ["Cinéma", "Culturelle"], ["Exportations", "Économique"]], why: "La puissance a plusieurs visages.", emoji: "🏆", art: "trophy" },
        { type: "qcm", q: "Aux JO, l'UE n'a pas d'équipe. Mais dans quel domaine pèse-t-elle particulièrement ?", a: ["Le commerce mondial", "La conquête de Mars", "La pêche polaire", "Le cinéma muet"], why: "Elle négocie d'une seule voix les accords commerciaux.", emoji: "🥇" },
        { type: "vf", q: "Pour les joueurs de tennis en tournée : la France ne possède d'ambassades qu'en Europe.", ok: false, why: "Son réseau diplomatique est mondial.", emoji: "🎾" }
      ] }
]});

REV.add({
level: "2de", subject: "geo", chapters: [
{ id: "2de-geo-risques", theme: "Sociétés et environnements : des équilibres fragiles", title: "Les sociétés face aux risques", emoji: "🌋", art: "volcano",
sheet: { hook: "Une avalanche dans une vallée déserte reste un simple aléa. Au-dessus d'une station de ski, elle devient un risque.",
blocks: [
{ h: "Les mots justes", t: "**Aléa** : phénomène possible. **Enjeux** : ce qui est exposé. **Vulnérabilité** : fragilité face à l'aléa. Le **risque** naît de leur rencontre. Une **catastrophe** est un risque réalisé aux dégâts importants." },
{ h: "Des risques variés", t: "**Naturels** (séisme, cyclone, inondation), **technologiques** (usine, nucléaire), sanitaires. Le **changement climatique** aggrave certains aléas." },
{ h: "Se protéger", t: "**Prévention** : normes parasismiques, plans d'urbanisme (PPR), alerte, exercices. Les pays riches ont plus de moyens." } ],
example: "Un séisme de même force peut faire peu de victimes au Japon et beaucoup dans un pays aux bâtiments fragiles : c'est la vulnérabilité.",
keys: ["Risque = aléa + enjeux vulnérables", "Inégalités face aux catastrophes", "La prévention réduit la vulnérabilité"],
trap: "Aléa et risque ne sont pas synonymes.",
tip: "Pas d'enjeu, pas de risque." },
videos: [ { label: "Sociétés face aux risques", q: "géographie seconde sociétés face aux risques aléa vulnérabilité" } ],
quiz: [
        { type: "match", q: "Un court de tennis près d'une rivière : associe les mots du risque.", pairs: [["Aléa", "Phénomène possible"], ["Enjeux", "Personnes et biens exposés"], ["Vulnérabilité", "Fragilité"], ["Catastrophe", "Risque réalisé et destructeur"]], why: "Le quatuor de base.", emoji: "🎾" },
        { type: "vf", q: "Un séisme dans une zone inhabitée, sans ville ni stade, représente un risque majeur pour la population.", ok: false, why: "Sans enjeux humains, le risque est quasi nul.", emoji: "🌍" },
        { type: "qcm", q: "Des courts de tennis jouxtent une zone industrielle. Lequel de ces dangers est un risque technologique ?", a: ["L'explosion d'une usine chimique", "Un cyclone", "Une éruption", "Un tsunami"], why: "Il vient des activités humaines.", emoji: "🏭" },
        { type: "vf", q: "Un stade de tennis construit aux normes parasismiques est moins vulnérable aux séismes.", ok: true, why: "Il résiste mieux aux secousses.", emoji: "🎾" },
        { type: "input", q: "Un orage menace, avant même d'atteindre le tournoi de tennis. Comment nomme-t-on ce phénomène possible ?", ok: ["aléa", "alea", "l'aléa", "l'alea", "un aléa", "un alea"], why: "Par exemple un orage ou une crue.", emoji: "⛈️" },
        { type: "order", q: "Face aux crues, le complexe de tennis s'organise : remets la gestion du risque dans l'ordre logique.", items: ["Prévention", "Alerte", "Secours", "Reconstruction"], why: "Avant, pendant, après.", emoji: "🚨" },
        { type: "qcm", q: "Tennis sous une chaleur écrasante... Pourquoi le changement climatique est-il préoccupant pour les risques ?", a: ["Il accentue certains aléas, comme les canicules", "Il supprime les inondations", "Il arrête les cyclones", "Il provoque les séismes"], why: "Les séismes ont une origine géologique.", emoji: "🥵" },
        { type: "qcm", q: "Le club de tennis veut de nouveaux courts. Que fait un PPR (plan de prévention des risques) ?", a: ["Il réglemente où et comment construire", "Il organise les tournois", "Il vend des assurances", "Il forme les médecins"], why: "C'est un outil d'aménagement.", emoji: "📋" }
      ] },

{ id: "2de-geo-ressources", theme: "Sociétés et environnements : des équilibres fragiles", title: "Des ressources sous pression", emoji: "💧", art: "earth",
sheet: { hook: "Douche après le match, canons à neige sur les pistes : derrière, des ressources qu'on croit parfois infinies.",
blocks: [
{ h: "Ressources", t: "Une **ressource** est un élément de la nature que les sociétés savent exploiter. **Renouvelable** (soleil, vent, forêt bien gérée) ou **non renouvelable** à l'échelle humaine (pétrole, gaz, métaux)." },
{ h: "Pressions", t: "Croissance de la population et de la consommation, **stress hydrique**, déforestation, conflits d'usage." },
{ h: "Gérer durablement", t: "**Développement durable** : répondre aux besoins d'aujourd'hui sans compromettre ceux des générations futures. **Transition** énergétique, recyclage, sobriété." } ],
example: "La mer d'Aral s'est largement asséchée après le détournement de ses fleuves pour irriguer le coton : une leçon célèbre.",
keys: ["Renouvelable ≠ inépuisable", "Stress hydrique", "Développement durable : économie, social, environnement"],
trap: "Une ressource renouvelable peut s'épuiser si on la prélève trop vite.",
tip: "Les 3 R : Réduire, Réutiliser, Recycler." },
videos: [ { label: "La gestion des ressources", q: "géographie seconde ressources sous pression développement durable" } ],
quiz: [
        { type: "qcm", q: "Voile, surf... et énergie : quelle ressource est non renouvelable à l'échelle humaine ?", a: ["Le pétrole", "Le vent", "La lumière du Soleil", "La force des marées"], why: "Il met des millions d'années à se former.", emoji: "🛢️" },
        { type: "vf", q: "Les raquettes d'autrefois étaient en bois. Une forêt peut disparaître si on coupe plus vite qu'elle ne repousse.", ok: true, why: "Renouvelable ne veut pas dire inépuisable.", emoji: "🌳" },
        { type: "qcm", q: "Arroser les courts en terre battue demande de l'eau. Qu'est-ce que le stress hydrique ?", a: ["Une demande en eau trop forte par rapport à l'eau disponible", "La peur de plonger", "Une inondation", "L'eau très froide d'une piscine"], why: "Il est fréquent dans les régions arides.", emoji: "💧" },
        { type: "input", q: "Un tournoi de tennis veut répondre aux besoins d'aujourd'hui sans compromettre ceux des générations futures. C'est le développement ...", ok: ["durable", "développement durable", "soutenable"], why: "Il est défini par le rapport Brundtland (1987).", emoji: "🎾" },
        { type: "match", q: "Un club de tennis vise le durable : associe chaque pilier à un exemple.", pairs: [["Économique", "Créer des emplois"], ["Social", "Accès de tous au sport"], ["Environnemental", "Protéger la biodiversité"]], why: "Trois piliers à concilier.", emoji: "♻️" },
        { type: "vf", q: "Avis aux skippers : la mer d'Aral s'est agrandie au XXe siècle grâce à l'irrigation.", ok: false, why: "Elle s'est au contraire fortement réduite.", emoji: "⛵" },
        { type: "qcm", q: "Courts arrosés, piscines... Mais quel secteur consomme le plus d'eau douce dans le monde ?", a: ["L'agriculture", "Les ménages", "Les sports et loisirs", "Les hôpitaux"], why: "Environ 70 % des prélèvements, à cause de l'irrigation.", emoji: "🏊" },
        { type: "qcm", q: "Après le match de tennis, quelle action relève de la sobriété ?", a: ["Consommer moins", "Acheter une raquette neuve chaque mois", "Laisser couler la douche", "Jeter les boîtes de balles sans trier"], why: "La meilleure énergie est celle qu'on ne consomme pas.", emoji: "🚿" }
      ] },

{ id: "2de-geo-france-environnement", theme: "Sociétés et environnements : des équilibres fragiles", title: "La France : des milieux à valoriser et à protéger", emoji: "🌲", art: "ecosystem",
sheet: { hook: "Ski face au mont Blanc, plongée dans le lagon de Mayotte : la France a une sacrée collection de paysages.",
blocks: [
{ h: "Des milieux variés", t: "Métropole : climats océanique, à tendance continentale, méditerranéen, montagnard. Outre-mer : tropical, équatorial (Guyane), etc. Une très riche **biodiversité**." },
{ h: "Des pressions", t: "Urbanisation, agriculture intensive, pollution, **artificialisation des sols**, montée du niveau de la mer et **recul du trait de côte**." },
{ h: "Protéger", t: "**Parcs nationaux**, parcs naturels régionaux, réseau européen **Natura 2000**, **Conservatoire du littoral**. Objectif : concilier usages et protection." } ],
example: "Le parc national des Calanques, aux portes de Marseille, doit gérer les grimpeurs, les baigneurs, les pêcheurs et une nature fragile.",
keys: ["Grande diversité de milieux", "Artificialisation et recul des côtes", "Outils de protection variés"],
trap: "Un parc naturel régional n'est pas un parc national : la protection y est moins stricte.",
tip: "Vanoise, premier parc national (1963)." },
videos: [ { label: "Les milieux en France", q: "géographie seconde France milieux métropolitains et ultramarins protection" } ],
quiz: [
        { type: "qcm", q: "Randonneurs et skieurs le connaissent : quel fut le premier parc national français ?", a: ["La Vanoise", "Les Calanques", "La Guadeloupe", "Le Mercantour"], why: "Il a été créé en 1963.", emoji: "🎿" },
        { type: "qcm", q: "Beach tennis et surf animent les plages. Que fait le Conservatoire du littoral ?", a: ["Il acquiert des espaces côtiers pour les protéger", "Il enseigne le surf sur les plages", "Il construit des ports de plaisance", "Il vend des terrains à bâtir"], why: "Il a été créé en 1975.", emoji: "🏖️" },
        { type: "match", q: "Pour jouer au tennis dehors, le climat compte ! Associe chaque lieu à son climat.", pairs: [["Brest", "Océanique"], ["Nice", "Méditerranéen"], ["Guyane", "Équatorial"]], why: "Des milieux contrastés.", emoji: "🎾" },
        { type: "vf", q: "Natura 2000, que traversent parfois des sentiers de VTT, est un réseau européen de sites naturels protégés.", ok: true, why: "Il protège des habitats et des espèces.", emoji: "🚵" },
        { type: "vf", q: "Nouveau parking au club de tennis : l'artificialisation des sols augmente les surfaces naturelles.", ok: false, why: "Elle les réduit (béton, routes, parkings).", emoji: "🚧" },
        { type: "input", q: "En randonnée, on admire la variété des êtres vivants et des milieux. Comment l'appelle-t-on ?", ok: ["biodiversité", "la biodiversité", "biodiversite", "la biodiversite"], why: "Les outre-mer en abritent une grande part.", emoji: "🥾" },
        { type: "qcm", q: "Beach-volleyeurs, attention ! Qu'appelle-t-on recul du trait de côte ?", a: ["L'avancée de la mer sur la terre", "Une plage réservée au beach-volley", "Une carte mal dessinée", "La construction de digues"], why: "Il est dû à l'érosion et à la montée des eaux.", emoji: "🏐" },
        { type: "vf", q: "Les outre-mer, paradis des surfeurs et des plongeurs, abritent une grande partie de la biodiversité française.", ok: true, why: "Une grande part des espèces propres à la France y vit.", emoji: "🤿" }
      ] },

{ id: "2de-geo-demographie", theme: "Territoires, populations et développement : quels défis ?", title: "Populations et trajectoires démographiques", emoji: "👶", art: "stats",
sheet: { hook: "Certains pays manquent d'écoles et de terrains pour leurs jeunes, d'autres adaptent le sport aux seniors. Même planète, défis opposés.",
blocks: [
{ h: "Une population mondiale", t: "Environ **8 milliards** d'humains depuis fin 2022 (ONU). La croissance ralentit. L'**Inde** a dépassé la Chine en 2023." },
{ h: "La transition démographique", t: "Passage d'une natalité et d'une mortalité **élevées** à des taux **faibles**. La mortalité baisse d'abord, puis la natalité : entre les deux, la population croît vite." },
{ h: "Des défis différents", t: "**Vieillissement** (Japon, Europe), forte **jeunesse** (Afrique subsaharienne, comme au Niger). Indicateur de **fécondité** : nombre moyen d'enfants par femme ; environ 2,1 assure le renouvellement." } ],
example: "Accroissement naturel = naissances − décès. S'il y a 40 naissances et 10 décès pour 1 000 habitants, le taux est de 30 pour 1 000.",
keys: ["Environ 8 milliards d'humains", "Transition : mortalité puis natalité baissent", "Seuil de renouvellement : environ 2,1"],
trap: "Une croissance qui ralentit n'est pas une baisse de la population.",
tip: "D'abord on meurt moins, ensuite on fait moins d'enfants." },
videos: [ { label: "La transition démographique", q: "géographie seconde transition démographique trajectoires" } ],
quiz: [
        { type: "input", q: "Raquetteville, pour 1 000 habitants : 40 naissances et 10 décès. Taux d'accroissement naturel (en ‰) ?", ok: ["30", "30 pour mille", "30 ‰"], why: "40 − 10 = 30.", emoji: "🧮", art: "tennis" },
        { type: "qcm", q: "Au tournoi des populations, qui est tête de série n° 1 ? Quel pays est le plus peuplé depuis 2023 ?", a: ["L'Inde", "La Chine", "Les États-Unis", "L'Indonésie"], why: "Selon les estimations de l'ONU.", emoji: "🎾" },
        { type: "order", q: "Un match en quatre sets : remets les étapes de la transition démographique dans l'ordre.", items: ["Natalité et mortalité élevées", "La mortalité baisse", "La natalité baisse", "Natalité et mortalité faibles"], why: "La croissance est forte entre la 2e et la 3e étape.", emoji: "🎾" },
        { type: "vf", q: "Tennis et relève : le seuil de renouvellement des générations est d'environ 2,1 enfants par femme.", ok: true, why: "Dans les pays à faible mortalité.", emoji: "🎾" },
        { type: "vf", q: "Le Japon, hôte des JO de Tokyo, a une population très jeune.", ok: false, why: "C'est l'un des pays les plus âgés.", emoji: "🗼" },
        { type: "qcm", q: "Au vestiaire des démographes : qu'est-ce que l'accroissement naturel ?", a: ["La différence entre naissances et décès", "Le nombre d'immigrés", "La hausse des revenus", "La surface gagnée sur la mer"], why: "Il ne compte pas les migrations.", emoji: "🎽" },
        { type: "match", q: "Écoles, clubs, hôpitaux : associe chaque situation à son défi.", pairs: [["Population âgée", "Financer retraites et soins"], ["Population jeune", "Scolariser et employer"], ["Croissance urbaine", "Loger et équiper les villes"]], why: "Chaque trajectoire a ses défis.", emoji: "🤸" },
        { type: "vf", q: "De quoi remplir bien des stades : la population mondiale a dépassé 8 milliards au début des années 2020.", ok: true, why: "Fin 2022 selon l'ONU.", emoji: "🏟️" }
      ] },

{ id: "2de-geo-developpement", theme: "Territoires, populations et développement : quels défis ?", title: "Développement et inégalités", emoji: "⚖️", art: "scales",
sheet: { hook: "Naître ici ou là change tes chances d'aller à l'école, d'être soigné, d'avoir de l'eau potable… ou de pouvoir faire du sport.",
blocks: [
{ h: "Mesurer", t: "Le **PIB par habitant** mesure la richesse produite. L'**IDH** (entre 0 et 1) combine **santé** (espérance de vie), **éducation** et **revenu**." },
{ h: "Des inégalités", t: "Entre pays et à l'intérieur des pays. Des **pays émergents** (Chine, Inde, Brésil...) rattrapent une partie de leur retard ; les **PMA** restent très pauvres." },
{ h: "Agir", t: "Les 17 **Objectifs de développement durable** (ODD) de l'ONU visent **2030** : pauvreté, faim, école, égalité, climat..." } ],
example: "Deux pays au même revenu moyen peuvent avoir des IDH différents si l'un investit davantage dans l'école et la santé.",
keys: ["IDH : santé, éducation, revenu", "Inégalités à toutes les échelles", "17 ODD pour 2030"],
trap: "Un PIB élevé ne garantit pas que tout le monde vit bien.",
tip: "IDH : santé, savoir, sous." },
videos: [ { label: "IDH et inégalités", q: "géographie seconde développement inégalités IDH" } ],
quiz: [
        { type: "qcm", q: "L'IDH, c'est comme un triathlon à trois épreuves. Que ne mesure-t-il PAS directement ?", a: ["La liberté de la presse", "La santé", "L'éducation", "Le revenu"], why: "Il a trois dimensions.", emoji: "🏊" },
        { type: "input", q: "Pas de 15-30-40 ici : quelle est la valeur maximale de l'IDH ?", ok: ["1"], why: "Plus on s'approche de 1, plus le développement est élevé.", emoji: "🎾" },
        { type: "vf", q: "Le sport peut aider à atteindre les ODD, les objectifs de l'ONU, qui sont au nombre de 17.", ok: true, why: "Ils ont été adoptés en 2015.", emoji: "🎯" },
        { type: "qcm", q: "Loin des courts : en géographie du développement, que signifie PMA ?", a: ["Pays les moins avancés", "Pays du monde arabe", "Plan mondial d'aide", "Pays très avancés"], why: "C'est une catégorie de l'ONU.", emoji: "🌍" },
        { type: "vf", q: "Dans un pays riche, aucune inégalité : chacun y a le même accès aux clubs de tennis.", ok: false, why: "Elles existent entre quartiers, régions, groupes sociaux.", emoji: "🎾" },
        { type: "match", q: "Chacun son tableau de score : associe l'indicateur ou la catégorie à son sens.", pairs: [["PIB par habitant", "Richesse moyenne produite"], ["IDH", "Développement humain"], ["Pays émergent", "Forte croissance et rattrapage"]], why: "Des outils et des catégories.", emoji: "🏆" },
        { type: "qcm", q: "Quatre pays où l'on joue au tennis : lequel est généralement classé parmi les pays émergents ?", a: ["Le Brésil", "La Norvège", "La Suisse", "Le Japon"], why: "Les trois autres sont des pays développés.", emoji: "🎾" },
        { type: "vf", q: "Bien manger et bouger jouent sur l'espérance de vie, qui sert à calculer l'IDH.", ok: true, why: "C'est l'indicateur de santé.", emoji: "🏃" }
      ] },

{ id: "2de-geo-france-population", theme: "Territoires, populations et développement : quels défis ?", title: "La France : dynamiques démographiques et inégalités", emoji: "🏘️", art: "city",
sheet: { hook: "En 2025, pour la première fois depuis la fin de la Seconde Guerre mondiale, la France a compté plus de décès que de naissances.",
blocks: [
{ h: "Une population qui vieillit", t: "- **69,1 millions** d'habitants au 1er janvier 2026 (Insee, provisoire)\n- **22,2 %** ont 65 ans ou plus\n- **1,56** enfant par femme en 2025 : la fécondité baisse\n- Espérance de vie en 2025 : 85,9 ans pour les femmes, 80,3 ans pour les hommes" },
{ h: "Des territoires inégalement attractifs", t: "- Les **métropoles** et leurs couronnes périurbaines concentrent emplois et habitants\n- Les **littoraux** de l'Ouest et du Sud attirent\n- Des espaces de **faible densité** perdent des services (médecins, commerces)" },
{ h: "Des inégalités socio-économiques", t: "- **15,4 %** des habitants de métropole vivaient sous le seuil de pauvreté en 2024 (Insee)\n- La pauvreté est bien plus forte dans les **outre-mer**\n- En ville, elle se concentre dans certains **quartiers**" },
{ h: "Des réponses", t: "**Politique de la ville** (quartiers prioritaires), aides aux **territoires ruraux** et **fonds européens** cherchent à réduire les écarts." } ],
example: "Dans une même métropole, des quartiers très aisés et des quartiers très pauvres peuvent se trouver à quelques stations de métro.",
keys: ["Vieillissement et fécondité en baisse", "Inégalités entre territoires et à l'intérieur des villes", "Des politiques locales, nationales et européennes"],
trap: "Croire que toute la France rurale se vide : beaucoup de campagnes proches des villes gagnent des habitants.",
tip: "Sur un croquis, pense aux deux échelles : la France entière et la métropole avec ses quartiers." },
videos: [ { label: "Démographie et inégalités en France", q: "géographie seconde France dynamiques démographiques inégalités socio-économiques" } ],
quiz: [
        { type: "qcm", q: "Une foule derrière les Bleus ! Au 1er janvier 2026, la population de la France est d'environ :", a: ["69 millions d'habitants", "49 millions d'habitants", "90 millions d'habitants", "120 millions d'habitants"], why: "69,1 millions selon l'Insee (chiffre provisoire).", emoji: "📣" },
        { type: "qcm", q: "Les clubs de tennis suivent la démographie. En 2025, le solde naturel de la France a été :", a: ["négatif : plus de décès que de naissances", "très positif : deux naissances pour un décès", "nul, car il n'y a eu aucune naissance", "impossible à calculer"], why: "Environ 645 000 naissances pour 651 000 décès (chiffres provisoires).", emoji: "🎾" },
        { type: "vf", q: "Au club de tennis comme ailleurs, la population française vieillit.", ok: true, why: "Plus d'une personne sur cinq a 65 ans ou plus.", emoji: "🎾" },
        { type: "input", q: "Pour prévoir les licenciés de demain, on suit naissances moins décès : c'est le solde …", ok: ["naturel", "le solde naturel", "solde naturel"], why: "À ne pas confondre avec le solde migratoire.", emoji: "🧮" },
        { type: "vf", q: "La pauvreté, frein à la pratique sportive, est moins fréquente dans les départements d'outre-mer qu'en métropole.", ok: false, why: "Elle y est nettement plus fréquente.", emoji: "🏝️" },
        { type: "match", q: "Échauffement de vocabulaire : associe le terme à sa définition.", pairs: [["Solde migratoire", "entrées moins sorties du territoire"], ["Indice de fécondité", "nombre moyen d'enfants par femme"], ["Espérance de vie", "durée de vie moyenne attendue"], ["Métropole", "grande ville qui commande son territoire"]], why: "Le vocabulaire de base du thème.", emoji: "🤸" },
        { type: "qcm", q: "Où ouvrir un club de tennis ? Lequel de ces espaces attire particulièrement de nouveaux habitants ?", a: ["Le littoral atlantique", "Les hautes vallées isolées", "La « diagonale » des faibles densités", "Les anciens bassins miniers"], why: "L'Ouest et le Sud, surtout près de la mer, sont attractifs.", emoji: "🌊" },
        { type: "order", q: "Du tournoi de tennis de quartier à l'Europe : range ces territoires du plus petit au plus grand.", items: ["Le quartier", "La métropole", "La France", "L'Union européenne"], why: "Les inégalités s'observent et se traitent à chacune de ces échelles.", emoji: "🎾" }
      ] },

{ id: "2de-geo-migrations", theme: "Des mobilités généralisées", title: "Les migrations internationales", emoji: "🛫", art: "network",
sheet: { hook: "Derrière une flèche sur une carte, des milliers de vies, de projets et parfois de dangers.",
blocks: [
{ h: "Une mobilité généralisée", t: "Environ **300 millions** de migrants internationaux (ONU, 2024). Flux **Sud-Nord** et **Sud-Sud**, mais aussi Nord-Nord." },
{ h: "Des causes multiples", t: "Économiques, familiales, études, conflits, climat. La plupart des réfugiés sont accueillis dans des **pays voisins** du leur." },
{ h: "Des effets", t: "**Remises** vers les pays de départ, **fuite des cerveaux** mais aussi retour de compétences, **diasporas**, politiques de contrôle aux frontières." } ],
example: "Pour certains pays, l'argent envoyé par les émigrés pèse plus d'un cinquième du PIB (le Népal ou le Liban, selon les années).",
keys: ["Environ 300 millions de migrants", "Réfugiés surtout dans les pays voisins", "Remises et diasporas"],
trap: "La majorité des migrations ne vont pas d'Afrique vers l'Europe.",
tip: "Diaspora : une communauté dispersée mais reliée." },
videos: [ { label: "Les migrations internationales", q: "géographie seconde migrations internationales" } ],
quiz: [
        { type: "qcm", q: "Au tennis, la diaspora d'un pays vient encourager son joueur. Qu'est-ce qu'une diaspora ?", a: ["Une communauté dispersée hors de son pays d'origine et restée liée", "Une maladie", "Un passeport", "Une frontière"], why: "Les liens restent forts.", emoji: "🎾" },
        { type: "vf", q: "La plupart des réfugiés vivent dans un pays voisin du leur.", ok: true, why: "C'est le cas de la grande majorité, selon le HCR." },
        { type: "input", q: "Inès, joueuse de tennis installée à l'étranger, envoie de l'argent à ses proches. Ce sont les ...", ok: ["remises", "les remises", "des remises", "transferts de fonds", "les transferts de fonds", "des transferts de fonds", "transfert de fonds", "remises migratoires"], why: "Une ressource majeure pour certains pays.", emoji: "💸" },
        { type: "qcm", q: "Des joueurs de tennis s'installent à l'étranger, des chercheurs aussi : qu'est-ce que la fuite des cerveaux ?", a: ["Le départ de personnes très qualifiées", "Une opération médicale", "Une panne informatique", "Le retour des étudiants"], why: "Le pays de départ perd des compétences.", emoji: "🎾" },
        { type: "vf", q: "Joueurs de tennis ou maçons, personne ne migre d'un pays du Sud vers un autre.", ok: false, why: "Les flux Sud-Sud sont très importants.", emoji: "🎾" },
        { type: "match", q: "Associe.", pairs: [["Réfugié", "Protection internationale"], ["Demandeur d'asile", "Attend la décision"], ["Étudiant étranger", "Mobilité pour se former"]], why: "Des statuts différents." },
        { type: "qcm", q: "Quel texte de 1951 définit le statut de réfugié ?", a: ["La Convention de Genève", "Le traité de Rome", "La Charte d'Athènes", "Les accords d'Évian"], why: "C'est le texte de référence." },
        { type: "vf", q: "Malgré tant de sportifs expatriés, les migrants internationaux sont moins de 5 % de la population mondiale.", ok: true, why: "Moins de 4 % environ.", emoji: "🎾" }
      ] },

{ id: "2de-geo-tourisme", theme: "Des mobilités généralisées", title: "Les mobilités touristiques internationales", emoji: "📸", art: "earth",
sheet: { hook: "La même photo « seul au monde » au sommet d'une rando est parfois prise après 40 minutes de file d'attente.",
blocks: [
{ h: "Un essor spectaculaire", t: "D'environ 25 millions d'arrivées internationales en 1950 à environ **1,5 milliard** en 2019 (ONU Tourisme)." },
{ h: "Pourquoi ?", t: "Hausse du niveau de vie, **congés payés**, avion moins cher, internet. Les flux restent concentrés entre pays riches, avec une part croissante venue d'**Asie**." },
{ h: "Durabilité", t: "Émissions de CO₂, pression sur les ressources, locations saisonnières qui font monter les loyers. Réponses : quotas, taxes, **écotourisme**." } ],
example: "Le Bhoutan fait payer aux visiteurs, randonneurs compris, une redevance journalière : moins de monde, mais plus de recettes par visiteur.",
keys: ["Environ 1,5 milliard d'arrivées en 2019", "Flux inégaux", "Concilier économie et environnement"],
trap: "Le tourisme intérieur (dans son propre pays) est bien plus massif que l'international.",
tip: "1950 : 25 millions ; 2019 : 60 fois plus." },
videos: [ { label: "Le tourisme mondialisé", q: "géographie seconde mobilités touristiques internationales" } ],
quiz: [
        { type: "qcm", q: "Supporters compris, combien d'arrivées de touristes internationaux environ en 2019 ?", a: ["1,5 milliard", "25 millions", "150 millions", "8 milliards"], why: "Un record avant la pandémie.", emoji: "🛬" },
        { type: "vf", q: "L'avion à bas prix, pratique pour suivre un tournoi de tennis, a favorisé l'essor du tourisme.", ok: true, why: "Les longues distances coûtent moins cher.", emoji: "🎾" },
        { type: "vf", q: "Aller à Melbourne voir l'Open d'Australie est à la portée de tous : le tourisme international touche tout le monde.", ok: false, why: "Il reste surtout réservé aux personnes les plus aisées.", emoji: "🎾" },
        { type: "input", q: "Randonnée, kayak et respect de la nature : ce tourisme s'appelle l' ...", ok: ["écotourisme", "ecotourisme", "l'écotourisme", "l'ecotourisme", "éco-tourisme", "l'éco-tourisme"], why: "Il cherche à limiter son impact.", emoji: "🛶" },
        { type: "qcm", q: "L'équipe de tennis de Tom prend l'avion. Quel gaz des transports contribue au changement climatique ?", a: ["Le CO₂", "L'oxygène", "L'azote", "L'hélium"], why: "C'est un gaz à effet de serre.", emoji: "✈️" },
        { type: "match", q: "Un village de montagne accueille randonneurs et skieurs. Associe chaque outil à son but.", pairs: [["Quota", "Limiter le nombre de visiteurs"], ["Taxe de séjour", "Financer les équipements"], ["Écotourisme", "Préserver la nature"]], why: "Des outils de régulation.", emoji: "⛷️" },
        { type: "qcm", q: "Dans les tribunes des grands tournois de tennis, on vient de partout. Quelle région émet de plus en plus de touristes ?", a: ["L'Asie", "L'Antarctique", "Le Groenland", "Le Sahara"], why: "Avec la hausse des classes moyennes.", emoji: "🎾" },
        { type: "vf", q: "Priorité au match à domicile : le tourisme intérieur est plus important que le tourisme international.", ok: true, why: "En nombre de voyages, largement.", emoji: "🏠" }
      ] },

{ id: "2de-geo-france-mobilites", theme: "Des mobilités généralisées", title: "La France : mobilités, transports et aménagement", emoji: "🚄", art: "globe",
sheet: { hook: "Bus, vélo, TGV ou voiture jusqu'au stade : en France, tout le monde bouge, mais pas avec les mêmes moyens.",
blocks: [
{ h: "Des mobilités variées", t: "- **Quotidiennes** : domicile-travail, études, courses\n- **Saisonnières** : vacances, tourisme\n- **Résidentielles** : déménagements\n- Elles concernent la métropole comme les **outre-mer**, très dépendants de l'avion et du bateau pour leurs liaisons lointaines" },
{ h: "Les réseaux", t: "- La voiture domine : les véhicules particuliers assurent **82 %** du transport intérieur de voyageurs (2025, SDES)\n- **TGV** : première ligne Paris-Lyon en 1981, un réseau organisé en **étoile** autour de Paris\n- Grands ports : Marseille-Fos, Le Havre, Dunkerque ; premier aéroport : Paris-Charles-de-Gaulle" },
{ h: "Des enjeux d'aménagement", t: "- **Désenclaver** les territoires mal reliés\n- Réduire la **congestion** des métropoles (ex. : le Grand Paris Express, métro automatique)\n- **Décarboner** : train, transports en commun, vélo, covoiturage" } ],
example: "Dans une couronne périurbaine sans gare, la voiture est souvent indispensable, même pour aller au club : quand le carburant augmente, le budget des ménages trinque.",
keys: ["Mobilités quotidiennes, saisonnières, résidentielles", "La voiture reste largement dominante", "Aménager : relier, désengorger, réduire les émissions"],
trap: "Croire que le TGV dessert tous les territoires de la même façon : certains restent loin d'une gare.",
tip: "Sur un croquis : l'étoile autour de Paris, les grands ports et aéroports, puis les espaces mal reliés." },
videos: [ { label: "Transports et mobilités en France", q: "géographie seconde France mobilités transports aménagement" } ],
quiz: [
        { type: "qcm", q: "Matchs ou travail : en France, quel mode assure le plus de kilomètres parcourus par les voyageurs ?", a: ["la voiture", "le train", "l'avion", "le vélo"], why: "Les véhicules particuliers : 82 % en 2025 (transport intérieur, SDES).", emoji: "🚗" },
        { type: "qcm", q: "En route pour un tournoi de tennis ! La première ligne à grande vitesse française (1981) relie Paris à :", a: ["Lyon", "Marseille", "Lille", "Bordeaux"], why: "Marseille, Lille et Bordeaux ont été desservies par des lignes à grande vitesse plus tard.", emoji: "🎾" },
        { type: "vf", q: "Direction Roland-Garros ! Le réseau à grande vitesse français est organisé en étoile autour de Paris.", ok: true, why: "La plupart des lignes partent de la capitale.", emoji: "🎾" },
        { type: "vf", q: "Yanis va chaque jour au lycée avec son sac de tennis : c'est une mobilité saisonnière.", ok: false, why: "C'est une mobilité quotidienne.", emoji: "🎒" },
        { type: "input", q: "Un club isolé veut rejoindre les tournois. Quel verbe signifie « relier un territoire aux grands axes » ?", ok: ["désenclaver", "desenclaver"], why: "Il s'agit de mettre fin à l'enclavement.", emoji: "🛣️" },
        { type: "match", q: "Joueurs, supporters et raquettes de tennis passent par là : associe chaque lieu à son rôle.", pairs: [["Marseille-Fos", "grand port méditerranéen"], ["Paris-Charles-de-Gaulle", "premier aéroport français"], ["Grand Paris Express", "métro automatique autour de Paris"], ["Le Havre", "grand port sur la Manche"]], why: "Des nœuds et des réseaux à placer sur ta carte.", emoji: "🎾" },
        { type: "qcm", q: "Pour aller à l'entraînement tout près, quelle solution émet le moins de CO₂ ?", a: ["le vélo", "la voiture avec une seule personne", "la voiture avec deux personnes", "le scooter à essence"], why: "Le vélo ne brûle pas de carburant, et il échauffe !", emoji: "🚲" },
        { type: "order", q: "Des lignes pour aller voir des matchs : range leur mise en service, de la plus ancienne à la plus récente.", items: ["Ligne à grande vitesse Paris-Lyon", "Tunnel sous la Manche", "Ligne à grande vitesse jusqu'à Marseille", "Ligne à grande vitesse jusqu'à Bordeaux"], why: "1981, 1994, 2001 puis 2017.", emoji: "🗓️" }
      ] },

{ id: "2de-geo-afrique-australe", theme: "L'Afrique australe : un espace en profonde mutation", title: "L'Afrique australe entre atouts et inégalités", emoji: "🦓", art: "globe",
sheet: { hook: "L'Afrique du Sud a accueilli le Mondial de foot 2010 : derrière la fête, une région riche en ressources et marquée par de fortes inégalités.",
blocks: [
{ h: "Des milieux et des ressources", t: "Déserts (**Namib**, **Kalahari**), savanes, fleuve **Zambèze**. Or, platine, diamants, charbon, cuivre." },
{ h: "Une région inégale", t: "L'**Afrique du Sud** domine (**Johannesburg**, Le Cap, Durban). L'héritage de l'**apartheid** (aboli au début des années 1990 ; Mandela président en **1994**) marque encore les villes." },
{ h: "Intégration et défis", t: "La **SADC** organise la coopération. Défis : pauvreté, santé (VIH), eau, sécheresses, croissance urbaine." } ],
example: "Au Botswana, les revenus des diamants ont financé routes et écoles ; l'économie cherche à se diversifier.",
keys: ["Afrique du Sud : puissance régionale", "Héritage de l'apartheid", "SADC"],
trap: "L'Afrique australe (la région) n'est pas l'Afrique du Sud (un pays).",
tip: "Austral = au sud, comme les aurores australes." },
videos: [ { label: "L'Afrique australe", q: "géographie seconde Afrique australe un espace en profonde mutation" } ],
quiz: [
        { type: "qcm", q: "Tête de série n° 1 de l'Afrique australe : quelle est la puissance économique dominante ?", a: ["L'Afrique du Sud", "Le Malawi", "Le Lesotho", "La Namibie"], why: "Industrie, finance, ports.", emoji: "🎾" },
        { type: "input", q: "Qui devient président de l'Afrique du Sud en 1994, puis remet la coupe du monde de rugby en 1995 ? (nom)", ok: ["Mandela", "Nelson Mandela"], why: "Il a été libéré en 1990 après 27 ans de prison.", emoji: "🏉" },
        { type: "qcm", q: "L'apartheid a valu à l'Afrique du Sud d'être écartée des Jeux olympiques. Qu'était-ce ?", a: ["Un système de ségrégation raciale", "Une région désertique", "Un traité commercial", "Une organisation régionale"], why: "Il séparait les populations selon leur couleur.", emoji: "🤝" },
        { type: "vf", q: "Amateurs de rafting : les chutes Victoria sont sur le Zambèze.", ok: true, why: "Entre la Zambie et le Zimbabwe.", emoji: "🚣" },
        { type: "match", q: "Avant un raid aventure, associe chaque nom à sa nature.", pairs: [["Kalahari", "Désert"], ["Zambèze", "Fleuve"], ["SADC", "Organisation régionale"]], why: "Des repères géographiques.", emoji: "🧭" },
        { type: "vf", q: "L'apartheid a disparu sans laisser d'inégalités dans les villes.", ok: false, why: "Les townships restent marqués." },
        { type: "qcm", q: "Au base-ball, on joue sur un « diamant ». Quel pays de la région est célèbre pour ses vrais diamants ?", a: ["Le Botswana", "L'Islande", "Le Sénégal", "La Tunisie"], why: "L'un des grands producteurs mondiaux.", emoji: "💎" },
        { type: "qcm", q: "Près de Soweto s'est jouée la finale du Mondial de foot 2010. Qu'est-ce qu'un township en Afrique du Sud ?", a: ["Un quartier où l'apartheid cantonnait les populations non blanches", "Un parc animalier", "Une mine d'or", "Un port"], why: "Soweto en est un exemple.", emoji: "🏘️" }
      ] }
]});
