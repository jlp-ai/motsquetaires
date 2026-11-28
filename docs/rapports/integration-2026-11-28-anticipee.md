# Intégration anticipée du 28/11/2026 (après-midi)

## Fusionné dans main

relecture-themes (groupes B, C, D, mythologie grecque, La Fontaine, marine), theme-pirates, theme-dinosaures, theme-cirque, theme-photographie, theme-resistance, ux-ui. Aucun conflit.

## Enregistrement

- Méta « Mer et aventure » (marine, pirates) ; marine retirée de « Transports ».
- Méta « Arts vivants » (cirque).
- Dinosaures dans « Comprendre le monde ».
- Résistance dans « Histoire » ; photographie dans « Lecture et dessin » (placement provisoire, à confirmer).

## Relecture

Niveaux maitre et grand-scribe de pirates, dinosaures, cirque, photographie et résistance relus ; mots rares vérifiés sur l'Académie 9e (gréement, rhum, trapéziste, bonimenteur, bateleur, boucanier, hunier, cambuse, calfater, cabestan, caparaçonner, quolibet, traboule).

Phrases remplacées pour débat possible : dinosaures (« plutôt que prévu » devenu « au plus tôt »), photographie (« tout rares qu'elles soient », « plutôt que », « fins prêts », « l'un et l'autre exige »), résistance (« toutes émues qu'elles fussent »).

## Reste à faire

- Relecture Académie des niveaux apprenti et compagnon des cinq nouveaux thèmes.
- Mots non vérifiés : coutelas, tromblon, oripeaux, ventriloque.
- Doutes du rapport relecture-themes (liste des mots rares des groupes B, C, D).
- Réécriture des auteurs et suppression des branches fusionnées : laissées à la tâche du 29/11.

## Suite du 29/11 (nuit)

- Historique de `main` réécrit : cinq commits (et non trois) changent d'auteur et de committer pour jlp-ai. Arbre final identique, 111 commits conservés, plus aucune occurrence de l'ancienne identité dans l'historique de `main`.
- Cache : les fichiers de l'application sont versionnés dans `index.html` (`?v=20261129`) et `vercel.json` demande la revalidation, pour que la refonte UX/UI (parchemin) s'affiche sans vider le cache.
- Branches distantes fusionnées : suppression refusée par le contrôle d'autorisation, à faire par la tâche de 12 h ou à la main (`git push origin --delete <branche>`). Elles gardent l'ancienne identité dans leurs commits.
