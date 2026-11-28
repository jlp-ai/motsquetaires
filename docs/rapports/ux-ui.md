# Rapport UX/UI : parchemin du Grand Siècle (28/11/2026)

Branche `ux-ui`, quatre commits de refonte après les captures « avant ». Captures 390 x 844 (échelle 2) dans `docs/rapports/ux-ui/` : `avant-*` et `apres-*`, en clair (`light`) et en sombre (`dark`), pour dix écrans ou états : accueil, univers, thème, partie, mauvais mot touché, choix de la graphie, résultat après erreur, résultat après réussite, carnet, joueurs. Prises avec Chromium sans tête ; la police Outfit (Google Fonts) est bloquée dans le bac à sable, les captures montrent donc la police de repli du système pour l'interface.

## Audit (état avant)

| Point | Constat |
| --- | --- |
| Hiérarchie | Claire, mais tout est « carte blanche sur fond crème » : aucun moment ne se distingue. Le verdict et la règle ont le même poids que le reste. Le bas des écrans est vide. |
| Lisibilité de la phrase | Interligne 2,2 avec des mots en boutons `inline` : cibles de 29 px de haut environ, grands trous entre les lignes. Mot choisi en gris-bleu terne. |
| Cibles tactiles | Boutons et choix à 52 px : bons. Mots de la phrase sous 44 px : à corriger. |
| Retours | Réussite par confettis multicolores (vert, orange, magenta), peu sobre. Le mot corrigé devient simplement vert. Échec en rouge plein, ton plus sévère que nécessaire. |
| Cohérence | Logo stylo blanc sur bleu qui disparaît en mode sombre (carré bleu clair, stylo blanc). Classe `.badge` utilisée à deux endroits, l'icône des cartes de jeu héritait de la bordure et du remplissage des badges du carnet. Environ soixante lignes de CSS mortes (dictée, copie, anneau de score). Barre de statistiques à 4 colonnes pour 3 statistiques. |
| Mode sombre | Correct mais froid, badges « à débloquer » estompés par `opacity: .6` (sous 4,5:1). |
| Accessibilité | Focus visible présent. Pas de zone `aria-live` fiable (le verdict était inséré avec son attribut, ce qui n'annonce rien), focus non déplacé au changement d'écran, pas de h1 sur l'accueil, état des badges porté par la seule étoile, `scrollIntoView` en `smooth` ignorant `prefers-reduced-motion`, toast décentré après son animation (`transform` écrasé), point médian dans « 3 à réviser · Escrime ». |

## Changements faits

1. **Tokens parchemin** (`style.css`, commit « Parchemin du Grand Siècle »).
   Avant : crème froid, bleu nuit, lignes Seyès prévues. Après : vélin `#f3ead6`, cartes `#fbf5e6`, bleu roi `#1f3a8f` structurant (boutons, focus, liens), encre rouge `#b3261e`, or `#a77a1f` en filets (titres de section, cadre double de la phrase et du rang, bord du rang, badge obtenu). Grain en deux dégradés radiaux, sans image. Mode sombre « chandelle » : fond `#0f1530`, texte crème `#f1e8d2`, halo doré en haut. Contrastes calculés (WCAG) : texte sur fond 13,4:1 (clair) et 14,7:1 (sombre) ; texte secondaire 5,5:1 et 8,7:1 ; rouge d'encre 5,5:1 et 7,9:1 ; vert « Touché » 5,4:1 et 7,8:1 ; blanc sur bouton 10,2:1 et 6,2:1. L'or n'est jamais du texte (3,2:1 sur le fond, donc réservé aux éléments décoratifs).
   Mots de la phrase : `inline-block`, 44 px de haut, interligne 1,5. Tuiles de thème : voile sombre dégradé sous le texte blanc (l'orange et le rose passaient sous 4,5:1 avec du texte blanc). Survols limités à `(hover: hover)`.
2. **Plume d'oie** (commit « Plume d'oie »). Logo SVG en ligne (carré bleu roi, filet or, plume crème, trait de plume rouge), favicon, `icons/icon.svg` et PNG 192, 512 et 180 régénérés (plein cadre pour le masque, plume dans la zone sûre). Nom du jeu en `h1` avec un trait de plume rouge légèrement penché à la place du surlignage.
3. **Encre rouge et réussite** (commit « Encre rouge »). Le mot corrigé s'affiche barré d'un trait de plume qui se dessine (0,35 s), la bonne forme à côté en rouge italique soulignée, et porte un `aria-label` « Erreur « x » corrigée en « y » ». « Touché ! » : bandeau vert avec filet or, coche qui se trace ; plus de confettis (code et CSS retirés). Échec : bandeau bleu neutre, jamais rouge, car on ne juge pas le joueur. Les règles restent en clair, avec une marge rouge de copie corrigée.
4. **Accessibilité** (même commit). Focus déplacé sur le titre de chaque écran et sur le verdict, `role="status"` sur l'indice et sur le toast, défilement sans animation si `prefers-reduced-motion` (toutes les animations passent déjà à 0,001 s, le trait et la coche restent tracés), point médian supprimé.
5. **Carnet** (dernier commit). Badges obtenus : cadre or plein ; à débloquer : cadre pointillé sans estompage, état dit aux lecteurs d'écran. `.badge` renommé `.medal` (corrige la bordure parasite des cartes de jeu). Trois colonnes de statistiques.

## À savoir

- Non vérifié : lecteur d'écran réel (VoiceOver, TalkBack), navigation au clavier de bout en bout, mode `prefers-reduced-motion` en navigateur (seulement par lecture du CSS), rendu avec la vraie police Outfit.
- `node --check` sur `app.js` et `progress.js` et `node tools/build-site.mjs` passés après chaque commit. `content/`, `tools/` et la logique de score n'ont pas été touchés.
- `docs/architecture.html` n'a pas été mis à jour (il décrit toujours le stylo et le cahier) : à reprendre si la direction est validée.

## Idées écartées ou à valider

- **Écartées** : croix fleurdelisée, sceaux de cire (méta), texture en image, police manuscrite pour les consignes.
- **À valider** : (a) police de la phrase : la pile serif système (Iowan, Palatino, Georgia) varie selon l'appareil ; une police embarquée (par exemple EB Garamond via Google Fonts, comme Outfit) donnerait un rendu stable mais ajoute une requête ; (b) nom des niveaux à teinter aux couleurs du parchemin (les quatre teintes vert, bleu, orange, magenta restent celles d'avant, vives sur vélin) ; (c) tuiles d'univers : les couleurs des métas gardent leur identité, un voile commun les harmonise, mais une palette unie par famille serait plus « parchemin » ; (d) rangs : un petit galon or par rang (Recrue à Capitaine) sur la bande de l'accueil, sans sceau ; (e) écran vide sous les cartes de l'accueil : y placer la dernière phrase corrigée ou une règle du jour serait de la méta légère, laissé à votre arbitrage ; (f) icône PWA maskable non testée sur Android.
