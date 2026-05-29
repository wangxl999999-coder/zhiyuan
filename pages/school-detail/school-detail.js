const { getSchools, getMajors, calculateProbability, getAdmissionData } = require('../../utils/data')
const app = getApp()

Page({
  data: {
    school: {},
    isFav: false,
    probability: 0,
    myScore: 0,
    scoreHistory: [],
    relatedMajors: [],
    headerColor1: '#4A6CF7',
    headerColor2: '#6C5CE7'
  },

  onLoad(options) {
    const id = Number(options.id)
    const school = getSchools().find(s => s.id === id)

    if (school) {
      const colors = {
        '985': ['#4A6CF7', '#6C5CE7'],
        '211': ['#2ed573', '#7bed9f'],
        '省属': ['#ffa502', '#ff6348']
      }
      const [c1, c2] = colors[school.type] || ['#4A6CF7', '#6C5CE7']

      const relatedMajors = getMajors().slice(0, 6)

      let probability = 0
      let myScore = 0
      if (app.globalData.score) {
        myScore = app.globalData.score
        probability = calculateProbability(myScore, school, app.globalData.subject, app.globalData.province)
      }

      const baseScore = school.type === '985' ? 600 : school.type === '211' ? 550 : 500
      const scoreHistory = [
        { year: 2024, score: baseScore + 5, rank: Math.floor(Math.random() * 20000 + 5000), diff: baseScore + 5 - 527 },
        { year: 2023, score: baseScore + 2, rank: Math.floor(Math.random() * 20000 + 5000), diff: baseScore + 2 - 525 },
        { year: 2022, score: baseScore - 1, rank: Math.floor(Math.random() * 20000 + 5000), diff: baseScore - 1 - 520 },
        { year: 2021, score: baseScore - 3, rank: Math.floor(Math.random() * 20000 + 5000), diff: baseScore - 3 - 521 }
      ]

      this.setData({
        school,
        isFav: app.isFavoriteSchool(id),
        probability,
        myScore,
        scoreHistory,
        relatedMajors,
        headerColor1: c1,
        headerColor2: c2
      })
    }
  },

  toggleFav() {
    const { school, isFav } = this.data
    const added = app.toggleFavoriteSchool({ id: school.id, name: school.name, province: school.province, type: school.type, logo: school.logo })
    this.setData({ isFav: added })
    wx.showToast({ title: added ? '已收藏' : '已取消', icon: 'none' })
  },

  goMajorDetail(e) {
    wx.navigateTo({ url: `/pages/major-detail/major-detail?id=${e.currentTarget.dataset.id}` })
  }
})
