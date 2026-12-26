/* =====================================================================
   PITCHS À L'ORAL — le premier pitch est la présentation (avec le bloc
   « Introduction 20 secondes »), les suivants sont les missions dans
   l'ordre conseillé, le dernier est la conclusion. Chaque pitch :
   - des blocs « say » (texte à réciter entre guillemets)
   - des blocs « list » (points de passage)
   - des « relances » optionnelles (questions probables, réponses en
     une phrase)
   ===================================================================== */
window.PREP = window.PREP || {};
Object.assign(window.PREP, {

  pitches: [
    {
      id: "intro", tab: "Présentation 1 min", dur: "60 s",
      title: "Introduction — le parcours en trois époques",
      when: "Étape 4 · juste après le tour de table et les questions sur le projet",
      blocks: [
        {
          label: "Introduction 20 secondes (format court, si l'entretien est court ou si on te coupe)",
          type: "say",
          text: "« Je suis Prénom Nom, [ton métier]. [X] ans d'expérience, dont [X] ans en [domaine]. Je teste le web, le mobile et l'API. Retenez : [ta phrase d'accroche]. »"
        },
        {
          label: "À dire — la présentation d'une minute",
          type: "say",
          text: "« Mon parcours tient en trois époques. Première époque : [client/secteur], [dates]. [Ce que tu as fait en une phrase.] Deuxième époque : [client/secteur], [dates]. [Ce que tu as fait en une phrase.] Troisième époque : [client/secteur], [dates]. [Ce que tu as fait en une phrase.] Aujourd'hui, je cherche [ce qui te motive pour ce poste]. Je commence par la mission la plus proche de votre besoin. »"
        },
        {
          label: "Points de passage, si on te coupe",
          type: "list",
          items: [
            "Le métier en une phrase : [ce que tu testes, sur quoi].",
            "L'ancienneté : [X] ans, dont [X] ans en [domaine du poste].",
            "La phrase d'accroche : [la qualité que tu veux leur laisser en tête]."
          ]
        }
      ],
      relances: [
        "« Pourquoi ce poste, maintenant ? » → [ta réponse en une phrase, ancrée sur le poste, pas sur le marché]."
      ]
    },
    {
      id: "mission-a", tab: "Mission A · 5 min", dur: "5 min",
      title: "Mission A — [client] : [rôle] sur [produit / périmètre]",
      when: "Étape 4 · en premier, car c'est la plus proche du poste visé",
      blocks: [
        {
          label: "Accroche à dire (30 s, le socle à connaître)",
          type: "say",
          text: "« [Client] : [produit en une phrase], [chiffre qui situe l'échelle]. J'en étais [rôle], [durée]. Je concevais les cas de bout en bout, je testais sur [environnement], et je portais le Go/NoGo. Mon territoire de prédilection : [fonctionnalité]. »"
        },
        {
          label: "1 · Contexte et équipe",
          type: "list",
          items: [
            "[Client] : [secteur, taille, ce que fait le produit].",
            "Squad : PO, [X] développeurs, [X] QA, Scrum Master. Parties prenantes : [qui].",
            "Mon rôle : [lead QA / QA, périmètre, ce que j'assumais seul]."
          ]
        },
        {
          label: "2 · Processus de test, dans l'ordre",
          type: "list",
          items: [
            "Analyse des US et des critères d'acceptation, en 3 Amigos.",
            "Plan de test, jeux de données, puis exécution manuelle et automatisée.",
            "Anomalies : criticité, description, logs, captures. Suivi jusqu'à la clôture.",
            "Reporting : [indicateur que tu suivais], présenté à [qui]."
          ]
        },
        {
          label: "3 · Outils, reliés à la fiche de poste",
          type: "list",
          items: [
            "[Outil de gestion des tests] : [usage précis].",
            "[Outil d'API / réseau] : [usage précis].",
            "[Outil mobile / cloud] : [usage précis]."
          ]
        },
        {
          label: "Réussite à raconter",
          type: "say",
          text: "« [Résultat concret, avec un nombre] : [ce que tu as fait, ce que ça a évité ou gagné]. »"
        }
      ],
      relances: [
        "« Comment relevais-tu les anomalies ? » → [format, criticité, preuve jointe].",
        "« Qu'est-ce qui t'a le plus challengé ? » → [un problème réel, ce que tu as fait, le résultat]."
      ]
    },
    {
      id: "mission-b", tab: "Mission B · 5 min", dur: "5 min",
      title: "Mission B — [client] : [rôle] sur [produit / périmètre]",
      when: "Étape 4 · en second, pour le second angle du poste",
      blocks: [
        {
          label: "Accroche à dire (30 s, le socle à connaître)",
          type: "say",
          text: "« [Client] : [produit en une phrase], [chiffre qui situe l'échelle]. J'y étais [rôle], [durée]. Je testais [périmètre : web / API / données]. Point fort : [ce qui te distingue sur cette mission]. »"
        },
        {
          label: "1 · Contexte et équipe",
          type: "list",
          items: [
            "[Client] : [secteur, taille, produit].",
            "Équipe : [composition], dont [X] QA. Parties prenantes : [qui].",
            "Mon périmètre : [ce que tu couvrais, ce qui relevait d'autres]."
          ]
        },
        {
          label: "2 · Processus de test, dans l'ordre",
          type: "list",
          items: [
            "Revue des spécifications et des critères d'acceptation.",
            "Jeux de données, exécution, puis vérification au-delà de l'écran : [API / base de données / files].",
            "Anomalies tracées, suivies en revue quotidienne, clôturées avec preuve.",
            "Reporting hebdomadaire : [indicateur]."
          ]
        },
        {
          label: "3 · Ce qui te rend différent sur cette mission",
          type: "list",
          items: [
            "[Spécificité métier : une règle, un produit, une contrainte que tu connais à fond].",
            "[Outil ou technique que tu as introduit ou maîtrisé]."
          ]
        },
        {
          label: "Réussite à raconter",
          type: "say",
          text: "« [Résultat concret, avec un nombre] : [contexte, action, résultat]. »"
        }
      ],
      relances: [
        "« Comment vérifiais-tu au-delà du front ? » → [Postman, SQL, logs : un exemple précis].",
        "« Une fois où tu as challengé le PO ? » → [la discussion, la décision, le résultat]."
      ]
    },
    {
      id: "mission-c", tab: "Mission C · 2 min", dur: "2 min",
      title: "Mission C — [client] : [rôle] (si le temps le permet)",
      when: "Étape 4 · seulement si le temps le permet",
      blocks: [
        {
          label: "Accroche à dire (20 s)",
          type: "say",
          text: "« [Client] : [produit en une phrase]. J'y étais [rôle], [durée]. Je testais [périmètre]. »"
        },
        {
          label: "Points de passage",
          type: "list",
          items: [
            "Contexte et équipe en deux phrases.",
            "Ta contribution la plus visible : [une chose précise].",
            "Ce que tu en gardes pour ce poste : [un transfert]."
          ]
        },
        {
          label: "Réussite à raconter",
          type: "say",
          text: "« [Résultat concret, avec un nombre] : [en une phrase]. »"
        }
      ]
    },
    {
      id: "conclusion", tab: "Conclusion · 45 s", dur: "45 s",
      title: "Conclusion — trois raisons, une question",
      when: "Étape 6 · dernière minute",
      blocks: [
        {
          label: "À dire",
          type: "say",
          text: "« Merci pour cet échange. Trois raisons pour ce poste : le contexte, [raison 1] ; le produit, [raison 2] ; la squad, [raison 3]. Je peux le refaire chez vous. Quelles sont vos prochaines étapes ? »"
        },
        {
          label: "Les trois raisons, en une phrase chacune",
          type: "list",
          items: [
            "Le contexte : [ce que tu as retenu de leur présentation].",
            "Le produit : [ce qui te parle dans le domaine].",
            "La squad : [ce que tu as compris de l'équipe et du mode de travail]."
          ]
        }
      ]
    }
  ]
});