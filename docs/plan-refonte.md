# Plan — refonte de la page d'accueil (branche `refonte-home-humain`)

Statut : **validé le 16/12/2026**. Les choix par défaut s'appliquent aux questions encore ouvertes. **Travail en local uniquement** : commits locaux, pas de push, pas de PR pour l'instant.

## 0. État des lieux

**Technique.** Next.js 14 (App Router), React 18, TypeScript, Tailwind, framer-motion. Accueil : [app/page.tsx](../app/page.tsx), qui enchaîne 17 composants (14 blocs visibles, plus une section vidéo masquée en production).

**Où sont les choses.**

- Les textes de l'accueil, du menu et du pied de page sont dans [lib/content.ts](../lib/content.ts).
- Les textes des pages Solutions sont dans [lib/sectors.ts](../lib/sectors.ts). Il existe 3 pages Solutions : `/aide-a-domicile`, `/soins-a-domicile` et `/lieux-de-vie` (une seule page pour résidences seniors et habitats inclusifs). Toutes passent par [components/SectorPage.tsx](../components/SectorPage.tsx), qui **réutilise les composants de l'accueil**.
- Les balises title et meta sont dans [app/layout.tsx](../app/layout.tsx), et dans chaque `page.tsx` pour les pages Solutions.
- Images : le site n'a **aucune photo**, `public/` ne contient que des logos. `og-image.png` est référencé mais le fichier n'existe pas : l'og:image actuelle est cassée.

**Formulaires.**

- « Être rappelé » : le formulaire du bloc `#contact` ([components/FinalCTA.tsx](../components/FinalCTA.tsx)) et celui de la page `/contact` envoient tous deux leurs données à `/api/contact`, qui envoie un e-mail via Resend.
- « Demander une démo » : ouvre la fenêtre de prise de rendez-vous Cal.com ([components/ui/DemoButton.tsx](../components/ui/DemoButton.tsx)).
- Leur logique ne sera pas touchée. Seuls leurs textes changent.

**Mesures « avant »** (commit `8695c79`, build de production en local, Chrome) :

| | 375 px | 768 px | 1440 px |
| --- | --- | --- | --- |
| `document.body.scrollHeight` | 19 604 | 15 001 | **11 232** |

- Cible à 1440 px : **8 985 px au plus** (20 % de moins).
- Lighthouse mobile, médiane de 3 passages : performance **79**, accessibilité **97**, LCP 4,3 s, CLS 0. Le seul échec d'accessibilité concerne le contraste des couleurs.
- Les captures d'écran « avant » sont faites (375, 768 et 1440 px).

**Constats à noter.**

- Le H1 actuel, « Vos équipes parlent. Cockpit transmet. », reprend la structure de titre de Speakli. 4 phrases des pages Solutions la reprennent aussi (voir §4).
- « pilote » apparaît 10 fois : accueil, les 3 pages Solutions et `/faq`. « SAP » n'apparaît nulle part.
- `npm run build` échoue sans `RESEND_API_KEY`, car le client Resend est créé au chargement de la route. Je builde avec une clé factice passée dans la commande et je ne modifie pas la route (règle 3).

## 1. Principes

- **Pages Solutions protégées.** Les composants partagés avec les pages Solutions ne changent que par des props optionnelles : leur rendu par défaut reste identique. Les nouveaux blocs propres à l'accueil vont dans `components/home/`.
- **Fichiers de données** dans un nouveau dossier `data/`, en TypeScript typé : `clients.ts`, `temoignages.ts`, `chiffres.ts`, `images.ts`. Le champ `source` est obligatoire dans le type.
  - Une petite fonction `publiable()` décide de l'affichage. Un élément sans source (ou « À FOURNIR ») est **masqué en production**. En développement, il s'affiche avec une étiquette « À FOURNIR » pour la relecture.
- **Les textes restent dans `lib/content.ts`.** Les anciennes sections y sont remplacées par `pourQui`, `pourquoi`, `comment`, `preuves` et `confiance`.
- **Ancres** : `#pour-qui` (avec les 4 sous-ancres demandées), `#pourquoi`, `#comment-ca-marche`, `#modules`, `#preuves`, `#confiance`, `#faq`, `#contact`.
  - Les anciennes ancres (`#cr-vocal`, `#tracabilite`, `#evaluation`, `#securite`, `#deploiement`) disparaissent. Les liens du menu et du pied de page sont mis à jour en conséquence.
- **Aucune nouvelle bibliothèque côté navigateur.** Le carrousel et les onglets sont faits avec le CSS (scroll-snap) et l'existant.

## 2. Images

- **Nouveau composant `components/ui/Photo.tsx`.**
  - Rendu : une balise `<img>` avec `srcset` (800w et 1600w), `width` et `height` déclarés, `loading="lazy"` (ou `eager` + `fetchpriority="high"` pour `hero-quotidien`), `object-cover`, et les arrondis des cartes existantes.
  - Si le fichier manque : un bloc vert très clair, au même ratio, qui porte le nom du fichier. Aucun saut de mise en page quand la vraie photo arrive.
- **Nouveau script `scripts/images.mjs`** (`npm run images`).
  - Il lit les originaux déposés dans `images-src/`, un dossier ignoré par git.
  - Il recadre au ratio du cahier des charges, avec le recadrage « zone d'intérêt » de sharp, vérifié ensuite à l'œil.
  - Il produit `public/images/home/<nom>-800.webp` et `<nom>-1600.webp` en qualité 80.
  - Il **échoue si un fichier dépasse le poids maximum** (250 Ko ou 150 Ko).
  - Il écrit `data/images.ts` : dimensions, texte alternatif, disponibilité.
  - Il génère `public/og-cockpit.jpg` (1200 × 630) à partir de `hero-quotidien`.
- **Nouvelle dépendance : `sharp`, en devDependency uniquement.**
  - Pourquoi : c'est la seule façon fiable de produire des WebP aux largeurs et à la qualité exactes demandées, et de contrôler leur poids avant la mise en ligne.
  - Rien n'est envoyé au navigateur, et c'est la bibliothèque d'images recommandée par Next.
  - Alternative écartée : `next/image`. Il optimise à la volée, sans garantie sur les largeurs 800 et 1600 ni sur le poids des fichiers servis.
- **QR code de `comment-qr-porte`** : il sera incrusté par le script (composition sharp) aux coordonnées de l'autocollant, une fois la photo reçue. → question 8.

## 3. Bloc par bloc

| # | Fichiers | Action |
| --- | --- | --- |
| 1 | `Hero.tsx` (modifié), `TrustedBy.tsx` (modifié), `data/clients.ts` (créé) | Nouveaux textes, photo à droite avec les 2 cartes en surimpression. Puces → liens `#pour-qui-…`. Textes du téléphone modifiés (ils changent aussi sur les pages Solutions, ce qui est voulu). Logos lus depuis `data/clients`, titre « Ils font confiance à Cockpit ». Bandeau HDS · RGPD · France inchangé. Le titre et la photo n'ont **pas d'animation d'apparition** (protège le LCP). |
| 2 | `home/PourQui.tsx` (créé) ; `SectorPicker.tsx` (supprimé, utilisé seulement sur l'accueil) ; champ `tab` retiré de `sectors.ts` | 4 onglets accessibles (tablist, flèches du clavier). L'onglet suit l'ancre de l'URL au chargement et à chaque changement d'ancre : les puces du bloc 1 ouvrent donc le bon onglet. Sur mobile, les onglets passent en grille 2 × 2. |
| 3 | `home/Pourquoi.tsx` (créé) ; `ProofTimeline.tsx` (+ prop `compact`) | 4 enjeux en onglets à gauche, photo qui change à droite. Le 4e enjeu contient la frise compacte (5 lignes) et la mention HAS. |
| 4 | `home/CommentCaMarche.tsx` (créé) ; `Traceability.tsx` (+ prop `compact`, version claire) ; `VocalDemo.tsx` (supprimé, accueil seulement) | 3 étapes, avec la photo au-dessus du texte sur mobile. Le fil « Jeanne Martin » en version compacte, avec 3 points. Les cartes « Rapide · Naturel · Complet » disparaissent. |
| 5 | `ModuleTabs.tsx` (+ props `photo` et `footnote`) | L'accueil affiche seulement `vigilance`, `proches` et `synthese` (renommé « Pilotage »). Nouvelle 3e puce pour Points de vigilance ; la maquette « chute de Mme Martin » est conservée. Photo `module-famille` dans l'onglet Famille. Ligne « Aussi disponible : la gestion technique… ». L'onglet `plans` reste dans les données pour les pages Solutions. |
| 6 | `home/Preuves.tsx` (créé), `data/temoignages.ts` et `data/chiffres.ts` (créés) ; `KeyFacts.tsx` (lit `data/chiffres`) | Le carrousel n'apparaît qu'à partir de 3 témoignages `valide: true` ; le fichier est livré vide. Chiffres avec `source`, et le nom et la photo de la structure quand ils sont fournis. |
| 7 | `home/Confiance.tsx` (créé) | Une bande vert très clair en 3 colonnes. `Security`, `Integrations` et `Onboarding` restent intacts pour les pages Solutions, avec le vocabulaire mis à jour. |
| 8 | `Faq.tsx` (+ `id="faq"`), `FinalCTA.tsx` | Textes FAQ et démo. Photos des fondateurs, avec repli sur les initiales. Formulaire inchangé. |
| — | `app/page.tsx`, `Navbar.tsx`, `Footer.tsx`, `app/layout.tsx` | La page passe à 8 blocs et la section vidéo est retirée. Menu et pied de page : nouvelles ancres, « Établissements grand âge » et « Handicap » ajoutés. Nouveaux title, meta description, og:title et og:image. |

**Option 1 (haut de page) : l'option A est recommandée.**

- **A** : le téléphone reste, en petit, au premier plan en bas à gauche de la photo, **seulement à partir de 1024 px**. Il disparaît sur mobile.
- **B** : le téléphone disparaît complètement.

Je recommande A : le téléphone rappelle « la voix » sans prendre la place de la photo. Le choix final se fera photo en main, car aucun visage ne doit être masqué.

**Fonds, de haut en bas :**

1. Haut de page : blanc.
2. Pour qui : vert très clair.
3. Pourquoi : blanc, grande photo.
4. Comment ça marche : vert très clair, 3 photos.
5. Modules : blanc (vert aujourd'hui).
6. Preuves : blanc, chiffres dans la carte verte actuelle.
7. Confiance : vert très clair.
8. FAQ sur fond blanc, puis démo sur fond vert nuit.

Photos et maquettes changent de côté d'un bloc à l'autre.

**Hauteur.** Les blocs retirés ou fusionnés (CR vocal, Traçabilité sur fond sombre, Options, Preuve, Sécurité, Intégrations, Déploiement) représentent environ 6 000 px aujourd'hui. Les nouveaux blocs 3, 4 et 7 en ajoutent environ 3 000. L'objectif de 8 985 px est atteignable, mais sans grande marge : je mesure après chaque bloc.

## 4. Vocabulaire (section 5)

**Où s'applique le tableau complet :** `content.ts` (accueil, menu, pied de page), `sectors.ts` (pages Solutions), `Mocks.tsx`, le téléphone de `Hero.tsx`, les textes écrits en dur dans `SectorPage.tsx` (« MODULE CR VOCAL », « Chacun parle. Cockpit trace. »), les balises meta, et la page `/faq`.

- J'inclus `/faq` parce qu'elle contient « pilote » et « carnet de liaison », et que les critères portent sur tous les textes visibles.
- Exception domicile : sur `/aide-a-domicile` et `/soins-a-domicile`, « bénéficiaire », « auxiliaire » et « intervention » restent. « CR » et « pilote » disparaissent partout.
- « Carnet de liaison » est conservé une seule fois, dans la description SEO de `/aide-a-domicile`.

**Textes proposés, à valider :**

- **FAQ, question 6, « Combien coûte Cockpit ? »** : « Cockpit fonctionne sur abonnement mensuel, sans engagement de longue durée. Le tarif dépend du périmètre déployé et du nombre d'utilisateurs actifs. Demandez une démo : nous vous adressons une proposition adaptée à votre structure. »
  - Ce texte est repris de la réponse déjà publiée sur `/faq`, sans la phrase sur la phase pilote. La même réponse sera utilisée sur `/faq` et sur la page Soins à domicile.
- **Lieux de vie, note de déploiement et FAQ** : « Démarrage sur un premier site, puis extension à votre réseau. »
- **Frise HAS** :
  - « 22 interventions d'auxiliaires » → « 22 visites d'intervenants consignées »
  - « L'auxiliaire signale une chute » → « L'aide à domicile signale une chute »
- **Phrases à la structure Speakli sur les pages Solutions :**
  - « Vos outils restent les mêmes. Cockpit s'y branche. » → « Vos outils restent les mêmes. Branché sur ceux que vous utilisez déjà. »
  - « Chaque intervenant parle, Cockpit transmet à… » (3 occurrences) → « Chaque intervenant raconte à voix haute ; l'équipe, les proches et les soignants reçoivent l'information. »
  - « Chacun parle. Cockpit trace. » → « Chacun parle. Tout le monde sait. »

## 5. Ordre de travail et vérifications

**Commits (sur la branche uniquement, rien sur `main`, aucun déploiement) :**

1. Socle : `data/`, `Photo`, script images, `sharp`.
2. Blocs 1 à 8 : un commit par bloc.
3. Menu, pied de page et balises meta.
4. Vocabulaire des pages Solutions et de `/faq`.

**Après chaque bloc :**

- build de production et démarrage du site en local ;
- captures à 375, 768 et 1440 px ;
- mesure de la hauteur ;
- vérification que les pages Solutions s'affichent toujours.

**À la fin :**

- Lighthouse mobile (médiane de 3 passages) ;
- un script qui relit le texte visible de toutes les pages et compte : « pilote », « SAP », « carnet de liaison », « handicap » ;
- un test des formulaires.

## 6. Questions

**Bloquantes avant de démarrer :**

1. **Photos.** Qui fournit les 12 photos, et quand ? Je ne peux ni en générer ni en choisir. Sans elles, je livre avec des emplacements vides. Dans ce cas, je ne pourrai vérifier ni que les cartes ne masquent aucun visage, ni le poids des images, ni l'effet de la photo du haut de page sur le LCP.
2. **Sources des preuves.**
   - Quelle source dois-je inscrire pour les 4 logos clients ? Sans source, la règle 1 les masque en production.
   - Pour le −15 % de turnover : le commentaire actuel du code dit « Indicateurs confirmés par SAHANEST (décembre 2026) ». Est-ce que cela vaut comme source ? Sinon, la règle 1 masque ce chiffre en production. « Garde ce libellé » peut se lire dans les deux sens.
   - Pour « < 1 min », « 0 application » et « 2 h », je propose la source « Fonctionnement du produit (SAHANEST) ».
3. **Test des formulaires.** Il me faut une clé Resend dans `.env.local`. Le test envoie un vrai e-mail à `contact@sahanest.fr`, sauf si vous fixez `CONTACT_TO_EMAIL` à votre propre adresse pour le test.

**À trancher en cours de route (ce que je fais par défaut, entre parenthèses) :**

4. Téléphone du haut de page : A ou B ? (A)
5. Les textes proposés au §4 vous conviennent-ils ? (je les applique tels quels)
6. Le bouton de l'onglet Résidences : il n'existe qu'une page, `/lieux-de-vie`. (un seul bouton, « Cockpit pour les lieux de vie ») Faut-il aussi un lien vers `/soins-a-domicile` dans l'onglet Domicile ? (oui, en lien texte discret à côté du bouton)
7. Bloc 6 tant qu'il n'y a pas de témoignages : quel titre afficher ? (le surtitre seul et les chiffres, sans le titre « Ce qu'en disent les équipes »)
8. Le « vrai QR code » : quelle image ou quelle URL dois-je utiliser ?
9. Menu principal : ajouter « Établissements grand âge » et « Handicap » sous Solutions, comme dans le pied de page ? (oui)
10. Section vidéo : je la retire de l'accueil. Faut-il supprimer le composant ? (je le garde pour plus tard)
11. Emplacements d'images manquantes : en production, ils resteront visibles avec le nom du fichier, comme le demande le cahier des charges. C'est confirmé ?
12. ~~Pull request~~ **Tranché : on travaille en local.** Pas de push ni de PR pour l'instant. Le résumé, les captures et les listes prévus pour la PR seront préparés en local, dans `docs/`.
