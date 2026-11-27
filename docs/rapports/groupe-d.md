# Rapport groupe D (odyssee, piano, psg, series, starwars, volcans, youtube)

Branche `groupe-d`. Date : 27/11/2026.

## Limites de l'exécution (à lire en premier)

1. **Vérification Académie non faite.** Le domaine `www.dictionnaire-academie.fr` n'est pas résolu depuis la session (réseau limité) : aucun article n'a pu être lu. Aucune phrase existante n'a donc été remplacée sur ce motif, plutôt que de décider de mémoire. Pour les ajouts, je me suis limité à des règles que je connais comme certaines. Liste de contrôle ci-dessous : à vérifier sur Robert, Larousse ou le site de l'Académie.
2. **Rareté Lexique 3.83 non contrôlée.** Le téléchargement de `lexique.org` a échoué (hôte non résolu) : `node tools/rarete-erreurs.mjs` n'a pas été lancé. Les nouvelles phrases `lexique` portent sur des mots courants (niveaux Apprenti et Compagnon).
3. Contrôles passés : `node tools/erreurs.mjs` (aucun échec), `node tools/noms.mjs` (code 0), aucune phrase non classée par `couverture.mjs --unclassified`, aucun tiret cadratin ni emoji, UTF-8 sans BOM, LF.

## Phrases remplacées

Aucune (voir limite 1).

## Phrases ajoutées

| Thème | Apprenti | Compagnon |
| --- | --- | --- |
| youtube | 4 | 12 |
| piano | 3 | 8 |
| psg | 4 | 9 |
| series | 4 | 9 |
| starwars | 4 | 9 |
| volcans | 3 | 9 |
| odyssee | 3 | 11 |
| Total | 25 | 67 |

Le nombre de phrases `lexique` ajoutées au niveau Compagnon (3 à 4 par thème) est imposé par le quota de proportion de `tools/erreurs.mjs` (37,5 %).

Règles absentes de l'audit désormais couvertes (au moins une fois chacune dans ce groupe) :
- Apprenti : couleur simple (coul.simple), cardinaux invariables, dans / d'en, fêtes avec majuscule (Noël, Pâques, Toussaint), pas d'accord avec le sujet sous avoir, noms épicènes.
- Compagnon : adjectif adverbial (coûter cher, sonner faux, voler bas, travailler dur, sentir mauvais, chanter fort, jouer juste), adjectifs en -al pluriel en -als (navals, fatals, banals, natals), -als (festivals, récitals), notre / nôtre, votre / vôtre, ce sont, le jour où, là où, locutions à trait d'union (au-delà, au-dessus, par-dessus), h aspiré (hargne, héros, hune, hêtres), cœur / chœur, golf / golfe, statut / statue, tant / temps, colorer / colorier, vous de politesse, pronoms en et y (joues-en, vas-y).
- Non traités faute d'une faute à un seul mot : trait d'union du sujet inversé et de l'impératif, tournures interrogatives, points cardinaux, quelquefois.

## Points à faire vérifier dans l'Académie 9e (non lus)

Nouvelles phrases :
- pluriels en -als : navals, fatals, banals, natals, récitals, festivals (je suis sûr de festivals, récitals et fatals ; moins de banals et natals) ;
- hune, hargne, hêtre : h aspiré ;
- joues-en, vas-y (impératif devant en et y) ;
- tessiture, épicentre, dièse, coéquipier (sans trait d'union), billetterie, sélectionneur, dénouement, interprète ;
- « pardessus » (nom : manteau) volontairement mis en faute à la place de « par-dessus ».

Phrases existantes dont le mot est peut-être absent ou à double graphie (non modifiées) :
- psg : flocage, claquage, ischio-jambier, talonnade, buteur, dribbleur ;
- series : diégèse, scénographie, dialoguiste ;
- starwars : « droïde » (mot de la saga, probablement absent du dictionnaire : apparaît en bonne réponse dans une phrase Apprenti, `droide>droïde`), gyroscope, cryogénie, exosquelette ;
- odyssee : tolet, garrigue, aède, étésien, nécromancie ;
- piano : appoggiature, bécarre, mélisme, cantilène ;
- volcans : solfatare, pouzzolane, phénocristaux, ignimbrite.

## Doutes à trancher

- Phrases « c'est eux / c'est elles » (youtube, series) : le français courant tolère « c'est » devant un pronom pluriel ; la règle scolaire veut « ce sont ». À supprimer si la règle « zéro débat » vous semble violée.
- Nom propre « Nadia » (volcans) et « Léa » (psg) : prénoms génériques, non marqués (aucune personne réelle visée).
- Les existants contiennent des doublons de mot fautif au sein d'un thème (piano : résonnance deux fois ; youtube : « quatres » proche de psg « onzes » sur la même règle) : non traités.
