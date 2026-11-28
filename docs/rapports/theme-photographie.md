# Rapport : thème Photographie (`content/photographie.js`)

Branche `theme-photographie` (issue de `integration-themes`). Non branché : ni `index.html`, ni `content/metas.js`.

## Fait

- 80 phrases à erreur : 20 par niveau (apprenti, compagnon, maitre, grand-scribe), champ `type` partout, `notion` en apprenti et compagnon (comme `marine.js`).
- Champ lexical : appareil, objectif, pellicule, argentique, chambre noire, révélateur, cadrage, diaphragme, portrait, paysage ; histoire des débuts (héliographie, daguerréotype, collodion, celluloïd, bichromate) en faits établis, sans chiffre, sans marque, sans nom de personne.
- Aucun marqueur `{{Nom|périphrase}}` : seuls des prénoms fictifs (Inès, Théo, Léo, Léna), signalés « à vérifier » par `noms.mjs` (avertissement, pas erreur).
- Répartition (`node tools/erreurs.mjs` OK ; `node tools/noms.mjs` OK dans les deux modes) :
  - apprenti : lexique 6, homophone 3, participe 3, accord 2, temps 2, pronominal 1, sens 1, adverbe 1, compose 1
  - compagnon et maitre : lexique 8, participe 2, homophone 2, temps 2, pronominal 1, accord 1, invariable 1, adverbe 1, compose 1, sens 1
  - grand-scribe : lexique 10, participe 2, pronominal 2, homophone 1, invariable 1, temps 1, accord 1, adverbe 1, compose 1
- Densité contrôlée par script : apprenti 9 à 14 mots, compagnon 14 à 21, maitre 18 à 25, grand-scribe 19 à 32.
- `rarete-erreurs.mjs` non exécutable ici (Lexique 3.83 absent du worktree) : à lancer dans le dépôt principal.

## Mots rares et graphies à confirmer à l'Académie (9e)

Pas d'accès réseau : rien n'a été vérifié en ligne. À confirmer avant publication, par ordre de risque :

1. `celluloïd` (grand-scribe : graphie avec tréma, et usage du mot pour le support des premières pellicules).
2. `photosensible` (compagnon), `daguerréotype`, `héliographie`, `bichromate`, `collodion`, `achromatique`, `parallaxe`, `chamois`, `soufflet` : présence et graphie.
3. `fin prêts` (grand-scribe) : « fin prêt » avec fin invariable (Académie, article FIN adverbe).
4. `contre-plongée` (pluriel `contre-plongées`) et `arrière-plan` (pluriel `arrière-plans`).
5. `eu` après « qu'il y a » (impersonnel, maitre) ; `courus` / `valu` (grand-scribe : risques courus, valu invariable).
6. `davantage` / `d'avantage` (grand-scribe) : le mot fautif est « d'avantage » avec apostrophe ; la prise en compte par le jeu passe par l'élision (`noms.mjs` OK), à tester à l'écran. Même remarque pour les mots fautifs précédés de l'article élidé (« l'apareil », « l'obtturateur », « l'allusion »).
7. « Quoique vous photographiiez » (maitre) : subjonctif présent en -iiez, correct mais à surveiller.

## Doutes à trancher

- Faits historiques : plaque d'étain enduite de bitume pour l'héliographie, daguerréotype en image unique sur plaque d'argent, collodion humide à développer avant séchage, sels de bichromate durcis par la lumière (tirage au charbon), pellicules souples sur support inflammable. Formulés sans date ni nom ; « une très longue pose » est volontairement vague. À relire par un œil informé.
- `celluloïd` : le nitrate de cellulose des premières pellicules est parfois distingué du celluloïd ; si l'usage paraît abusif, remplacer par un autre mot rare.
- Prénoms fictifs non marqués : à convertir en marqueurs seulement si la politique l'exige.
- Relecture indépendante (`relire-orthographe`, Opus de préférence) non faite : à lancer avant intégration. Intégration (index.html, metas.js, méta d'accueil) laissée à l'agent d'intégration.
