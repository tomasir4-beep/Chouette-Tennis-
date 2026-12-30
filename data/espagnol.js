REV.add({
  level: "4e",
  subject: "espagnol",
  chapters: [
  {
    id: "4e-espagnol-presentarse",
    title: "Se présenter",
    theme: "École et société",
    emoji: "👋",
    art: "madrid",
    sheet: {
      hook: "Stage de tennis à Séville ? Ton premier mot d'espagnol, « ¡Hola! », tu le connais déjà : la suite arrive.",
      blocks: [
        { h: "Me présenter", t: "- **Me llamo** Ana. (Je m'appelle Ana.)\n- **Tengo** trece años. (J'ai 13 ans.)\n- **Vivo en** Toulouse. (J'habite à Toulouse.)\n- **Soy** francés / francesa." },
        { h: "Questions", t: "**¿Cómo te llamas?** **¿Cuántos años tienes?** **¿Dónde vives?** Les points d'interrogation s'ouvrent à l'envers : ¿ ?" },
        { h: "La famille", t: "**el padre**, **la madre**, **el hermano** (frère), **la hermana** (sœur), **los abuelos** (grands-parents)." }
      ],
      example: "Hola, me llamo Hugo, tengo catorce años, vivo en Lyon y juego al tenis con mi hermana.",
      keys: ["¿ au début, ? à la fin", "Âge : tener ... años", "el = masculin, la = féminin"],
      trap: "Écrire « anos » au lieu de « años » : le tilde change complètement le mot.",
      tip: "Le ñ porte une petite vague : prononce « gn »."
    },
    videos: [ { label: "Se présenter en espagnol", q: "se présenter en espagnol collège débutant" } ],
    quiz: [
        { type: "qcm", q: "Comment dit-on « J'ai 13 ans et je joue au tennis » ?", a: ["Tengo trece años y juego al tenis.", "Soy trece años y juego al tenis.", "Tengo tres años y juego al tenis.", "Estoy trece años y juego al tenis."], why: "Âge avec tener ; trece = 13.", emoji: "🎾" },
        { type: "match", q: "Toute la famille de Noah vient voir son match de tennis. Associe.", pairs: [["el padre", "le père"], ["la madre", "la mère"], ["el hermano", "le frère"], ["la hermana", "la sœur"]], why: "La famille.", emoji: "👨‍👩‍👧‍👦" },
        { type: "input", q: "Sur le court n° 1 : « Me ___ Carlos y juego al tenis. » (je m'appelle)", ok: ["llamo"], why: "llamarse : me llamo.", emoji: "🙋" },
        { type: "order", q: "Une nouvelle arrive au club de tennis. Remets la question qu'on lui pose dans l'ordre.", items: ["¿Cuántos", "años", "tienes?"], why: "Quel âge as-tu ?", emoji: "❓" },
        { type: "vf", q: "Pour son match de tennis, les « abuelos » de Jade sont là : ce sont ses oncles.", ok: false, why: "Ce sont ses grands-parents ; les oncles = los tíos.", emoji: "👵" },
        { type: "qcm", q: "Au tournoi de tennis, on te demande « ¿Dónde vives? ». Que demande-t-on ?", a: ["Où habites-tu ?", "Quand viens-tu ?", "Comment vas-tu ?", "Qui es-tu ?"], why: "dónde = où.", emoji: "📍" },
        { type: "vf", q: "En espagnol, la question « ¿Juegas al tenis? » doit commencer par « ¿ ».", ok: true, why: "« ¿ » au début, « ? » à la fin.", emoji: "🎾" },
        { type: "qcm", q: "Dans le panier de Lina, il y a « catorce » balles de tennis. Combien ?", a: ["14", "4", "40", "12"], why: "catorce = quatorze.", emoji: "🔢" }
      ]
  },
  {
    id: "4e-espagnol-serestar",
    title: "Ser ou estar ?",
    theme: "Grammaire",
    emoji: "⚖️",
    art: "scales",
    sheet: {
      hook: "Comme en double, l'espagnol joue à deux : « ser » et « estar » se partagent le verbe « être ».",
      blocks: [
        { h: "Les formes", t: "**ser** : soy, eres, es, somos, sois, son.\n**estar** : estoy, estás, está, estamos, estáis, están." },
        { h: "SER", t: "Identité, nationalité, métier, caractère, matière, heure : **Soy** alumno. **Es** simpática. **Son** las tres." },
        { h: "ESTAR", t: "**Lieu** et **état** du moment : **Estoy** en casa. **Está** cansado. Aussi pour l'action en cours : **estoy** comiendo." }
      ],
      example: "Lucía es española, es muy alegre, pero hoy está triste porque está lesionada.",
      keys: ["ser = ce qu'on est", "estar = où et comment on est", "Lieu → estar"],
      trap: "« Soy en Madrid » : pour localiser, on dit « Estoy en Madrid ».",
      tip: "Pour se sentir et se situer, les verbes c'est estar."
    },
    videos: [ { label: "Ser et estar", q: "ser ou estar explication espagnol collège" } ],
    quiz: [
        { type: "qcm", q: "Lina ___ en la pista de tenis.", a: ["está", "es", "son", "estás"], why: "Lieu : estar.", emoji: "📍", art: "court" },
        { type: "qcm", q: "Yo ___ un tenista francés.", a: ["soy", "estoy", "es", "eres"], why: "Nationalité : ser.", emoji: "🇫🇷" },
        { type: "input", q: "Después del partido de tenis, nosotros ___ cansados. (estar)", ok: ["estamos"], why: "État : estar.", emoji: "🥵" },
        { type: "vf", q: "Dans « Son las cinco, ¡hora de jugar al tenis! », « son » vient du verbe ser.", ok: true, why: "L'heure se dit avec ser.", emoji: "🕔" },
        { type: "match", q: "Au club de tennis, associe le pronom à la bonne forme de « ser ».", pairs: [["yo", "soy tenista"], ["tú", "eres árbitro"], ["él", "es entrenador"], ["ellos", "son jugadores"]], why: "À connaître par cœur.", emoji: "🧠" },
        { type: "vf", q: "Après l'entraînement : « Soy en el vestuario » est correct.", ok: false, why: "Lieu : « Estoy en el vestuario ».", emoji: "🎽" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Mi padre", "es", "profesor", "de tenis"], why: "Métier : ser.", emoji: "🎾" },
        { type: "qcm", q: "¡Brr! Hoy la piscina ___ fría.", a: ["está", "es", "son", "estar"], why: "État du moment : estar.", emoji: "🏊" }
      ]
  },
  {
    id: "4e-espagnol-presente",
    title: "Le présent",
    theme: "Grammaire",
    emoji: "⚙️",
    art: "gears",
    sheet: {
      hook: "-ar, -er, -ir : trois équipes de verbes, et tu connais déjà plusieurs de leurs joueurs.",
      blocks: [
        { h: "Réguliers", t: "- **hablar** : hablo, hablas, habla, hablamos, habláis, hablan\n- **comer** : como, comes, come, comemos, coméis, comen\n- **vivir** : vivo, vives, vive, vivimos, vivís, viven" },
        { h: "Diphtongues", t: "La voyelle change sauf avec nosotros et vosotros : **querer** → qu**ie**ro ; **poder** → p**ue**do ; **jugar** → j**ue**go." },
        { h: "Irréguliers stars", t: "**ir** : voy, vas, va, vamos, vais, van.\n**tener** : tengo, tienes... **hacer** : hago, haces..." }
      ],
      example: "Los sábados juego al tenis, como con mis padres y voy al cine.",
      keys: ["Le pronom sujet est souvent omis", "puedo mais podemos", "voy = je vais"],
      trap: "« Juegamos » n'existe pas : c'est « jugamos ».",
      tip: "Nosotros et vosotros sont les rebelles : ils refusent la diphtongue."
    },
    videos: [ { label: "Le présent en espagnol", q: "présent de l'indicatif espagnol collège réguliers diphtongues" } ],
    quiz: [
        { type: "qcm", q: "Tú ___ mucho con tu entrenador de tenis. (hablar)", a: ["hablas", "hablo", "habla", "habláis"], why: "tú → -as.", emoji: "🗣️" },
        { type: "input", q: "Balle de match ! Conjugue : yo ___ ganar. (poder)", ok: ["puedo"], why: "o → ue.", emoji: "💪" },
        { type: "qcm", q: "Nosotros ___ cerca de las pistas de tenis. (vivir)", a: ["vivimos", "vivemos", "vivamos", "viven"], why: "-ir : -imos.", emoji: "🏘️" },
        { type: "match", q: "Mercredi sportif : associe le pronom à la bonne forme de « ir ».", pairs: [["yo", "voy a la pista"], ["tú", "vas al gimnasio"], ["nosotros", "vamos al estadio"], ["ellos", "van a la piscina"]], why: "Irrégulier complet.", emoji: "🚶" },
        { type: "vf", q: "On dit « nosotros juegamos al tenis ».", ok: false, why: "jugamos : pas de diphtongue avec nosotros.", emoji: "🎾" },
        { type: "order", q: "Échauffement ! Récite « correr » (courir) : yo, tú, él, nosotros.", items: ["corro", "corres", "corre", "corremos"], why: "Conjugaison en -er, comme comer.", emoji: "🏃" },
        { type: "vf", q: "En espagnol, « Juego al tenis » suffit : on omet souvent le pronom « yo ».", ok: true, why: "La terminaison -o suffit à dire « je ».", emoji: "🎾" },
        { type: "input", q: "Conjugue : yo ___ deporte todos los días. (hacer)", ok: ["hago"], why: "Première personne irrégulière.", emoji: "🏋️" }
      ]
  },
  {
    id: "4e-espagnol-gustar",
    title: "Gustar : aimer à l'envers",
    theme: "Grammaire",
    emoji: "💛",
    art: "music",
    sheet: {
      hook: "En espagnol, tu n'aimes pas le tennis : c'est le tennis qui te plaît. « Me gusta el tenis » !",
      blocks: [
        { h: "La construction", t: "Pronom + **gusta** (singulier ou infinitif) / **gustan** (pluriel) : **Me gusta** el chocolate. **Me gustan** los perros." },
        { h: "Les pronoms", t: "**me, te, le, nos, os, les**. Pour insister : **A mí** me gusta, **a ti** te gusta." },
        { h: "D'accord ou pas", t: "**A mí también** (moi aussi) ; **A mí tampoco** (moi non plus). Aussi : **encantar** (adorer)." }
      ],
      example: "Me encanta jugar al tenis, pero no me gustan las derrotas.",
      keys: ["gusta + singulier ou verbe", "gustan + pluriel", "también / tampoco"],
      trap: "« Yo gusto el fútbol » : on dit « Me gusta el fútbol ».",
      tip: "Lis « me gusta » comme « ça me plaît »."
    },
    videos: [ { label: "Le verbe gustar", q: "verbe gustar explication espagnol collège" } ],
    quiz: [
        { type: "qcm", q: "Me ___ los deportes de raqueta.", a: ["gustan", "gusta", "gusto", "gustas"], why: "Sujet pluriel.", emoji: "🏸" },
        { type: "qcm", q: "Nos ___ jugar al tenis.", a: ["gusta", "gustan", "gustamos", "gusto"], why: "Devant un infinitif : gusta.", emoji: "🎾" },
        { type: "input", q: "Complète : A ti ___ gusta el fútbol.", ok: ["te"], why: "a ti → te.", emoji: "⚽" },
        { type: "match", q: "Au club de sport, chacun ses goûts : associe.", pairs: [["a mí", "me gusta el tenis"], ["a ti", "te gusta la natación"], ["a nosotros", "nos gusta el judo"], ["a ellos", "les gusta el rugby"]], why: "Les pronoms.", emoji: "🔗" },
        { type: "vf", q: "« Yo gusto el tenis » veut dire « j'aime le tennis ».", ok: false, why: "On dit « Me gusta el tenis ».", emoji: "🎾" },
        { type: "order", q: "Remets dans l'ordre.", items: ["A mi hermano", "le", "gustan", "los torneos de tenis"], why: "Complément, pronom, verbe, sujet.", emoji: "🏆" },
        { type: "qcm", q: "Tu penses comme Lina : « No me gusta perder un set. » Réponds : « A mí ___. »", a: ["tampoco", "también", "sí", "nunca me"], why: "Accord avec une négation : tampoco.", emoji: "😤" },
        { type: "vf", q: "« Me encanta el tenis » exprime un goût très fort.", ok: true, why: "J'adore le tennis !", emoji: "😍" }
      ]
  },
  {
    id: "4e-espagnol-mundo",
    title: "Le monde hispanique",
    theme: "Rencontres avec d'autres cultures",
    emoji: "🌎",
    art: "globe",
    sheet: {
      hook: "Rafael Nadal parle espagnol, Lionel Messi aussi, et une vingtaine de pays avec eux. Sacré passeport !",
      blocks: [
        { h: "Où le parle-t-on ?", t: "En **Espagne**, dans une grande partie de l'**Amérique latine** (**México, Argentina, Colombia, Perú, Chile**...) et en Guinée équatoriale." },
        { h: "Capitales", t: "**Madrid** (España), **Ciudad de México**, **Buenos Aires** (Argentina), **Lima** (Perú), **Bogotá** (Colombia)." },
        { h: "Culture", t: "- **la paella** (Valence)\n- **el Día de Muertos** (Mexique, début novembre)\n- **Machu Picchu** (Pérou, cité inca)" }
      ],
      example: "Vivo en Buenos Aires, la capital de Argentina, y me encanta el fútbol.",
      keys: ["Une vingtaine de pays hispanophones", "Au Brésil, on parle portugais", "Machu Picchu est au Pérou"],
      trap: "Croire que le Brésil parle espagnol : c'est le portugais.",
      tip: "Machu Picchu, Lima, lamas : le trio péruvien."
    },
    videos: [ { label: "Le monde hispanique", q: "Lumni pays hispanophones espagnol collège" } ],
    quiz: [
        { type: "match", q: "Tournée mondiale de tennis : associe chaque pays à sa capitale.", pairs: [["España", "Madrid"], ["Argentina", "Buenos Aires"], ["Perú", "Lima"], ["Colombia", "Bogotá"]], why: "Tour des capitales.", emoji: "🗺️" },
        { type: "qcm", q: "En tournée de tennis : dans quel pays la langue principale n'est-elle PAS l'espagnol ?", a: ["Brasil", "Chile", "México", "Cuba"], why: "Au Brésil : portugais.", emoji: "🇧🇷" },
        { type: "vf", q: "Randonnée dans les Andes : le Machu Picchu se trouve au Pérou.", ok: true, why: "Cité inca des Andes.", emoji: "🥾" },
        { type: "qcm", q: "Après le match de tennis, on partage une paella : de quelle région d'Espagne vient-elle ?", a: ["Valencia", "Galicia", "País Vasco", "Asturias"], why: "La région valencienne.", emoji: "🥘" },
        { type: "qcm", q: "Question bonus au changement de côté : le Día de Muertos est une grande fête :", a: ["mexicaine", "argentine", "espagnole de Noël", "chilienne du printemps"], why: "Début novembre au Mexique.", emoji: "💀" },
        { type: "vf", q: "Barcelone, ville des JO de 1992, est la capitale de l'Espagne.", ok: false, why: "La capitale, c'est Madrid.", emoji: "🏅", art: "madrid" },
        { type: "input", q: "Gustavo Kuerten, vainqueur de Roland-Garros, est brésilien. Quelle langue parle-t-on au Brésil ? (en français)", ok: ["portugais", "le portugais"], why: "Héritage de la colonisation portugaise.", emoji: "🎾" },
        { type: "vf", q: "Coup d'envoi en Afrique : la Guinée équatoriale a l'espagnol comme langue officielle.", ok: true, why: "Une des langues officielles.", emoji: "⚽" }
      ]
  },
  {
    id: "4e-espagnol-imagenes",
    title: "Faire parler une image",
    theme: "Langages",
    emoji: "🖼️",
    art: "palette",
    sheet: {
      hook: "Le prof projette la photo d'un match et demande « ¿Qué veis? ». Silence total… sauf toi, qui as la fiche !",
      blocks: [
        { h: "Situer", t: "**en primer plano** (au premier plan), **al fondo** (au fond), **en el centro**, **a la izquierda / a la derecha** (à gauche / à droite), **arriba / abajo** (en haut / en bas)." },
        { h: "Décrire", t: "- **Hay** un perro. (Il y a)\n- **Se ve** una ventana. (On voit)\n- **Está** + gérondif : La niña **está mirando**.\nGérondif : -ar → **-ando**, -er / -ir → **-iendo**." },
        { h: "Donner son avis", t: "**Creo que**... (Je crois que), **Me parece que**... (Il me semble que), **porque** (parce que)." }
      ],
      example: "En primer plano hay una tenista rubia. Al fondo, creo que hay un árbitro en su silla.",
      keys: ["hay = il y a", "-ando / -iendo pour l'action en cours", "al fondo = au fond"],
      trap: "Pour « il y a un chien », on dit « hay un perro », pas « está un perro ».",
      tip: "Décris comme une caméra : devant, au fond, à gauche, à droite."
    },
    videos: [ { label: "Décrire une image", q: "décrire une image en espagnol méthode collège" } ],
    quiz: [
        { type: "qcm", q: "Sur une photo de tennis, la raquette est « en primer plano ». Cela signifie :", a: ["au premier plan", "au fond", "en haut", "à droite"], why: "Ce qui est le plus près de nous.", emoji: "🔍" },
        { type: "qcm", q: "En la foto del partido de tenis ___ una niña con una raqueta.", a: ["hay", "está", "es", "son"], why: "Il y a : hay.", emoji: "👧", art: "tennis" },
        { type: "input", q: "Complète au gérondif : La chica está ___ el partido de tenis. (mirar)", ok: ["mirando"], why: "-ar → -ando.", emoji: "👀" },
        { type: "match", q: "Sur ton écran, un match de tennis : associe les repères.", pairs: [["a la izquierda", "à gauche"], ["a la derecha", "à droite"], ["al fondo", "au fond"], ["arriba", "en haut"]], why: "La boussole de l'image.", emoji: "🧭" },
        { type: "vf", q: "Pause culture entre deux sets : « Las Meninas » est un célèbre tableau de Velázquez.", ok: true, why: "Peint en 1656, il est au musée du Prado.", emoji: "👑" },
        { type: "qcm", q: "Dans le bus vers le tournoi de tennis, tu lis Mafalda. Qui a créé cette héroïne de BD ?", a: ["Quino", "Fernando Botero", "Pablo Picasso", "Gabriel García Márquez"], why: "Le dessinateur argentin Quino, en 1964.", emoji: "💬" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Me parece", "que", "la tenista está", "muy seria"], why: "Me parece que + phrase.", emoji: "🧐" },
        { type: "vf", q: "Le gérondif de « correr » (courir) est « corrando ».", ok: false, why: "-er → -iendo : corriendo.", emoji: "🏃" }
      ]
  },
  {
    id: "4e-espagnol-viajar",
    title: "En route !",
    theme: "Voyages et migrations",
    emoji: "🧳",
    art: "ocean",
    sheet: {
      hook: "Raquette dans le sac, billet en poche, et là : « ¿Dónde está la estación? » Il va falloir comprendre la réponse.",
      blocks: [
        { h: "Les transports", t: "**en avión, en tren, en autobús, en barco, en coche**… mais **a pie** (à pied). Verbe : **ir** (voy, vas, va...)." },
        { h: "Se repérer", t: "- **¿Dónde está**...? (Où est... ?)\n- **Todo recto** (tout droit)\n- **Gira a la derecha** (tourne à droite)\n- **cerca / lejos** (près / loin)" },
        { h: "Partir pour de bon", t: "On ne voyage pas toujours pour les vacances. En **1939**, à la fin de la guerre civile, des centaines de milliers d'Espagnols républicains se réfugient en France : c'est **la Retirada**." }
      ],
      example: "Voy a Barcelona en tren. Para ir al estadio, sigo todo recto y giro a la izquierda.",
      keys: ["en + transport, mais a pie", "todo recto = tout droit", "La Retirada : 1939"],
      trap: "« En pie » veut dire « debout ». Pour « à pied », c'est « a pie ».",
      tip: "Tout ce qui roule, vole ou flotte prend « en » ; tes pieds prennent « a »."
    },
    videos: [ { label: "Les transports et la ville", q: "espagnol transports et demander son chemin collège" }, { label: "La Retirada", q: "la Retirada 1939 exil espagnol expliqué" } ],
    quiz: [
        { type: "qcm", q: "Voy al entrenamiento de tenis ___ pie.", a: ["a", "en", "de", "con"], why: "À pied : a pie.", emoji: "🚶" },
        { type: "qcm", q: "El equipo de tenis viaja al torneo ___ avión.", a: ["en", "a", "de", "con"], why: "en + moyen de transport.", emoji: "✈️" },
        { type: "match", q: "Départ pour un tournoi de tennis : associe.", pairs: [["la maleta", "la valise"], ["el billete", "le billet"], ["el aeropuerto", "l'aéroport"], ["el barco", "le bateau"]], why: "Le kit du voyageur.", emoji: "🧳" },
        { type: "input", q: "Les supporters vont au match en train. Comment dit-on « la gare » en espagnol ?", ok: ["la estación", "la estacion", "estación", "estacion", "la estación de tren", "la estacion de tren", "estación de tren", "estacion de tren"], why: "la estación.", emoji: "🚉" },
        { type: "vf", q: "Tu cherches le stade : on te dit « todo recto », cela signifie « tout droit ».", ok: true, why: "Sans tourner.", emoji: "🏟️" },
        { type: "qcm", q: "Pour voir un tournoi de tennis à Séville, Inès prend « un billete de ida y vuelta » :", a: ["un billet aller-retour", "un aller simple", "un billet de première classe", "un billet gratuit"], why: "ida = aller, vuelta = retour.", emoji: "🎫" },
        { type: "order", q: "Remets la question dans l'ordre.", items: ["¿Dónde", "está", "la pista", "de tenis?"], why: "Mot interrogatif, verbe, sujet.", emoji: "❓", art: "tennis" },
        { type: "qcm", q: "« La Retirada » désigne :", a: ["l'exil d'Espagnols républicains vers la France en 1939", "une grande fête du Mexique", "une gare célèbre de Madrid", "le départ en vacances d'été"], why: "Un exil massif à la fin de la guerre civile.", emoji: "🏔️" }
      ]
  }
  ]
});
REV.add({
  level: "3e",
  subject: "espagnol",
  chapters: [
  {
    id: "3e-espagnol-perfecto",
    title: "Le passé composé (pretérito perfecto)",
    theme: "Grammaire",
    emoji: "✅",
    art: "timeline",
    sheet: {
      hook: "« Hoy he corrido diez kilómetros. » Un exploit à raconter (ou à inventer).",
      blocks: [
        { h: "Formation", t: "**haber** (he, has, ha, hemos, habéis, han) + participe en **-ado** (-ar) ou **-ido** (-er, -ir). Le participe est **invariable**." },
        { h: "Irréguliers", t: "hacer → **hecho**, ver → **visto**, decir → **dicho**, escribir → **escrito**, poner → **puesto**, volver → **vuelto**." },
        { h: "Quand ?", t: "Période non terminée : **hoy, esta semana, este año, nunca, ya, todavía no**." }
      ],
      example: "Esta mañana he jugado al tenis y he visto a mis amigos.",
      keys: ["Toujours haber", "Participe invariable", "hecho, visto, dicho"],
      trap: "Utiliser ser ou tener comme auxiliaire : seul haber convient.",
      tip: "Haber et le participe sont collés : rien entre les deux."
    },
    videos: [ { label: "Pretérito perfecto", q: "pretérito perfecto espagnol explication collège" } ],
    quiz: [
        { type: "qcm", q: "Yo ___ ganado el partido de tenis.", a: ["he", "ha", "has", "soy"], why: "yo he.", emoji: "🏆", art: "trophy" },
        { type: "input", q: "« He ___ mucho deporte. » Quel est le participe passé de « hacer » ?", ok: ["hecho"], why: "Irrégulier : hecho.", emoji: "🏋️" },
        { type: "match", q: "Débrief du match de tennis : associe l'infinitif à sa phrase.", pairs: [["ver", "he visto el partido"], ["decir", "he dicho « ¡fuera! »"], ["escribir", "he escrito al entrenador"], ["poner", "he puesto la red"]], why: "Les participes irréguliers.", emoji: "✍️" },
        { type: "vf", q: "Dans « Ellas han ganado el partido de dobles », le participe s'accorde au féminin.", ok: false, why: "Avec haber, le participe reste invariable : ganado.", emoji: "🥇" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Todavía no", "he", "terminado", "el entrenamiento"], why: "Haber + participe inséparables.", emoji: "⏱️" },
        { type: "qcm", q: "Participe de « correr » (courir) ?", a: ["corrido", "corrado", "corredo", "córrido"], why: "-er → -ido.", emoji: "🏃" },
        { type: "vf", q: "« Nunca he jugado al tenis » signifie « je n'ai jamais joué au tennis ».", ok: true, why: "nunca = jamais.", emoji: "🎾" },
        { type: "qcm", q: "¿___ visto la final de tenis? (tú)", a: ["Has", "He", "Han", "Eres"], why: "tú has.", emoji: "📺" }
      ]
  },
  {
    id: "3e-espagnol-indefinido",
    title: "Le passé simple (indefinido)",
    theme: "Grammaire",
    emoji: "🕰️",
    art: "quill",
    sheet: {
      hook: "« Ayer gané en dos sets. » En espagnol, le passé simple n'est pas réservé aux contes : on le parle vraiment.",
      blocks: [
        { h: "Réguliers", t: "- -ar : habl**é**, habl**aste**, habl**ó**, habl**amos**, habl**asteis**, habl**aron**\n- -er/-ir : com**í**, com**iste**, com**ió**, com**imos**, com**isteis**, com**ieron**" },
        { h: "Ser et ir", t: "Mêmes formes ! **fui, fuiste, fue, fuimos, fuisteis, fueron**. Le contexte fait la différence." },
        { h: "Autres irréguliers", t: "tener → **tuve**, hacer → **hice** (él **hizo**), estar → **estuve**, poder → **pude**." }
      ],
      example: "Ayer fui al club, jugué al tenis y volví tarde.",
      keys: ["Fait passé terminé", "Accents : hablé, habló", "fui = je fus / j'allai"],
      trap: "Oublier l'accent : « hablo » (je parle) n'est pas « habló » (il parla).",
      tip: "L'accent, c'est le tampon « passé » sur le verbe."
    },
    videos: [ { label: "Le passé simple espagnol", q: "pretérito indefinido explication espagnol collège" } ],
    quiz: [
        { type: "qcm", q: "Ayer yo ___ con mi entrenador de tenis. (hablar)", a: ["hablé", "hablo", "habló", "hable"], why: "1re personne : -é.", emoji: "💬" },
        { type: "qcm", q: "Passé simple : ayer Yanis ___ diez kilómetros. (correr)", a: ["corrió", "corrí", "corré", "corría"], why: "3e personne : -ió.", emoji: "🏃" },
        { type: "input", q: "« Ayer ___ al estadio. » Passé simple de « ir » avec yo ?", ok: ["fui"], why: "Comme ser.", emoji: "🏟️" },
        { type: "vf", q: "« Fui al partido » et « Fui capitán » : « ser » et « ir » ont les mêmes formes au passé simple.", ok: true, why: "fui, fuiste, fue...", emoji: "👑" },
        { type: "match", q: "Après le tie-break, tu racontes (yo) : associe.", pairs: [["tener", "tuve un punto de partido"], ["hacer", "hice un ace"], ["estar", "estuve en la pista"], ["poder", "pude ganar"]], why: "Irréguliers forts.", emoji: "💪" },
        { type: "vf", q: "Sur le court, « gano » et « ganó » veulent dire la même chose.", ok: false, why: "Je gagne / il (ou elle) gagna.", emoji: "🔎" },
        { type: "order", q: "Récite « correr » (courir) au passé simple : yo, tú, él, nosotros.", items: ["corrí", "corriste", "corrió", "corrimos"], why: "Terminaisons -er.", emoji: "🔁" },
        { type: "qcm", q: "Pour raconter ton match de tennis au passé simple, quel mot convient le mieux ?", a: ["ayer", "mañana", "ahora", "todavía"], why: "ayer = hier.", emoji: "📅" }
      ]
  },
  {
    id: "3e-espagnol-imperfecto",
    title: "L'imparfait",
    theme: "Grammaire",
    emoji: "🧸",
    art: "castle",
    sheet: {
      hook: "« Cuando era pequeño, mi raqueta era más grande que yo… » Ouvre l'album des souvenirs !",
      blocks: [
        { h: "Réguliers", t: "- -ar : habl**aba**, habl**abas**, habl**aba**, habl**ábamos**, habl**abais**, habl**aban**\n- -er/-ir : com**ía**, com**ías**, com**ía**, com**íamos**, com**íais**, com**ían**" },
        { h: "Trois irréguliers", t: "**ser** : era, eras, era, éramos, erais, eran\n**ir** : iba, ibas, iba...\n**ver** : veía, veías, veía..." },
        { h: "Emploi", t: "Habitudes et descriptions dans le passé : **antes, siempre, todos los días**." }
      ],
      example: "Antes jugaba al tenis en el jardín todos los días y comía muchos helados.",
      keys: ["-aba ou -ía", "3 irréguliers : ser, ir, ver", "yo = él"],
      trap: "Oublier l'accent de -ía : comía, vivía.",
      tip: "Seulement trois rebelles : SER, IR, VER."
    },
    videos: [ { label: "L'imparfait espagnol", q: "imparfait espagnol explication collège" } ],
    quiz: [
        { type: "qcm", q: "De niño, yo ___ al tenis. (jugar)", a: ["jugaba", "juegaba", "jugía", "juego"], why: "Pas de diphtongue à l'imparfait.", emoji: "🎾" },
        { type: "input", q: "« De niño, yo ___ portero. » Imparfait de « ser » avec yo ?", ok: ["era"], why: "Irrégulier.", emoji: "🧤" },
        { type: "qcm", q: "De niños, nosotros ___ al club de tenis en bici cada tarde. (ir)", a: ["íbamos", "vamos", "fuimos", "iríamos"], why: "Habitude passée : imparfait de ir.", emoji: "🚲" },
        { type: "vf", q: "Bonne nouvelle à l'entraînement : à l'imparfait, seuls ser, ir et ver sont irréguliers.", ok: true, why: "Tous les autres sont réguliers.", emoji: "🎯" },
        { type: "match", q: "Souvenirs d'un ancien champion de tennis : associe les repères.", pairs: [["antes", "avant"], ["siempre", "toujours"], ["a veces", "parfois"], ["nunca", "jamais"]], why: "Les repères.", emoji: "⏳" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Cuando era pequeña,", "mi abuela me", "llevaba", "a jugar al tenis"], why: "Habitude : imparfait.", emoji: "📖" },
        { type: "vf", q: "À l'imparfait, « corria » (courait) s'écrit sans accent.", ok: false, why: "corría.", emoji: "✏️" },
        { type: "qcm", q: "Antes, ellos ___ al lado de las pistas de tenis. (vivir)", a: ["vivían", "vivaban", "vivimos", "viven"], why: "-ir : -ían.", emoji: "🏡" }
      ]
  },
  {
    id: "3e-espagnol-futuro",
    title: "Parler de ses projets",
    theme: "Grammaire",
    emoji: "🚀",
    art: "robot",
    sheet: {
      hook: "Championne de tennis, entraîneur ou kiné ? Dis-le en espagnol.",
      blocks: [
        { h: "Futur proche", t: "**ir a** + infinitif : Voy a estudiar." },
        { h: "Futur simple", t: "**Infinitif entier** + **é, ás, á, emos, éis, án** : hablaré, comerás, vivirá." },
        { h: "Irréguliers", t: "tener → **tendré**, hacer → **haré**, poder → **podré**, salir → **saldré**, decir → **diré**.\nSouhait : **Me gustaría** ser..." }
      ],
      example: "Este verano voy a ir a un campamento de tenis. Algún día seré entrenador.",
      keys: ["ir a + infinitif", "Futur : infinitif + é, ás, á...", "Me gustaría = j'aimerais"],
      trap: "Oublier le « a » : « voy a comer », pas « voy comer ».",
      tip: "Au futur, on ne coupe rien : on ajoute à l'infinitif."
    },
    videos: [ { label: "Le futur en espagnol", q: "futur espagnol ir a infinitif explication collège" } ],
    quiz: [
        { type: "qcm", q: "Mañana voy ___ jugar al tenis.", a: ["a", "de", "en", "que"], why: "ir a + infinitif.", emoji: "🎾" },
        { type: "input", q: "Balle de match ! Futur de « ganar » (gagner) avec yo ?", ok: ["ganaré", "ganare"], why: "Infinitif + é.", emoji: "🏆", art: "trophy" },
        { type: "match", q: "Promesses d'un futur champion de tennis : associe (yo, au futur).", pairs: [["tener", "tendré una raqueta nueva"], ["hacer", "haré deporte"], ["salir", "saldré a la pista"], ["decir", "diré « ¡vamos! »"]], why: "Radicaux irréguliers.", emoji: "🔧" },
        { type: "vf", q: "« Voy jugar al tenis de mesa » est correct.", ok: false, why: "Voy a jugar.", emoji: "🏓" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Me gustaría", "ser", "entrenadora", "de tenis"], why: "Exprimer un souhait.", emoji: "🌟" },
        { type: "qcm", q: "Tú ___ cerca del estadio. (vivir, futur)", a: ["vivirás", "vivás", "viverás", "vivirá"], why: "vivir + ás.", emoji: "🏟️" },
        { type: "vf", q: "« Ganaré, correré, viviré » : au futur, -ar, -er et -ir ont les mêmes terminaisons.", ok: true, why: "é, ás, á, emos, éis, án.", emoji: "🔁" },
        { type: "qcm", q: "« Algún día jugaré en Wimbledon. » Que signifie « algún día » ?", a: ["un jour", "aucun jour", "tous les jours", "le jour même"], why: "Un jour, à l'avenir.", emoji: "🌅" }
      ]
  },
  {
    id: "3e-espagnol-latinoamerica",
    title: "Découvrir l'Amérique latine",
    theme: "Rencontres avec d'autres cultures",
    emoji: "🗿",
    art: "temple",
    sheet: {
      hook: "Les Mayas et les Aztèques jouaient déjà à la balle sur de vrais terrains ! Pyramides, cités, chocolat : le programme est alléchant.",
      blocks: [
        { h: "Avant 1492", t: "Les **Mayas** (Yucatán, Guatemala), les **Aztèques** (centre du Mexique, capitale **Tenochtitlan**), les **Incas** (Andes, capitale **Cuzco**)." },
        { h: "La conquête", t: "**1492** : Christophe Colomb arrive en Amérique. Au XVIe siècle, **Cortés** conquiert l'Empire aztèque et **Pizarro** l'Empire inca." },
        { h: "Indépendances", t: "Au début du **XIXe siècle**, la plupart des colonies s'émancipent, avec des figures comme **Simón Bolívar** et **San Martín**." }
      ],
      example: "Los incas construyeron Machu Picchu en los Andes.",
      keys: ["Aztèques : Mexique", "Incas : Andes", "1492 : Colomb"],
      trap: "Mélanger Aztèques (Mexique) et Incas (Pérou).",
      tip: "Inca et Andes, Aztèque et Mexique : chacun sa montagne."
    },
    videos: [ { label: "Mayas, Aztèques, Incas", q: "Mayas Aztèques Incas documentaire pédagogique collège" } ],
    quiz: [
        { type: "match", q: "Mayas et Aztèques jouaient déjà à la balle ! Associe chaque peuple à sa cité.", pairs: [["Incas", "Cuzco"], ["Aztèques", "Tenochtitlan"], ["Mayas", "Chichén Itzá"]], why: "Chaque civilisation, sa cité.", emoji: "🏛️" },
        { type: "input", q: "Chrono historique : en quelle année Colomb arrive-t-il en Amérique ?", ok: ["1492"], why: "Le 12 octobre 1492.", emoji: "⏱️" },
        { type: "qcm", q: "Qui a conquis l'Empire aztèque ?", a: ["Hernán Cortés", "Francisco Pizarro", "Simón Bolívar", "Cristóbal Colón"], why: "Entre 1519 et 1521.", emoji: "⚔️" },
        { type: "vf", q: "Les Incas, avec leurs coureurs-messagers (les chasquis), vivaient dans les Andes.", ok: true, why: "Autour du Pérou actuel.", emoji: "🏃" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Arrivée de Colomb", "Chute de Tenochtitlan", "Époque de Bolívar"], why: "1492, 1521, début XIXe.", emoji: "📅" },
        { type: "vf", q: "Simón Bolívar, qui a donné son nom aux Jeux bolivariens, était un conquistador du XVIe siècle.", ok: false, why: "C'est un héros des indépendances (XIXe).", emoji: "🏅" },
        { type: "qcm", q: "Quelle capitale actuelle est bâtie sur Tenochtitlan, où les Aztèques jouaient à la balle ?", a: ["Ciudad de México", "Lima", "La Habana", "Quito"], why: "Mexico a été bâtie sur ses ruines.", emoji: "🏙️" },
        { type: "qcm", q: "Une course de trail traverse « la selva ». Que veut dire ce mot ?", a: ["la forêt tropicale", "le sel", "la montagne", "la plage"], why: "La jungle.", emoji: "🌴" }
      ]
  },
  {
    id: "3e-espagnol-redes",
    title: "Réseaux et débats",
    theme: "Langages",
    emoji: "📱",
    art: "phone",
    sheet: {
      hook: "Pour ou contre le portable au club de sport ? Il va falloir argumenter, et en espagnol, por favor.",
      blocks: [
        { h: "Le numérique", t: "**el móvil** (le portable), **las redes sociales** (les réseaux sociaux), **la pantalla** (l'écran), **subir** (mettre en ligne), **descargar** (télécharger), **compartir** (partager)." },
        { h: "Donner son avis", t: "- **Creo que** / **Pienso que**...\n- **Desde mi punto de vista**... (De mon point de vue)\n- **Estoy de acuerdo** / **No estoy de acuerdo**." },
        { h: "Organiser ses idées", t: "**Primero** (d'abord), **además** (de plus), **sin embargo** (cependant), **por un lado... por otro lado** (d'un côté... de l'autre), **en conclusión**." }
      ],
      example: "Por un lado, las redes sociales ayudan a los deportistas. Sin embargo, por otro lado, les quitan mucho tiempo.",
      keys: ["Estoy de acuerdo (verbe estar)", "sin embargo = cependant", "compartir = partager"],
      trap: "« Soy de acuerdo » : on dit « Estoy de acuerdo ».",
      tip: "Un bon paragraphe : une idée, un « además », un « sin embargo »."
    },
    videos: [ { label: "Donner son opinion", q: "donner son opinion en espagnol expressions collège" } ],
    quiz: [
        { type: "qcm", q: "Après son match de tennis, Jade veut « subir una foto ». Cela signifie :", a: ["mettre une photo en ligne", "récupérer une photo sur son appareil", "effacer une photo", "retoucher une photo"], why: "subir = monter, mettre en ligne. Récupérer : descargar.", emoji: "📤" },
        { type: "qcm", q: "« ¡La pelota ha entrado! » — « Yo ___ de acuerdo. »", a: ["estoy", "soy", "tengo", "hago"], why: "estar de acuerdo.", emoji: "🤝" },
        { type: "input", q: "Tu veux « partager » la vidéo du match de tennis. Comment dit-on « partager » ?", ok: ["compartir"], why: "compartir.", emoji: "🔗" },
        { type: "match", q: "Le soir du tournoi de tennis, sur ton portable : associe.", pairs: [["el móvil", "le portable"], ["la pantalla", "l'écran"], ["descargar", "télécharger"], ["las redes", "les réseaux"]], why: "Le vocabulaire connecté.", emoji: "💻" },
        { type: "vf", q: "Dans « Juega bien al tenis; sin embargo, pierde », « sin embargo » signifie « cependant ».", ok: true, why: "Pour nuancer.", emoji: "⚖️" },
        { type: "vf", q: "Dans « La tenista es rápida y, además, fuerte », « además » introduit une opposition.", ok: false, why: "Il ajoute une idée : de plus.", emoji: "➕" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Desde mi punto de vista,", "los vídeos de tenis son", "muy útiles"], why: "Avis, sujet, verbe, adjectif.", emoji: "💬" },
        { type: "qcm", q: "Complète : « Por un lado, el tenis es divertido; ___, es difícil. »", a: ["por otro lado", "por fin", "por favor", "por eso"], why: "D'un côté..., de l'autre...", emoji: "↔️" }
      ]
  },
  {
    id: "3e-espagnol-instituto",
    title: "La vie à l'instituto",
    theme: "École et société",
    emoji: "🏫",
    art: "book",
    sheet: {
      hook: "En Espagne, le lycée note sur 10 et les cours finissent souvent tôt : du temps pour le sport ! Alors, tentant ?",
      blocks: [
        { h: "Le système", t: "La **ESO** (Educación Secundaria Obligatoria) va d'environ **12 à 16 ans**. Ensuite vient le **bachillerato** (2 ans). Au bachillerato, les notes vont de **0 à 10** (il faut 5) ; en ESO, le bulletin donne des mentions, d'**Insuficiente** à **Sobresaliente**." },
        { h: "Le vocabulaire", t: "**la asignatura** (la matière), **los deberes** (les devoirs), **el recreo** (la récré), **aprobar** (réussir), **suspender** (rater)." },
        { h: "L'obligation", t: "- **tener que** + infinitif : Tengo que estudiar. (Je dois)\n- **hay que** + infinitif : Hay que respetar las normas. (Il faut)\n- **se puede / no se puede** (on peut / on ne peut pas)" }
      ],
      example: "Hoy tengo que hacer los deberes de mates antes del partido, porque mañana hay un examen y quiero aprobar.",
      keys: ["ESO : 12-16 ans", "tener que = devoir, hay que = il faut", "aprobar ≠ suspender"],
      trap: "Faux ami : « suspender » un examen, c'est le **rater**, pas être exclu.",
      tip: "Hay que : valable pour tout le monde. Tengo que : valable pour moi."
    },
    videos: [ { label: "L'école en Espagne", q: "système scolaire espagnol ESO expliqué en français" } ],
    quiz: [
        { type: "qcm", q: "Noah part en Espagne pour un échange de tennis. Là-bas, la ESO, c'est :", a: ["l'enseignement secondaire obligatoire", "le baccalauréat", "l'école maternelle", "l'université"], why: "Educación Secundaria Obligatoria, d'environ 12 à 16 ans.", emoji: "🎒" },
        { type: "vf", q: "Pas de 15-30 à l'école : au bachillerato, en Espagne, les notes vont de 0 à 10.", ok: true, why: "La moyenne est à 5. En ESO, le bulletin donne des mentions.", emoji: "🔟" },
        { type: "qcm", q: "Complète (il faut) : ___ que entrenar para aprobar Educación Física.", a: ["Hay", "Hace", "Es", "Está"], why: "Il faut : hay que.", emoji: "🏃" },
        { type: "input", q: "Complète avec « tener » : Tú ___ que hacer el calentamiento.", ok: ["tienes"], why: "tú tienes que.", emoji: "🤸" },
        { type: "match", q: "À la récré, on parle tennis et école. Associe.", pairs: [["la asignatura", "la matière"], ["el recreo", "la récré"], ["los deberes", "les devoirs"], ["suspender", "rater un examen"]], why: "La vie scolaire.", emoji: "🔔" },
        { type: "vf", q: "« Aprobar un examen de natación » signifie le rater.", ok: false, why: "Aprobar = le réussir.", emoji: "🏊" },
        { type: "order", q: "Remets dans l'ordre.", items: ["En la pista de tenis", "no se puede", "usar el móvil"], why: "Interdiction : no se puede + infinitif.", emoji: "📵" },
        { type: "qcm", q: "Yanis joue au basket avec « el instituto ». En Espagne, ce mot désigne en général :", a: ["un établissement d'enseignement secondaire", "un institut de beauté", "une université", "une école maternelle"], why: "On y suit la ESO et le bachillerato.", emoji: "🏀" }
      ]
  },
  {
    id: "3e-espagnol-migraciones",
    title: "Partir vivre ailleurs",
    theme: "Voyages et migrations",
    emoji: "🌍",
    art: "globe",
    sheet: {
      hook: "Quitter ses potes, sa langue, son club de foot : émigrer, c'est un sacré saut. Des millions d'hispanophones l'ont fait.",
      blocks: [
        { h: "Dans les deux sens", t: "À la fin du XIXe et au début du XXe siècle, beaucoup d'Espagnols partent vers l'**Argentine** ou **Cuba**. Aujourd'hui, l'Espagne accueille de nombreuses personnes venues d'**Amérique latine** et du **Maroc**." },
        { h: "Vers le Nord", t: "La frontière entre le **Mexique** et les **États-Unis** dépasse **3 000 km**. Aux États-Unis, plus de 60 millions de personnes sont hispaniques (recensement de 2020)." },
        { h: "Parler du temps", t: "- **desde** + date : desde 2020 (depuis)\n- **desde hace** + durée : desde hace tres años (depuis)\n- **hace** + durée : Llegó hace un año. (il y a)" }
      ],
      example: "Mi tío emigró a Canadá hace diez años y vive allí desde entonces: ¡hasta juega al hockey!",
      keys: ["desde + date", "desde hace + durée", "hace + durée = il y a"],
      trap: "« Desde tres años » : devant une durée, il faut « desde hace ».",
      tip: "Une date ? desde. Un chrono ? desde hace."
    },
    videos: [ { label: "desde et desde hace", q: "desde, desde hace, hace espagnol explication" } ],
    quiz: [
        { type: "qcm", q: "Juego al tenis ___ 2020.", a: ["desde", "desde hace", "hace", "en desde"], why: "Devant une date : desde.", emoji: "📅" },
        { type: "qcm", q: "Entreno en este club de tenis ___ tres años.", a: ["desde hace", "desde", "para", "en"], why: "Devant une durée : desde hace.", emoji: "⏳" },
        { type: "input", q: "Complète (il y a) : Mi entrenadora llegó a Francia ___ veinte años.", ok: ["hace"], why: "hace + durée = il y a.", emoji: "🧢" },
        { type: "match", q: "Tournoi de tennis à l'étranger : associe.", pairs: [["emigrar", "émigrer"], ["la frontera", "la frontière"], ["el pasaporte", "le passeport"], ["el extranjero", "l'étranger"]], why: "Le vocabulaire du départ.", emoji: "🛂" },
        { type: "vf", q: "La frontière entre le Mexique et les États-Unis mesure plus de 3 000 km.", ok: true, why: "Environ 3 100 km.", emoji: "🗺️" },
        { type: "vf", q: "Une joueuse de tennis partie vivre dans un autre pays y est « una inmigrante ».", ok: true, why: "Vu depuis le pays d'arrivée.", emoji: "🛬" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Mi entrenador", "se fue a Argentina", "en busca de", "trabajo"], why: "Sujet, verbe, destination, but.", emoji: "🚢" },
        { type: "qcm", q: "Vers 1900, avant la première Coupe du monde (1930), beaucoup d'Espagnols émigrent vers :", a: ["l'Argentine et Cuba", "la Chine et le Japon", "la Russie et la Pologne", "l'Islande et la Norvège"], why: "Cap sur l'Amérique hispanophone.", emoji: "⛵" }
      ]
  }
  ]
});
REV.add({
  level: "2de",
  subject: "espagnol",
  chapters: [
  {
    id: "2de-espagnol-subjuntivo",
    title: "Le subjonctif présent",
    theme: "Grammaire",
    emoji: "🌀",
    art: "dice",
    sheet: {
      hook: "« ¡Ojalá gane el partido! » Le mode des souhaits, très utile depuis les gradins.",
      blocks: [
        { h: "Formation", t: "Radical du « yo » au présent + voyelle inversée :\n- -ar → **-e** : hable, hables, hable, hablemos, habléis, hablen\n- -er/-ir → **-a** : coma, comas, coma, comamos, comáis, coman" },
        { h: "Irréguliers", t: "ser → **sea**, ir → **vaya**, haber → **haya**, saber → **sepa**, estar → **esté**, dar → **dé**. tener → **tenga**, hacer → **haga**." },
        { h: "Déclencheurs", t: "**Quiero que**, **es necesario que**, **ojalá**, **para que**, **cuando** + futur : Cuando **llegues**, llámame." }
      ],
      example: "Espero que tengas un buen partido y que no llueva.",
      keys: ["-ar → e ; -er/-ir → a", "Quiero que + subjonctif", "cuando (futur) + subjonctif"],
      trap: "« Cuando llegarás » : en espagnol, c'est « cuando llegues ».",
      tip: "Les verbes échangent leurs voyelles comme des potes leurs sweats."
    },
    videos: [ { label: "Le subjonctif présent", q: "subjonctif présent espagnol explication lycée" } ],
    quiz: [
        { type: "qcm", q: "Quiero que tú ___ al juez de silla. (hablar)", a: ["hables", "hablas", "habla", "hablarás"], why: "-ar → -es.", emoji: "🗣️" },
        { type: "input", q: "« ¡Ojalá ___ capitana del equipo de tenis! » Subjonctif présent de « ser » avec yo ?", ok: ["sea"], why: "Irrégulier.", emoji: "✨" },
        { type: "qcm", q: "Cuando ___ mayor, jugaré en Roland-Garros. (ser, yo)", a: ["sea", "seré", "soy", "sería"], why: "cuando + futur → subjonctif.", emoji: "🎾" },
        { type: "match", q: "Consignes du coach de tennis : associe l'infinitif à la bonne forme.", pairs: [["ir", "que vaya a la red"], ["tener", "que tenga paciencia"], ["hacer", "que haga deporte"], ["saber", "que sepa perder"]], why: "Les irréguliers.", emoji: "🧠" },
        { type: "vf", q: "« ¡Ojalá ganemos el torneo de tenis! » exprime un souhait.", ok: true, why: "Pourvu que nous gagnions !", emoji: "🤞" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Es necesario", "que", "entrenes", "más"], why: "Obligation + subjonctif.", emoji: "🏋️" },
        { type: "vf", q: "Au subjonctif, « correr » donne « corre » avec yo.", ok: false, why: "corra.", emoji: "🏃" },
        { type: "qcm", q: "Te explico el tie-break para que lo ___. (entender, tú)", a: ["entiendas", "entiendes", "entenderás", "entender"], why: "para que + subjonctif.", emoji: "💡" }
      ]
  },
  {
    id: "2de-espagnol-imperativo",
    title: "L'impératif et la défense",
    theme: "Grammaire",
    emoji: "📣",
    art: "theatre",
    sheet: {
      hook: "« ¡Corre! ¡Ven! ¡No toques mi raqueta! » Le mode des coachs, des parents et des petits frères.",
      blocks: [
        { h: "Affirmatif (tú)", t: "Comme la 3e personne du présent : **habla, come, escribe**." },
        { h: "Les huit irréguliers", t: "decir → **di**, hacer → **haz**, ir → **ve**, poner → **pon**, salir → **sal**, ser → **sé**, tener → **ten**, venir → **ven**." },
        { h: "Défense et vosotros", t: "**No + subjonctif** : no hables, no comas. Vosotros affirmatif : r → **d** (hablad, comed, venid)." }
      ],
      example: "Haz tu calentamiento y no uses el móvil en la pista.",
      keys: ["tú : habla, come", "Défense : no + subjonctif", "Pronoms collés à l'affirmatif : ¡Dímelo!"],
      trap: "« No habla » veut dire « il ne parle pas ». La défense : « No hables ».",
      tip: "Di, haz, ve, pon, sal, sé, ten, ven : huit ordres éclair."
    },
    videos: [ { label: "L'impératif espagnol", q: "impératif et défense espagnol explication lycée" } ],
    quiz: [
        { type: "input", q: "« ¡___ un ace! » Impératif (tú) de « hacer » ?", ok: ["haz"], why: "Irrégulier.", emoji: "🎾" },
        { type: "qcm", q: "¡No ___ durante el punto! (hablar, tú)", a: ["hables", "habla", "hablas", "hablar"], why: "Défense : subjonctif.", emoji: "🤫" },
        { type: "match", q: "Ordres de l'entraîneur de tennis : associe l'infinitif à l'ordre.", pairs: [["venir", "¡ven a la red!"], ["poner", "¡pon la red!"], ["salir", "¡sal a la pista!"], ["decir", "¡di el marcador!"], ["tener", "¡ten paciencia!"]], why: "Les courts irréguliers.", emoji: "⚡" },
        { type: "qcm", q: "Vosotros : ¡___ más despacio! (correr)", a: ["Corred", "Corréis", "Corre", "Corren"], why: "r → d.", emoji: "🏃" },
        { type: "vf", q: "À l'impératif affirmatif, le pronom se colle au verbe, comme dans « ¡Pásamela! » (la balle).", ok: true, why: "¡Pásamela! = passe-la-moi !", emoji: "🏐" },
        { type: "vf", q: "« ¡No ven a la red! » est bien la défense de « venir » (tú).", ok: false, why: "¡No vengas a la red!", emoji: "🙅" },
        { type: "order", q: "Remets la défense dans l'ordre.", items: ["No", "me", "tires", "la pelota"], why: "Pronom avant le verbe à la forme négative.", emoji: "🙉" },
        { type: "qcm", q: "« ¡___ el marcador! » Impératif (tú) de « escribir » ?", a: ["Escribe", "Escribes", "Escriba", "Escribid"], why: "Comme la 3e personne du présent.", emoji: "📝" }
      ]
  },
  {
    id: "2de-espagnol-condicional",
    title: "Conditionnel et hypothèses",
    theme: "Grammaire",
    emoji: "💭",
    art: "robot",
    sheet: {
      hook: "Si tu gagnais un grand tournoi, tu ferais quoi ? Réponse attendue en espagnol !",
      blocks: [
        { h: "Formation", t: "**Infinitif + ía, ías, ía, íamos, íais, ían** : hablaría, comería, viviría." },
        { h: "Irréguliers", t: "Mêmes radicaux qu'au futur : **tendría, haría, podría, saldría, diría, pondría, vendría**." },
        { h: "L'hypothèse", t: "**Si + imparfait du subjonctif**, conditionnel : Si **tuviera** dinero, **viajaría**. Poli : **¿Podrías** ayudarme?" }
      ],
      example: "Si fuera presidente, haría más pistas de tenis.",
      keys: ["Infinitif + ía", "Radicaux du futur", "Si tuviera..., + conditionnel"],
      trap: "Mettre le conditionnel après « si » : « si tendría » est incorrect.",
      tip: "Le conditionnel s'habille en -ía, comme l'imparfait de comer, mais sur l'infinitif entier."
    },
    videos: [ { label: "Le conditionnel espagnol", q: "conditionnel et si hypothèse espagnol explication lycée" } ],
    quiz: [
        { type: "qcm", q: "Yo ___ por todo el mundo para jugar torneos de tenis. (viajar, conditionnel)", a: ["viajaría", "viajaré", "viajaba", "viajé"], why: "Infinitif + ía.", emoji: "✈️" },
        { type: "input", q: "« ___ mi propia pista de tenis. » Conditionnel de « tener » avec yo ?", ok: ["tendría", "tendria"], why: "Radical du futur + ía.", emoji: "🤩", art: "court" },
        { type: "qcm", q: "Si tuviera tiempo, ___ a jugar al tenis.", a: ["aprendería", "aprendiera", "aprendí", "aprenda"], why: "Principale au conditionnel.", emoji: "🎾" },
        { type: "vf", q: "« Si tendría una raqueta, jugaría » est correct.", ok: false, why: "Si tuviera una raqueta, jugaría.", emoji: "❌" },
        { type: "match", q: "Match de rêve : associe (yo, au conditionnel).", pairs: [["hacer", "haría un ace"], ["poder", "podría ganar"], ["decir", "diría « ¡vamos! »"], ["salir", "saldría a la pista"]], why: "Radicaux irréguliers.", emoji: "🔧" },
        { type: "order", q: "Remets la demande polie dans l'ordre.", items: ["¿Podrías", "prestarme", "tu", "raqueta?"], why: "Demande polie.", emoji: "🙏" },
        { type: "vf", q: "« Haré un ace » / « haría un ace » : futur et conditionnel ont les mêmes radicaux irréguliers.", ok: true, why: "tendré / tendría.", emoji: "🔁" },
        { type: "qcm", q: "Si ___ rico, compraría un club de tenis. (yo)", a: ["fuera", "sería", "soy", "seré"], why: "Imparfait du subjonctif.", emoji: "🏆" }
      ]
  },
  {
    id: "2de-espagnol-porpara",
    title: "Por ou para ?",
    theme: "Grammaire",
    emoji: "🎯",
    art: "network",
    sheet: {
      hook: "« Por » ou « para » ? Comme pour une balle sur la ligne, on hésite souvent. On règle ça une bonne fois.",
      blocks: [
        { h: "PARA : la flèche", t: "But, destinataire, destination, échéance : Estudio **para** aprobar. Un regalo **para** ti. Salgo **para** Madrid. Es **para** mañana." },
        { h: "POR : le chemin", t: "Cause, passage, moyen, échange : Gracias **por** todo. Paso **por** el parque. **Por** teléfono. Diez euros **por** la camiseta." },
        { h: "Expressions", t: "**por favor, por eso** (c'est pourquoi), **por fin** (enfin), **por la mañana**, **¿para qué?** (pour quoi faire) / **¿por qué?** (pourquoi)." }
      ],
      example: "Fui a la tienda por la mañana para comprar pelotas para mi hermana.",
      keys: ["para = but et destinataire", "por = cause et passage", "por qué / porque"],
      trap: "Confondre « ¿por qué? » (pourquoi) et « porque » (parce que).",
      tip: "PARA regarde devant (objectif), POR regarde derrière (cause)."
    },
    videos: [ { label: "Por et para", q: "por ou para explication espagnol lycée" } ],
    quiz: [
        { type: "qcm", q: "Esta raqueta es ___ ti.", a: ["para", "por", "a", "de"], why: "Destinataire.", emoji: "🎁", art: "tennis" },
        { type: "qcm", q: "Gracias ___ tus consejos de tenis, entrenador.", a: ["por", "para", "a", "con"], why: "Cause du remerciement.", emoji: "🙏" },
        { type: "input", q: "por ou para ? Entreno mucho ___ ganar.", ok: ["para"], why: "But.", emoji: "🎯" },
        { type: "input", q: "por ou para ? Hablamos del partido ___ teléfono.", ok: ["por"], why: "Moyen.", emoji: "📞" },
        { type: "vf", q: "Dans « Gano porque entreno », « porque » signifie « parce que ».", ok: true, why: "En un mot, sans accent.", emoji: "🏋️" },
        { type: "match", q: "Entendu au club de tennis : associe.", pairs: [["por fin", "enfin"], ["por eso", "c'est pourquoi"], ["por favor", "s'il te plaît"], ["por la noche", "le soir, la nuit"]], why: "Les expressions.", emoji: "🗝️" },
        { type: "vf", q: "Pour dire « le train des supporters pour Sevilla », on utilise « por ».", ok: false, why: "Destination : para Sevilla.", emoji: "🚆" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Las tenistas", "salen", "para", "Barcelona"], why: "Destination avec para.", emoji: "🧳" }
      ]
  },
  {
    id: "2de-espagnol-retratos",
    title: "Portraits et autoportraits",
    theme: "Représentation de soi et rapport à autrui",
    emoji: "🪞",
    art: "palette",
    sheet: {
      hook: "Avant le selfie de victoire, il y avait l'autoportrait : des heures devant le miroir, et aucun filtre.",
      blocks: [
        { h: "Frida Kahlo", t: "Peintre **mexicaine** (1907-1954), elle a peint de nombreux **autorretratos** où elle met en scène sa douleur, ses racines et son identité." },
        { h: "Se décrire", t: "- **Soy** alegre, tímido, generoso (caractère)\n- **Tengo** el pelo rizado, los ojos negros\n- **Me parezco a** mi madre. (Je ressemble à ma mère.)" },
        { h: "Comparer", t: "**más ... que** (plus que), **menos ... que** (moins que), **tan ... como** (aussi que), **el más** ... (le plus)." }
      ],
      example: "Mi hermano es más deportista que yo, pero es tan tímido como mi padre.",
      keys: ["parecerse a = ressembler à", "tan ... como = aussi ... que", "un autorretrato = un autoportrait"],
      trap: "« Más alto como » : avec más, c'est « que » ; « como » va avec « tan ».",
      tip: "TAN et COMO font la paire, comme MÁS et QUE."
    },
    videos: [ { label: "Frida Kahlo", q: "Frida Kahlo autoportrait expliqué lycée" }, { label: "Les comparatifs", q: "comparatifs espagnol más que tan como explication" } ],
    quiz: [
        { type: "qcm", q: "Après le tennis, cap sur le musée : Frida Kahlo est une artiste :", a: ["mexicaine", "argentine", "espagnole", "chilienne"], why: "Née près de Mexico, à Coyoacán.", emoji: "🌺" },
        { type: "qcm", q: "En la pista de tenis, soy ___ rápido como mi padre.", a: ["tan", "tanto", "más", "muy"], why: "tan + adjectif + como.", emoji: "🏃" },
        { type: "input", q: "Complète : Al jugar al tenis, me parezco ___ mi madre.", ok: ["a"], why: "parecerse a.", emoji: "👩" },
        { type: "match", q: "Portraits de l'équipe de tennis : associe.", pairs: [["tímido", "timide"], ["perezoso", "paresseux"], ["alegre", "joyeux"], ["terco", "têtu"]], why: "Les traits de caractère.", emoji: "🎭" },
        { type: "vf", q: "Tel un selfie d'après-match, « un autorretrato » est un portrait que l'artiste fait de sa propre personne.", ok: true, why: "auto = soi-même.", emoji: "🤳" },
        { type: "vf", q: "Œil de juge de ligne : dans « Las Meninas », Velázquez s'est représenté en train de peindre.", ok: true, why: "On le voit avec ses pinceaux, devant une grande toile.", emoji: "👑" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Cada vez más", "jóvenes", "juegan al tenis"], why: "cada vez más = de plus en plus de.", emoji: "📈" },
        { type: "qcm", q: "La joueuse de tennis dit : « Tengo los ojos marrones ». Cela signifie :", a: ["J'ai les yeux marron.", "J'ai les cheveux marron.", "Je porte des lunettes marron.", "J'ai les yeux verts."], why: "los ojos = les yeux.", emoji: "👀" }
      ]
  },
  {
    id: "2de-espagnol-generaciones",
    title: "Grands-parents, parents, ados",
    theme: "Vivre entre générations",
    emoji: "👵",
    art: "network",
    sheet: {
      hook: "« A tu edad, yo ya corría diez kilómetros... » Toutes les familles hispanophones ont leur version de cette phrase.",
      blocks: [
        { h: "La famille", t: "**el abuelo / la abuela**, **el nieto / la nieta** (petit-fils, petite-fille), **los suegros** (beaux-parents), **la brecha generacional** (le fossé des générations)." },
        { h: "soler + infinitif", t: "Pour une **habitude** : **suelo, sueles, suele**, solemos, soléis, **suelen**.\n**Suelo** comer con mis abuelos. (J'ai l'habitude de...)" },
        { h: "Avant et maintenant", t: "**antes** (avant) + imparfait, **ahora** (maintenant) + présent.\n**ya no** (ne... plus), **todavía** (encore), **seguir** + gérondif (continuer à)." }
      ],
      example: "Antes mi abuela jugaba al tenis; ahora suele ver los partidos con nosotros.",
      keys: ["soler (ue) = avoir l'habitude de", "ya no = ne plus", "seguir + gérondif = continuer à"],
      trap: "« Ya no » et « todavía no » ne disent pas la même chose : « ne plus » et « pas encore ».",
      tip: "Suelo, sueles, suele : SOLER se conjugue comme VOLVER."
    },
    videos: [ { label: "Le verbe soler", q: "soler + infinitif espagnol explication lycée" } ],
    quiz: [
        { type: "qcm", q: "Mi abuelo ___ jugar al tenis muy temprano.", a: ["suele", "sole", "soler", "suelo"], why: "soler : o → ue, 3e personne.", emoji: "🌅" },
        { type: "input", q: "Complète avec « soler » : Yo ___ nadar con mis abuelos los domingos.", ok: ["suelo"], why: "yo suelo.", emoji: "🏊" },
        { type: "qcm", q: "« Ya no juego al tenis con mis padres » signifie :", a: ["Je ne joue plus au tennis avec mes parents.", "Je ne joue pas encore au tennis avec mes parents.", "Je joue déjà au tennis avec mes parents.", "Je ne joue jamais au tennis avec mes parents."], why: "ya no = ne plus.", emoji: "🎾" },
        { type: "match", q: "Toute la famille au tournoi de tennis : associe.", pairs: [["el abuelo", "le grand-père"], ["el nieto", "le petit-fils"], ["el suegro", "le beau-père (père du conjoint)"], ["el primo", "le cousin"]], why: "L'arbre généalogique.", emoji: "🌳" },
        { type: "vf", q: "Prolongations à la maison : en Espagne, les jeunes quittent le foyer familial vers 30 ans en moyenne.", ok: true, why: "Bien plus tard que la moyenne de l'Union européenne.", emoji: "🔑" },
        { type: "vf", q: "Une raquette à offrir ? En Espagne, on célèbre la fête des Pères le 19 mars.", ok: true, why: "Le jour de la Saint-Joseph.", emoji: "🎁" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Cuando mi abuela", "era niña,", "jugaba", "al tenis"], why: "Description passée : imparfait.", emoji: "📷" },
        { type: "qcm", q: "Question au changement de côté : « la brecha generacional » désigne :", a: ["le fossé entre les générations", "une fête de famille", "l'héritage d'une maison", "l'âge de la retraite"], why: "brecha = brèche, fossé.", emoji: "🧩" }
      ]
  },
  {
    id: "2de-espagnol-espana",
    title: "Espagne : mémoire et art",
    theme: "Le passé dans le présent",
    emoji: "🎨",
    art: "palette",
    sheet: {
      hook: "Un tableau immense, en noir, blanc et gris, qui crie plus fort que des couleurs : Guernica.",
      blocks: [
        { h: "Guerre et dictature", t: "**Guerra Civil (1936-1939)**, puis dictature de **Franco** jusqu'à sa mort en **1975**." },
        { h: "La Transition", t: "Retour à la démocratie avec le roi **Juan Carlos I** ; **Constitution de 1978**, toujours en vigueur." },
        { h: "Guernica", t: "Peint par **Picasso** en **1937** après le bombardement de la ville basque par l'aviation allemande, avec l'aide italienne. Il est au **musée Reina Sofía**, à Madrid." }
      ],
      example: "En el cuadro vemos una madre que llora, un toro y un caballo.",
      keys: ["1936-1939 : guerre civile", "1975 : mort de Franco", "1978 : Constitution"],
      trap: "Croire que Guernica est au Prado : il est au Reina Sofía.",
      tip: "75 : Franco s'en va ; 78 : la Constitution arrive."
    },
    videos: [ { label: "Guernica de Picasso", q: "Lumni Guernica Picasso analyse" }, { label: "La Transition espagnole", q: "transition démocratique espagnole expliquée lycée" } ],
    quiz: [
        { type: "qcm", q: "Qui a peint « Guernica » ?", a: ["Pablo Picasso", "Salvador Dalí", "Joan Miró", "Diego Velázquez"], why: "En 1937.", emoji: "🖼️" },
        { type: "input", q: "En quelle année Franco est-il mort ?", ok: ["1975"], why: "Novembre 1975.", emoji: "📅" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Début de la guerre civile", "Guernica", "Mort de Franco", "Constitution"], why: "1936, 1937, 1975, 1978.", emoji: "⏳" },
        { type: "vf", q: "La Constitution espagnole actuelle, antérieure aux JO de Barcelone (1992), date de 1978.", ok: true, why: "Approuvée par référendum.", emoji: "📜" },
        { type: "match", q: "Associe.", pairs: [["el cuadro", "le tableau"], ["la guerra", "la guerre"], ["la paz", "la paix"], ["el pintor", "le peintre"]], why: "Le vocabulaire de l'analyse.", emoji: "🔍" },
        { type: "vf", q: "« Guernica » est peint avec des couleurs vives.", ok: false, why: "Noir, blanc et gris.", emoji: "⚫" },
        { type: "qcm", q: "Où peut-on voir « Guernica » ?", a: ["au musée Reina Sofía, à Madrid", "au Louvre, à Paris", "au musée du Prado, à Madrid", "au musée Guggenheim, à Bilbao"], why: "Depuis 1992 au Reina Sofía.", art: "madrid" },
        { type: "qcm", q: "Guernica est une ville :", a: ["du Pays basque", "d'Andalousie", "de Catalogne", "de Galice"], why: "Ville symbole basque.", emoji: "🌳" }
      ]
  },
  {
    id: "2de-espagnol-planeta",
    title: "La ville et la planète de demain",
    theme: "Défis et transitions",
    emoji: "♻️",
    art: "ecosystem",
    sheet: {
      hook: "Aller à l'entraînement en téléphérique ? Ce n'est pas de la science-fiction : à Medellín, il dessert des quartiers perchés.",
      blocks: [
        { h: "Les mots", t: "**el medio ambiente** (l'environnement), **el cambio climático**, **la sequía** (la sécheresse), **las energías renovables** (**solar, eólica**), **reciclar**, **ahorrar** (économiser)." },
        { h: "Des réponses", t: "- **Medellín** (Colombie) relie des quartiers perchés par **téléphérique** (Metrocable)\n- le **Costa Rica** produit la très grande majorité de son électricité avec des énergies renouvelables" },
        { h: "Si... alors", t: "**Si** + présent, + futur : Si **reciclamos**, **protegeremos** el planeta.\nÀ savoir aussi : **hay que** (il faut), **deberíamos** (nous devrions)." }
      ],
      example: "Si usamos más la bici, habrá menos contaminación en la ciudad.",
      keys: ["Si + présent, + futur", "ahorrar = économiser", "eólica = du vent"],
      trap: "Après « si » (condition réalisable), pas de subjonctif présent : « si reciclamos », jamais « si reciclemos ».",
      tip: "Éole était le dieu des vents : l'énergie éolienne, c'est lui."
    },
    videos: [ { label: "Medellín, ville en transition", q: "Medellín metrocable transformation de la ville expliquée" }, { label: "Si + présent en espagnol", q: "la condition avec si en espagnol explication lycée" } ],
    quiz: [
        { type: "qcm", q: "Si no ___ agua en las duchas del club de tenis, habrá problemas graves.", a: ["ahorramos", "ahorremos", "ahorraremos", "ahorraríamos"], why: "si + présent de l'indicatif, puis futur.", emoji: "🚿" },
        { type: "input", q: "Court en gazon tout jaune : comment dit-on « la sécheresse » en espagnol ?", ok: ["la sequía", "la sequia", "sequía", "sequia"], why: "la sequía.", emoji: "🏜️" },
        { type: "match", q: "Un tournoi de tennis écolo : associe.", pairs: [["el medio ambiente", "l'environnement"], ["reciclar", "recycler"], ["ahorrar", "économiser"], ["la contaminación", "la pollution"]], why: "Le vocabulaire de la transition.", emoji: "🌱" },
        { type: "vf", q: "À Medellín, un sportif peut rentrer de l'entraînement en téléphérique, un transport public.", ok: true, why: "Le Metrocable, mis en service en 2004.", emoji: "🚠" },
        { type: "qcm", q: "Un club de tennis passe aux « energías renovables », par exemple :", a: ["la solar y la eólica", "el carbón y el gas", "el petróleo y el carbón", "la gasolina y el diésel"], why: "Soleil et vent.", emoji: "🌞" },
        { type: "vf", q: "On révise au changement de côté : « la energía eólica » est l'énergie du soleil.", ok: false, why: "C'est l'énergie du vent.", emoji: "🌬️" },
        { type: "order", q: "Remets dans l'ordre.", items: ["Si", "vamos al partido", "en bici,", "contaminaremos", "menos"], why: "Si + présent, puis futur.", emoji: "🚲" },
        { type: "qcm", q: "Affiche au club de tennis : « Hay que reducir los residuos ». Cela signifie :", a: ["Il faut réduire les déchets.", "Il faut réduire les vacances.", "Il y a moins d'habitants.", "La pollution a déjà baissé."], why: "los residuos = les déchets.", emoji: "🗑️" }
      ]
  },
  {
    id: "2de-espagnol-recrear",
    title: "Réinventer les classiques",
    theme: "Créer et recréer",
    emoji: "🖌️",
    art: "quill",
    sheet: {
      hook: "Copier le service d'un champion ne suffit pas : le transformer, c'est tout un art. Picasso faisait pareil avec les chefs-d'œuvre.",
      blocks: [
        { h: "Des variations", t: "- En **1957**, **Picasso** peint 58 tableaux d'après **Las Meninas** de Velázquez\n- le Colombien **Fernando Botero** revisite des classiques avec ses formes rondes\n- **Don Quijote** de Cervantes inspire films, BD et chansons" },
        { h: "volver a", t: "**volver a** + infinitif = refaire, faire de nouveau : **Vuelvo a leer** el cuento. (Je relis le conte.)" },
        { h: "como si", t: "**como si** + imparfait du subjonctif : Habla **como si fuera** un experto. (comme s'il était)" }
      ],
      example: "El pintor se inspira en un cuadro famoso y vuelve a pintar la escena como si ocurriera en un estadio.",
      keys: ["volver a + infinitif = re-", "inspirarse en = s'inspirer de", "como si + subjonctif imparfait"],
      trap: "« Inspirarse de » : en espagnol, on s'inspire « en » quelque chose.",
      tip: "Volver a = le préfixe « re- » du français."
    },
    videos: [ { label: "Picasso et Las Meninas", q: "Picasso série Las Meninas expliquée" }, { label: "volver a + infinitif", q: "volver a + infinitif espagnol explication" } ],
    quiz: [
        { type: "qcm", q: "Tel un sportif à l'entraînement, Picasso multiplie les essais : en 1957, toute une série d'après :", a: ["Las Meninas", "La Joconde", "Les Tournesols", "Le Cri"], why: "Le tableau de Velázquez.", emoji: "🖼️" },
        { type: "qcm", q: "« Vuelvo a jugar al tenis » signifie :", a: ["Je joue de nouveau au tennis.", "Je reviens de jouer au tennis.", "J'arrête de jouer au tennis.", "Je commence à jouer au tennis."], why: "volver a = refaire.", emoji: "🔁" },
        { type: "input", q: "Complète : El cartel del torneo de tenis se inspira ___ un cuadro clásico.", ok: ["en"], why: "inspirarse en.", emoji: "💡" },
        { type: "match", q: "Pause culture après l'entraînement : associe.", pairs: [["la obra", "l'œuvre"], ["el lienzo", "la toile"], ["el pincel", "le pinceau"], ["el cuento", "le conte"]], why: "L'atelier de l'artiste.", emoji: "🎨" },
        { type: "vf", q: "Entre deux sets, au musée : Fernando Botero est connu pour ses personnages aux formes rondes et volumineuses.", ok: true, why: "Artiste colombien (1932-2023).", emoji: "🍐" },
        { type: "vf", q: "Lecture au vestiaire : « Don Quijote » est un roman de Miguel de Cervantes.", ok: true, why: "Première partie publiée en 1605.", emoji: "🐴" },
        { type: "order", q: "Remets dans l'ordre.", items: ["La tenista", "volvió a", "ganar", "el torneo"], why: "volver a + infinitif.", emoji: "🏆" },
        { type: "qcm", q: "Après « como si » : « Juega al tenis como si ___ campeón. »", a: ["fuera", "es", "será", "sería"], why: "como si + imparfait du subjonctif.", emoji: "🥇" }
      ]
  },
  {
    id: "2de-espagnol-topicos",
    title: "L'Espagne, pas que la plage",
    theme: "L'Espagne au-delà des clichés",
    emoji: "🕵️",
    art: "madrid",
    sheet: {
      hook: "Soleil, sieste, paella, Nadal : si ta vision de l'Espagne tient en quatre mots, il est temps de l'agrandir.",
      blocks: [
        { h: "Un pays pluriel", t: "**17 comunidades autónomas** (plus Ceuta et Melilla). À côté du castillan : **catalán** (et valencien), **gallego**, **euskera** (basque)." },
        { h: "Des paysages variés", t: "La **Meseta**, grand plateau central ; des montagnes (**Pirineos, Sierra Nevada**) ; un nord **vert et pluvieux** ; deux façades, **Méditerranée** et **Atlantique**." },
        { h: "Nuancer", t: "**no solo... sino también** (non seulement... mais aussi). Après une négation, **sino** corrige : No es rojo, **sino** azul." }
      ],
      example: "España no es solo sol y playa, sino también montañas, deporte, cine y varias lenguas oficiales.",
      keys: ["17 communautés autonomes", "catalán, gallego, euskera", "no... sino = pas... mais"],
      trap: "Croire que le flamenco est la danse de toute l'Espagne : il est avant tout andalou.",
      tip: "SINO répare la phrase niée : « pas ça, sino ça »."
    },
    videos: [ { label: "Les langues d'Espagne", q: "les langues d'Espagne catalan basque galicien expliqué" }, { label: "Sino ou pero", q: "sino, sino que, pero espagnol explication" } ],
    quiz: [
        { type: "qcm", q: "Au Pays basque, terre de la pelote, on parle à côté du castillan :", a: ["euskera", "gallego", "catalán", "portugués"], why: "Le basque, langue sans parenté connue.", emoji: "🤾" },
        { type: "qcm", q: "No es tenis de mesa, ___ tenis.", a: ["sino", "pero", "si no", "aunque"], why: "Correction après une négation : sino.", emoji: "🏓" },
        { type: "input", q: "Tour d'Espagne à vélo : combien l'Espagne compte-t-elle de communautés autonomes ?", ok: ["17", "diecisiete", "dix-sept", "dix sept"], why: "17, plus deux villes autonomes.", emoji: "🚴" },
        { type: "match", q: "Chaque région a son trésor, comme chaque club ses couleurs : associe.", pairs: [["el gallego", "la Galice"], ["el catalán", "la Catalogne"], ["el euskera", "le Pays basque"], ["el flamenco", "l'Andalousie"]], why: "Un pays, des identités.", emoji: "🧩" },
        { type: "vf", q: "Pour le tennis en plein air, aucun souci : il pleut très peu partout en Espagne.", ok: false, why: "Le nord est vert et pluvieux.", emoji: "🌧️" },
        { type: "vf", q: "Supporters et touristes y affluent : l'Espagne est l'un des pays les plus visités au monde.", ok: true, why: "Des dizaines de millions de touristes chaque année.", emoji: "🧳" },
        { type: "order", q: "Remets dans l'ordre.", items: ["España", "no es", "solo fútbol,", "sino también", "tenis"], why: "no solo... sino también.", emoji: "⚽" },
        { type: "qcm", q: "Balle de match : « la Meseta », c'est :", a: ["le grand plateau du centre de l'Espagne", "une petite table", "une danse andalouse", "une côte du sud"], why: "Madrid s'y trouve.", emoji: "🏜️" }
      ]
  }
  ]
});
