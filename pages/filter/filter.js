const { filterSchools, provinceList, schoolTypeList, categoryList, getSchools } = require('../../utils/data')

Page({
  data: {
    provinces: ['全部', ...provinceList],
    schoolTypes: ['全部', ...schoolTypeList],
    categories: ['全部', ...categoryList],
    selectedProvince: '全部',
    selectedType: '全部',
    selectedCategory: '全部',
    tuitionMin: '',
    tuitionMax: '',
    results: [],
    resultCount: 0
  },

  onLoad() {
    this.doFilter()
  },

  selectProvince(e) {
    this.setData({ selectedProvince: e.currentTarget.dataset.val })
  },

  selectType(e) {
    this.setData({ selectedType: e.currentTarget.dataset.val })
  },

  selectCategory(e) {
    this.setData({ selectedCategory: e.currentTarget.dataset.val })
  },

  onTuitionMin(e) {
    this.setData({ tuitionMin: e.detail.value })
  },

  onTuitionMax(e) {
    this.setData({ tuitionMax: e.detail.value })
  },

  resetFilter() {
    this.setData({
      selectedProvince: '全部',
      selectedType: '全部',
      selectedCategory: '全部',
      tuitionMin: '',
      tuitionMax: '',
      results: getSchools()
    })
  },

  doFilter() {
    const { selectedProvince, selectedType, selectedCategory, tuitionMin, tuitionMax } = this.data
    const province = selectedProvince === '全部' ? null : selectedProvince
    const type = selectedType === '全部' ? null : selectedType
    const category = selectedCategory === '全部' ? null : selectedCategory
    let tuitionRange = null
    if (tuitionMin && tuitionMax) {
      tuitionRange = [Number(tuitionMin), Number(tuitionMax)]
    }
    const results = filterSchools({ province, type, tuitionRange, category })
    this.setData({ results, resultCount: results.length })
  },

  goDetail(e) {
    wx.navigateTo({ url: `/pages/school-detail/school-detail?id=${e.currentTarget.dataset.id}` })
  }
})
