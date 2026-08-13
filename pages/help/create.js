const util = require('../../utils/util')

Page({
  data: { title: '', content: '', type: 'need' },

  onInput(e) { this.setData({ [e.currentTarget.dataset.field]: e.detail.value }) },

  switchType(e) { this.setData({ type: e.currentTarget.dataset.type }) },

  onSubmit() {
    const { title, content, type } = this.data
    if (!title.trim() || !content.trim()) {
      wx.showToast({ title: '请填写完整', icon: 'none' }); return
    }
    const userInfo = util.getUserInfo()
    const helps = wx.getStorageSync('helps') || []
    helps.push({
      id: util.generateId(), title: title.trim(), content: content.trim(),
      author: userInfo.nickname, time: util.formatTime(new Date()),
      type, status: 'open', replies: []
    })
    wx.setStorageSync('helps', helps)
    wx.showToast({ title: '发布成功', icon: 'success' })
    setTimeout(() => wx.navigateBack(), 1000)
  }
})
