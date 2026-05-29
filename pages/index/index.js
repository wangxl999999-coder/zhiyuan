const { getSchools, getAdmissionData, provinceList } = require('../../utils/data')

Page({
  data: {
    provinces: provinceList,
    subjects: ['理科', '文科'],
    provinceIndex: 0,
    subjectIndex: 0,
    score: '',
    rank: '',
    hasScore: false,
    scoreDiff: 0,
    hotSchools: []
  },

  onLoad() {
    const app = getApp()
    const hotSchools = getSchools().slice(0, 5)
    this.setData({ hotSchools })

    if (app.globalData.score) {
      this.setData({
        score: app.globalData.score,
        rank: app.globalData.rank || '',
        provinceIndex: provinceList.indexOf(app.globalData.province),
        subjectIndex: app.globalData.subject === '文科' ? 1 : 0,
        hasScore: true
      })
      this.calcDiff()
    }
  },

  onProvinceChange(e) {
    this.setData({ provinceIndex: e.detail.value })
  },

  onSubjectChange(e) {
    this.setData({ subjectIndex: e.detail.value })
  },

  onScoreInput(e) {
    this.setData({ score: e.detail.value })
  },

  onRankInput(e) {
    this.setData({ rank: e.detail.value })
  },

  onStart() {
    const { score, provinces, provinceIndex, subjects, subjectIndex, rank } = this.data
    if (!score || Number(score) <= 0) {
      wx.showToast({ title: '请输入有效分数', icon: 'none' })
      return
    }
    const app = getApp()
    app.globalData.score = Number(score)
    app.globalData.rank = rank
    app.globalData.province = provinces[provinceIndex]
    app.globalData.subject = subjects[subjectIndex]
    this.setData({ hasScore: true })
    this.calcDiff()
    wx.switchTab({ url: '/pages/recommend/recommend' })
  },

  calcDiff() {
    const { score, provinces, provinceIndex, subjects, subjectIndex } = this.data
    const province = provinces[provinceIndex]
    const subject = subjects[subjectIndex]
    const data = getAdmissionData()
    if (data[province] && data[province][subject]) {
      const line = data[province][subject][2024].line1
      this.setData({ scoreDiff: Number(score) - line })
    }
  },

  onEditScore() {
    this.setData({ hasScore: false })
  },

  goRecommend() {
    wx.switchTab({ url: '/pages/recommend/recommend' })
  },

  goModeFill() {
    wx.navigateTo({ url: '/pages/mode-fill/mode-fill' })
  },

  goFilter() {
    wx.navigateTo({ url: '/pages/filter/filter' })
  },

  goSimulate() {
    wx.switchTab({ url: '/pages/simulate/simulate' })
  },

  goDataQuery() {
    wx.navigateTo({ url: '/pages/data-query/data-query' })
  },

  goAssessment() {
    wx.navigateTo({ url: '/pages/assessment/assessment' })
  },

  goMajorDetail() {
    wx.navigateTo({ url: '/pages/major-detail/major-detail' })
  },

  goConsultant() {
    wx.switchTab({ url: '/pages/consultant/consultant' })
  },

  goSchoolDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/school-detail/school-detail?id=${id}` })
  }
})
