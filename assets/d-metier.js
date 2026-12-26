/* =====================================================================
   MÉTIER DU CLIENT — offres, règles de gestion à tester, glossaire.
   Remplace par le vrai contenu du client : offres avec leurs chiffres
   vérifiés, règles de gestion (plafonds, seuils, statuts…), vocabulaire
   du domaine. Les taux et montants changent : vérifie-les la veille
   sur la source officielle. Un chiffre faux est pire qu'un chiffre
   approximatif.
   ===================================================================== */
window.PREP = window.PREP || {};
Object.assign(window.PREP, {

  metier: {

    /* Le client en cinq points : faits vérifiés, sources citées. */
    client: [
      "[Fait n°1 : création, groupe, positionnement — source : site officiel].",
      "[Fait n°2 : taille, présence, chiffres clés — source : rapport annuel ou site officiel].",
      "[Fait n°3 : offre phare et son public — source : site officiel].",
      "[Fait n°4 : ce qui distingue ce client de ses concurrents — source : presse ou site officiel].",
      "[Fait n°5 : une actualité récente qui montre qu'il bouge — source : site officiel].",
      "[Fait n°6 (optionnel) : un indicateur de satisfaction ou de croissance]."
    ],

    /* Les offres / produits. isClient : true = l'offre du client visé
       (badge affiché sur la carte). */
    products: [
      {
        kicker: "Offres principales", name: "[Offre n°1]",
        rate: "[Chiffre clé]", rateNote: "[précision : date, conditions]",
        plafond: "[Limite, si applicable]", fiscalite: "[Cadre réglementaire / fiscal]",
        note: "[Ce qu'il faut savoir en une phrase : public, particularité].",
        isClient: true
      },
      {
        kicker: "Offres principales", name: "[Offre n°2]",
        rate: "[Chiffre clé]", rateNote: "[précision]",
        plafond: "[Limite, si applicable]", fiscalite: "[Cadre réglementaire / fiscal]",
        note: "[Ce qu'il faut savoir en une phrase].",
        isClient: true
      },
      {
        kicker: "Services associés", name: "[Offre n°3]",
        rate: "[Chiffre clé]", rateNote: "[précision]",
        plafond: "Sans plafond", fiscalite: "[Cadre réglementaire / fiscal]",
        note: "[Ce qu'il faut savoir en une phrase].",
        isClient: false
      },
      {
        kicker: "Services associés", name: "[Offre n°4]",
        rate: "[Chiffre clé]", rateNote: "[précision]",
        plafond: "[Limite, si applicable]", fiscalite: "[Cadre réglementaire / fiscal]",
        note: "[Ce qu'il faut savoir en une phrase].",
        isClient: false
      }
    ],

    /* Règles de gestion à tester : titre, mécanisme, cas limite à tester. */
    regles: [
      { t: "[Règle n°1 : plafond ou seuil]", d: "[Le mécanisme : ce qui est compté, ce qui ne l'est pas, avec les chiffres.]", chk: "Valeur limite : pile au seuil, seuil + 1, seuil − 1" },
      { t: "[Règle n°2 : unicité ou doublon]", d: "[Le mécanisme : ce qui est interdit, comment c'est contrôlé.]", chk: "Cas limite : tentative de doublon, annulation puis nouvelle tentative" },
      { t: "[Règle n°3 : minimum ou montant]", d: "[Le mécanisme : le montant minimum, les arrondis, les décimales.]", chk: "Cas limite : montant minimum, minimum − 0,01, montant nul" },
      { t: "[Règle n°4 : statut ou transition]", d: "[Le mécanisme : les états possibles et les transitions autorisées.]", chk: "Cas limite : chaque transition valide, chaque transition interdite" },
      { t: "[Règle n°5 : périodicité ou échéance]", d: "[Le mécanisme : la fréquence, la date de prise d'effet, les cas de bordure.]", chk: "Cas limite : veille, jour J, lendemain de l'échéance" },
      { t: "[Règle n°6 : devise ou conversion]", d: "[Le mécanisme : taux, arrondi, devise de référence.]", chk: "Cas limite : montant arrondi à la hausse et à la baisse" },
      { t: "[Règle n°7 : clôture ou résiliation]", d: "[Le mécanisme : conditions, délais, effets sur les données.]", chk: "Cas limite : clôture en cours d'opération, réouverture" },
      { t: "[Règle n°8 : contrôle ou validation]", d: "[Le mécanisme : qui valide quoi, et ce qui se passe en cas de refus.]", chk: "Cas limite : validation manquante, validation en retard" }
    ],

    /* Glossaire express : le vocabulaire du poste, en une ligne. */
    glossaire: [
      { k: "US / Epic", v: "User Story : description d'un besoin du point de vue utilisateur ; Epic : un ensemble de US." },
      { k: "DoD", v: "Definition of Done : la liste des critères qu'une tâche doit remplir pour être considérée comme terminée." },
      { k: "3 Amigos", v: "Atelier PO + développeur + testeur pour cadrer une user story avant le développement." },
      { k: "Non-régression", v: "Campagne qui vérifie qu'une modification n'a pas cassé ce qui fonctionnait." },
      { k: "E2E", v: "End-to-end : un scénario qui traverse toute la chaîne, de l'écran à la donnée stockée." },
      { k: "Go / NoGo", v: "Décision de mise en production, prise sur la base du rapport de test." },
      { k: "[Terme du domaine n°1]", v: "[Définition en une ligne, vérifiée sur la source officielle]." },
      { k: "[Terme du domaine n°2]", v: "[Définition en une ligne, vérifiée sur la source officielle]." }
    ]
  },

  /* Checklist : la veille (J-1), le jour J, les pièges (du plus coûteux
     au moins grave) et le mémo final (six lignes à relire dans le taxi). */
  checklist: {
    j1: [
      "Relire cette fiche en entier : règles d'or, déroulé, deux pitchs (Mission A, Mission B).",
      "Choisir et écrire <b>une réussite par mission</b>, en trois phrases chacune.",
      "Vérifier les chiffres du métier (taux, plafonds, montants) sur la source officielle.",
      "Préparer un exemple par thème de questions, avec un fait précis.",
      "Répéter l'accroche de 20 secondes à voix haute, chronomètre en tête.",
      "Choisir cinq questions à poser, dont deux pour la conclusion."
    ],
    jourJ: [
      "Arriver dix minutes en avance, stylo et papier en main.",
      "Désactiver les notifications, préparer l'eau et les documents.",
      "Répéter une dernière fois l'accroche de 20 secondes et la conclusion.",
      "Avoir le pitch de 1 minute en tête, pas sur un papier.",
      "Souhaiter un bon entretien et sourire : la première minute compte."
    ],
    pieges: [
      { t: "Bluffer sur un outil non pratiqué.", d: "La réponse honnête — « non pratiqué, même logique que X, apprentissage rapide » — vaut mieux qu'une réponse prise en défaut sur le vocabulaire." },
      { t: "Réciter le CV au lieu de raconter des missions.", d: "On n'écoute pas une liste de dates. Raconte une mission : contexte, ce que tu as fait, le résultat." },
      { t: "Tester « ça marche » sans les cas limites.", d: "Les règles de gestion se cassent sur les frontières : plafond, seuil, statut. Les cas limites sont le cœur du métier." },
      { t: "Dire « je ne sais pas » puis se taire.", d: "Dis ce que tu sais, ce que tu ferais, et comment tu l'apprendrais. Le silence fait peur, la méthode rassure." },
      { t: "Chiffrer de mémoire.", d: "Un chiffre faux est pire qu'un chiffre approximatif : dis « à vérifier » plutôt que d'inventer." },
      { t: "Parler du poste comme d'un poste.", d: "Parle du contexte, du produit, de la squad : c'est ce qui montre que tu as écouté leur présentation." },
      { t: "Répondre long avant d'avoir compris.", d: "Question incomprise : fais-la reformuler. C'est un réflexe de QA, pas une faiblesse." },
      { t: "Terminer sur « c'est tout de mon côté ? ».", d: "Termine par une question qui montre que tu as écouté : les prochaines étapes, un point à approfondir." }
    ],
    memo: [
      { k: "Accroche", v: "20 secondes : métier, ancienneté, domaines — puis la main à eux." },
      { k: "Ordre", v: "Intro 1 min, puis Mission A, puis Mission B. « Des questions avant la suivante ? »" },
      { k: "Réponse", v: "20 secondes d'abord, puis le détail. Toujours un exemple vécu." },
      { k: "Piège", v: "Outil non pratiqué : le dire, puis faire le pont avec un outil connu." },
      { k: "Chiffres", v: "Métier vérifié la veille. Un chiffre faux est pire qu'un chiffre approximatif." },
      { k: "Fin", v: "Contexte, produit, squad, motivation — puis une question." }
    ]
  }
});