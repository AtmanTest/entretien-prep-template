/* Construit le plan de travail audio « par cœur » depuis les DONNÉES
   ACTUELLES du site (intro 20 s, scripts de mission complets, questions
   à poser, métier, checklist, pièges, film de l'entretien).
   Générique : les ids des pistes sont dérivés des pitchs — premier
   pitch = présentation, derniers = missions, dernier = conclusion.
   Usage : npm run audio:jobs  →  ~/.hermes/tts/jobs_parcoeur_v2.json
   puis le batch Kyutai (kyutai_batch.py), puis npm run audio:site. */
import fs from "node:fs";
global.window = { PREP: {} };
for (const f of ["d-meta", "d-pitches", "d-qa", "d-metier", "d-placeholders"]) eval(fs.readFileSync("assets/" + f + ".js", "utf8"));
const P = window.PREP;

function net(s) {
  s = String(s).replace(/<[^>]+>/g, "");
  const reps = [["« ", ""], [" »", ""], ["«", ""], ["»", ""], ["’", "'"], ["‘", "'"],
    [" — ", ", "], ["—", ","], [" – ", " - "], ["…", "."], ["✎", ""], ["€", " euros"],
    ["iOS/Android", "iOS et Android"], ["3G/4G", "3G ou 4G"], [" & ", " et "], ["&", " et "],
    ["→", " vers "], ["▸", " "], ["·", ","], ["%", " pour cent"], ["  ", " "], [" .", "."], [" ,", ","], [" ;", "."]];
  for (const [a, b] of reps) s = s.split(a).join(b);
  return s.replace(/\s+/g, " ").trim().replace(/[,;:]+$/, ".").replace(/\.\.+/g, ".");
}
const firstSentence = s => {
  const m = net(s).match(/^.*?[.!?](\s|$)/);
  return m ? m[0].trim() : net(s);
};

const jobs = [];
const push = (id, text) => { const t = net(text).replace(/\[montant\]/g, "le montant négocié"); if (t.replace(/[^A-Za-zÀ-ÿ0-9]/g, "").length > 8) jobs.push({ id, text: t }); };

const pitchById = {};
for (const p of P.pitches) pitchById[p.id] = p;
const saysOf = id => (pitchById[id].blocks || []).filter(b => b.type === "say" && !(b.label || "").startsWith("Introduction 20"));

const pitches = P.pitches || [];
const intro = pitches[0];
const conclusion = pitches[pitches.length - 1];
const missions = pitches.slice(1, -1);

/* 0 · Introduction 20 secondes (le bloc du site, format court) */
const court = (intro.blocks || []).find(b => b.type === "say" && (b.label || "").startsWith("Introduction 20"));
push("i0-intro-20s", (court || {}).text || "");

/* 1 · Les pitchs (versions longues) — numérotés dans l'ordre du site */
push("p1-presentation-1min", saysOf(intro.id).map(b => b.text).join(" "));
missions.forEach((p, i) => {
  const n = i + 2;
  push(`p${n}-${p.id}-30s`, ((p.blocks.find(b => b.type === "say" && !/réussite/i.test(b.label || "")) || {}).text) || "");
  push(`p${n}-${p.id}-corps`, saysOf(p.id).filter(b => /réussite/i.test(b.label || "")).map(b => b.text).join(" "));
});
push(`p${pitches.length}-${conclusion.id}-45s`, saysOf(conclusion.id).map(b => b.text).join(" "));

/* 2 · Scripts complets des missions — chaque bloc lu dans l'ordre du site */
function scriptMission(id, prefix) {
  const p = pitchById[id];
  let out = p.title + ". ";
  for (const b of p.blocks) {
    if (b.type === "say") { out += net(b.text) + " "; continue; }
    if (b.items && b.items.length) {
      out += net((b.label || "").replace(/^\d+ · /, "")) + ". " + b.items.map(x => firstSentence(x)).join(" ") + " ";
    }
  }
  push(prefix + "-" + id + "-script", out);
}
missions.forEach((p, i) => scriptMission(p.id, "s" + (i + 1)));

/* 3 · Questions à poser — un job par groupe, question puis pourquoi */
P.ask.forEach((g, gi) => {
  let out = "Questions à poser, " + net(g.group) + ". ";
  g.items.forEach((it, i) => { out += "Question " + (i + 1) + " : " + net(it.q) + " Pour quoi faire : " + firstSentence(it.why || "") + " "; });
  push("a" + (gi + 1) + "-ask", out);
});

/* 4 · Métier du client : offres par famille + règles de gestion */
const parFamille = {};
P.metier.products.forEach(pr => (parFamille[pr.kicker] = parFamille[pr.kicker] || []).push(pr));
Object.keys(parFamille).forEach((fam, fi) => {
  let out = "Les offres du client, " + net(fam).toLowerCase() + ". ";
  parFamille[fam].forEach(pr => {
    out += pr.name + " : " + net(pr.rate) + " " + firstSentence(pr.rateNote || "") + " Plafond " + net(pr.plafond || "aucun") + ". Fiscalité : " + firstSentence(pr.fiscalite || "") + " " + firstSentence(pr.note || "") + " ";
  });
  push("e" + (fi + 1) + "-produits", out);
});
(P.metier.regles || []).forEach((r, i) => {
  push(`m2-regle-metier-${i + 1}`, `${net(r.t || "")} ${net(r.d || "")}`);
});

/* 5 · Film de l'entretien : les six étapes, durée, objectif, conseils */
P.steps.forEach(st => {
  push(`f${st.n}-etape`, `${st.n} · ${net(st.title)}, ${net(st.dur)}. Objectif : ${net(st.goal)} ${(st.tips || []).map(t => firstSentence(t)).join(" ")}`);
});

/* 6 · Checklist et pièges */
const itemTxt = x => firstSentence(typeof x === "string" ? x : (x.t || x.q || ""));
push("z1-checklist-veille", "Checklist de la veille. " + P.checklist.j1.map(itemTxt).join(" "));
push("z2-checklist-jour-j", "Checklist du jour J. " + P.checklist.jourJ.map(itemTxt).join(" "));
push("z3-pieges", "Les pièges à éviter. " + P.checklist.pieges.map(p => net(p.t) + " " + firstSentence(p.d || "")).join(" "));
push("z4-memo-final", "Mémo final. " + P.checklist.memo.map(m => net(m.k || "") + " : " + net(m.v || "")).join(" "));

/* 7 · Les accroches : question + réponse à réciter */
for (const q of P.qa) {
  if (!q.short) continue;
  push(`q-${q.id}`, `${net(q.q).replace(/\?+$/, "")}. ${net(q.short)}`);
}

/* 8 · Règles d'or */
(P.tldr || []).forEach((r, i) => push(`m1-regle-or-${i + 1}`, `${net(r.t)} ${net(r.d || "")}`));

fs.writeFileSync(process.env.HOME + "/.hermes/tts/jobs_parcoeur_v2.json", JSON.stringify(jobs, null, 1));
const totalChars = jobs.reduce((s, j) => s + j.text.length, 0);
console.log(`${jobs.length} jobs, ${totalChars} caractères (~${Math.round(totalChars / 14 / 60)} min d'audio estimé)`);