Page({
  data: { helps: [], filter: 'all' },
  onLoad() { this.loadData() },
  onShow() { this.loadData() },

  loadData() {
    const helps = wx.getStorageSync('helps') || []
    this.setData({ helps: helps.reverse() })
  },

  filterType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({ filter: type })
  },

  get filteredHelps() {
    if (this.data.filter === 'all') return this.data.helps
    return this.data.helps.filter(h => h.type === this.data.filter)
  },

  goDetail(e) {
    wx.navigateTo({ url: '/pages/help/detail?id=' + e.currentTarget.dataset.id })
  },

  goCreate() {
    wx.navigateTo({ url: '/pages/help/create' })
  }
})
