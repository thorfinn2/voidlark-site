import type { Dict } from './fr';

export const en: Dict = {
  ui: {
    skip: 'Skip to content',
    mainNav: 'Main',
    langLabel: 'Language',
    nav: {
      skills: 'Skills',
      path: 'Background',
      projects: 'Projects',
      contact: 'Contact',
    },
    footerNav: 'Footer',
    notices: 'Legal notice',
    notes: 'Notes',
    rss: 'RSS feed',
    external: ' (external site)',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    email: 'Email',
    updated: 'Updated on',
  },
  home: {
    title: 'Natan Viardot · Bachelor 3 Cybersecurity & Networks',
    description:
      'Natan Viardot, third-year Bachelor in Cybersecurity and Networks at Ingetis Paris. Seeking a work-study placement or an internship of at least 80 days. CCNA 200-301 in preparation.',
    titleLine: 'Bachelor 3 Cybersecurity & Networks — seeking a work-study placement / internship ≥ 80 days',
    lede: 'After a BTS CIEL, IT support experience at IADS Paris, as Technology Support Officer, from 2024 to 2026.',
    rhythm: 'Work-study schedule of 3 weeks in a company and 1 week at school, at Ingetis Paris.',
    skillsTitle: 'Technical skills',
    pathTitle: 'Experience & education',
    projectsTitle: 'The 4 projects',
    contactTitle: 'Contact',
    contactLead: 'Email, LinkedIn and GitHub. No phone number is published.',
  },
  skills: [
    {
      title: 'Networks',
      text: 'CCNA 200-301 in preparation. IPv4 addressing, subnetting and VLSM, practiced in the lab notes.',
      techs: 'IPv4, VLSM, subnetting',
    },
    {
      title: 'Systems',
      text: 'Linux, SSH and reversible hardening described in the homelab. Least-privilege Tailscale remote access.',
      techs: 'Linux, SSH, Ansible, Tailscale',
    },
    {
      title: 'Security & automation',
      text: 'Outbound-request checks against SSRF, infrastructure described in Terraform, Checkov controls and CI.',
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
        title: 'Bachelor 3 Cybersecurity & Networks',
        detail: 'Ingetis Paris, RNCP level 6, in progress',
      },
      {
        title: 'BTS CIEL',
        detail: 'Degree completed',
      },
      {
        title: 'CCNA 200-301 in preparation',
        detail: 'Preparation in progress',
      },
    ],
  },
  projects: {
    homelab: {
      name: 'Homelab',
      line: 'An administration network described as code.',
      context: 'It must be clear who can reach which machine, and Linux must be hardened without losing access.',
      work: [
        'Write a default-deny Tailscale policy, tested in CI.',
        'Describe reversible Linux hardening with Ansible.',
        'Document Datadog monitoring and a threat model.',
      ],
      stack: ['Tailscale', 'Ansible', 'Datadog', 'Python'],
      proof: 'Public repository, GitHub CI green.',
    },
    cloudlab: {
      name: 'Cloudlab',
      line: 'A default-secure AWS network, with no AWS account.',
      context: 'SSH opened to the Internet, or a public bucket, must be closable.',
      work: [
        'Describe the VPC, subnets and NACLs in Terraform.',
        'Encrypt the buckets and record flow logs.',
        'Have a Lambda close world-open SSH or a public bucket.',
      ],
      stack: ['Terraform', 'LocalStack', 'Checkov', 'Python'],
      proof: 'Public repository, GitHub CI green. LocalStack filters no packets.',
    },
    secapi: {
      name: 'SecAPI',
      line: 'An API of passive network tools, with an SSRF guard.',
      context: 'A tool that queries a URL must not reach an internal address.',
      work: [
        'Expose VLSM calculation, DNS, TLS certificates and HTTP headers.',
        'Refuse a non-public target before any connection.',
        'Cover the code with tests, CI and CodeQL.',
      ],
      stack: ['Python', 'FastAPI', 'CodeQL'],
      proof: 'Public repository, CI and CodeQL green. The README states 100 tests and 83% coverage.',
    },
    badge: {
      name: 'IoT badge reader',
      line: 'An IoT badge reader with a Raspberry Pi and a SQL database.',
      context: 'Read a badge and keep the event.',
      work: [
        'Build the reader on a Raspberry Pi.',
        'Store the events in a SQL database.',
      ],
      stack: ['Raspberry Pi', 'SQL'],
      proof: 'Presented as a finished project. No public GitHub repository found.',
    },
  },
  projectFields: {
    context: 'Context',
    work: 'Work',
    stack: 'Stack',
    proof: 'Evidence',
    noRepo: 'No public GitHub repository',
  },
  projectsPage: {
    title: 'Projects',
    description: 'The four projects of Natan Viardot: homelab, cloudlab, secapi and an IoT badge reader.',
    lede: 'The same sheet for each project: what it does, the context, the work, the stack and the evidence.',
  },
  contact: {
    title: 'Contact',
    description: 'Contact Natan Viardot by email, LinkedIn or GitHub.',
    lede: 'Email, LinkedIn and GitHub. No phone number is published.',
  },
  legal: {
    title: 'Legal notice',
    description: 'Notices for Natan Viardot’s site: GitHub Pages hosting, data and contact.',
    intro: 'This site presents the background and projects of Natan Viardot. It is served on voidlark.me.',
    hostingH: 'Hosting',
    hostingP: 'The pages are static and served by GitHub Pages. The source repository is',
    dataH: 'Data',
    dataP:
      'No account, no form, no cookie set by the site, no tracker, no script. Any access log belongs to the host.',
    contactH: 'Contact',
    contactP: 'Public contact goes through email, LinkedIn and GitHub. No phone number is published.',
    contentH: 'Content',
    contentP:
      'The notes are learning exercises. They may contain mistakes and are not professional advice.',
  },
  blog: {
    title: 'Notes',
    description: 'Lab notes by Natan Viardot: VLSM for the CCNA 200-301, and SSH access to a Linux VM.',
    lede: 'Two short notes. A banner marks a template meant to be reused, not an official exam question.',
    empty: 'No notes published yet.',
  },
  post: {
    published: 'Published on',
    topics: 'Topics',
    templateNote:
      'Template note. The method below is a worked example, meant to be copied and adapted. It is not an official exam question.',
    pager: 'More notes',
    older: 'Older: ',
    newer: 'Newer: ',
    all: 'All notes',
  },
  rss: {
    description: 'Lab notes by Natan Viardot.',
  },
  notFound: {
    title: 'Page not found',
    description: 'This address does not match any page of Natan Viardot’s site.',
    lede: 'This address leads nowhere on the site.',
    back: 'Back to the home page',
    english: 'Page introuvable. Retour à l’accueil.',
  },
};
