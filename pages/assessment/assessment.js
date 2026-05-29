const { getHollandQuestions, calculateHolland } = require('../../utils/data')

Page({
  data: {
    step: 'intro',
    questions: [],
    currentIndex: 0,
    currentQuestion: null,
    currentAnswer: null,
    answers: [],
    progress: 0,
    result: null,
    maxScore: 10
  },

  startTest() {
    const questions = getHollandQuestions()
    const answers = questions.map(q => ({ id: q.id, type: q.type, score: -1 }))
    this.setData({
      step: 'test',
      questions,
      answers,
      currentIndex: 0,
      currentQuestion: questions[0],
      currentAnswer: null,
      progress: (1 / questions.length) * 100
    })
  },

  selectAnswer(e) {
    const score = Number(e.currentTarget.dataset.score)
    const { currentIndex, answers } = this.data
    answers[currentIndex].score = score
    this.setData({ currentAnswer: score, answers })
  },

  prevQuestion() {
    if (this.data.currentIndex > 0) {
      const newIndex = this.data.currentIndex - 1
      this.setData({
        currentIndex: newIndex,
        currentQuestion: this.data.questions[newIndex],
        currentAnswer: this.data.answers[newIndex].score >= 0 ? this.data.answers[newIndex].score : null,
        progress: ((newIndex + 1) / this.data.questions.length) * 100
      })
    }
  },

  nextQuestion() {
    const { currentIndex, questions, answers } = this.data
    if (answers[currentIndex].score < 0) {
      wx.showToast({ title: '请选择一个选项', icon: 'none' })
      return
    }

    if (currentIndex < questions.length - 1) {
      const newIndex = currentIndex + 1
      this.setData({
        currentIndex: newIndex,
        currentQuestion: questions[newIndex],
        currentAnswer: answers[newIndex].score >= 0 ? answers[newIndex].score : null,
        progress: ((newIndex + 1) / questions.length) * 100
      })
    } else {
      const validAnswers = answers.filter(a => a.score >= 0)
      const result = calculateHolland(validAnswers)
      const maxScore = Math.max(...result.allTypes.map(t => t.score), 1)
      this.setData({ step: 'result', result, maxScore })
    }
  },

  retakeTest() {
    this.setData({ step: 'intro' })
  },

  goMajorDetail(e) {
    wx.navigateTo({ url: `/pages/major-detail/major-detail?id=${e.currentTarget.dataset.id}` })
  }
})
