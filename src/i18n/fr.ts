// Textes français (langue par défaut). Les autres langues suivent exactement cette forme.
export const fr = {
  ui: {
    skip: 'Aller au contenu',
    mainNav: 'Navigation principale',
    langLabel: 'Langue',
    nav: { home: 'Accueil', projects: 'Projets', blog: 'Blog', contact: 'Contact' },
    footerNote: 'Site statique, sans pisteur, sans formulaire.',
    footerNav: 'Pied de page',
    notices: 'Mentions',
    rss: 'Flux RSS',
    factsLabel: 'Repères',
    external: ' (site externe)',
    status: 'En cours',
    privateRepo: 'Dépôt privé pour l’instant.',
    rssTitle: 'notes',
  },
  facts: [
    'BTS CIEL (obtenu)',
    'Bachelor Cyber et Réseaux (en cours)',
    'CCNA en cours',
    'Recherche d’alternance',
  ],
  skills: [
    {
      title: 'Réseaux',
      text: 'Adressage IPv4 et IPv6, VLAN, commutation et routage sur des topologies de labo. Je sais lire un plan d’adressage et justifier un masque.',
    },
    {
      title: 'CCNA',
      text: 'Certification en cours, pas encore obtenue. Je m’entraîne sur le subnetting, le VLSM, la commutation, le routage et les notions de sécurité réseau du programme.',
    },
    {
      title: 'Linux',
      text: 'Ligne de commande, droits, SSH et services systemd. Le durcissement que je documente (SSH, ufw, mises à jour) est réversible et versionné dans le dépôt homelab.',
    },
    {
      title: 'Cloud',
      text: 'Réseau virtuel, identités, chiffrement et remédiation automatique, décrits en Terraform dans le lab cloudlab et vérifiés par Checkov.',
    },
    {
      title: 'Sécurité',
      text: 'Moindre privilège, secrets hors du dépôt, journaux, contrôles anti-SSRF, divulgation via security.txt. Je cherche une alternance pour pratiquer cela en équipe.',
    },
  ],
  projects: {
    'voidlark-cloudlab':
      'Réseau AWS sécurisé par défaut, décrit en Terraform et exécuté sur LocalStack, sans compte AWS : VPC, NACL sans état dont l’ordre des règles est justifié, buckets chiffrés, flow logs. Une Lambda referme un SSH ouvert à Internet ou un bucket public. Vérifié par Checkov et des tests. Limite : l’émulateur répond aux API, il ne filtre aucun paquet.',
    'voidlark-secapi':
      'API FastAPI d’outils réseau passifs : sous-réseaux, VLSM, DNS, certificats TLS, note des en-têtes HTTP. Le point central est la protection contre le SSRF : adresses obfusquées rejetées, plages privées et métadonnées cloud bloquées, résolution épinglée. 100 tests, 83 % de couverture, CI et CodeQL. Démonstration en local, pas de service public ouvert depuis ce dépôt.',
    'voidlark-homelab':
      'Homelab géré comme du code : politique Tailscale en moindre privilège testée en CI, durcissement Linux réversible avec Ansible, supervision Datadog, modèle de menaces. Le dépôt ne déploie rien et ne contient aucun secret.',
  } as Record<string, string>,
  home: {
    title: 'Void Lark · réseaux et sécurité',
    description:
      'Portfolio et notes de Void Lark, BTS CIEL, Bachelor Cyber et Réseaux et CCNA en cours, en recherche d’alternance.',
    kicker: 'Portfolio · réseaux et sécurité',
    lede: 'Je construis des labos que je peux défendre à l’oral : ce que j’ai mis en place, pourquoi, et ce que le test ne prouve pas. J’ai un BTS CIEL, je prépare un Bachelor Cyber et Réseaux et le CCNA (pas encore obtenu), et je cherche une alternance en réseaux, Linux, cloud ou sécurité opérationnelle.',
    actionProjects: 'Voir les projets',
    actionContact: 'Contact',
    skillsTitle: 'Compétences',
    skillsLead: 'Ce que je pratique en labo. Le CCNA n’est pas encore obtenu.',
    projectsTitle: 'Projets',
    projectsLeadPublic: 'Trois labos ouverts, tous en cours.',
    projectsLeadPrivate:
      'Trois labos en cours. Les dépôts GitHub sont privés pour l’instant : les cartes les décrivent sans lien.',
    blogTitle: 'Blog',
    blogLead: 'Notes de labo, pour retenir une méthode et la refaire.',
    allNotes: 'Toutes les notes',
  },
  projectsPage: {
    title: 'Projets',
    description:
      'Labos de Void Lark : cloudlab, secapi et homelab. Travaux de cloud, de sécurité applicative et de réseaux.',
    kickerPublic: 'Labos ouverts',
    kickerPrivate: 'Labos en cours',
    ledePublic: 'Chaque carte mène au dépôt GitHub.',
    ledePrivate:
      'Les dépôts GitHub sont privés pour l’instant : les cartes décrivent les labos sans lien.',
    ledeCommon:
      'Le badge «\u00a0En cours\u00a0» veut dire que le contenu peut encore changer. Chaque labo indique aussi ce que le test ne prouve pas.',
  },
  contact: {
    title: 'Contact',
    descriptionEmail: (email: string) => `Contacter Void Lark : ${email}, ou via GitHub.`,
    descriptionNoEmail:
      'Contacter Void Lark via GitHub. Une adresse professionnelle du domaine pourra être ajoutée.',
    kickerEmail: 'Deux canaux',
    kickerNoEmail: 'Un canal public',
    ledeEmail:
      'Pour une alternance ou une question sur une note, écrivez à l’adresse professionnelle du domaine, ou passez par GitHub. Pour un signalement de sécurité, suivez security.txt.',
    ledeNoEmail:
      'Pour une alternance, une question sur une note, ou un signalement, le canal public est GitHub. Une adresse professionnelle sur voidlark.me pourra être ajoutée une fois la boîte créée. Aucune adresse personnelle n’est publiée.',
    github: 'Profil GitHub',
    repo: 'Dépôt de ce site',
    issues: 'Issues du dépôt',
    security: 'security.txt',
  },
  legal: {
    title: 'Mentions',
    description:
      'Mentions du site Void Lark : hébergement GitHub Pages, absence de pisteurs et canaux de contact.',
    kicker: 'Site',
    intro: (handle: string) =>
      `Ce site est publié sous le nom <strong>Void Lark</strong>. Le compte GitHub associé est ${handle}.`,
    hostingH: 'Hébergement',
    hostingP: 'Les pages sont statiques et servies par GitHub Pages.',
    repoPublic: (repo: string) => `Le dépôt source est ${repo}.`,
    repoPrivate: 'Le dépôt source est privé pour l’instant.',
    dataH: 'Données et mesure d’audience',
    dataP:
      'Pas de compte, pas de formulaire, pas de cookie déposé par le site, pas de pisteur. Le journal d’accès éventuel est celui de l’hébergeur, pas un outil ajouté dans ces pages. Un seul petit script (<code>lang.js</code>) mémorise votre choix de langue dans le navigateur (stockage local) et, à la première visite de la page d’accueil, choisit la langue d’après les réglages du navigateur. Il ne contacte aucun serveur et ne transmet rien.',
    contactH: 'Contact et sécurité',
    contactP: (contact: string, security: string, email: string) =>
      `Le contact passe par la page ${contact}${email ? ` et l’adresse professionnelle ${email}` : ''}. Un signalement de sécurité suit ${security} (profil GitHub) : pas de donnée personnelle inutile dans le message.`,
    contentH: 'Contenu',
    contentP: (domain: string, hasEmail: boolean) =>
      `Les notes sont des travaux d’apprentissage, rédigées en français puis traduites en anglais et en chinois. Elles peuvent contenir des erreurs et ne sont pas un conseil professionnel. Le domaine ${domain} sert le site${hasEmail ? ' et, le cas échéant, une boîte professionnelle du même domaine' : ''}.`,
  },
  blog: {
    title: 'Blog',
    description:
      'Notes de labo de Void Lark : réseaux, CCNA, Linux et sécurité. Les premiers billets sont des modèles à compléter.',
    kicker: 'Labo',
    lede: 'Notes de labo écrites en français, puis traduites en anglais et en chinois, au fil des cours et des TP. Un modèle se reconnaît au bandeau en tête d’article : la méthode est travaillée, le texte est fait pour être repris.',
    empty: 'Aucune note publiée pour l’instant.',
  },
  post: {
    kicker: 'Note',
    published: 'Publié le',
    topics: 'Sujets',
    templateNote:
      'Modèle de note. La méthode ci-dessous est un exemple travaillé, prévu pour être recopié et adapté. Ce n’est pas un sujet d’examen officiel.',
    pager: 'Autres notes',
    older: 'Plus ancienne\u00a0: ',
    newer: 'Plus récente\u00a0: ',
    all: 'Toutes les notes',
  },
  rss: {
    description: 'Notes de labo : réseaux, CCNA, Linux et sécurité.',
  },
  notFound: {
    title: 'Page introuvable',
    description: 'Cette adresse ne correspond à aucune page du site Void Lark.',
    lede: 'Cette adresse ne mène nulle part sur le site.',
    back: 'Retour à l’accueil',
  },
};

export type Dict = typeof fr;
