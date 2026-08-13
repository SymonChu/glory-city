Page({
  data: {
    activities: []
  },

  onLoad() { this.loadData() },
  onShow() { this.loadData() },

  loadData() {
    const activities = wx.getStorageSync('activities') || []
    this.setData({ activities: activities.reverse() })
  },

  goDetail(e) {
    wx.navigateTo({ url: '/pages/activity/detail?id=' + e.currentTarget.dataset.id })
  },

  goCreate() {
    wx.navigateTo({ url: '/pages/activity/create' })
  }
})
