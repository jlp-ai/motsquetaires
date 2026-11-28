# Rapport : thème « Mythologie grecque » (27/11/2026)

Fichier : `content/mythologie-grecque.js` (id `mythologie-grecque`, emoji ⚡). Branche `theme-mythologie-grecque`. Ni `index.html` ni `content/metas.js` modifiés : à faire par l'utilisateur (ligne `<script src="content/mythologie-grecque.js">` avant `content/metas.js`, puis l'id dans `themes` du méta « Mythologie »).

## Volume

| Niveau | Phrases | Dont `lexique` | Remarques |
| --- | --- | --- | --- |
| apprenti | 20 | 6 | 20 notions du référentiel, toutes distinctes |
| compagnon | 20 | 9 | 19 notions, aucune plus de 2 fois |
| maitre | 20 | 8 | 2 phrases à deux fautes (`faults`) |
| grand-scribe | 20 | 10 | 2 phrases à deux fautes (`faults`) |

Contrôles passés : `node tools/erreurs.mjs` (OK aux 4 niveaux), `node tools/noms.mjs` (structure OK dans les deux modes, aucun marqueur : domaine public, noms en clair). Contrôle maison : longueurs de phrase dans les fourchettes de densité, `wrong` unique, `right` dans `choices`, aucun tiret cadratin ou demi-cadratin, aucun emoji, UTF-8 sans BOM, LF.

## Contrôles non réalisés (réseau)

- **Rareté (`tools/rarete-erreurs.mjs`)** : sauté. Le téléchargement de Lexique383.tsv a échoué (le proxy de la session refuse lexique.org, 403). Les mots `lexique` des niveaux maitre (seuil 50 par million) et grand-scribe (seuil 10) n'ont donc pas été mesurés : à lancer ailleurs.
- **Dictionnaire de l'Académie 9e** : inaccessible (dictionnaire-academie.fr non résolu depuis la session). Aucune vérification en ligne n'a été faite. Je n'ai retenu que des mots et des règles dont je suis sûr, mais rien n'est confirmé sur la page de l'Académie. À contrôler (surtout les cinq premiers) : thyrse, dionysiaque, épithalame, empyrée, échanson, puis sibylle, caducée, trépied, myrrhe, obole, dithyrambe, massue, théogonie, philtre, éphèbe, coryphée, hippocampe, polythéisme, naïade, cannelé, joyau/joyaux, sphinx, chimère, prophétie, sacrilège, libation, enclume, marécage.
- Règles à confirmer chez l'Académie ou Grevisse : « quelque » devant un nombre (« quelque cinquante », invariable) ; « tout » invariable devant un adjectif féminin à initiale vocalique (« tout émues ») ; « plus d'un » + singulier ; « en a tant vaincu » (invariable avec « en ») ; « fût-il » ; « se sont partagé l'univers » (COD postposé) ; « ont vu dresser » (COD qui ne fait pas l'action : invariable).

## Doutes sur le fond (à trancher)

- Maitre : « des chœurs couronnés de lierre » aux fêtes de Dionysos (détail plausible, non sourcé) ; « on glissait une obole dans la bouche du défunt » (coutume rapportée avec « selon la tradition ») ; sibylle de Cumes (tradition romaine autant que grecque).
- Grand-scribe : Muses chantant l'épithalame aux noces de Cadmos et d'Harmonie (tradition tardive, tournure « selon la tradition ») ; liste des Argonautes (Orphée, Castor, Pollux, Héraclès : Héraclès quitte l'expédition en cours de route, la phrase ne dit que « prirent place à bord ») ; fêtes dionysiaques et naissance du théâtre (conditionnel « auraient donné »).
- Maitre : la phrase « mot rare » du niveau est parfois portée par le thème (Titans, Enfers) plus que par un mot savant (phrase des trois frères).
- Les phrases à deux fautes : une faute secondaire porte son propre `type` (accord, participe, pronominal) pour que la règle de rareté ne les prenne pas pour du lexique.
- Évité exprès : Ulysse, Pénélope, Polyphème, Circé, Sirènes, et les mots justes déjà utilisés dans `odyssee.js` (amphore, ambroisie, hécatombe, cratère, gynécée, cénotaphe, carquois, aède, myrte, etc.).
- Sans divulgâchage : aucun dénouement de mythe (pas de mort de Méduse, du Minotaure ni d'Héraclès, pas de choix final de la cité d'Athènes).
