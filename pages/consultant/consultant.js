const app = getApp()

Page({
  data: {
    messages: [
      {
        id: 1,
        role: 'consultant',
        text: '你好！我是智愿通的专业咨询师，很高兴为你提供高考志愿填报指导。你可以问我任何关于院校选择、专业方向、录取概率的问题。'
      }
    ],
    inputText: '',
    quickQuestions: [
      '我的分数能上什么学校？',
      '哪些专业就业前景好？',
      '如何合理搭配冲稳保？',
      '热门专业有哪些？'
    ],
    scrollTo: ''
  },

  onShow() {
    this.scrollToBottom()
  },

  onInput(e) {
    this.setData({ inputText: e.detail.value })
  },

  sendMessage() {
    const { inputText, messages } = this.data
    if (!inputText.trim()) return

    const userMsg = {
      id: messages.length + 1,
      role: 'user',
      text: inputText.trim()
    }

    let reply = '感谢你的咨询！根据你的情况，我建议你综合考虑以下因素：1）结合自身兴趣和优势选择专业方向；2）合理分配冲刺、稳妥、保底院校比例；3）关注院校的综合实力和地域优势。如需更详细的个性化建议，请提供你的分数和位次信息。'

    if (app.globalData.score) {
      reply = `感谢你的咨询！根据你的分数 ${app.globalData.score} 分（${app.globalData.province}${app.globalData.subject}），我建议你：1）先通过首页的"冲稳保推荐"获取基础方案；2）结合霍兰德测评结果选择专业方向；3）用模拟填报功能反复调整。有什么具体问题可以继续问我！`
    }

    const consultantMsg = {
      id: messages.length + 2,
      role: 'consultant',
      text: reply
    }

    this.setData({
      messages: [...messages, userMsg, consultantMsg],
      inputText: ''
    })
    this.scrollToBottom()
  },

  sendQuick(e) {
    this.setData({ inputText: e.currentTarget.dataset.text })
    this.sendMessage()
  },

  scrollToBottom() {
    setTimeout(() => {
      this.setData({ scrollTo: 'scroll-bottom' })
    }, 100)
  }
})
