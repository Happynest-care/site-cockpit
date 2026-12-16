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
  tagline: "La transmission vocale, envoyée dans votre logiciel métier",
  description:
    "Résidences seniors, habitat inclusif, grand âge, handicap : un message vocal devient une transmission envoyée dans votre logiciel métier. Hébergement HDS.",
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
          title: "Lieux de vie",
          links: [
            { label: "Résidences seniors et habitat inclusif", href: "/lieux-de-vie", desc: "Résidences services · Habitats inclusifs", icon: "building" },
            { label: "Établissements grand âge", href: "/#pour-qui-grand-age", desc: "EHPAD · Résidences autonomie", icon: "heart" },
            { label: "Handicap", href: "/#pour-qui-handicap", desc: "MAS · FAM · Foyers · SAVS · SAMSAH", icon: "users" },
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
            { label: "Comment ça marche", href: "/#comment-ca-marche", desc: "Scanner, parler, c'est envoyé" },
            { label: "Votre logiciel métier", href: "/#comment-ca-marche", desc: "Les transmissions arrivent dedans" },
          ],
        },
        {
          title: "Les modules",
          links: [
            { label: "Points de vigilance", href: "/#modules", desc: "Chute, fatigue, refus de soins" },
            { label: "Famille", href: "/#modules", desc: "Les proches rassurés" },
            { label: "Gestion technique", href: "/#modules", desc: "Les pannes suivies" },
            { label: "Pilotage", href: "/#modules", desc: "L'essentiel par e-mail" },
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
  eyebrow: "POUR LES LIEUX DE VIE",
  headline: "Dites-le une fois.",
  highlight: "C'est dans votre logiciel.",
  subheadline: "Un QR code, un message vocal. La transmission arrive rédigée dans votre logiciel métier.",
  cta: { primary: "Demander une démo", secondary: "Être rappelé" },
  structuresLabel: "Pour :",
  // Chaque puce ouvre l'onglet correspondant du bloc « Pour qui ». Lieux de vie d'abord.
  structures: [
    { label: "Résidences seniors", href: "#pour-qui-residences" },
    { label: "Habitat inclusif", href: "#pour-qui-residences" },
    { label: "Établissements grand âge", href: "#pour-qui-grand-age" },
    { label: "Handicap", href: "#pour-qui-handicap" },
    { label: "Domicile", href: "#pour-qui-domicile" },
  ],
  cards: {
    voice: { title: "Transmission vocale · Mme Martin", sub: "Rédigée automatiquement" },
    shared: "Envoyée dans votre logiciel métier",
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
  headline: "Une transmission.",
  highlight: "Tous vos lieux de vie.",
  // Lieux de vie d'abord ; le domicile en dernier
  tabs: [
    {
      id: "pour-qui-residences",
      label: "Résidences seniors",
      sub: "Habitat inclusif",
      icon: "building",
      photo: "pourqui-residence",
      title: "Chaque habitant suivi. Chaque famille rassurée.",
      bullets: [
        "Les intervenants extérieurs transmettent, sans compte",
        "Les familles reçoivent des nouvelles, avec accord",
        "Les pannes dites à la voix, suivies jusqu'au bout",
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
      id: "pour-qui-grand-age",
      label: "Établissements grand âge",
      sub: "EHPAD, résidences autonomie",
      icon: "heart",
      photo: "pourqui-grand-age",
      title: "Jour, nuit : rien ne se perd entre les équipes.",
      bullets: [
        "Les transmissions de nuit, prêtes pour l'équipe du matin",
        "Envoyées dans votre logiciel métier, sans ressaisie",
        "Les familles informées, avec l'accord du résident",
      ],
      card: {
        author: "Nadia, aide-soignante de nuit",
        time: "3 h 10",
        text: "M. Lefèvre a mal dormi. Rendormi après une tisane. Lui parler de son jardin ce matin.",
        tags: ["Sommeil · Agité", "À surveiller"],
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
      bullets: [
        "Les observations du quotidien dans le suivi de la personne",
        "Un historique prêt pour le bilan du projet personnalisé",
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
  eyebrow: "COMMENT ÇA MARCHE",
  headline: "Du vocal à votre logiciel métier.",
  highlight: "Sans rien ressaisir.",
  steps: [
    { n: "01", icon: "qr", title: "Scanner", desc: "Le QR code de la chambre ou du logement." },
    { n: "02", icon: "mic", title: "Parler", desc: "Moins d'une minute. Aucune application, aucun compte." },
    { n: "03", icon: "check", title: "C'est envoyé", desc: "Rédigé, classé et envoyé dans votre logiciel métier." },
  ],
  partage: ["L'équipe", "Les intervenants extérieurs", "Les proches, avec accord"],
  // Maquette : ce que montre le logiciel métier à l'arrivée
  maquette: {
    vocal: { qui: "Claire, animatrice", ou: "Logement 12", duree: "0:42" },
    logiciel: "Votre logiciel métier",
    personne: "Mme Simone Bernard",
    ligne: {
      when: "Aujourd'hui, 16 h 32",
      who: "Claire, animatrice",
      text: "A participé à l'atelier cuisine. Très bon moral. Souhaite refaire une tarte la semaine prochaine.",
      badge: "Reçu de Cockpit",
    },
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
      key: "vigilance",
      tab: "Points de vigilance",
      icon: "alert",
      eyebrow: "MODULE POINTS DE VIGILANCE",
      title: "Un signal repéré. Le responsable prévenu.",
      description:
        "Chute, fatigue, refus de soins : Cockpit le repère dans la transmission et alerte aussitôt.",
      bullets: [
        "Repéré automatiquement",
        "Plan d'action suivi jusqu'à sa clôture",
        "Les équipes cochent les actions faites",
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
      title: "La direction informée, sans se connecter.",
      description:
        "Vigilances, humeur, activité : l'essentiel arrive par e-mail.",
      bullets: [
        "Quotidien, hebdomadaire ou mensuel",
        "Les vigilances ouvertes depuis plus de 48 h",
        "Un PDF prêt à transmettre au financeur",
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
    {
      key: "technique",
      tab: "Gestion technique",
      icon: "wrench",
      eyebrow: "MODULE GESTION TECHNIQUE",
      title: "Une panne dite. Une panne suivie.",
      description:
        "On scanne le QR code du logement et on décrit le problème. Cockpit crée la demande.",
      bullets: [
        "Fuite, éclairage, chauffage, ascenseur…",
        "Demande attribuée, suivie jusqu'à la clôture",
        "Un historique par logement",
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
      q: "Les transmissions arrivent-elles dans notre logiciel métier ?",
      a: "Oui. Cockpit envoie chaque transmission dans votre logiciel métier, dans le dossier de la personne. Personne ne ressaisit rien.",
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
  highlight: "On vous rappelle sous 24 h ouvrées.",
  subheadline: "Une démo sur vos situations réelles. Sans engagement.",
  checklist: ["Aucune formation pour vos équipes", "S'ajoute à votre logiciel métier"],
  fields: {
    name: { label: "Votre nom", placeholder: "Marie Dupont" },
    phone: { label: "Téléphone", placeholder: "06 12 34 56 78" },
    structure: { label: "Structure", placeholder: "Résidence Les Tilleuls…" },
    email: { label: "E-mail professionnel", placeholder: "marie@structure.fr" },
  },
  submitLabel: "Être rappelé",
  successMessage: "Merci ! Nous vous rappelons sous 24 h ouvrées.",
};

// ─── FOOTER ──────────────────────────────────────────────────
export const footer = {
  tagline: "La transmission vocale, envoyée dans votre logiciel métier.",
  description: "Pour les résidences seniors, l'habitat inclusif, les établissements grand âge et handicap.",
  columns: [
    {
      title: "Solutions",
      links: [
        { label: "Résidences seniors", href: "/lieux-de-vie" },
        { label: "Habitats inclusifs", href: "/lieux-de-vie" },
        { label: "Établissements grand âge", href: "/#pour-qui-grand-age" },
        { label: "Handicap", href: "/#pour-qui-handicap" },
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
