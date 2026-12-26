# Modèle par défaut — fiche de préparation d'entretien

Site statique **sans build** pour préparer un entretien : déroulé, fiche de poste décodée, pitchs à réciter, questions/réponses, questions à poser, métier du client, entraînement (flashcards en répétition espacée + examen blanc chronométré), livre audio Kyutai et mode hors-ligne.

Le contenu livré ici est **fictif** (« Société Exemple », « Prénom Nom ») : c'est un squelette complet qui passe les tests. Tu remplaces les données, jamais le design.

> Extrait du site de préparation BforBank (déc. 2026) : structure, design et scripts conservés, contenu remplacé par des exemples.

## Démarrer

```bash
# 1. Installer le seul outil de dev (Playwright, pour les tests)
npm install

# 2. Ouvrir le site
python3 -m http.server 8471 --bind 127.0.0.1
# http://127.0.0.1:8471

# 3. Vérifier le contenu puis les tests
npm run validate
npm test
```

## Créer un site pour un client

### Option A — le script (recommandé)

```bash
./scripts/nouveau-client.sh <dossier> "<Prénom Nom>" "<Société>" "<Poste>" "<Domaine>"
# exemple :
./scripts/nouveau-client.sh ~/Projects/prep-jdupont-acme "Jean Dupont" "Acme" "QA Agile" "Plateformes"
```

Il copie le modèle, remplace l'identité partout (meta, titres, manifest, package.json), initialise un dépôt git avec un premier commit, puis affiche la suite à faire. Ensuite :

1. Remplis les données (voir ci-dessous).
2. `npm run validate` puis `npm test` — ajuste les comptes du test si tu as ajouté des questions.
3. Crée le repo GitHub et active Pages : `gh repo create AtmanTest/prep-<slug> --public --source=<dossier> --push`, puis active Pages sur la branche `main` (dossier `/`).

### Option B — à la main

1. Copie ce dossier, renomme-le.
2. Modifie `assets/d-meta.js` (meta, tldr, steps, fiche, themes, mapping, ask).
3. Modifie `assets/d-pitches.js`, `assets/d-qa.js`, `assets/d-metier.js`, `assets/d-placeholders.js`.
4. `npm run validate`, `npm test`, puis déploie (voir ci-dessous).

## Les fichiers de données

Tout le contenu vit dans `assets/` — `app.js` ne contient aucun texte métier.

| Fichier | Contenu | À remplir avec |
|---|---|---|
| `d-meta.js` | `meta` (identité), `tldr` (6 règles d'or), `steps` (le film de l'entretien), `fiche` (en-tête, citations exactes, lecture), `themes`, `mapping` (fiche → questions), `ask` (questions à poser) | Fiche de poste + CV + ce que le recruteur a dit |
| `d-pitches.js` | Pitchs : premier = présentation (avec bloc « Introduction 20 secondes »), missions dans l'ordre, dernier = conclusion | Tes missions réelles, phrases à réciter |
| `d-qa.js` | Questions/réponses : `short` (accroche 20 s entre « »), 4 puces, exemple vécu, piège | Les questions probables + tes exemples |
| `d-metier.js` | `metier` (faits du client, offres, règles de gestion, glossaire) + `checklist` (veille, jour J, pièges, mémo) | Sources officielles du client, vérifiées la veille |
| `d-placeholders.js` | Champs ✎ à personnaliser (section 07) | Les souvenirs que toi seul connais |

Règles du contenu : **aucune invention** — ce qui n'est pas sourcé devient un champ ✎. Les montants et taux changent : vérifie-les la veille. Les phrases entre guillemets sont faites pour être **récitées** : courtes, rythmées, parallélismes.

Le validateur (`npm run validate`) impose : accroches entre « », ≥ 4 puces, exemple et piège par question, mapping relié à de vraies questions, les 3 statuts (ok/warn/gap) utilisés. Les seuils du modèle sont bas — remonte-les pour un contenu réel.

## L'audio (optionnel)

Pipeline Kyutai local (macOS, modèle TTS 1.6B) — voir `~/.hermes/tts/` sur la machine de référence :

```bash
npm run audio:jobs          # construit le plan d'audio depuis les données actuelles
# puis le batch Kyutai (kyutai_batch.py --quantize 8 --skip-existing)
npm run audio:site          # WAV → MP3 56k mono + manifest.json
npm run audio:livre:jobs    # annonces des chapitres
npm run audio:livre:build   # chapitres + intégrale (livre audio)
```

Sans audio, l'onglet « Écouter » affiche un message d'aide : rien ne casse. La clé `localStorage` est `prep-template.v1.` — change-la si plusieurs sites tournent sur le même domaine.

## Déployer

GitHub Pages, branche `main`, dossier `/` (fichier `.nojekyll` présent). Après chaque modification du contenu, incrémente la version du service worker dans `sw.js` (`VERSION`) pour que les navigateurs rechargent les assets.

## Ce qu'il ne faut pas faire

- **Pas d'animations verticales** (scroll smooth, lift au survol, fondu translateY) : le design est volontairement statique.
- Ne pas modifier un dépôt partagé entre agents : chaque site vit dans son propre repo.
- Ne pas inventer de chiffres, de réussites ou de citations : `✎` ou rien.
- Ne pas publier de PDF généré par le site sans le régénérer (`npm run pdf`).

## Structure

```
index.html            — la page (9 sections, navigation 01–09)
assets/app.js         — rendu + entraînement + examen + audio
assets/d-*.js         — toutes les données (voir ci-dessus)
assets/style*.css     — design (clair/sombre, impression)
assets/audio/         — MP3 générés + manifest.json (vide dans le modèle)
scripts/              — validate, make-pdf, audio (jobs/site/livre)
tests/site.test.mjs   — Playwright : rendu, recherche, flashcards, examen, hors-ligne
sw.js                 — service worker (hors-ligne)
manifest.webmanifest  — PWA
```