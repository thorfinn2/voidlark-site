import type { Dict } from './fr';

export const en: Dict = {
  ui: {
    skip: 'Skip to content',
    mainNav: 'Main',
    langLabel: 'Language',
    nav: { home: 'Home', projects: 'Projects', blog: 'Blog', contact: 'Contact' },
    footerNote: 'Static site, with no trackers and no forms.',
    footerNav: 'Footer',
    notices: 'Legal notice',
    rss: 'RSS feed',
    factsLabel: 'At a glance',
    external: ' (external site)',
    status: 'In progress',
    privateRepo: 'Private repository for now.',
    rssTitle: 'notes',
  },
  facts: [
    'BTS CIEL (French 2-year degree in networks and cybersecurity)',
    'Bachelor in Cybersecurity and Networks (in progress)',
    'CCNA in progress',
    'Seeking a work-study apprenticeship (alternance)',
  ],
  skills: [
    {
      title: 'Networks',
      text: 'IPv4 and IPv6 addressing, VLANs, switching and routing on lab topologies. I can read an addressing plan and justify a mask.',
    },
    {
      title: 'CCNA',
      text: 'The certification is in progress, not passed. I practice subnetting, VLSM, switching, routing and the network-security topics on the exam outline.',
    },
    {
      title: 'Linux',
      text: 'Shell, permissions, SSH and systemd. The hardening I document (SSH, ufw, updates) is reversible and versioned in the homelab repository.',
    },
    {
      title: 'Cloud',
      text: 'Virtual networking, identities, encryption and automatic remediation, described in Terraform in the cloudlab and checked with Checkov.',
    },
    {
      title: 'Security',
      text: 'Least privilege, secrets kept out of the repository, logging, SSRF controls, and disclosure through security.txt. I want a work-study placement to practice this within a team.',
    },
  ],
  projects: {
    'voidlark-cloudlab':
      'A default-secure AWS network, described in Terraform and applied on LocalStack with no AWS account: VPC, stateless NACLs whose rule order is justified, encrypted buckets, flow logs. A Lambda closes world-open SSH or a public bucket. Checked with Checkov and tests. Limit: the emulator answers APIs; it does not filter packets.',
    'voidlark-secapi':
      'A FastAPI toolbox of passive network tools: subnets, VLSM, DNS, TLS certificates, HTTP security-header grades. The core is the SSRF guard: obfuscated addresses rejected, private and cloud-metadata ranges blocked, pinned resolution. 100 tests, 83% coverage, CI and CodeQL. Local demo only; this repository does not deploy a public service.',
    'voidlark-homelab':
      'A homelab managed as code: a least-privilege Tailscale policy tested in CI, reversible Linux hardening with Ansible, Datadog monitoring and a threat model. The repository deploys nothing and stores no secrets.',
  },
  home: {
    title: 'Void Lark · Networks and security',
    description:
      'Portfolio and lab notes by Void Lark: BTS CIEL, Bachelor in Cybersecurity and Networks (in progress) and CCNA in progress. Seeking a work-study apprenticeship (alternance).',
    kicker: 'Portfolio · networks and security',
    lede: 'I build labs I can defend out loud: what I set up, why, and what the test does not prove. I hold a BTS CIEL (a French 2-year degree in networks and cybersecurity), I am studying for a Bachelor in Cybersecurity and Networks, and I am preparing the CCNA (not passed yet). I am looking for a work-study apprenticeship (alternance) in networking, Linux, cloud or operational security.',
    actionProjects: 'View projects',
    actionContact: 'Contact',
    skillsTitle: 'Skills',
    skillsLead: 'What I practice in the lab. The CCNA is not passed yet.',
    projectsTitle: 'Projects',
    projectsLeadPublic: 'Three open labs, all in progress.',
    projectsLeadPrivate:
      'Three labs in progress. The GitHub repositories are private for now: the cards describe them without links.',
    blogTitle: 'Blog',
    blogLead: 'Lab notes, to retain a method and be able to repeat it.',
    allNotes: 'All notes',
  },
  projectsPage: {
    title: 'Projects',
    description:
      'Void Lark labs: cloudlab, secapi and homelab. Cloud, application security and networking work.',
    kickerPublic: 'Open labs',
    kickerPrivate: 'Labs in progress',
    ledePublic: 'Each card links to its GitHub repository.',
    ledePrivate:
      'The GitHub repositories are private for now: the cards describe the labs without links.',
    ledeCommon:
      'The “In progress” badge means the content may still change. Each lab also states what its tests do not prove.',
  },
  contact: {
    title: 'Contact',
    descriptionEmail: (email: string) => `Contact Void Lark at ${email}, or through GitHub.`,
    descriptionNoEmail:
      'Contact Void Lark through GitHub. A professional address on the domain may be added.',
    kickerEmail: 'Two channels',
    kickerNoEmail: 'One public channel',
    ledeEmail:
      'For a work-study placement or a question about a note, write to the professional address on this domain, or use GitHub. For a security report, follow security.txt.',
    ledeNoEmail:
      'For a work-study placement, a question about a note or a report, the public channel is GitHub. A professional address on voidlark.me may be added once the mailbox exists. No personal address is published.',
    github: 'GitHub profile',
    repo: 'Source repository of this site',
    issues: 'Repository issues',
    security: 'security.txt',
  },
  legal: {
    title: 'Legal notice',
    description:
      'Notices for the Void Lark site: GitHub Pages hosting, no trackers, and contact channels.',
    kicker: 'Site',
    intro: (handle: string) =>
      `This site is published under the name <strong>Void Lark</strong>. The associated GitHub account is ${handle}.`,
    hostingH: 'Hosting',
    hostingP: 'The pages are static and served by GitHub Pages.',
    repoPublic: (repo: string) => `The source repository is ${repo}.`,
    repoPrivate: 'The source repository is private for now.',
    dataH: 'Data and analytics',
    dataP:
      'No account, no form, no cookie set by the site, no tracker. Any access log belongs to the host, not to a tool added to these pages. A single small script (<code>lang.js</code>) remembers your language choice in your browser (local storage) and, on a first visit to the home page, picks the language from your browser settings. It contacts no server and sends nothing.',
    contactH: 'Contact and security',
    contactP: (contact: string, security: string, email: string) =>
      `Contact goes through the ${contact} page${email ? ` and the professional address ${email}` : ''}. A security report follows ${security} (GitHub profile): please include no unnecessary personal data in the message.`,
    contentH: 'Content',
    contentP: (domain: string, hasEmail: boolean) =>
      `The notes are learning exercises, written in French and translated into English and Chinese. They may contain mistakes and are not professional advice. The ${domain} domain serves the site${hasEmail ? ' and, where set up, a professional mailbox on the same domain' : ''}.`,
  },
  blog: {
    title: 'Blog',
    description:
      'Void Lark lab notes on networking, CCNA, Linux and security. The first posts are templates to be completed.',
    kicker: 'Lab',
    lede: 'Lab notes written in French, then translated into English and Chinese, as coursework and labs go along. A template is marked by a banner at the top of the article: the method is worked through, the text is meant to be reused.',
    empty: 'No notes published yet.',
  },
  post: {
    kicker: 'Note',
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
    description: 'Lab notes: networking, CCNA, Linux and security.',
  },
  notFound: {
    title: 'Page not found',
    description: 'This address does not match any page of the Void Lark site.',
    lede: 'This address leads nowhere on the site.',
    back: 'Back to the home page',
  },
};
