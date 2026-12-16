import type { Locale } from "./config";

/**
 * UI copy, in one place per locale.
 *
 * `en` is the source of truth: `Messages` is typed from it, so a key added in
 * English and forgotten in Chinese is a build error rather than an English
 * string leaking into a Chinese page at runtime.
 *
 * Proper nouns stay in their original form on purpose. Journal names, tool
 * names, degrees awarded by named institutions and the honour societies are
 * how the reader will recognise them and how they appear on the CV; a
 * translated journal title is harder to verify, not easier to read.
 */
const en = {
  nav: {
    home: "Home",
    about: "About",
    publications: "Publications",
    projects: "Projects",
    contact: "Contact",
    search: "Search",
    openMenu: "Open menu",
    toggleLanguage: "Switch language",
  },

  hero: {
    eyebrow: "From research to application",
    greeting: "Hi, I'm",
    name: "Xinyu Guo",
    ariaName: "Hi, I'm Xinyu Guo",
    currently: "currently",
    roles: [
      "AI researcher",
      "AI-native developer",
      "Founder",
      "Scientist",
      "Photographer",
    ],
    intro: "At Yale, I study how AI makes sense of genomic data. As an AI-native developer, I use code to test ideas, design research tools, and explore new interfaces.",
    ctaPrimary: "About me",
    ctaSecondary: "Selected work",
    ctaBook: "Book a 30-min call",
    scroll: "Scroll",
  },

  home: {
    selectedWork: "Selected work",
    products: "Selected products",
    publications: "Publications",
    projects: "Projects",
    viewAll: "View all",
  },

  about: {
    title: "About",
    name: "郭昕育 Xinyu Guo",
    role: "AI researcher, developer, and founder",
    location: "New Haven, CT",
    downloadCv: "Download CV",
    background: "What I work on",
    glance: "At a glance",
    glanceList: [
      ["Current role", "Postdoctoral Associate at Yale University"],
      ["Research", "Foundation models for genomics and AI agents for scientific research"],
      ["Education", "Ph.D. from USC, M.S. from Johns Hopkins, B.A. from WashU"],
      ["Industry", "AI research internship at Abbott Cancer Diagnostics (2026)"],
      ["Development", "Research software, open-source tools, and interactive prototypes"],
      ["Open to", "Research collaborations and conversations with founders and investors in AI and biotech"],
    ],
    researchAreas: "Research areas",
    technical: "Tools I use",
    experience: "Experience",
    education: "Education",
    bio: [
      "What can AI learn from DNA, RNA, and individual cells? At Yale, I work with Dr. Lucila Ohno-Machado to study that question. I also develop AI agents that help researchers use these models in their own work.",
      "I earned my Ph.D. in Computational Biology and Bioinformatics at USC. Before joining Yale, I spent a summer at Abbott Cancer Diagnostics evaluating how well genomic foundation models performed on data from patients with cancer.",
      "I often think best with a working prototype in front of me. That’s what I enjoy about vibe coding: I can describe an idea, try it out with AI, and learn from what doesn’t work.",
      "For example, I wanted to edit a chart in an AI-generated report without asking the model to rewrite the whole thing. That led to hotedit, an open-source tool for editing reports in the browser. Two of my other interests inspired RallyAI for tennis coaching and Doover for photo editing.",
      "Away from the keyboard, I’m often behind a camera. I especially enjoy photographing people in unguarded moments.",
    ],
    researchAreaList: [
      "Biological & genomic foundation models",
      "LLM agents for science & tool use",
      "Cancer genomics & precision oncology",
      "Variant-effect prediction (SNV, SV, fusion)",
      "Single-cell & spatial transcriptomics",
      "Self-supervised & contrastive learning",
      "Computer vision & on-device ML",
      "Benchmark design & model evaluation",
    ],
    experienceList: [
      {
        when: "2026 — now",
        what: "Postdoctoral Associate",
        where: "Yale University — foundation models & generative modeling",
      },
      {
        when: "Summer 2026",
        what: "AI Research Scientist Intern",
        where: "Abbott Cancer Diagnostics — genomic AI & precision oncology",
      },
      {
        when: "2022 — 2026",
        what: "Graduate Researcher",
        where: "University of Southern California — biological pathology AI/ML",
      },
      {
        when: "2020 — 2022",
        what: "Graduate Researcher",
        where: "Johns Hopkins University — statistical genetics, multi-omics",
      },
      {
        when: "2020",
        what: "Research Assistant",
        where: "Washington University in St. Louis — clinical informatics",
      },
    ],
    educationList: [
      {
        when: "2022 — 2026",
        what: "Ph.D., Computational Biology & Bioinformatics",
        where: "University of Southern California · Viterbi Fellow",
      },
      {
        when: "2020 — 2022",
        what: "M.S., Biostatistics",
        where: "Johns Hopkins University · Delta Omega Honor Society",
      },
      {
        when: "2018 — 2020",
        what: "B.A., Mathematics & Computer Science",
        where: "Washington University in St. Louis · Cum Laude",
      },
    ],
  },

  publications: {
    title: "Publications",
    subtitle:
      "Peer-reviewed research in genomics, statistics and cancer biology.",
    empty: "No publications match this filter.",
  },

  projects: {
    title: "Projects",
    subtitle: "Explore my research software, model evaluations, open-source tools, and creative projects.",
    empty: "No projects match this filter.",
  },

  contact: {
    title: "Get in touch",
    subtitle:
      "Have a question about my research or an idea we could explore together? I’d love to hear from you. Send me an email or pick a time to talk.",
    channels: "Email and profiles",
    email: "Email",
    github: "GitHub",
    linkedin: "LinkedIn",
    twitter: "Twitter",
    scholar: "Google Scholar",
    scholarNote: "Papers and citations",
    emailNote: "The easiest way to reach me",
    githubNote: "Explore my code and open-source projects",
    linkedinNote: "Connect with me on LinkedIn",
    twitterNote: "Notes on research and projects in progress",
  },

  filters: {
    type: "Type",
    all: "All",
    tag: "Topic",
  },

  common: {
    year: "Year",
    venue: "Venue",
    status: "Status",
    readMore: "Read more",
    /**
     * Shown wherever a Chinese page links into an English-only detail page.
     * Saying so up front is the honest version of a partial translation —
     * the alternative is a reader clicking through and finding out.
     */
    englishBody: "Full text in English",
    englishBodyNote:
      "Publication and project write-ups are in English. Titles and summaries here are translated.",
  },

  assistant: {
    tagline: "Ask about the research",
    cta: "Ask Locus",
  },

  footer: {
    rights: "All rights reserved.",
    sourceOn: "Source on GitHub",
  },
};
// Deliberately not `as const`: that would make every value a string *literal*
// type, so `Messages` would demand the exact English words and every Chinese
// translation would be a type error.

/** Every locale must supply exactly the keys English does. */
export type Messages = typeof en;

const zh: Messages = {
  nav: {
    home: "首页",
    about: "关于",
    publications: "论文",
    projects: "项目",
    contact: "联系",
    search: "搜索",
    openMenu: "打开菜单",
    toggleLanguage: "切换语言",
  },

  hero: {
    eyebrow: "从研究到应用",
    greeting: "你好，我是",
    name: "郭昕育",
    ariaName: "你好，我是郭昕育",
    currently: "当前身份",
    roles: ["AI 研究者", "AI 原生开发者", "创业者", "科学家", "摄影爱好者"],
    intro: "我在耶鲁大学研究 AI 如何解读基因组数据。作为 AI 原生开发者，我也用代码验证想法、开发科研工具，探索新的交互方式。",
    ctaPrimary: "关于我",
    ctaSecondary: "精选作品",
    ctaBook: "预约 30 分钟通话",
    scroll: "向下滚动",
  },

  home: {
    selectedWork: "精选作品",
    products: "精选产品",
    publications: "论文",
    projects: "项目",
    viewAll: "查看全部",
  },

  about: {
    title: "关于",
    name: "郭昕育 Xinyu Guo",
    role: "AI 研究者、开发者、创业者",
    location: "美国康涅狄格州纽黑文",
    downloadCv: "下载简历",
    background: "个人简介",
    glance: "个人概况",
    glanceList: [
      ["现职", "耶鲁大学博士后研究员"],
      ["研究方向", "基因组基础模型与科研 AI 智能体"],
      ["学历", "南加州大学博士（2026）· 约翰斯·霍普金斯硕士 · 圣路易斯华盛顿大学学士"],
      ["行业经历", "雅培癌症诊断部门 AI 研究实习（2026 年）"],
      ["开发方向", "科研软件、开源工具和交互原型"],
      ["交流合作", "欢迎科研合作，也期待与 AI 和生物科技领域的创业者、投资人交流"],
    ],
    researchAreas: "研究方向",
    technical: "技术栈",
    experience: "工作经历",
    education: "教育背景",
    bio: [
      "AI 能从 DNA、RNA 和单细胞数据中学到什么？这是我在耶鲁大学和 Lucila Ohno-Machado 教授一起研究的问题。我也开发 AI 智能体，帮助其他研究者在自己的课题中使用这些模型。",
      "我在南加州大学获得计算生物学与生物信息学博士学位。加入耶鲁之前，我曾在雅培癌症诊断部门实习，用肿瘤患者的数据评估基因组基础模型的表现。",
      "有些想法，我得先做出原型才能想清楚。这也是我喜欢 vibe coding 的原因：把想法讲给 AI 听，一起动手试一试，再看看哪里还能改进。",
      "比如，我想改一张 AI 生成的图表，却不想让模型重写整份报告。于是我做了 hotedit，一款可以直接在浏览器里编辑报告的开源工具。网球和摄影也给了我灵感，分别有了辅助网球训练的 RallyAI 和编辑照片的 Doover。",
      "工作之余，我常常带着相机出门。我尤其喜欢拍下人们自然流露神情的瞬间。",
    ],
    researchAreaList: [
      "生物与基因组基础模型",
      "面向科研的 LLM 智能体与工具调用",
      "癌症基因组学与精准肿瘤学",
      "变异效应预测（SNV、SV、融合基因）",
      "单细胞与空间转录组",
      "自监督与对比学习",
      "计算机视觉与端侧机器学习",
      "基准设计与模型评估",
    ],
    experienceList: [
      {
        when: "2026 — 至今",
        what: "博士后研究员",
        where: "耶鲁大学 —— 基础模型与生成式建模",
      },
      {
        when: "2026 年夏",
        what: "人工智能研究科学家实习生",
        where:
          "雅培癌症诊断（Abbott Cancer Diagnostics）—— 基因组 AI 与精准肿瘤学",
      },
      {
        when: "2022 — 2026",
        what: "研究生研究员",
        where: "南加州大学 —— 病理生物学方向 AI/ML",
      },
      {
        when: "2020 — 2022",
        what: "研究生研究员",
        where: "约翰斯·霍普金斯大学 —— 统计遗传学、多组学",
      },
      {
        when: "2020",
        what: "科研助理",
        where: "圣路易斯华盛顿大学 —— 临床信息学",
      },
    ],
    educationList: [
      {
        when: "2022 — 2026",
        what: "博士，计算生物学与生物信息学",
        where: "南加州大学 · Viterbi Fellow",
      },
      {
        when: "2020 — 2022",
        what: "硕士，生物统计学",
        where: "约翰斯·霍普金斯大学 · Delta Omega Honor Society",
      },
      {
        when: "2018 — 2020",
        what: "学士，数学与计算机科学",
        where: "圣路易斯华盛顿大学 · Cum Laude（优等成绩毕业）",
      },
    ],
  },

  publications: {
    title: "论文",
    subtitle: "基因组学、统计学与癌症生物学方向的同行评审研究。",
    empty: "没有符合该筛选条件的论文。",
  },

  projects: {
    title: "项目",
    subtitle: "这里收录了我做过的科研软件、模型评估、开源工具和创意项目。",
    empty: "没有符合该筛选条件的项目。",
  },

  contact: {
    title: "联系我",
    subtitle:
      "对我的研究有疑问，或是有个想法想一起试试？欢迎给我写邮件，也可以直接约个时间聊聊。",
    channels: "联系方式",
    email: "邮箱",
    github: "GitHub",
    linkedin: "领英",
    twitter: "Twitter",
    scholar: "Google Scholar",
    scholarNote: "论文与引用",
    emailNote: "发邮件是联系我最方便的方式",
    githubNote: "代码与开源项目",
    linkedinNote: "欢迎在领英上和我保持联系",
    twitterNote: "研究随笔和项目进展",
  },

  filters: {
    type: "类型",
    all: "全部",
    tag: "主题",
  },

  common: {
    year: "年份",
    venue: "发表期刊",
    status: "状态",
    readMore: "阅读更多",
    englishBody: "正文为英文",
    englishBodyNote: "论文与项目正文为英文，此处的标题与摘要为中文翻译。",
  },

  assistant: {
    tagline: "咨询研究内容",
    cta: "问问 Locus",
  },

  footer: {
    rights: "保留所有权利。",
    sourceOn: "源码在 GitHub",
  },
};

const DICTIONARIES: Record<Locale, Messages> = { en, zh };

export function getMessages(locale: Locale): Messages {
  return DICTIONARIES[locale];
}
