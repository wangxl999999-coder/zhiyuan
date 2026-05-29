const app = getApp()
const { getMajors } = require('../../utils/data')

Page({
  data: {
    activeTab: 'school',
    schools: [],
    majors: []
  },

  onShow() {
    this.loadFavorites()
  },

  loadFavorites() {
    const fav = app.globalData.favorites
    const allMajors = getMajors()
    const majorDetails = fav.majors.map(m => {
      const found = allMajors.find(am => am.id === m.id)
      return found || m
    })
    this.setData({
      schools: fav.schools,
      majors: majorDetails
    })
  },

  switchTab(e) {
    this.setData({ activeTab: e.currentTarget.dataset.tab })
  },

  removeSchool(e) {
    const id = e.currentTarget.dataset.id
    const school = app.globalData.favorites.schools.find(s => s.id === id)
    if (school) {
      app.toggleFavoriteSchool(school)
      this.loadFavorites()
    }
  },

  removeMajor(e) {
    const id = e.currentTarget.dataset.id
    const major = app.globalData.favorites.majors.find(m => m.id === id)
    if (major) {
      app.toggleFavoriteMajor(major)
      this.loadFavorites()
    }
  },

  goDetail(e) {
    wx.navigateTo({ url: `/pages/school-detail/school-detail?id=${e.currentTarget.dataset.id}` })
  },

  goMajorDetail(e) {
    wx.navigateTo({ url: `/pages/major-detail/major-detail?id=${e.currentTarget.dataset.id}` })
  }
})
