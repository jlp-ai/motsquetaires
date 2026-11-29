# Pictogrammes des thèmes et des familles

Date : 29/11/2026. Branche `pictos`.

## Livré

- `pictos.js` : `window.PICTOS` (42 thèmes) et `window.PICTOS_META` (8 familles). SVG 64 x 64, formes pleines, `aria-hidden`, sans dépendance, moins de 3 Ko chacun.
- Palette `--pic-1` à `--pic-6` dans `style.css` (clair, sombre automatique, `data-theme="dark"`), plus les classes `.pic-light` et `.pic-dark` utilisées par la planche. Détails fixes : or `#e3bf6a`, crème `#f3ead3`, bleu nuit `#1f2f52`.
- `index.html` : balise `pictos.js?v=20261130c` avant `app.js`. `sw.js` suit les balises de `index.html` (aucun changement nécessaire). `tools/site-files.mjs` copie `pictos.js` dans les deux builds (site et store).
- `docs/pictos.html` : planche de contact (fond clair et sombre, 96 px et 48 px).
- `tools/make-pictos.mjs` : source lisible des dessins (régénère `pictos.js`) ; `tools/check-pictos.mjs` : contrôle des ids, de la forme des SVG et du poids.

## Choix de dessin

Objets génériques uniquement : aucune marque, aucun logo, aucun personnage protégé. Pour les œuvres (Star Wars, Harry Potter, KPop Demon Hunters), une planète à anneau, un chapeau pointu et un masque à cornes. Pour YouTube et Twitch, un lecteur vidéo générique et une webcam avec bulle, pour éviter les logos.

## À faire par l'agent d'interface

Brancher `window.PICTOS[id]` et `window.PICTOS_META[id]` dans `app.js` (non modifié ici). À valider d'un coup d'œil dans `docs/pictos.html` : escrime, mythologie-grecque et formule1 sont les moins évidents à 48 px.
