# Prompts Gemini — photos manquantes du site

Chaque photo illustre la carte « transmission vocale » posée dessus : la scène doit montrer
le moment que la carte raconte (mêmes personnes, même moment de la journée).

## Mode d'emploi

1. Dans Gemini, joignez en référence de style l'image d'attente de la vidéo du haut de page :
   `public/video/header_ehpad-poster.webp`. Toutes les photos doivent sembler issues du même tournage.
2. Collez le **bloc de style commun**, puis le prompt de la photo.
3. Enregistrez le résultat dans `images-src/` sous le nom indiqué (jpg, png ou webp), puis lancez
   `npm run images` : recadrage au bon format, WebP 800 et 1600 px, contrôle du poids.
4. Vérifiez à l'œil : mains (5 doigts), visages naturels, aucun texte ni logo, aucun écran lisible.

## Bloc de style commun (à coller avant chaque prompt)

> Photographie documentaire réaliste, comme un photogramme de film tourné en France.
> Lumière naturelle douce et chaude, tons crème, beige et vert sauge, faible profondeur de champ,
> objectif 35 mm, grain léger. Personnes réelles et dignes, expressions sincères, aucune pose
> publicitaire. Aucun texte, aucun logo, aucune marque, aucun filigrane. Si un téléphone apparaît,
> son écran est tourné vers la personne et invisible. Mains et visages anatomiquement corrects.
> Pas d'image de stock, pas de rendu 3D, pas d'illustration.

---

## 1. `pourqui-grand-age` · format 4:3 · onglet « Résidences et grand âge »

Carte affichée dessus : *Nadia, aide-soignante de nuit, 3 h 10 : « M. Lefèvre a mal dormi.
Rendormi après une tisane. Lui parler de son jardin ce matin. »*

> Format paysage 4:3. La nuit, dans la chambre d'un établissement pour personnes âgées en France.
> Une aide-soignante d'une trentaine d'années, tunique vert d'eau à manches courtes, cheveux
> attachés, est penchée avec bienveillance vers un monsieur de 85 ans assis au bord de son lit, en
> pyjama à rayures et gilet. Elle lui tend une tasse de tisane fumante ; il la prend en souriant
> doucement. Seule source de lumière : une lampe de chevet chaude, le reste de la chambre dans une
> pénombre bleutée. Sur la table de nuit, un cadre photo d'un jardin potager. Cadrage à hauteur
> d'yeux, visages dans les deux tiers supérieurs et dans la moitié gauche de l'image ; le tiers
> inférieur reste calme (couverture, sol), car une carte sera posée dessus.

## 2. `pourqui-handicap` · format 4:3 · onglet « Lieux handicap »

Carte affichée dessus : *Thomas, éducateur, 11 h 05 : « Karim est allé seul à la boulangerie, pour
la première fois. Très fier. À valoriser au prochain point. »*

> Format paysage 4:3. Fin de matinée dans une rue calme de petite ville française. Un jeune homme
> d'une vingtaine d'années, avec une déficience intellectuelle visible avec pudeur, sort d'une
> boulangerie, une baguette à la main, le visage rayonnant de fierté. Sur le trottoir, à quelques
> mètres, un éducateur d'une trentaine d'années en tenue décontractée (sweat, jean, pas de
> blouse) l'attend et lève le pouce, ému et complice. Vitrine de boulangerie floue en arrière-plan,
> sans aucune enseigne ni texte lisible. Lumière de printemps. Visages dans les deux tiers
> supérieurs, le jeune homme au centre gauche ; le tiers inférieur reste calme (trottoir), car une
> carte sera posée dessus. Respect et dignité : aucune infantilisation.

## 3. `pourqui-habitat-inclusif` · format 4:3 · onglet « Habitat inclusif »

Carte affichée dessus : *Claire, animatrice, 16 h 30 : « Simone a adoré l'atelier cuisine. Très bon
moral. Elle veut refaire une tarte la semaine prochaine. »*

> Format paysage 4:3. Après-midi dans la cuisine partagée et lumineuse d'un habitat inclusif en
> France, ambiance de maison, pas d'hôpital. Une dame de 80 ans, cheveux blancs courts, tablier à
> fleurs, présente fièrement une tarte aux pommes dorée qu'elle vient de sortir du four. À côté
> d'elle, une animatrice d'une trentaine d'années en pull clair rit avec elle ; deux autres
> habitants flous à l'arrière-plan applaudissent. Farine sur le plan de travail, lumière de
> fenêtre latérale. Visages dans les deux tiers supérieurs ; le tiers inférieur montre le plan de
> travail, car une carte sera posée dessus.

## 4. `pourqui-domicile` · format 4:3 · onglet « Domicile »

Carte affichée dessus : *Sophie, aide à domicile, 9 h 12 : « Jeanne a peu mangé. Vertiges au lever,
à surveiller. Bon moral : sa fille vient dimanche. »*

> Format paysage 4:3. Le matin, dans la cuisine modeste et chaleureuse d'une dame âgée, chez
> elle en France. Une aide à domicile d'une quarantaine d'années, en tenue de ville simple (polo
> uni, gilet), est assise tout près d'une dame de 88 ans en robe de chambre, devant un
> petit-déjeuner à peine entamé (bol, tartine). Elle pose une main rassurante sur son avant-bras
> et l'écoute ; la dame sourit en parlant, l'air un peu fatigué mais de bonne humeur. Sur le
> buffet, un cadre photo de famille. Lumière douce de fenêtre. Visages dans les deux tiers
> supérieurs ; le tiers inférieur montre la table, car une carte sera posée dessus.

## 5. `module-famille` · format portrait 4:5 · module « Famille »

Notification affichée dessus, en bas à gauche : *« 11 h 15 · Cockpit — Des nouvelles de Jeanne »*.
Dans la maquette, la famille écoute un résumé audio des derniers jours.

> Format portrait 4:5. Une femme d'une cinquantaine d'années, à la pause dans un café lumineux ou
> près d'une fenêtre de bureau, écoute avec une oreillette les nouvelles de sa mère sur son
> téléphone, qu'elle tient devant elle, écran tourné vers elle et invisible. Elle sourit,
> soulagée et émue, la main près du cœur. Tenue de ville. Arrière-plan flou et chaud. Visage dans
> la moitié haute, légèrement à droite ; le coin inférieur gauche reste calme, car une
> notification sera posée dessus.

---

## Photo facultative

- `hero-quotidien` (3:2) n'est plus affichée : la vidéo l'a remplacée. Elle ne sert plus qu'à
  l'image de partage sur les réseaux (`og-cockpit.jpg`). Inutile de la générer : cette image de
  partage peut être tirée de la vidéo.
