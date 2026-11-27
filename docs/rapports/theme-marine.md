# Rapport : thème « Marine et voile » (`content/marine.js`, id `marine`)

Date : 27/11/2026. Branche `theme-marine`. `index.html` et `content/metas.js` non modifiés (à enregistrer par l'utilisateur ; méta suggéré : Sport, ou un nouveau méta « Mer et navigation »).

## Volume

20 phrases à erreur par niveau, 80 au total, une seule faute par phrase (aucune phrase à `faults`, choix assumé pour garder des fautes sans débat). Aucun nom propre ni marque ; seuls lieux en clair : cap Fréhel, raz de Sein, Saint-Malo (par « Malouin »), mer des Sargasses.

| Niveau | lexique | autres types |
| --- | --- | --- |
| apprenti | 5 | sens 1, homophone 5, accord 2, temps 2, participe 3, pronominal 1, adverbe 1 |
| compagnon | 8 | participe 1, pronominal 1, homophone 2, temps 3, accord 3, invariable 1, adverbe 1 |
| maitre | 8 | temps 2, sens 2, homophone 1, participe 1, pronominal 1, invariable 1, compose 1, typographie 1, quantite 1, adverbe 1 |
| grand-scribe | 10 | sens 2, pronominal 1, participe 1, temps 1, invariable 1, compose 1, typographie 1, quantite 1, adverbe 1 |

Notions du référentiel renseignées pour apprenti (20 notions distinctes) et compagnon (19 distinctes, aucune plus de 2 fois).

## Contrôles

- `node tools/erreurs.mjs` : OK aux quatre niveaux. `node tools/noms.mjs` : OK (marine ne signale que des lieux en clair et la graphie fautive « Océan »).
- Contrôle de structure maison : `wrong` unique et entier, `right` dans `choices`, trois choix distincts, longueurs dans les fourchettes de densité, pas de tiret cadratin ni demi-cadratin, pas d'emoji, LF, UTF-8 sans BOM.
- **Non réalisés (réseau)** : `node tools/rarete-erreurs.mjs` (téléchargement de Lexique383 impossible : `www.lexique.org` non résolu / bloqué par le proxy) ; **vérification Académie 9e (dictionnaire-academie.fr) impossible** (hôte hors du réseau autorisé). Les orthographes ont été choisies sur des cas que je tiens pour certains, mais aucune n'a été confirmée en ligne. À lancer : `LEXIQUE_TSV=... node tools/rarete-erreurs.mjs marine`.

## Relecture (passe indépendante en second temps)

Corrections faites à la relecture : cinq phrases où `wrong` était collé à une élision (« l'amare », « l'apontement », « l'écoutile », « l'estrant », « d'afourcher », « l'Océan »), que le découpage par espaces de `app.js` ne reconnaît pas : réécrites sans élision ; un gréement et un bossoir reformulés pour le sens ; une ralingue reformulée ; règle de « gréement » clarifiée.

## Points à trancher ou à vérifier dans un Robert ou un Larousse

1. **Mots marins rares à confirmer à l'Académie 9e** (pas de preuve en ligne) : `pataras` (s final, GS), `ralingue`, `étarquer`, `affourcher`, `affaler` (un seul l), `écubier`, `estran`, `bossoir`, `tourmentin`, `empanner` (deux n), `guindeau`, `dunette`, `écoutille`, `timonier` (un n), `vergue`. Si un mot manque ou a une double graphie, remplacer la phrase.
2. **Étymologies dans les règles** (« empanner sur panne », « tourmentin sur tourmente », « dunette sur dune », « timonier sur timon », « jusant ») : formulées prudemment, à confirmer. `pataras` est le plus incertain (à retirer en premier).
3. `hauts-fonds` (pluriel du composé) et `gris perle` (invariable) : règles classiques, mais le pluriel composé demande la page de l'Académie.
4. `halent` / `hâlent` et `différend` / `imminente` : paronymes standards, sans doute sûrs.
5. Mécanismes redondants avec d'autres thèmes (déjà en tête de `node tools/couverture.mjs`) : « Quelque » (maitre), « Quant » (maitre), « sont » (apprenti), « mais/mes » (compagnon), « fait » (grand-scribe). À remplacer si on veut moins de recoupements.
6. Densité : plusieurs phrases `grand-scribe` sont au bas de la fourchette (18 à 24 mots) ; relecture par `relire-orthographe` avec un agent Opus conseillée avant publication.
7. Faits : « aucune statistique » ; seule affirmation factuelle de lieu : le courant du raz de Sein tourne avec la marée, et les balises du chenal « sont posées chaque printemps par les services du port » (maitre), à adoucir si besoin.
8. Pas de phrases à plusieurs fautes (`faults`) : à ajouter en minorité si souhaité.
