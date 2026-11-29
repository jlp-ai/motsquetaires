# Audit des marques et des contenus avant publication sur les stores

Date : 29/11/2026. Base : `origin/main` au commit 93fa2f3. Méthode : `NAMES_MODE=commercial node tools/noms.mjs` (129 marqueurs `{{Nom|périphrase}}`, structure valide dans les deux modes), lecture des 42 fichiers `content/*.js` (4 119 phrases à erreur en tout), recherche de noms de marques, de créateurs, d'artistes, d'œuvres et de mots sensibles dans tous les textes, et échantillon de neuf phrases par thème sensible.

Ce document est un audit de risque rédigé par un agent, pas un avis juridique. Aucune vérification de marque dans une base officielle n'a été possible depuis cet environnement.

## 1. Constats d'ensemble

1. **Les textes ne contiennent presque aucune marque.** Hors les huit thèmes décidés, les seuls noms de marque ou de personne réelle passent par des marqueurs : Hellfest et Marshall (`metal`), Hector Guimard (`metro`), Jean-François Millet (`cherbourg`), Charlemagne (`moyenage`), Formule 1 (`formule1`), PSG (`psg`), Minecraft, Twitch, YouTube (titres de thème ou une phrase). Une recherche de plus de 70 noms de marques, de plateformes, de jeux, de séries, d'artistes et de créateurs (TikTok, Instagram, Netflix, Nike, Fortnite, BTS, Booba, Squeezie, etc.) ne trouve rien d'autre dans `content/`.
2. **Les thèmes « contemporains » sont génériques dans le texte.** `kpop`, `rap-francais`, `reseaux-sociaux`, `esport`, `series`, `jeuxvideo`, `manga`, `ia` n'ont ni marqueur, ni nom d'artiste, de groupe, de plateforme, de jeu ou d'œuvre. Le risque ne vient pas du contenu mais de l'intitulé du thème et de la perception.
3. **En mode commercial, les noms de thème sont résolus.** Dans `config.js` le mode doit valoir `commercial` pour la version des stores. Vérifier ce réglage dans le paquet final : en mode `perso`, « PSG », « YouTube », « Minecraft » réapparaîtraient.
4. **Le build copie tout `content/`** (`tools/build-site.mjs`, `copyDir`). Les thèmes retirés doivent donc être absents du dossier empaqueté et de `index.html`, pas seulement masqués dans les métas (sinon leurs textes de marque restent dans le paquet, lisibles). L'identifiant `youtube` et d'autres restent dans `app.js` (couleurs de tuiles) : sans conséquence visible, à nettoyer.
5. **Mentions sensibles dans les textes** (sans nom de marque) : « rhum » (5 occurrences, `pirates`, `cuisine`), « vin » (20, essentiellement `cuisine`), « tabac » (2), « bière » (1), « hydromel » (2), « sang » (22), « guillotine » (3), armes et combats (mousquetaires, escrime, Moyen Âge, Révolution, Résistance). Ce sont des mots de vocabulaire dans des phrases d'orthographe, jamais des scènes. Ils comptent pour les questionnaires de classification d'âge (voir `fiche-google-play.md` et `fiche-app-store.md`).
6. **Le nom du jeu** (Motsquetaires) est traité à part dans `nom-et-marque.md`.

## 2. Verdict par thème

Légende : SUR = garder ; A SURVEILLER = garder, décision à prendre ; A RETIRER = décidé le 29/11/2026.

| Thème (id) | Identité | Noms marqués ou nommés | Verdict | Raison |
| --- | --- | --- | --- | --- |
| Cherbourg (`cherbourg`) | lieu | marqueur : Jean-François Millet → « l'enfant de Gruchy » ; en clair : Titanic, Redoutable, Chantereyne, Casquets | SUR | lieux publics, faits historiques ; peintre mort en 1875 |
| Chevaux et équitation (`chevaux`) | sujet générique | aucun | SUR | |
| Le cirque (`cirque`) | sujet générique | aucun | SUR | |
| Cuisine (`cuisine`) | sujet générique | aucun (Provence, Jura, Marseille, Séville) | SUR | mentions de vin et de rhum comme ingrédients |
| Dessin (`dessin`) | sujet générique | aucun (Renaissance, Sienne) | SUR | |
| Dinosaures et fossiles (`dinosaures`) | sujet générique, science | aucun | SUR | |
| Échecs (`echecs`) | sujet générique, jeu du domaine commun | aucun | SUR | |
| Escrime (`escrime`) | sujet générique, sport | aucun | SUR | armes d'escrime en contexte sportif |
| E-sport (`esport`) | sujet générique | aucun | SUR | aucune équipe, aucun jeu, aucun joueur nommé |
| Noël et Chandeleur (`fetes-hiver`) | sujet générique, fêtes | aucun (Noël, Épiphanie, Chandeleur, Avent) | A SURVEILLER | sujet religieux : faire relire le ton neutre et factuel avant publication (voir §3) |
| Sport automobile (`formule1`) | marque (le titre « Formule 1 » est une marque) | marqueur : Formule 1 → « Sport automobile » | A RETIRER | décidé |
| Sorciers (`harrypotter`) | œuvre protégée | 53 marqueurs (personnages, lieux, maisons) | A RETIRER | décidé |
| Intelligence artificielle (`ia`) | sujet générique | aucun (sigle IA) | SUR | aucune marque d'outil (aucune mention de produit) ; voir §3 sur la mention « IA » |
| Jeux vidéo (`jeuxvideo`) | sujet générique | aucun | SUR | aucun titre de jeu ; vocabulaire de jeu (gâchette, braquage, chevalier noir) sans nom d'œuvre |
| Jules Verne (`julesverne`) | domaine public | personnages et lieux en clair (Nemo, Fogg, Passepartout, Nautilus) | SUR | auteur mort en 1905, œuvres du domaine public |
| K-Pop (`kpop`) | sujet générique, genre musical | aucun (seul Séoul) | SUR | ni groupe, ni artiste, ni agence ; le terme de genre n'est pas une marque. Ne jamais associer visuellement ce thème à une œuvre ou à un groupe |
| Chasseuses de démons (`kpopdemonhunters`) | œuvre protégée | 34 marqueurs (personnages, groupes fictifs, titre) | A RETIRER | décidé |
| Fables de La Fontaine (`lafontaine`) | domaine public | La Fontaine, Ésope, Phèdre | SUR | |
| Manga et anime (`manga`) | sujet générique | aucun | SUR | aucune série, aucun auteur, aucun studio nommé |
| Marine et voile (`marine`) | sujet générique | aucun (Fréhel, Atlantique, Sargasses) | SUR | lieux |
| Musique métal (`metal`) | sujet générique, avec deux marques | marqueurs : Le Hellfest → « Le grand festival de Clisson » ; Marshall → « de marque britannique » | A SURVEILLER | marque d'amplis et festival réels ; en mode commercial les périphrases restent identifiantes (« festival de Clisson »). Décision à prendre (voir §3) |
| Le métro de Paris (`metro`) | lieu | marqueur : Hector Guimard → « un architecte Art nouveau » ; stations en clair | SUR | stations et lignes = lieux publics ; l'opérateur n'est pas nommé ; Guimard (mort en 1942) en marqueur par prudence |
| Minecraft (`minecraft`) | marque | marqueurs : Minecraft (4) | A RETIRER | décidé |
| Montpellier (`montpellier`) | lieu | aucun (Peyrou, Comédie, Antigone, Corum) | SUR | lieux publics. Reste la vérification d'ancrage local de CLAUDE.md |
| Les Trois Mousquetaires (`mousquetaires`) | domaine public | personnages en clair (D'Artagnan, Athos, Porthos, Aramis, Milady) | SUR | Alexandre Dumas, domaine public. Le risque est sur le nom du jeu, pas sur ce thème (`nom-et-marque.md`) |
| Moyen Âge (`moyenage`) | sujet générique, histoire | marqueur : Charlemagne → « Le roi des Francs » | SUR | personnage historique ; le marqueur est superflu mais inoffensif |
| Mythologie grecque (`mythologie-grecque`) | domaine public | dieux et héros en clair | SUR | |
| Odyssée (`odyssee`) | domaine public | Ulysse, Circé, Polyphème, etc. | SUR | |
| Photographie (`photographie`) | sujet générique | aucun | SUR | |
| Piano et solfège (`piano`) | sujet générique | aucun (prénoms inventés) | SUR | |
| Pirates et corsaires (`pirates`) | sujet générique, histoire | aucun (Saint-Malo, Hispaniola, Tortue) | SUR | mentions de rhum et de combats : vocabulaire historique |
| Football (`psg`) | marque (club) | marqueurs : PSG (2) ; stade (Parc des Princes) en clair | A RETIRER | décidé |
| Rap français (`rap-francais`) | sujet générique, genre musical | aucun | A SURVEILLER | contenu propre (aucun artiste, aucun titre, aucune parole), mais le genre est associé par les parents à des textes explicites ; voir §3 |
| Réseaux sociaux (`reseaux-sociaux`) | sujet générique | aucun (aucun nom de plateforme) | A SURVEILLER | sujet sensible pour des enfants (faux comptes, modération, plagiat) ; voir §3 |
| La Résistance (`resistance`) | sujet générique, histoire | aucun nom de personne ; lieux (Vercors, Croix-Rousse) | A SURVEILLER | sujet grave (maquis, armes, sabotage, occupation) pour 8 à 14 ans ; voir §3 |
| Révolution française (`revolution`) | sujet générique, histoire | personnages historiques en clair (Robespierre, Bonaparte, Louis XVI) | SUR | au programme du collège ; 3 mentions de guillotine, sobres ; à garder en tête pour la classification d'âge |
| Séries et streaming (`series`) | sujet générique | aucun (prénoms inventés) | SUR | aucune série ni plateforme nommée |
| Sneakers et streetwear (`sneakers`) | marque et culture de marques | aucun marqueur dans les textes ; titre de thème | A RETIRER | décidé |
| Space opera (`starwars`) | œuvre protégée | 28 marqueurs (personnages, lieux, vaisseaux, titre) | A RETIRER | décidé |
| Streaming en direct (`twitch`) | marque | marqueur : Twitch | A RETIRER | décidé |
| Volcans et séismes (`volcans`) | sujet générique, science | aucun (Vésuve, Fuji, Etna) | SUR | |
| Vidéo en ligne (`youtube`) | marque (plateforme) | marqueur : YouTube → « Vidéo en ligne » | A SURVEILLER | seul le titre est une marque et il est neutralisé en mode commercial ; reste la perception (plateforme non réservée aux enfants) ; voir §3 |

## 3. Les thèmes à surveiller, avec la raison précise

**`fetes-hiver` (Noël et Chandeleur).** Aucun risque de marque. Sujet religieux et traditionnel : les règles du projet imposent un ton neutre et factuel, des origines établies, aucune prise de position. À faire : relecture ciblée « neutralité » par l'utilisateur avant la soumission ; 18 phrases mentionnent des termes religieux (église, crèche, messe). Les stores ne l'interdisent pas ; c'est la sensibilité des familles qui est en jeu. Décision : garder si la relecture est satisfaisante.

**`metal`.** Deux marqueurs : Hellfest (festival, marque réelle) et Marshall (marque d'amplis). Les périphrases du mode commercial (« Le grand festival de Clisson », « de marque britannique ») désignent encore indirectement les mêmes entités, mais sans les nommer : le risque est faible, il n'y a ni usage du nom ni du logo. Le genre musical est parfois associé à des univers sombres ; aucune phrase du thème n'en parle (échantillon et lecture des 114 phrases par recherche de mots). Décision à prendre : garder tel quel, ou remplacer les deux phrases concernées par des formulations génériques (plus sûr, coût minime).

**`rap-francais`.** Aucun artiste, album, label, aucune parole. Les phrases parlent d'écriture de couplets, de scène, de rimes et d'allitérations. Fragilité : le genre est perçu par certains parents comme lié à des paroles explicites, et les captures ou la description du store ne doivent pas l'évoquer comme culture « urbaine ». Décision : garder, ne pas le mettre en avant dans les visuels des stores.

**`reseaux-sociaux`.** Aucun nom de plateforme (ni TikTok, ni Instagram, etc.), aucun créateur. Fragilité : sujet « réseaux sociaux » pour des enfants de 8 à 13 ans, alors que les conditions des plateformes les en écartent, et phrases sur le plagiat, les faux avis, la modération. Le jeu lui-même n'a aucune fonction sociale (pas de compte, pas de message, pas de contenu d'utilisateur), ce qui doit être dit tel quel dans les questionnaires. Décision : garder, relire les phrases évoquant la modération et le harcèlement, et ne pas utiliser le terme « réseaux sociaux » dans les premières lignes des fiches.

**`resistance`.** Aucun nom de personne réelle, aucune rumeur. Faits plausibles et sobres (agent de liaison, passeur, parachutage, sabotage de voie). Fragilité : sujet grave, armes, clandestinité, pour des enfants de 8 ans ; il est au programme d'histoire de 3e et en cycle 4. Décision : garder, avec relecture de sensibilité ; envisager de réserver le thème aux niveaux supérieurs si l'utilisateur le souhaite (non faisable sans toucher au code).

**`youtube` (« Vidéo en ligne »).** Un marqueur : le titre du thème. Les 90 phrases ne nomment aucune chaîne, aucun créateur. En mode commercial le titre devient « Vidéo en ligne ». Fragilité : l'identifiant technique `youtube` et la couleur rouge de tuile (`app.js`, `#d92f26`) évoquent la marque ; sans conséquence légale directe, mais à neutraliser (renommer l'identifiant et changer la couleur). Décision : garder après neutralisation, ou retirer si le doute pèse trop pour une soumission Apple.

**Autres thèmes jugés sûrs mais à garder en tête :**
- `kpop` : aucune fragilité de contenu ; ne pas utiliser de visuel ou de couleur évoquant le film retiré (`kpopdemonhunters`) ni d'élément de langue coréenne mal orthographié.
- `esport`, `jeuxvideo`, `series`, `manga`, `ia` : aucun nom propre commercial. Les titres d'œuvres ou d'outils ne doivent pas être ajoutés par la suite sans passer par un marqueur.
- `revolution`, `moyenage`, `mousquetaires`, `escrime`, `pirates` : armes, combats, mots comme « sang » ; au regard des questionnaires, c'est de la violence « peu fréquente, imaginaire ou historique », pas de scènes.
- `cuisine` et `pirates` : « vin », « rhum » : références à l'alcool rares, comme ingrédients ou contexte historique.
- `ia` : une mention de transparence (« textes rédigés avec l'aide d'outils d'IA, puis relus ») est recommandée dans les mentions légales (voir `docs/business-model.md`, section 5).

## 4. Bilan

- **Thèmes au lancement : 34** (sur 42). 28 sûrs, 6 à surveiller (`fetes-hiver`, `metal`, `rap-francais`, `reseaux-sociaux`, `resistance`, `youtube`). Retirés : 8 (`starwars`, `harrypotter`, `kpopdemonhunters`, `psg`, `formule1`, `twitch`, `minecraft`, `sneakers`).
- **Phrases à erreur restantes : 3 349** sur 4 119 (apprenti 754, compagnon 858, maître 851, grand-scribe 886 ; 38 phrases à plusieurs fautes). Chaque niveau reste très au-dessus du minimum du jeu (deux erreurs par thème et par niveau).
- **Métas touchées** (`content/metas.js`) : « Sports et loisirs » (6 thèmes devient 4 : retrait de `psg`, `formule1`), « Jeux et écrans » (9 devient 7 : retrait de `minecraft`, `twitch`), « Fictions et mythes » (9 devient 6 : retrait de `starwars`, `harrypotter`, `kpopdemonhunters`), « Vie quotidienne » (3 devient 2 : retrait de `sneakers`). Aucun méta ne se vide. Non touchés : « Musique et scène », « Histoire et lieux », « Sciences et nature », « Arts visuels ».
- **À faire par les agents de code** (hors périmètre de ce document) : retirer les huit fichiers et leurs balises `<script>` de `index.html`, les retirer de `content/metas.js`, nettoyer les couleurs et identifiants dans `app.js`, vérifier `tools/couverture.mjs` et `tools/variete.mjs`, forcer `NAMES_MODE = "commercial"` dans `config.js` pour le paquet des stores, et relancer `node tools/noms.mjs`.
