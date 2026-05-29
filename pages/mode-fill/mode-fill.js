const { getSchools, getMajors, categoryList } = require('../../utils/data')

Page({
  data: {
    mode: 'school',
    schoolLevel: '',
    selectedCategory: '',
    attrFilter: '985',
    catFilter: '',
    categories: ['工学', '理学', '文学', '经济学', '管理学', '法学', '医学', '教育学'],
    schoolCategories: categoryList,
    schoolResults: [],
    majorResults: [],
    attrResults: []
  },

  onLoad() {
    this.setData({ schoolResults: getSchools().slice(0, 10) })
    this.filterByAttr()
  },

  switchMode(e) {
    this.setData({ mode: e.currentTarget.dataset.mode })
  },

  selectSchoolLevel(e) {
    const val = e.currentTarget.dataset.val
    this.setData({ schoolLevel: val })
    let schools = getSchools()
    if (val) {
      schools = schools.filter(s => s.type === val)
    }
    this.setData({ schoolResults: schools })
  },

  selectCategory(e) {
    const val = e.currentTarget.dataset.val
    this.setData({ selectedCategory: val })
    const majors = getMajors().filter(m => m.category === val)
    this.setData({ majorResults: majors })
  },

  selectAttr(e) {
    this.setData({ attrFilter: e.currentTarget.dataset.val })
    this.filterByAttr()
  },

  selectCatFilter(e) {
    this.setData({ catFilter: e.currentTarget.dataset.val })
    this.filterByAttr()
  },

  filterByAttr() {
    const { attrFilter, catFilter } = this.data
    let results = getSchools()
    if (attrFilter) {
      results = results.filter(s => s.type === attrFilter)
    }
    if (catFilter) {
      results = results.filter(s => s.categories.includes(catFilter))
    }
    this.setData({ attrResults: results })
  },

  goDetail(e) {
    wx.navigateTo({ url: `/pages/school-detail/school-detail?id=${e.currentTarget.dataset.id}` })
  },

  goMajorDetail(e) {
    wx.navigateTo({ url: `/pages/major-detail/major-detail?id=${e.currentTarget.dataset.id}` })
  }
})
