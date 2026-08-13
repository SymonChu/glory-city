Page({
  data: {
    notices: []
  },

  onLoad() {
    this.loadData()
  },

  loadData() {
    const notices = wx.getStorageSync('notices') || []
    this.setData({ notices })
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/notice/detail?id=' + id })
  }
})
