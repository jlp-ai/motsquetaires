# Rapport du groupe C

Thèmes : metal, metro, montpellier, mousquetaires, manga, kpopdemonhunters, revolution. Branche `groupe-c`. Aucune phrase existante n'a été modifiée ; seules des phrases ont été ajoutées.

## 1. Vérification Académie : non réalisée

Le dictionnaire de l'Académie française (dictionnaire-academie.fr) est inaccessible depuis cette session : l'hôte n'est pas dans la liste des domaines autorisés du réseau (erreur de résolution DNS à la lecture). Aucune phrase n'a donc été remplacée sur ce critère. Pour la faire, il faut autoriser `www.dictionnaire-academie.fr` dans les réglages réseau de l'environnement, puis relancer la mission.

Phrases existantes dont la règle repose sur un genre, un pluriel de composé ou une graphie rare, à vérifier à l'Académie 9e (non confirmées par moi) :
- metal : antre (masculin), abside (féminin), apothéose (féminin), wagons-lits, garde-fous, tire-bouchons, tel quel, sabbat, bacchanale, mélopée, stridence, élégiaque, extatique, tonitruant, exutoire.
- Autres thèmes : à relire de la même façon (je n'ai pas parcouru en détail les niveaux Maître et Expert de metro, montpellier, mousquetaires, manga, kpopdemonhunters et revolution).

## 2. Phrases ajoutées (Compagnon et Apprenti)

| Thème | Apprenti | Compagnon |
| --- | --- | --- |
| metal | 4 | 9 |
| metro | 4 | 9 |
| montpellier | 3 | 9 |
| mousquetaires | 4 | 9 |
| manga | 4 | 9 |
| kpopdemonhunters | 6 | 9 |
| revolution | 4 | 9 |
| Total | 29 | 63 |

Règles visées (section a de `node tools/couverture.mjs`) : couleur simple, épicènes, nombres cardinaux invariables, fêtes avec majuscule, tournures interrogatives (Est-ce que), « d'en », adjectif adverbial (sonner juste, sentir bon, coûter cher, parler bas ou haut), « ce sont », « où » relatif, impératif + pronoms, locutions à trait d'union (au-dessus, par-dessus), points cardinaux composés, « vôtre » et « nôtre », h aspiré (hall, héros, hurlement, hallebarde), cœur/chœur, golf/golfe, statut/statue, tant/temps, colorer/colorier, vous de politesse, pluriel de récital et de bal (-als).

Le contrôle `node tools/erreurs.mjs` impose une proportion minimale de phrases `lexique` (25 % en Apprenti, 37,5 % en Compagnon). Pour la tenir, j'ai dû ajouter aussi des phrases `lexique` (mots du thème mal écrits) : environ 1 en Apprenti et 3 en Compagnon par thème. C'est pourquoi les totaux dépassent un peu 5 à 6 Compagnon et 2 à 3 Apprenti.

Ancrage local : Montpellier (Peyrou, Comédie, Corum, Antigone, gare Saint-Roch, cathédrale Saint-Pierre, Écusson, jardin des plantes, Palavas) et métro (Châtelet, Bastille, Abbesses, Montparnasse, Opéra) nomment tous un lieu. Sans divulgâchage : aucune phrase Mousquetaires ne touche à Milady ni à Constance ; Révolution reste sur des faits établis (États généraux, Jeu de paume, 4 août, marche des Parisiennes, Fédération).

## 3. Relecture indépendante

Faite par moi-même (même agent que le rédacteur), pas par un second relecteur : à refaire par un Opus ou par vous. Contrôles : un seul `wrong` par phrase en mot entier, `right` dans `choices`, aucun tiret cadratin ni emoji dans les lignes ajoutées.

## 4. Contrôles

- `node tools/erreurs.mjs` : OK (aucun niveau en échec).
- `node tools/noms.mjs` : OK ; seuls des candidats « à protéger » listés (prénoms Inès, Léo, lieux).
- `node tools/rarete-erreurs.mjs` : sauté. Le téléchargement de Lexique 3.83 (lexique.org) a échoué depuis la session (hôte non autorisé). Les nouvelles phrases `lexique` Compagnon (rugissement, fanatique, tatouages, souterrain, affluence, perturbation, cathédrale, tramway, colonnades, pourpoint, mousqueton, rapière, calligraphie, ressemblance, vedette, ovation, enthousiasme, fédération, pétition, aristocratie) n'ont pas de mesure de rareté.

## 5. Doutes à trancher

1. « C'est les … » corrigé en « Ce sont les … » (metal : les basses ; mousquetaires : les gardes du cardinal ; revolution : les Parisiennes). La règle est dans la liste de couverture, mais l'usage admet parfois « c'est » devant un pluriel : à confirmer ou à remplacer.
2. « l'hallebarde » / « la hallebarde » (mousquetaires) : h aspiré à confirmer à l'Académie 9e. Même doute pour « hurlement » (kpop) et « hall » (metro).
3. Impératif à deux pronoms (« donne-le-moi », « rends-le-moi », « montre-la-moi », « remets-la-lui ») : ordre COD puis COI, norme traditionnelle ; la forme fautive « donne-moi-le » existe en usage familier.
4. « Au sudest » et « sudest » comme faute plausible : choix des leurres à juger.
5. « des carreaux blancs » à la station Bastille (metro) : détail visuel plausible, non vérifié ; à retirer si vous préférez.
6. « un fan » / « un élève » (épicènes, kpop, manga, montpellier) : le piège repose sur l'accord du déterminant avec un prénom féminin ; sans adjectif féminin dans la phrase certains y verront un masculin générique. Je l'ai gardé avec un adjectif (attentive, douée), à valider.
7. `rarete-erreurs.mjs` à relancer avec Lexique 3.83 en local.
