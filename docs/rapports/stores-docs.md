# Rapport : documents de préparation des stores (29/11/2026)

Branche `stores-docs`, fusionnée dans `main`. Aucun fichier de code ni de `content/` modifié : seulement `docs/stores/` et ce rapport.

## Livrés

| Document | Contenu |
| --- | --- |
| `docs/stores/audit-marques.md` | verdict pour les 42 thèmes ; 34 thèmes restent au lancement (28 sûrs, 6 à surveiller), 8 retirés ; 3 349 phrases restantes ; quatre métas touchées (Sports et loisirs, Jeux et écrans, Fictions et mythes, Vie quotidienne) |
| `docs/stores/fiche-google-play.md` | nom, descriptions, catégorie, tranche d'âge, classification, sécurité des données, Families, visuels, six captures |
| `docs/stores/fiche-app-store.md` | nom, sous-titre, texte promotionnel, description, mots-clés (98 octets), confidentialité, classification, catégorie Enfants, analyse du risque 4.2, notes de revue |
| `docs/stores/checklist-lancement.md` | calendrier du 30/11 au 31/12, agents et utilisateur séparés, délais |
| `docs/stores/nom-et-marque.md` | état du nom, risque de proximité avec « Les Mousquetaires », méthode de vérification, cinq pistes de repli |

## Points à connaître

1. **Google non consulté.** `support.google.com`, `play.google.com` et `www.inpi.fr` ne résolvent pas depuis l'environnement (réseau restreint). Toutes les règles Google (test fermé de 12 testeurs sur 14 jours, Families, tailles de visuels, limites de caractères) et les faits INPI sont marqués « à vérifier ». Pour que l'agent les confirme : autoriser ces domaines dans les paramètres réseau de la session. Les pages Apple ont été consultées et citées.
2. **Chemin critique : le test fermé Google.** S'il s'applique, la publication Android tombe entre le 28/12 et la mi-janvier, pas avant la fin de S4. Le compte et les 12 testeurs sont à prévoir dès S1 et S2.
3. **Deux prérequis techniques** pour la déclaration « aucune donnée » : embarquer les polices (aujourd'hui chargées depuis Google Fonts) et empaqueter tous les fichiers hors ligne. Le build copie tout `content/` : les huit thèmes doivent être supprimés, pas seulement masqués.
4. **Règle 4.2 d'Apple** : risque élevé pour une simple enveloppe de la page Vercel, moyen pour un paquet embarqué avec fonctions natives sobres.
5. **Contenu** : aucune marque dans les textes hors marqueurs ; les six thèmes à surveiller sont `fetes-hiver`, `metal`, `rap-francais`, `reseaux-sociaux`, `resistance`, `youtube`.
6. **Dépôt** : le `main` local du conteneur était périmé (historique réécrit le 29/11) ; il a été réaligné sur `origin/main` (93fa2f3) avant le travail.
7. Aucune adresse e-mail ni identité réelle dans les fichiers : marqueurs [EDITEUR A COMPLETER] et [CONTACT A COMPLETER].
