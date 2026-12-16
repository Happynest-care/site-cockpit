// ============================================================
// SECTORS.TS — Contenu des pages par type de structure.
// Chaque secteur alimente sa page dédiée (/aide-a-domicile, etc.).
// ============================================================

export type SectorKey = "saad" | "ssiad" | "lieux-de-vie";

export interface Sector {
  key: SectorKey;
  slug: string;
  label: string;
  acronym: string;
  icon: "home" | "stethoscope" | "building";
  seo: { title: string; description: string };
  hero: { eyebrow: string; headline: string; highlight: string; subheadline: string };
  pains: { eyebrow: string; headline: string; items: { title: string; desc: string }[]; conclusion: string };
  benefits: { eyebrow: string; headline: string; items: { icon: string; title: string; desc: string }[]; conclusion: string };
  people: { teamLabel: string; team: string[]; externalLabel: string; external: string[]; note: string };
  example: { author: string; role: string; time: string; text: string; tags: string[] };
  focus: {
    eyebrow: string;
    headline: string;
    highlight: string;
    subheadline: string;
    items: { title: string; desc: string }[];
  };
  subAudiences?: { title: string; desc: string; bullets: string[] }[];
  modules: string[]; // clés de content.modules.tabs
  faq: { q: string; a: string }[];
  cta: { headline: string; highlight: string };
  onboardingNote?: string;
  showProof?: boolean; // affiche la frise « Le jour de l'évaluation, c'est déjà écrit »
}

export const sectors: Record<SectorKey, Sector> = {
  // ─── AIDE À DOMICILE ───────────────────────────────────────
  saad: {
    key: "saad",
    slug: "aide-a-domicile",
    label: "Aide à domicile",
    acronym: "SAAD · SAD",
    icon: "home",
    seo: {
      title: "Cockpit pour l'aide à domicile (SAAD)",
      description:
        "Le carnet de liaison vocal des SAAD : transmissions dictées au domicile, appels et e-mails rattachés à la fiche du bénéficiaire, familles informées, éléments utiles à l'évaluation HAS classés.",
    },
    hero: {
      eyebrow: "AIDE À DOMICILE · SAAD · SAD",
      headline: "Chaque visite racontée.",
      highlight: "Chaque échange tracé.",
      subheadline:
        "Vos auxiliaires dictent leur transmission au domicile. Vos appels et vos e-mails rejoignent la fiche du bénéficiaire. Les familles sont rassurées.",
    },
    pains: {
      eyebrow: "VOTRE QUOTIDIEN",
      headline: "Votre logiciel gère les plannings. Il ne voit pas le reste.",
      items: [
        { title: "Le domicile reste muet", desc: "L'auxiliaire voit tout. Entre deux interventions, elle n'a ni le temps ni l'outil pour l'écrire." },
        { title: "Dix canaux, aucun dossier", desc: "Un appel, un SMS, un e-mail, une remarque. Chacun atterrit ailleurs, aucun ne rejoint la fiche." },
        { title: "Des familles qui appellent", desc: "Sans nouvelles, les proches appellent le bureau. Le travail des équipes reste invisible." },
        { title: "L'évaluation arrive trop vite", desc: "Il faut reconstituer des mois d'accompagnement de mémoire. Les preuves existent, nulle part." },
      ],
      conclusion: "Cockpit rassemble tout dans la fiche du bénéficiaire, sans changer d'outil.",
    },
    benefits: {
      eyebrow: "CE QUE COCKPIT CHANGE",
      headline: "Un seul fil entre l'agence, les intervenants et les familles.",
      items: [
        { icon: "mic", title: "Retours terrain", desc: "Chaque visite racontée à voix haute, rédigée par l'IA, rangée dans la fiche." },
        { icon: "phone", title: "Appels et e-mails", desc: "Journal d'appels, résumés, SMS et e-mails rattachés automatiquement." },
        { icon: "family", title: "Familles rassurées", desc: "Des nouvelles après chaque passage. Moins d'appels au bureau." },
        { icon: "shield", title: "Évaluation HAS", desc: "Chaque échange alimente votre suivi qualité, au moment où il se produit." },
      ],
      conclusion: "Moins de temps à transmettre, plus de temps pour accompagner.",
    },
    people: {
      teamLabel: "VOTRE AGENCE",
      team: ["Auxiliaires de vie", "Responsables de secteur", "Coordination", "Direction qualité"],
      externalLabel: "INTERVENANTS EXTÉRIEURS",
      external: ["Infirmiers libéraux", "Kinés", "Médecins", "Proches"],
      note: "Chaque intervenant, quelle que soit sa structure, transmet de la même façon.",
    },
    example: {
      author: "Sophie",
      role: "Auxiliaire de vie · aujourd'hui, 9 h 12",
      time: "9 h 12",
      text: "Jeanne a pris son petit-déjeuner en partie. Vertiges au lever, à surveiller. Bon moral, sa fille vient dimanche.",
      tags: ["Repas · En partie", "Vigilance · Vertiges", "Moral · Bon"],
    },
    focus: {
      eyebrow: "SPÉCIFIQUE AIDE À DOMICILE",
      headline: "Vos outils restent les mêmes.",
      highlight: "Branché sur ceux que vous utilisez déjà.",
      subheadline: "Connexion à votre messagerie et à votre téléphonie. L'information existante est récupérée, sans ressaisie.",
      items: [
        { title: "Messagerie et téléphonie connectées", desc: "Outlook, Gmail, Aircall, Ringover : e-mails, appels, résumés et SMS rattachés au bon bénéficiaire." },
        { title: "Réclamations captées et qualifiées", desc: "L'IA détecte la réclamation dans un appel ou un e-mail et propose un plan d'action." },
        { title: "Évaluations et PAP pré-rédigés", desc: "Générés depuis les échanges déjà captés. Vous relisez, vous validez." },
        { title: "Réconciliation HAS", desc: "Chaque échange est rattaché au référentiel. Le jour de l'évaluation, les éléments utiles sont déjà classés." },
      ],
    },
    modules: ["vigilance", "proches", "synthese", "plans"],
    faq: [
      {
        q: "Doit-on quitter Ximi, Arche, Ogust ou Apologic ?",
        a: "Non. Vos plannings, votre facturation et votre télégestion restent là où ils sont. Cockpit capte ce que votre logiciel métier ne voit pas.",
      },
      {
        q: "Comment Cockpit récupère-t-il nos appels et nos e-mails ?",
        a: "Par connexion à votre messagerie (Outlook, Gmail) et à votre téléphonie (Aircall, Ringover). Chaque échange est rattaché automatiquement au bon bénéficiaire.",
      },
      {
        q: "En quoi Cockpit aide-t-il pour l'évaluation HAS ?",
        a: "Chaque élément capté est rattaché au chapitre du référentiel qu'il documente, au moment où il se produit. Le jour de l'évaluation, vous consultez ces éléments au lieu de les reconstituer.",
      },
      {
        q: "Les infirmiers et kinés peuvent-ils laisser une transmission ?",
        a: "Oui. Le QR code au domicile est ouvert à tous les intervenants, sans compte à créer. Vous obtenez un parcours complet, pas seulement la partie aide.",
      },
    ],
    cta: { headline: "Et si on testait Cockpit", highlight: "dans votre service d'aide à domicile ?" },
    onboardingNote: "S'ajoute à votre logiciel métier",
    showProof: true,
  },

  // ─── SOINS À DOMICILE (SSIAD · SAD) ────────────────────────
  // Source : présentation commerciale Cockpit SAD.
  ssiad: {
    key: "ssiad",
    slug: "soins-a-domicile",
    label: "Soins à domicile",
    acronym: "SSIAD · SAD",
    icon: "stethoscope",
    seo: {
      title: "Cockpit pour les soins à domicile (SSIAD, SAD)",
      description:
        "Les transmissions à la voix des SSIAD et services autonomie à domicile : une transmission dictée à chaque passage, les points de vigilance suivis jusqu'à leur clôture, les familles informées, le parcours retracé pour l'évaluation HAS.",
    },
    hero: {
      eyebrow: "SOINS À DOMICILE · SSIAD · SAD",
      headline: "Les transmissions à la voix,",
      highlight: "pour tous ceux qui accompagnent.",
      subheadline:
        "Chaque intervenant raconte à voix haute ; l'équipe, les proches et les soignants reçoivent l'information. Un QR code chez chaque bénéficiaire, et c'est tout.",
    },
    pains: {
      eyebrow: "VOTRE QUOTIDIEN",
      headline: "Des tournées serrées. Des transmissions qui se perdent.",
      items: [
        { title: "Des tournées sans temps mort", desc: "Entre deux bénéficiaires, écrire une transmission complète relève de l'exploit. Elle se fait de mémoire, le soir." },
        { title: "Des problèmes découverts trop tard", desc: "Une chute, une fatigue, un refus de soins : on l'apprend parfois trois semaines plus tard." },
        { title: "Des soignants hors de vos outils", desc: "Infirmiers libéraux, kinés, médecins : chacun son outil, aucun fil commun." },
        { title: "Des familles qui appellent", desc: "Sans nouvelles, les proches appellent l'agence. Le travail des équipes reste invisible." },
      ],
      conclusion: "Cockpit relie toute l'équipe autour du bénéficiaire, sans imposer un logiciel à chacun.",
    },
    benefits: {
      eyebrow: "CE QUE COCKPIT CHANGE",
      headline: "Facilitez les échanges de vos équipes sur le terrain. Tracez, mesurez et suivez les points clés.",
      items: [
        { icon: "check", title: "Une transmission à chaque passage", desc: "Dicté à voix haute chez la personne, sans ressaisie." },
        { icon: "family", title: "Communication famille", desc: "Les proches suivent les nouvelles de leur parent, sans appeler l'agence." },
        { icon: "alert", title: "Points de vigilance", desc: "Chute, fatigue, refus de soins : le responsable est alerté tout de suite." },
        { icon: "doc", title: "La preuve, prête à l'emploi", desc: "Un historique daté de chaque passage, utile le jour de l'évaluation HAS." },
      ],
      conclusion: "Moins de temps à transmettre, plus de temps auprès de vos bénéficiaires.",
    },
    people: {
      teamLabel: "ÉQUIPE DU SERVICE",
      team: ["Aides-soignants", "Auxiliaires", "Infirmiers coordinateurs", "Responsables de secteur", "Coordination"],
      externalLabel: "INTERVENANTS EXTÉRIEURS",
      external: ["Infirmiers libéraux", "Kinés", "Médecins", "Proches"],
      note: "Un seul geste, trois usages : transmission, famille, points de vigilance.",
    },
    example: {
      author: "Mme Jeanne Martin",
      role: "Auxiliaire de vie · aujourd'hui, 9 h 12",
      time: "9 h 12",
      text: "Mme Martin a bien pris son petit-déjeuner. Elle signale des vertiges au lever et a peu bu depuis hier. Séance de kiné prévue jeudi.",
      tags: ["Attention · Vertiges au lever", "Attention · Hydratation faible", "Suivi · Kiné jeudi"],
    },
    focus: {
      eyebrow: "MODULE POINTS DE VIGILANCE",
      headline: "Un point d'attention signalé,",
      highlight: "suivi jusqu'à sa clôture.",
      subheadline: "On ne découvre plus un problème trois semaines plus tard.",
      items: [
        { title: "L'intervenant raconte ce qu'il a vu", desc: "Chez la personne, à voix haute, en moins d'une minute." },
        { title: "Cockpit repère ce qui mérite une attention", desc: "Chute, fatigue, refus de soins, hydratation faible…" },
        { title: "Le responsable de secteur est notifié", desc: "Il suit le plan d'action jusqu'à sa clôture. La direction voit où en est chaque vigilance." },
      ],
    },
    modules: ["vigilance", "proches", "synthese", "plans"],
    faq: [
      {
        q: "Cockpit remplace-t-il notre dossier de soins ou notre logiciel métier ?",
        a: "Non, Cockpit s'y ajoute : il capte et partage ce qui se dit autour du bénéficiaire. Vos outils restent vos références.",
      },
      {
        q: "Les infirmiers libéraux et les kinés peuvent-ils l'utiliser ?",
        a: "Oui. Ils scannent le même QR code chez le bénéficiaire, sans compte à créer, et laissent leur transmission. Le fil devient commun à toute l'équipe.",
      },
      {
        q: "Qui est prévenu en cas de point de vigilance ?",
        a: "Le responsable de secteur est notifié tout de suite. La vigilance reste ouverte, avec son plan d'action, jusqu'à sa clôture. La direction la retrouve dans sa synthèse.",
      },
      {
        q: "Comment nos équipes sont-elles formées ?",
        a: "Elles n'ont pas besoin de l'être. Nous imprimons et envoyons les QR codes personnalisés : vos intervenants utilisent Cockpit dès la prochaine visite.",
      },
      {
        q: "Combien coûte Cockpit ?",
        // Même réponse que sur l'accueil — à valider
        a: "Cockpit fonctionne sur abonnement mensuel, sans engagement de longue durée. Le tarif dépend du périmètre déployé et du nombre d'utilisateurs actifs. Demandez une démo : nous vous adressons une proposition adaptée à votre structure.",
      },
    ],
    cta: { headline: "Et si on testait Cockpit", highlight: "dans votre service à domicile ?" },
    onboardingNote: "S'ajoute à votre logiciel métier",
    showProof: true,
  },

  // ─── LIEUX DE VIE ──────────────────────────────────────────
  "lieux-de-vie": {
    key: "lieux-de-vie",
    slug: "lieux-de-vie",
    label: "Lieux de vie",
    acronym: "Résidences · Habitats inclusifs",
    icon: "building",
    seo: {
      title: "Cockpit pour les résidences seniors et habitats inclusifs",
      description:
        "Les transmissions à la voix des lieux de vie : chaque résident suivi, chaque proche rassuré, les pannes signalées à la voix, la vie partagée valorisée.",
    },
    hero: {
      eyebrow: "RÉSIDENCES SENIORS · HABITATS INCLUSIFS",
      headline: "Chaque résident suivi.",
      highlight: "Chaque proche rassuré.",
      subheadline:
        "Chaque intervenant raconte à voix haute ; toute l'équipe et les proches reçoivent l'information. Et les pannes du logement sont signalées à la voix, suivies jusqu'à la résolution.",
    },
    pains: {
      eyebrow: "VOTRE QUOTIDIEN",
      headline: "Chaque résident est chez lui. Autour de lui, beaucoup de monde à coordonner.",
      items: [
        { title: "Une équipe qui doit tout savoir", desc: "Accueil, animation, coordination : souvent à temps partiel, et pourtant tout doit être su, puis transmis." },
        { title: "Des intervenants dispersés", desc: "SAAD, SSIAD, SAVS, infirmiers libéraux : chacun ses horaires et son outil." },
        { title: "Des proches à rassurer", desc: "Sans glisser vers la surveillance : le résident décide de ce qui est partagé." },
        { title: "Une vie partagée à valoriser", desc: "Le projet de vie partagée doit se raconter : d'abord aux familles, puis au Département." },
      ],
      conclusion: "Cockpit relie tout ce monde, sans imposer un logiciel à chacun.",
    },
    benefits: {
      eyebrow: "CE QUE COCKPIT CHANGE",
      headline: "Un seul fil entre l'équipe, les intervenants et les proches. Tracé, partagé, suivi.",
      items: [
        { icon: "heart", title: "Vie sociale et partagée", desc: "Chaque animation et chaque participation tracée, sans ressaisie." },
        { icon: "users", title: "Coordination des intervenants", desc: "Services d'aide, de soins et d'accompagnement sur le même fil." },
        { icon: "family", title: "Lien avec les proches", desc: "Les familles suivent la vie de leur proche, avec son accord." },
        { icon: "wrench", title: "Alertes et logement", desc: "Points d'attention et pannes remontés tout de suite à la bonne personne." },
      ],
      conclusion: "Moins de temps à transmettre, plus de temps pour la vie partagée.",
    },
    people: {
      teamLabel: "ÉQUIPE DU LIEU DE VIE",
      team: ["Accueil", "Animation", "Coordination", "Assistants de vie", "Restauration", "Bénévoles"],
      externalLabel: "INTERVENANTS EXTÉRIEURS",
      external: ["SAAD", "SSIAD · Infirmiers", "SAVS · SAMSAH", "Kinés", "Médecins", "Tuteurs"],
      note: "QR codes répartis dans les logements et les espaces partagés. Un seul geste, trois usages : transmissions, proches, logement.",
    },
    example: {
      author: "Claire",
      role: "Animatrice · aujourd'hui, 16 h 30",
      time: "16 h 30",
      text: "Super journée pour Jeanne ! Elle a participé à l'atelier cuisine et a passé un bon moment avec les autres habitants. Elle a le moral.",
      tags: ["Vie partagée · Atelier cuisine", "Moral · Au beau fixe"],
    },
    focus: {
      eyebrow: "MODULE GESTION TECHNIQUE",
      headline: "Un signalement vocal,",
      highlight: "suivi jusqu'à la résolution.",
      subheadline: "Le même QR code sert aussi au logement. Un historique par logement, consultable en un clic.",
      items: [
        { title: "L'équipe scanne le QR code", desc: "Du logement, des parties communes ou des espaces partagés." },
        { title: "Elle décrit le problème à voix haute", desc: "Fuite, éclairage, volet, chauffage, ascenseur…" },
        { title: "Cockpit crée la demande", desc: "Il l'attribue à la bonne personne et la suit jusqu'à sa clôture." },
        { title: "Les proches sont informés", desc: "« Passage du plombier, fuite réparée. » Avec l'accord du résident." },
      ],
    },
    subAudiences: [
      {
        title: "Résidences services seniors",
        desc: "Une même promesse dans chaque résidence : la sécurité en toute liberté.",
        bullets: [
          "Dialogue tracé avec les intervenants extérieurs",
          "Le travail des équipes visible par les familles",
          "Property management par QR code",
          "Synthèse hebdomadaire pour la direction régionale",
        ],
      },
      {
        title: "Habitats inclusifs",
        desc: "Un fil commun autour de chaque habitant, porté par l'animateur.",
        bullets: [
          "Chaque animation et participation tracée",
          "L'habitant décide de ce qui est partagé",
          "SAAD, SSIAD, SAVS et tuteurs sur le même fil",
          "De quoi nourrir le bilan d'activité annuel, sans ressaisie",
        ],
      },
    ],
    modules: ["technique", "vigilance", "proches", "synthese", "plans"],
    onboardingNote: "Démarrage sur un premier site, puis extension à votre réseau.",
    faq: [
      {
        q: "Les intervenants extérieurs doivent-ils installer quelque chose ?",
        a: "Non. Ils scannent le QR code du logement avec leur téléphone et racontent ce qu'ils ont vécu avec le résident. Aucun compte à créer, aucune application.",
      },
      {
        q: "Comment le résident garde-t-il la main sur ce qui est partagé ?",
        a: "Rien n'est partagé aux proches sans son accord. Il choisit qui reçoit les nouvelles, et lesquelles.",
      },
      {
        q: "La gestion technique remplace-t-elle notre prestataire de maintenance ?",
        a: "Non. Cockpit centralise et suit les signalements. Vous les attribuez à votre équipe ou à votre prestataire, et l'historique reste par logement.",
      },
      {
        q: "Peut-on démarrer sur une seule résidence ?",
        a: "Oui, c'est ce que nous recommandons : un premier site opérationnel en deux heures, puis l'extension au reste de votre réseau.",
      },
    ],
    cta: { headline: "Et si on testait Cockpit", highlight: "dans l'un de vos lieux de vie ?" },
  },
};

export const sectorList: Sector[] = [sectors.saad, sectors.ssiad, sectors["lieux-de-vie"]];
