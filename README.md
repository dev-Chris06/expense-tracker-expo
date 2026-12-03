# Dépenses Perso

Application Android pour noter ses dépenses et revenus, suivre un budget et
comprendre où part son argent. La gestion du budget fonctionne hors ligne,
avec une base SQLite sur le téléphone, sans compte à créer.

[Télécharger l'APK](https://github.com/dev-Chris06/expense-tracker-expo/releases/latest) ·
[Fiche du projet](https://dev-chris06.github.io/projets/expense-tracker.html) ·
[Tests et CI](https://github.com/dev-Chris06/expense-tracker-expo/actions/workflows/tests.yml) ·
[Historique des versions](CHANGELOG.md)

Projet personnel développé avec Expo, React Native et TypeScript. Après un
comparatif avec Flutter, le développement s'est concentré sur cette version Expo.

Ce README suit la branche `main`. Pour retrouver le code et les changements
d'un APK publié, consulter son tag et sa description dans les Releases.

## Installer et essayer

1. Depuis un téléphone Android, ouvrir la [dernière release](https://github.com/dev-Chris06/expense-tracker-expo/releases/latest).
2. Télécharger `depenses-expo-<version>.apk`, autoriser l'installation depuis
   le navigateur si Android le demande, puis ouvrir le fichier.
3. Au premier lancement, vérifier la devise proposée et choisir si un rappel
   du soir est souhaité. Une sauvegarde existante peut aussi être restaurée.
4. Toucher **＋** pour saisir une opération : montant, catégorie, date et note
   facultative. Consulter ensuite le solde, les budgets et les statistiques.

Pour une mise à jour, installer le nouvel APK par-dessus l'ancien. Les builds
publiés utilisent la même clé de signature ; les données locales sont conservées.
La recherche de mise à jour dans l'application contacte GitHub et ouvre le
téléchargement dans le navigateur.

## Fonctionnalités

| Fonction | Comportement |
|---|---|
| Dépenses et revenus | Ajout, modification et suppression ; pavé numérique, date et note facultative de 280 caractères. |
| Navigation | Accueil, Opérations, Stats et Réglages ; capsule en verre inspirée de Loady avec bouton ＋ intégré, thèmes clair et sombre. |
| Catégories | Création, renommage, choix d'icône et de couleur, budget facultatif et masquage sans supprimer les opérations passées. |
| Budgets | Budget mensuel global et par catégorie, suggestions basées sur les trois derniers mois, seuils visuels à 80 % et 100 %. |
| Recherche | Recherche dans tous les mois, sans distinction de casse ou d'accents ; filtres et tri par date ou montant. |
| Statistiques | Dépenses, revenus, solde, moyenne quotidienne, comparaison avec le mois précédent et graphique sur six mois. |
| Devises | 154 devises proposées, recherchables par pays, nom ou code ; une devise commune à toute l'application. |
| Récurrences | Opérations mensuelles, pause et reprise ; rattrapage des échéances à l'ouverture ou au retour dans l'application. |
| Rappels | Notification locale à l'heure choisie, 20 h par défaut ; sept prochains rappels programmés, en tenant compte des opérations déjà saisies aujourd'hui. |
| Sauvegardes et export | Sauvegarde JSON, restauration transactionnelle, partage choisi par l'utilisateur et export CSV pour les tableurs. |

Le premier lancement propose un parcours d'accueil. Une sauvegarde automatique
peut être activée dans un dossier choisi : elle est effectuée à l'ouverture ou
au retour dans l'application si sept jours se sont écoulés ; les cinq dernières
sauvegardes sont conservées. Un rappel propose aussi d'en partager une copie
hors du téléphone après 30 jours sans démarche de partage.

## Données et limites

- Les opérations sont saisies manuellement. L'application ne se connecte pas
  aux comptes bancaires ou Mobile Money et ne synchronise pas le budget avec un serveur.
- La recherche et le téléchargement des mises à jour nécessitent Internet.
  Le partage d'une sauvegarde passe par l'application choisie sur le téléphone.
- **Les sauvegardes JSON et les exports CSV ne sont pas chiffrés.** Ils peuvent
  contenir les montants, catégories et notes ; leur accès dépend du dossier ou
  du service utilisé pour les conserver.
- Une restauration remplace les opérations, catégories, récurrences et réglages
  communs. Les réglages propres à l'appareil, comme le dossier de sauvegarde,
  sont conservés. Les valeurs invalides sont refusées et les écritures sont
  effectuées dans une transaction.
- **Changer de devise n'applique aucun taux de change.** Le passage à une devise
  ayant moins de décimales arrondit les montants, avec un minimum d'une unité
  de stockage : par exemple, 12,50 € peuvent devenir 13 F.
- Les rappels dépendent des autorisations et du fonctionnement des notifications
  sur le téléphone. Leur programmation est renouvelée lors de l'utilisation de l'app.
- Android est la plateforme distribuée en APK. Les configurations iOS et web
  présentes dans le dépôt restent à valider.

### Format CSV

L'export utilise UTF-8 avec BOM, un séparateur `;`, la virgule décimale et des
dépenses négatives pour permettre les sommes dans un tableur.

Les catégories et notes ressemblant à des formules sont préfixées par une
tabulation dans une cellule entre guillemets ; les montants restent numériques.
Ce préfixe fait partie du fichier : un traitement automatique doit en tenir
compte. Le comportement peut varier selon le tableur et après réenregistrement ;
voir les [limites des protections CSV décrites par OWASP](https://owasp.org/www-community/attacks/CSV_Injection).

## Développer en local

Prérequis : **Node.js 24**, npm et Git. Node 24 est utilisé en CI et pour les
tests de données avec `node:sqlite`. Pour essayer l'application, utiliser un
téléphone ou un émulateur avec un environnement Expo compatible avec le SDK 58.
L'APK permet de vérifier le comportement natif des rappels et du partage.

```bash
git clone https://github.com/dev-Chris06/expense-tracker-expo.git
cd expense-tracker-expo
npm ci
npm start
```

`npm ci` utilise le verrouillage de `package-lock.json` et les réglages de
`.npmrc`, notamment la résolution des dépendances optionnelles d'Expo Router.
Les builds Android distribués sont compilés par GitHub Actions.

### Vérifications

```bash
npm run lint
npm run typecheck
npm test -- --ci
npm audit --audit-level=moderate
npx expo install --check
npx expo-doctor
```

Résultats vérifiés le **2 décembre 2026** dans la
[CI de maintenance des dépendances](https://github.com/dev-Chris06/expense-tracker-expo/actions/runs/46932792091) :
**152 tests réussis dans 11 suites**, typage et lint valides, aucune alerte
connue remontée par `npm audit` sur ce passage. Les tests couvrent notamment
les montants, devises, budgets, récurrences, rappels, sauvegardes et exports CSV.
Les migrations et les opérations de restauration sont aussi exercées sur une
vraie base SQLite en mémoire.

Les remplacements ciblés (`overrides`) de `glob` et `minimatch` dans
`package.json` imposent des versions corrigées aux dépendances indirectes
concernées. La CI et la construction des APK bloquent sur les alertes de
niveau modéré ou supérieur. Toute modification de ces remplacements doit
être accompagnée des vérifications ci-dessus.

Le workflow manuel [Smoke test (emulator)](.github/workflows/smoke-test.yml)
vérifie le démarrage sur plusieurs émulateurs Android 7 à 16 et conserve des
journaux et captures. Les essais des parcours et du rendu sur téléphone
complètent ces vérifications.

## Architecture et maintenance

| Dossier | Rôle |
|---|---|
| `app/` | Écrans et navigation par fichiers avec Expo Router. |
| `components/` | Saisie rapide, barre d'onglets, catégories et éléments d'affichage partagés. |
| `constants/` | Palettes, icônes et données de devises. |
| `db/` | Connexion SQLite, migrations, opérations, catégories, récurrences, réglages et sauvegardes. |
| `utils/` | Validation, dates, formatage, budgets, rappels, sauvegarde, CSV et mises à jour. |
| `__tests__/` | Tests Jest, dont les tests de données avec `node:sqlite`. |

Pile principale : **Expo SDK 58, React Native 0.88, Expo Router et TypeScript
strict**. Le stockage repose sur `expo-sqlite` ; les fichiers, le partage, la
sélection de documents, les notifications et la localisation utilisent les
modules Expo correspondants. Les versions exactes sont dans [package.json](package.json)
et [package-lock.json](package-lock.json).

### Migrations

Le schéma est versionné par `PRAGMA user_version`. Ajouter une migration à la
fin de `MIGRATIONS` dans [db/schema.ts](db/schema.ts), sans modifier une migration
déjà publiée. Chaque migration et sa mise à jour de version sont transactionnelles.

### Données de devises

[constants/currencyData.ts](constants/currencyData.ts) est généré à partir de
`country-to-currency`, des données Unicode CLDR intégrées à Node et des fuseaux IANA.
Les symboles et certains noms usuels sont définis dans
[scripts/generate-currencies.mjs](scripts/generate-currencies.mjs).

```bash
node scripts/generate-currencies.mjs
```

Le script lit `/usr/share/zoneinfo/zone.tab` par défaut. Si ce fichier se trouve
ailleurs, définir la variable `ZONE_TAB` avec son chemin. Sur le téléphone,
la proposition initiale de devise utilise d'abord le fuseau horaire, puis les
informations de région et de devise disponibles dans la localisation.

Les sources graphiques de l'icône sont dans [assets/icon/](assets/icon/).

## Publier une version avec son APK

Chaque release de version contient l'APK, `SHA256SUMS.txt`, `version.json` et
ses notes tirées du [CHANGELOG](CHANGELOG.md). Le fichier `version.json` sert
à la détection des mises à jour dans l'application.

Pour préparer une version, par exemple `1.8.0` :

1. Exécuter `npm version 1.8.0 --no-git-tag-version` pour synchroniser
   `package.json` et `package-lock.json`.
2. Mettre `expo.version` à `1.8.0` dans [app.json](app.json) et augmenter
   `expo.android.versionCode` par rapport à la version précédente.
3. Ajouter la section `## 1.8.0 — JJ/MM/AAAA` dans le changelog et exécuter
   les vérifications, puis les essais sur téléphone ou émulateur.
4. Commiter et pousser les changements sur `main`, puis publier le tag correspondant :

```bash
git tag v1.8.0
git push origin v1.8.0
```

| Déclenchement | Résultat |
|---|---|
| Push sur `main` ou PR vers `main` | Audit des dépendances, lint, typage et tests. |
| Push d'un tag `v*` | Tests, audit, compilation Android, contrôle de signature et publication dans Releases. |
| Lancement manuel de Build Android APK | APK dans un artefact GitHub Actions, sans publication de release. |

Le [workflow Android](.github/workflows/build-apk.yml) attend le secret GitHub
`DEBUG_KEYSTORE_BASE64`, contenant la clé de signature partagée du projet.
Il vérifie que l'APK est signé avec cette clé avant publication. Conserver
cette clé permet de mettre à jour les installations existantes.

Le nom `depenses-expo-<version>.apk` est utilisé par
[utils/updates.ts](utils/updates.ts) pour construire le lien de téléchargement.

## Aide et contributions

Projet développé et maintenu par [Christopher AHO GLELE](https://github.com/dev-Chris06).

Pour signaler un bug ou proposer une amélioration, ouvrir une
[issue](https://github.com/dev-Chris06/expense-tracker-expo/issues) avec la version,
le modèle du téléphone, sa version Android et les étapes de reproduction.
Utiliser des données fictives pour les exemples et les captures.

Avant de proposer une modification, exécuter les vérifications du projet et
décrire le comportement attendu ainsi que les essais effectués.

## Licence

Le code de Dépenses Perso est publié sous licence [MIT](LICENSE). Les
dépendances et ressources tierces conservent leurs propres licences.

La version Android publiée est [1.7.3](https://github.com/dev-Chris06/expense-tracker-expo/releases/tag/v1.7.3) ; la capsule utilise le flou sur Android 12 et plus récent et un fond translucide sur les versions antérieures.
