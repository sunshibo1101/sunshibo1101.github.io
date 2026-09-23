import type { Achievement, Link, Project, SectionSetting, SkillGroup, TimelineItem } from '../types/portfolio'

/**
 * ===========================
 * 唯一内容配置入口
 * ===========================
 * 日后主要只改这个文件：所有【REPLACE_ME】都是需要你补充或替换的信息。
 * 新增项目、经历、技能或奖项，只需在对应数组中复制一条对象即可，组件无需修改。
 *
 * 【待办】仍需补充的真实信息（共 5 处）：
 *   1. profile.email          —— 真实邮箱
 *   2. profile.resumeUrl      —— 简历 PDF 放入 public/assets/resume.pdf
 *   3. profile.availability   —— 确认可实习/入职时间
 *   4. socialLinks            —— 真实 GitHub / LinkedIn 主页
 *   5. achievements 中的日期   —— 注册结构工程师基础考试通过时间、助工职称取得时间
 */

export const profile = {
  name: '孙士博',
  nameEn: 'Sun Shibo',
  role: 'Industrial Engineering · Intelligent Manufacturing · Operations Research',
  headline: '把复杂系统拆开，再按约束装回去。',
  intro: '香港大学工业工程与物流管理硕士在读，此前有近四年结构工程项目交付经验。现在专注于运筹优化、智能制造与数据驱动运营 —— 训练对象从构件换成系统，但方法没有变：定义问题、建立约束、验证方案。',
  location: 'Hong Kong / Mainland China',
  email: '【REPLACE_ME】your.email@example.com',
  resumeUrl: '【REPLACE_ME】/assets/resume.pdf',
  availability: '【REPLACE_ME】可于 2027 年 1 月中下旬开始全职实习',
}

export const socialLinks: Link[] = [
  { label: 'Email', url: 'mailto:【REPLACE_ME】your.email@example.com', icon: 'mail' },
  { label: 'GitHub', url: '【REPLACE_ME】https://github.com/your-id', icon: 'github' },
  { label: 'LinkedIn', url: '【REPLACE_ME】https://www.linkedin.com/in/your-id', icon: 'linkedin' },
]

/** 用 enabled 控制模块显示；可调整顺序。新增模块时，在 App.vue 的 sectionRegistry 注册即可。 */
export const sections: SectionSetting[] = [
  { key: 'about', label: '关于我', enabled: true },
  { key: 'evidence', label: '核心证据', enabled: true },
  { key: 'experience', label: '经历轨迹', enabled: true },
  { key: 'projects', label: '精选案例', enabled: true },
  { key: 'skills', label: '方法与工具', enabled: true },
  { key: 'achievements', label: '荣誉资质', enabled: true },
  { key: 'contact', label: '联系', enabled: true },
]

export const proofPoints = [
  { value: '4+', label: '年工程交付实践', note: '独立负责多子项结构设计与出图' },
  { value: '2', label: '项已授权专利', note: '发明 + 实用新型，均已公开授权' },
  { value: 'HKU', label: 'IELM 硕士在读', note: '数据与系统工程系 · 2027 届' },
]

export const about = {
  label: 'CAREER THESIS',
  title: '训练对象在变，方法在收敛。',
  paragraphs: [
    '结构工程训练我的是：任何方案都活在约束里 —— 规范、荷载、工期、造价、专业接口，一个都绕不开。所以我的习惯不是先想"最好的方案"，而是先把可行域画清楚，再在里面找最优解。',
    '现在把同一套思路用在工业系统上：变量从构件截面变成产能、库存与排程，目标函数从安全与经济性变成效率与交付。工具在换，但"定义问题 — 建立约束 — 验证方案"这条链条没变 —— 而这正是运筹优化在教我的事。',
  ],
  strengths: ['约束下的方案比选', '建模与计算验证', '复杂问题拆解', '跨专业协同交付'],
}

/**
 * 时间线：一条主线 —— 东南大学 → 成都市院 → 香港大学
 * ------------------------------------------------------------
 * 设计逻辑：主轴是"我一直在做同一件事"（在约束下把系统做出来），
 * 每一站下方的条目是这条主线上的能力积累，不是互不相干的经历罗列。
 * sortOrder 从大到小自动排序；category 用于右侧标签。
 */

/** 主线三站：用于顶部一句话概括 */
export const throughline = {
  label: 'THROUGHLINE',
  title: '一条主线：把复杂系统拆开，再按约束装回去。',
  description: '从结构构件到工程项目，再到工业系统与运筹优化 —— 训练对象在变，方法在收敛。',
}

export const timeline: TimelineItem[] = [
  {
    period: '2026.08 — 2027.11', sortOrder: 202608, category: '教育',
    title: '工业工程与物流管理硕士', organization: '香港大学 · 数据与系统工程系',
    description: ['从“把结构算准”转向“把系统算优”：运筹优化、高级计算方法与数字孪生构成新的方法主干。'],
    branches: [
      { label: 'AI 项目', title: 'Course Tutor · 本地 AI 学习系统', description: '独立定义产品与技术选型；以确定性路由、角色模块和程序化引用校验组织能力，已开源并有 3 位同学试用。' },
      { label: '课程', title: '运筹优化、数字孪生与供应链', description: '把课堂方法与生产运营、智能制造中的真实系统问题连接起来。' },
    ],
  },
  {
    period: '2022.07 — 2026.04', sortOrder: 202207, category: '工作',
    title: '结构设计师', organization: '成都市建筑设计研究院',
    description: ['在一线工程交付中完成方案比选、建模计算、校核与跨专业协同，逐渐将关注点从单一构件转向系统约束与资源协同。'],
    branches: [
      { label: '项目', title: '未来城 126 亩', description: '参与从设计到竣工验收全过程，负责 4 个子项的结构设计与图纸产出，项目获 GHAD 环球人居大奖。' },
      { label: '专利', title: '不同建筑主体间的连接组件', description: '参与实用新型专利 ZL 2023 2 1176839.1 研发，面向不同建筑主体间的结构连接问题。' },
      { label: '方法', title: '方案比选与计算验证', description: '在需求、规范与多专业接口等约束下进行参数调整、问题定位和方案优化。' },
    ],
  },
  {
    period: '2018.08 — 2022.07', sortOrder: 201808, category: '教育',
    title: '土木工程学士', organization: '东南大学',
    description: ['力学与结构设计训练奠定工程建模基础；本科阶段开始通过科研、竞赛与实验，将计算、验证和优化串成完整的方法链。'],
    branches: [
      { label: '科研', title: '实时混合模拟不确定性分析及补偿', description: '参与文献分析、实验设计、参数优化、数据分析与传递函数建模；成果形成发明专利 ZL 2020 1 0333037.1。' },
      { label: '获奖', title: '结构创新竞赛', description: '连续三年参赛，累计一等奖 1 项、优秀奖 2 项。' },
      { label: '基础', title: 'GPA 3.31 / 4.0', description: '主修力学和结构设计方向，形成严谨的工程分析习惯。' },
    ],
  },
]
/**
 * 项目卡片数据模板：复制本数组内对象即可新增案例。
 * image 可替换为 public/assets/projects/ 下的本地图片；没有图片时会显示设计化占位封面。
 */
export const projects: Project[] = [
  {
    eyebrow: 'ENGINEERING DELIVERY',
    title: '未来城 126 亩项目',
    status: '已交付',
    description: '从方案设计到竣工验收的完整工程实践。负责其中四个子项的结构设计，覆盖建模计算、方案比选与图纸交付。',
    tags: ['结构设计', '方案比选', '计算校核', '跨专业协同'],
    highlights: [
      '独立承担四个子项的结构设计与施工图出图。',
      '在多专业约束下完成方案比较与设计校核，保障交付节点。',
      '项目完成竣工验收并获 GHAD 环球人居大奖。',
    ],
    image: '', imageAlt: '工程项目抽象占位图', githubUrl: '', demoUrl: '',
  },
  {
    eyebrow: 'RESEARCH & OPTIMIZATION',
    title: '实时混合模拟不确定性分析与补偿',
    status: '科研成果',
    description: '针对实时混合模拟中的作动器时滞与幅值不确定性，开展实验设计、参数优化与传递函数建模。',
    tags: ['实验设计', '参数优化', '传递函数', '数据分析'],
    highlights: [
      '参与实验方案设计与迭代参数优化，完成实验数据分析。',
      '参与建立传递函数模型，用于补偿策略设计与验证。',
      '成果形成发明专利 ZL 2020 1 0333037.1。',
    ],
    image: '', imageAlt: '仿真研究抽象占位图', githubUrl: '', demoUrl: '',
  },
  {
    eyebrow: 'AI LEARNING SYSTEM',
    title: 'Course Tutor · 港大课程本地 AI 学习系统',
    status: '持续迭代',
    description: '独立完成产品定义与技术选型，借助 AI 编程工具开发面向港大课程的本地 AI 学习系统；项目已开源，并有 3 位同学试用。',
    tags: ['Vibe Coding', '确定性路由', '引用校验', '本地 AI'],
    highlights: [
      '架构：确定性路由 + 角色模块 + 确定性校验；优先用代码解决确定问题，只将语义理解交给大模型。',
      '以证据窗与程序化引用校验抑制幻觉，保持输出可追溯。',
      'GitHub 开源并持续根据课程使用反馈迭代。',
    ],
    image: '', imageAlt: 'Course Tutor 本地 AI 学习系统示意图', githubUrl: 'https://github.com/sunshibo1101/course-tutor-hku', demoUrl: '',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: '系统建模与优化',
    description: '硕士阶段重点构建',
    skills: ['运筹优化', '线性/整数规划', '生产运营', '供应链分析', '离散事件仿真'],
  },
  {
    title: '数据与计算',
    description: '可用于实际分析',
    skills: ['Python', 'SQL', 'Excel', 'Origin', '数据清洗与可视化'],
  },
  {
    title: 'AI 工具化',
    description: '自学实践',
    skills: ['Vibe Coding', 'LLM Agent 设计', '本地模型部署', '工具调用与工作流'],
  },
  {
    title: '工程建模与交付',
    description: '四年项目沉淀',
    skills: ['CAD', 'YJK / PKPM', '结构建模与计算校核', '多专业协同', '实验设计'],
  },
]

export const achievements: Achievement[] = [
  {
    type: '专利', name: '一种基于频域评价指标的实时混合模拟自适应拟补偿方法',
    issuer: '国家知识产权局', date: 'ZL 2020 1 0333037.1',
    description: '发明专利 · 参与研发。面向实时混合模拟中的时滞与幅值不确定性，提供基于频域指标的自适应补偿策略。',
  },
  {
    type: '专利', name: '一种不同建筑主体间的连接组件',
    issuer: '国家知识产权局', date: 'ZL 2023 2 1176839.1',
    description: '实用新型专利 · 参与研发。用于解决不同建筑主体之间的结构连接问题。',
  },
  {
    type: '奖项', name: 'GHAD 环球人居大奖',
    issuer: 'GHAD 组委会', date: '2025',
    description: '作为"未来城 126 亩"项目结构设计成员获奖，负责其中四个子项的结构设计与出图。',
  },
  {
    type: '竞赛', name: '东南大学结构创新竞赛暨南京高校结构创新邀请赛',
    issuer: '东南大学', date: '2019 — 2021',
    description: '连续三年参赛，累计获一等奖 1 项、优秀奖 2 项。',
  },
  {
    type: '资质', name: '注册结构工程师基础考试合格',
    issuer: '住房和城乡建设部',
    date: '【待补】',
    description: '工程专业基础能力认证。',
  },
  {
    type: '资质', name: '助理工程师（职称）',
    issuer: '【待补】',
    date: '【待补】',
    description: '工程系列初级职称。',
  },
]

export const footerText = `© ${new Date().getFullYear()} ${profile.nameEn}. Built for thoughtful conversations.`
