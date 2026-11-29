# Checklist de lancement sur les stores : 4 semaines à partir du 30/11/2026

Rédigé le 29/11/2026. Objectif : application gratuite, sans publicité ni achat intégré, publiée par l'utilisateur en personne ; Android (Google Play) d'abord, iOS ensuite. Cible : enfants de 8 à 14 ans via leurs parents. Éditeur : [EDITEUR A COMPLETER].

## Lecture honnête du calendrier

- Les semaines : S1 = 30/11 au 06/12 ; S2 = 07/12 au 13/12 ; S3 = 14/12 au 20/12 ; S4 = 21/12 au 27/12 ; marge = 28/12 au 31/12.
- **Le chemin critique est Google Play.** D'après la connaissance générale de l'agent (**à vérifier**, la page Google n'est pas joignable depuis cet environnement), un compte développeur personnel créé récemment doit mener un **test fermé avec au moins 12 testeurs pendant 14 jours consécutifs** avant de pouvoir demander l'accès à la production. Le décompte ne démarre que lorsque 12 testeurs sont inscrits. Pour publier avant la fin de S4, il faut donc : compte créé et vérifié en S1, premier build envoyé et 12 testeurs inscrits au plus tard entre le 11/12 et le 14/12.
- La vérification d'identité du compte Google et la revue initiale des nouvelles applications peuvent prendre plusieurs jours (délais **à vérifier**). La période de fin d'année peut ralentir les revues des deux stores (**à vérifier**).
- **Sans marge, la mise en production Android tombe entre le 28/12 et la mi-janvier**, et l'iOS dépend du nombre de cycles de revue. L'objectif « un mois » est tenable pour une soumission des deux stores complète d'ici la fin de S4, pas pour une publication garantie.
- Faits d'Apple confirmés sur les pages officielles : 99 USD par an, nom légal pour un compte individuel (<https://developer.apple.com/programs/enroll/>). Le délai d'approbation du compte et le délai de revue ne figurent pas sur les pages consultées : **à vérifier**.

## Fait par les agents

Les agents ne modifient pas le code de l'app ni `content/` dans le cadre de cette mission documentaire : les cases ci-dessous qui touchent le code sont des **missions à lancer séparément** (branches dédiées), une fois validées par l'utilisateur.

### S1 (30/11 au 06/12)

- [x] Audit des marques et des contenus : `docs/stores/audit-marques.md` (29/11).
- [x] Fiche Google Play : `docs/stores/fiche-google-play.md` (29/11).
- [x] Fiche App Store : `docs/stores/fiche-app-store.md` (29/11).
- [x] État des lieux du nom : `docs/stores/nom-et-marque.md` (29/11).
- [ ] Mission code 1 : retirer les huit thèmes à marques (`starwars`, `harrypotter`, `kpopdemonhunters`, `psg`, `formule1`, `twitch`, `minecraft`, `sneakers`) des fichiers, d'`index.html`, des métas et d'`app.js` ; forcer `NAMES_MODE = "commercial"` pour le paquet ; relancer `node tools/noms.mjs` et les contrôles de couverture.
- [ ] Mission code 2 : embarquer les polices (Atkinson Hyperlegible, Cormorant Garamond) dans le dépôt et retirer les liens vers Google Fonts de `index.html` (condition de la déclaration « aucune donnée »).
- [ ] Mission code 3 : neutraliser l'identifiant et la couleur de tuile `youtube` (`app.js`).
- [ ] Mission code 4 : produire un paquet qui embarque tous les fichiers et fonctionne hors ligne (service worker ou Capacitor), vérifier qu'aucune requête réseau n'est émise au lancement.
- [ ] Rédiger la politique de confidentialité (page publique, en français, une page, « aucune donnée collectée ») et les mentions légales (dont la mention de rédaction assistée par IA).
- [ ] Rédiger une page d'assistance publique (contact, signalement d'une faute).

### S2 (07/12 au 13/12)

- [ ] Mission code 5 : empaqueter pour Android (application signée avec la clé fournie par l'utilisateur ; l'agent ne génère ni ne conserve aucune clé).
- [ ] Mission code 6 : empaqueter pour iOS (projet Xcode ; la compilation et la signature se font sur le Mac de l'utilisateur).
- [ ] Mission code 7 : fonctions « app-like » sobres pour la règle 4.2 d'Apple (retour haptique, écran de lancement, icône conforme, réglages d'accessibilité), à valider par l'utilisateur.
- [ ] Produire l'icône 512 x 512 (Android) et 1024 x 1024 (iOS), la bannière 1024 x 500 et les six captures du scénario (`fiche-google-play.md` §8), aux tailles de chaque store.
- [ ] Relecture sensibilité des thèmes « à surveiller » : `fetes-hiver`, `metal`, `rap-francais`, `reseaux-sociaux`, `resistance`, `youtube` ; remplacer les phrases douteuses ; relecture orthographique des phrases modifiées (`relire-orthographe`).
- [ ] Recherche de mots sensibles (grossièretés, sexe, drogue) sur les 3 349 phrases restantes, pour confirmer les réponses du questionnaire d'âge.

### S3 (14/12 au 20/12)

- [ ] Préparer le dossier de test fermé (texte d'invitation aux testeurs, lien, consignes, formulaire de retours).
- [ ] Corriger les retours des testeurs (missions de correction).
- [ ] Préparer les notes pour la revue Apple (`fiche-app-store.md` §6.4) et les réponses types en cas de refus 4.2.
- [ ] Contrôles finaux : `node tools/noms.mjs`, `node tools/rarete-erreurs.mjs`, couverture, variété ; test sur Chromium en 390 x 844 en clair et sombre.

### S4 (21/12 au 27/12)

- [ ] Paquet final signé de production (version 1.0) livré à l'utilisateur pour envoi.
- [ ] Mettre à jour les nombres de thèmes et de phrases dans les deux descriptions.
- [ ] Rapport de lancement et liste des points ouverts.

## À faire par l'utilisateur

### S1 (30/11 au 06/12)

- [ ] **Compte Google Play Console** : créer le compte développeur (frais uniques, montant et mode de paiement **à vérifier**), choisir « personnel » ou « organisation » (une organisation exige un numéro D-U-N-S, **à vérifier**), passer la vérification d'identité. Le nom légal et, selon les cas, l'adresse deviennent visibles sur la fiche publique (**à vérifier**) : décider si c'est acceptable ou s'il faut une adresse de domiciliation.
- [ ] **Compte Apple Developer** : s'inscrire (99 USD par an, nom légal exact, authentification à deux facteurs ; <https://developer.apple.com/programs/enroll/>). Le nom légal s'affiche comme vendeur sur l'App Store.
- [ ] **Employeur** : faire le point sur le contrat de travail (clause d'exclusivité, déclaration d'une activité annexe, absence de conflit d'intérêts). L'application est gratuite et sans revenu, ce qui réduit le risque, mais la publication sous le nom de l'utilisateur engage son nom ; à trancher avant de créer les comptes, voir `docs/business-model.md` §9.
- [ ] **Nom Motsquetaires** : recherche d'antériorité sur la base de l'INPI et sur eSearch plus (EUIPO), classes 9, 41 et 42 au minimum, avec attention à la proximité avec la marque « Les Mousquetaires » ; voir `nom-et-marque.md`. Aucun dépôt avant d'avoir lu ce document. **Décision de continuer ou de changer de nom à prendre avant la fin de S1**, car elle conditionne le nom de l'application, le domaine et les visuels.
- [ ] **Noms de domaine** : vérifier la disponibilité de `.fr`, `.app` (et `.com`) du nom retenu auprès d'un registraire ; réserver (la politique de confidentialité et la page d'assistance doivent être hébergées sur une adresse stable).
- [ ] Valider ou corriger les décisions de l'audit (`audit-marques.md`) : thèmes « à surveiller », retrait des huit thèmes.
- [ ] Choisir l'adresse de contact publique à donner à la place de [CONTACT A COMPLETER] (adresse dédiée, pas l'adresse personnelle).
- [ ] Décider : catégorie Enfants Apple (voie A ou B, `fiche-app-store.md` §5.3) et tranches d'âge Google (`fiche-google-play.md` §4.1).

### S2 (07/12 au 13/12)

- [ ] **Clé de signature Android** : générer la clé (ou activer Play App Signing et ne garder que la clé d'envoi), la sauvegarder hors ligne en deux exemplaires ; ne jamais la confier à un agent ni la déposer dans le dépôt. Procédure **à vérifier** dans l'aide de la console.
- [ ] **Recruter 12 testeurs** (ou plus, par sécurité 15 à 20) pour le test fermé Google : parents, collègues, amis, avec adresse Google, qui acceptent de rester inscrits 14 jours (**à vérifier** : nombre et durée). Les inscrire dès que le premier paquet est prêt.
- [ ] Créer la fiche de l'application dans la Play Console, saisir les textes de `fiche-google-play.md`, les déclarations (classification, sécurité des données, public cible), importer les visuels.
- [ ] Envoyer le premier paquet signé en test fermé. **Le décompte de 14 jours commence quand le nombre de testeurs requis est atteint.**
- [ ] Mettre en ligne la politique de confidentialité et la page d'assistance.

### S3 (14/12 au 20/12)

- [ ] Créer la fiche App Store Connect, saisir les textes de `fiche-app-store.md`, remplir le questionnaire d'âge et les étiquettes de confidentialité, importer les captures.
- [ ] Compiler et signer la version iOS sur le Mac de l'utilisateur ; l'envoyer sur TestFlight pour un test rapide sur un vrai iPhone.
- [ ] Tester sur un vrai Android et un vrai iPhone : lancement hors ligne, rotation, mode sombre, mouvement réduit, lecteur d'écran, animation du coup d'épée (le ressenti n'a pas été validé, voir `docs/rapports/ux-epee.md`).
- [ ] Suivre les retours des testeurs et vérifier chaque jour qu'ils restent inscrits.
- [ ] Soumettre l'application iOS à la revue (délai de revue **à vérifier**) ; prévoir une réponse sous 24 heures aux questions de la revue.

### S4 (21/12 au 27/12)

- [ ] **Relecture finale** du contenu visible (descriptions, captures, politique de confidentialité, 20 phrases au hasard par niveau) par l'utilisateur en personne.
- [ ] Demander l'accès à la production sur Google Play dès que les 14 jours sont écoulés (**à vérifier** : procédure et délai de réponse). Si le compte n'est pas soumis à la règle du test fermé, publier directement.
- [ ] Publier sur Google Play (publication gérée manuellement), puis sur l'App Store après approbation.
- [ ] Marge du 28/12 au 31/12 : refus éventuel, nouveau cycle de revue, correction.

## Délais de validation connus des stores

| Point | Délai | Statut |
| --- | --- | --- |
| Inscription Apple Developer | non indiqué par la page officielle ; un nom différent de l'état civil provoque un retard d'approbation (confirmé) | délai chiffré **à vérifier** |
| Revue d'une application iOS | non indiqué par les pages consultées (la page de support de la revue renvoyait 404) | **à vérifier** |
| Réponse à un refus Apple | les messages arrivent dans App Store Connect (section App Review, confirmé) | délai **à vérifier** |
| Vérification du compte Google Play | de quelques jours, d'après la connaissance générale de l'agent | **à vérifier** (page Google non joignable) |
| Test fermé Google (nouveaux comptes personnels) | 12 testeurs, 14 jours consécutifs, d'après la connaissance générale de l'agent | **à vérifier** ; conditionne le calendrier |
| Revue d'une première soumission Google | de quelques jours à une semaine, d'après la connaissance générale de l'agent | **à vérifier** |
| Fermeture de fin d'année des stores | possible | **à vérifier** |

Pages officielles à consulter par l'utilisateur : Centre d'aide de la Play Console (<https://support.google.com/googleplay/android-developer>), Centre de règles Google Play (<https://play.google.com/about/developer-content-policy/>), pages App Review et App Store Connect d'Apple (<https://developer.apple.com/app-store/review/guidelines/>).

## Points à ne pas oublier

- **Aucune donnée dans les fichiers du dépôt** : ne jamais y écrire l'e-mail ni l'identité de l'utilisateur. Les marqueurs [EDITEUR A COMPLETER] et [CONTACT A COMPLETER] sont remplacés directement dans la console des stores.
- **Parents et enfants** : le jeu n'a aucun contact entre joueurs, aucun lien sortant. Garder cette propriété lors des évolutions.
- **Ne rien déposer** (marque, domaine) avant la décision de nom.
