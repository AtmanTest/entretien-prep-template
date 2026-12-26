/* =====================================================================
   DONNÉES DU MODÈLE — À REMPLACER POUR CHAQUE CLIENT
   ---------------------------------------------------------------------
   Ce fichier contient l'identité, les règles d'or, le déroulé de
   l'entretien, la fiche de poste décodée, les thèmes et le mapping.
   Remplace les exemples par le vrai contenu : CV du candidat + fiche
   de poste + ce que le recruteur a déjà dit. Aucune invention.
   ===================================================================== */
window.PREP = window.PREP || {};
Object.assign(window.PREP, {

  meta: {
    company: "Société Exemple",
    context: "société fictive — remplace par le groupe, le secteur, la taille",
    title: "Entretien — Poste à recruter",
    titleHtml: "Entretien <em>Poste à recruter</em><br>Société Exemple",
    subtitle: "Fiche de préparation — modèle par défaut, contenu d'exemple à remplacer",
    candidate: "Prénom Nom",
    format: "45–60 min · 2 à 3 interlocuteurs · présentiel ou visio",
    updated: "à vérifier la veille"
  },

  /* Les six règles d'or : courtes, mémorisables, affichées dans le hero. */
  tldr: [
    { t: "Une idée, un exemple.", d: "Chaque affirmation s'appuie sur un fait vécu. Jamais de généralité sans preuve." },
    { t: "Court d'abord, puis le détail.", d: "Accroche de 20 secondes pour se situer, puis seulement le déroulé." },
    { t: "Tu ne sais pas ? Tu le dis.", d: "« Non pratiqué, mais même logique que X » vaut mieux qu'une réponse prise en défaut." },
    { t: "Le métier avant l'outil.", d: "On recrute pour un poste, pas pour un logo : cite les règles du métier avant les outils." },
    { t: "Écoute, puis relance.", d: "Note pendant qu'ils présentent. Fais le lien en une phrase, puis tais-toi." },
    { t: "La suite : une question, pas une promesse.", d: "Termine sur ton intérêt et une question qui montre que tu as écouté." }
  ],

  /* Le film de l'entretien, dans l'ordre. Durée indicative, objectif,
     ce qu'ils évaluent, ce que tu dis, et les conseils de passage. */
  steps: [
    {
      n: "01", title: "Tour de table", dur: "20 s", when: "Dès les présentations",
      goal: "Te situer en trois phrases : métier, ancienneté, secteurs. Puis rendre la parole au client.",
      eval: "Clarté, capacité à synthétiser, ce que tu choisis de mettre en avant.",
      say: "« Je suis Prénom Nom, [ton métier]. [X] ans d'expérience, dont [X] ans en [domaine]. Je teste le web, le mobile et l'API. Je vous laisse présenter le besoin, puis je détaille les missions les plus proches. »",
      tips: [
        "Trois phrases, pas un CV déroulé : le détail vient à l'étape 04.",
        "Fais le lien avec le poste en une phrase, puis passe la main.",
        "Si on te coupe, l'accroche de 20 secondes du pitch intro suffit."
      ]
    },
    {
      n: "02", title: "Le client présente le projet", dur: "5 à 10 min", when: "Juste après le tour de table",
      goal: "Écouter, prendre des notes, et noter ce qui te fait écho avec une expérience vécue.",
      eval: "Ta capacité à écouter sans couper, et à reformuler ce que tu as compris.",
      tips: [
        "Stylo et papier, pas téléphone : c'est un signal.",
        "Quand un point te rappelle une mission, fais le lien en une phrase — puis tais-toi.",
        "Ce qu'ils disent ici nourrit tes questions de l'étape 03 et tes réponses de l'étape 05."
      ]
    },
    {
      n: "03", title: "Tes questions sur le projet", dur: "5 min", when: "Après la présentation du besoin",
      goal: "Montrer que tu comprends le poste avant de parler de toi : squad, process, outils, contraintes.",
      eval: "La qualité de tes questions : précises, pas générales, et utiles pour décider de toi.",
      say: "« Merci pour cette présentation. Avant ma présentation, j'aimerais comprendre trois choses : la composition de la squad, la part manuel / automatisé, et comment se déroulent les 3 Amigos chez vous. »",
      tips: [
        "Vise cinq questions, dont deux gardées pour la conclusion.",
        "Une question = un point précis. « Comment sont mesurés les défauts ? » bat « C'est comment chez vous ? ».",
        "Évite les questions qui se trouvent dans la fiche de poste."
      ]
    },
    {
      n: "04", title: "Ta présentation", dur: "10 à 15 min", when: "Cœur de l'entretien",
      goal: "a) Introduction d'une minute, puis b) focus sur les missions les plus proches du poste, environ 5 minutes chacune.",
      eval: "Structure, exemples chiffrés, et preuve que tu as fait ce que la fiche demande.",
      tips: [
        "Annonce l'ordre : « Je commence par la mission la plus proche de votre besoin. »",
        "Chaque mission suit le même squelette : contexte, équipe, processus, outils, réussite.",
        "À la fin de chaque mission : « Est-ce qu'il y a des questions avant que je continue ? »"
      ]
    },
    {
      n: "05", title: "Questions / réponses", dur: "15 à 20 min", when: "Après ta présentation",
      goal: "Répondre court, avec un exemple vécu. Reformuler si la question n'est pas claire.",
      eval: "Ta rigueur : tu distingues ce que tu sais, ce que tu as fait, et ce que tu supposes.",
      tips: [
        "Réponse en 20 secondes d'abord, puis le détail seulement si on te le demande.",
        "Question incomprise : fais-la reformuler. C'est un réflexe de QA, pas une faiblesse.",
        "Outil non pratiqué : dis-le, puis fais le pont avec un outil que tu connais."
      ]
    },
    {
      n: "06", title: "Conclusion et questions finales", dur: "1 min", when: "Dernière minute",
      goal: "Termine sur ton intérêt pour la mission : le contexte, le produit, la squad, ce qui te motive.",
      eval: "L'impression de fin : envie de te revoir, ou non.",
      say: "« Merci pour cet échange. Ce qui me motive ici, c'est le contexte, le produit et la squad. Je peux le refaire chez vous. Merci, et quelles sont vos prochaines étapes ? »",
      tips: [
        "Récite la conclusion 45 secondes : contexte, produit, squad, motivation.",
        "Termine par une question, jamais par « c'est tout de mon côté ? ».",
        "Reste disponible quelques minutes : la dernière impression compte autant que la première."
      ]
    }
  ],

  /* La fiche de poste décodée : en-tête, citations exactes, lecture. */
  fiche: {
    header: [
      { k: "Poste", v: "Poste à recruter — squad Exemple, [tribe / domaine]" },
      { k: "Structure", v: "Société Exemple, [groupe / secteur] (remplace par le contexte réel)" },
      { k: "Équipe d'accueil", v: "Équipe [nom] — positionnée dans la squad Exemple" },
      { k: "Cadre", v: "Régie · [lieu] · [jours de télétravail]" },
      { k: "Ancienneté demandée", v: "[X] ans minimum en [compétences clés], en agile" }
    ],
    quotes: [
      "« [Citation exacte n°1 de la fiche de poste] »",
      "« [Citation exacte n°2 de la fiche de poste] »",
      "« [Citation exacte n°3 de la fiche de poste] »",
      "« [Citation exacte n°4 de la fiche de poste] »"
    ],
    read: [
      "Ce que la fiche insiste à répéter, c'est ce qu'ils cherchent vraiment : [formule-la en une phrase].",
      "Les mots « [mot-clé] » reviennent partout : c'est le signal que ce point sera testé en entretien.",
      "Ce qui n'est jamais écrit, mais toujours évalué : [ta lecture]."
    ]
  },

  /* Thèmes des questions. Le premier « all » est requis (filtre Toutes). */
  themes: [
    { id: "all", label: "Toutes" },
    { id: "technique", label: "Technique & outils" },
    { id: "metier", label: "Métier du client" },
    { id: "situations", label: "Mises en situation" },
    { id: "profil", label: "Profil & parcours" }
  ],

  /* Mapping fiche de poste → questions. Groupes attendus :
     Mission · Transverse · Profil · Technique · Comportemental.
     level : ok (preuve acquise) · warn (à préparer) · gap (manque assumé).
     qa : id d'une question existante dans d-qa.js (liens cliquables). */
  mapping: [
    { grp: "Mission", req: "[Exigence de mission n°1 de la fiche]", what: "Sais-tu faire ce cœur de métier, pas seulement l'affirmer ?", proof: "[Mission] : [preuve concrète].", level: "ok", qa: "q-outils" },
    { grp: "Mission", req: "[Exigence de mission n°2 de la fiche]", what: "Comment travailles-tu en fin de sprint ?", proof: "[À préparer : un exemple de fin de sprint].", level: "warn", qa: "q-qualite" },
    { grp: "Transverse", req: "[Exigence transverse : collaboration, 3 Amigos…]", what: "Comment partages-tu la connaissance avec la squad ?", proof: "[Exemple d'un atelier ou d'un partage].", level: "ok", qa: "q-defaut" },
    { grp: "Transverse", req: "[Exigence transverse : reporting, indicateurs…]", what: "Que mesures-tu, et à qui le dis-tu ?", proof: "[À préparer : un indicateur que tu as suivi].", level: "warn", qa: "q-indicateurs" },
    { grp: "Profil", req: "[Exigence de profil : ancienneté, certifications…]", what: "Ta formation continue est-elle réelle ?", proof: "[Certification / formation, avec la date].", level: "gap", qa: "q-formation" },
    { grp: "Profil", req: "[Exigence de profil : mobilité, anglais…]", what: "Es-tu disponible et autonome sur les sujets ?", proof: "[Réponse factuelle, sans surenchère].", level: "ok", qa: "q-30jours" },
    { grp: "Technique", req: "[Exigence technique : outil ou langage de la fiche]", what: "As-tu réellement utilisé cet outil, et sur quoi ?", proof: "[Outil] : [contexte d'usage]. Si non pratiqué : le dire.", level: "gap", qa: "q-outils" },
    { grp: "Technique", req: "[Exigence technique : API, données, automatisation…]", what: "Vas-tu au-delà de l'écran ?", proof: "[Exemple : contrat API, contrôle de données].", level: "ok", qa: "q-defaut" },
    { grp: "Comportemental", req: "[Exigence comportementale : challenger, autonomie…]", what: "As-tu déjà remis en cause une spécification ?", proof: "[Exemple vécu : ce que tu as dit, ce qui s'est passé].", level: "warn", qa: "q-desaccord" },
    { grp: "Comportemental", req: "[Exigence comportementale : gestion de l'urgence…]", what: "Comment passes-tu d'une campagne planifiée à l'urgence ?", proof: "[Exemple d'une mise en production urgente].", level: "ok", qa: "q-urgence" }
  ],

  /* Questions à poser au client. Chaque groupe = un thème, chaque item
     une question + le « pourquoi » (ce que la réponse t'apprend). */
  ask: [
    { group: "La squad et l'organisation", items: [
      { q: "Comment est composée la squad : PO, développeurs, QA, Scrum Master — et combien de QA ?", why: "Une squad avec un QA dédié ne se pilote pas comme une tribu avec un chapitre transverse." },
      { q: "Comment se déroulent les 3 Amigos : fréquence, participants, durée, format ?", why: "Tu sauras si le « shift-left » est réel ou théorique." }
    ]},
    { group: "Le process de test", items: [
      { q: "Quelle est la part manuel / automatisé, et sur quoi l'automatisation est-elle priorisée ?", why: "C'est le premier signal sur ce qu'on attend de toi dès la première semaine." },
      { q: "Qui est décideur sur les critères d'acceptation et la définition de « terminé » (DoD) ?", why: "Le rôle du QA en dépend directement." }
    ]},
    { group: "Le métier et les produits", items: [
      { q: "Quelles sont les règles de gestion les plus critiques à connaître en premier ?", why: "Tu sauras où investir tes premières semaines de découverte." },
      { q: "Quels sont les indicateurs suivis par la squad, et qui les lit ?", why: "Tu comprendras ce qui compte vraiment pour l'équipe." }
    ]},
    { group: "Les outils", items: [
      { q: "Quels outils sont utilisés pour la gestion des tests et des défauts ?", why: "Tu sauras si tu arrives avec une courbe d'apprentissage ou une compétence directe." },
      { q: "L'IA est-elle déjà utilisée dans l'équipe, et pour quoi faire ?", why: "Tu mesureras l'écart entre le discours et la pratique." }
    ]},
    { group: "La coordination", items: [
      { q: "Comment se coordonne la QA avec les autres squads qui dépendent de la même plateforme ?", why: "Les dépendances entre squads sont la première source de retards." },
      { q: "Que s'est-il passé lors de la dernière mise en production problématique ?", why: "Une équipe qui répond franchement est une équipe saine." }
    ]},
    { group: "La suite", items: [
      { q: "Quelles sont les prochaines étapes, et quand pourrais-je avoir une réponse ?", why: "Une question de fin claire évite les relances floues." },
      { q: "Y a-t-il un point de ma présentation que vous souhaiteriez approfondir ?", why: "Tu repars avec une information utile, et tu montres que tu écoutes." }
    ]}
  ]
});