# Rapport : thème Pirates et corsaires (28/11/2026)

Fichier : `content/pirates.js` (id `pirates`, emoji pirate, 80 phrases à erreur, 20 par niveau). Branche `theme-pirates`. Non branché dans `index.html` ni `content/metas.js` (consigne).

## Contrôles passés

- `node tools/erreurs.mjs` : OK aux quatre niveaux. `node tools/noms.mjs` : structure OK dans les deux modes ; seuls des lieux en clair sont signalés (Saint-Malo, Tortue, Hispaniola, Antilles, Amérique, Europe).
- Contrôle maison : `wrong` unique comme mot entier, `right` dans trois `choices` distincts, aucun mot fautif collé à une apostrophe, pas de tiret cadratin ni demi-cadratin, UTF-8 sans BOM, LF.
- `node tools/rarete-erreurs.mjs` : non exécutable ici (Lexique 3.83 introuvable, dossier `Onirologos` absent). À lancer par l'utilisateur.

## Répartition des types

| Niveau | Mots | Types |
| --- | --- | --- |
| apprenti | 9 à 14 | lexique 6, homophone 3, participe 2, pronominal 1, accord 4, temps 3, sens 1 |
| compagnon | 12 à 19 | lexique 8, homophone 2, participe 2, pronominal 1, temps 3, accord 2, compose 1, sens 1 |
| maitre | 15 à 22 | lexique 8, temps 2, homophone 2, sens 1, quantite 2, invariable 1, compose 1, pronominal 1, participe 2 |
| grand-scribe | 21 à 34 | lexique 10, pronominal 1, participe 1, temps 1, sens 1, homophone 1, invariable 1, quantite 1, accord 1, compose 1, adverbe 1 |

Aucune phrase à plusieurs fautes. Noms propres : seulement des lieux en clair (Saint-Malo, île de la Tortue, Hispaniola, Amérique, Europe), jamais pièges. Aucun personnage ni œuvre sous droits, aucun chiffre.

## Mots lexique par niveau (D estimée)

- apprenti : équipage (D1), pavillon (D2), butin (D1), perroquet (D2), boussole (D2), hamac (D2).
- compagnon : abordage (D2), flibustier (D2), galion (D2), grappin (D2), mutinerie (D2), rançon (D1), tribord (D2), récif (D2).
- maitre : boucanier (D2), hunier (D3), écoutille (D3), écueil (D3), gréement (D3), agrès (D3), arraisonné (D3), rhum (D2).
- grand-scribe : sabord (D3), drisse (D3), misaine (D3), bastingage (D3), hauban (D3), calfater (D3), coutelas (D3), cambuse (D2), tromblon (D3), cabestan (D3). Adverbe : sciemment (D4).

## À confirmer sur l'Académie 9e (pas de réseau)

Graphies et genres à vérifier : calfater (une seule graphie ?), coutelas, tromblon, cambuse, misaine, hauban, drisse, sabord, hunier, agrès, gréement, arraisonner, écoutille, boucanier, charte-partie (maitre), quartier-maître non utilisé.
Compositions : `longues-vues` (compagnon), `porte-voix` invariable (maitre), `hauts-fonds` (grand-scribe), `grand-voile` (grand-scribe), `rouge vif` invariable (grand-scribe).
Règles à confirmer : `peu d'entre eux` + pluriel ; `plus d'un` + singulier ; `se rendre compte` invariable ; `se parler` invariable et `se défier` accordé ; `avant que` + subjonctif ; `fait` + infinitif invariable ; `que l'on a vus grimper` ; `tout doucement` ; `toutes gonflées`.
Faits historiques utilisés (stables, jugés établis) : lettre de marque délivrée au nom d'un souverain et sceau ; île de la Tortue base de flibustiers ; boucaniers d'Hispaniola chassant le bœuf sauvage et fumant la viande sur un boucan ; charte-partie fixant d'avance la part de chacun ; rançons contre prisonniers ; Saint-Malo ville de corsaires ; galions chargés d'argent. À relire pour sourcer.

## Points de doute laissés

- Items « hurlat/hurla » (apprenti) et « sans-froid/sang-froid » (maitre) : simples, pas de débat.
- « Plus d'un ... a » (maitre) : l'Académie admet le singulier ; l'alternative « ont » est exclue ici.
- Tournure « quoique/quoi que » écartée volontairement (deux mots en bonne réponse).
- Densité grand-scribe : les phrases dépassent 21 mots et croisent au moins quatre difficultés (inversions, participes, mots de marine corrects).
- Relecture indépendante (`relire-orthographe`, idéalement Opus avec accès à l'Académie) à lancer avant branchement.
