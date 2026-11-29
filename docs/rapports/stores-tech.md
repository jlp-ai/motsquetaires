# Rapport : préparation technique des stores (29/11/2026)

Branche `stores-tech`, fusionnée dans `main`. Cible : Google Play d'abord, iOS ensuite. Gratuit, sans achat, sans SDK tiers ni donnée personnelle, public de 8 à 14 ans.

## Fait

1. **Mode hors ligne** : `sw.js` (cache lié au `?v=` de l'URL d'enregistrement, donc à celui d'`index.html` ; précache de tout ce que référence `index.html` plus icônes, polices, pages légales ; stale-while-revalidate ; purge des anciens caches à l'activation ; repli `offline.html`). Enregistré par `app.js`. Vérifié dans Chromium : après une visite, rechargement hors réseau, accueil et menu des thèmes jouables, aucune erreur. Manifeste complété (`id`, `scope`, `orientation`, `categories`, `lang`, `dir`, icône maskable séparée, `screenshots` vide). `vercel.json` : revalidation conservée, règle explicite pour `/sw.js`.
2. **Édition stores** : `tools/build-store.mjs` produit `www-store/` (34 thèmes sur 42, 8 méta-thèmes, mode commercial forcé), exclusions et raisons dans `tools/store-exclusions.json`, échec si un marqueur ou un nom marqué survit, relance de `tools/noms.mjs` en mode commercial. Liste de fichiers partagée avec le build du site (`tools/site-files.mjs`). Le site Vercel est inchangé (mode perso, 42 thèmes). Navigateur : 34 thèmes, aucune erreur.
3. **Pages légales** : `privacy.html`, `mentions.html`, liens en pied de l'accueil. Aucune adresse ni nom réel.
4. **Capacitor Android** : `package.json` (+ `package-lock.json`), `capacitor.config.json`, `assets/` (icônes adaptatives, `npm run icons`), `.github/workflows/android.yml` (manuel, AAB non signé), `docs/stores/android.md` (procédure complète). Rien n'a été compilé.
5. **Accessibilité et robustesse** : polices Atkinson et Cormorant auto-hébergées dans `fonts/` (téléchargement possible ; plus aucune requête externe, vérifié), zone de toucher de 44 px sur les mots courts, puce joueur à 44 px, focus visible déjà en place.

## À faire par l'utilisateur

- Remplir `[EDITEUR A COMPLETER]` et `[CONTACT A COMPLETER]` dans `privacy.html` et `mentions.html` (aucun envoi sans cela : la politique doit être publique sur une URL).
- Confirmer l'`appId` (`fr.motsquetaires.app` est provisoire et définitif après la première mise en ligne), le nom, et vérifier la disponibilité du nom (INPI, stores, domaine).
- Créer le compte Play Console, la clé d'envoi (jamais commitée), générer le projet Android et l'AAB (`docs/stores/android.md`), remplir la fiche, les déclarations (sécurité des données, public cible, classification), les captures (aucune dans le manifeste).
- Lancer le test fermé et en vérifier les conditions exactes dans la console (environ 14 jours, nombre minimal de testeurs).
- Valider à l'œil les icônes adaptatives.
- Passer le site Vercel à jour de la politique de confidentialité une fois complétée (URL à saisir dans la console).

## Risques

- **Liste d'exclusion peut-être incomplète** : `youtube`, `jeuxvideo`, `series`, `reseaux-sociaux`, `rap-francais`, `esport`, `metal`, `ia`, `metro` restent. Seuls les noms marqués `{{...}}` sont remplacés (youtube, metal et metro en contiennent) ; `node tools/noms.mjs` signale 418 mots capitalisés non marqués, dont beaucoup sont des lieux ou des mots ordinaires mais certains peuvent être des marques ou des noms de personnes réelles (artistes, plateformes). Une relecture ciblée du contenu restant est à faire avant l'envoi.
- **Politique « Conçu pour les familles »** et classification : règles Google changeantes, à relire dans la console.
- **Test fermé** : calendrier incompressible, c'est le chemin critique pour tenir un mois.
- **Capacitor non compilé** ici : versions Capacitor 8 (Node 22, JDK 21 supposés) et workflow non exécutés ; premier essai probablement à corriger.
- **Zone de toucher des mots** : élargie sans changer la mise en page ; les mots voisins très courts peuvent se chevaucher, à tester au doigt.
- **Cache du service worker** : une release sans changement du suffixe `?v=` n'invalide pas le cache. Règle du projet : le changer à chaque modification.
- **iOS** : non traité (`@capacitor/ios`, Mac, compte Apple payant).
- Textes juridiques rédigés sans relecture d'un juriste.
