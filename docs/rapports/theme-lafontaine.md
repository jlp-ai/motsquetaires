# Rapport : thème « Fables de La Fontaine » (`content/lafontaine.js`)

Branche `theme-lafontaine`, rédigé le 27/11/2026. Id `lafontaine`, nom « Fables de La Fontaine », emoji 🦊. Non branché : `index.html` et `content/metas.js` sont intacts (méta suggéré : « Fictions et sagas » ou « Lecture et dessin »).

## Volume et répartition

| Niveau | Phrases | Répartition des types |
| --- | --- | --- |
| apprenti | 20 | lexique 6, homophone 4, participe 3, accord 3, temps 2, sens 1, invariable 1 |
| compagnon | 20 | lexique 8, homophone 2, participe 2, pronominal 1, temps 2, accord 1, invariable 1, quantite 1, euphonie 1, compose 1 |
| maitre | 20 | lexique 8, sens 2, homophone 2, pronominal 1, participe 1, temps 2, accord 1, quantite 1, invariable 1, compose 1 |
| grand-scribe | 20 | lexique 10, adverbe 1, pronominal 1, invariable 1, compose 1, sens 2, temps 1, homophone 1, participe 1, quantite 1 |

Quatre phrases à deux fautes (`faults`) : deux en maitre (savetier + accord de « se demandent » ; rhéteur + « prodigués »), deux en grand-scribe (ritournelle + « s'activent » ; obséquieux + « se courbent »). Notions du référentiel renseignées partout (apprenti : 18 distinctes, compagnon : 20, max 2 par notion).

## Contrôles

- `node tools/erreurs.mjs` : OK aux quatre niveaux.
- `node tools/noms.mjs` : structure OK dans les deux modes (aucun marqueur nécessaire : La Fontaine, Ésope, Phèdre et les personnages de fables sont du domaine public, en clair).
- Contrôle interne : `wrong` unique, `right` dans les 3 `choices`, longueurs de phrases par niveau, aucun tiret cadratin ni demi-cadratin, aucun emoji, LF, UTF-8 sans BOM.
- **`node tools/rarete-erreurs.mjs` NON exécuté** : le téléchargement de Lexique383.tsv (lexique.org) est refusé par le proxy du bac à sable (403 / hôte non résolu). À lancer en local avec `LEXIQUE_TSV`. Risque : au niveau grand-scribe le seuil est 10 occurrences par million ; « lisière » et peut-être « chimère » (maitre, seuil 50) sont les plus susceptibles de dépasser.

## Vérification Académie : NON FAITE

`dictionnaire-academie.fr` est hors du réseau autorisé (ENOTFOUND), donc aucune page de l'Académie 9e n'a pu être lue. Les mots ci-dessous reposent sur ma connaissance de l'orthographe, sans preuve en ligne. À confirmer sur l'Académie 9e (ou un Robert/Larousse), à remplacer en cas de double graphie :

- compagnon : fourmilière (un seul l), besace, désaltérer, glaner, bourrasque, carapace, querelle, orgueil, quatre-vingts (+ impératif « donnes-en »).
- maitre : outrecuidance, flagornerie, somnoler, savetier, frimas, chimère, apologue, rhéteur, différend, censé, chauves-souris, « plus d'un » + verbe au singulier.
- grand-scribe : pitance, aquilon, ritournelle, dithyrambique, fanfaronnade (double n), quolibet, glapir (un p), lisière, faucille, obséquieux, nonchalamment, acception, conjecture, dessein, deux cents, « tout affairée » (tout invariable devant adjectif féminin à voyelle initiale), « l'un et l'autre sont ».
- Points les plus sensibles : fanfaronnade, glapir, savetier, rhéteur, apologue (graphies rares), et une éventuelle variante rectifiée de 1990 pour certains de ces mots.

## Faits et sources

Faits utilisés (tous stables, sans chiffre) : fables d'Ésope et de Phèdre reprises par La Fontaine ; fables dédiées au Dauphin (premier recueil) ; fables nommées : Le Corbeau et le Renard, La Cigale et la Fourmi, Le Lièvre et la Tortue, Le Loup et l'Agneau, Le Chêne et le Roseau, La Laitière et le Pot au lait, Le Meunier, son fils et l'âne, Le Renard et la Cigogne, Le Savetier et le Financier, Les Deux Pigeons, Le Loup et le Chien, La Chauve-souris et les deux belettes, La Cour du Lion, Le Héron, La Grenouille qui veut se faire aussi grosse que le bœuf. Aucun vers cité, aucune morale recopiée ; les phrases racontent la situation de départ, jamais le dénouement (le lièvre et la tortue : aucun résultat de la course ; le chêne : pas la chute).
- Ésope « esclave puis affranchi » : formulé comme tradition des auteurs antiques (#76), à garder prudent.
- Le chiffre « deux cents œufs » (#74) est inventé pour éviter le « cent œufs » de la fable.

## Doutes à trancher

1. Académie : liste ci-dessus (vérification impossible ici).
2. « plus tôt » / « plutôt » (maitre) : `right` contient deux mots (« plus tôt ») ; vérifier que l'interface accepte ce `right` (même cas que « n'y » et « s'en »).
3. « Quelque rusé que soit » en compagnon : notion rattachée à `4e.voc.intensite-generalite`, à reclasser si le référentiel prévoit une notion plus précise.
4. Densité : certaines phrases apprenti/compagnon sont proches des bornes (20 mots).
5. Plusieurs scènes reviennent (cigale, renard et corbeau) car ce sont les fables les plus célèbres ; ils sont répartis sur des angles différents.

## À faire côté utilisateur

Ajouter `<script src="content/lafontaine.js">` dans `index.html` avant `content/metas.js`, puis l'id `lafontaine` dans la liste `themes` du méta choisi.
