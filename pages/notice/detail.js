Page({
  data: {
    notice: null
  },

  onLoad(options) {
    const notices = wx.getStorageSync('notices') || []
    const notice = notices.find(n => n.id === options.id)
    if (notice) {
      this.setData({ notice })
    }
  }
})
