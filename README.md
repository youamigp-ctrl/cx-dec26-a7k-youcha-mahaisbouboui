# App Cancún 2026 (web app iPhone, hors ligne)

## Mettre en ligne avec GitHub Pages (≈ 5 min, depuis le navigateur)

1. Sur github.com : **New repository**, nom peu devinable (ex. `cx-dec26-a7k`), **Public**, puis **Create repository**.
2. Cliquer sur **uploading an existing file**, glisser TOUS les fichiers de ce dossier `app/` (pas le dossier lui-même), puis **Commit changes**.
3. **Settings → Pages → Branch : `main` / `(root)` → Save**. Après 1 ou 2 min, l'adresse s'affiche : `https://<ton-compte>.github.io/<nom-du-repo>/`.

## Installer sur chaque iPhone

1. Ouvrir l'adresse dans **Safari** (pas Chrome).
2. **Partager → Sur l'écran d'accueil**.
3. Ouvrir l'app une fois en Wi-Fi et passer par chaque onglet : elle fonctionne ensuite hors ligne.

## Modifier plus tard

- Le contenu est dans `data.js` (jours, restos, phrases, infos).
- Après une modification, changer `VERSION` dans `sw.js` (ex. `cancun-v2`) pour que les téléphones reçoivent la mise à jour. Il faut ensuite ouvrir l'app deux fois.

## Tester un autre jour

Ajouter `?date=2026-12-21T12:45` à l'adresse pour voir l'écran « Aujourd'hui » comme si on était ce jour-là.

## Vie privée

Le site est public pour qui connaît l'adresse. Il ne contient aucun numéro de réservation. Les notes privées, les cases cochées et les choix de soupers restent sur chaque téléphone.
