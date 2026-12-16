// ============================================================
// CONTENT.TS — Tout le contenu de la page d'accueil en un seul endroit.
// Le contenu propre à chaque secteur (SAAD, SSIAD, lieux de vie)
// est dans lib/sectors.ts.
// Règle d'écriture : une idée par bloc, phrases de 12 à 20 mots.
// ============================================================

export const siteConfig = {
  name: "Cockpit",
  brand: "SAHANEST",
  fullName: "Cockpit",
  tagline: "Les transmissions à la voix, pour tous ceux qui accompagnent",
  description:
    "Un message vocal devient une transmission partagée avec l'équipe, les intervenants et les proches. Domicile, résidences, grand âge, handicap. HDS.",
  url: "https://cockpit-care.com",
  // Recadrage 1200 × 630 de hero-quotidien, produit par npm run images
  ogImage: "/og-cockpit.jpg",
  twitter: "@sahanest",
};

// ─── NAVIGATION ──────────────────────────────────────────────
export const nav = {
  cta: "Demander une démo",
  callback: "Être rappelé",
  trustStrip: ["Hébergement certifié HDS", "Conforme RGPD", "Données en France"],
  menus: [
    {
      label: "Solutions",
      columns: [
        {
          title: "Par structure",
          links: [
            { label: "Aide à domicile", href: "/aide-a-domicile", desc: "SAAD · SAD aide", icon: "home" },
            { label: "Soins à domicile", href: "/soins-a-domicile", desc: "SSIAD · SAD", icon: "stethoscope" },
            { label: "Lieux de vie", href: "/lieux-de-vie", desc: "Résidences seniors · Habitats inclusifs", icon: "building" },
            { label: "Établissements grand âge", href: "/#pour-qui-grand-age", desc: "EHPAD · Résidences autonomie", icon: "heart" },
            { label: "Handicap", href: "/#pour-qui-handicap", desc: "MAS · FAM · Foyers · SAVS · SAMSAH", icon: "users" },
          ],
        },
      ],
    },
    {
      label: "Produit",
      columns: [
        {
          title: "Le cœur",
          links: [
            { label: "Comment ça marche", href: "/#comment-ca-marche", desc: "Un QR code, la voix fait le reste" },
            { label: "Le fil de la personne", href: "/#comment-ca-marche", desc: "Un fil unique par personne" },
          ],
        },
        {
          title: "Les modules",
          links: [
            { label: "Points de vigilance", href: "/#modules", desc: "Chute, fatigue, refus de soins" },
            { label: "Famille", href: "/#modules", desc: "Les proches rassurés" },
            { label: "Pilotage", href: "/#modules", desc: "L'essentiel par e-mail" },
            { label: "Évaluation HAS", href: "/#pourquoi", desc: "Le parcours déjà retracé" },
            { label: "Plans d'action", href: "/#modules", desc: "Du signal à la clôture" },
            { label: "Gestion technique", href: "/#modules", desc: "Les pannes suivies (lieux de vie)" },
          ],
        },
      ],
    },
    {
      label: "Ressources",
      columns: [
        {
          title: "Aller plus loin",
          links: [
            { label: "Sécurité & conformité", href: "/#confiance", desc: "HDS · RGPD · France" },
            { label: "Déploiement", href: "/#confiance", desc: "Opérationnel en deux heures" },
            { label: "FAQ", href: "/faq", desc: "Vos questions, nos réponses" },
            { label: "Notre histoire", href: "/notre-histoire", desc: "Qui sommes-nous" },
            { label: "Contact", href: "/contact", desc: "Parler à l'équipe" },
          ],
        },
      ],
    },
  ],
};

// ─── HERO ────────────────────────────────────────────────────
export const hero = {
  eyebrow: "LES TRANSMISSIONS À LA VOIX, POUR TOUS CEUX QUI ACCOMPAGNENT",
  headline: "Moins d'écran.",
  highlight: "Plus de présence.",
  subheadline:
    "Après chaque moment passé avec une personne, un message vocal suffit. Cockpit en fait une transmission claire et la partage avec l'équipe, les intervenants extérieurs et les proches.",
  cta: { primary: "Demander une démo", secondary: "Être rappelé" },
  structuresLabel: "Pour les structures de l'accompagnement :",
  // Chaque puce ouvre l'onglet correspondant du bloc « Pour qui »
  structures: [
    { label: "Domicile", href: "#pour-qui-domicile" },
    { label: "Résidences seniors", href: "#pour-qui-residences" },
    { label: "Habitat inclusif", href: "#pour-qui-residences" },
    { label: "Établissements grand âge", href: "#pour-qui-grand-age" },
    { label: "Handicap", href: "#pour-qui-handicap" },
  ],
  cards: {
    voice: { title: "Transmission vocale · Mme Martin", sub: "Partagée automatiquement" },
    shared: "Partagée à l'équipe et aux proches",
  },
};

// ─── LOGOS ───────────────────────────────────────────────────
// Les logos sont dans data/clients.ts (avec leur source).
export const trustedBy = {
  headline: "Ils font confiance à Cockpit",
};

// ─── VIDÉO DE PRÉSENTATION ───────────────────────────────────
// Renseigner "src" (YouTube, Vimeo ou /videos/fichier.mp4) pour l'afficher.
// Tant que "src" est vide, la section est masquée en production.
export const video = {
  eyebrow: "EN DEUX MINUTES",
  headline: "Cockpit expliqué",
  highlight: "en deux minutes.",
  subheadline: "Du QR code scanné à la nouvelle reçue par la famille.",
  src: "",
  poster: "",
  showPlaceholderOnline: false,
  media: { label: "Vidéo de présentation Cockpit", hint: "Disponible prochainement" },
};

// ─── POUR QUI (4 onglets) ────────────────────────────────────
// Chaque onglet a son ancre : les puces du haut de page l'ouvrent.
export const pourQui = {
  id: "pour-qui",
  eyebrow: "POUR QUI",
  headline: "Une même façon de transmettre,",
  highlight: "adaptée à votre structure.",
  subheadline:
    "À domicile, en résidence ou en établissement : autour de chaque personne, beaucoup de monde à coordonner. Cockpit relie tout ce monde, sans imposer un logiciel à chacun.",
  tabs: [
    {
      id: "pour-qui-domicile",
      label: "Domicile",
      sub: "SAD (aide et soins)",
      icon: "home",
      photo: "pourqui-domicile",
      title: "Ce qui se dit au domicile, enfin partagé.",
      text: "Vos intervenants voient tout, mais n'ont ni le temps ni l'outil pour l'écrire. Cockpit recueille leurs transmissions, vos appels et vos e-mails dans le suivi de chaque personne.",
      bullets: [
        "Une transmission vocale en moins d'une minute, sur place",
        "Appels, SMS et e-mails rattachés à la bonne personne",
        "Les éléments utiles à l'évaluation HAS rangés au fil de l'eau",
      ],
      metiers: ["Aides à domicile", "Aides-soignants", "Infirmiers", "Responsables de secteur", "Coordination", "Kinés", "Médecins"],
      card: {
        author: "Sophie, aide à domicile",
        time: "aujourd'hui, 9 h 12",
        text: "Jeanne a pris son petit-déjeuner en partie. Vertiges au lever, à surveiller. Elle a le moral : sa fille vient dimanche.",
        tags: ["Repas · En partie", "Vigilance · Vertiges", "Moral · Bon"],
      },
      cta: { label: "Cockpit pour le domicile", href: "/aide-a-domicile" },
      secondary: { label: "Soins à domicile", href: "/soins-a-domicile" },
    },
    {
      id: "pour-qui-residences",
      label: "Résidences seniors",
      sub: "Habitat inclusif",
      icon: "building",
      photo: "pourqui-residence",
      title: "Chaque habitant suivi, chaque proche rassuré.",
      text: "Équipe de la résidence, intervenants extérieurs et familles partagent le même fil. Les envies, les habitudes, les petits signaux et les pannes du logement remontent à la voix et sont suivis jusqu'au bout.",
      bullets: [
        "Le lien avec les intervenants extérieurs, sans application ni compte",
        "La vie sociale et les animations partagées avec les familles, avec l'accord de la personne",
        "La gestion technique par QR code, logement par logement",
      ],
      metiers: ["Accueil", "Animation", "Coordination", "Animateurs de vie sociale et partagée", "Intervenants extérieurs"],
      card: {
        author: "Claire, animatrice",
        time: "aujourd'hui, 16 h 30",
        text: "Belle journée pour Simone. Elle a participé à l'atelier cuisine et a beaucoup ri avec ses voisines. Elle aimerait refaire une tarte la semaine prochaine.",
        tags: ["Vie sociale · Atelier cuisine", "Moral · Au beau fixe", "Envie · Refaire une tarte"],
      },
      cta: { label: "Cockpit pour les lieux de vie", href: "/lieux-de-vie" },
    },
    {
      id: "pour-qui-grand-age",
      label: "Établissements grand âge",
      sub: "EHPAD, résidences autonomie",
      icon: "heart",
      photo: "pourqui-grand-age",
      title: "Du matin à la nuit, rien ne se perd entre les équipes.",
      text: "Aides-soignants, animation, veilleurs de nuit, intervenants extérieurs : chacun dépose ce qu'il a vu, à la voix. L'équipe suivante sait ce qui compte pour le résident, pas seulement ce qui a été fait.",
      bullets: [
        "Des transmissions entre équipes de jour et de nuit, sans ressaisie",
        "Les intervenants extérieurs dans la boucle, sans compte à créer",
        "Les familles informées de la vie de leur proche, avec son accord",
      ],
      metiers: ["Aides-soignants", "Infirmiers", "Animation", "Veilleurs de nuit", "Agents de service", "Kinés", "Médecins coordonnateurs"],
      card: {
        author: "Nadia, aide-soignante de nuit",
        time: "3 h 10",
        text: "M. Lefèvre a mal dormi et a demandé sa fille. Il s'est rendormi après une tisane. À rassurer ce matin : il aime qu'on lui parle de son jardin.",
        tags: ["Sommeil · Agité", "Moral · À surveiller", "Habitude · Parler de son jardin"],
      },
      cta: null,
    },
    {
      id: "pour-qui-handicap",
      label: "Handicap",
      sub: "MAS, FAM, foyers, SAVS, SAMSAH",
      icon: "users",
      photo: "pourqui-handicap",
      title: "Les progrès de chacun, vus par toute l'équipe.",
      text: "Éducateurs, AES, moniteurs-éducateurs, veilleurs, familles et représentants légaux : chacun partage ce qu'il observe, à la voix. Le projet personnalisé s'appuie sur la vie réelle de la personne.",
      bullets: [
        "Les observations du quotidien regroupées dans le suivi de la personne",
        "Un historique utile pour préparer le bilan du projet personnalisé",
        "Familles et représentants légaux informés, dans le respect de ce que la personne accepte de partager",
      ],
      metiers: ["Éducateurs spécialisés", "AES", "Moniteurs-éducateurs", "Veilleurs de nuit", "Chefs de service", "Familles et représentants légaux"],
      card: {
        author: "Thomas, éducateur",
        time: "aujourd'hui, 11 h 05",
        text: "Karim est allé seul à la boulangerie ce matin, pour la première fois. Il était très fier. À valoriser au prochain point sur son projet.",
        tags: ["Autonomie · Progrès", "Moral · Très bon", "Projet personnalisé · À noter"],
      },
      cta: null,
    },
  ],
} as const;

// ─── COMMENT ÇA MARCHE (3 étapes) ────────────────────────────
export const comment = {
  id: "comment-ca-marche",
  eyebrow: "COMMENT ÇA MARCHE",
  headline: "Chacun parle.",
  highlight: "Tout le monde sait.",
  subheadline: "Un QR code à l'entrée du logement ou de la chambre. Aucune application à installer, aucun compte à créer.",
  steps: [
    {
      n: "01",
      title: "On scanne le QR code",
      desc: "À l'entrée du logement ou de la chambre. Ouvert à tous les intervenants, quelle que soit leur structure.",
      photo: "comment-qr-porte",
    },
    {
      n: "02",
      title: "On raconte, comme à un collègue",
      desc: "Moins d'une minute, à voix haute. Cockpit rédige la transmission, fait ressortir l'essentiel et repère les points de vigilance.",
      photo: "comment-dictee",
    },
    {
      n: "03",
      title: "Tout le monde est informé",
      desc: "Collègues, coordination et proches (avec l'accord de la personne) reçoivent la bonne information. Avant d'intervenir, chacun peut écouter un résumé audio des derniers échanges.",
      photo: "comment-briefing",
    },
  ],
} as const;

// ─── LE FIL DE LA PERSONNE (traçabilité du dialogue) ─────────
// Version compacte dans « Comment ça marche », version complète sur les pages Solutions.
export const tracability = {
  id: "tracabilite",
  eyebrow: "TRAÇABILITÉ DU DIALOGUE",
  headline: "Chaque échange, tracé",
  highlight: "sur le tableau de bord de la personne.",
  subheadline:
    "Transmissions vocales, appels, SMS et e-mails arrivent sur une même ligne de temps. Personne n'a rien à recopier.",
  bullets: [
    { title: "Un fil unique par personne", desc: "Équipe, intervenants extérieurs et proches sur le même fil." },
    { title: "Qui a dit quoi, et quand", desc: "Retrouvé en un clic." },
    { title: "Un fil commun", desc: "Même entre structures qui n'ont pas le même logiciel." },
  ],
  card: {
    initials: "JM",
    name: "Jeanne Martin",
    meta: "84 ans · Aide au lever, repas, courses",
    filters: ["Tout", "Transmissions", "Appels", "SMS", "E-mails"],
    rows: [
      { when: "Aujourd'hui 9 h 12", source: "Transmission vocale", who: "Sophie, aide à domicile", text: "Repas pris en partie. Vertiges au lever.", vigilance: true },
      { when: "Hier 18 h 40", source: "Appel · Aircall", who: "Sa fille", text: "Résumé : demande un point sur la fatigue de sa mère." },
      { when: "Hier 14 h 05", source: "SMS", who: "Infirmier libéral", text: "Passage décalé à 16 h jeudi." },
      { when: "14 mars", source: "E-mail · Outlook", who: "Conseil départemental", text: "Renouvellement du plan d'aide APA." },
    ],
    vigilance: { title: "Vertiges au lever", desc: "Ouverte il y a 2 h. Responsable de secteur prévenue." },
  },
};

// ─── MODULES (onglets) ───────────────────────────────────────
export const modules = {
  id: "modules",
  eyebrow: "LES MODULES",
  headline: "Une information captée,",
  highlight: "qui travaille pour vous.",
  subheadline: "Activez les modules utiles à votre structure. Ils partagent tous le même fil.",
  footnote: "Aussi disponible : la gestion technique des logements, avec les pannes signalées à la voix et suivies jusqu'à la réparation.",
  tabs: [
    {
      key: "vigilance",
      tab: "Points de vigilance",
      icon: "alert",
      eyebrow: "MODULE POINTS DE VIGILANCE",
      title: "Un point d'attention signalé, suivi jusqu'à sa clôture.",
      description:
        "L'intervenant raconte ce qu'il a vu. Cockpit repère ce qui mérite une attention (chute, fatigue, refus de soins…) et prévient le responsable tout de suite.",
      bullets: [
        "Repéré automatiquement dans la transmission",
        "Responsable prévenu, plan d'action suivi jusqu'à sa clôture",
        "Les équipes cochent elles-mêmes les actions réalisées, le suivi se met à jour tout seul",
      ],
      for: "Tous secteurs",
    },
    {
      key: "proches",
      tab: "Famille",
      icon: "family",
      eyebrow: "MODULE FAMILLE",
      title: "Le travail de vos équipes, enfin visible par les proches.",
      description:
        "Après chaque moment passé avec la personne, ses proches reçoivent des nouvelles, avec son accord : « Repas pris avec appétit », « Un moment de discussion agréable ».",
      bullets: [
        "Des nouvelles après chaque échange, sans avoir à appeler la structure",
        "Un résumé audio des derniers échanges, même à distance",
        "Ils réagissent depuis leur téléphone, l'échange reste tracé",
      ],
      for: "Tous secteurs",
    },
    {
      key: "synthese",
      tab: "Pilotage",
      icon: "chart",
      eyebrow: "MODULE PILOTAGE",
      title: "Ce que la direction reçoit, sans se connecter.",
      description:
        "Cockpit analyse chaque transmission, repère les points d'attention et dégage les tendances : humeur, activité. Vos équipes se concentrent sur les bonnes personnes, au bon moment.",
      bullets: [
        "Par e-mail, au rythme choisi : quotidien, hebdomadaire ou mensuel",
        "Vigilances ouvertes depuis plus de 48 h, personnes accompagnées sans transmission",
        "Un PDF joint, archivable et transmissible à un financeur",
      ],
      for: "Tous secteurs",
    },
    {
      key: "plans",
      tab: "Plans d'action",
      icon: "grid",
      eyebrow: "PLANS D'ACTION",
      title: "Du signal au plan d'action, sans rien perdre.",
      description:
        "Cockpit croise les signaux du terrain et des proches, puis propose un plan. Le responsable valide.",
      bullets: [
        "Cockpit propose, le responsable valide",
        "Chaque action attribuée et datée",
        "Suivie jusqu'à sa clôture",
      ],
      for: "Tous secteurs",
    },
    {
      key: "technique",
      tab: "Gestion technique",
      icon: "wrench",
      eyebrow: "MODULE GESTION TECHNIQUE",
      title: "Un signalement vocal, suivi jusqu'à la résolution.",
      description:
        "L'équipe scanne le QR code du logement ou des espaces partagés, décrit le problème à voix haute. Cockpit crée la demande et la suit.",
      bullets: [
        "Fuite, éclairage, volet, chauffage, ascenseur…",
        "Demande créée, attribuée et suivie jusqu'à sa clôture",
        "Un historique par logement, consultable en un clic",
      ],
      for: "Lieux de vie",
    },
  ],
};

// ─── OPTIONS ─────────────────────────────────────────────────
export const options = {
  eyebrow: "OPTIONS",
  headline: "Allez plus loin",
  highlight: "avec vos intervenants.",
  items: [
    {
      label: "OPTION 1",
      icon: "play",
      title: "Briefing avant d'intervenir",
      desc: "Avant d'entrer, l'intervenant écoute un résumé audio : ce qui s'est passé lors des derniers échanges, et ce qu'il reste à faire.",
    },
    {
      label: "OPTION 2",
      icon: "check",
      title: "Plan d'action sur le terrain",
      desc: "Les équipes valident elles-mêmes les tâches du plan d'action une fois réalisées. Le suivi se met à jour tout seul.",
    },
  ],
};

// ─── CHIFFRES ────────────────────────────────────────────────
// Les chiffres eux-mêmes sont dans data/chiffres.ts (avec leur source).
export const keyFacts = {
  eyebrow: "EN PRATIQUE",
  headline: "Simple pour le terrain,",
  highlight: "utile pour la direction.",
};

// ─── PREUVES (accueil) ───────────────────────────────────────
// Témoignages : data/temoignages.ts (affichés à partir de 3 validés).
export const preuves = {
  id: "preuves",
  eyebrow: "ILS L'UTILISENT AU QUOTIDIEN",
  headline: "Ce qu'en disent les équipes.",
};

// ─── POURQUOI (4 enjeux) ─────────────────────────────────────
// Le 4e enjeu affiche la frise compacte de « proof » ci-dessous.
export const pourquoi = {
  id: "pourquoi",
  eyebrow: "POURQUOI C'EST IMPORTANT",
  headline: "Quand l'information circule,",
  highlight: "l'accompagnement change.",
  subheadline:
    "Ce qu'un professionnel remarque en cinq minutes peut changer la journée d'une personne. Encore faut-il que ça arrive à ceux qui en ont besoin.",
  enjeux: [
    {
      key: "personne",
      icon: "heart",
      title: "La personne mieux connue",
      text: "Ses habitudes, ses envies, son moral : ce qui compte pour elle est connu de tous ceux qui l'accompagnent, pas seulement de celui qui était là.",
      photo: "pourquoi-personne",
    },
    {
      key: "equipe",
      icon: "users",
      title: "Des équipes reconnues",
      text: "Ce que les professionnels font et remarquent devient visible. Moins d'écrits en fin de journée, plus de temps auprès des personnes.",
      photo: "pourquoi-equipe",
    },
    {
      key: "proches",
      icon: "family",
      title: "Des proches rassurés",
      text: "Les familles reçoivent des nouvelles, avec l'accord de la personne. Les échanges s'appuient sur des faits.",
      photo: "module-famille",
    },
    {
      key: "direction",
      icon: "shield",
      title: "Une direction sereine",
      text: "Un point de vigilance signalé est suivi jusqu'à sa clôture. Dans les établissements et services médico-sociaux, le jour de l'évaluation HAS, le parcours de la personne est déjà retracé.",
      photo: "pourquoi-direction",
      frise: true,
    },
  ],
} as const;

// ─── PREUVE ET ÉVALUATION ────────────────────────────────────
export const proof = {
  id: "evaluation",
  eyebrow: "PREUVE ET ÉVALUATION",
  headline: "Le jour de l'évaluation,",
  highlight: "c'est déjà écrit.",
  subheadline:
    "Tous les cinq ans, un évaluateur choisit une personne accompagnée et demande de reconstituer son parcours : qui est venu, quand, ce qui a été observé, ce qui a été fait. Avec Cockpit, tout est déjà dans son historique.",
  events: [
    { when: "4 au 28 mars", what: "22 visites d'intervenants consignées" },
    { when: "11 mars, 18 h 40", what: "L'infirmière note une fatigue inhabituelle" },
    { when: "16 mars, 9 h 12", what: "L'aide à domicile signale une chute" },
    { when: "16 mars, 11 h 00", what: "Plan d'action ouvert par la responsable" },
    { when: "26 mars, 20 h 05", what: "La fille remercie pour le suivi" },
  ],
  note: "Pensé dans la logique du référentiel d'évaluation HAS des ESSMS",
};

// ─── SÉCURITÉ ────────────────────────────────────────────────
export const security = {
  id: "securite",
  eyebrow: "SÉCURITÉ & CONFORMITÉ",
  headline: "Vos données de santé",
  highlight: "restent en France.",
  subheadline: "Une infrastructure pensée pour les données de santé, dès le premier jour.",
  items: [
    { icon: "shield", title: "Hébergement certifié HDS", desc: "Hébergeur de Données de Santé, certifié selon le référentiel de l'ANS." },
    { icon: "lock", title: "Conforme RGPD", desc: "Accès limité par personne accompagnée, chaque consultation est tracée." },
    { icon: "flag", title: "Données en France", desc: "Données stockées et traitées en France. Souveraineté garantie." },
    { icon: "users", title: "La personne décide", desc: "Rien n'est partagé aux proches sans son accord. Vous gardez la main." },
  ],
};

// ─── INTÉGRATIONS ────────────────────────────────────────────
export const integrations = {
  eyebrow: "INTÉGRATIONS",
  headline: "Connecté à vos outils,",
  highlight: "pas à leur place.",
  subheadline:
    "Vos plannings, votre facturation et votre télégestion restent là où ils sont. Cockpit capte ce qu'ils ne voient pas.",
  logos: [
    { name: "Ximi", src: "/logos/ximi.png" },
    { name: "Arche", src: "/logos/arche.png" },
    { name: "Ogust", src: "/logos/ogust-quadri-fond-blanc-100-e1648058063964.png" },
    { name: "Apologic", src: "/logos/apologic.png" },
    { name: "Salesforce", src: "/logos/salesforce.png" },
    { name: "HubSpot", src: "/logos/hubspot.png" },
  ],
  channels: [
    { title: "Messagerie", items: ["Outlook", "Gmail"] },
    { title: "Téléphonie", items: ["Aircall", "Ringover"] },
  ],
  note: "Un autre logiciel ? Parlons-en.",
};

// ─── DÉPLOIEMENT ─────────────────────────────────────────────
export const onboarding = {
  id: "deploiement",
  eyebrow: "DÉPLOIEMENT",
  headline: "Opérationnel",
  highlight: "en deux heures à peine.",
  subheadline: "Ni migration, ni double saisie, ni formation. Cockpit s'ajoute à votre logiciel métier.",
  steps: [
    {
      n: "01",
      title: "Cadrage",
      desc: "Vous nous transmettez les informations qui cadrent le déploiement : équipes, personnes accompagnées, intervenants et proches.",
      checklist: ["Structure et équipes", "Personnes accompagnées", "Intervenants et proches"],
      status: "Reçue",
    },
    {
      n: "02",
      title: "Installation",
      desc: "Nous imprimons et envoyons les QR codes personnalisés, à poser au domicile ou dans les logements, puis nous ouvrons les accès.",
      checklist: ["QR codes envoyés", "Intervenants activés", "Espace familles ouvert"],
      status: "Envoyés",
    },
    {
      n: "03",
      title: "Mise en service",
      desc: "Cockpit est actif : vos équipes l'utilisent dès la prochaine visite, sans formation.",
      checklist: ["Service actif", "Premières transmissions reçues", "Pilotage programmé"],
      status: "Actif",
    },
  ],
  note: "S'ajoute à votre logiciel métier",
};

// ─── CONFIANCE (une bande, 3 colonnes) ───────────────────────
// Reprend sécurité, intégrations (logos de « integrations ») et déploiement.
export const confiance = {
  id: "confiance",
  donnees: {
    title: "Vos données restent en France",
    items: [
      "Hébergement certifié HDS",
      "Conforme RGPD",
      "Données stockées et traitées en France",
      "La personne décide de ce qui est partagé avec ses proches",
    ],
  },
  outils: {
    title: "Connecté à vos outils, pas à leur place",
    note: "Un autre logiciel ? Parlons-en.",
  },
  deploiement: {
    title: "Opérationnel en deux heures",
    intro: "Ni migration, ni double saisie, ni formation.",
    steps: [
      "Vous nous transmettez vos équipes et les personnes accompagnées.",
      "Nous envoyons les QR codes personnalisés.",
      "Vos équipes l'utilisent tout de suite.",
    ],
    note: "S'ajoute à votre logiciel métier",
  },
};

// ─── FAQ (accueil) ───────────────────────────────────────────
export const homeFaq = {
  id: "faq",
  eyebrow: "FAQ",
  headline: "Vos questions,",
  highlight: "nos réponses.",
  items: [
    {
      q: "Faut-il changer de logiciel métier pour utiliser Cockpit ?",
      a: "Non. Vos plannings, votre facturation et votre dossier restent là où ils sont. Cockpit capte ce qu'ils ne voient pas : ce qui se dit au domicile, dans le logement ou dans la chambre, les appels, les SMS et les e-mails.",
    },
    {
      q: "Nos professionnels sont peu à l'aise avec le numérique. Comment font-ils ?",
      a: "Ils n'ont aucune application à installer ni compte à créer. Ils scannent le QR code avec leur téléphone, racontent à voix haute ce qu'ils ont vécu avec la personne, et c'est terminé. Cockpit rédige la transmission.",
    },
    {
      q: "Les intervenants extérieurs peuvent-ils l'utiliser ?",
      a: "Oui, c'est tout l'intérêt. Infirmiers libéraux, kinés, SAAD, SSIAD, SAVS ou bénévoles : chacun transmet de la même façon, quelle que soit sa structure. Le fil de la personne devient commun.",
    },
    {
      q: "Que voient exactement les proches ?",
      a: "Uniquement ce que la personne accepte de partager. Les proches reçoivent des nouvelles après chaque échange, écoutent un résumé audio et réagissent depuis leur téléphone. L'échange reste tracé.",
    },
    {
      q: "Que se passe-t-il si l'IA comprend mal ?",
      a: "La transmission est rédigée à partir de l'enregistrement, qui reste consultable. Les plans d'action ne sont jamais publiés sans la validation d'un responsable : l'humain reste dans la boucle.",
    },
    {
      q: "Combien coûte Cockpit ?",
      // Réponse reprise de /faq, sans la mention de la phase pilote — à valider
      a: "Cockpit fonctionne sur abonnement mensuel, sans engagement de longue durée. Le tarif dépend du périmètre déployé et du nombre d'utilisateurs actifs. Demandez une démo : nous vous adressons une proposition adaptée à votre structure.",
    },
    {
      q: "Où sont hébergées nos données ?",
      a: "Sur une infrastructure certifiée HDS, en France, conforme au RGPD. L'accès est limité par personne accompagnée et chaque consultation est tracée.",
    },
  ],
  more: { label: "Toutes les questions", href: "/faq" },
};

// ─── FINAL CTA ───────────────────────────────────────────────
export const finalCta = {
  eyebrow: "DEMANDER UNE DÉMO",
  headline: "30 minutes pour voir Cockpit",
  highlight: "sur vos situations réelles.",
  subheadline: "Une démo adaptée à votre structure, sur vos propres cas. Sans engagement.",
  checklist: [
    "Une démo sur vos cas d'usage",
    "Prise en main immédiate, sans formation",
    "S'ajoute à votre logiciel métier",
    "Sans engagement",
  ],
  choices: {
    slot: { title: "Je choisis un créneau", desc: "30 minutes, en visio ou par téléphone.", cta: "Voir les créneaux" },
    callback: { title: "On me rappelle", desc: "Laissez vos coordonnées, on vous rappelle sous 24 h ouvrées." },
  },
  formTitle: "Être rappelé",
  fields: {
    name: { label: "Votre nom", placeholder: "Marie Dupont" },
    structure: { label: "Structure", placeholder: "SSIAD du Val, Résidence Les Tilleuls…" },
    email: { label: "E-mail professionnel", placeholder: "marie@structure.fr" },
    phone: { label: "Téléphone", placeholder: "06 12 34 56 78" },
  },
  submitLabel: "Être rappelé",
  successMessage: "Merci ! Nous vous rappelons sous 24 h ouvrées.",
  contacts: [
    { initials: "AC", name: "Arthur Cesaro", email: "arthur@sahanest.fr", phone: "06 21 09 47 20", photo: "equipe-arthur" },
    { initials: "JG", name: "Jean de Guerre", email: "jean@sahanest.fr", phone: "06 15 43 96 88", photo: "equipe-jean" },
  ],
};

// ─── FOOTER ──────────────────────────────────────────────────
export const footer = {
  tagline: "Les transmissions à la voix, pour tous ceux qui accompagnent.",
  description:
    "Cockpit relie les équipes, les intervenants et les proches autour de chaque personne accompagnée.",
  columns: [
    {
      title: "Solutions",
      links: [
        { label: "Aide à domicile (SAAD)", href: "/aide-a-domicile" },
        { label: "Soins à domicile (SSIAD · SAD)", href: "/soins-a-domicile" },
        { label: "Résidences seniors", href: "/lieux-de-vie" },
        { label: "Habitats inclusifs", href: "/lieux-de-vie" },
        { label: "Établissements grand âge", href: "/#pour-qui-grand-age" },
        { label: "Handicap", href: "/#pour-qui-handicap" },
      ],
    },
    {
      title: "Produit",
      links: [
        { label: "Pour qui", href: "/#pour-qui" },
        { label: "Comment ça marche", href: "/#comment-ca-marche" },
        { label: "Modules", href: "/#modules" },
        { label: "Évaluation HAS", href: "/#pourquoi" },
        { label: "Sécurité & conformité", href: "/#confiance" },
      ],
    },
    {
      title: "Ressources",
      links: [
        { label: "FAQ", href: "/faq" },
        { label: "Notre histoire", href: "/notre-histoire" },
        { label: "Contact", href: "/contact" },
        { label: "Mentions légales", href: "/mentions-legales" },
        { label: "Confidentialité", href: "/confidentialite" },
      ],
    },
  ],
  copyright: `© ${new Date().getFullYear()} Cockpit — SAHANEST. Tous droits réservés.`,
};
