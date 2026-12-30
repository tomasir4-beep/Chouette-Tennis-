REV.add({
  level: "4e",
  subject: "arts",
  chapters: [
    {
      id: "4e-arts-representation",
      title: "Représenter l'espace : la perspective",
      theme: "Arts plastiques",
      emoji: "📐",
      art: "palette",
      sheet: {
        hook: "Comment faire tenir la ligne droite d'un 100 mètres sur une feuille A4 ? Avec un petit point et des lignes bien malines.",
        blocks: [
          { h: "La perspective", t: "La **perspective linéaire** donne une illusion de profondeur : les lignes parallèles qui s'éloignent se rejoignent au **point de fuite**, sur la **ligne d'horizon**." },
          { h: "Autres astuces", t: "- ce qui est loin paraît **plus petit**\n- un objet **en cache** un autre\n- au loin, les couleurs pâlissent et bleuissent (**perspective atmosphérique**)" },
          { h: "Les plans et le cadrage", t: "**Premier plan**, second plan, **arrière-plan**. Plongée : vu d'en haut ; contre-plongée : vu d'en bas." }
        ],
        example: "Sur un court vu de derrière, les lignes de côté semblent se rapprocher : prolongées, elles se rejoignent au point de fuite.",
        keys: ["Point de fuite sur la ligne d'horizon", "Loin = petit et pâle", "Contre-plongée = vu d'en bas"],
        trap: "Confondre plongée et contre-plongée.",
        tip: "Plongée : tu plonges d'en haut !"
      },
      videos: [{ label: "La perspective en dessin", q: "apprendre la perspective point de fuite arts plastiques collège" }],
      quiz: [
        { type: "qcm", q: "Tu dessines un court de tennis en profondeur : les lignes fuyantes se rejoignent au…", a: ["point de fuite", "premier plan", "cadre", "centre de gravité"], why: "C'est la base de la perspective.", emoji: "📍" },
        { type: "qcm", q: "Une photo de smash prise d'en bas, en regardant vers le haut : c'est une…", a: ["contre-plongée", "plongée", "vue de profil", "vue de dessus"], why: "Elle rend le sujet imposant.", emoji: "📸" },
        { type: "vf", q: "Vu depuis un bout du court, le joueur le plus éloigné paraît plus petit que le plus proche.", ok: true, why: "Effet de profondeur.", emoji: "🎾", art: "tennis" },
        { type: "vf", q: "Pendant une étape à vélo en montagne, les sommets lointains ont des couleurs plus vives que les proches.", ok: false, why: "Elles pâlissent et bleuissent.", emoji: "🚴" },
        { type: "input", q: "Pour dessiner un stade : comment s'appelle la ligne à hauteur des yeux de l'observateur ? (ligne d'…)", ok: ["horizon", "ligne d'horizon", "d'horizon", "la ligne d'horizon", "l'horizon"], why: "La ligne d'horizon.", emoji: "👀" },
        { type: "match", q: "Tu filmes un match de tennis : associe.", pairs: [["premier plan", "le plus proche"], ["arrière-plan", "le plus lointain"], ["plongée", "vu d'en haut"], ["contre-plongée", "vu d'en bas"]], why: "Vocabulaire de l'image.", emoji: "🎥" },
        { type: "qcm", q: "Avant de monter au filet, révise : la perspective linéaire est théorisée surtout à…", a: ["la Renaissance", "la Préhistoire", "l'époque de la photo couleur", "le XXIe siècle"], why: "En Italie, au XVe siècle.", emoji: "🏛️" },
        { type: "order", q: "Étapes pour dessiner un court de tennis en perspective.", items: ["tracer la ligne d'horizon", "placer le point de fuite", "tirer les lignes fuyantes", "ajouter le filet et les détails"], why: "Du squelette aux détails.", emoji: "✏️" }
      ]
    },
    {
      id: "4e-arts-matiere",
      title: "La matière fait l'œuvre",
      theme: "Arts plastiques",
      emoji: "🐂",
      art: "palette",
      sheet: {
        hook: "Une selle et un guidon de vélo… et Picasso en fait une tête de taureau. Ton grenier cache peut-être des chefs-d'œuvre !",
        blocks: [
          { h: "La matérialité", t: "C'est tout ce dont l'œuvre est faite : **matériaux**, **support**, **outils**, **gestes**. Une surface peut être lisse, rugueuse, brillante ou couverte d'**empâtements** (peinture épaisse)." },
          { h: "Quand l'objet devient œuvre", t: "- **Picasso**, « Tête de taureau » (1942) : une selle + un guidon\n- **Meret Oppenheim**, « Le Déjeuner en fourrure » (1936) : une tasse couverte de fourrure" },
          { h: "Des gestes", t: "- **modeler** : façonner une matière molle\n- **tailler** : enlever de la matière\n- **assembler**, **accumuler** (Arman), **compresser** (César)" }
        ],
        example: "Le sculpteur César compresse des voitures en blocs ; c'est aussi lui qui a créé le trophée des César du cinéma.",
        keys: ["Matérialité : matériaux, support, gestes", "Modeler (façonner) ≠ tailler (enlever)", "Assemblage : réunir des objets"],
        trap: "Un objet ordinaire ne devient pas une œuvre tout seul : le choix, la transformation et la présentation de l'artiste comptent.",
        tip: "Modeler : les mains dans la terre. Tailler : on retire ce qui est en trop."
      },
      videos: [{ label: "L'objet devient œuvre", q: "détournement d'objet en art Picasso tête de taureau assemblage collège" }],
      quiz: [
        { type: "qcm", q: "Avec quoi Picasso a-t-il réalisé sa célèbre « Tête de taureau » ?", a: ["une selle et un guidon de vélo", "des boîtes de conserve", "de vraies cornes", "des pinceaux cassés"], why: "Un assemblage de 1942 : le vélo devient taureau.", emoji: "🚲" },
        { type: "qcm", q: "Pause goûter au club de tennis : de quoi Meret Oppenheim a-t-elle recouvert tasse, soucoupe et cuillère ?", a: ["de fourrure", "d'or", "de sable", "de plumes"], why: "Un objet familier devient troublant.", emoji: "☕" },
        { type: "vf", q: "Modeler un judoka en argile, c'est façonner une matière molle.", ok: true, why: "On peut ajouter et déformer la matière.", emoji: "🥋" },
        { type: "vf", q: "Tailler la statue d'une joueuse de tennis dans le marbre, c'est ajouter de la matière.", ok: false, why: "Tailler, c'est enlever.", emoji: "⛏️" },
        { type: "match", q: "Les artistes de l'objet forment une belle équipe : associe chacun à sa démarche.", pairs: [["César", "compressions"], ["Arman", "accumulations"], ["Picasso", "selle et guidon"], ["Oppenheim", "tasse en fourrure"]], why: "Quatre façons de transformer l'objet.", emoji: "🧩" },
        { type: "input", q: "Réunir une raquette, un filet et des balles en une œuvre en volume : quelle est cette technique ?", ok: ["assemblage", "un assemblage", "l'assemblage"], why: "L'assemblage, cousin en 3D du collage.", emoji: "🎾", art: "tennis" },
        { type: "qcm", q: "En 1952, Nicolas de Staël peint des footballeurs en empâtement. On reconnaît cette technique à…", a: ["ses couches épaisses", "sa surface parfaitement lisse", "l'absence de couleur", "son format minuscule"], why: "La matière accroche la lumière.", emoji: "🖌️" },
        { type: "order", q: "Devant une copie en marbre du Discobole (un lanceur de disque) : remets l'analyse de sa matérialité en ordre.", items: ["observer les matériaux", "en déduire les gestes et les outils", "décrire les effets de ces gestes", "interpréter ces effets"], why: "D'abord voir, ensuite comprendre.", emoji: "🔍" }
      ]
    },
    {
      id: "4e-arts-musique",
      title: "Les paramètres du son et les instruments",
      theme: "Éducation musicale",
      emoji: "🎵",
      art: "music",
      sheet: {
        hook: "Quand tu montes le volume de ta playlist d'échauffement, que changes-tu vraiment ? Spoiler : pas la hauteur.",
        blocks: [
          { h: "Les 4 paramètres", t: "- **hauteur** : grave / aigu\n- **intensité** : fort / faible\n- **durée** : long / court\n- **timbre** : la « couleur » du son, qui distingue deux instruments" },
          { h: "Familles d'instruments", t: "- **cordes** (violon, guitare, piano à cordes frappées)\n- **vents** : bois (flûte, clarinette, saxophone) et cuivres (trompette, trombone)\n- **percussions** (tambour, xylophone)" },
          { h: "Le vocabulaire italien", t: "**piano** = doux ; **forte** = fort ; **crescendo** = de plus en plus fort.\nTempo : **adagio** lent, **allegro** rapide." }
        ],
        example: "Le « Boléro » de Ravel (1928), sur lequel les patineurs Torvill et Dean ont brillé en 1984, répète le même thème en changeant d'instruments, dans un immense crescendo.",
        keys: ["Hauteur, intensité, durée, timbre", "Saxophone = famille des bois", "Crescendo = de plus en plus fort"],
        trap: "Le saxophone est en métal mais appartient aux bois (il a une anche).",
        tip: "HIDT : « Hé, Ici Des Tubes »."
      },
      videos: [{ label: "Les familles d'instruments", q: "Lumni familles d'instruments de l'orchestre" }, { label: "Écouter le Boléro", q: "Ravel Boléro orchestre explication pour collégiens" }],
      quiz: [
        { type: "qcm", q: "Avant la finale de tennis, une flûte et un violon jouent la même note aussi fort. Qu'est-ce qui les distingue ?", a: ["le timbre", "la hauteur", "l'intensité", "la durée"], why: "Le timbre, c'est la couleur du son.", emoji: "🎻" },
        { type: "qcm", q: "La joueuse pousse un cri très aigu au service. Grave et aigu concernent…", a: ["la hauteur", "l'intensité", "la durée", "le timbre"], why: "La hauteur du son.", emoji: "🎼" },
        { type: "vf", q: "Dans la fanfare du stade, le saxophone fait partie de la famille des bois.", ok: true, why: "À cause de son anche.", emoji: "🎷" },
        { type: "vf", q: "Silence avant le service ! En musique, la nuance « piano » signifie jouer très vite.", ok: false, why: "Cela signifie doux.", emoji: "🤫" },
        { type: "match", q: "L'orchestre d'une cérémonie olympique : associe l'instrument à sa famille.", pairs: [["violon", "cordes"], ["trompette", "cuivres"], ["clarinette", "bois"], ["timbale", "percussions"]], why: "Les quatre grandes familles.", emoji: "🧩" },
        { type: "input", q: "La clameur enfle autour du court : « de plus en plus fort » se dit en italien…", ok: ["crescendo"], why: "Crescendo.", emoji: "📈" },
        { type: "order", q: "On accélère comme à l'entraînement : range ces tempos du plus lent au plus rapide.", items: ["adagio", "andante", "allegro", "presto"], why: "Lent, allant, rapide, très rapide.", emoji: "🏃" },
        { type: "qcm", q: "Aux JO d'hiver de 1984, des patineurs dansent sur le « Boléro ». Qui l'a composé ?", a: ["Ravel", "Mozart", "Vivaldi", "Beethoven"], why: "Maurice Ravel, 1928.", emoji: "⛸️" }
      ]
    },
    {
      id: "4e-arts-renaissance",
      title: "La Renaissance artistique",
      theme: "Histoire des arts",
      emoji: "🖼️",
      art: "temple",
      sheet: {
        hook: "La Joconde te suit du regard depuis plus de 500 ans : aucun gardien de but ne reste concentré aussi longtemps !",
        blocks: [
          { h: "Quand et où ?", t: "XVe-XVIe siècles, d'abord en **Italie** (Florence, Rome, Venise). Les artistes redécouvrent l'**Antiquité**." },
          { h: "Les grands noms", t: "- **Léonard de Vinci** : La Joconde, La Cène\n- **Michel-Ange** : David, plafond de la chapelle Sixtine\n- **Raphaël** : L'École d'Athènes" },
          { h: "Du nouveau", t: "**Perspective**, étude de l'anatomie, **humanisme**, mécènes (les Médicis). En France, **François Ier** invite Léonard ; château de **Chambord**." }
        ],
        example: "Michel-Ange peint le plafond de la chapelle Sixtine de 1508 à 1512, perché sur un échafaudage : un vrai marathon !",
        keys: ["Italie, XVe-XVIe", "Léonard, Michel-Ange, Raphaël", "Retour à l'Antiquité, perspective, humanisme"],
        trap: "La Joconde n'est pas de Michel-Ange mais de Léonard de Vinci.",
        tip: "Les Tortues Ninja t'aident : Leonardo, Michelangelo, Raphael, Donatello."
      },
      videos: [{ label: "La Renaissance", q: "Lumni la Renaissance artistique Léonard de Vinci Michel-Ange" }],
      quiz: [
        { type: "qcm", q: "Balle de match culture : qui a peint La Joconde ?", a: ["Léonard de Vinci", "Michel-Ange", "Raphaël", "Monet"], why: "Commencée vers 1503.", emoji: "🙂" },
        { type: "qcm", q: "Premier service de la Renaissance artistique : dans quel pays est-elle née ?", a: ["l'Italie", "l'Angleterre", "la Russie", "l'Égypte"], why: "Florence surtout.", emoji: "🇮🇹" },
        { type: "match", q: "Le Grand Chelem des chefs-d'œuvre : associe artiste et œuvre.", pairs: [["Léonard de Vinci", "La Cène"], ["Michel-Ange", "David"], ["Raphaël", "L'École d'Athènes"], ["Botticelli", "La Naissance de Vénus"]], why: "Quatre chefs-d'œuvre.", emoji: "🏆" },
        { type: "vf", q: "Comme un joueur qui étudie les champions d'avant, les artistes de la Renaissance s'inspirent de l'Antiquité.", ok: true, why: "C'est le principe de la « renaissance ».", emoji: "🏺" },
        { type: "input", q: "À la Renaissance, la cour de France adore la paume, ancêtre du tennis. Quel roi fait venir Léonard de Vinci ?", ok: ["François Ier", "Francois Ier", "François 1er", "Francois 1er", "François premier", "Francois premier", "François I", "Francois I", "François 1", "Francois 1"], why: "François Ier, à Amboise.", emoji: "👑" },
        { type: "vf", q: "Après Roland-Garros, tu peux filer voir la chapelle Sixtine : elle se trouve à Paris.", ok: false, why: "Elle est au Vatican, à Rome.", emoji: "⛪" },
        { type: "qcm", q: "Côté coulisses, loin du court : à la Renaissance, un mécène est…", a: ["une personne qui finance les artistes", "un apprenti peintre", "un type de pinceau", "un critique fâché"], why: "Un peu comme un sponsor : les Médicis, par exemple.", emoji: "💰" },
        { type: "order", q: "Relais à travers les siècles : remets dans l'ordre chronologique.", items: ["grottes de Lascaux", "temples grecs", "cathédrales gothiques", "La Joconde"], why: "Préhistoire, Antiquité, Moyen Âge, Renaissance.", emoji: "📅" }
      ]
    },
    {
      id: "4e-arts-lumieres",
      title: "Lumières, révolutions, romantisme",
      theme: "Histoire des arts",
      emoji: "🗽",
      art: "revolution",
      sheet: {
        hook: "En 1789, des députés prêtent serment dans une salle de jeu de paume, l'ancêtre du tennis. David a dessiné la scène : l'art raconte l'Histoire !",
        blocks: [
          { h: "Néoclassicisme", t: "Retour à l'**Antiquité**, dessin net, héros exemplaires. **David** : « Le Serment des Horaces » (1784), « La Mort de Marat » (1793)." },
          { h: "Romantisme", t: "Place aux **émotions**, au mouvement et à la couleur. **Géricault** : « Le Radeau de la Méduse » (1819). **Delacroix** : « La Liberté guidant le peuple » (1830)." },
          { h: "Partager le savoir", t: "**Diderot** et **d'Alembert** dirigent l'**Encyclopédie**. En **1793**, le **Louvre** ouvre au public comme musée." }
        ],
        example: "Dans « La Liberté guidant le peuple », la femme au drapeau tricolore est une allégorie : elle représente une idée.",
        keys: ["David : néoclassicisme", "Géricault, Delacroix : romantisme", "1793 : le Louvre devient un musée"],
        trap: "« La Liberté guidant le peuple » célèbre la révolution de **1830**, pas celle de 1789.",
        tip: "Néoclassique : calme et net. Romantique : ça bouge et ça vibre."
      },
      videos: [{ label: "La Liberté guidant le peuple", q: "Lumni Delacroix La Liberté guidant le peuple analyse" }, { label: "Néoclassicisme et romantisme", q: "néoclassicisme et romantisme différences histoire des arts" }],
      quiz: [
        { type: "qcm", q: "Qui a peint « La Liberté guidant le peuple » ?", a: ["Delacroix", "David", "Géricault", "Monet"], why: "Eugène Delacroix, en 1830.", emoji: "🎨" },
        { type: "qcm", q: "« La Liberté guidant le peuple » : quel événement ce tableau célèbre-t-il ?", a: ["la révolution de juillet 1830", "la prise de la Bastille en 1789", "le sacre de Napoléon", "l'armistice de 1918"], why: "Les « Trois Glorieuses ».", emoji: "⚔️" },
        { type: "vf", q: "David, qui a dessiné le Serment du Jeu de paume, est un grand peintre néoclassique.", ok: true, why: "Il peint aussi « Le Sacre de Napoléon ».", emoji: "🎾" },
        { type: "vf", q: "Le romantisme, tel un joueur de tennis impassible, refuse l'émotion.", ok: false, why: "Au contraire, il la met au premier plan.", emoji: "💔" },
        { type: "input", q: "Avant même les premiers Jeux modernes (1896), le Louvre devient un musée. En quelle année ?", ok: ["1793"], why: "Pendant la Révolution.", emoji: "🏛️" },
        { type: "match", q: "Associe le nom à l'œuvre.", pairs: [["David", "La Mort de Marat"], ["Géricault", "Le Radeau de la Méduse"], ["Delacroix", "La Liberté guidant le peuple"], ["Diderot", "l'Encyclopédie"]], why: "Des repères de 1750 à 1850.", emoji: "🧩" },
        { type: "order", q: "Ordre chronologique.", items: ["Le Serment des Horaces", "La Mort de Marat", "Le Radeau de la Méduse", "La Liberté guidant le peuple"], why: "1784, 1793, 1819, 1830.", emoji: "📅" },
        { type: "qcm", q: "Au tennis, on imite les champions ; le néoclassicisme, lui, s'inspire surtout de…", a: ["l'Antiquité grecque et romaine", "l'art abstrait", "la Préhistoire", "la bande dessinée"], why: "D'où les toges, les colonnes et les serments.", emoji: "🏺" }
      ]
    }
  ]
});

REV.add({
  level: "3e",
  subject: "arts",
  chapters: [
    {
      id: "3e-arts-espace",
      title: "L'œuvre, l'espace et le spectateur",
      theme: "Arts plastiques",
      emoji: "🚶",
      art: "palette",
      sheet: {
        hook: "Certaines œuvres se vivent comme un terrain de jeu : on tourne autour, on entre dedans, on marche dessus !",
        blocks: [
          { h: "Des formes variées", t: "- **sculpture** : volume, on peut en faire le tour\n- **installation** : éléments organisés dans un espace\n- **land art** : œuvre dans et avec la nature\n- **performance** : action en direct de l'artiste" },
          { h: "In situ", t: "Une œuvre **in situ** est conçue pour un lieu précis. Ex. : les colonnes de **Daniel Buren** au Palais-Royal (1986)." },
          { h: "Le spectateur", t: "Il se déplace, choisit son point de vue, parfois **participe**. L'échelle change tout : miniature ou monumental." }
        ],
        example: "« Spiral Jetty » (1970) de Robert Smithson : une immense spirale de pierres dans un lac salé, typique du land art.",
        keys: ["Installation = occupe un espace", "In situ = pensé pour le lieu", "Land art = avec la nature"],
        trap: "Une performance n'est pas un objet : souvent, il n'en reste que des photos ou des vidéos.",
        tip: "In situ : « ici et pas ailleurs »."
      },
      videos: [{ label: "Installation et in situ", q: "art contemporain installation in situ land art expliqué collège" }],
      quiz: [
        { type: "qcm", q: "Une fresque peinte exprès pour le mur du club de tennis est dite…", a: ["in situ", "in extremis", "abstraite", "miniature"], why: "In situ : sur place.", emoji: "📍" },
        { type: "qcm", q: "Avant de reprendre ton footing : qui a créé les colonnes du Palais-Royal à Paris ?", a: ["Daniel Buren", "Rodin", "Picasso", "Monet"], why: "« Les Deux Plateaux », 1986.", emoji: "🦓" },
        { type: "vf", q: "Comme le trail, le land art se vit dehors : il utilise le paysage comme support et matériau.", ok: true, why: "La nature devient atelier.", emoji: "🏞️" },
        { type: "vf", q: "En art (pas au tennis !), une « performance » est un tableau peint à l'huile.", ok: false, why: "C'est une action réalisée en direct.", emoji: "🎪" },
        { type: "match", q: "Comme quatre coups au tennis, quatre façons d'occuper l'espace : associe.", pairs: [["sculpture", "volume autour duquel on tourne"], ["installation", "éléments agencés dans un espace"], ["land art", "œuvre dans la nature"], ["performance", "action en direct"]], why: "Chacune occupe l'espace à sa manière.", emoji: "🎾" },
        { type: "input", q: "Une sculpture de raquette haute de 10 m, visible de loin : en arts, on la dit…", ok: ["monumentale", "monumental"], why: "Question d'échelle.", emoji: "🗽", art: "tennis" },
        { type: "qcm", q: "« Le Penseur », aux muscles d'athlète, est une sculpture de…", a: ["Rodin", "Buren", "Duchamp", "Kandinsky"], why: "Auguste Rodin.", emoji: "🤔" },
        { type: "qcm", q: "Fini les gradins du court : dans une œuvre participative, le spectateur…", a: ["agit sur l'œuvre ou y prend part", "doit fermer les yeux", "reste hors du musée", "signe à la place de l'artiste"], why: "Il devient acteur.", emoji: "🙌" }
      ]
    },
    {
      id: "3e-arts-objet",
      title: "Objets et matières inattendus",
      theme: "Arts plastiques",
      emoji: "💡",
      art: "cube",
      sheet: {
        hook: "Une balle de tennis aussi haute que le gymnase, est-ce encore une balle ? En art, l'échelle et la matière changent tout.",
        blocks: [
          { h: "Tout peut devenir matière", t: "La **lumière** (tubes fluorescents de **Dan Flavin**), le corps (**Yves Klein** peint avec des corps enduits de bleu), le feutre et la graisse (**Joseph Beuys**), les objets récupérés." },
          { h: "L'objet transformé", t: "**Claes Oldenburg** agrandit des objets du quotidien jusqu'au gigantesque, ou les rend **mous**. Changer l'**échelle** ou la **matière** change notre regard." },
          { h: "Durable ou éphémère", t: "Bronze et marbre traversent les siècles. Sable, glace ou craie disparaissent : il reste des **photos**, des vidéos, des souvenirs." }
        ],
        example: "Avec « Shuttlecocks » (1994), volants de badminton géants à Kansas City, Oldenburg et Coosje van Bruggen font d'un objet banal un monument.",
        keys: ["Le matériau participe au sens", "Éphémère = qui ne dure pas", "Échelle et matière changent le regard"],
        trap: "Une œuvre éphémère n'est pas une œuvre ratée : sa disparition fait partie du projet.",
        tip: "Demande-toi : et dans une autre matière, ça dirait la même chose ?"
      },
      videos: [{ label: "L'objet dans l'art", q: "l'objet dans l'art contemporain Oldenburg expliqué collège" }],
      quiz: [
        { type: "qcm", q: "Après le match, direction le musée : Dan Flavin crée des œuvres avec…", a: ["des tubes fluorescents", "du marbre", "de la laine", "des timbres"], why: "La lumière devient matériau.", emoji: "💡" },
        { type: "qcm", q: "Un dessin à la craie près du court est éphémère. Une œuvre éphémère est une œuvre…", a: ["qui ne dure pas", "très ancienne", "en métal", "toujours abstraite"], why: "Elle disparaît, parfois très vite.", emoji: "⏳" },
        { type: "vf", q: "La lumière, même celle des projecteurs d'un court, peut servir de matériau artistique.", ok: true, why: "Néons, projections, installations.", emoji: "🔦" },
        { type: "vf", q: "Un trophée en bronze est fragile et disparaît en quelques heures.", ok: false, why: "Le bronze dure : l'Aurige de Delphes a près de 2 500 ans.", emoji: "🏆", art: "trophy" },
        { type: "match", q: "Pour sculpter un champion de tennis : associe le matériau au geste.", pairs: [["bronze", "on le coule dans un moule"], ["marbre", "on le taille au ciseau"], ["argile", "on la modèle"], ["papier", "on le plie"]], why: "Chaque matière a ses gestes.", emoji: "✋" },
        { type: "input", q: "Des raquettes peintes si réalistes qu'on croit pouvoir les saisir : c'est un trompe-… ?", ok: ["l'œil", "l'oeil", "trompe-l'œil", "trompe-l'oeil", "œil", "oeil", "trompe l'œil", "trompe l'oeil", "un trompe-l'œil", "un trompe-l'oeil"], why: "Un trompe-l'œil.", emoji: "👁️" },
        { type: "qcm", q: "Balle en main, observe : que fait Claes Oldenburg avec des objets du quotidien ?", a: ["il les rend géants ou mous", "il les taille dans le marbre", "il en fait des vitraux", "il les rend invisibles"], why: "Pince à linge géante, hamburger mou… et des volants de badminton géants !", emoji: "🏸" },
        { type: "order", q: "Détourner une vieille raquette : remets les étapes dans l'ordre.", items: ["choisir une vieille raquette", "observer sa forme et sa matière", "la transformer", "la présenter au public"], why: "Du repérage à l'exposition.", emoji: "🛠️" }
      ]
    },
    {
      id: "3e-arts-musique",
      title: "Musiques et société au XXe siècle",
      theme: "Éducation musicale",
      emoji: "🎸",
      art: "music",
      sheet: {
        hook: "Ta playlist d'échauffement a des grands-parents : le blues, le jazz et le rock ont ouvert la voie.",
        blocks: [
          { h: "Les grands courants", t: "- **blues** : né chez les Afro-Américains du sud des États-Unis\n- **jazz** : Nouvelle-Orléans, début XXe, **improvisation** (Louis Armstrong)\n- **rock** : années 1950 (Elvis Presley)\n- **hip-hop** : années 1970, New York" },
          { h: "Musique engagée", t: "La chanson peut résister ou protester : « **Le Chant des partisans** » (1943) pour la Résistance." },
          { h: "Écouter comme un pro", t: "Repère la **formation** (qui joue), la **forme** (couplet / refrain), le **tempo** et la **pulsation**." }
        ],
        example: "Dans beaucoup de chansons, hymnes de supporters compris : couplet (paroles qui changent) / refrain (qui revient).",
        keys: ["Jazz : improvisation", "Rock : années 1950", "Le Chant des partisans : 1943"],
        trap: "Improviser n'est pas jouer n'importe quoi : on suit un cadre harmonique et rythmique.",
        tip: "Ordre : blues → jazz… puis rock → rap : la famille s'agrandit !"
      },
      videos: [{ label: "Du blues au rock", q: "Lumni histoire du blues jazz rock collège" }],
      quiz: [
        { type: "qcm", q: "Premier service du jazz : dans quelle ville est-il né ?", a: ["La Nouvelle-Orléans", "Londres", "Vienne", "Tokyo"], why: "Au début du XXe siècle.", emoji: "🎺" },
        { type: "qcm", q: "Comme un coup inventé en plein échange : créer la musique en la jouant, c'est…", a: ["improviser", "orchestrer", "transposer", "solfier"], why: "Au cœur du jazz.", emoji: "✨" },
        { type: "vf", q: "Dans un chant de supporters, le refrain est la partie qui revient plusieurs fois.", ok: true, why: "Le couplet change de paroles.", emoji: "🔁" },
        { type: "vf", q: "Le hip-hop, d'où vient le breaking des JO 2024, est né à Vienne au XVIIIe siècle.", ok: false, why: "À New York, dans les années 1970.", emoji: "🤸" },
        { type: "order", q: "Relais musical : range ces genres dans leur ordre d'apparition.", items: ["blues", "rock", "hip-hop"], why: "Fin XIXe, années 1950, années 1970.", emoji: "📅" },
        { type: "match", q: "Associe.", pairs: [["Louis Armstrong", "jazz"], ["Elvis Presley", "rock'n'roll"], ["Le Chant des partisans", "Résistance"], ["La Marseillaise", "Révolution française"]], why: "La musique dans l'histoire.", emoji: "🧩" },
        { type: "input", q: "Dans les gradins, on tape du pied sur « We Will Rock You ». Comment s'appelle le battement régulier ?", ok: ["pulsation", "la pulsation"], why: "La pulsation.", emoji: "👟" },
        { type: "qcm", q: "Les supporters la chantent au stade : la Marseillaise a été composée par…", a: ["Rouget de Lisle", "Ravel", "Debussy", "Berlioz"], why: "En 1792.", emoji: "🇫🇷" }
      ]
    },
    {
      id: "3e-arts-guerre",
      title: "Les arts face à la guerre",
      theme: "Histoire des arts",
      emoji: "🕊️",
      art: "dove",
      sheet: {
        hook: "Une image peut dénoncer plus fort qu'un long discours. Picasso l'a prouvé sur près de 8 mètres de large.",
        blocks: [
          { h: "Guernica", t: "**Picasso** peint « Guernica » en **1937** après le bombardement de la ville basque par l'aviation allemande (avec l'aide italienne), pendant la guerre d'Espagne. Noir, blanc, gris." },
          { h: "D'autres témoins", t: "**Goya**, « Tres de Mayo » (1814) ; **Otto Dix**, peintre des tranchées ; les **monuments aux morts** après 1918." },
          { h: "Présenter une œuvre à l'oral", t: "Auteur, titre, date, nature ; **description** ; **interprétation** ; avis argumenté. Utile à l'oral du brevet." }
        ],
        example: "Dans Guernica, la mère qui hurle avec son enfant dans les bras exprime la douleur des civils.",
        keys: ["Guernica : Picasso, 1937", "Art = témoigner et dénoncer", "Décrire puis interpréter"],
        trap: "Donner son avis avant d'avoir décrit l'œuvre.",
        tip: "DIA : Décrire, Interpréter, Apprécier."
      },
      videos: [{ label: "Comprendre Guernica", q: "Lumni Picasso Guernica analyse histoire des arts brevet" }],
      quiz: [
        { type: "qcm", q: "Qui a peint « Guernica » ?", a: ["Picasso", "Dalí", "Goya", "Matisse"], why: "Pablo Picasso, 1937.", emoji: "🎨" },
        { type: "qcm", q: "Quel conflit est à l'origine de « Guernica » ?", a: ["la guerre d'Espagne", "la guerre de Cent Ans", "la guerre du Vietnam", "la guerre de 1870"], why: "Bombardement d'avril 1937.", emoji: "💥" },
        { type: "vf", q: "« Guernica » est peint avec des couleurs très vives.", ok: false, why: "Noir, blanc et gris.", emoji: "⚫" },
        { type: "vf", q: "Des monuments aux morts ont été érigés dans de nombreuses communes après la Première Guerre mondiale.", ok: true, why: "Pour honorer les disparus. À Paris, le stade Roland-Garros porte le nom d'un aviateur mort au combat.", emoji: "🌺" },
        { type: "input", q: "En quelle année « Guernica » a-t-il été peint ?", ok: ["1937"], why: "1937.", emoji: "📅" },
        { type: "match", q: "Associe artiste et sujet.", pairs: [["Picasso", "bombardement de Guernica"], ["Goya", "Tres de Mayo"], ["Otto Dix", "tranchées de 14-18"]], why: "Trois regards sur la guerre.", emoji: "🧩" },
        { type: "order", q: "Ordre d'une présentation d'œuvre.", items: ["identifier", "décrire", "interpréter", "donner son avis"], why: "Du fait vers le ressenti.", emoji: "🎤" },
        { type: "qcm", q: "Dans quelle ville peut-on voir « Guernica » aujourd'hui ?", a: ["Madrid", "Paris", "Londres", "Rome"], why: "Au musée Reina Sofía.", emoji: "🏛️" }
      ]
    },
    {
      id: "3e-arts-consommation",
      title: "Pop art, design et art dans la rue",
      theme: "Histoire des arts",
      emoji: "🥫",
      art: "market",
      sheet: {
        hook: "Une boîte de soupe au musée ? Oui, et elle vaut un peu plus cher qu'une boîte de balles de tennis !",
        blocks: [
          { h: "Le pop art", t: "Né dans les années **1950** au Royaume-Uni, puis aux États-Unis, il s'empare des images de **publicité**, de **BD** et des stars. **Andy Warhol** : boîtes de soupe Campbell et portraits de Marilyn (**1962**)." },
          { h: "Reproduire à la chaîne", t: "Warhol utilise la **sérigraphie**, qui permet de répéter une image. **Roy Lichtenstein** agrandit des cases de BD avec leurs **points** d'impression." },
          { h: "Design et rue", t: "Le **design** pense des objets utiles **et** beaux. Dans les années 1980, **Keith Haring** dessine dans le métro de New York ; **JR** colle des photos géantes dans les villes." }
        ],
        example: "Warhol peint 32 toiles de soupe Campbell, une par variété vendue à l'époque, puis, en 1977, des sportifs, dont la joueuse de tennis Chris Evert.",
        keys: ["Pop art : images de la consommation", "Warhol : sérigraphie, 1962", "Design : forme et usage"],
        trap: "« Pop » ne renvoie pas à la musique pop : il vient de « popular », populaire.",
        tip: "Pop art = le supermarché entre au musée."
      },
      videos: [{ label: "Le pop art", q: "Lumni pop art Andy Warhol expliqué collège" }],
      quiz: [
        { type: "qcm", q: "Balle de match : le « pop » de « pop art » vient de…", a: ["« popular » (populaire)", "le bruit d'un bouchon", "le nom d'un peintre", "une marque de soda"], why: "Un art nourri de culture populaire.", emoji: "🎈" },
        { type: "qcm", q: "Qui a peint les boîtes de soupe Campbell, mais aussi le portrait de la joueuse de tennis Chris Evert ?", a: ["Andy Warhol", "Claude Monet", "Auguste Rodin", "Vassily Kandinsky"], why: "Andy Warhol : les soupes en 1962, Chris Evert en 1977.", emoji: "🥫" },
        { type: "vf", q: "Des images aussi percutantes qu'un smash : Roy Lichtenstein s'inspire de la bande dessinée.", ok: true, why: "Cadrages, bulles et points d'impression.", emoji: "💬" },
        { type: "vf", q: "Pour les t-shirts d'un tournoi de tennis : la sérigraphie ne permet d'imprimer qu'un seul exemplaire.", ok: false, why: "Elle sert justement à répéter une image.", emoji: "🖨️" },
        { type: "input", q: "Une raquette à la fois performante et belle : comment appelle-t-on la conception de tels objets ?", ok: ["design", "le design"], why: "Le design.", emoji: "🎾" },
        { type: "match", q: "Le Grand Chelem de l'art des médias : associe l'artiste à sa pratique.", pairs: [["Warhol", "portraits de Marilyn"], ["Lichtenstein", "grandes cases de BD"], ["Keith Haring", "dessins dans le métro"], ["JR", "photos géantes dans la rue"]], why: "L'art à l'ère des médias.", emoji: "🧩" },
        { type: "order", q: "Ordre chronologique.", items: ["Guernica de Picasso", "boîtes de soupe de Warhol", "dessins de Haring dans le métro"], why: "1937, 1962, années 1980.", emoji: "📅" },
        { type: "qcm", q: "Entre deux sets : le pop art s'intéresse surtout…", a: ["aux images et objets de la société de consommation", "aux peintures préhistoriques", "aux scènes religieuses médiévales", "aux portraits de rois"], why: "Publicité, produits, vedettes, même sportives.", emoji: "🛒" }
      ]
    }
  ]
});

REV.add({
  level: "2de",
  subject: "arts",
  chapters: [
    {
      id: "2de-arts-ruptures",
      title: "Matières et ruptures modernes",
      theme: "Arts plastiques",
      emoji: "🚲",
      art: "palette",
      sheet: {
        hook: "Une raquette posée sur un socle, est-ce de l'art ? En 1917, avec un urinoir, Duchamp a fait buguer le monde de l'art.",
        blocks: [
          { h: "Le ready-made", t: "**Marcel Duchamp** choisit un objet fabriqué et le présente comme œuvre : « **Fontaine** » (1917). L'idée compte autant que la fabrication." },
          { h: "Matière et geste", t: "- **collage** : Braque et Picasso vers 1912\n- **dripping** : Pollock fait couler la peinture\n- la **matérialité** (texture, support) devient expressive" },
          { h: "L'abstraction", t: "Vers 1910, des artistes comme **Kandinsky** puis **Mondrian** ne représentent plus le réel : formes et couleurs suffisent." }
        ],
        example: "« Roue de bicyclette » de Duchamp (1913) : une roue fixée sur un tabouret.",
        keys: ["Fontaine, 1917 : ready-made", "Collage vers 1912", "Abstraction vers 1910"],
        trap: "Abstrait ne veut pas dire « sans intention ».",
        tip: "Ready-made = « déjà fait » : l'artiste choisit."
      },
      videos: [{ label: "Duchamp et le ready-made", q: "Marcel Duchamp ready-made Fontaine expliqué Centre Pompidou" }],
      quiz: [
        { type: "qcm", q: "Balle de match de l'art moderne : qui a signé le ready-made « Fontaine » ?", a: ["Duchamp", "Picasso", "Pollock", "Mondrian"], why: "Sous le pseudonyme « R. Mutt ».", emoji: "🚽" },
        { type: "qcm", q: "Pollock bouge autour de sa toile comme sur un court et fait couler la peinture. C'est…", a: ["le dripping", "le sfumato", "la fresque", "la gravure"], why: "De l'anglais « to drip ».", emoji: "💦" },
        { type: "vf", q: "Une raquette du commerce exposée telle quelle comme œuvre, c'est un ready-made.", ok: true, why: "C'est le choix de l'artiste.", emoji: "🎾", art: "tennis" },
        { type: "vf", q: "Comme l'arbitrage vidéo au tennis, l'art abstrait cherche à coller fidèlement au réel.", ok: false, why: "Il s'en détache.", emoji: "🔷" },
        { type: "match", q: "Chacun sa discipline, comme aux JO : associe artiste et démarche.", pairs: [["Duchamp", "ready-made"], ["Pollock", "dripping"], ["Mondrian", "grilles et couleurs primaires"], ["Yves Klein", "monochromes bleus"]], why: "Des signatures reconnaissables. Klein était aussi ceinture noire de judo.", emoji: "🥋" },
        { type: "input", q: "Coller des billets de Roland-Garros sur une toile : quelle est cette technique ?", ok: ["collage", "le collage", "un collage"], why: "Braque et Picasso l'explorent vers 1912.", emoji: "✂️" },
        { type: "order", q: "Course à travers le temps : remets ces œuvres dans l'ordre.", items: ["Roue de bicyclette", "Fontaine", "drippings de Pollock"], why: "1913, 1917, fin des années 1940.", emoji: "📅" },
        { type: "qcm", q: "Une sculpture faite de vieilles balles de tennis : sa « matérialité » désigne…", a: ["ses matériaux et leurs effets", "son prix", "sa taille uniquement", "le nom du musée"], why: "Texture, support, outil, geste.", emoji: "🧱" }
      ]
    },
    {
      id: "2de-arts-musique",
      title: "Grandes périodes de la musique",
      theme: "Musique",
      emoji: "🎼",
      art: "music",
      sheet: {
        hook: "L'hymne de la Ligue des champions s'inspire d'un air baroque de Haendel ! Voici la frise pour situer les stars de la musique.",
        blocks: [
          { h: "La frise", t: "- **Baroque** (vers 1600-1750) : Vivaldi, Bach, Haendel\n- **Classique** (vers 1750-1800) : Haydn, Mozart\n- **Romantique** (XIXe) : Berlioz, Chopin\n- **Moderne** (XXe) : Debussy, Stravinsky" },
          { h: "Beethoven, le pont", t: "Héritier du classicisme, il ouvre la voie au **romantisme** ; sa **9e symphonie** (1824) contient l'« Ode à la joie »." },
          { h: "Des formes", t: "- **canon** : même mélodie en décalé\n- **rondo** : un refrain alterne avec des couplets\n- **concerto** : soliste(s) et orchestre\n- **symphonie** : grande œuvre pour orchestre" }
        ],
        example: "« Les Quatre Saisons » de Vivaldi (publiées en 1725) : quatre concertos pour violon, baroques et imagés.",
        keys: ["Baroque, classique, romantique, moderne", "Concerto = soliste + orchestre", "Ode à la joie : 9e de Beethoven"],
        trap: "« Musique classique » désigne souvent toute la musique savante, mais la période classique est courte (fin XVIIIe).",
        tip: "Ba-Cla-Ro-Mo : comme une incantation."
      },
      videos: [{ label: "Les périodes musicales", q: "histoire de la musique baroque classique romantique moderne" }],
      quiz: [
        { type: "order", q: "Quatre sets à travers les siècles : range les périodes.", items: ["baroque", "classique", "romantique", "moderne"], why: "XVIIe au XXe siècle.", emoji: "📅" },
        { type: "qcm", q: "Quatre comme les tournois du Grand Chelem : qui a composé « Les Quatre Saisons » ?", a: ["Vivaldi", "Mozart", "Chopin", "Debussy"], why: "Antonio Vivaldi. Et « Jeux », de Debussy, est un ballet autour d'une balle de tennis.", emoji: "🍂" },
        { type: "match", q: "En 1914, Satie compose même « Le Tennis » ! Associe compositeur et période.", pairs: [["Bach", "baroque"], ["Mozart", "classique"], ["Chopin", "romantique"], ["Stravinsky", "moderne"]], why: "Un repère par époque.", emoji: "🎾" },
        { type: "vf", q: "Tel un échange de balles, un concerto fait dialoguer un soliste (ou un petit groupe) et l'orchestre.", ok: true, why: "Principe du concerto.", emoji: "🎻" },
        { type: "vf", q: "Au tie-break de culture générale : Mozart est un compositeur romantique du XXe siècle.", ok: false, why: "Période classique, XVIIIe siècle.", emoji: "🎹" },
        { type: "input", q: "Des voix chantent la même mélodie en partant l'une après l'autre, comme des coureurs décalés. Quelle forme ?", ok: ["canon", "un canon", "le canon"], why: "Comme « Frère Jacques ».", emoji: "🔔" },
        { type: "qcm", q: "Jouée pour l'équipe unifiée d'Allemagne aux JO (1956-1964), l'« Ode à la joie » est tirée de…", a: ["la 9e symphonie de Beethoven", "la 5e symphonie de Mozart", "Les Quatre Saisons", "le Boléro"], why: "Devenue l'hymne européen.", emoji: "🥇" },
        { type: "qcm", q: "Au foot, un « rondo » est un jeu de passes. En musique, dans un rondo…", a: ["un refrain revient entre des couplets", "rien ne se répète", "un seul instrument peut jouer", "le tempo est toujours lent"], why: "Alternance refrain / couplets.", emoji: "⚽" }
      ]
    },
    {
      id: "2de-arts-architecture",
      title: "Architecture et patrimoine",
      theme: "Histoire des arts",
      emoji: "🏰",
      art: "castle",
      sheet: {
        hook: "Pendant ton footing, la ville est un musée à ciel ouvert : lève les yeux, les siècles te regardent.",
        blocks: [
          { h: "Moyen Âge", t: "- **roman** : arc en plein cintre, murs épais\n- **gothique** : arc brisé, **voûte sur croisée d'ogives**, arcs-boutants, grands vitraux" },
          { h: "Des temps modernes au XXe", t: "**Renaissance** (Chambord), **classicisme** (Versailles, symétrie), architecture de fer (**tour Eiffel**, 1889), **Le Corbusier** (pilotis, toit-terrasse)." },
          { h: "Le patrimoine", t: "Les **monuments historiques** sont protégés (loi de **1913**). L'**UNESCO** tient la liste du patrimoine mondial." }
        ],
        example: "La cathédrale de Chartres est gothique ; grâce aux arcs-boutants, les murs s'ouvrent à d'immenses vitraux.",
        keys: ["Roman : plein cintre ; gothique : arc brisé", "Tour Eiffel : 1889", "Monuments historiques : loi de 1913"],
        trap: "Gothique ne veut pas dire sombre : ces cathédrales cherchaient la lumière.",
        tip: "Roman = rond ; gothique = pointu."
      },
      videos: [{ label: "Roman ou gothique ?", q: "Lumni art roman art gothique différences" }],
      quiz: [
        { type: "qcm", q: "Arrondi comme une balle de tennis : l'arc en plein cintre caractérise surtout l'art…", a: ["roman", "gothique", "moderne en béton", "préhistorique"], why: "Roman = rond.", emoji: "🌉" },
        { type: "qcm", q: "Au service, tout est équilibre. Les arcs-boutants d'une cathédrale, eux, servent à…", a: ["soutenir les murs de l'extérieur", "faire sonner les cloches", "évacuer les visiteurs", "décorer les tapis"], why: "Ils reprennent la poussée des voûtes.", emoji: "⛪" },
        { type: "vf", q: "La tour Eiffel, voisine du beach-volley aux JO 2024, a été construite pour l'Exposition universelle de 1889.", ok: true, why: "Centenaire de la Révolution.", emoji: "🏐" },
        { type: "vf", q: "Le Corbusier, qui a dessiné le stade de Firminy, est un architecte du Moyen Âge.", ok: false, why: "Il est du XXe siècle.", emoji: "🏟️" },
        { type: "match", q: "À Versailles aussi, on jouait à la paume, ancêtre du tennis ! Associe monument et style.", pairs: [["cathédrale de Chartres", "gothique"], ["château de Chambord", "Renaissance"], ["château de Versailles", "classique"], ["Villa Savoye", "moderne"]], why: "Voyage dans les siècles.", emoji: "🎾" },
        { type: "input", q: "Le site d'Olympie figure au patrimoine mondial. Quelle organisation en dresse la liste ? (sigle)", ok: ["UNESCO", "Unesco", "l'UNESCO"], why: "L'UNESCO.", emoji: "🌍" },
        { type: "order", q: "Relais des styles : du plus ancien au plus récent.", items: ["art roman", "art gothique", "Renaissance", "classicisme"], why: "XIe-XIIe, XIIe-XVe, XVe-XVIe, XVIIe.", emoji: "📅" },
        { type: "qcm", q: "Balle de match patrimoniale : en quelle année est votée la grande loi sur les monuments historiques ?", a: ["1913", "1789", "1881", "2001"], why: "Loi du 31 décembre 1913.", emoji: "📜" }
      ]
    }
  ]
});
