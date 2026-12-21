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
    external: ' (external site)',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    email: 'Email',
    cv: 'Download the CV (PDF)',
    updated: 'Updated on',
  },
  home: {
    title: 'Natan Viardot · Bachelor 3 Cybersecurity & Networks',
    description:
      'Natan Viardot, third-year Bachelor in Cybersecurity and Networks at Ingetis Paris. Seeking a work-study placement or an internship of at least 80 days. CCNA 200-301 in preparation.',
    titleLine: 'Bachelor 3 Cybersecurity & Networks — seeking a work-study placement / internship ≥ 80 days',
    lede: 'After a BTS CIEL, IT support experience at IADS Paris, as Technology Support Officer, from 2024 to 2026.',
    rhythm: 'Work-study schedule of 3 weeks in a company and 1 week at school, at Ingetis Paris.',
    location: 'Île-de-France · open to mobility in France',
    skillsTitle: 'Technical skills',
    pathTitle: 'Experience & education',
    projectsTitle: 'The 4 projects',
    defensesTitle: 'Test my defenses',
    defensesLead:
      'Teaching simulation based on the real rules of the public repositories. No request is sent to a real system.',
    contactTitle: 'Contact',
    contactLead: 'Email, LinkedIn, GitHub and CV.',
  },
  skills: [
    {
      title: 'Networks',
      text: 'TCP/IP, VLAN, routing, firewall and VPN. CCNA 200-301 in preparation.',
      techs: 'TCP/IP, VLAN, routing, firewall, VPN',
    },
    {
      title: 'Systems',
      text: 'Windows Server, Active Directory, Linux, SSH and Tailscale.',
      techs: 'Windows Server, Active Directory, Linux, SSH, Tailscale',
    },
    {
      title: 'Security & automation',
      text: 'Hardening, EDR, monitoring and automation.',
      techs: 'Hardening, EDR, Zabbix, Ansible, Terraform, Python, Bash, SQL',
    },
  ],
  experience: {
    jobTitle: 'Technology Support Officer',
    jobPlace: 'IADS Paris',
    jobPeriod: '2024–2026',
    jobBullets: [
      'Hardening of Windows and Linux systems',
      'Deployment and monitoring of EDR solutions',
      'Active Directory administration, firewall configuration and VLAN segmentation',
      'Automation of administration tasks in Python and SQL',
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
      proof: 'AWS environment simulated with LocalStack, policies checked with Checkov and automated tests in CI.',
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
      proof: '100 automated tests, 83% coverage, CI and CodeQL green.',
    },
    badge: {
      name: 'IoT badge reader',
      line: 'An IoT badge reader with a Raspberry Pi and a SQL database.',
      context: 'Read a badge and keep the event.',
      work: [
        'Design the reader on a Raspberry Pi.',
        'Handle the SQL schema and the logging of badge events.',
      ],
      stack: ['Raspberry Pi', 'SQL'],
      proof: 'BTS CIEL project (private repository) — reader design on Raspberry Pi, SQL schema and logging of badge events.',
    },
  },
  projectFields: {
    context: 'Context',
    work: 'Work',
    stack: 'Stack',
    proof: 'Evidence',
  },
  legal: {
    title: 'Legal notice',
    description: 'Notices for Natan Viardot’s site: GitHub Pages hosting, data and contact.',
    intro: 'This site presents the background and projects of Natan Viardot. It is served on voidlark.me.',
    hostingH: 'Hosting',
    hostingP: 'The pages are static and served by GitHub Pages. The source repository is',
    dataH: 'Data',
    dataP:
      'No account, no form, no cookie set by the site, no tracker. One local script runs the teaching simulation. Any access log belongs to the host.',
    contactH: 'Contact',
    contactP: 'Public contact goes through email, LinkedIn, GitHub and the CV.',
  },
  defenses: {
    run: 'Run the simulation',
    idle: 'Choose a scenario, then run the simulation.',
    scenarios: [
      {
        id: 'ssrf',
        tab: 'SSRF',
        title: 'SSRF request to 169.254.169.254',
        action: 'Simulate a request to the metadata address.',
        result: 'Request stopped before any outbound connection. SecAPI returns ssrf_blocked.',
        excerptLabel: 'Excerpt from app/security/ssrf.py',
        excerpt:
          'if is_blocked_ip(ip):\n    raise AppError("ssrf_blocked", "Adresse non publique refusée.", 400)',
        repo: 'https://github.com/thorfinn2/voidlark-secapi',
        repoLabel: 'voidlark-secapi',
        nodes: ['Visitor', 'SSRF check', '169.254.169.254'],
      },
      {
        id: 'ssh',
        tab: 'SSH',
        title: 'Unauthorized SSH connection',
        action: 'Simulate SSH from a host outside group:admin and tag:admin.',
        result: 'Default deny. The Tailscale policy allows SSH only from the expected sources, to vl-admin.',
        excerptLabel: 'Excerpt from policy/tailscale/policy.hujson',
        excerpt:
          '"src": "tag:linux",\n"deny": ["root", "vl-admin"]',
        repo: 'https://github.com/thorfinn2/voidlark-homelab',
        repoLabel: 'voidlark-homelab',
        nodes: ['Unauthorized host', 'Tailscale ACL', 'tag:linux'],
      },
      {
        id: 'cloud',
        tab: 'Cloud',
        title: 'Public S3 bucket or exposed SSH',
        action: 'Simulate drift: a public bucket or SSH opened to the Internet.',
        result: 'The remediation Lambda closes the exposure. Checkov checks the Terraform in CI.',
        excerptLabel: 'Excerpt from lambda/remediation/handler.py',
        excerpt:
          'if rule_exposes_ssh(permission):\n    revoked_ingress += _revoke_permission(...)',
        repo: 'https://github.com/thorfinn2/voidlark-cloudlab',
        repoLabel: 'voidlark-cloudlab',
        nodes: ['Drift', 'Checkov + Lambda', 'Exposure closed'],
      },
    ],
  },
  notFound: {
    title: 'Page not found',
    description: 'This address does not match any page of Natan Viardot’s site.',
    lede: 'This address leads nowhere on the site.',
    back: 'Back to the home page',
  },
};
