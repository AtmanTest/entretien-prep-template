#!/usr/bin/env bash
# Crée un site de préparation à partir du modèle par défaut.
#
# Usage :
#   ./scripts/nouveau-client.sh <dossier> "<Prénom Nom>" "<Société>" "<Poste>" "<Domaine>"
# Exemple :
#   ./scripts/nouveau-client.sh ~/Projects/prep-jdupont-acme "Jean Dupont" "Acme" "QA Agile" "Plateformes"
#
# Copie le modèle, remplace l'identité (meta, titres, manifest, package.json),
# initialise un dépôt git avec un premier commit. Le contenu d'exemple reste
# à remplir dans assets/d-*.js : voir le README du modèle.
set -euo pipefail

if [ "$#" -ne 5 ]; then
  echo "Usage : $0 <dossier> \"<Prénom Nom>\" \"<Société>\" \"<Poste>\" \"<Domaine>\"" >&2
  exit 1
fi

DEST="$1"; CANDIDAT="$2"; SOCIETE="$3"; POSTE="$4"; DOMAINE="$5"
SRC="$(cd "$(dirname "$0")/.." && pwd)"

if [ -e "$DEST" ]; then
  echo "Erreur : $DEST existe déjà." >&2
  exit 1
fi

mkdir -p "$DEST"
rsync -a \
  --exclude '.git' --exclude 'node_modules' --exclude 'prep-entretien.pdf' \
  --exclude 'assets/audio/*.mp3' --exclude 'assets/audio/livre' \
  "$SRC/" "$DEST/"

# Remplacement d'identité (python3 : UTF-8 et caractères spéciaux fiables).
DEST="$DEST" CANDIDAT="$CANDIDAT" SOCIETE="$SOCIETE" POSTE="$POSTE" DOMAINE="$DOMAINE" python3 - <<'PY'
import os, pathlib
dest = pathlib.Path(os.environ["DEST"])
c, s, p, d = os.environ["CANDIDAT"], os.environ["SOCIETE"], os.environ["POSTE"], os.environ["DOMAINE"]
slug = "".join(ch if ch.isalnum() else "-" for ch in s.lower()).strip("-") or "client"
repl = [
    ("Prénom Nom", c),
    ("Société Exemple", s),
    ("Poste à recruter", p),
    ("Domaine à préciser", d),
]
for f in ["index.html", "assets/d-meta.js", "manifest.webmanifest", "package.json", "README.md"]:
    path = dest / f
    if not path.exists(): continue
    t = path.read_text(encoding="utf-8")
    for a, b in repl:
        t = t.replace(a, b)
    path.write_text(t, encoding="utf-8")
# identité du package : nom + description génériques, slug du client
pkg = dest / "package.json"
t = pkg.read_text(encoding="utf-8")
t = t.replace('"name": "entretien-prep-template"', f'"name": "prep-{slug}"')
pkg.write_text(t, encoding="utf-8")
# manifeste : nom court
man = dest / "manifest.webmanifest"
t = man.read_text(encoding="utf-8")
t = t.replace('"short_name": "Prép · modèle"', f'"short_name": "Prép · {s}"')
man.write_text(t, encoding="utf-8")
PY

cd "$DEST"
git init -q -b main
git add -A
git commit -q -m "Modèle par défaut instancié pour ${CANDIDAT} — ${SOCIETE} (${POSTE})"

cat <<EOF

✅ Site créé dans $DEST (dépôt git initialisé, premier commit fait).

Suite à faire :
  1. Remplis les données : assets/d-meta.js, d-pitches.js, d-qa.js,
     d-metier.js, d-placeholders.js  (voir README.md, section « Les fichiers de données »)
  2. cd $DEST && npm install && npm run validate && npm test
     (ajuste les comptes attendus dans tests/site.test.mjs si tu ajoutes
      des questions / missions / champs ✎)
  3. Publie sur TON propre repo :
       gh repo create AtmanTest/prep-<slug> --public --source=$DEST --push
     puis active GitHub Pages (branche main, dossier /).

Identité appliquée : $CANDIDAT — $SOCIETE — $POSTE — $DOMAINE
EOF