import type { Project, TimelineItem, SkillGroup, Achievement } from '../types/portfolio'

export const profile = {
  resumeUrl:import.meta.env.BASE_URL + 'resume.html', location:'香港 / 深圳',
  name: '孙士博', nameEn: 'Sun Shibo', email: 'sunshibo1456@163.com',
  github: 'https://github.com/sunshibo1101', availability: '深圳实习 · 2026 年 12 月 23 日可到岗',
  intro: '香港大学工业工程与物流管理硕士在读，有近四年工程交付经验。',
}
// Public projects come from the current CV or were explicitly selected by Sun Shibo.
export const trafficStanding = '约前 22%'
const researchFocus = '大模型在需求预测与补货中的应用'
export const projects: Project[] = [
  {
    id: 'traffic', title: 'TrafficFlowBench', subtitle: 'Kaggle · 交通状态重建与需求估计', category: '数据建模', role: '队长 · 持续拥堵预测', date: '2026.09 — 2026.11',
    description: `团队在 Kaggle 最终榜位列${trafficStanding}。我负责持续拥堵预测，结合车速、流量和相邻路段信息预测未来 30 分钟的拥堵情况。`,
    highlights: ['赛题提供 10 个方向性高速公路走廊、11 个月的仿真数据，任务覆盖交通状态补全和需求估计。','我负责持续拥堵预测建模与算法优化，借助 AI 编程工具调整模型，仅在判断较明确时修正原有预测。','团队在 2026 IEEE Big Data Cup 的 TrafficFlowBench 最终榜获第 178 名。'], tags: ['时序预测', '仿真数据', '模型验证'], link: {label:'查看 Kaggle 赛事榜单',url:'https://www.kaggle.com/competitions/2026-ieee-big-data-traffic-flow-bench/leaderboard'},
  },
  {
    id: 'tutor', title: 'Course Tutor', subtitle: '可溯源的 AI 课程学习系统', category: 'AI 应用', role: '独立开发', date: '2026.09 起',
    description: '把课程 PDF 和课件变成可检索的本地学习工作台。学生可以从讲解跳回原页，逐项核对引用与计算。',
    highlights: ['我从同学查找课件依据的需求出发，完成需求定义、技术选型与系统实现，并用 AI 编程工具辅助开发。','用 Python 固定导入、检索和审校流程，让语言模型处理讲解与翻译，程序负责检查引用页与算术。','项目已开源，经多位同学试用并持续迭代。'], tags: ['Python', '证据检索', '本地应用'], link: { label: '查看源代码', url: 'https://github.com/sunshibo1101/course-tutor' },
  },
  {
    id:'penguin',title:'亚太数学建模竞赛',subtitle:'C 题 · 非洲企鹅叫声能传多远？',category:'数据建模',role:'团队建模论文',date:'2026.11',
    description:'结合声学传播与海上回放实验，研究三类叫声在多远距离仍保留结构，以及何时能观察到群体反应。',
    highlights:['团队分析 108 段标注叫声、9 组传播矩阵和 139 组配对回放，分别建模信号保真度与行为反应。','用按日期和跨年份验证检查分类能力，分析阈值和观测覆盖变化对距离估计的影响，形成英文竞赛论文。'],tags:['声学特征','配对实验','敏感性分析'],
  },
  {
    id:'orbital', title:'月明泉 · 轨道归航', subtitle:'香港大学数字孪生课程团队游戏', category:'数字孪生与工程', role:'场景搭建 · 任务整合 · 终战实现', date:'2026.11',
    description:'以香港大学月明泉为起点的科幻冒险游戏。玩家从校园庭院进入空间站，完成救援任务，并挑战 Morgan。',
    highlights:['我搭建游戏场景，将交互、任务和战斗串成可玩的流程，并实现 Morgan 终战。','团队交付了 Windows 可玩版本，完成现场展示。课程项目获 A+。','任课老师在展示后肯定了团队的完成度，并追问终战大量粒子特效下的流畅性。'], tags:['团结引擎','交互设计','游戏开发'],
  },
  {
    id:'future',title:'未来城 126 亩',subtitle:'成都市建筑设计研究院',category:'数字孪生与工程',role:'结构设计师',date:'任职期间 · 2022–2026',
    description:'参与从设计到竣工验收的全过程。项目获 GHAD 环球人居大奖。',
    highlights:['在设计规范、工期与专业接口约束下完成方案比选、结构建模与计算校核。','协调建筑等专业并落实设计调整，项目顺利通过竣工验收。'],tags:['工程交付','建模验证','跨专业协作'],
  },
  {
    id:'hybrid',title:'实时混合模拟的误差补偿',subtitle:'东南大学本科科研',category:'数字孪生与工程',role:'研究参与者 · 共同发明人',date:'2019.09 — 2021.09',
    description:'研究作动器时滞与幅值不确定性，通过实验优化补偿参数，并用传递函数分析系统的动态特性。',
    highlights:['参与实验设计、数据分析、参数优化与补偿方法验证。','参与发明专利《一种基于频域评价指标的实时混合模拟自适应拟补偿方法》，授权号 ZL 2020 1 0333037.1。'],tags:['实验设计','传递函数','发明专利'],
  },
]
export const timeline: TimelineItem[] = [
  {
    period: '2026.08 — 至今', sortOrder: 202608, category: '教育',
    title: '工业工程与物流管理硕士', organization: '香港大学 · 数据与系统工程系',
    description: [`主修运筹学、高级数字孪生技术、高级计算方法和供应链管理。研究方向为供应链智能决策，聚焦${researchFocus}。预计 2027 年 7 月完成学业。`],
    summary: `研究${researchFocus}。`,
  },
  {
    period: '2022.07 — 2026.04', sortOrder: 202207, category: '工作',
    title: '结构设计师', organization: '成都市建筑设计研究院',
    description: ['在一线工程交付中完成方案比选、建模计算、校核与跨专业协同，逐渐将关注点从单一构件转向系统约束与资源协同。'],
    summary: '负责结构设计、计算校核与跨专业交付。',
  },
  {
    period: '2018.08 — 2022.07', sortOrder: 201808, category: '教育',
    title: '土木工程学士', organization: '东南大学',
    description: ['力学与结构设计训练奠定工程建模基础；本科阶段开始通过科研、竞赛与实验，将计算、验证和优化串成完整的方法链。'],
    summary: '主修力学与结构设计，参与实时混合模拟研究。',
  },
]
export const skillGroups: SkillGroup[] = [
 {title:'数据分析',description:'',skills:['Python','SQL 基础查询','Excel','Origin']},
 {title:'工程与三维',description:'',skills:['CAD','YJK / PKPM','Maya','团结引擎']},
 {title:'建模与验证',description:'',skills:['方案比选','实验设计','参数优化','计算校核']},
 {title:'AI 应用',description:'',skills:['AI 辅助开发','资料检索','引用校验','工作流设计']},
]
export const achievements: Achievement[] = [
 {type:'发明专利',name:'一种基于频域评价指标的实时混合模拟自适应拟补偿方法',issuer:'共同发明人',date:'2023',description:'ZL 2020 1 0333037.1'},
 {type:'实用新型',name:'一种不同建筑主体间的连接组件',issuer:'共同发明人',date:'2024',description:'ZL 2023 2 1176839.1'},
 {type:'项目奖项',name:'GHAD 环球人居大奖',issuer:'未来城 126 亩项目组',date:'',description:'参与项目设计及全过程实施。'},
 {type:'竞赛',name:'东南大学结构类竞赛',issuer:'东南大学',date:'2019–2021',description:'第十八届结构竞赛一等奖，第十九、二十届结构创新竞赛优秀奖。另获校竞赛鼓励奖。'},
 {type:'专业资质',name:'注册结构工程师基础考试合格、助理工程师职称',issuer:'',date:'',description:''},
]

export const caseMetrics: Record<string, [string, string][]> = {
  traffic: [[trafficStanding,'团队最终排名'],['10 条','方向性高速走廊'],['30 分钟','拥堵预测窗口']],
  tutor: [['本地','课程资料工作区'],['逐页','引用复核'],['开源','GitHub 仓库']],
  penguin: [['108 段','标注叫声'],['9 组','传播矩阵'],['139 组','配对回放实验']],
  orbital: [['A+','团队课程成绩'],['Windows','最终游戏版本'],['24 秒','实机精选片段']],
}

export const sections: {key:string;label:string;enabled:boolean}[] = [
  { key: 'projects', label: '项目作品', enabled: true },
  { key: 'experience', label: '教育与工作', enabled: true },
  { key: 'skills', label: '方法与工具', enabled: true },
  { key: 'achievements', label: '荣誉资质', enabled: true },
  { key: 'contact', label: '联系', enabled: true },
]

export const featuredLinks = [
  { id: 'traffic', label: 'Kaggle 交通预测', note: `团队${trafficStanding}` },
  { id: 'penguin', label: '亚太数学建模', note: '企鹅声学研究' },
  { id: 'tutor', label: 'Course Tutor', note: '独立开发 · 开源' },
  { id: 'orbital', label: '月明泉 · 轨道归航', note: '课程项目 A+' },
]

export const socialLinks = [{label:'网页版简历',url:profile.resumeUrl},{label:'求职邮箱',url:'mailto:'+profile.email}]
export const footerText = '© 2026 Sun Shibo'
