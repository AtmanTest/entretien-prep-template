/* Livre audio complet du site — deux modes :
     node scripts/make-audio-livre.mjs jobs   → écrit jobs_livre.json (les annonces Kyutai)
     node scripts/make-audio-livre.mjs build  → assemble chapitres + intégrale (MP3) + manifest
   Assemble depuis les WAV sources (24 kHz mono) : annonces + pistes + silences,
   une seule ré-encodage MP3 par chapitre, un pour l'intégrale.
   Générique : chapitres et annonces dérivés des données du site. */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const HOME = process.env.HOME;
const SRC = path.join(HOME, ".hermes/tts/out_parcoeur");   // pistes du site
const VOX = path.join(HOME, ".hermes/tts/out_livre");      // annonces parlées
const TMP = path.join(HOME, ".hermes/tts/out_livre_wav");
const DEST = "assets/audio/livre";
const FFMPEG = fs.existsSync("/Applications/Hermes Agent.app/Contents/Resources/agent-payload/tools/ffmpeg-9.0.1-darwin-arm64/ffmpeg")
  ? "/Applications/Hermes Agent.app/Contents/Resources/agent-payload/tools/ffmpeg-9.0.1-darwin-arm64/ffmpeg"
  : "ffmpeg";

global.window = { PREP: {} };
for (const f of ["d-meta", "d-pitches", "d-qa", "d-metier", "d-placeholders"]) eval(fs.readFileSync("assets/" + f + ".js", "utf8"));
const P = window.PREP;
const pitches = P.pitches || [];
const missions = pitches.slice(1, -1);

const pitchIds = ["p1-presentation-1min"];
missions.forEach((p, i) => { pitchIds.push(`p${i + 2}-${p.id}-30s`, `p${i + 2}-${p.id}-corps`); });
pitchIds.push(`p${pitches.length}-${pitches[pitches.length - 1].id}-45s`);
const regleIds = (P.metier.regles || []).map((_, i) => `m2-regle-metier-${i + 1}`);
const famCount = new Set(P.metier.products.map(pr => pr.kicker)).size;
const offreIds = Array.from({ length: famCount }, (_, i) => `e${i + 1}-produits`);
const askIds = P.ask.map((_, i) => `a${i + 1}-ask`);

const G_LIVRE = "Version complète du site · livre audio";

/* ---- chapitres : annonce + ids des pistes (ordre d'écoute) ---- */
const CHAPITRES = [
  { file: "livre-00-frontispice", titre: "0 · Frontispice — comment utiliser cet audio", voix: "livre-00", ids: [] },
  { file: "livre-01-structure", titre: "1 · Intro 20 secondes + structure de l'entretien", voix: "livre-01",
    ids: ["i0-intro-20s", ...P.steps.map(st => `f${st.n}-etape`)] },
  { file: "livre-02-pitchs", titre: `2 · Les ${pitches.length} pitchs à réciter`, voix: "livre-02", ids: pitchIds },
  { file: "livre-03-scripts", titre: "3 · Scripts complets des missions", voix: "livre-03",
    ids: missions.map((p, i) => `s${i + 1}-${p.id}-script`) },
  { file: "livre-04-regles-or", titre: `4 · Les ${P.tldr.length} règles d'or`, voix: "livre-04",
    ids: P.tldr.map((_, i) => `m1-regle-or-${i + 1}`) },
  { file: "livre-05-metier", titre: `5 · Métier du client : offres et ${regleIds.length} règles de gestion`, voix: "livre-05",
    ids: [...offreIds, ...regleIds] },
  { file: "livre-06-questions", titre: "6 · Questions à poser, avec le pourquoi", voix: "livre-06", ids: askIds },
  { file: "livre-07-accroches", titre: `7 · Les ${P.qa.length} accroches — question puis réponse`, voix: "livre-07", ids: "AUTO-QA" },
  { file: "livre-08-checklist", titre: "8 · Checklist, pièges, mémo final", voix: "livre-08",
    ids: ["z1-checklist-veille", "z2-checklist-jour-j", "z3-pieges", "z4-memo-final"] },
  { file: "livre-09-conclusion", titre: "9 · Conclusion — l'ordre de travail", voix: "livre-09", ids: [] },
];

/* ---- annonces parlées, générées depuis les données ---- */
const ANNONCES = {
  "livre-00": `Version audio complète du site de préparation à l'entretien chez ${P.meta.company}, lue intégralement. Comment l'utiliser : écoute, mets sur pause, répète à voix haute. Tout ce que tu entends vient des textes exacts du site, rien d'inventé. Les chapitres suivent l'ordre du travail. Si tu n'as que dix minutes : l'intro vingt secondes, les pitchs socle, et le mémo final à la fin du chapitre huit.`,
  "livre-01": "Section une. L'intro vingt secondes, puis la structure de l'entretien, minute par minute : ce qui se passe à chaque étape, la durée, l'objectif, les conseils de passage.",
  "livre-02": `Section deux. Les ${pitches.length} pitchs à réciter. La présentation une minute, les accroches des missions, puis la conclusion.`,
  "livre-03": `Section trois. Les scripts complets des missions, ${missions.map(p => p.tab).join(", ")}. Chaque script suit l'ordre des blocs du site : contexte, équipe, processus, outils, résultat.`,
  "livre-04": `Section quatre. Les ${P.tldr.length} règles d'or. Elles sont courtes. Écoute-les, puis redis-les sans le texte.`,
  "livre-05": `Section cinq. Le métier du client à connaître par cœur : les offres avec leurs chiffres, puis les ${regleIds.length} règles de gestion, cas limites, et les chiffres qui font la différence.`,
  "livre-06": `Section six. Les questions à poser au recruteur. ${askIds.length} groupes. Pour chaque groupe tu entends chaque question, puis le pourquoi de la question. Garde-en deux pour la fin.`,
  "livre-07": `Section sept. Les ${P.qa.length} accroches. Tu entends la question, puis la réponse à réciter. Entraîne-toi comme ça : laisse la question s'arrêter, récite avant que la voix ne reprenne. Une piste après l'autre, dans l'ordre.`,
  "livre-08": "Section huit. La checklist de la veille, la checklist du jour J, les pièges à éviter, et le mémo final, les six phrases à garder en tête.",
  "livre-09": `Fin du livre audio. L'ordre de travail : d'abord les pitchs, puis les ${P.qa.length} accroches, puis le métier du client, et pour finir les questions à poser. Répète le pitch une minute chaque matin jusqu'au jour de l'entretien.`
};

function ff(args) { return execFileSync(FFMPEG, ["-y", "-loglevel", "error", ...args]); }
function duree(f) {
  let err = "";
  try { execFileSync(FFMPEG, ["-i", f], { stdio: ["ignore", "ignore", "pipe"] }); } catch (e) { err = String(e.stderr || ""); }
  const m = err.match(/Duration:\s*(\d+):(\d+):([\d.]+)/);
  if (!m) return NaN;
  return Math.round(+m[1] * 3600 + +m[2] * 60 + parseFloat(m[3]));
}
function mmss(sec) { return isNaN(sec) ? "?" : `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`; }

if (process.argv[2] === "jobs") {
  fs.mkdirSync(VOX, { recursive: true });
  const jobs = Object.entries(ANNONCES).map(([id, text]) => ({ id, text }));
  fs.writeFileSync(path.join(HOME, ".hermes/tts/jobs_livre.json"), JSON.stringify(jobs, null, 1));
  console.log(`${jobs.length} annonces écrites`);
  process.exit(0);
}

/* ---- build ---- */
fs.mkdirSync(TMP, { recursive: true });
fs.mkdirSync(DEST, { recursive: true });
const sil = (ms, name) => { const f = path.join(TMP, name); if (!fs.existsSync(f)) ff(["-f", "lavfi", "-i", `anullsrc=r=24000:cl=mono`, "-t", (ms / 1000).toFixed(2), "-c:a", "pcm_s16le", f]); return f; };
const S350 = sil(350, "sil350.wav"), S800 = sil(800, "sil800.wav"), S1200 = sil(1200, "sil1200.wav");
const wavOf = id => {
  for (const d of [SRC, VOX]) { const f = path.join(d, id + ".wav"); if (fs.existsSync(f)) return f; }
  throw new Error("wav manquant: " + id);
};

// ordre des accroches = ordre du manifest
const man = JSON.parse(fs.readFileSync("assets/audio/manifest.json", "utf8"));
const qaOrder = man.filter(x => /accroches/i.test(x.group || "")).map(x => x.id);

const liste = path.join(TMP, "concat.txt");
const entreesLivre = [];
const chapWavs = [];
for (const ch of CHAPITRES) {
  const ids = ch.ids === "AUTO-QA" ? qaOrder : ch.ids;
  const parts = [S1200, wavOf(ch.voix), S1200];
  for (const id of ids) { parts.push(wavOf(id), S800); }
  parts.push(S1200);
  fs.writeFileSync(liste, parts.map(p => `file '${p}'`).join("\n"));
  const chapWav = path.join(TMP, ch.file + ".wav");
  ff(["-f", "concat", "-safe", "0", "-i", liste, "-c", "copy", chapWav]);
  chapWavs.push(chapWav);
  const mp3 = path.join(DEST, ch.file + ".mp3");
  ff(["-i", chapWav, "-codec:a", "libmp3lame", "-b:a", "56k", "-ac", "1", mp3]);
  entreesLivre.push({ id: ch.file, group: G_LIVRE, label: `${ch.titre} · ${mmss(duree(mp3))}`, file: "livre/" + ch.file + ".mp3" });
  console.log("chapitre", ch.file, mmss(duree(mp3)));
}
// intégrale
fs.writeFileSync(liste, chapWavs.map(p => `file '${p}'`).join("\n"));
const bigWav = path.join(TMP, "livre-integrale.wav");
ff(["-f", "concat", "-safe", "0", "-i", liste, "-c", "copy", bigWav]);
const bigMp3 = path.join(DEST, "livre-integrale.mp3");
ff(["-i", bigWav, "-codec:a", "libmp3lame", "-b:a", "56k", "-ac", "1", bigMp3]);
const dBig = duree(bigMp3);
entreesLivre.unshift({ id: "livre-integrale", group: G_LIVRE, label: `INTÉGRALE — tout le site d'affilée · ${Math.round(dBig / 60)} minutes`, file: "livre/livre-integrale.mp3" });
console.log("intégrale:", mmss(dBig), "min,", (fs.statSync(bigMp3).size / 1048576).toFixed(1), "Mo");

// manifest : le livre passe en tête
const others = man.filter(x => x.group !== G_LIVRE);
fs.writeFileSync("assets/audio/manifest.json", JSON.stringify([...entreesLivre, ...others], null, 1));
console.log("manifest mis à jour :", entreesLivre.length, "entrées livre +", others.length, "pistes");