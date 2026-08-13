const util = require('../../utils/util')

Page({
  data: {
    title: '', content: '', location: '', maxPeople: 20, date: '2026-08-15', time: '15:00'
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    this.setData({ [field]: e.detail.value })
  },

  onDateChange(e) { this.setData({ date: e.detail.value }) },
  onTimeChange(e) { this.setData({ time: e.detail.value }) },

  onSubmit() {
    const { title, content, location, maxPeople, date, time } = this.data
    if (!title.trim() || !content.trim() || !location.trim()) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' }); return
    }
    const userInfo = util.getUserInfo()
    const activities = wx.getStorageSync('activities') || []
    activities.push({
      id: util.generateId(),
      title: title.trim(), content: content.trim(), location: location.trim(),
      author: userInfo.nickname,
      time: date + ' ' + time,
      maxPeople: parseInt(maxPeople) || 20,
      joinedPeople: 1,
      status: 'recruiting'
    })
    wx.setStorageSync('activities', activities)
    wx.showToast({ title: '发布成功', icon: 'success' })
    setTimeout(() => wx.navigateBack(), 1000)
  }
})
