# Rapport : niveau Difficile calibré pour le lycée (29/11/2026)

Branche `niveau-lycee`, fusionnée dans `main`. Détails, tableaux et listes dans `docs/niveau-lycee.md`.

## Ce qui a été fait

1. **Audit** : référentiel lycée (notions de langue de la seconde à la terminale, avec les sources marquées « à vérifier » : eduscol et education.gouv.fr sont inaccessibles depuis le cloud, aucune page officielle n'a pu être lue), couverture par notion du niveau `maitre` (28 groupes de notions, 1046 phrases) et plan de complément.
2. **Complément** : 66 phrases ajoutées au niveau `maitre` de 13 thèmes (e-sport, réseaux sociaux, rap français, séries, Formule 1, IA, échecs, Twitch, sneakers, YouTube, Minecraft, manga, Révolution), au plus 6 par thème, une seule faute par phrase, aucun nom propre. Aucun autre niveau, ni `app.js`, `style.css`, `index.html`.
3. **Liste de contrôle** (`docs/couverture-regles.md`) : trois règles de connecteurs d'argumentation ajoutées (`arg.d-autant-que`, `arg.encore-que`, `arg.pour-peu-que`), détection de `homo.parce-que-par-ce-que` enrichie, type `lexique` admis pour `adv.ement`, `adv.irreguliers`, `trait.locutions`.

## Résultat

| Niveau `maitre` | Avant | Après |
| --- | --- | --- |
| Phrases | 1046 | 1112 |
| Règles pertinentes couvertes | 188/240 (78,3 %) | 218/243 (89,7 %) |
| Règles sans aucune phrase | 19 | 8 |
| Règles de priorité A absentes | 2 | 0 |

Contrôles passés avant fusion : `tools/erreurs.mjs` (0 échec), `tools/rarete-erreurs.mjs` (0 échec), `tools/noms.mjs` en modes perso et commercial, `tools/variete.mjs`, `tools/couverture.mjs` (aucune phrase non classée parmi les nouvelles), `node --check app.js progress.js`.

## Points à traiter

- **Vérification en local sur dictionnaire-academie.fr** : liste complète en section 5 de `docs/niveau-lycee.md` (graphies `pêle-mêle`, `faîte`, `quasi-totalité`, mots lexique ; accords `moins de deux`, `l'une des rares ... qui`, `l'un et l'autre`, `ainsi que` comparatif ; construction `malgré que`).
- **Notions non traitées** (tableau de la section 4) : accords débattus (`ou`, `ni`, `avoir l'air`, fractions, distributif, doubles pluriels), faute par omission (`ne` explétif, pléonasmes), `plur.notes-lettres`. Neuf phrases rédigées ont été retirées pour tenir le quota de phrases `lexique` (37,5 %) ; à reprendre dans des thèmes moins chargés.
- **Calibrage** : l'intention du niveau est tenue par la couverture des notions, pas par une relecture pédagogique. Une relecture indépendante (skill `relire-orthographe`, modèle Opus) des 66 phrases est recommandée avant publicité du niveau « Lycée et adultes ».
- **Aucune phrase à plusieurs fautes** ajoutée.
- Le site n'a pas été redéployé : le push de `main` déclenche Vercel.
