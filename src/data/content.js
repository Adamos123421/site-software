/* All the text of the site. Change a sentence here and every place that shows it follows. */

export const EMAIL = 'adamsirri45@gmail.com';

/* What I can do, each pointing to the work that proves it. */
export const SKILLS = [
  { to: 'w-api', title: 'Backends et API', text: "Des API Node.js testées, protégées et déployées, comme celle qui répond dans le chat de ce site.", link: "L'API de l'assistant de ce site" },
  { to: 'w-hcpapp', title: 'Microservices et gRPC', text: 'Un backend en C découpé en services Docker qui se parlent en gRPC, derrière une application mobile et un tableau de bord web.', link: "Application de collecte de l'HCP" },
  { to: 'w-rag', title: 'LLM et RAG', text: "Des assistants qui retrouvent l'information dans vos documents avant de répondre, avec un reranker quand la précision compte.", link: 'Classification par RAG, HCP' },
  { to: 'w-hcp', title: 'LLM en local', text: "Un modèle qui tourne sur vos serveurs, sans envoyer vos données dehors, branché sur vos documents.", link: "Assistant RAG des enquêteurs de l'HCP" },
  { to: 'w-immo', title: 'Agents et serveurs MCP', text: "Des agents qui appellent vos API comme des outils, derrière une couche qui protège les identifiants.", link: 'Agents pour agences immobilières' },
  { to: 'w-study', title: 'Applications web', text: 'React côté client, Spring Boot ou Node.js côté serveur, une architecture en couches ou orientée services.', link: "Plateforme d'aide aux études" },
  { to: 'w-scrum', title: 'Scrum', text: 'Backlog en user stories, estimation en story points, sprints suivis au Kanban et au burndown, vélocité mesurée.', link: 'Projet DonProche sur Jira' },
  { to: 'w-cicd', title: 'Tests et CI/CD', text: "Des tests automatisés qui tournent sans clé ni coût, une image Docker, un déploiement vérifié par un contrôle de santé.", link: "Tests et déploiement de l'API" }
];

export const CONSOLE = [
  ['09:41', 'RAG', '10 candidats remontés, le reranker BGE retient Coursier'],
  ['09:42', 'MCP', 'crm.get_property appelé, fiche 308 Hills renvoyée'],
  ['09:43', 'LLM', 'Taux de chômage à Fès calculé à partir des documents'],
  ['09:44', 'OSINT', 'Annuaire de données personnelles bloqué', true],
  ['09:45', 'Spring', 'Théière en argent trouvée dans le catalogue']
];

export const WORKS = [
  {
    "id": "w-api",
    "themes": ["ia", "apps"],
    "title": "L'API de l'assistant de ce site",
    "meta": "Projet · Node.js et OpenAI · en ligne",
    "paras": [
      "Le chat en bas à droite parle à une API que j'ai écrite en Node.js avec Express. Elle répond aux questions sur mon parcours à partir de mon profil, avec l'API Responses d'OpenAI, et garde la mémoire de chaque conversation.",
      "Chaque message passe des contrôles écrits dans le code, qui tiennent même si le modèle se laisse convaincre : modération avant le modèle, budget de tokens par visiteur et pour tout le site, détection d'une fuite des instructions, et conversation fermée après trois messages refusés. 19 tests la vérifient avec un faux client OpenAI, sans clé ni coût."
    ],
    "tags": ["Node.js", "Express", "OpenAI", "Garde-fous", "node:test", "Docker", "Fly.io"],
    "demo": {
      "name": "api",
      "className": "d-api",
      "label": "Démonstration : une question sur le parcours d'Adam traverse les contrôles de l'API et reçoit une réponse gardée en mémoire. Puis une demande de script Python est refusée, comptée comme avertissement et pas gardée en mémoire.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-hcpapp",
    "themes": ["apps"],
    "title": "Application de collecte statistique de l'HCP, web et mobile",
    "meta": "Haut Commissariat au Plan · stage 2026",
    "paras": [
      "J'ai développé entièrement l'application avec laquelle les enquêteurs remplissent les questionnaires sur le terrain, depuis leur téléphone, et que l'équipe suit depuis le web.",
      "Le backend est écrit en C, avec PostgreSQL. Il est découpé en microservices conteneurisés avec Docker, qui communiquent en gRPC : chaque service garde un seul rôle. L'assistant RAG des enquêteurs est l'un d'eux."
    ],
    "tags": ["C", "PostgreSQL", "gRPC", "Docker", "Microservices", "Web et mobile"],
    "demo": {
      "name": "hcpapp",
      "className": "d-hcpapp",
      "label": "Démonstration : un enquêteur remplit un questionnaire sur son téléphone et l'envoie, le service Collecte le transmet en gRPC au service Données qui l'enregistre dans PostgreSQL, et le tableau de bord web l'affiche.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-scrum",
    "themes": ["methode"],
    "title": "Scrum sur Jira : backlog, sprint et vélocité",
    "meta": "INSEA · projet DonProche, en équipe de quatre",
    "paras": [
      "DonProche est une plateforme de dons entre voisins, menée en Scrum sur Jira. Nous avons écrit 27 user stories au format INVEST, estimées à 113 story points sur l'échelle 1, 2, 3, 5, 8, 13 et priorisées en MoSCoW. Une story qui dépasserait 8 points est découpée.",
      "Le sprint 1 dure deux semaines, avec un objectif : un membre peut s'inscrire, faire vérifier son profil et publier une annonce. 24 points sont engagés, suivis au Kanban et au burndown chart. 16 sont livrés selon la Definition of Done, c'est la vélocité de l'équipe, et la story non terminée repart au backlog du sprint suivant."
    ],
    "tags": ["Scrum", "Jira", "User stories INVEST", "MoSCoW", "Story points", "Burndown", "Vélocité"],
    "demo": {
      "name": "scrum",
      "className": "d-scrum",
      "label": "Démonstration d'une itération Scrum : planification de 5 stories pour 24 points, deux semaines de sprint où les stories passent de À faire à Terminé pendant que le burndown descend de 24 à 8 points, revue avec une vélocité de 16 points, puis rétrospective où la story DP-13 repart au backlog du sprint 2.",
      "ex": "Projet DonProche · sprint 1"
    }
  },
  {
    "id": "w-cicd",
    "themes": ["methode"],
    "title": "Tests, Docker et déploiement continu",
    "meta": "Projet · l'API de ce site",
    "paras": [
      "L'API de l'assistant de ce site est couverte par 19 tests automatisés avec node:test. Un faux client OpenAI les rend gratuits et rapides : ils vérifient la mémoire, chaque garde-fou et le budget de tokens sans jamais appeler le modèle.",
      "Elle est empaquetée dans une image Docker et déployée sur Fly.io, où un contrôle de santé interroge /api/health toutes les 30 secondes. Un workflow GitHub Actions enchaîne tout : à chaque push, il lance les tests ; sur main, s'ils passent, il déploie sur Fly.io puis vérifie que l'API répond. Un test qui échoue arrête tout avant le déploiement."
    ],
    "tags": ["CI/CD", "GitHub Actions", "node:test", "Docker", "Fly.io", "Health check"],
    "demo": {
      "name": "cicd",
      "className": "d-cicd",
      "label": "Démonstration d'un pipeline CI/CD : un premier push fait échouer un test, rien n'est déployé. Un second push corrige le problème : les 19 tests passent, l'image Docker est construite, l'API est déployée sur Fly.io et répond au contrôle de santé.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-rag",
    "themes": ["ia"],
    "title": "Classification des emplois par RAG et reranker",
    "meta": "Haut Commissariat au Plan · stage 2026",
    "paras": [
      "Pour classer un type d'emploi déclaré selon la nomenclature officielle, un RAG extrait les 10 candidats les plus proches depuis la nomenclature stockée dans un fichier JSON.",
      "Un reranker BGE relit ensuite chaque candidat face à la saisie et retient le plus compatible : la recherche ratisse large, le reranker tranche."
    ],
    "tags": ["RAG", "BGE reranker", "Python"],
    "demo": {
      "name": "nomen",
      "className": "d-nomen",
      "label": "Démonstration : un emploi est saisi, le RAG remonte 10 candidats de la nomenclature, puis le reranker BGE les réordonne et retient Coursier.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-hcp",
    "themes": ["ia"],
    "title": "Assistant RAG des enquêteurs de l'HCP, sur un LLM local",
    "meta": "Haut Commissariat au Plan · stage 2026",
    "paras": [
      "Un assistant basé sur un LLM local avec une architecture RAG : on lui demande par exemple le chômage dans une ville, il retrouve les documents de l'HCP qui en parlent, en fait la synthèse et calcule le résultat à partir de leur contenu.",
      "Le modèle tourne en local : les documents ne partent pas chez un fournisseur extérieur. L'assistant est un des microservices de l'application de collecte, et parle aux autres en gRPC."
    ],
    "tags": ["LLM local", "RAG", "gRPC", "Docker"],
    "demo": {
      "name": "hcp",
      "className": "d-hcp",
      "label": "Démonstration : on demande le taux de chômage à Fès, le RAG retrouve l'enquête emploi, et le LLM local répond avec le calcul, pendant que les microservices échangent en gRPC.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-immo",
    "themes": ["ia", "apps"],
    "title": "Agents IA et serveur MCP pour agences immobilières",
    "meta": "Freelance · 2024 à 2026",
    "paras": [
      "Des agents IA connectés au CRM d'agences immobilières. Les agents immobiliers les pilotent depuis WhatsApp et leur délèguent des tâches qu'ils faisaient auparavant à la main.",
      "J'ai écrit le serveur MCP qui expose toutes les actions du CRM sous forme d'outils appelés via ses API, la couche sécurisée qui stocke les identifiants de chaque agent immobilier et exécute les appels authentifiés, et un agent personnalisé pour chaque utilisateur, avec sa mémoire et son contexte."
    ],
    "tags": ["MCP", "Tool calling", "Python", "Node.js", "Architecture orientée services"],
    "demo": {
      "name": "immo",
      "className": "d-immo",
      "label": "Démonstration : un agent immobilier demande sur WhatsApp l'appartement 308 Hills, l'IA appelle le CRM via le serveur MCP et la couche sécurisée, puis lui renvoie les détails de l'appartement.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-ca",
    "themes": ["ia"],
    "title": "Assistant LLM sur la qualité des données",
    "meta": "Crédit Agricole · stage 2026",
    "paras": [
      "J'ai conçu de bout en bout un assistant à base de LLM qui répond aux questions des agents sur la qualité des données. Il est en service auprès d'eux. Ce n'est pas un RAG : les KPI sont donnés au modèle dans son contexte.",
      "Ces KPI viennent des pipelines que j'ai construits, qui chargent environ 48 millions de lignes par jour dans un data lake Azure, puis des notebooks Databricks / Spark qui calculent le volume, la complétude et la régularité des arrivées."
    ],
    "tags": ["LLM", "Azure", "Databricks", "Spark", "Power BI"],
    "demo": {
      "name": "ca",
      "className": "d-ca",
      "label": "Démonstration : les données arrivent dans le data lake, le volume d'un domaine passe sous son historique, une alerte se déclenche et l'assistant explique pourquoi à partir des KPI.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-study",
    "themes": ["ia", "apps"],
    "title": "Plateforme d'aide aux études par l'IA",
    "meta": "Projet académique",
    "paras": [
      "Une plateforme qui regroupe les dossiers de cours des étudiants, en Node.js avec un backend Spring Boot. L'agent répond directement quand il le peut, et n'appelle le RAG via MCP que quand la question porte sur les cours : la recherche ne tourne que quand elle sert."
    ],
    "tags": ["RAG", "MCP", "Node.js", "Spring Boot", "Architecture orientée services"],
    "demo": {
      "name": "study",
      "className": "d-study",
      "label": "Démonstration : une question générale reçoit une réponse directe, une question sur le cours déclenche un appel au RAG via MCP qui retrouve le bon chapitre.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-shop",
    "themes": ["apps"],
    "title": "Site de vente en React et Spring Boot, avec un agent en chat",
    "meta": "Good Apps, startup · stage 2024",
    "paras": [
      "En équipe, nous avons construit un site web pour des vendeurs : React.js côté client, un serveur Spring Boot derrière. Un agent IA en chat aide le client : il écrit ce qu'il veut, et l'agent retrouve l'article dans le catalogue."
    ],
    "tags": ["React.js", "Spring Boot", "Architecture en couches", "Agent IA"],
    "demo": {
      "name": "shop",
      "className": "d-shop",
      "label": "Démonstration : un client demande une théière à offrir pour moins de 30 €, l'agent cherche dans le catalogue et propose la Théière en argent.",
      "ex": "Exemple"
    }
  },
  {
    "id": "w-osint",
    "themes": ["ia"],
    "title": "Outil d'OSINT pour journalistes",
    "meta": "Projet · Python et LLM",
    "paras": [
      "On lui donne un nom et un contexte, il reconstitue le parcours public de la personne sous forme de graphe. Le LLM planifie les recherches, les lance sur SearXNG ou Bright Data, interroge Légifrance, Pappers, la HATVP et les PDF publics, puis extrait les faits.",
      "Chaque lien est recoupé : confirmé, source unique ou contradictoire. La déontologie est dans le code : uniquement des faits d'intérêt public, sites de courtiers de données bloqués. Le modèle tourne avec Ollama en local ou via Claude ou OpenAI, et une mémoire évite de relancer deux fois la même requête."
    ],
    "tags": ["Python", "LLM", "Ollama", "SearXNG", "Graphe"],
    "demo": {
      "name": "osint",
      "className": "d-osint",
      "label": "Démonstration : pour une personne fictive, l'outil lance des recherches dans Pappers, Légifrance et des PDF publics, écarte un annuaire de données personnelles, puis le graphe du parcours se construit avec des liens confirmés, à source unique ou contradictoires.",
      "ex": "Exemple · personne fictive"
    }
  }
];

export const THEMES = [
  ['ia', 'LLM, RAG et agents'],
  ['apps', 'Applications et architecture'],
  ['methode', 'Scrum et CI/CD']
];

export const TIMELINE = [
  { when: '2026', who: 'Crédit Agricole', what: 'stage', text: "Assistant LLM en service auprès des agents, pipelines vers un data lake Azure, notebooks Databricks / Spark et tableau de bord Power BI." },
  { when: '2026', who: 'Haut Commissariat au Plan', what: 'stage', text: "Application web et mobile de collecte développée entièrement : backend en C, PostgreSQL, microservices Docker en gRPC, assistant RAG sur LLM local." },
  { when: '2024 à 2026', who: 'Ingénieur IA freelance', text: "Agents IA et serveur MCP branchés sur le CRM d'agences immobilières, sites web en Node.js et Spring Boot." },
  { when: '2024', who: 'Good Apps', what: 'stage en startup', text: 'Site vendeur en React.js et Spring Boot, en équipe, avec un agent IA en chat.' },
  { when: 'Formation', who: 'INSEA', text: "Grande école d'ingénieurs réputée pour son enseignement de la statistique." }
];

export const ENGAGEMENTS = [
  { title: "Ateliers sur l'IA à Sofia (OIF)", text: "J'ai animé des ateliers pour des lycéens sur le fonctionnement de l'IA, des concepts de base jusqu'au mécanisme des têtes d'attention." },
  { title: "Assemblée des Jeunes pour l'Enfance (UNICEF Maroc)", text: "À l'UM6P, les jeunes participants ont proposé à l'État de nouvelles mesures innovantes pour la protection de l'enfance." }
];

export const ATTN_DEMO = {
  "name": "attn",
  "className": "d-attn",
  "label": "Illustration d'une tête d'attention : le mot il regarde surtout le mot chat.",
  "ex": "Une tête d'attention"
};
