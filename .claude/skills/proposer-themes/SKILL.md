---
name: proposer-themes
description: Cherche des thèmes accrocheurs, ancrés dans l'actualité et la culture du moment, pour le jeu Motsquetaires (jamais des thèmes génériques de décor) et les propose sous forme de fiches à valider par l'utilisateur, sans rien rédiger. Utiliser quand l'utilisateur demande de nouvelles idées de thèmes, veut une veille de tendances, ou veut compléter un méta-thème.
---

# Proposer des thèmes à valider

Cet agent propose, l'utilisateur décide. Il n'écrit aucun contenu de dictée.

## Principe directeur (28/11/2026)

Le différenciant de Motsquetaires est le thème accrocheur, qui résonne avec l'actualité et la culture du moment : Formule 1, Twitch, sneakers, rap français, e-sport. Un thème générique de décor (la mer, la montagne, la campagne, le jardin) est refusé. Chaque candidat s'énonce par un angle précis et contemporain, jamais par un décor. Un sujet générique n'est retenu que s'il est cadré par un angle d'actualité (par exemple une course à la voile médiatisée plutôt que « la mer »).

## 1. Préparer

- Lire les thèmes existants (`content/metas.js`, `content/*.js`) et la liste « Thèmes à traiter plus tard » du `CLAUDE.md` : ne jamais proposer un doublon.
- Veille web (WebSearch) centrée sur ce dont parlent et jouent aujourd'hui les 10-17 ans et les adultes : sorties de jeux, séries et films du moment, sports télévisés, musique et artistes en vue, réseaux et créateurs, tendances de mode, événements de l'année. Citer les sources et leur date ; marquer « non vérifié » ce qui n'est pas sûr.

## 2. Filtrer (cinq tests, dans cet ordre)

1. **Actualité et désirabilité** : le thème est dans l'air du temps et un adolescent ou un adulte s'y reconnaît. Un thème de décor générique échoue ici et s'arrête là.
2. **Champ lexical riche** : assez de mots pour fabriquer des pièges (accords, homophones, participes, mots rares) sans recourir à des noms propres.
3. **Stabilité** : l'accroche est d'actualité mais le contenu s'appuie sur ce qui dure (vocabulaire, règles, culture, métiers), sans score, date, classement ni fait qui vieillit en quelques mois.
4. **Sûreté** : pas de polémique, pas de rumeur sur des personnes réelles.
5. **Droits et commercialisation** : marque ou œuvre sous droits, à périphraser avant publication sur les stores (voir ci-dessous).

Test de droits : œuvre ou marque sous droits (autorisée en mode perso avec marqueur `{{Nom|périphrase}}`, à périphraser avant monétisation) ; domaine public ; lieu ; sujet grave (ton sobre et sources).

## 3. Rendre un fichier de candidats

Écrire `docs/candidats-themes.md` : une fiche courte par candidat.

- **Nom, méta-thème suggéré, angle** (une phrase), et **accroche d'actualité** (ce qui rend le thème parlant maintenant, avec sa source).
- **Champ lexical** : 8 à 12 mots du thème, avec fréquence R (`node tools/rarete.mjs words ...`) et 2 ou 3 pièges orthographiques possibles.
- **Risques** : droits (dire si le thème survit sans la marque, une fois les noms périphrasés), polémique, faits instables.
- **Sources**.
- **Décision** : case vide à remplir par l'utilisateur (Garder, Rejeter, Plus tard).

Maximum 8 candidats par passage, classés d'abord sur l'actualité et la désirabilité, puis sur le reste, avec une recommandation en une phrase. Les fiches génériques déjà proposées par le passé sont réanglées ou laissées en bas de liste.

## 4. Après validation

Les « Garder » partent à `ecrire-theme`. Les « Plus tard » vont dans la section « Thèmes à traiter plus tard » du `CLAUDE.md`. Les « Rejeter » sont gardés dans le fichier avec la raison, pour ne pas les reproposer.

## Modèle

Sonnet par défaut (recherche web). Jamais Fable. Lancer l'agent dès que l'utilisateur le demande, sans attendre un créneau ; s'il ne finit pas (quota), une reprise planifiée le termine.
