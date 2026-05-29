const { getRecommendations, getAdmissionData, provinceList } = require('../../utils/data')

Page({
  data: {
    hasScore: false,
    score: 0,
    province: '',
    subject: '',
    scoreDiff: 0,
    activeTab: 'rush',
    rush: [],
    stable: [],
    safe: [],
    currentList: []
  },

  onShow() {
    const app = getApp()
    if (app.globalData.score) {
      const { score, rank, province, subject } = app.globalData
      const data = getAdmissionData()
      let scoreDiff = 0
      if (data[province] && data[province][subject]) {
        scoreDiff = score - data[province][subject][2024].line1
      }

      const result = getRecommendations(score, subject, province)
      const markFav = (list) => list.map(s => ({
        ...s,
        isFav: app.isFavoriteSchool(s.id)
      }))

      this.setData({
        hasScore: true,
        score,
        province,
        subject,
        scoreDiff,
        rush: markFav(result.rush),
        stable: markFav(result.stable),
        safe: markFav(result.safe)
      })
      this.updateCurrentList()
    }
  },

  switchTab(e) {
    this.setData({ activeTab: e.currentTarget.dataset.tab })
    this.updateCurrentList()
  },

  updateCurrentList() {
    const { activeTab, rush, stable, safe } = this.data
    this.setData({ currentList: this.data[activeTab] })
  },

  toggleFav(e) {
    const item = e.currentTarget.dataset.item
    const app = getApp()
    const added = app.toggleFavoriteSchool({ id: item.id, name: item.name, province: item.province, type: item.type, logo: item.logo })
    wx.showToast({ title: added ? '已收藏' : '已取消', icon: 'none' })
    this.onShow()
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/school-detail/school-detail?id=${id}` })
  },

  goIndex() {
    wx.switchTab({ url: '/pages/index/index' })
  }
})
