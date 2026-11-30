# Rapport UX : écran de jeu et textes (30/11/2026)

Branche `ux-jeu`. Les branches `pictos` et `ux-energie` étaient déjà intégrées à `main` (aucun commit récent sur `ux-energie`). Captures 390 x 844, clair et sombre, dans `docs/rapports/ux-jeu/` (Chromium sans tête ; polices de repli).

## Écran de jeu
- Plus de focus automatique sur la phrase ; le grisage d'un mot ne vient que de `:hover` (pointeur précis) et `:active`, dans la couleur de la famille du thème.
- Bande de contexte : picto, nom du thème (remplace « Trouve l'erreur »), niveau, compteur « Phrase n » de la partie (état local `state.count`, sans toucher au score). Étiquette « Phrase » supprimée.
- Consigne en gros au-dessus de la phrase ; choix de graphie en grands boutons (64 px) ancrés en bas de l'écran.
- « Ce mot est correct. Cherchez encore. » : pastille rose pâle à bord bordeaux avec loupe, tressaillement plus net du mot touché.
- Phrase en 1,4 rem. L'interligne reste de l'ordre de 1,8 car chaque mot est une cible tactile de 44 px (contrainte prioritaire).
- Animation d'épée inchangée.

## Textes
Tous les textes demandés sont appliqués dans `app.js` : « Quel univers ? » / « Quel thème ? », « Un peu de tout » (icône boussole, famille en sous-titre), « Un thème au hasard », verdicts « Presque ! … » (singulier, pluriel, multi-fautes), « points », « parties », phrase d'accueil de la carte de rang à 0 point, aide du niveau dans la carte choisie, texte de liste vide du carnet.
« Manquée n fois » devient « À revoir, n fois » : les libellés de règles mélangent les genres (« Accord… », « Conjugaison… », « Homophones… »), « Ratée » aurait été fautif pour certains.

## Contraste
Blanc sur couleur de famille (`content/metas.js`, champ `color`) : Arts visuels #e8740c (3,0) devient #b55a09 (4,7) ; Musique et scène #d63a95 (4,3) devient #cd388f (4,6) ; Vie quotidienne #c4561a (4,47) devient #c05419 (4,6). Les cinq autres familles dépassent 5,0.

## Contrôles
`node --check app.js progress.js`, `build-site`, `noms` (avertissement préexistant de 417 mots), `erreurs` : passés. Non vérifié : ressenti sur appareil réel, lecteur d'écran. Version des fichiers `?v=20261130f`.
