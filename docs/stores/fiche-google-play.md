# Fiche Google Play : Motsquetaires

Rédigé le 29/11/2026. Textes en français (langue par défaut de la fiche). Éditeur : [EDITEUR A COMPLETER]. Contact public : [CONTACT A COMPLETER].

## 0. Sources et réserve de vérification

Les pages d'aide de Google (`support.google.com`, `play.google.com`) ne sont pas joignables depuis l'environnement de cet agent (réseau restreint). Tout ce qui concerne les règles et les formats de Google Play ci-dessous vient donc de la connaissance générale de l'agent et est marqué **à vérifier** : l'utilisateur doit le confirmer dans la Play Console au moment de la saisie. Seule page Google consultée : <https://developer.android.com/distribute/play-policies> (29/11/2026), qui renvoie au Centre de règles Google Play (<https://play.google.com/about/developer-content-policy/>) et au centre d'aide de la Play Console (<https://support.google.com/googleplay/android-developer>), et signale que la politique Families Policy Requirements sera étendue le 26/08/2026 aux applications de discussion anonyme ciblant les enfants (sans effet pour ce jeu, qui n'a aucune fonction de discussion).

Les limites de caractères ci-dessous (30, 80, 4 000) sont celles que l'agent connaît ; les textes sont rédigés sous ces plafonds avec de la marge. À vérifier dans la console.

## 1. Identité de la fiche

| Champ | Valeur | Longueur |
| --- | --- | --- |
| Nom de l'application (30 max) | Motsquetaires | 13 |
| Variante si un sous-titre de genre est souhaité | Motsquetaires : orthographe | 27 |
| Description courte (80 max) | Trouvez le mot fautif dans la phrase et corrigez-le. Gratuit, sans publicité. | 77 |
| Variante | Repérez la faute cachée dans chaque phrase. Gratuit, sans publicité ni achat. | 77 |
| Accroche d'identité (non saisie dans la console, pour les visuels) | Pourfendez les erreurs ! | 24 |

Règle à respecter (à vérifier) : le nom ne doit pas contenir de mentions de performance ou de promotion (« gratuit », « n° 1 », « meilleur »), d'emoji, ni de mots en majuscules répétés. « Motsquetaires » seul est conforme. La variante avec « orthographe » est utile pour la recherche, au prix d'un nom plus long.

## 2. Description complète

Texte à coller tel quel (vouvoiement, sans emoji, sans promesse scolaire ni médicale, sans nom de marque). Le nombre de thèmes et de phrases est à mettre à jour au moment de la soumission, selon le paquet final (audit : 34 thèmes et 3 349 phrases à erreur au 29/11/2026).

```
Motsquetaires : pourfendez les erreurs !

Une phrase s'affiche. Une faute d'orthographe ou de grammaire s'y cache sur un mot. À vous de la repérer, de toucher le mot fautif, puis de choisir la bonne graphie. La correction s'affiche aussitôt, avec la règle expliquée en une ou deux phrases.

Le jeu se joue en quelques minutes, une phrase à la fois. Il n'y a ni chronomètre qui presse, ni punition : on corrige la faute, on ne juge jamais le joueur.

QUATRE NIVEAUX, À RÉGLER AVANT DE JOUER
- Apprenti : les accords et les homophones du programme de l'école élémentaire et de la sixième.
- Compagnon : les règles du collège (participes passés, accords, concordance des temps).
- Maître : des pièges de lecteur averti, avec mots rares et règles croisées.
- Grand Scribe : des phrases longues, dans l'esprit des concours de dictée.
Les niveaux s'inspirent des repères des programmes de français et des dictées de concours. L'application ne se substitue pas à l'enseignement.

DES THÈMES POUR TOUS LES GOÛTS
Le jeu propose plus de trente thèmes, regroupés par familles :
- Sports et loisirs : escrime, chevaux et équitation, marine et voile, photographie.
- Musique et scène : piano et solfège, musique métal, rap français, K-Pop, le cirque.
- Jeux et écrans : échecs, e-sport, jeux vidéo, séries, intelligence artificielle, réseaux sociaux, vidéo en ligne.
- Fictions et mythes : Les Trois Mousquetaires, Jules Verne, les fables de La Fontaine, l'Odyssée, la mythologie grecque, pirates et corsaires.
- Histoire et lieux : la Révolution française, le Moyen Âge, la Résistance, Cherbourg, Montpellier, le métro de Paris.
- Sciences et nature : volcans et séismes, dinosaures et fossiles.
- Vie quotidienne : cuisine, Noël et Chandeleur.
- Arts visuels : manga et anime, dessin.
Tous les textes sont originaux. Le thème donne l'envie de jouer ; la difficulté, elle, porte toujours sur la langue française.

PLUSIEURS JOUEURS SUR UN MÊME APPAREIL
Chacun garde ses propres progrès sur l'appareil : niveau choisi, rang, points faibles à retravailler. Les joueurs se choisissent par un simple prénom ou un surnom, sans compte.

RESPECT DE LA VIE PRIVÉE
- Aucune publicité, sous aucune forme.
- Aucun achat intégré, aucun abonnement. L'application est gratuite.
- Aucun compte à créer, aucune donnée personnelle collectée, aucun suivi.
- Les progrès restent sur l'appareil.

QUALITÉ DES TEXTES
Les phrases sont rédigées avec l'aide d'outils d'intelligence artificielle, puis relues et vérifiées par l'éditeur. Une faute dans une phrase du jeu ? Signalez-la à [CONTACT A COMPLETER] : elle sera corrigée.

Éditeur : [EDITEUR A COMPLETER]
```

À faire avant la soumission : confirmer que chaque affirmation de la description est vraie dans le paquet publié. En particulier : « aucune donnée collectée » suppose que les polices ne sont plus chargées depuis un service tiers (voir §6) ; « les progrès restent sur l'appareil » est exact aujourd'hui (`localStorage`) ; « plus de trente thèmes » vaut pour 34 thèmes.

## 3. Mots-clés, catégorie, étiquettes

- **Mots-clés** : la Play Console n'a pas de champ de mots-clés (à vérifier) ; la recherche s'appuie sur le nom, la description courte et la description. Les termes à placer naturellement (déjà présents ci-dessus) : orthographe, grammaire, faute, erreur, accords, homophones, participes, français, quiz de mots, dictée. Ne pas répéter ces mots en liste dans la description (règle Google contre le bourrage de mots-clés, à vérifier).
- **Type** : application (non « jeu »), ou jeu si l'utilisateur préfère l'orientation ludique. Recommandation de l'agent : **Application**, catégorie **Éducation**, car la correction et les règles expliquées sont le cœur du produit et car cette catégorie est cohérente avec une audience familiale. Alternative : **Jeux > Mots**.
- **Étiquettes** (jusqu'à cinq environ, à vérifier) : éducation, jeux de mots, langues, quiz.
- **Coordonnées publiques** (obligatoires) : adresse e-mail [CONTACT A COMPLETER], site web (nom de domaine à acquérir, voir `nom-et-marque.md`), adresse physique demandée pour les comptes de type organisation et, selon les cas, pour la fiche publique (à vérifier).
- **URL de la politique de confidentialité** : obligatoire (à vérifier). La politique doit être publique, accessible sans connexion, et dire en clair qu'aucune donnée n'est collectée. À rédiger (point de la checklist).

## 4. Tranche d'âge et déclaration Families

### 4.1 Public cible (déclaration dans « Contenu de l'application »)

Décision utilisateur du 29/11/2026 : enfants de 8 à 14 ans, via leurs parents. Les tranches proposées par la console (à vérifier) sont du type « 5 ans et moins », « 6 à 8 », « 9 à 12 », « 13 à 15 », « 16 à 17 », « 18 et plus ». Proposition de l'agent : cocher **9 à 12** et **13 à 15**. Raisons : cela couvre l'essentiel de la cible (9 à 14 ans) ; la tranche « 6 à 8 » est à cocher seulement si l'utilisateur veut inclure explicitement les enfants de 8 ans, ce qui renforce l'examen du contenu (thèmes comme la Résistance ou la Révolution). Dès qu'une tranche inférieure à 13 ans est cochée, l'application relève de la politique Families.

### 4.2 Exigences de la politique Families (à vérifier sur la page officielle avant soumission)

Source officielle à consulter : <https://play.google.com/about/developer-content-policy/> (section Families) et le centre d'aide <https://support.google.com/googleplay/android-developer> (non consultés : réseau). D'après la connaissance générale de l'agent, les points à contrôler sont :

1. **Contenu approprié** pour les enfants ; l'audit des thèmes (`audit-marques.md`) traite les thèmes sensibles.
2. **Aucune publicité** : le jeu n'en contient pas, ce qui évite l'obligation de recourir à des SDK publicitaires certifiés.
3. **Données** : ne pas collecter d'informations personnelles auprès d'enfants au-delà de ce qui est strictement nécessaire ; ici aucune collecte. Aucune demande de permission sensible (position, contacts, micro, appareil photo) : à vérifier que le paquet n'en déclare aucune.
4. **SDK et API** : n'utiliser que des composants conformes pour les applications destinées aux enfants ; ici, aucun SDK tiers attendu. Attention à l'enrobage (TWA, Capacitor) : n'ajouter aucun plugin d'analyse ni de publicité.
5. **Politique de confidentialité** obligatoire et exacte.
6. **Déclaration d'audience cohérente** avec la fiche : pas d'incohérence entre « 9 à 15 ans » et un contenu ou des visuels qui s'adresseraient à des adultes.
7. **Programme facultatif Designed for Families** : possible mais non nécessaire ; à envisager après le lancement.
8. **Nouveaux comptes personnels** : test fermé obligatoire avant la production (12 testeurs pendant 14 jours consécutifs, d'après la connaissance générale de l'agent ; **à vérifier absolument**, car cela conditionne le calendrier). Voir `checklist-lancement.md`.

## 5. Questionnaire de classification de contenu (IARC) : réponses suggérées

À remplir dans « Contenu de l'application > Classification du contenu » (à vérifier : intitulés et ordre). Adresse de contact : [CONTACT A COMPLETER].

| Question (formulation approchante) | Réponse suggérée | Justification |
| --- | --- | --- |
| Catégorie de l'application | Référence, actualités ou éducation (ou Jeu, si le type Jeu est retenu) | produit éducatif |
| Violence | Non (aucune image) ; si la console demande la présence de références textuelles : minimale, historique ou imaginaire | seuls des mots (épée, bataille, maquis, guillotine) dans des phrases d'orthographe |
| Contenu sexuel | Non | aucun |
| Langage grossier | Non | aucun terme grossier dans les 3 349 phrases du lancement (à confirmer par une recherche de mots avant soumission) |
| Substances contrôlées (drogue, alcool, tabac) | Non ; si la console le demande, mentions marginales d'ingrédients et de contexte historique (vin, rhum) | une vingtaine d'occurrences de « vin » en cuisine, quelques « rhum » (pirates) ; jamais de consommation mise en scène |
| Jeux d'argent réels ou simulés | Non | aucun |
| Achats intégrés | Non | aucun |
| Publicité | Non | aucune |
| Interaction entre utilisateurs, partage de contenu, partage de position, communication | Non | aucun compte, aucun échange |
| Contenu généré par les utilisateurs | Non | le prénom d'un joueur est stocké sur l'appareil seulement |
| Accès à des données personnelles | Non | |
| Contenu religieux, politique | Non en tant qu'orientation ; thème historique et fêtes présentés de façon factuelle | thèmes `fetes-hiver`, `revolution`, `resistance` |

Classification attendue (hypothèse à confirmer à l'écran de résultat) : la plus basse (PEGI 3 ou équivalent) ou, si l'agent est prudent sur les références à des armes et à l'alcool, PEGI 7. Ne pas modifier les réponses pour obtenir une classification : en cas de doute, répondre de façon prudente.

## 6. Sécurité des données (Data safety) : réponses suggérées

À remplir dans « Contenu de l'application > Sécurité des données » (à vérifier : formulaire).

| Question | Réponse suggérée |
| --- | --- |
| Votre application collecte-t-elle ou partage-t-elle des données utilisateur ? | **Non** |
| Types de données collectées | aucun |
| Types de données partagées | aucun |
| Données chiffrées en transit | sans objet si rien n'est collecté |
| Possibilité de demander la suppression des données | sans objet ; la désinstallation efface les données locales |
| Conforme à la politique Families | oui, si l'application est destinée aux enfants (à valider avec le §4) |
| URL de politique de confidentialité | à saisir |

**Deux conditions pour que cette réponse soit exacte, à faire vérifier par l'agent de code avant la soumission :**

1. **Polices Google Fonts.** `index.html` charge aujourd'hui des polices depuis `fonts.googleapis.com` et `fonts.gstatic.com` (Atkinson Hyperlegible, Cormorant Garamond). Chaque ouverture envoie donc l'adresse IP de l'appareil à un tiers. Pour une application destinée aux enfants, il faut **embarquer les polices dans le paquet** (fichiers locaux) et retirer ces deux liens. C'est la condition de la réponse « aucune donnée » et de la compatibilité avec les règles Families et Apple Kids.
2. **Mode d'empaquetage.** Une application qui n'est qu'un habillage (TWA) de la page hébergée sur Vercel envoie des requêtes à un serveur à chaque ouverture (journaux d'accès). Un paquet qui embarque tous les fichiers (par exemple avec Capacitor) n'émet aucune requête. Le second choix est plus sûr pour la déclaration et pour la règle de contenu minimal d'Apple (voir `fiche-app-store.md`).

## 7. Visuels requis

Formats et dimensions d'après la connaissance générale de l'agent, **à vérifier** dans la console.

| Visuel | Dimensions | Format | Remarque |
| --- | --- | --- | --- |
| Icône de l'application | 512 x 512 px | PNG 32 bits, poids maximal environ 1 Mo | `icons/icon-512.png` existe ; le carré plein, sans coins arrondis ni ombre (Google applique le masque) ; vérifier que l'icône actuelle reste lisible une fois masquée |
| Image de présentation (bannière) | 1024 x 500 px | PNG ou JPEG, sans transparence | à créer ; texte minimal, aucun superlatif, aucune capture de thème de marque |
| Captures d'écran téléphone | 2 à 8 images, côté court d'au moins 320 px, ratio maximal 2:1 ; recommandé 1080 x 1920 px | PNG ou JPEG 24 bits | scénario ci-dessous |
| Captures tablette 7 et 10 pouces | facultatives, nécessaires pour l'éligibilité aux listes tablette | | à voir après le lancement |
| Vidéo de présentation | facultative (lien YouTube) | | non recommandée : ajouterait un lien externe sur une fiche destinée aux enfants |

## 8. Scénario de six captures d'écran téléphone

Format 1080 x 1920 px, mode clair sauf la sixième. Légende en surimpression, courte, sans superlatif, police du jeu (Cormorant Garamond). Aucun thème retiré, aucune marque, aucun prénom réel à l'écran.

| N° | Écran | Légende |
| --- | --- | --- |
| 1 | Accueil : tagline « Pourfendez les erreurs ! », choix du jeu, rang du joueur | Pourfendez les erreurs ! |
| 2 | Une phrase d'un thème sans marque (par exemple Les Trois Mousquetaires), niveau Compagnon, avant le toucher | Une faute se cache dans la phrase |
| 3 | Le mot fautif touché : image de l'animation du coup d'épée (le X doré sur le mot) | Touchez le mot fautif |
| 4 | Les choix de graphie proposés sous la phrase | Choisissez la bonne graphie |
| 5 | La correction avec la règle expliquée, bandeau « Touché » | La règle expliquée, sans jugement |
| 6 | Écran des familles de thèmes, en mode sombre, avec le sélecteur de niveau (Apprenti à Grand Scribe) | Quatre niveaux, plus de trente thèmes |

À produire avec Chromium (`deviceScaleFactor` 2 pour un rendu net) sur le paquet final ; à relancer si l'interface change. Valider que les polices réelles (et non de repli) s'affichent : dans le bac à sable des agents, Google Fonts est bloqué (voir `docs/rapports/ux-epee.md`), un point de plus pour embarquer les polices.

## 9. Autres déclarations de la console (à vérifier)

- **Application gratuite** : choisir « Gratuite » ; ce choix est définitif pour une application (impossible de passer ensuite à payante avec le même identifiant, à vérifier). Aucun achat intégré, donc aucun profil de paiement marchand nécessaire pour la distribution gratuite (à vérifier).
- **Publicités** : « Non ».
- **Accès à l'application** : aucun identifiant requis, toutes les fonctions sont accessibles.
- **Applications gouvernementales, santé, finance, actualités** : non.
- **ID de publicité** : l'application ne l'utilise pas (déclaration à faire ; si l'application cible l'API Android 13 ou plus, ne pas déclarer l'autorisation correspondante).
- **Exportation des États-Unis, pays de distribution** : France d'abord ; élargir ensuite. La distribution dans l'Union européenne peut exiger les informations de commerçant (statut « non-commerçant » si aucun revenu, à vérifier : le statut de commerçant au titre du règlement sur les services numériques dépend de l'activité de l'éditeur ; le jeu étant gratuit et sans revenu, la qualification est à confirmer).
- **Signature de l'application** : la clé de signature est générée par l'utilisateur ; Play App Signing recommandé (à vérifier).
