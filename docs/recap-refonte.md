# Refonte de la page d'accueil — récapitulatif

Branche `refonte-home-humain`, travail local uniquement (rien n'est poussé, pas de PR).
Ce document reprend ce que la PR aurait contenu : les changements bloc par bloc, les mesures, les captures, ce qui manque et les questions ouvertes.

## 1. Résultats mesurés

Toutes les mesures portent sur un build de production local (`next build` puis `next start`).

| Critère | Avant | Après | Cible |
|---|---|---|---|
| Nombre de blocs sur l'accueil | 14 | 8 | 8 |
| Hauteur à 1440 px | 11 232 px | 8 184 px (**−27 %**) | ≤ 8 985 px (−20 %) |
| Hauteur à 768 px | 15 001 px | 11 681 px (−22 %) | — |
| Hauteur à 375 px | 19 604 px | 14 781 px (−25 %) | — |
| Lighthouse mobile, performance (médiane de 3) | 79 | 85 | pas de baisse |
| Lighthouse mobile, accessibilité | 97 | 97 | ≥ 95 |
| « carnet de liaison » visible | — | 0 (seulement dans la balise description de `/aide-a-domicile`) | 1 fois max, page domicile |
| « pilote », « phase pilote », « SAP » visibles | — | 0 sur les 9 pages | 0 |
| « handicap » sur l'accueil | 0 | ≥ 2 | ≥ 2 |

Autres vérifications :
- **Puces du haut de page :** chacune ouvre le bon onglet du bloc 2. C'est vrai aussi depuis le menu, le pied de page, une autre page et un lien direct (`/#pour-qui-grand-age`).
- **Formulaires :** les formulaires « Être rappelé » (accueil et `/contact`) envoient bien les 4 champs à `/api/contact` et affichent la confirmation. L'API refuse une demande incomplète (400). Le bouton « Demander une démo » ouvre la prise de rendez-vous Cal.com. Le fonctionnement n'a pas été modifié.
  - Limite : sans clé Resend, l'envoi réel de l'e-mail n'a pas pu être testé. La requête a été interceptée.
- **Balises :** titre, description, `og:title`, `og:image` et `twitter:*` sont mis à jour.
  - `/og-cockpit.jpg` n'existe pas encore : il est généré à partir de la photo du haut de page, qui manque.
- **Code :** lint et vérification de types sans erreur.

La performance Lighthouse varie de quelques points d'un passage à l'autre en local (81 / 87 / 85 au dernier passage, 94 / 87 / 90 au précédent). Le LCP passe de 4,3 s à environ 1 s. Ce chiffre sera à revérifier quand la vraie photo du haut de page sera en place.

## 2. Captures avant / après

Captures pleine page, dans [`captures/`](captures/). La largeur 1440 est réduite à 960 px pour alléger les fichiers.

| Largeur | Avant | Après |
|---|---|---|
| 1440 (ordinateur) | [avant-1440.jpg](captures/avant-1440.jpg) | [apres-1440.jpg](captures/apres-1440.jpg) |
| 768 (tablette) | [avant-768.jpg](captures/avant-768.jpg) | [apres-768.jpg](captures/apres-768.jpg) |
| 375 (mobile) | [avant-375.jpg](captures/avant-375.jpg) | [apres-375.jpg](captures/apres-375.jpg) |

Les photos apparaissent comme des emplacements vides, avec leur nom de fichier : elles n'ont pas encore été fournies.

## 3. Changements, bloc par bloc

Un commit par bloc, dans cet ordre.

0. **Socle** (`5055168`)
   - Les données de preuve sont dans `data/` (logos, chiffres, témoignages), chacune avec un champ `source`.
   - Sans source, l'élément est masqué en production et marqué « À FOURNIR » en développement (`lib/publiable.ts`).
   - Ajout du composant `Photo` et du script `npm run images`, qui convertit les photos en WebP et contrôle leur poids. sharp est ajouté en dépendance de développement uniquement.
1. **Haut de page** (`f1b96a6`)
   - Nouveau titre et nouveau texte.
   - Grande photo du quotidien, avec 2 cartes en surimpression.
   - Petit téléphone visible sur ordinateur seulement (option A).
   - 5 puces de structures, qui mènent au bloc 2.
   - Logos clients lus depuis `data/clients.ts`.
2. **Pour qui** (`e244f5f`)
   - 4 onglets : domicile, résidences, grand âge, handicap, chacun avec photo et exemple de transmission.
   - Remplace l'ancien sélecteur de secteurs.
   - Les onglets se pilotent au clavier et réagissent aux liens `#pour-qui-…`.
3. **Pourquoi c'est important** (`c4aa954`)
   - 4 enjeux en accordéon, avec une photo qui reste visible à côté sur ordinateur.
   - Le 4e enjeu reprend la frise de traçabilité en version compacte.
4. **Comment ça marche** (`45be8cf`)
   - 3 étapes illustrées, puis le « fil » de traçabilité en version compacte.
   - La démo vocale et la section vidéo sont retirées de l'accueil. Le composant vidéo est conservé.
5. **Modules** (`5f5dfc6`)
   - 3 onglets : Vigilance, Proches et Pilotage (l'ancienne « Synthèse direction »).
   - Photo pour l'onglet Proches.
   - Le bloc « Options » est retiré de l'accueil ; il reste sur les pages Solutions.
6. **Preuves** (`5756040`)
   - Un carrousel de témoignages, affiché seulement à partir de 3 témoignages sourcés. Il n'y en a aucun aujourd'hui : le bloc montre donc le surtitre et les chiffres.
7. **Confiance** (`6aad880`)
   - Une bande de 3 colonnes : « Vos données restent en France », « Connecté à vos outils, pas à leur place », « Opérationnel en deux heures ».
8. **FAQ et démo** (`1d4078c`)
   - FAQ mise à jour, avec la question 6 « Combien coûte Cockpit ? ».
   - Bloc final « Demander une démo » réécrit, avec la photo des fondateurs (ou leurs initiales en attendant).
9. **Menu, pied de page, balises** (`fa43457`)
   - Sous « Solutions » : ajout de « Établissements grand âge » et « Handicap ».
   - Liens mis à jour vers les nouveaux blocs.
   - Nouveau titre et nouvelle description du site.
10. **Vocabulaire** (`e2e2dcd`)
    - Le tableau de la section 5 est appliqué aux pages Solutions et à `/faq`.
    - Les tournures proches de Speakli sont réécrites.
    - « pilote » est remplacé.
11. **Accessibilité** (`18dd6c3`)
    - Contrastes corrigés sur les petits textes : légendes, maquettes, surtitres.

## 4. Ce qui manque

### Images (aucune n'est fournie)

À déposer dans `images-src/` puis lancer `npm run images`. Le script produit les WebP 800 et 1600 px, vérifie le poids et génère `og-cockpit.jpg`.

| Fichier | Format | Poids max | Où |
|---|---|---|---|
| hero-quotidien | 3:2 | 250 Ko | Haut de page (et image de partage `og-cockpit.jpg`) |
| pourqui-domicile | 4:3 | 150 Ko | Bloc 2, onglet Domicile |
| pourqui-residence | 4:3 | 150 Ko | Bloc 2, onglet Résidences |
| pourqui-grand-age | 4:3 | 150 Ko | Bloc 2, onglet Grand âge |
| pourqui-handicap | 4:3 | 150 Ko | Bloc 2, onglet Handicap |
| pourquoi-personne | 4:5 | 150 Ko | Bloc 3, enjeu 1 |
| pourquoi-equipe | 4:5 | 150 Ko | Bloc 3, enjeu 2 |
| pourquoi-direction | 4:5 | 150 Ko | Bloc 3, enjeu 4 |
| module-famille | 4:5 | 150 Ko | Bloc 5, onglet Proches |
| comment-qr-porte | 1:1 | 150 Ko | Bloc 4, étape 1 |
| comment-dictee | 1:1 | 150 Ko | Bloc 4, étape 2 |
| comment-briefing | 1:1 | 150 Ko | Bloc 4, étape 3 |
| equipe-arthur | 1:1 | 150 Ko | Bloc 8 (photo réelle) |
| equipe-jean | 1:1 | 150 Ko | Bloc 8 (photo réelle) |

Les textes alternatifs en français sont déjà rédigés dans `data/images-catalogue.json`.

### Contenus « À FOURNIR »

Ils sont masqués en production tant que la source manque :

- **Logos clients** (`data/clients.ts`) : Junior Senior, Senior Compagnie, Vitalliance, ProSeniors. Il faut une source pour chacun. **Sans source, la bande de logos ne s'affiche pas du tout en production.**
- **Chiffre −15 % de turnover** (`data/chiffres.ts`) : source à fournir. Les trois autres chiffres (< 1 min, 0 application, 2 h) ont la source « Fonctionnement du produit (SAHANEST) ».
- **Témoignages** (`data/temoignages.ts`) : il en faut au moins 3, avec nom, structure et source, pour que le carrousel apparaisse.

## 5. Questions ouvertes

1. **Photos :** qui les fournit, et quand ? Tant qu'elles manquent, je ne peux vérifier ni que les cartes ne cachent aucun visage, ni le LCP réel.
2. **Sources :** quelles sources inscrire pour les 4 logos et pour le −15 % ?
3. **Clé Resend :** à mettre dans `.env.local` pour tester un envoi réel, si possible avec `CONTACT_TO_EMAIL` réglé sur une adresse de test.
4. **FAQ, question 6 :** la réponse sur le prix (abonnement mensuel, sans engagement de longue durée, tarif selon le périmètre et le nombre d'utilisateurs) vous convient-elle ?
5. **Réécritures Speakli :** les nouvelles formulations des pages Solutions sont-elles validées ? Par exemple « Les transmissions à la voix, pour tous ceux qui accompagnent. »
6. **QR code :** quelle image ou quelle URL utiliser pour la photo `comment-qr-porte` ?
7. **Bouton principal :** le blanc sur vert `#8DC63F` ne respecte pas le contraste minimum. C'est la couleur de marque, donc je n'y ai pas touché. Faut-il foncer le vert des boutons ?
8. **Bloc 6 sans témoignages :** la formule actuelle, le surtitre « ILS L'UTILISENT AU QUOTIDIEN » et les chiffres, convient-elle ?
9. **Page `/notre-histoire` :** elle emploie encore « bénéficiaire » une fois. Elle était hors périmètre ; faut-il l'aligner ?
10. **Emplacements d'images en production :** ils restent visibles avec le nom du fichier, comme le demande le cahier des charges. C'est confirmé ?
11. **`CLAUDE.md` :** ce fichier de documentation pour l'assistant est à la racine, non versionné. Faut-il le garder dans le dépôt ?
