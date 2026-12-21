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
    external: ' (site externe)',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    email: 'Email',
    cv: 'Télécharger le CV (PDF)',
    updated: 'Mis à jour le',
  },
  home: {
    title: 'Natan Viardot · Bachelor 3 Cybersécurité & Réseaux',
    description:
      'Natan Viardot, Bachelor 3 Cybersécurité et Réseaux à Ingetis Paris. Recherche d’alternance ou de stage d’au moins 80 jours. CCNA 200-301 en préparation.',
    titleLine: 'Bachelor 3 Cybersécurité & Réseaux — recherche alternance / stage ≥ 80 jours',
    lede: 'Après un BTS CIEL, expérience de support IT chez IADS Paris, comme Technology Support Officer, de 2024 à 2026.',
    rhythm: 'Alternance au rythme de 3 semaines en entreprise et 1 semaine à l’école, à Ingetis Paris.',
    location: 'Île-de-France · mobilité France',
    skillsTitle: 'Compétences techniques',
    pathTitle: 'Expérience & Formation',
    projectsTitle: 'Les 4 projets',
    defensesTitle: 'Tester mes défenses',
    defensesLead:
      'Simulation pédagogique, basée sur les règles réelles des dépôts publics. Aucune requête n’est envoyée vers un système réel.',
    contactTitle: 'Contact',
    contactLead: 'Email, LinkedIn, GitHub et CV.',
  },
  skills: [
    {
      title: 'Réseaux',
      text: 'TCP/IP, VLAN, routage, pare-feu et VPN. CCNA 200-301 en préparation.',
      techs: 'TCP/IP, VLAN, routage, pare-feu, VPN',
    },
    {
      title: 'Systèmes',
      text: 'Windows Server, Active Directory, Linux, SSH et Tailscale.',
      techs: 'Windows Server, Active Directory, Linux, SSH, Tailscale',
    },
    {
      title: 'Sécurité & Automatisation',
      text: 'Durcissement, EDR, supervision et automatisation.',
      techs: 'Durcissement, EDR, Zabbix, Ansible, Terraform, Python, Bash, SQL',
    },
  ],
  experience: {
    jobTitle: 'Technology Support Officer',
    jobPlace: 'IADS Paris',
    jobPeriod: '2024–2026',
    jobBullets: [
      'Durcissement des systèmes Windows et Linux',
      'Déploiement et suivi de solutions EDR',
      'Administration Active Directory, configuration pare-feu et segmentation VLAN',
      'Automatisation de tâches d’administration en Python et SQL',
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
      proof: 'Environnement AWS simulé sous LocalStack, politiques vérifiées par Checkov et tests automatisés en CI.',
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
      proof: '100 tests automatisés, 83 % de couverture, CI et CodeQL au vert.',
    },
    badge: {
      name: 'Lecteur de badge IoT',
      line: 'Badgeuse IoT avec un Raspberry Pi et une base SQL.',
      context: 'Lire un badge et conserver le passage.',
      work: [
        'Concevoir le lecteur sur Raspberry Pi.',
        'Gérer le schéma SQL et la journalisation des passages.',
      ],
      stack: ['Raspberry Pi', 'SQL'],
      proof: 'Projet BTS CIEL (dépôt privé) — conception du lecteur sur Raspberry Pi, schéma SQL et journalisation des passages.',
    },
  },
  projectFields: {
    context: 'Contexte',
    work: 'Réalisation',
    stack: 'Stack',
    proof: 'Preuve',
  },
  legal: {
    title: 'Mentions',
    description: 'Mentions du site de Natan Viardot : hébergement GitHub Pages, données et contact.',
    intro: 'Ce site présente le parcours et les projets de Natan Viardot. Il est servi sur voidlark.me.',
    hostingH: 'Hébergement',
    hostingP: 'Les pages sont statiques et servies par GitHub Pages. Le dépôt source est',
    dataH: 'Données',
    dataP:
      'Pas de compte, pas de formulaire, pas de cookie déposé par le site, pas de pisteur. Un seul script local anime la simulation pédagogique. Le journal d’accès éventuel est celui de l’hébergeur.',
    contactH: 'Contact',
    contactP: 'Le contact public passe par l’email, LinkedIn, GitHub et le CV.',
  },
  defenses: {
    run: 'Lancer la simulation',
    idle: 'Choisissez un scénario, puis lancez la simulation.',
    scenarios: [
      {
        id: 'ssrf',
        tab: 'SSRF',
        title: 'Requête SSRF vers 169.254.169.254',
        action: 'Simuler une requête vers l’adresse de métadonnées.',
        result: 'Requête interceptée avant toute connexion sortante. SecAPI répond ssrf_blocked.',
        excerptLabel: 'Extrait de app/security/ssrf.py',
        excerpt:
          'if is_blocked_ip(ip):\n    raise AppError("ssrf_blocked", "Adresse non publique refusée.", 400)',
        repo: 'https://github.com/thorfinn2/voidlark-secapi',
        repoLabel: 'voidlark-secapi',
        nodes: ['Visiteur', 'Contrôle SSRF', '169.254.169.254'],
      },
      {
        id: 'ssh',
        tab: 'SSH',
        title: 'Connexion SSH non autorisée',
        action: 'Simuler un SSH depuis un poste hors group:admin et tag:admin.',
        result: 'Refus par défaut. La politique Tailscale n’autorise le SSH que depuis les sources prévues, vers vl-admin.',
        excerptLabel: 'Extrait de policy/tailscale/policy.hujson',
        excerpt:
          '"src": "tag:linux",\n"deny": ["root", "vl-admin"]',
        repo: 'https://github.com/thorfinn2/voidlark-homelab',
        repoLabel: 'voidlark-homelab',
        nodes: ['Poste non autorisé', 'ACL Tailscale', 'tag:linux'],
      },
      {
        id: 'cloud',
        tab: 'Cloud',
        title: 'Bucket S3 ouvert ou SSH exposé',
        action: 'Simuler une dérive : bucket public ou SSH ouvert à Internet.',
        result: 'La Lambda de remédiation referme l’exposition. Checkov contrôle le Terraform en CI.',
        excerptLabel: 'Extrait de lambda/remediation/handler.py',
        excerpt:
          'if rule_exposes_ssh(permission):\n    revoked_ingress += _revoke_permission(...)',
        repo: 'https://github.com/thorfinn2/voidlark-cloudlab',
        repoLabel: 'voidlark-cloudlab',
        nodes: ['Dérive', 'Checkov + Lambda', 'Exposition refermée'],
      },
    ],
  },
  notFound: {
    title: 'Page introuvable',
    description: 'Cette adresse ne correspond à aucune page du site de Natan Viardot.',
    lede: 'Cette adresse ne mène nulle part sur le site.',
    back: 'Retour à l’accueil',
  },
};

export type Dict = typeof fr;
