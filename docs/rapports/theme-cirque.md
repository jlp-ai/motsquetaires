# Rapport : thème « Le cirque » (branche `theme-cirque`)

Fichier : `content/cirque.js` (id `cirque`, nom « Le cirque »). 80 phrases à erreur, 20 par niveau, avec `type` et `notion`. Non branché (ni `index.html`, ni `content/metas.js`) : méta-thème prévu « Arts vivants ».

## Contrôles
- `node tools/erreurs.mjs` : OK aux quatre niveaux. Répartition : apprenti lexique 8 ; compagnon lexique 8 ; maitre lexique 8 (dont 2 `sens`) ; grand-scribe lexique 10 (dont 3 `sens`).
- `node tools/noms.mjs` : OK (aucun nom propre, aucune marque, aucun nom de cirque ou d'artiste).
- Contrôle maison : `wrong` unique et mot entier, `right` dans `choices`, longueurs par niveau, pas de tiret cadratin ni demi-cadratin, pas d'emoji.
- `node tools/rarete-erreurs.mjs` : non exécutable ici (Lexique 3.83 absent : `LEXIQUE_TSV` à définir). À lancer à la relecture.

## Mots rares à confirmer (Académie 9e, réseau indisponible)
- À confirmer en priorité : trapéziste (é), voltigeuse, quolibet, oripeau, aguerri, hauban, sciure, agrès, mousqueton, bonimenteur / boniment, caparaçonner, escamoter, faconde, accessoiriste, régisseur, palefrenier, bateleur, cabotin, ventriloque.
- Orthographe de règle : « et demie » (compagnon), « quatre-vingts » (maitre, vérifier l'absence de double graphie), « gris perle » invariable, « eux-mêmes », « grands-mères », « tout fières » / « toutes fières », « se sont attiré / attirés » avec COD antéposé (grand-scribe), « en ... exécuté » avec « tant », « a fait sauter » (fait + infinitif), « halent » (tirer un câble) face à « hâlent », « marteler : il martèle ».
- Faits : aucun chiffre factuel ; « vingt ans de tournées », « dix ans », « quatre-vingts artistes » sont des éléments de fiction.
- Notions : identifiants pris dans `docs/programme-referentiel.md` ; certaines phrases de niveau maitre ou grand-scribe utilisent des identifiants du cycle 4 par défaut, faute de notion plus précise (nombres, couleurs, `eux-mêmes`).
- Sans cruauté : dompteur de chevaux « en douceur », dresseur de chiens ; aucun fauve ni cage.

## Points de doute
- `après-midi` et `pause-café` écartés (double graphie). « Se rappeler de » et « après que + subjonctif » écartés (débat).
- Notion `3e.gram.pronom-relatif` pour `eux-mêmes` et `3e.conj.identifier-tous-temps` pour « fait + infinitif » : approximatives, à reclasser par `node tools/couverture.mjs`.
- Une relecture indépendante (`relire-orthographe`, Opus) est recommandée avant branchement.

## Relecture indépendante (28/11/2026, seconde passe)
- Académie 9e (dictionnaire-academie.fr) et lexique.org inaccessibles depuis la session (réseau) : aucune vérification en ligne ; liste « à confirmer » ci-dessus inchangée.
- `node tools/rarete-erreurs.mjs cirque` OK (34 mots, 0 échec) avec l'extrait `data/lexique-freq.tsv` de `main` (absent de cette branche, non ajouté).
- Corrigé : grand-scribe « se sont attiré » avec COD « ovations » : bonne réponse `attirées` (et non `attirés`, incohérent avec la règle) ; compagnon « grand-mères » remplacé par « sapeurs-pompiers » (double graphie des rectifications) ; grand-scribe « en a tant exécuté » remplacé par « qu'il a pu » (débat sur l'accord avec « en »).
- Reste à confirmer à l'Académie : trapéziste, voltigeuse, aguerri, hauban, agrès, mousqueton, bateleur, cabotin, sapeur-pompier.
