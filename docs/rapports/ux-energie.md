# Rapport UX/UI : plus de couleur et d'énergie (29/11/2026)

Branche `ux-energie`. Décisions de l'utilisateur : direction « plus de couleur et d'énergie », récompense « festive mais sobre », un picto par thème fourni par la branche `pictos` (`window.PICTOS[idTheme]`, `window.PICTOS_META[idMeta]`). Captures 390 x 844 (échelle 2), clair et sombre, dans `docs/rapports/ux-energie/` : `accueil-*`, `univers-*`, `famille-*`, `partie-*`, `choix-*`, `resultat-sparkles-*` (450 ms après la réponse, paillettes en l'air), `resultat-*` (page entière). Prises avec Chromium sans tête ; Google Fonts est bloqué dans le bac à sable, les captures montrent des polices de repli proches (la serif des titres a l'air de Cormorant, remplacée par le système selon l'appareil).

## Audit

| Écran | Constat avant |
| --- | --- |
| Accueil | Tout est beige sur beige : logo petit (48 px), « Jouer ! » en bleu nuit presque noir, niveaux en cartes crème identiques, seule la couleur de 4 points les distingue. Rang présent mais sans série : rien ne dit « où j'en suis » d'un coup d'œil. |
| Univers | Tuiles colorées mais toutes pareilles (emoji de 2 rem, voile sombre), 104 px de haut : plusieurs familles se confondent. |
| Famille | Même grille que l'écran des univers, sans identité : on ne sait pas dans quelle famille on est. Sept thèmes seulement avaient une couleur, les autres tombaient sur un bleu par défaut. |
| Partie | Titre « Trouve l'erreur » sec, aucun lien avec le thème joué. Choix de graphie en boutons crème : l'action principale n'est pas la plus visible. |
| Résultat | « Touché ! » en bandeau vert pâle : correct mais sans moment fort. Points gagnés, rang et badges absents de l'écran (badge en toast furtif). Échec : texte seul, sans accompagnement. |
| Carnet, joueurs | Fonctionnels, sobres ; inchangés ici (ils gardent la direction parchemin, la couleur est réservée au parcours de jeu). |
| Rythme | Une seule animation d'entrée pour tous les écrans ; aucun relief sauf les boutons. |

## Changements faits

1. **Couleur par famille.** Chaque méta (`content/metas.js`, champ `color`) donne `--t` (couleur), `--on` (texte) et `--edge` (arête basse) à son écran. Elle habille : sa tuile, l'en-tête de page (picto en pastille, titre, niveau), les tuiles de ses thèmes, l'en-tête de la partie (famille du thème joué) et les boutons de choix de graphie. Le parchemin reste le fond ; le bleu roi (`--king` #2144b8, #3d63d9 en sombre) est réservé aux actions principales (Jouer !, Surprise) ; l'or reste en touches (rang, badges, logo) ; le rouge d'encre corrige. Le mot choisi dans la phrase garde l'accent de l'interface (lisible en sombre).
2. **Texte sur couleur, contraste AA calculé dans le code** (`solid()` dans `app.js`) : blanc ou encre selon le meilleur rapport ; si aucun n'atteint 4,5:1, la couleur est assombrie par pas de 5 %. Deux familles ont été légèrement assombries (musique, vie quotidienne), sans toucher à `content/`.
3. **Accueil.** Logo de 68 px et nom à 2,3 rem ; « Jouer ! » de 72 px en bleu roi avec arête et anneau de pulsation au repos (2,6 s, coupé en mouvement réduit) ; niveaux en pastilles à contour de leur couleur, la pastille choisie devient un aplat plein ; bande du rang avec pastille dorée, barre, points, prochain rang et **série en cours** (valeur enregistrée du joueur).
4. **Familles et thèmes.** Grille à deux colonnes, tuiles de 150 px : picto en grand dans une pastille, nom en titre serif, nombre de thèmes, relief et enfoncement au toucher ; apparition échelonnée de 22 ms par tuile (240 ms au total). Entre écrans : 240 ms (déjà en place, raccourci de 280 à 240 ms). Mouvement réduit : tout passe à 1 ms.
5. **Récompense.** Bonne réponse : « Touché ! » à 2,4 rem avec rebond, 34 paillettes dorées (rectangles et étoiles, 1,1 à 1,8 s, retirées du DOM après 2,2 s), puce « Série » qui rebondit, carte « +20 pts » avec barre de rang qui se remplit depuis sa valeur d'avant (de 0 si le rang change, avec mention « nouveau rang ! »), badge gagné affiché dans la page avec apparition (remplace le toast). Erreur : aucune paillette, ton bienveillant (« Pas de souci : cette règle est notée dans votre carnet, vous pourrez la réviser. »), la barre se remplit quand même. Aucun son. Rien ne bloque : le bouton « Phrase suivante » est actif tout de suite. Mouvement réduit : pas de paillettes, pas de rebond, barre à sa valeur finale.
6. **Épée.** Animation des deux coups et du mot fendu inchangée (aucune ligne de ce bloc modifiée).

## Pictos

`pictos.js` n'existe pas encore sur `main` ni sur une branche distante au moment de cette session. `picto()` lit `window.PICTOS[idTheme]` et `window.PICTOS_META[idMeta]` (SVG en ligne, affichés dans une pastille, taille 76 %, couleur héritée `currentColor`) et retombe sur l'emoji de la méta ou du thème, comme sur les captures. **Je n'ai pas ajouté la balise `<script src="pictos.js">` à `index.html`** pour ne pas créer de conflit avec la branche `pictos` : elle doit l'ajouter (avant `app.js`). Les SVG devraient utiliser `currentColor` ou des couleurs claires, la pastille est un voile de `--on` à 18 %.

## Contrastes (texte sur aplat, WCAG)

| Famille ou niveau | Couleur déclarée | Couleur utilisée | Texte | Rapport |
| --- | --- | --- | --- | --- |
| Sports et loisirs | #1d3f8f | #1d3f8f | blanc | 9,7 |
| Musique et scène | #d63a95 | #cb378e | blanc | 4,7 |
| Jeux et écrans | #6d45e8 | #6d45e8 | blanc | 5,7 |
| Fictions et mythes | #8a3ffc | #8a3ffc | blanc | 5,0 |
| Histoire et lieux | #7a4b2a | #7a4b2a | blanc | 7,3 |
| Sciences et nature | #0f766e | #0f766e | blanc | 5,5 |
| Vie quotidienne | #c4561a | #ba5219 | blanc | 4,9 |
| Arts visuels | #e8740c | #e8740c | encre | 5,9 |
| Facile | #1f9d57 | #1f9d57 | encre | 5,1 |
| Moyen | #2f6bff | #2d66f2 | blanc | 4,9 |
| Difficile | #e68a00 | #e68a00 | encre | 6,8 |
| Expert | #c1347a | #c1347a | blanc | 5,2 |
| Jouer ! (bleu roi) | #2144b8 clair, #3d63d9 sombre | idem | blanc | 8,1 et 5,3 |

Les mêmes aplats servent en clair et en sombre (ils tiennent sur les deux fonds). Les cibles tactiles sont à 44 px au moins (tuiles 150 px, choix 52 px, pastilles de niveau 88 px).

## À savoir

- `node --check app.js progress.js`, `node tools/build-site.mjs` et `node tools/noms.mjs` passés (ce dernier signale 417 mots capitalisés à examiner, avertissement préexistant). `content/`, `tools/`, `data/` et la logique de score de `progress.js` non touchés ; version des fichiers `?v=20261130d`.
- Non vérifié : ressenti du rythme des paillettes sur un vrai téléphone, vraies polices, lecteur d'écran (la zone du badge gagné porte `role="status"`), mode `prefers-reduced-motion` en navigateur (seulement par lecture du CSS et du code).
- Idée à valider : dans une famille, toutes les tuiles ont la même couleur ; une légère variation de teinte par thème est possible, mais les pictos devraient suffire à les distinguer.
