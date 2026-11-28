# Rapport : thème La Résistance (`content/resistance.js`)

Branche `theme-resistance`. Fichier de contenu unique ajouté ; ni `index.html`, ni `content/metas.js`, ni les autres thèmes n'ont été touchés (le thème n'est donc pas encore enregistré dans le jeu).

## Fait

- 80 phrases à erreur : 20 par niveau (`apprenti`, `compagnon`, `maitre`, `grand-scribe`), chacune avec `type`, `notion`, trois `choices` et une règle.
- Répartition : lexique 7, 9, 9 et 10 phrases ; au moins 5 types différents à chaque niveau ; plafonds respectés.
- `node tools/erreurs.mjs` : OK aux quatre niveaux. `node tools/noms.mjs` : structure OK ; aucun marqueur nécessaire (aucune personne réelle ni œuvre protégée citée ; seuls des lieux en clair : Vercors, Pyrénées, Lyon, Croix-Rousse, Normandie, Allemagne).
- Aucun chiffre contesté : seulement des dates établies (1943 pour les réfractaires, 6 juin 1944, août 1944).
- Pas d'accès à l'Académie : aucune graphie n'y a été vérifiée.

## Doutes à trancher (Académie 9e ou Robert)

- `traboule` (grand-scribe) : mot lyonnais, présence et graphie à confirmer ; sinon remplacer la phrase.
- `sauf-conduit`, pluriel `sauf-conduits` (maitre).
- Graphies à confirmer : éclisse, arbousier, souricière, sacristain, gazogène, topinambour, recrudescence, subrepticement, bivouaquer.
- Participes invariables classiques à confirmer : « se sont rendu compte », « se sont nui », « se sont succédé », « se sont parlé ».
- « tout émues qu'elles fussent » (maitre) : `tout` adverbe devant un adjectif féminin à initiale vocalique.

## Faits à confirmer

- Réfractaires au travail obligatoire gagnant les maquis en 1943 (compagnon).
- Pyrénées comme route d'évasion pour aviateurs et réfractaires (maitre).
- Voitures à gazogène, rutabagas et topinambours, tickets de rationnement pour le tissu.
- Sabotages de voies ferrées après le Débarquement, renforts retardés (grand-scribe).
- Traboules de la Croix-Rousse utilisées par des résistants ; cartes d'alimentation obtenues par un employé de mairie (formulations générales).
- Soulèvement des Parisiens avec barricades en août 1944.
- Les scènes de curé, de sacristain, de boulangère et d'estafette sont des vignettes plausibles, jamais attribuées à des personnes réelles.

## Points de forme

- Mots rares : estafette, aiguillage, désaffectée, crête, presbytère, pseudonyme, éclisse, arbousier, recrudescence, subrepticement, traboule. `node tools/rarete-erreurs.mjs` ne signale rien pour ce thème.
- L'item de majuscule « Parisiens » (nom d'habitant) n'est pas un nom propre à protéger.
- À faire ensuite : relecture indépendante (`relire-orthographe`, de préférence Opus), puis enregistrement dans `index.html` et `content/metas.js` (méta « Histoire » proposé).
