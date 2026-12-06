import type { Dict } from './fr';

// 简体中文。面向招聘方,语气专业、简洁。
export const zh: Dict = {
  ui: {
    skip: '跳到正文',
    mainNav: '主导航',
    langLabel: '语言',
    nav: { home: '首页', projects: '项目', blog: '博客', contact: '联系' },
    footerNote: '静态网站，无追踪器，无表单。',
    footerNav: '页脚',
    notices: '网站说明',
    rss: 'RSS 订阅',
    factsLabel: '要点',
    external: '（外部网站）',
    status: '进行中',
    privateRepo: '仓库目前为私有。',
    rssTitle: '笔记',
  },
  facts: [
    'BTS CIEL（已取得，法国两年制网络与网络安全文凭）',
    'Bachelor Cyber et Réseaux（在读）',
    'CCNA（备考中）',
    '寻找工学交替（alternance）岗位',
  ],
  skills: [
    {
      title: '网络',
      text: 'IPv4 与 IPv6 编址、VLAN、交换与路由，均在实验拓扑中实践。我能读懂地址规划，并说明子网掩码的取值理由。',
    },
    {
      title: 'CCNA',
      text: '认证备考中，尚未通过。我针对考纲反复练习子网划分、VLSM、交换、路由以及网络安全相关内容。',
    },
    {
      title: 'Linux',
      text: '命令行、权限管理、SSH 与 systemd 服务。我记录的加固措施（SSH、ufw、系统更新）均可回滚，并在 homelab 仓库中进行版本管理。',
    },
    {
      title: '云',
      text: '虚拟网络、身份与权限、加密以及自动修复，用 Terraform 在 cloudlab 实验中描述，并通过 Checkov 检查。',
    },
    {
      title: '安全',
      text: '最小权限原则、密钥不入代码仓库、日志记录、SSRF 防护，以及通过 security.txt 披露漏洞。我希望通过工学交替岗位，在团队中实践这些做法。',
    },
  ],
  projects: {
    'voidlark-cloudlab':
      '默认安全的 AWS 网络，用 Terraform 描述并在 LocalStack 上运行，无需 AWS 账户：VPC、规则顺序有据可依的无状态 NACL、加密存储桶、流日志。一个 Lambda 函数会自动关闭对互联网开放的 SSH 或公开的存储桶。通过 Checkov 与自动化测试验证。局限：模拟器只响应 API，并不真正过滤数据包。',
    'voidlark-secapi':
      '基于 FastAPI 的被动网络工具 API：子网计算、VLSM、DNS、TLS 证书、HTTP 安全响应头评分。核心是 SSRF 防护：拒绝混淆写法的地址，屏蔽私有网段与云元数据地址，并固定解析结果。100 个测试，83% 覆盖率，配有 CI 与 CodeQL。仅供本地演示；本仓库不部署公开服务。',
    'voidlark-homelab':
      '以代码方式管理的家庭实验网络：在 CI 中测试的最小权限 Tailscale 策略、基于 Ansible 的可回滚 Linux 加固、Datadog 监控和威胁模型。仓库不执行任何部署，也不包含任何密钥。',
  },
  home: {
    title: 'Void Lark · 网络与安全',
    description:
      'Void Lark 的作品集与实验笔记：已取得 BTS CIEL，在读 Bachelor Cyber et Réseaux，备考 CCNA，正在寻找工学交替（alternance）岗位。',
    kicker: '作品集 · 网络与安全',
    lede: '我搭建的实验环境，我都能当面讲清楚：做了什么、为什么这样做，以及测试证明不了什么。我已取得 BTS CIEL（法国两年制网络与网络安全文凭），目前在读 Bachelor Cyber et Réseaux，并在备考 CCNA（尚未通过）。我正在寻找网络、Linux、云或安全运维方向的工学交替（alternance）学徒岗位。',
    actionProjects: '查看项目',
    actionContact: '联系方式',
    skillsTitle: '技能',
    skillsLead: '以下是我在实验环境中实际练习的内容。CCNA 尚未通过。',
    projectsTitle: '项目',
    projectsLeadPublic: '三个公开的实验项目，均在持续进行中。',
    projectsLeadPrivate:
      '三个进行中的实验项目。GitHub 仓库目前为私有，卡片仅作描述，不提供链接。',
    blogTitle: '博客',
    blogLead: '实验笔记，用于沉淀方法、便于重做。',
    allNotes: '全部笔记',
  },
  projectsPage: {
    title: '项目',
    description: 'Void Lark 的实验项目：cloudlab、secapi 与 homelab，涵盖云、应用安全与网络。',
    kickerPublic: '公开的实验项目',
    kickerPrivate: '进行中的实验项目',
    ledePublic: '每张卡片都链接到对应的 GitHub 仓库。',
    ledePrivate: 'GitHub 仓库目前为私有，卡片仅描述项目，不提供链接。',
    ledeCommon: '“进行中”徽章表示内容仍可能变化。每个实验项目也会说明其测试无法证明什么。',
  },
  contact: {
    title: '联系方式',
    descriptionEmail: (email: string) => `通过 ${email} 或 GitHub 联系 Void Lark。`,
    descriptionNoEmail: '请通过 GitHub 联系 Void Lark。之后可能会增设本域名下的专用工作邮箱。',
    kickerEmail: '两种联系方式',
    kickerNoEmail: '公开联系渠道',
    ledeEmail:
      '如需洽谈工学交替（alternance）岗位，或对某篇笔记有疑问，请写信至本域名下的工作邮箱，或通过 GitHub 联系。安全问题请按 security.txt 的说明报告。',
    ledeNoEmail:
      '洽谈工学交替（alternance）岗位、询问笔记内容或报告问题，请通过 GitHub 联系。待邮箱建好后，可能会增设 voidlark.me 下的专用工作邮箱。本站不公布任何个人邮箱地址。',
    github: 'GitHub 主页',
    repo: '本站源码仓库',
    issues: '仓库 Issues',
    security: 'security.txt',
  },
  legal: {
    title: '网站说明',
    description: 'Void Lark 网站说明：GitHub Pages 托管、无追踪器及联系渠道。',
    kicker: '网站',
    intro: (handle: string) =>
      `本站以 <strong>Void Lark</strong> 之名发布，关联的 GitHub 账号为 ${handle}。`,
    hostingH: '托管',
    hostingP: '页面均为静态页面，由 GitHub Pages 提供服务。',
    repoPublic: (repo: string) => `源码仓库为 ${repo}。`,
    repoPrivate: '源码仓库目前为私有。',
    dataH: '数据与访问统计',
    dataP:
      '无账号、无表单，本站不设置 Cookie，也没有追踪器。访问日志（如有）由托管方持有，并非本站页面中加入的工具。仅有一个很小的脚本（<code>lang.js</code>），用于在浏览器本地存储中记住您选择的语言，并在首次访问首页时根据浏览器的语言设置选择语言。它不会连接任何服务器，也不会发送任何数据。',
    contactH: '联系与安全',
    contactP: (contact: string, security: string, email: string) =>
      `联系方式见“${contact}”页面${email ? `，以及工作邮箱 ${email}` : ''}。安全问题请按 ${security}（GitHub 主页）的说明报告，请勿在信息中附带不必要的个人数据。`,
    contentH: '内容',
    contentP: (domain: string, hasEmail: boolean) =>
      `这些笔记是学习练习，先用法语撰写，再翻译成英语和中文。笔记可能存在错误，不构成专业建议。域名 ${domain} 用于提供本站${hasEmail ? '，并在已设置时用于同域名下的工作邮箱' : ''}。`,
  },
  blog: {
    title: '博客',
    description:
      'Void Lark 的实验笔记：网络、CCNA、Linux 与安全。前几篇是待完善的模板。',
    kicker: '实验',
    lede: '这些实验笔记先用法语撰写，再翻译成英语和中文，随课程与实操逐步积累。文章顶部带有横幅的是模板：方法已经过实际推演，文字则供日后复用。',
    empty: '暂无已发布的笔记。',
  },
  post: {
    kicker: '笔记',
    published: '发布于',
    topics: '主题',
    templateNote:
      '笔记模板。下面的方法是一个完整的示例，供复制并按需修改。它不是官方考试题目。',
    pager: '更多笔记',
    older: '较早：',
    newer: '较新：',
    all: '全部笔记',
  },
  rss: {
    description: '实验笔记：网络、CCNA、Linux 与安全。',
  },
  notFound: {
    title: '页面未找到',
    description: '此地址在 Void Lark 网站上没有对应的页面。',
    lede: '此地址在本站上没有对应内容。',
    back: '返回首页',
  },
};
