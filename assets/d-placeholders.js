/* =====================================================================
   CHAMPS À PERSONNALISER (✎) — les infos que toi seul connais.
   Chaque champ apparaît dans la section 07 et, tant qu'il est vide,
   le ✎ reste visible sur le site : on n'invente rien. L'export JSON
   de la section 07 permet de les graver ici quand tu veux les figer.
   ===================================================================== */
window.PREP = window.PREP || {};
Object.assign(window.PREP, {

  todos: [
    {
      id: "reussite-a", label: "Mission A — ta réussite chiffrée",
      hint: "Trois phrases max : quel résultat concret tu as obtenu (défauts bloquants attrapés avant la release, temps de campagne réduit, incident évité). Un nombre, même modeste, vaut mieux qu'un adjectif.",
      where: "Pitch Mission A · réponse « équipe & missions »"
    },
    {
      id: "reussite-b", label: "Mission B — ta réussite chiffrée",
      hint: "Trois phrases max : le contexte, ce que tu as fait, le résultat mesurable.",
      where: "Pitch Mission B"
    },
    {
      id: "gain", label: "Un gain mesuré (automatisation, IA, process)",
      hint: "Un chiffre et une méthode : « X heures de campagne réduites à Y », « Z défauts attrapés avant la release ». Sans chiffre, ce n'est pas une preuve.",
      where: "Question « IA, équipe & métier »"
    },
    {
      id: "taille-equipe", label: "Ta plus grosse squad / campagne",
      hint: "Effectif, nombre de cas, durée de la campagne. C'est ce qui situe ton expérience sans en faire trop.",
      where: "Pitch Mission A · tour de table"
    },
    {
      id: "challenge", label: "Un désaccord avec un PO ou un dev",
      hint: "Ce que tu as dit, ce qu'ils ont répondu, comment c'est fini. Les désaccords bien racontés rassurent plus que les éloges.",
      where: "Question « mise en situation »"
    },
    {
      id: "formation", label: "Ta formation la plus récente",
      hint: "Certification ou formation, date, et ce que tu en as fait concrètement ensuite.",
      where: "Question « Profil & parcours »"
    }
  ]
});