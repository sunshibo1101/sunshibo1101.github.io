import type { Project, TimelineItem, SkillGroup, Achievement } from '../types/portfolio'

export const profile = {
  resumeUrl:import.meta.env.BASE_URL + 'resume.html', location:'香港 / 深圳',
  name: '孙士博', nameEn: 'Sun Shibo', email: 'sunshibo1456@163.com',
  github: 'https://github.com/sunshibo1101', availability: '深圳实习 · 2026 年 12 月 23 日可到岗',
  intro: [
    '东南大学土木工程本科毕业后，我在设计院做了近四年结构设计，负责方案比选、建模验算和施工图设计。在未来城项目中，我与建筑等专业的同事协作，从设计一路跟进到竣工验收。',
    '目前在香港大学攻读工业工程与物流管理硕士，学习运筹学、高级计算方法、高级数字孪生技术和供应链管理。我对 AI 如何辅助决策感兴趣，研究方向是大模型在需求预测与补货决策中的应用。在学习之余，我独立开发了 AI 课程学习系统 Course Tutor，也带队参加了 Kaggle 交通预测竞赛。',
  ],
}
export const trafficStanding = '约前 22%'
const orbitalResult = '团队获 A+'
const apmcmStatus = '成绩暂未公布'
const researchFocus = '大模型在需求预测与补货中的应用'
export const projects: Project[] = [
  {
    id: 'orbital', title: '月明泉 · 轨道归航', subtitle: '香港大学数字孪生课程团队游戏', category: '数字孪生与工程',
    role: '队长 · 场景搭建、玩法整合与终战设计', date: '2026.11',
    description: `玩家从港大月明泉出发，前往空间站救援同伴，再搭乘火箭返航。我带队完成了可从头玩到结尾的 Windows 版本，${orbitalResult}。`,
    highlights: [
      '场景搭建：我用月明泉模型原有的阶梯连接庭院和发射平台，再利用空间站素材中的房间与走廊，布置供电、救援和撤离任务。',
      '团队整合：我把队友完成的交互、界面和音效接入同一套任务流程，让玩家从庭院起飞、取回能量水晶，一直玩到返航后的重聚与烟花。',
      '终战设计：我设计了“假通关”转折，让 Morgan 击碎胜利画面登场，并实现粒子光束、陨石和侧翼黑洞三种攻击。',
      '现场展示：任课老师肯定了游戏的完成度，并就终战中大量粒子特效同时出现时的运行流畅性提问。',
    ],
    tags: ['团结引擎', '关卡设计', '游戏开发'],
  },
  {
    id: 'traffic', title: 'TrafficFlowBench', subtitle: 'Kaggle · 交通状态重建与需求估计', category: '数据建模', role: '队长 · 持续拥堵预测', date: '2026.09 — 2026.11',
    description: `团队在 Kaggle 最终榜位列${trafficStanding}。我负责持续拥堵预测，结合车速、流量和相邻路段信息预测未来 30 分钟的拥堵情况。`,
    highlights: ['赛题提供 10 个方向性高速公路走廊、11 个月的仿真数据，任务覆盖交通状态补全和需求估计。','我负责持续拥堵预测建模与算法优化，借助 AI 编程工具调整模型，仅在判断较明确时修正原有预测。','团队在 2026 IEEE Big Data Cup 的 TrafficFlowBench 最终榜排名前 22%。'], tags: ['时序预测', '仿真数据', '模型验证'], link: {label:'查看 Kaggle 赛事榜单',url:'https://www.kaggle.com/competitions/2026-ieee-big-data-traffic-flow-bench/leaderboard'},
  },
  {
    id: 'tutor', title: 'Course Tutor', subtitle: '可溯源的 AI 课程学习系统', category: 'AI 应用', role: '独立开发', date: '2026.09 起',
    description: '把课程 PDF 和课件变成可检索的本地学习工作台。学生可以从讲解跳回原页，逐项核对引用与计算。',
    highlights: ['我从同学查找课件依据的需求出发，完成需求定义、技术选型与系统实现，并用 AI 编程工具辅助开发。','用 Python 固定导入、检索和审校流程，让语言模型处理讲解与翻译，程序负责检查引用页与算术。','项目已开源，经多位同学试用并持续迭代。'], tags: ['Python', '证据检索', '本地应用'], link: { label: '查看源代码', url: 'https://github.com/sunshibo1101/course-tutor' },
  },
  {
    id: 'penguin', title: '亚太数学建模竞赛', subtitle: 'C 题 · 非洲企鹅的叫声能传多远？',
    category: '数据建模', role: '团队参赛', date: '2026.11',
    description: `近期与队友参加 2026 年亚太地区大学生数学建模竞赛，研究海上噪声如何影响非洲企鹅的叫声传播与群体反应。${apmcmStatus}。`,
    highlights: [
      '结合自然录音、声音传播实验和海上回放数据，比较三类叫声在不同距离下保留了哪些声学特征。',
      '用配对回放实验分析企鹅群的行为反应，比较噪声和距离变化对反应概率的影响，完成英文竞赛论文。',
    ],
    tags: ['声学建模', '配对实验', '敏感性分析'],
  },
  {
    id:'hybrid',title:'实时混合模拟的误差补偿',subtitle:'东南大学本科科研',category:'工程研究',role:'研究参与者 · 共同发明人',date:'2019.09 — 2021.09',
    description:'研究作动器时滞与幅值不确定性，通过实验优化补偿参数，并用传递函数分析系统的动态特性。',
    highlights:['参与实验设计、数据分析、参数优化与补偿方法验证。','参与发明专利《一种基于频域评价指标的实时混合模拟自适应拟补偿方法》，授权号 ZL 2020 1 0333037.1。'],tags:['实验设计','传递函数','发明专利'],
  },
]
export const timeline: TimelineItem[] = [
  {
    period: '2026.08 — 至今', sortOrder: 202608, category: '教育',
    title: '工业工程与物流管理硕士', organization: '香港大学 · 数据与系统工程系',
    description: [`主修运筹学、高级数字孪生技术、高级计算方法和供应链管理。研究方向为供应链智能决策，聚焦${researchFocus}。预计 2027 年 7 月完成学业。`],
    summary: `独立开发 AI 课程学习系统，并探索${researchFocus}。`,
  },
  {
    period: '2022.07 — 2026.04', sortOrder: 202207, category: '工作',
    title: '结构设计师', organization: '成都市建筑设计研究院',
    description: ['在一线工程交付中完成方案比选、建模计算、校核与跨专业协同，逐渐将关注点从单一构件转向系统约束与资源协同。'],
    summary: '参与未来城 126 亩项目，从结构设计跟进到竣工验收。',
  },
  {
    period: '2018.08 — 2022.07', sortOrder: 201808, category: '教育',
    title: '土木工程学士', organization: '东南大学',
    description: ['力学与结构设计训练奠定工程建模基础；本科阶段开始通过科研、竞赛与实验，将计算、验证和优化串成完整的方法链。'],
    summary: '连续三年参加校结构类竞赛，获一次一等奖、两次优秀奖。',
  },
]
export const skillGroups: SkillGroup[] = [
 {title:'数据分析',description:'',skills:['Python','SQL 基础查询','Excel','Origin']},
 {title:'工程与三维',description:'',skills:['CAD','YJK / PKPM','Maya']},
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
}

export const sections: {key:string;label:string;enabled:boolean}[] = [
  { key: 'projects', label: '项目作品', enabled: true },
  { key: 'experience', label: '教育与工作', enabled: true },
  { key: 'skills', label: '方法与工具', enabled: true },
  { key: 'achievements', label: '荣誉资质', enabled: true },
  { key: 'contact', label: '联系', enabled: true },
]

export const featuredLinks = [
  { id: 'penguin', label: '亚太数学建模竞赛', note: apmcmStatus },
  { id: 'traffic', label: 'Kaggle 交通预测', note: '排名前 22%' },
  { id: 'tutor', label: 'Course Tutor', note: '独立开发 · 开源' },
  { id: 'orbital', label: '月明泉 · 轨道归航', note: `队长 · ${orbitalResult}` },
  { id: 'hybrid', label: '实时混合模拟', note: '发明专利 · 共同发明人' },
]

export const socialLinks = [{label:'网页版简历',url:profile.resumeUrl},{label:'求职邮箱',url:'mailto:'+profile.email}]
export const footerText = '© 2026 Sun Shibo'
