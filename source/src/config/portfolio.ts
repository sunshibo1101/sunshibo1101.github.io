import type { Project, TimelineItem, SkillGroup, Achievement } from '../types/portfolio'

export const profile = {
  headline:'把复杂系统拆开，再按约束装回去。', role:'Industrial Engineering · Intelligent Manufacturing · Operations Research',
  resumeUrl:import.meta.env.BASE_URL + 'resume.html', location:'香港 / 深圳',
  name: '孙士博', nameEn: 'Sun Shibo', email: 'sunshibo1456@163.com',
  github: 'https://github.com/sunshibo1101', availability: '深圳实习 · 2026 年 12 月 23 日可到岗',
  intro: '香港大学工业工程与物流管理硕士在读，有近四年工程设计与交付经验。目前关注智能制造、工业数字化与供应链中的 AI 应用。',
}
export const projects: Project[] = [
  {
    id: 'traffic', title: 'TrafficFlowBench', subtitle: 'Kaggle · 交通状态重建与需求估计', category: '数据建模', role: '队长 · 持续拥堵预测', date: '2026.09 — 2026.11',
    description: '利用车速、流量和相邻路段的信息，预测未来 30 分钟的持续拥堵。团队获 IEEE Big Data Cup 最终榜第 178 名。',
    highlights: ['赛题提供 10 个方向性高速公路走廊、11 个月的仿真数据，任务覆盖交通状态补全和需求估计。','我负责持续拥堵预测建模与算法优化，借助 AI 编程工具调整模型，仅在判断较明确时修正原有预测。','团队最终排名第 178，约前 22%。'], tags: ['时序预测', '仿真数据', '模型验证'], link: {label:'查看 Kaggle 赛事榜单',url:'https://www.kaggle.com/competitions/2026-ieee-big-data-traffic-flow-bench/leaderboard'},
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
    id: 'picking', title: '仓储拣货波次修复', subtitle: 'picking-route 开源贡献', category: '供应链与运筹', role: '开源贡献者', date: '2026.09',
    description: '修复多行订单在分组时被拆到不同拣货波次的问题。使用仓库自带数据复现错误，并提交回归测试与补丁。',
    highlights: ['追踪订单编号和波次分配逻辑，发现按商品行分组会拆开同一订单，并遗漏最后一个订单编号。','以 5,000 行、3,584 张订单复测，每波 5 张订单时，跨波拆分从 422 张降至 0 张。','向上游提交 PR #3，覆盖两处分组逻辑和回归测试。'], tags: ['Python', 'Pandas', '订单分组'], link: { label: '查看上游 PR #3', url: 'https://github.com/samirsaci/picking-route/pull/3' },
  },
  {
    id:'orbital', title:'月明泉 · 轨道归航', subtitle:'香港大学数字孪生课程团队游戏', category:'数字孪生与工程', role:'场景搭建 · 任务整合 · 终战实现', date:'2026.11',
    description:'以香港大学月明泉为起点的科幻冒险游戏。玩家从校园庭院进入空间站，完成救援任务，并挑战 Morgan。',
    highlights:['我搭建游戏场景，将交互、任务和战斗串成可玩的流程，并实现 Morgan 终战。','团队交付了 Windows 可玩版本，完成现场展示。课程项目获 A+。','任课老师在展示后肯定了团队的完成度，并追问终战大量粒子特效下的流畅性。'], tags:['团结引擎','交互设计','游戏开发'],
  },
  {
    id:'forecast', title:'短历史商品的需求预测与补货', subtitle:'硕士研究 · 配对回测', category:'供应链与运筹', role:'研究与回测', date:'2026.11 起',
    description:'新品缺少销售历史时，比较规则匹配和大语言模型选择相似老商品的效果，再将七日预测换算为整箱补货建议。',
    highlights:['为 17 个首次出现的商品生成预测和补货建议，逐品对照，其中 16 个有完整的七日结果。','在 16 个完整窗口中，语言模型匹配比规则匹配 4 项更准、8 项持平、4 项更差，总绝对误差增加约 3%。','当前结果支持保留简单规则作为基线，并检验需求规模高估的原因。'],tags:['LLM','需求预测','补货回测'],
  },
  {
    id:'shein',title:'尾车拼车与发车决策',subtitle:'SHEIN 智能履约赛题 F2',category:'供应链与运筹',role:'竞赛方案实验',date:'2026.11 起 · 进行中',
    description:'两地尾车都有空位时，是否值得绕行拼车？在送达时限下重放到货与发车过程，比较直发和拼车成本。',
    highlights:['复现直发基线，区分事后可合并的货单和调度时刻真正已到场的货物。','首轮在线实验发现，只看当前货量会增加后续车次。用逐车成本和到货截断检查寻找误判原因。'],tags:['物流调度','成本核算','仿真回放'],
  },
  {
    id:'berth',title:'岛屿疏散中的泊位容量',subtitle:'香港大学运筹学案例',category:'供应链与运筹',role:'课程建模与计算验证',date:'2026.11',
    description:'固定船舶接送航线，估计转运点需要多少个并行卸客位置，才能保留开放转运点所带来节时收益的 90%。',
    highlights:['分别检验 3,401 人和 3,945 人情景，在兼容约束下排定船舶航次，用可执行计划与时间下界交叉检查。','在上述模型条件下，两个位置不足，四个足够；这一结论用于容量比较，实际码头能力仍需现场核实。'],tags:['运筹优化','调度','容量规划'],
  },
  {
    id:'warehouse',title:'仓库订单与库存数据分析',subtitle:'需求预测前的数据核对',category:'供应链与运筹',role:'数据梳理与可视化',date:'2026.11',
    description:'对照订单和库存台账，区分下单、发货和库存变化，整理成可交互的数据解读页面。',
    highlights:['明确不同业务单据的时间和数量含义，筛选可用于预测的需求记录。','按商品和周构造预测基线，比较上一周需求和前四周均值，为后续新品回测确定口径。'],tags:['数据清洗','业务口径','可视化'],
  },
  {
    id:'cities',title:'Cities500 城市数字孪生数据评估',subtitle:'香港大学数字孪生课程',category:'数字孪生与工程',role:'课程项目',date:'2026.10',
    description:'围绕城市数字孪生材料完成数据评估和知识补充，整理结构化记录，并核对报告与原文依据。',
    highlights:['按任务要求核查材料中的信息，记录判断和出处。','逐项核对 50 份报告与结构化交付的对应关系，验证数据完整性。'],tags:['数据评估','证据核查','知识整理'],
  },
  {
    id:'learning',title:'工程经济课程学习系统',subtitle:'DASE7015 课程学习与复习工作台',category:'AI 应用',role:'课程工具整理与实现',date:'2026',
    description:'把课件、知识笔记、课件网页和测验索引串在一起，按原页定位概念，并用复算脚本核对典型题的数值。',
    highlights:['按讲次整理资金时间价值、项目评价和财务报表等主题，保存原始资料与知识笔记的映射。','整合逐题推导、错题记录与复算工具，便于复习时从题目返回原始讲义。'],tags:['课程学习系统','知识整理','数值复核'],
  },
  {
    id:'job',title:'Job Deliver',subtitle:'个人求职工作台',category:'AI 应用',role:'本地工具项目',date:'2026',
    description:'把岗位分析、材料整理、申请填写和进度记录放在一个本地工作台，保留本人复核提交的环节。',
    highlights:['组合 Python 工作台、已有 ASu skills 和浏览器操作，支持从招聘链接与本地材料开始工作。','用虚构资料和本地测试表单检查填写流程，个人资料和申请记录保存在使用者电脑。'],tags:['Python','工作流','本地工具'],
  },
  {
    id:'game-theory',title:'运筹决策中的博弈论',subtitle:'香港大学运筹学报告',category:'供应链与运筹',role:'课程研究',date:'2026.11',
    description:'从道路选路、公共采购和能源共享三个案例，讨论决策者各自的激励如何改变系统结果。',
    highlights:['比较路线均衡与系统最优的总延误，梳理采购合同重新谈判对报价的影响。','以联盟分摊案例检验节约额分配后，各方是否仍有动机单独行动。'],tags:['博弈论','决策分析','文献研究'],
  },
  {
    id:'battery',title:'电池模组装配线瓶颈分析',subtitle:'制造系统仿真方案',category:'数字孪生与工程',role:'立项与实验设计',date:'2026.09 · 方案阶段',
    description:'为虚拟六工位装配线设计仿真实验，考察故障、良率和有限缓冲对产出与在制品的影响。',
    highlights:['已界定工位、输入参数、改善方案与评价指标，整理开源仿真工具和参考实现。','计划比较增加测试资源、调整缓冲容量和缩短维修时间三类干预。'],tags:['离散事件仿真','智能制造','实验设计'],
  },
  {
    id:'future',title:'未来城 126 亩',subtitle:'成都市建筑设计研究院',category:'数字孪生与工程',role:'结构设计师',date:'任职期间 · 2022–2026',
    description:'参与从设计到竣工验收的全过程，承担四个子项的结构设计与图纸交付。项目获 GHAD 环球人居大奖。',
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
    description: ['主修运筹学、高级数字孪生技术、高级计算方法和供应链管理。研究方向为大模型驱动的需求预测与补货，预计 2027 年 7 月完成学业。'],
    branches: [
      { label: 'AI 项目', title: 'Course Tutor · 本地 AI 学习系统', description: '独立定义产品与技术选型；以确定性路由、角色模块和程序化引用校验组织能力，已开源并经多位同学试用。' },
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
export const skillGroups: SkillGroup[] = [
 {title:'数据分析',description:'',skills:['Python','SQL 基础查询','Excel','Origin']},
 {title:'工程与三维',description:'',skills:['CAD','YJK / PKPM','Maya','团结引擎']},
 {title:'建模与验证',description:'',skills:['方案比选','实验设计','预测回测','计算校核']},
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
  traffic: [['178 名','团队最终排名'],['10 条','方向性高速走廊'],['30 分钟','拥堵预测窗口']],
  tutor: [['本地','课程资料工作区'],['逐页','引用复核'],['开源','GitHub 仓库']],
  penguin: [['108 段','标注叫声'],['9 组','传播矩阵'],['139 组','配对回放实验']],
  orbital: [['A+','团队课程成绩'],['Windows','最终游戏版本'],['24 秒','实机精选片段']],
  picking: [['3,584 张','复测样例订单'],['422 → 0','跨波拆分订单'],['#3','上游 PR']],
  forecast: [['17 个','短历史商品'],['16 个','完整七日窗口'],['+3.00%','LLM 相对规则的总绝对误差']],
  berth: [['3,401 人','主需求情景'],['3,945 人','高需求情景'],['90%','增量节时保留目标']],
}

export const sections: {key:string;label:string;enabled:boolean}[] = [
  { key: 'about', label: '关于我', enabled: true },
  { key: 'evidence', label: '核心证据', enabled: true },
  { key: 'experience', label: '经历轨迹', enabled: true },
  { key: 'projects', label: '项目作品', enabled: true },
  { key: 'skills', label: '方法与工具', enabled: true },
  { key: 'achievements', label: '荣誉资质', enabled: true },
  { key: 'contact', label: '联系', enabled: true },
]

export const proofPoints = [
  { value: '近 4', label: '年工程交付实践', note: '独立负责多子项结构设计与出图' },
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


export const socialLinks = [{label:'网页版简历',url:profile.resumeUrl},{label:'求职邮箱',url:'mailto:'+profile.email}]
export const footerText = '© 2026 Sun Shibo'
