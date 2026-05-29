App({
  globalData: {
    userInfo: null,
    score: null,
    rank: null,
    province: '湖北',
    subject: '理科',
    favorites: {
      schools: [],
      majors: []
    }
  },

  onLaunch() {
    const fav = wx.getStorageSync('favorites')
    if (fav) {
      this.globalData.favorites = JSON.parse(fav)
    }
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.globalData.userInfo = JSON.parse(userInfo)
    }
  },

  saveFavorites() {
    wx.setStorageSync('favorites', JSON.stringify(this.globalData.favorites))
  },

  toggleFavoriteSchool(school) {
    const idx = this.globalData.favorites.schools.findIndex(s => s.id === school.id)
    if (idx > -1) {
      this.globalData.favorites.schools.splice(idx, 1)
    } else {
      this.globalData.favorites.schools.push(school)
    }
    this.saveFavorites()
    return idx === -1
  },

  toggleFavoriteMajor(major) {
    const idx = this.globalData.favorites.majors.findIndex(m => m.id === major.id)
    if (idx > -1) {
      this.globalData.favorites.majors.splice(idx, 1)
    } else {
      this.globalData.favorites.majors.push(major)
    }
    this.saveFavorites()
    return idx === -1
  },

  isFavoriteSchool(id) {
    return this.globalData.favorites.schools.some(s => s.id === id)
  },

  isFavoriteMajor(id) {
    return this.globalData.favorites.majors.some(m => m.id === id)
  }
})
