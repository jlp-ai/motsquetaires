# Rapport groupe B (27/11/2026)

Thèmes : fetes-hiver, harrypotter, ia, jeuxvideo, julesverne, kpop, moyenage. Branche `groupe-b`.

## Ce qui n'a pas pu être fait

- **Étape 1 (vérification Académie) : non faite.** `dictionnaire-academie.fr` n'est pas résolu depuis la session (hôte hors des domaines autorisés du réseau). Aucune phrase existante n'a été remplacée sur ce motif ; une phrase de jeuxvideo a été remplacée pour une double graphie connue (voir plus bas). Les phrases à faire vérifier sont listées en fin de rapport. Pour refaire l'étape, autoriser `www.dictionnaire-academie.fr` dans l'environnement.
- **`node tools/rarete-erreurs.mjs` : sauté.** Téléchargement de Lexique383.tsv (lexique.org) impossible (accès refusé). Mots lexique ajoutés non mesurés.
- Contrôles passés : `node tools/erreurs.mjs` (OK), `node tools/noms.mjs` (structure OK dans les deux modes), couverture : aucune phrase non classée. Pas de tiret long. Relecture indépendante : faite par chaque agent (Opus) sur ses propres phrases, puis relue en lecture rapide par moi ; pas de seconde relecture Opus séparée.

## Phrases remplacées

| Thème | Avant | Après | Raison |
| --- | --- | --- | --- |
| jeuxvideo (grand-scribe) | « des hors-d'œuvres » : hors-d'œuvres > hors-d'œuvre | « des hors-d'œuvre … cartes à explorés » : explorés > explorer | Les rectifications de 1990 admettent « hors-d'œuvres » : double graphie. Remplacement par une faute simple (infinitif après « à »), plus facile que le niveau visé : à réécrire plus tard. |
| jeuxvideo (compagnon, ajout) | « Les quelquefois où … » : quelquefois > quelques fois | « Le capitaine tant la manette… » : tant > tend | Phrase maladroite et bonne réponse en deux mots. |
| julesverne (compagnon, ajout) | tiphon dans une phrase sur Phileas Fogg (fait non vérifié) | « un violent tiphon peut secouer les jonques… » | Fait non confirmé. |

## Phrases ajoutées

| Thème | Apprenti | Compagnon | Total |
| --- | --- | --- | --- |
| fetes-hiver | 3 | 6 | 9 |
| harrypotter | 3 | 9 | 12 |
| ia | 4 | 6 | 10 |
| jeuxvideo | 3 | 9 | 12 |
| julesverne | 3 | 6 | 9 |
| kpop | 3 | 6 | 9 |
| moyenage | 3 | 6 | 9 |

Compagnon : plus de 6 phrases quand il fallait des phrases `lexique` pour atteindre le quota de 37,5 % (10 sur 26). Le détail (texte, faute, règle) se lit dans `git diff main -- content/<id>.js`.

Règles couvertes : typo.fetes, trait.inversion (forme « sans t euphonique »), coul.simple, homo.dans-d-en, nb.cardinaux-invariables, syn.interrogation, pp.avoir-sans-accord-sujet, homl.coeur-choeur, trait.locutions, syn.ou-relatif, plur.al-als, adj.pluriels-als, adj.adverbial, eupho.h-aspire, trait.imperatif-pronom, sv.c-est-ce-sont, homo.tant-temps, syn.pronoms-en-y, homl.statut-statue, homo.notre-notre, homl.golf-golfe, par.colorer-colorier, sv.vous-politesse.
Non couvertes : trait.points-cardinaux (faute en deux mots), det.quelquefois (idem), genre.epicenes en moyenage et julesverne (partiel). Contrainte du jeu : le joueur touche un seul mot.

## Doutes à trancher

- **c'est / ce sont devant un pluriel** (harrypotter « c'est les préfets », moyenage « C'était les tailleurs ») : règle scolaire, mais l'usage admet le singulier ; contraire à la règle « zéro débat » : à garder ou remplacer.
- **julesverne** : « la jeune Aouda devient un fidèle camarade… » révèle un point de l'intrigue (léger) ; faute « Est-ce-que » (trait d'union fautif, un seul token).
- **Étymologies de la règle** (silhouette, sinople) : à confirmer à l'Académie.
- **A faire vérifier à l'Académie, phrases existantes** : orgue (genre, fetes-hiver), chauffe-plats, petits-fours, timbres-poste, wagons-lits (fetes-hiver) ; stalactite, tentacule, hiatus, garde-fous, garde-robes, pique-niques, arrière-boutiques, véhémentement (harrypotter) ; paquebots-poste, effluves (genre, discutable), « la chaleur qu'il a faite » (julesverne) ; « quelque soit » > « quel que » en deux mots, sinople (moyenage).
- Notion `3e.conj.conditionnel-emplois` probablement erronée sur une phrase grand-scribe de harrypotter (« après que… fût redevenu »).
- Mots fautifs répétés entre niveaux dans fetes-hiver (girlande, réveillon, papilote, nougat).
- Plusieurs phrases ajoutées sans champ `notion` (aucune notion adaptée au référentiel).
