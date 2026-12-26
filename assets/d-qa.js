/* =====================================================================
   QUESTIONS / RÉPONSES — chaque question suit la même forme :
   - q : la question, telle qu'elle peut être posée
   - short : l'accroche de 20 secondes, entre guillemets « », à dire
     d'abord (c'est ce qui se répète en flashcards et en examen blanc)
   - points : au moins 4 puces à dérouler (HTML autorisé : <b>)
   - example : ton exemple vécu, avec un fait précis
   - trap : le piège à éviter
   Les ids commencent par « q- » (affichés sans le préfixe).
   ===================================================================== */
window.PREP = window.PREP || {};
Object.assign(window.PREP, {

  qa: [
    /* ---------- Technique & outils ---------- */
    {
      id: "q-outils", theme: "technique",
      q: "Quels outils utilises-tu pour la gestion des tests, et comment travailles-tu avec ?",
      short: "« [Outil principal] pour la traçabilité des cas, [outil] pour les API. Je relie chaque cas à une user story, et je suis la couverture par sprint. »",
      points: [
        "<b>Gestion des tests</b> : [outil] — cas reliés aux user stories, exécutions par sprint, historique des campagnes.",
        "<b>API</b> : [outil] — contrats, collections partagées, tests de bout en bout.",
        "<b>Réseau</b> : [outil] — breakpoints pour trancher front / back.",
        "<b>Point de vigilance</b> : un outil non maîtrisé coûte plus cher qu'un outil simple bien tenu."
      ],
      example: "[Exemple : une fois, un défaut d'API invisible côté écran a été isolé grâce à un breakpoint réseau, en dix minutes au lieu d'une journée de va-et-vient.]",
      trap: "Lister des logos sans usage : « je connais Jira, Xray, Postman… » ne prouve rien. Un outil, un usage, un résultat."
    },
    {
      id: "q-qualite", theme: "technique",
      q: "Comment définis-tu la qualité d'une release ?",
      short: "« La qualité, c'est zéro défaut bloquant en production et une couverture qui le justifie. Je ne dis pas « ça marche », je dis ce que j'ai vérifié. »",
      points: [
        "<b>Définition</b> : défauts bloquants à zéro, critères d'acceptation couverts, non-régression verte.",
        "<b>Preuve</b> : rapport de campagne avec les cas exécutés, les échecs restants et leur criticité.",
        "<b>Go / NoGo</b> : je recommande, la décision appartient au PO et au Scrum Master.",
        "<b>En continu</b> : les défauts en production sont analysés pour alimenter la prochaine campagne."
      ],
      example: "[Exemple : une release bloquée sur un défaut de données que personne n'avait testé — depuis, chaque campagne inclut un contrôle de données.]",
      trap: "Dire « la qualité, c'est zéro défaut » sans nuance : un défaut mineur connu et accepté vaut mieux qu'un défaut bloquant découvert en production."
    },
    {
      id: "q-defaut", theme: "technique",
      q: "Comment écris-tu un défaut pour qu'il soit traitable ?",
      short: "« Titre actionnable, étapes reproductibles, résultat attendu contre résultat obtenu, preuve jointe. Si le dev ne peut pas le reproduire, ce n'est pas un défaut, c'est un mystère. »",
      points: [
        "<b>Titre</b> : actionnable, sans « bug » seul — « Paiement rejeté sur montant supérieur à la limite ».",
        "<b>Étapes</b> : reproductibles, dans l'ordre, avec les données utilisées.",
        "<b>Attendu / obtenu</b> : la différence est écrite, pas sous-entendue.",
        "<b>Preuve</b> : capture, log, identifiant de transaction — et environnement précisé."
      ],
      example: "[Exemple : un défaut rejeté deux fois parce qu'il manquait les données ; réécrit avec les étapes et la capture, il a été corrigé le jour même.]",
      trap: "Écrire « ne fonctionne pas » : c'est le défaut le plus cher, celui qu'on rouvre trois fois."
    },

    /* ---------- Métier du client ---------- */
    {
      id: "q-produits", theme: "metier",
      q: "Que connais-tu du client et de ses offres ?",
      short: "« [Offre 1], [offre 2], [offre 3]. Pour un testeur, l'enjeu est sur les règles : [règle clé n°1], [règle clé n°2]. »",
      points: [
        "<b>Offres</b> : [liste des 3 à 5 offres principales, avec leur public].",
        "<b>Règle clé</b> : [la règle de gestion la plus testée, avec son chiffre].",
        "<b>Contrainte</b> : [ce qui rend ce métier difficile à tester].",
        "<b>Source</b> : site officiel, documentation produit — chiffres vérifiés la veille."
      ],
      example: "[Exemple : sur un poste précédent, une règle mal comprise avait fait échouer toute une campagne ; depuis, je lis la documentation métier avant le premier plan de test.]",
      trap: "Réciter des chiffres appris par cœur sans vérifier la date : un chiffre faux est pire qu'un chiffre approximatif."
    },
    {
      id: "q-regles", theme: "metier",
      q: "Quelles règles de gestion testerais-tu en priorité sur ce poste ?",
      short: "« D'abord les règles qui touchent l'argent et les limites : plafond, seuil, statut. Ensuite les règles de gestion des cas limites. »",
      points: [
        "<b>Plafonds et seuils</b> : valeur limite, limite + 1, limite − 1 — toujours les trois.",
        "<b>Statuts</b> : chaque transition valide, chaque transition interdite.",
        "<b>Montants</b> : arrondis, décimales, devise, devise de conversion.",
        "<b>Traçabilité</b> : chaque opération doit laisser une trace vérifiable."
      ],
      example: "[Exemple : une limite testée seulement « en dessous » avait laissé passer un dépassement d'un centime en production.]",
      trap: "Tester « ça marche » sans les cas limites : c'est là que les règles de gestion se cassent."
    },
    {
      id: "q-indicateurs", theme: "metier",
      q: "Quels indicateurs suivrais-tu pour mesurer la qualité du travail de la squad ?",
      short: "« Trois : le taux de défauts en production, le temps de cycle des défauts, et la couverture des critères d'acceptation. Pas plus, sinon on ne lit rien. »",
      points: [
        "<b>Défauts en production</b> : le seul indicateur que le client voit.",
        "<b>Temps de cycle</b> : de l'ouverture à la clôture d'un défaut.",
        "<b>Couverture</b> : part des critères d'acceptation couverts par des cas exécutés.",
        "<b>Lecture</b> : un indicateur sans action associée est du bruit."
      ],
      example: "[Exemple : un indicateur de couverture montait pendant que les défauts en production restaient stables — on avait mesuré le volume, pas la pertinence.]",
      trap: "Multiplier les tableaux de bord : trois indicateurs lus valent mieux que dix indicateurs affichés."
    },

    /* ---------- Mises en situation ---------- */
    {
      id: "q-sit-defaut-prod", theme: "situations",
      q: "Un défaut critique est signalé en production, dix minutes avant une mise en ligne. Que fais-tu ?",
      short: "« Je stoppe la mise en ligne, je reproduis en environnement, je tranche front ou back, et je remonte un rapport d'une page. Décision à l'équipe, pas à moi seul. »",
      points: [
        "<b>1. Stop</b> : la mise en ligne attend, on ne « regarde après ».",
        "<b>2. Reproduire</b> : en environnement, avec les mêmes données.",
        "<b>3. Trancher</b> : front, API ou données — avec la preuve.",
        "<b>4. Remonter</b> : impact, périmètre touché, proposition (reporter ou corriger)."
      ],
      example: "[Exemple : une mise en ligne reportée de deux heures a évité un incident visible par des milliers d'utilisateurs.]",
      trap: "Décider seul de reporter ou de corriger : ton rôle est de fournir la preuve, la décision appartient au PO et au responsable de livraison."
    },
    {
      id: "q-urgence", theme: "situations",
      q: "Comment passes-tu d'une campagne planifiée à une campagne d'urgence ?",
      short: "« Je réduis le périmètre au flux critique, je garde les cas de non-régression, et je documente ce que je n'ai pas testé. »",
      points: [
        "<b>Périmètre</b> : le flux qui fait gagner ou perdre de l'argent d'abord.",
        "<b>Non-régression</b> : le socle de cas qui protège le reste.",
        "<b>Traçabilité</b> : ce qui n'a pas été testé est écrit noir sur blanc.",
        "<b>Après</b> : la dette de test est planifiée, pas oubliée."
      ],
      example: "[Exemple : une campagne réduite à 30 cas critiques a permis une mise en production le jour même, avec la suite planifiée pour le sprint suivant.]",
      trap: "Dire « je teste tout, vite » : en urgence, c'est le périmètre réduit et documenté qui sauve la mise."
    },
    {
      id: "q-desaccord", theme: "situations",
      q: "Un PO refuse de corriger un défaut que tu as classé bloquant. Comment réagis-tu ?",
      short: "« Je présente la preuve, l'impact utilisateur, et je propose une alternative. Si la décision est assumée, je la trace et je passe à autre chose. »",
      points: [
        "<b>Preuve d'abord</b> : impact réel, pas opinion — capture, log, scénario.",
        "<b>Alternative</b> : contournement documenté ou correction différée avec date.",
        "<b>Décision tracée</b> : qui a décidé, quand, et avec quelle justification.",
        "<b>Pas de veto caché</b> : je ne bloque pas silencieusement une release."
      ],
      example: "[Exemple : un désaccord tranché par un test en conditions réelles a convaincu le PO en dix minutes.]",
      trap: "Prendre le désaccord personnellement ou bloquer la release sans dire pourquoi : le conflit se joue sur les faits, jamais sur les personnes."
    },

    /* ---------- Profil & parcours ---------- */
    {
      id: "q-motivation", theme: "profil",
      q: "Pourquoi ce poste, maintenant ?",
      short: "« Le contexte, le produit et la squad. Je peux refaire chez vous ce que j'ai fait ailleurs, et je veux le faire sur ce domaine. »",
      points: [
        "<b>Le contexte</b> : [ce qui t'attire dans l'entreprise ou le groupe].",
        "<b>Le produit</b> : [ce qui te parle dans le domaine métier].",
        "<b>La squad</b> : [ce que tu as compris de l'équipe et du mode de travail].",
        "<b>Le transfert</b> : [ce que tu apportes dès la première semaine]."
      ],
      example: "[Exemple : un poste précédent où le domaine était nouveau mais le type de produit identique — la découverte a pris deux semaines, pas deux mois.]",
      trap: "« Parce que je cherche un poste » : c'est vrai partout, donc ça ne dit rien de ce poste-ci."
    },
    {
      id: "q-30jours", theme: "profil",
      q: "Que ferais-tu dans tes trente premiers jours ?",
      short: "« Les deux premières semaines : découvrir le produit, les règles et la squad. Les deux suivantes : une première campagne sur un flux réel, avec un retour d'équipe. »",
      points: [
        "<b>Semaines 1–2</b> : documentation, parcours utilisateur, observation des cérémonies.",
        "<b>Semaines 3–4</b> : première campagne encadrée, un flux réel de bout en bout.",
        "<b>En continu</b> : une question par jour, des notes écrites, pas de silence.",
        "<b>Objectif mesurable</b> : [un livrable concret à J+30]."
      ],
      example: "[Exemple : sur un précédent poste, une première campagne en deux semaines a mis en évidence un manque de couverture sur un flux critique.]",
      trap: "« Je verrai sur place » : sans plan, on ne peut pas te juger sur ce que tu as fait."
    },
    {
      id: "q-formation", theme: "profil",
      q: "Comment te formes-tu en continu ?",
      short: "« Je lis la documentation des outils que j'utilise, je passe une certification quand elle sert le poste, et je pratique sur de vrais cas, pas sur des tutoriels. »",
      points: [
        "<b>Certifications</b> : [celle que tu détiens, avec la date ; celle visée si applicable].",
        "<b>Pratique</b> : [un outil que tu as appris récemment, sur quoi].",
        "<b>Veille</b> : [une source régulière : documentation, communauté, conférences].",
        "<b>Transfert</b> : ce que j'apprends, je le partage à la squad."
      ],
      example: "[Exemple : une certification passée en six mois, puis un atelier de 45 minutes pour la squad.]",
      trap: "Évoquer des formations sans lien avec le poste : la question porte sur ta capacité à monter en compétence sur ce qui te sera demandé."
    }
  ]
});