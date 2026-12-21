export const fr = {
  ui: {
    skip: 'Aller au contenu',
    mainNav: 'Navigation principale',
    langLabel: 'Langue',
    nav: {
      skills: 'Compétences',
      path: 'Parcours',
      projects: 'Projets',
      contact: 'Contact',
    },
    footerNav: 'Pied de page',
    notices: 'Mentions',
    notes: 'Notes',
    rss: 'Flux RSS',
    external: ' (site externe)',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    email: 'Email',
    updated: 'Mis à jour le',
  },
  home: {
    title: 'Natan Viardot · Bachelor 3 Cybersécurité & Réseaux',
    description:
      'Natan Viardot, Bachelor 3 Cybersécurité et Réseaux à Ingetis Paris. Recherche d’alternance ou de stage d’au moins 80 jours. CCNA 200-301 en préparation.',
    titleLine: 'Bachelor 3 Cybersécurité & Réseaux — recherche alternance / stage ≥ 80 jours',
    lede: 'Après un BTS CIEL, expérience de support IT chez IADS Paris, comme Technology Support Officer, de 2024 à 2026.',
    rhythm: 'Alternance au rythme de 3 semaines en entreprise et 1 semaine à l’école, à Ingetis Paris.',
    skillsTitle: 'Compétences techniques',
    pathTitle: 'Expérience & Formation',
    projectsTitle: 'Les 4 projets',
    contactTitle: 'Contact',
    contactLead: 'Email, LinkedIn et GitHub. Aucun numéro de téléphone n’est publié.',
  },
  skills: [
    {
      title: 'Réseaux',
      text: 'CCNA 200-301 en préparation. Adressage IPv4, subnetting et VLSM, travaillés dans les notes de labo.',
      techs: 'IPv4, VLSM, subnetting',
    },
    {
      title: 'Systèmes',
      text: 'Linux, SSH et durcissement réversible décrits dans le homelab. Accès distant Tailscale en moindre privilège.',
      techs: 'Linux, SSH, Ansible, Tailscale',
    },
    {
      title: 'Sécurité & Automatisation',
      text: 'Contrôle des requêtes sortantes contre le SSRF, infrastructure décrite en Terraform, contrôles Checkov et CI.',
      techs: 'Python, FastAPI, Terraform, Checkov',
    },
  ],
  experience: {
    jobTitle: 'IADS Paris',
    jobPeriod: '2024–2026',
    jobBullets: [
      'Technology Support Officer',
      'IADS Paris',
      '2024–2026',
    ],
    school: [
      {
        title: 'Bachelor 3 Cybersécurité & Réseaux',
        detail: 'Ingetis Paris, RNCP niveau 6, en cours',
      },
      {
        title: 'BTS CIEL',
        detail: 'Diplôme obtenu',
      },
      {
        title: 'CCNA 200-301 en préparation',
        detail: 'Préparation en cours',
      },
    ],
  },
  projects: {
    homelab: {
      name: 'Homelab',
      line: 'Réseau d’administration décrit comme du code.',
      context: 'Il faut savoir qui peut joindre quelle machine, et durcir Linux sans se couper l’accès.',
      work: [
        'Écrire une politique Tailscale en refus par défaut, testée en CI.',
        'Décrire un durcissement Linux réversible avec Ansible.',
        'Documenter la supervision Datadog et un modèle de menaces.',
      ],
      stack: ['Tailscale', 'Ansible', 'Datadog', 'Python'],
      proof: 'Dépôt public, CI GitHub au vert.',
    },
    cloudlab: {
      name: 'Cloudlab',
      line: 'Réseau AWS sécurisé par défaut, sans compte AWS.',
      context: 'Un SSH ouvert à Internet ou un bucket public doit pouvoir être refermé.',
      work: [
        'Décrire le VPC, les sous-réseaux et les NACL en Terraform.',
        'Chiffrer les buckets et enregistrer les flow logs.',
        'Faire refermer par une Lambda un SSH ouvert ou un bucket public.',
      ],
      stack: ['Terraform', 'LocalStack', 'Checkov', 'Python'],
      proof: 'Dépôt public, CI GitHub au vert. LocalStack ne filtre aucun paquet.',
    },
    secapi: {
      name: 'SecAPI',
      line: 'API d’outils réseau passifs, avec contrôle SSRF.',
      context: 'Un outil qui interroge une URL ne doit pas atteindre une adresse interne.',
      work: [
        'Exposer le calcul VLSM, le DNS, le certificat TLS et les en-têtes HTTP.',
        'Refuser une cible non publique avant toute connexion.',
        'Couvrir le code par des tests, la CI et CodeQL.',
      ],
      stack: ['Python', 'FastAPI', 'CodeQL'],
      proof: 'Dépôt public, CI et CodeQL au vert. Le README indique 100 tests et 83 % de couverture.',
    },
    badge: {
      name: 'Lecteur de badge IoT',
      line: 'Badgeuse IoT avec un Raspberry Pi et une base SQL.',
      context: 'Lire un badge et conserver le passage.',
      work: [
        'Construire le lecteur sur Raspberry Pi.',
        'Enregistrer les passages dans une base SQL.',
      ],
      stack: ['Raspberry Pi', 'SQL'],
      proof: 'Projet présenté comme terminé. Aucun dépôt GitHub public trouvé.',
    },
  },
  projectFields: {
    context: 'Contexte',
    work: 'Réalisation',
    stack: 'Stack',
    proof: 'Preuve',
    noRepo: 'Pas de dépôt GitHub public',
  },
  projectsPage: {
    title: 'Projets',
    description: 'Les quatre projets de Natan Viardot : homelab, cloudlab, secapi et lecteur de badge IoT.',
    lede: 'Même fiche pour chaque projet : ce qu’il fait, le contexte, la réalisation, la stack et la preuve.',
  },
  contact: {
    title: 'Contact',
    description: 'Contacter Natan Viardot par email, LinkedIn ou GitHub.',
    lede: 'Email, LinkedIn et GitHub. Aucun numéro de téléphone n’est publié.',
  },
  legal: {
    title: 'Mentions',
    description: 'Mentions du site de Natan Viardot : hébergement GitHub Pages, données et contact.',
    intro: 'Ce site présente le parcours et les projets de Natan Viardot. Il est servi sur voidlark.me.',
    hostingH: 'Hébergement',
    hostingP: 'Les pages sont statiques et servies par GitHub Pages. Le dépôt source est',
    dataH: 'Données',
    dataP:
      'Pas de compte, pas de formulaire, pas de cookie déposé par le site, pas de pisteur, pas de script. Le journal d’accès éventuel est celui de l’hébergeur.',
    contactH: 'Contact',
    contactP: 'Le contact public passe par l’email, LinkedIn et GitHub. Aucun téléphone n’est publié.',
    contentH: 'Contenu',
    contentP:
      'Les notes sont des travaux d’apprentissage. Elles peuvent contenir des erreurs et ne sont pas un conseil professionnel.',
  },
  blog: {
    title: 'Notes',
    description: 'Notes de labo de Natan Viardot : VLSM pour le CCNA 200-301, et accès SSH d’une VM Linux.',
    lede: 'Deux notes courtes. Un bandeau signale un modèle à reprendre, pas un sujet d’examen officiel.',
    empty: 'Aucune note publiée pour l’instant.',
  },
  post: {
    published: 'Publié le',
    topics: 'Sujets',
    templateNote:
      'Modèle de note. La méthode ci-dessous est un exemple travaillé, prévu pour être recopié et adapté. Ce n’est pas un sujet d’examen officiel.',
    pager: 'Autres notes',
    older: 'Plus ancienne : ',
    newer: 'Plus récente : ',
    all: 'Toutes les notes',
  },
  rss: {
    description: 'Notes de labo de Natan Viardot.',
  },
  notFound: {
    title: 'Page introuvable',
    description: 'Cette adresse ne correspond à aucune page du site de Natan Viardot.',
    lede: 'Cette adresse ne mène nulle part sur le site.',
    back: 'Retour à l’accueil',
    english: 'Page not found. Back to the home page.',
  },
};

export type Dict = typeof fr;
