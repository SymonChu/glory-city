const util = require('../../utils/util')

Page({
  data: { help: null, replyText: '' },

  onLoad(options) {
    const helps = wx.getStorageSync('helps') || []
    const help = helps.find(h => h.id === options.id)
    if (help) this.setData({ help })
  },

  onInputReply(e) { this.setData({ replyText: e.detail.value }) },

  onSendReply() {
    const text = this.data.replyText.trim()
    if (!text) { wx.showToast({ title: '请输入回复', icon: 'none' }); return }
    const helps = wx.getStorageSync('helps') || []
    const help = helps.find(h => h.id === this.data.help.id)
    if (help) {
      const userInfo = util.getUserInfo()
      help.replies.push({
        id: util.generateId(), author: userInfo.nickname, content: text,
        time: util.formatTime(new Date())
      })
      wx.setStorageSync('helps', helps)
      this.setData({ help: { ...help }, replyText: '' })
      wx.showToast({ title: '回复成功', icon: 'success' })
    }
  },

  onMarkResolved() {
    const helps = wx.getStorageSync('helps') || []
    const help = helps.find(h => h.id === this.data.help.id)
    if (help) {
      help.status = 'resolved'
      wx.setStorageSync('helps', helps)
      this.setData({ help: { ...help } })
      wx.showToast({ title: '已标记解决', icon: 'success' })
    }
  }
})
