const { getMajors } = require('../../utils/data')

Page({
  data: {
    keyword: '',
    activeCat: '',
    categories: ['工学', '理学', '文学', '经济学', '管理学', '法学', '医学', '教育学'],
    filteredMajors: [],
    showVideo: false,
    currentMajor: {}
  },

  onLoad() {
    this.setData({ filteredMajors: getMajors() })
  },

  onSearch(e) {
    this.setData({ keyword: e.detail.value })
  },

  doSearch() {
    const { keyword, activeCat } = this.data
    let results = getMajors()
    if (keyword) {
      results = results.filter(m => m.name.includes(keyword))
    }
    if (activeCat) {
      results = results.filter(m => m.category === activeCat)
    }
    this.setData({ filteredMajors: results })
  },

  selectCat(e) {
    const val = e.currentTarget.dataset.val
    this.setData({ activeCat: val })
    this.doSearch()
  },

  playVideo(e) {
    const id = e.currentTarget.dataset.id
    const major = getMajors().find(m => m.id === id)
    this.setData({ showVideo: true, currentMajor: major || {} })
  },

  closeVideo() {
    this.setData({ showVideo: false })
  }
})
