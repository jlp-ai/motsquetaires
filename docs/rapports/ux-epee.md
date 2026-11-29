# Rapport UX/UI : deux coups d'épée et palette d'Onirologos (29/11/2026)

Branche `ux-epee`. Captures 390 x 844 (échelle 2), clair et sombre, dans `docs/rapports/ux-epee/` : `accueil-*`, `phrase-*`, `mot-correct-*` (mot juste touché), `epee-*-060` à `epee-*-900` (images de l'animation à 60, 150, 260, 380, 520, 700 et 900 ms), `choix-*`, `mouvement-reduit.png`. Prises avec Chromium sans tête ; les polices Google Fonts sont bloquées dans le bac à sable, les captures montrent donc les polices de repli (serif système pour les titres, sans empattement système pour l'interface).

## Mission 1 : pourfendre l'erreur

**Avant** : toucher le mot fautif le surlignait en bleu, puis les choix apparaissaient. Un mot juste touché tremblait avec un fond rouge pâle.

**Après** (`app.js`, fonction `slash`, et bloc « Two sword strokes » de `style.css`) :

| Instant | Effet |
| --- | --- |
| 0 à 110 ms | premier trait de lame (diagonale descendante), tracé en doré avec une arête claire |
| 120 à 230 ms | second trait (diagonale montante) : le X sur le mot |
| 230 à 330 ms | tressaillement du mot (3 petits va-et-vient) ; les deux traînées lumineuses s'estompent (500 ms) |
| 330 à 820 ms | le mot se fend le long d'une diagonale, les deux moitiés s'écartent en pivotant et s'effacent |
| ensuite | le mot reste en gris encre (`.slain`) avec le soulignement bleu, jusqu'à la correction |

- Durée totale 820 ms. Rien ne bloque : les choix de graphie apparaissent dès le toucher, l'animation joue par-dessus.
- Mot qui n'est pas l'erreur : un frisson de 2 px, sans fond rouge ; le message devient gris encre (plus de rouge).
- Phrases à plusieurs fautes : `onPick` appelle `slash` à chaque faute reconnue, l'animation précédente est nettoyée.
- Mouvement réduit : aucun élément d'animation, le mot passe en gris et barré d'un trait d'encre rouge (vérifié en navigateur : 0 lame, 1 mot `.slain`).
- Lecteurs d'écran : le bouton garde son texte ; la lame et les moitiés sont `aria-hidden`, le texte du mot est seulement rendu transparent pendant l'animation. L'indice `role="status"` annonce toujours « Bien repéré… ».
- Implémentation : SVG en ligne créé à la volée et pseudo-moitiés découpées par `clip-path`. Les mouvements des moitiés et du tressaillement utilisent `transform` et `opacity` ; le tracé des traits utilise `stroke-dashoffset` (sur deux lignes seulement), le seul effet hors compositeur. Aucun son, aucune dépendance.

## Mission 2 : esthétique d'Onirologos

| Élément | Avant | Après |
| --- | --- | --- |
| Fond / papier | `#f3ead6` / `#fbf5e6` | `#efe4cc` / `#f8f1df` |
| Encre | `#1a2038` | `#2b2118` |
| Structure (boutons, focus) | bleu roi `#1f3a8f` | bleu nuit de l'icône `#1f2f52`, texte crème `#f3ead3` |
| Or | `#a77a1f` | `#b8862b` (clair), `#d9a94a` (sombre) |
| Sombre | fond `#0f1530`, papier `#19213f` | fond `#1b1712`, papier `#2a241c`, encre `#f1e6cf`, halo doré conservé |
| Polices | Outfit | Atkinson Hyperlegible 400 et 700 (interface), Cormorant Garamond 600 et 700 (titres, nom du jeu, rang, verdict), phrase inchangée en serif |
| Boutons | à plat | en relief : arête basse plus foncée (`box-shadow` 0 4px), `translateY(3px)` à l'appui ; variantes encre (`primary`), or (`gold`, « Phrase suivante »), papier |
| Cadres | double filet doré sur la phrase et le rang | idem plus bandeau du logo, bande du rang, badges obtenus |

Les couleurs de l'interface passent par les tokens (nouveaux : `--font-title`, `--gold-line`, `--on-gold`, `--edge-*`, `--blade`). `--ko-bg` et la couleur rouge des erreurs de touche sont supprimés. Les titres de section (`h2`) passent de petites capitales à un titre Cormorant en casse normale. Les poids 800 deviennent 700 (Atkinson n'a pas de 800). Méta `theme-color` alignée. Aucun sceau, aucune méta-progression. `icons/`, `content/`, `tools/`, `data/` et `progress.js` non touchés. Version des fichiers : `?v=20261129d`.

## Contrastes mesurés (WCAG, ratio de luminance relative)

| Paire | Clair | Sombre |
| --- | --- | --- |
| encre / fond | 12,5 | 14,4 |
| encre / papier | 14,0 | 12,4 |
| gris secondaire / fond | 6,2 | 8,0 |
| gris secondaire / papier | 7,0 | 6,9 |
| rouge d'encre / fond | 5,7 | 8,7 |
| rouge d'encre / papier | 6,4 | 7,5 |
| accent / papier | 11,8 | 8,2 |
| accent / bandeau d'échec | 9,8 | 6,7 |
| vert « Touché » / son fond | 5,8 | 7,5 |
| texte crème / bouton encre | 11,0 | 7,7 |
| texte encre / bouton or | 4,9 | 8,3 |
| encre / mot choisi | 10,0 | 8,3 |
| texte gris / badge obtenu | 6,2 | 5,3 |

Tout passe AA (4,5:1). L'or reste décoratif (2,6 à 2,9:1 en clair : filets, jamais du texte). Non recalculées : tuiles de thème (texte blanc sur voile sombre, inchangées) et teintes des niveaux (inchangées).

## À valider

- Rendu avec les vraies polices (Atkinson, Cormorant) : non vu ici (Google Fonts bloqué) ; la hauteur des titres peut varier légèrement.
- Ressenti de l'animation sur un vrai téléphone (les images fixes ne montrent pas le rythme) ; durée et angle de fente des moitiés réglables dans le bloc CSS.
- Le mot fendu reste gris jusqu'à la correction : à confirmer, ou le faire réapparaître en normal.
- Mode sombre : brun chandelle d'Onirologos à la place du bleu nuit de la refonte précédente (c'est mon interprétation de « aligner sur ces valeurs » ; le bleu nuit reste sur les boutons).
- Lecteur d'écran réel et navigation au clavier non testés ; icône du jeu inchangée.
- `docs/architecture.html` non mis à jour.
