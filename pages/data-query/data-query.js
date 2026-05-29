const { getAdmissionData, getSchools, provinceList } = require('../../utils/data')

Page({
  data: {
    provinces: provinceList,
    subjects: ['理科', '文科'],
    provinceIndex: 0,
    subjectIndex: 0,
    lineData: null,
    searchKeyword: '',
    searchResults: []
  },

  onLoad() {
    this.setData({ searchResults: getSchools().slice(0, 8) })
  },

  onProvinceChange(e) {
    this.setData({ provinceIndex: e.detail.value })
  },

  onSubjectChange(e) {
    this.setData({ subjectIndex: e.detail.value })
  },

  queryLine() {
    const { provinces, provinceIndex, subjects, subjectIndex } = this.data
    const province = provinces[provinceIndex]
    const subject = subjects[subjectIndex]
    const data = getAdmissionData()

    if (data[province] && data[province][subject]) {
      const raw = data[province][subject]
      const lineData = Object.keys(raw).sort((a, b) => b - a).map(year => ({
        year,
        line1: raw[year].line1,
        line2: raw[year].line2,
        line3: raw[year].line3
      }))
      this.setData({ lineData })
    } else {
      wx.showToast({ title: '暂无该省份数据', icon: 'none' })
    }
  },

  onSearchInput(e) {
    this.setData({ searchKeyword: e.detail.value })
  },

  searchSchools() {
    const { searchKeyword } = this.data
    if (!searchKeyword) {
      this.setData({ searchResults: getSchools().slice(0, 8) })
      return
    }
    const results = getSchools().filter(s => s.name.includes(searchKeyword))
    this.setData({ searchResults: results })
  },

  goDetail(e) {
    wx.navigateTo({ url: `/pages/school-detail/school-detail?id=${e.currentTarget.dataset.id}` })
  }
})
