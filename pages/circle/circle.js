Page({
  data: {
    circles: [],
    joinedCircles: [],
    searchKey: ''
  },

  onLoad() { this.loadData() },
  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 3 })
    }
    this.loadData()
  },

  loadData() {
    const circles = wx.getStorageSync('circles') || []
    const joinedCircles = wx.getStorageSync('joinedCircles') || []
    this.setData({ circles, joinedCircles })
  },

  onSearch(e) {
    this.setData({ searchKey: e.detail.value })
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/circle/detail?id=' + id })
  },

  onJoin(e) {
    const id = e.currentTarget.dataset.id
    let joined = wx.getStorageSync('joinedCircles') || []
    const circles = wx.getStorageSync('circles') || []
    const circle = circles.find(c => c.id === id)

    if (joined.includes(id)) {
      joined = joined.filter(j => j !== id)
      if (circle) circle.members = Math.max(0, circle.members - 1)
    } else {
      joined.push(id)
      if (circle) circle.members += 1
    }

    wx.setStorageSync('joinedCircles', joined)
    wx.setStorageSync('circles', circles)
    this.setData({ joinedCircles: joined, circles })
    wx.showToast({
      title: joined.includes(id) ? '已加入' : '已退出',
      icon: 'success'
    })
  },

  get filteredCircles() {
    const { circles, searchKey } = this.data
    if (!searchKey) return circles
    return circles.filter(c => c.name.includes(searchKey) || c.desc.includes(searchKey))
  }
})
