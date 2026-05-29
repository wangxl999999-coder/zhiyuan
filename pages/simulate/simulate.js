const { getSchools, getRecommendations, getAdmissionData } = require('../../utils/data')

Page({
  data: {
    hasScore: false,
    score: 0,
    province: '',
    subject: '',
    scoreDiff: 0,
    groups: [
      { key: 'rush', label: '🔴 冲刺志愿', max: 5, schools: [], slots: [] },
      { key: 'stable', label: '🔵 稳妥志愿', max: 5, schools: [], slots: [] },
      { key: 'safe', label: '🟢 保底志愿', max: 5, schools: [], slots: [] }
    ],
    totalSlots: 15,
    showPicker: false,
    pickerKeyword: '',
    pickerSchools: [],
    currentGroup: '',
    currentIndex: 0,
    showSuccess: false
  },

  onShow() {
    const app = getApp()
    if (app.globalData.score) {
      const { score, province, subject } = app.globalData
      const data = getAdmissionData()
      let scoreDiff = 0
      if (data[province] && data[province][subject]) {
        scoreDiff = score - data[province][subject][2024].line1
      }

      const draft = wx.getStorageSync('draft_' + score)
      if (draft) {
        const parsed = JSON.parse(draft)
        this.initGroups(parsed)
      } else {
        const result = getRecommendations(score, subject, province)
        const groups = this.data.groups.map(g => {
          let schools = []
          if (g.key === 'rush') schools = result.rush.slice(0, 3).map(s => ({ school: { id: s.id, name: s.name }, major: '' }))
          if (g.key === 'stable') schools = result.stable.slice(0, 3).map(s => ({ school: { id: s.id, name: s.name }, major: '' }))
          if (g.key === 'safe') schools = result.safe.slice(0, 2).map(s => ({ school: { id: s.id, name: s.name }, major: '' }))
          return { ...g, schools, slots: this.createSlots(schools, g.max) }
        })
        this.setData({ groups })
      }

      this.setData({ hasScore: true, score, province, subject, scoreDiff })
    }
  },

  createSlots(schools, max) {
    const slots = []
    for (let i = 0; i < max; i++) {
      slots.push({
        index: i,
        school: schools[i] ? schools[i].school : null,
        major: schools[i] ? schools[i].major : ''
      })
    }
    return slots
  },

  initGroups(savedGroups) {
    const groups = this.data.groups.map(g => {
      const saved = savedGroups.find(sg => sg.key === g.key) || g
      const schools = saved.schools || []
      return { ...g, schools, slots: this.createSlots(schools, g.max) }
    })
    this.setData({ groups })
  },

  editSlot(e) {
    const { group, index } = e.currentTarget.dataset
    this.setData({
      showPicker: true,
      currentGroup: group,
      currentIndex: index,
      pickerSchools: getSchools(),
      pickerKeyword: ''
    })
  },

  removeSlot(e) {
    const { group, index } = e.currentTarget.dataset
    const groups = this.data.groups.map(g => {
      if (g.key === group) {
        const schools = [...g.schools]
        schools[index] = { school: null, major: '' }
        return { ...g, schools, slots: this.createSlots(schools, g.max) }
      }
      return g
    })
    this.setData({ groups })
    this.saveDraft()
  },

  onPickerSearch(e) {
    const keyword = e.detail.value
    this.setData({ pickerKeyword: keyword })
    const schools = getSchools().filter(s => s.name.includes(keyword))
    this.setData({ pickerSchools: schools })
  },

  selectSchool(e) {
    const id = e.currentTarget.dataset.id
    const school = getSchools().find(s => s.id === id)
    const { currentGroup, currentIndex, groups } = this.data
    const newGroups = groups.map(g => {
      if (g.key === currentGroup) {
        const schools = [...g.schools]
        while (schools.length <= currentIndex) {
          schools.push({ school: null, major: '' })
        }
        schools[currentIndex] = { school: { id: school.id, name: school.name }, major: '' }
        return { ...g, schools, slots: this.createSlots(schools, g.max) }
      }
      return g
    })
    this.setData({ groups: newGroups, showPicker: false })
    this.saveDraft()
  },

  closePicker() {
    this.setData({ showPicker: false })
  },

  saveDraft() {
    const { score, groups } = this.data
    const draftData = groups.map(g => ({ key: g.key, schools: g.schools }))
    wx.setStorageSync('draft_' + score, JSON.stringify(draftData))
  },

  clearAll() {
    wx.showModal({
      title: '确认清空',
      content: '将清空所有志愿草稿，确定继续？',
      success: (res) => {
        if (res.confirm) {
          const groups = this.data.groups.map(g => ({
            ...g,
            schools: [],
            slots: this.createSlots([], g.max)
          }))
          this.setData({ groups })
          this.saveDraft()
        }
      }
    })
  },

  submitDraft() {
    const { groups } = this.data
    const filled = groups.reduce((acc, g) => acc + g.schools.filter(s => s.school).length, 0)
    if (filled === 0) {
      wx.showToast({ title: '请至少添加一个志愿', icon: 'none' })
      return
    }
    this.setData({ showSuccess: true })
  },

  closeSuccess() {
    this.setData({ showSuccess: false })
  }
})
