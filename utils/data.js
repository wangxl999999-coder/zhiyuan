const schoolData = [
  { id: 1, name: '北京大学', province: '北京', type: '985', level: '双一流', categories: ['综合'], tuition: [5000, 6000], logo: '🏫' },
  { id: 2, name: '清华大学', province: '北京', type: '985', level: '双一流', categories: ['理工', '综合'], tuition: [5000, 6000], logo: '🏫' },
  { id: 3, name: '复旦大学', province: '上海', type: '985', level: '双一流', categories: ['综合'], tuition: [5000, 6500], logo: '🏫' },
  { id: 4, name: '上海交通大学', province: '上海', type: '985', level: '双一流', categories: ['理工', '综合'], tuition: [5000, 6500], logo: '🏫' },
  { id: 5, name: '浙江大学', province: '浙江', type: '985', level: '双一流', categories: ['综合'], tuition: [4800, 6000], logo: '🏫' },
  { id: 6, name: '南京大学', province: '江苏', type: '985', level: '双一流', categories: ['综合'], tuition: [4800, 6000], logo: '🏫' },
  { id: 7, name: '武汉大学', province: '湖北', type: '985', level: '双一流', categories: ['综合'], tuition: [4500, 5850], logo: '🏫' },
  { id: 8, name: '华中科技大学', province: '湖北', type: '985', level: '双一流', categories: ['理工', '综合'], tuition: [4500, 5850], logo: '🏫' },
  { id: 9, name: '中山大学', province: '广东', type: '985', level: '双一流', categories: ['综合'], tuition: [5000, 6000], logo: '🏫' },
  { id: 10, name: '四川大学', province: '四川', type: '985', level: '双一流', categories: ['综合'], tuition: [4440, 6000], logo: '🏫' },
  { id: 11, name: '中南大学', province: '湖南', type: '985', level: '双一流', categories: ['理工', '综合'], tuition: [4500, 6000], logo: '🏫' },
  { id: 12, name: '湖南大学', province: '湖南', type: '985', level: '双一流', categories: ['综合'], tuition: [4500, 6000], logo: '🏫' },
  { id: 13, name: '武汉理工大学', province: '湖北', type: '211', level: '双一流', categories: ['理工'], tuition: [4500, 5850], logo: '🏛️' },
  { id: 14, name: '华中师范大学', province: '湖北', type: '211', level: '双一流', categories: ['师范'], tuition: [4500, 5850], logo: '🏛️' },
  { id: 15, name: '中南财经政法大学', province: '湖北', type: '211', level: '双一流', categories: ['财经', '政法'], tuition: [4500, 5850], logo: '🏛️' },
  { id: 16, name: '中国地质大学(武汉)', province: '湖北', type: '211', level: '双一流', categories: ['理工'], tuition: [4500, 5850], logo: '🏛️' },
  { id: 17, name: '湖北大学', province: '湖北', type: '省属', level: '省重点', categories: ['综合'], tuition: [4000, 5200], logo: '🎓' },
  { id: 18, name: '武汉科技大学', province: '湖北', type: '省属', level: '省重点', categories: ['理工'], tuition: [4000, 5200], logo: '🎓' },
  { id: 19, name: '湖北工业大学', province: '湖北', type: '省属', level: '省重点', categories: ['理工'], tuition: [4000, 5200], logo: '🎓' },
  { id: 20, name: '武汉工程大学', province: '湖北', type: '省属', level: '省重点', categories: ['理工'], tuition: [4000, 5200], logo: '🎓' },
  { id: 21, name: '江汉大学', province: '湖北', type: '省属', level: '普通本科', categories: ['综合'], tuition: [4000, 5200], logo: '🎓' },
  { id: 22, name: '湖北师范大学', province: '湖北', type: '省属', level: '普通本科', categories: ['师范'], tuition: [4000, 5200], logo: '🎓' },
  { id: 23, name: '郑州大学', province: '河南', type: '211', level: '双一流', categories: ['综合'], tuition: [4400, 5700], logo: '🏛️' },
  { id: 24, name: '南昌大学', province: '江西', type: '211', level: '双一流', categories: ['综合'], tuition: [4400, 5700], logo: '🏛️' },
  { id: 25, name: '深圳大学', province: '广东', type: '省属', level: '省重点', categories: ['综合'], tuition: [5000, 6000], logo: '🎓' }
]

const majorData = [
  { id: 1, name: '计算机科学与技术', category: '工学', subCategory: '计算机类', hollandCode: 'IRC', desc: '研究计算机系统的基础理论与应用', videoCover: '💻' },
  { id: 2, name: '软件工程', category: '工学', subCategory: '计算机类', hollandCode: 'IRC', desc: '培养软件开发的工程化方法与能力', videoCover: '💻' },
  { id: 3, name: '人工智能', category: '工学', subCategory: '计算机类', hollandCode: 'IRC', desc: '研究智能系统的理论与应用', videoCover: '🤖' },
  { id: 4, name: '临床医学', category: '医学', subCategory: '临床医学类', hollandCode: 'ISE', desc: '培养临床医疗诊断与治疗能力', videoCover: '🏥' },
  { id: 5, name: '金融学', category: '经济学', subCategory: '金融学类', hollandCode: 'ECS', desc: '研究货币、银行与金融市场运行', videoCover: '💰' },
  { id: 6, name: '法学', category: '法学', subCategory: '法学类', hollandCode: 'ESC', desc: '培养法律思维与实务能力', videoCover: '⚖️' },
  { id: 7, name: '会计学', category: '管理学', subCategory: '工商管理类', hollandCode: 'ECS', desc: '培养财务信息确认、计量与报告能力', videoCover: '📊' },
  { id: 8, name: '电气工程及其自动化', category: '工学', subCategory: '电气类', hollandCode: 'IRC', desc: '研究电气工程领域理论与技术应用', videoCover: '⚡' },
  { id: 9, name: '土木工程', category: '工学', subCategory: '土木类', hollandCode: 'IRA', desc: '培养建筑工程设计施工管理能力', videoCover: '🏗️' },
  { id: 10, name: '汉语言文学', category: '文学', subCategory: '中国语言文学类', hollandCode: 'AES', desc: '研究中国语言文学的历史与现状', videoCover: '📖' },
  { id: 11, name: '英语', category: '文学', subCategory: '外国语言文学类', hollandCode: 'AES', desc: '培养英语语言文学及跨文化交际能力', videoCover: '🌍' },
  { id: 12, name: '数学与应用数学', category: '理学', subCategory: '数学类', hollandCode: 'IRC', desc: '研究数学理论及应用方法', videoCover: '📐' },
  { id: 13, name: '机械设计制造及其自动化', category: '工学', subCategory: '机械类', hollandCode: 'IRC', desc: '培养机械设计制造及应用能力', videoCover: '⚙️' },
  { id: 14, name: '新闻传播学', category: '文学', subCategory: '新闻传播学类', hollandCode: 'AES', desc: '培养新闻采编与传播能力', videoCover: '📰' },
  { id: 15, name: '建筑学', category: '工学', subCategory: '建筑类', hollandCode: 'IRA', desc: '培养建筑设计创作与城市规划设计能力', videoCover: '🏛️' },
  { id: 16, name: '数据科学与大数据技术', category: '工学', subCategory: '计算机类', hollandCode: 'IRC', desc: '培养大数据采集处理与分析能力', videoCover: '📈' },
  { id: 17, name: '电子信息工程', category: '工学', subCategory: '电子信息类', hollandCode: 'IRC', desc: '研究电子信息系统设计与应用', videoCover: '📡' },
  { id: 18, name: '护理学', category: '医学', subCategory: '护理学类', hollandCode: 'SIA', desc: '培养临床护理与健康照护能力', videoCover: '💉' },
  { id: 19, name: '教育学', category: '教育学', subCategory: '教育学类', hollandCode: 'SEC', desc: '培养教育教学与管理能力', videoCover: '📚' },
  { id: 20, name: '工商管理', category: '管理学', subCategory: '工商管理类', hollandCode: 'ECS', desc: '培养企业管理与经营决策能力', videoCover: '👔' }
]

const admissionData = {
  '湖北': {
    '理科': {
      2024: { line1: 527, line2: 432, line3: 375 },
      2023: { line1: 525, line2: 424, line3: 370 },
      2022: { line1: 520, line2: 420, line3: 365 },
      2021: { line1: 521, line2: 415, line3: 360 }
    },
    '文科': {
      2024: { line1: 532, line2: 435, line3: 380 },
      2023: { line1: 528, line2: 430, line3: 375 },
      2022: { line1: 531, line2: 426, line3: 370 },
      2021: { line1: 530, line2: 425, line3: 368 }
    }
  }
}

function getSchools() {
  return schoolData
}

function getMajors() {
  return majorData
}

function getAdmissionData() {
  return admissionData
}

function filterSchools({ province, type, tuitionRange, category }) {
  let result = schoolData
  if (province) {
    result = result.filter(s => s.province === province)
  }
  if (type) {
    result = result.filter(s => s.type === type)
  }
  if (tuitionRange && tuitionRange.length === 2) {
    result = result.filter(s => s.tuition[0] >= tuitionRange[0] && s.tuition[1] <= tuitionRange[1])
  }
  if (category) {
    result = result.filter(s => s.categories.includes(category))
  }
  return result
}

function calculateProbability(score, school, subject, province) {
  const data = admissionData[province] && admissionData[province][subject]
  if (!data) return 50

  const latest = data[2024]
  const diff = score - latest.line1

  if (school.type === '985') {
    if (diff >= 80) return 92
    if (diff >= 60) return 75
    if (diff >= 40) return 50
    if (diff >= 25) return 25
    return 8
  }
  if (school.type === '211') {
    if (diff >= 50) return 90
    if (diff >= 30) return 72
    if (diff >= 15) return 48
    if (diff >= 5) return 28
    return 10
  }
  if (school.type === '省属') {
    if (diff >= 40) return 92
    if (diff >= 20) return 78
    if (diff >= 5) return 55
    if (diff >= -5) return 30
    return 12
  }
  return 50
}

function getRecommendations(score, subject, province) {
  const schools = schoolData
  const results = schools.map(school => {
    const prob = calculateProbability(score, school, subject, province)
    return { ...school, probability: prob }
  })

  const rush = results.filter(s => s.probability >= 15 && s.probability < 45).sort((a, b) => b.probability - a.probability).slice(0, 5)
  const stable = results.filter(s => s.probability >= 45 && s.probability < 75).sort((a, b) => b.probability - a.probability).slice(0, 5)
  const safe = results.filter(s => s.probability >= 75).sort((a, b) => b.probability - a.probability).slice(0, 5)

  return { rush, stable, safe }
}

function getHollandQuestions() {
  return [
    { id: 1, text: '你喜欢解决复杂的逻辑问题吗？', type: 'R' },
    { id: 2, text: '你喜欢动手制作或修理东西吗？', type: 'R' },
    { id: 3, text: '你对机械或工具的操作感兴趣吗？', type: 'R' },
    { id: 4, text: '你喜欢进行科学实验或研究吗？', type: 'I' },
    { id: 5, text: '你对探索未知领域充满好奇吗？', type: 'I' },
    { id: 6, text: '你善于分析和处理数据吗？', type: 'I' },
    { id: 7, text: '你喜欢创作艺术作品吗？', type: 'A' },
    { id: 8, text: '你享受音乐、绘画等艺术活动吗？', type: 'A' },
    { id: 9, text: '你有丰富的想象力和创造力吗？', type: 'A' },
    { id: 10, text: '你愿意帮助他人解决困难吗？', type: 'S' },
    { id: 11, text: '你善于倾听和安慰他人吗？', type: 'S' },
    { id: 12, text: '你喜欢与人合作完成工作吗？', type: 'S' },
    { id: 13, text: '你享受领导团队完成目标吗？', type: 'E' },
    { id: 14, text: '你善于说服他人接受你的观点吗？', type: 'E' },
    { id: 15, text: '你对商业活动和管理感兴趣吗？', type: 'E' },
    { id: 16, text: '你喜欢按规则和流程处理事务吗？', type: 'C' },
    { id: 17, text: '你做事注重细节和条理性吗？', type: 'C' },
    { id: 18, text: '你擅长整理和归档资料吗？', type: 'C' },
    { id: 19, text: '你喜欢户外活动或体育运动吗？', type: 'R' },
    { id: 20, text: '你擅长观察事物的规律吗？', type: 'I' },
    { id: 21, text: '你喜欢尝试不同的表达方式吗？', type: 'A' },
    { id: 22, text: '你愿意参与志愿服务或社区活动吗？', type: 'S' },
    { id: 23, text: '你敢于承担风险追求更大的回报吗？', type: 'E' },
    { id: 24, text: '你习惯按照计划表安排工作吗？', type: 'C' },
    { id: 25, text: '你对计算机编程有兴趣吗？', type: 'I' },
    { id: 26, text: '你觉得写代码是一种享受吗？', type: 'R' },
    { id: 27, text: '你喜欢设计精美的界面或作品吗？', type: 'A' },
    { id: 28, text: '你希望未来从事教育相关的工作吗？', type: 'S' },
    { id: 29, text: '你有创业的想法或经历吗？', type: 'E' },
    { id: 30, text: '你在团队中通常负责协调和组织吗？', type: 'C' }
  ]
}

function calculateHolland(answers) {
  const scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
  answers.forEach(a => {
    if (a.score > 0) {
      scores[a.type] += a.score
    }
  })

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1])
  const topCode = sorted.slice(0, 3).map(s => s[0]).join('')

  const typeNames = {
    R: '现实型（Realistic）',
    I: '研究型（Investigative）',
    A: '艺术型（Artistic）',
    S: '社会型（Social）',
    E: '企业型（Enterprising）',
    C: '常规型（Conventional）'
  }

  const typeDesc = {
    R: '你注重实践，喜欢动手操作，善于解决具体问题。适合从事技术、工程类工作。',
    I: '你好奇心强，善于分析和思考，喜欢探索未知领域。适合从事科研、技术开发类工作。',
    A: '你富有想象力和创造力，追求自我表达。适合从事设计、艺术创作类工作。',
    S: '你关心他人，善于沟通和合作。适合从事教育、医疗、咨询类工作。',
    E: '你自信果断，善于领导和影响他人。适合从事管理、营销、创业类工作。',
    C: '你注重规则和细节，做事有条理。适合从事财务、行政、数据管理类工作。'
  }

  const matchedMajors = majorData.filter(m => {
    return topCode.split('').some(c => m.hollandCode.includes(c))
  })

  return {
    scores,
    topCode,
    primaryType: sorted[0][0],
    typeName: typeNames[sorted[0][0]],
    typeDesc: typeDesc[sorted[0][0]],
    allTypes: sorted.map(s => ({ code: s[0], name: typeNames[s[0]], score: s[1] })),
    matchedMajors: matchedMajors.slice(0, 8)
  }
}

const provinceList = ['北京', '上海', '广东', '浙江', '江苏', '湖北', '湖南', '四川', '河南', '江西', '山东', '安徽', '福建', '重庆', '陕西', '天津', '河北', '辽宁', '吉林', '黑龙江']

const schoolTypeList = ['985', '211', '省属']

const categoryList = ['综合', '理工', '师范', '财经', '政法', '医药', '农林', '艺术']

module.exports = {
  getSchools,
  getMajors,
  getAdmissionData,
  filterSchools,
  calculateProbability,
  getRecommendations,
  getHollandQuestions,
  calculateHolland,
  provinceList,
  schoolTypeList,
  categoryList
}
