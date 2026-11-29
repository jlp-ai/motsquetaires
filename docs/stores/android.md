# Publier Motsquetaires sur Google Play

Chaîne retenue : application web statique, emballée avec Capacitor (une vue web dans une coquille Android), édition « stores » sans les thèmes à marques. Gratuit, sans achat intégré, sans SDK tiers, sans publicité. Public : enfants de 8 à 14 ans via leurs parents.

Ce document n'a pas pu être exécuté de bout en bout dans la session qui l'a écrit (pas de SDK Android) : suivez-le en relevant tout écart, et corrigez-le.

## 0. Valeurs provisoires à confirmer

| Valeur | Fichier | État |
| --- | --- | --- |
| Identifiant d'application `fr.motsquetaires.app` | `capacitor.config.json` (`appId`) | **provisoire**. Il est définitif dès la première mise en ligne : ne plus le changer ensuite. À valider avant l'étape 3. |
| Nom affiché `Motsquetaires` | `capacitor.config.json` (`appName`) | repris du jeu ; disponibilité (INPI, stores, domaine) à vérifier |
| Éditeur et contact | `privacy.html`, `mentions.html` | champs `[EDITEUR A COMPLETER]` et `[CONTACT A COMPLETER]` à remplir **avant** de générer l'édition stores |

## 1. Prérequis sur la machine

- Node.js 22 ou plus récent (exigé par `@capacitor/cli` 8).
- JDK 21 (Temurin par exemple).
- Android Studio (dernière version stable) avec le SDK Android et ses outils de ligne de commande ; variable `ANDROID_HOME` définie. Les versions exactes de SDK, de Gradle et de plugin sont choisies par le gabarit de Capacitor : ne pas les modifier à la main, sauf pour monter le `targetSdk` si la console l'exige.
- Un compte Google Play Console (frais d'inscription uniques ; vérification d'identité demandée aux comptes personnels).

## 2. Construire l'édition stores

```bash
npm ci
npm run build:store     # produit www-store/ et affiche le nombre de thèmes restants
```

`tools/build-store.mjs` copie l'application, force `window.NAMES_MODE = "commercial"`, retire les thèmes listés dans `tools/store-exclusions.json` (avec la raison de chacun) et échoue si un nom marqué survit. Le site web (Vercel) n'est pas touché.

## 3. Générer le projet Android

Le dossier `android/` n'est pas versionné : on le régénère.

```bash
npm run cap:add:android            # une seule fois : crée android/
npx @capacitor/assets generate --android --assetPath assets   # icônes adaptatives
npm run cap:sync                   # rebuild du www-store puis copie dans android/
```

### Icônes adaptatives

Les trois images sources sont dans `assets/` (`icon-only.png`, `icon-foreground.png`, `icon-background.png`, 1024 x 1024). Elles sont dérivées de `icons/icon.svg` par `npm run icons` (`tools/make-icons.mjs`, a besoin de Playwright). Le premier plan est réduit à 70 % pour rester dans la zone de sécurité des icônes adaptatives. À vérifier à l'œil dans Android Studio (aperçu du `mipmap-anydpi`) avant le premier envoi.

Pour la fiche du Play Store, préparer aussi (non fournis) : icône 512 x 512 PNG (`icons/icon-512.png` convient), image de présentation 1024 x 500, au moins deux captures d'écran de téléphone (390 x 844 à l'échelle 2 convient).

## 4. Signature

Le dépôt ne contient et ne doit **jamais** contenir de clé. Deux options, la première est recommandée :

**A. Play App Signing (recommandé).** Google garde la clé de signature finale ; vous ne gérez qu'une clé d'envoi. Générez-la sur votre machine :

```bash
keytool -genkeypair -v -keystore ~/motsquetaires-upload.keystore -alias upload \
  -keyalg RSA -keysize 2048 -validity 10000
```

Sauvegardez le fichier et son mot de passe dans un gestionnaire de mots de passe (deux copies). Les motifs `*.keystore`, `*.jks` et `keystore.properties` sont dans `.gitignore`.

**B.** Laisser Android Studio signer (Build > Generate Signed App Bundle) avec la même clé d'envoi.

Le workflow GitHub produit un bundle **non signé** : pour le publier, signez-le localement avec `jarsigner` ou, plus simplement, régénérez-le dans Android Studio (option B).

## 5. Construire le bundle (AAB)

En local, une fois la clé d'envoi prête :

```bash
cd android
./gradlew bundleRelease          # bundle non signé
# ou, dans Android Studio : Build > Generate Signed App Bundle > Android App Bundle
```

Résultat : `android/app/build/outputs/bundle/release/app-release.aab`.

Sans machine locale : GitHub > Actions > « Android AAB » > Run workflow (déclenchement manuel uniquement, `.github/workflows/android.yml`). Le fichier non signé est téléchargeable dans les artefacts de l'exécution.

Avant chaque envoi : augmenter `versionCode` (entier strictement croissant) et `versionName` dans `android/app/build.gradle` (le dossier est régénéré : reporter la valeur dans une variable ou un script si vous le recréez).

## 6. Console Google Play

1. Créer l'application : nom, langue par défaut français, application (pas un jeu à achats), **gratuite** (irréversible).
2. Déclarations obligatoires :
   - **Politique de confidentialité** : URL publique de `privacy.html` (la version déployée sur Vercel convient une fois les champs complétés).
   - **Sécurité des données** : aucune donnée collectée ni partagée ; chiffrement en transit sans objet ; suppression des données : désinstallation ou « Joueurs > Supprimer ».
   - **Public cible et contenu** : tranche 9-12 ans et 13-15 ans selon les choix proposés par la console (vérifier les tranches réellement offertes pour 8 ans) ; l'application relève alors du programme « Conçu pour les familles » : vérifier ses exigences à jour (aucune publicité, aucun SDK non certifié : c'est le cas).
   - **Classification du contenu** : questionnaire IARC (aucune violence, aucun achat, aucun échange entre utilisateurs).
   - **Publicités** : non. **ID de publicité** : non utilisé.
   - **Application d'actualité, santé, finance** : non.
3. Fiche : description courte (80 caractères) et longue, captures, icône, image de présentation.

## 7. Test fermé obligatoire (comptes personnels récents)

Les comptes développeurs personnels créés récemment doivent, avant l'accès à la production, faire tester l'application en **test fermé** par un nombre minimal de testeurs pendant une durée minimale, d'environ **14 jours consécutifs** avec une douzaine de testeurs inscrits d'après les règles connues à la date d'écriture. **Valeurs exactes à vérifier dans la console** (rubrique « Tests et publication » de l'application) : elles ont déjà changé et dépendent de la date de création du compte.

Déroulé :

1. Console > Tests > Test fermé > créer une piste, envoyer l'AAB signé, ajouter une liste de testeurs (adresses Google) ou un groupe Google.
2. Les testeurs ouvrent le lien d'adhésion, installent l'application et la gardent installée pendant toute la période.
3. Recueillir leurs retours ; corriger ; renvoyer un AAB avec un `versionCode` supérieur si besoin (la période continue).
4. Une fois les conditions remplies, la console propose « Demander l'accès à la production ».

À prévoir dès maintenant : constituer la liste de testeurs (famille, amis, enseignants), les prévenir du calendrier, et ne pas attendre le dernier moment : l'examen par Google prend quelques jours.

## 8. Après l'envoi

- Vérifier le rapport « Pré-lancement » (tests automatisés sur appareils) : y chercher les alertes d'accessibilité (cibles tactiles, contrastes).
- Chaque nouvelle version du jeu : mettre à jour le suffixe `?v=` d'`index.html`, `npm run cap:sync`, nouveau bundle.
- iOS : même base `www-store/`, `@capacitor/ios` et Xcode sur Mac (compte Apple Developer payant). Hors périmètre de ce document.
