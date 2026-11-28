# Rapport : thème Dinosaures et fossiles

Branche `theme-dinosaures`. Fichier : `content/dinosaures.js` (id `dinosaures`, emoji 🦖). 80 phrases à erreur : 20 par niveau. Non branché (ni `index.html`, ni `content/metas.js`) ; méta-thème proposé : « Comprendre le monde ».

## Contrôles

- `node tools/erreurs.mjs` : OK aux quatre niveaux.
- `node tools/noms.mjs` : OK ; seuls « Terre » et « Chine » sont signalés (mots ordinaires ou lieux, en clair).
- `node tools/rarete-erreurs.mjs` : non exécutable (Lexique 3.83 absent de l'environnement, projet Onirologos non présent). À relancer.
- Contrôle maison : longueur par niveau, `wrong` unique et entier, `right` dans `choices`, aucun mot fautif collé à une apostrophe, aucun tiret long ni emoji, notions (apprenti : 19 distinctes, compagnon : 19, aucune plus de 2 fois).

## Répartition

| Niveau | lexique | autres types |
| --- | --- | --- |
| apprenti | 5 | accord 5, homophone 3, temps 3, participe 2, pronominal 1, adverbe 1 |
| compagnon | 8 | homophone 2, temps 2, accord 2, participe, pronominal, invariable, adverbe, sens, compose (1 chacun) |
| maitre | 8 | temps 3, sens 2, participe, pronominal, invariable, quantite, compose, homophone, euphonie (1 chacun) |
| grand-scribe | 10 | sens 4, participe, temps, invariable, pronominal, homophone, accord (1 chacun) |

Aucun nom propre en marqueur : seuls des noms communs d'espèces (tyrannosaure, diplodocus, iguanodon) et deux lieux en clair (Terre, Chine). Aucun chiffre ni date ; « des millions d'années » reste générique. Aucune œuvre reprise.

## Mots rares et graphies à confirmer (Académie 9e, sans réseau)

Mots justes des pièges lexique, à confirmer au dictionnaire : affleurement, phalange, cataclysme, sédimentaire, colossal, exhumer, tamis, patience (maître) ; alluvions, schiste, trilobites, céphalopodes, thoracique, quadrupède, prêles (étymologie « presle » à vérifier), ressemblance, précédemment, mésozoïque (tréma, minuscule) (grand-scribe) ; paléontologue, carnassier, ossements, reptiles, empreinte, ammonites, herbivore, vertèbres (compagnon).

Mots corrects non piégés à confirmer : iguanodon, diplodocus, tyrannosaure, avant-bras (invariable), contrepoids, griffu, réexamen, déchausser, minéralisés, préparateur, ravinée.

## Points de doute

- compagnon, « mis/mises » (se mettre au travail) et grand-scribe « disputés/disputé » (se disputer l'honneur, COI) : règles standard, à faire valider par la relecture.
- grand-scribe, « précédentes/précédant » : participe présent suivi d'un COD ; la phrase sonne un peu littéraire.
- grand-scribe, « acceptation/acception » et « imminente/éminente » : paronymes classiques, sans débat.
- Faits : oiseaux descendants de dinosaures carnivores bipèdes, impact d'astéroïde, ammonites céphalopodes « cousines » des calmars et pieuvres, plumes fossiles en Chine, ères et superposition des couches. Tous établis, formulés avec prudence (« sans doute », « en principe »).
- `relire-orthographe` (Opus de préférence) reste à faire avant publication.

## Complément (second passage, 28/11/2026)

- Un second run planifié a trouvé cette branche déjà livrée ; son contenu a été gardé, sans réécriture. Une version parallèle (apprenti et compagnon) a été écartée, non poussée.
- Contrôle de rareté exécuté avec l'extrait `data/lexique-freq.tsv` (Lexique 3.83 complet inaccessible : lexique.org non résolu depuis la session) : 2 échecs au niveau grand-scribe (« ressemblance » 10,5/M, « précédemment » 11,5/M, seuil 10/M). Les deux items ont été remplacés par « ossature » (osature) et « enfouissement » (enfouisement). Résultat final : 31 mots lexique, 0 échec.
- `node tools/erreurs.mjs` et `node tools/noms.mjs` : OK.
- Vérification Académie 9e : impossible (dictionnaire-academie.fr non résolu depuis la session, hôte à autoriser). Toutes les graphies justes restent à confirmer, en particulier les mots nouveaux « ossature » et « enfouissement » (-issement de enfouir) ; « réexamen » du même item reste signalé. La relecture orthographique indépendante (`relire-orthographe`) n'a pas pu s'appuyer sur la source de référence.
