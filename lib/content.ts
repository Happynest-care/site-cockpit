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
  tagline: "Moins d'écran, plus de présence",
  description:
    "Résidences seniors, EHPAD, lieux handicap : un message vocal devient une transmission partagée, ventilée dans votre DUI, en correspondance HAS.",
  url: "https://cockpit-care.com",
  // Image de partage 1200 × 630 : première image de la vidéo du haut de page
  ogImage: "/og-cockpit.jpg",
  twitter: "@sahanest",
};

// ─── NAVIGATION ──────────────────────────────────────────────
export const nav = {
  cta: "Demander une démo",
  callback: "Être rappelé",
  menus: [
    {
      label: "Solutions",
      columns: [
        {
          title: "Lieux de vie",
          links: [
            { label: "Résidences seniors et EHPAD", href: "/#pour-qui-residences", desc: "Résidences services · Résidences autonomie", icon: "building" },
            { label: "Lieux handicap", href: "/#pour-qui-handicap", desc: "MAS · FAM · Foyers · SAVS · SAMSAH", icon: "users" },
            { label: "Habitat inclusif", href: "/lieux-de-vie", desc: "Vie sociale et partagée", icon: "heart" },
          ],
        },
        {
          title: "Domicile",
          links: [
            { label: "Aide à domicile", href: "/aide-a-domicile", desc: "SAAD · SAD aide", icon: "home" },
            { label: "Soins à domicile", href: "/soins-a-domicile", desc: "SSIAD · SAD", icon: "stethoscope" },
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
            { label: "Le vocal", href: "/#comment-ca-marche", desc: "Un QR code, un message vocal" },
            { label: "L'interopérabilité", href: "/#comment-ca-marche", desc: "Partagé avec tous les acteurs et leurs logiciels" },
          ],
        },
        {
          title: "Les modules",
          links: [
            { label: "Connexion au DUI", href: "/#modules", desc: "Réconciliation avec le plan d'accompagnement" },
            { label: "Famille", href: "/#modules", desc: "Les proches rassurés" },
            { label: "Pilotage", href: "/#modules", desc: "Newsletter, tableau de bord, impact" },
          ],
        },
        {
          title: "Nos promesses",
          links: [
            { label: "Aucune ressaisie", href: "/#comment-ca-marche", desc: "Tout part de la voix" },
            { label: "Correspondance HAS", href: "/#comment-ca-marche", desc: "Rattaché au référentiel d'évaluation" },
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
  headline: "Moins d'écran.",
  highlight: "Plus de présence.",
  subheadline:
    "Un message vocal devient une transmission partagée avec l'équipe, les proches et votre logiciel métier.",
  cta: { primary: "Demander une démo", secondary: "Être rappelé" },
  structuresLabel: "Pour les structures de l'accompagnement :",
  // Chaque puce ouvre l'onglet correspondant du bloc « Pour qui ». Lieux de vie d'abord.
  structures: [
    { label: "Résidences seniors et EHPAD", href: "#pour-qui-residences" },
    { label: "Lieux handicap", href: "#pour-qui-handicap" },
    { label: "Habitat inclusif", href: "#pour-qui-habitat-inclusif" },
    { label: "Domicile", href: "#pour-qui-domicile" },
  ],
  // Disposition du haut de page (test) : "fond" = vidéo sur toute la largeur + téléphone ;
  // "cadre" = vidéo encadrée à droite + cartes.
  disposition: "fond" as "fond" | "cadre",
  // Garanties affichées sous les puces
  confiance: ["Hébergement certifié HDS", "Conforme RGPD", "Données en France"],
  // Vidéo du haut de page (16:9, recadrée en 3:2). Image d'attente : première image, recadrée.
  video: {
    src: "/video/header_ehpad.mp4",
    poster: "/video/header_ehpad-poster.webp",
    label: "Dans la chambre d'une résidente, une aide-soignante dicte sa transmission sur son téléphone.",
  },
  cards: {
    // Carte animée : dictée en direct, transmission prête, puis partagée
    voice: {
      title: "Transmission vocale · Mme Martin",
      enregistrement: "Enregistrement en cours",
      pret: "Transmission prête",
      texte: "Mme Martin a bien déjeuné. Un peu fatiguée après la promenade. Sa fille passe demain.",
      motsCles: ["déjeuné", "fatiguée", "fille"],
      tags: ["Repas · Complet", "Vigilance · Fatigue"],
    },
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
  headline: "Une solution qui s'adapte",
  highlight: "à tous les environnements.",
  // Lieux de vie d'abord ; le domicile en dernier
  tabs: [
    {
      id: "pour-qui-residences",
      // Ancienne ancre de l'onglet « Établissements grand âge » : elle ouvre toujours cet onglet
      alias: "pour-qui-grand-age",
      label: "Résidences seniors et EHPAD",
      sub: "Résidences services, autonomie",
      icon: "building",
      photo: "pourqui-grand-age",
      title: "Jour et nuit, rien ne se perd entre les équipes.",
      bullets: [
        "Les transmissions de nuit, prêtes pour l'équipe du matin",
        "Ventilées dans votre DUI, sans ressaisie",
        "En correspondance avec le référentiel HAS",
      ],
      card: {
        author: "Nadia, aide-soignante de nuit",
        time: "3 h 10",
        text: "M. Lefèvre a mal dormi. Rendormi après une tisane. Lui parler de son jardin ce matin.",
        tags: ["Sommeil · Agité", "À surveiller"],
      },
      cta: { label: "Cockpit pour les lieux de vie", href: "/lieux-de-vie" },
    },
    {
      id: "pour-qui-handicap",
      label: "Lieux handicap",
      sub: "MAS, FAM, foyers, SAVS, SAMSAH",
      icon: "users",
      photo: "pourqui-handicap",
      title: "Les progrès de chacun, vus par toute l'équipe.",
      bullets: [
        "Les transmissions ventilées dans votre DUI, sans ressaisie",
        "Un historique prêt pour le bilan du projet personnalisé",
        "En correspondance avec le référentiel HAS",
        "Familles et représentants légaux informés, avec accord",
      ],
      card: {
        author: "Thomas, éducateur",
        time: "aujourd'hui, 11 h 05",
        text: "Karim est allé seul à la boulangerie, pour la première fois. Très fier. À valoriser au prochain point.",
        tags: ["Autonomie · Progrès", "Projet personnalisé"],
      },
      cta: null,
    },
    {
      id: "pour-qui-habitat-inclusif",
      label: "Habitat inclusif",
      sub: "Vie sociale et partagée",
      icon: "heart",
      photo: "pourqui-habitat-inclusif",
      title: "Chaque habitant suivi. Chaque famille rassurée.",
      bullets: [
        "L'animateur et les intervenants sur le même fil",
        "Les familles reçoivent des nouvelles, avec accord",
        "Chaque animation tracée, pour raconter la vie partagée",
      ],
      card: {
        author: "Claire, animatrice",
        time: "aujourd'hui, 16 h 30",
        text: "Simone a adoré l'atelier cuisine. Très bon moral. Elle veut refaire une tarte la semaine prochaine.",
        tags: ["Vie sociale", "Moral · Très bon"],
      },
      cta: { label: "Cockpit pour les lieux de vie", href: "/lieux-de-vie" },
    },
    {
      id: "pour-qui-domicile",
      label: "Domicile",
      sub: "SAAD, SSIAD, SAD",
      icon: "home",
      photo: "pourqui-domicile",
      title: "Ce qui se dit au domicile, enfin partagé.",
      bullets: [
        "Une transmission vocale sur place, en moins d'une minute",
        "Appels, SMS et e-mails rattachés à la bonne personne",
        "Rien à changer dans votre logiciel métier",
      ],
      card: {
        author: "Sophie, aide à domicile",
        time: "aujourd'hui, 9 h 12",
        text: "Jeanne a peu mangé. Vertiges au lever, à surveiller. Bon moral : sa fille vient dimanche.",
        tags: ["Vigilance · Vertiges", "Moral · Bon"],
      },
      cta: { label: "Cockpit pour le domicile", href: "/aide-a-domicile" },
      secondary: { label: "Soins à domicile", href: "/soins-a-domicile" },
    },
  ],
} as const;


// ─── COMMENT ÇA MARCHE (3 étapes) ────────────────────────────
export const comment = {
  id: "comment-ca-marche",
  eyebrow: "LE CŒUR DE COCKPIT",
  headline: "Dites-le une fois.",
  highlight: "Toutes les infos sont centralisées, tracées et ventilées.",
  steps: [
    { n: "01", icon: "qr", title: "Scanner", desc: "Le QR code de la chambre ou du logement." },
    { n: "02", icon: "mic", title: "Parler", desc: "Moins d'une minute. Aucune application, aucun compte." },
    { n: "03", icon: "users", title: "C'est partagé", desc: "Avec l'équipe, les intervenants extérieurs, les proches et vos logiciels." },
  ],
  promessesTitre: "Nos promesses",
  promesses: ["Aucune ressaisie", "Tous les acteurs informés, quelle que soit leur structure", "En correspondance avec le référentiel HAS"],
  // Maquette (DuiMock) : un message vocal, réparti dans les observations du DUI
  maquette: {
    vocal: { qui: "Claire, animatrice", ou: "Logement 12", duree: "0:42" },
    // Étape « Scanner » : le téléphone vise le QR code du logement, qui est reconnu
    scan: { enCours: "Lecture du QR code…", reconnu: "Logement 12 reconnu", personne: "Simone Bernard", note: "Aucune application, aucun compte" },
    // Dictée affichée mot à mot ; les mots clés sont ceux qui partent dans les observations
    texte: "Simone a participé à l'atelier cuisine. Très bon moral, elle a beaucoup ri. Elle aimerait refaire une tarte.",
    motsCles: ["atelier", "cuisine", "moral", "ri", "tarte"],
    pastille: "Cockpit ventile l'information",
    pastilleCoeur: "Cockpit rédige et partage",
    // Maquette du cœur : la transmission arrive chez chaque acteur et dans son logiciel
    destinations: [
      { icon: "users", nom: "L'équipe", detail: "Transmission reçue" },
      { icon: "stethoscope", nom: "Infirmier libéral", detail: "Sans compte à créer" },
      { icon: "family", nom: "Sa fille", detail: "Avec l'accord de Simone" },
      { icon: "grid", nom: "Votre logiciel métier", detail: "Synchronisé" },
    ],
    has: "Rattaché au référentiel HAS",
    logiciel: "Votre DUI",
    personne: "Mme Simone Bernard",
    recu: "Reçu de Cockpit · 16 h 32",
    observations: [
      { type: "Vie sociale", text: "A participé à l'atelier cuisine." },
      { type: "Moral", text: "Très bon moral, a beaucoup ri." },
      { type: "Souhaits", text: "Aimerait refaire une tarte la semaine prochaine." },
    ],
  },
  logosTitre: "Déjà connecté à",
  note: "Votre logiciel n'est pas dans la liste ? Parlons-en.",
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
  headline: "Ce que Cockpit fait",
  highlight: "de chaque transmission.",
  subheadline: "",
  tabs: [
    {
      key: "dui",
      tab: "Connexion au DUI",
      icon: "doc",
      eyebrow: "MODULE CONNEXION AU DUI",
      title: "La transmission, réconciliée avec votre DUI.",
      description:
        "Cockpit reconnaît dans ce qui est dit les tâches prévues au plan d'accompagnement. Il les pointe, avec leur commentaire.",
      bullets: [
        "Les tâches prévues pointées à la voix, sans ressaisie",
        "Chaque information ventilée dans la bonne observation",
        "En correspondance avec le référentiel HAS",
      ],
      for: "Tous secteurs",
    },
    {
      key: "proches",
      tab: "Famille",
      icon: "family",
      eyebrow: "MODULE FAMILLE",
      title: "Les familles rassurées, sans appeler.",
      description:
        "Après chaque échange, les proches reçoivent des nouvelles, avec l'accord de la personne.",
      bullets: [
        "Des nouvelles après chaque échange",
        "Un résumé audio, même à distance",
        "Leurs réponses restent tracées",
      ],
      for: "Tous secteurs",
    },
    {
      key: "synthese",
      tab: "Pilotage",
      icon: "chart",
      eyebrow: "MODULE PILOTAGE",
      title: "Suivez sans effort. Mesurez l'impact.",
      description:
        "La newsletter informe la direction chaque semaine. Le tableau de bord mesure ce que vous changez pour chaque personne.",
      bullets: [
        "Une newsletter automatique : la direction suit sans se connecter",
        "Un tableau de bord pour créer vos synthèses personnalisées",
        "L'évolution du bien-être et de l'autonomie, mesurée dans le temps",
        "Mesures et transmissions réconciliées avec les critères HAS",
      ],
      for: "Tous secteurs",
    },
    {
      key: "plans",
      tab: "Plans d'action",
      icon: "grid",
      eyebrow: "PLANS D'ACTION",
      title: "Du signal au plan d'action.",
      description:
        "Cockpit croise les signaux et propose un plan. Le responsable valide.",
      bullets: [
        "Cockpit propose, le responsable valide",
        "Chaque action attribuée et datée",
        "Suivie jusqu'à sa clôture",
      ],
      for: "Tous secteurs",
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

// ─── RÉCONCILIATION AVEC LE DUI (maquette du module « Connexion au DUI ») ───
// La dictée est reconnue phrase par phrase ; chaque phrase pointe une tâche prévue au DUI.
export const reconciliation = {
  vocal: { qui: "Nadia, aide-soignante", ou: "Chambre 8", enCours: "Dictée en cours", fini: "Transmission rédigée" },
  phrases: [
    "M. Lefèvre a fait sa toilette au lavabo, de très bonne humeur.",
    "Petit-déjeuner pris en entier, il a redemandé un café.",
  ],
  plan: { source: "Votre DUI", titre: "Plan d'accompagnement · M. Lefèvre · Matin" },
  taches: [
    { icon: "droplet", nom: "Aide à la toilette", phrase: 0, commentaire: "Au lavabo, de très bonne humeur." },
    { icon: "cup", nom: "Petit-déjeuner", phrase: 1, commentaire: "Pris en entier, a redemandé un café." },
    { icon: "walk", nom: "Marche accompagnée", phrase: null, commentaire: "" },
  ],
  fait: "Fait",
  aFaire: "À faire",
  final: "Réconcilié avec le DUI · correspondance HAS",
} as const;

// ─── PILOTAGE (maquette du module « Pilotage ») ───
// Deux écrans en alternance : la newsletter, puis le tableau de bord.
// Valeurs d'illustration, signalées « Exemple » dans la maquette.
export const pilotage = {
  onglets: ["Newsletter", "Tableau de bord"],
  newsletter: {
    frequence: "Chaque lundi, 8 h · automatique",
    titre: "L'essentiel de votre semaine",
    pointsLabel: "Points d'attention",
    points: ["2 points de vigilance ouverts depuis plus de 48 h", "1 personne sans transmission depuis 5 jours"],
    activite: ["Transmissions", "Vigilances traitées"],
    pdf: "PDF joint, prêt à transmettre",
    notif: { titre: "Lundi 8 h · Cockpit", sub: "Votre newsletter est arrivée" },
  },
  tableau: {
    titre: "Tableau de bord",
    exemple: "Exemple",
    synthese: { label: "Créer une synthèse", filtres: ["6 derniers mois", "Tous les résidents", "Par critère HAS"] },
    impactLabel: "Mesures d'impact",
    courbes: [
      { nom: "Bien-être", tendance: "En hausse", points: [30, 34, 33, 45, 55, 66] },
      { nom: "Autonomie", tendance: "Maintenue", points: [48, 46, 50, 49, 52, 53] },
    ],
    hasLabel: "Réconciliation HAS",
    criteres: [
      { nom: "Accompagnement à l'autonomie", part: 82 },
      { nom: "Expression et participation", part: 64 },
      { nom: "Accompagnement à la santé", part: 71 },
    ],
    hasNote: "Transmissions et mesures rattachées",
  },
} as const;

// ─── PREUVES (accueil) ───────────────────────────────────────
// Témoignages : data/temoignages.ts (affichés à partir de 3 validés).
export const preuves = {
  id: "preuves",
  eyebrow: "ILS L'UTILISENT AU QUOTIDIEN",
  headline: "Ce qu'en disent les équipes.",
};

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
  // Logiciels réellement connectés : liste fournie par SAHANEST le 16/12/2026
  logos: [
    { name: "Ximi", src: "/logos/ximi.png" },
    { name: "Apologic", src: "/logos/apologic.png" },
    { name: "NETSoins Teranga", src: "/logos/netsoins.png" },
    { name: "E-institution", src: "/logos/e-institution.png" },
    { name: "Google Workspace", src: "/logos/google-workspace.png" },
    { name: "Outlook", src: "/logos/outlook.png" },
    { name: "Aircall", src: "/logos/aircall.png" },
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
    items: ["Hébergement certifié HDS", "Conforme RGPD", "La personne décide de ce qui est partagé"],
  },
  deploiement: {
    title: "Opérationnel en deux heures",
    steps: [
      "Vous nous envoyez la liste des équipes et des personnes accompagnées.",
      "Nous envoyons les QR codes.",
      "Vos équipes s'en servent tout de suite. Sans formation.",
    ],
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
      q: "Cockpit est-il compatible avec notre DUI ?",
      a: "Oui. Chaque transmission est ventilée dans les observations utiles de votre DUI. Personne ne ressaisit rien.",
    },
    {
      q: "Cockpit aide-t-il pour l'évaluation HAS ?",
      a: "Oui. Chaque transmission est rattachée au chapitre du référentiel HAS qu'elle documente. Le jour de l'évaluation, vous consultez au lieu de reconstituer.",
    },
    {
      q: "Nos équipes sont peu à l'aise avec le numérique. Comment font-elles ?",
      a: "Aucune application, aucun compte. Elles scannent le QR code et parlent. C'est tout.",
    },
    {
      q: "Les intervenants extérieurs peuvent-ils transmettre ?",
      a: "Oui. Infirmiers libéraux, kinés, services à domicile, bénévoles : même QR code, même fil.",
    },
    {
      q: "Que se passe-t-il si l'IA comprend mal ?",
      a: "L'enregistrement reste consultable. Aucun plan d'action ne part sans la validation d'un responsable.",
    },
    {
      q: "Combien coûte Cockpit ?",
      a: "Un abonnement mensuel, sans engagement de longue durée. Le tarif dépend du périmètre et du nombre d'utilisateurs.",
    },
    {
      q: "Où sont hébergées nos données ?",
      a: "En France, chez un hébergeur certifié HDS. Conforme au RGPD. Chaque consultation est tracée.",
    },
  ],
  more: { label: "Toutes les questions", href: "/faq" },
};


// ─── FINAL CTA ───────────────────────────────────────────────
export const finalCta = {
  eyebrow: "ÊTRE RAPPELÉ",
  headline: "Laissez votre numéro.",
  highlight: "On vous rappelle sous 24 h.",
  subheadline: "Une démo sur vos situations réelles. Sans engagement.",
  checklist: ["Aucune formation pour vos équipes", "S'ajoute à votre logiciel métier"],
  fields: {
    name: { label: "Votre nom", placeholder: "Marie Dupont" },
    phone: { label: "Téléphone", placeholder: "06 12 34 56 78" },
    structure: { label: "Structure", placeholder: "Résidence Les Tilleuls…" },
    email: { label: "E-mail professionnel", placeholder: "marie@structure.fr" },
  },
  submitLabel: "Être rappelé",
  successMessage: "Merci ! Nous vous rappelons sous 24 h.",
};

// ─── FOOTER ──────────────────────────────────────────────────
export const footer = {
  tagline: "Moins d'écran, plus de présence.",
  description: "Pour les résidences seniors, les EHPAD, les lieux handicap et l'habitat inclusif.",
  columns: [
    {
      title: "Solutions",
      links: [
        { label: "Résidences seniors et EHPAD", href: "/#pour-qui-residences" },
        { label: "Lieux handicap", href: "/#pour-qui-handicap" },
        { label: "Habitats inclusifs", href: "/lieux-de-vie" },
        { label: "Aide à domicile (SAAD)", href: "/aide-a-domicile" },
        { label: "Soins à domicile (SSIAD · SAD)", href: "/soins-a-domicile" },
      ],
    },
    {
      title: "Produit",
      links: [
        { label: "Pour qui", href: "/#pour-qui" },
        { label: "Comment ça marche", href: "/#comment-ca-marche" },
        { label: "Modules", href: "/#modules" },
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
