Page({
  data: {
    circle: null,
    isJoined: false
  },

  onLoad(options) {
    this.circleId = options.id
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const circles = wx.getStorageSync('circles') || []
    const circle = circles.find(c => c.id === this.circleId)
    const joinedCircles = wx.getStorageSync('joinedCircles') || []
    if (circle) {
      this.setData({
        circle,
        isJoined: joinedCircles.includes(circle.id)
      })
    }
  },

  goChat() {
    if (!this.data.isJoined) {
      wx.showToast({ title: '请先加入圈子', icon: 'none' })
      return
    }
    wx.navigateTo({ url: '/pages/circle/chat?id=' + this.circleId })
  },

  onJoin() {
    let joined = wx.getStorageSync('joinedCircles') || []
    const circles = wx.getStorageSync('circles') || []
    const circle = circles.find(c => c.id === this.circleId)

    if (joined.includes(this.circleId)) {
      joined = joined.filter(j => j !== this.circleId)
      if (circle) circle.members = Math.max(0, circle.members - 1)
    } else {
      joined.push(this.circleId)
      if (circle) circle.members += 1
    }

    wx.setStorageSync('joinedCircles', joined)
    wx.setStorageSync('circles', circles)
    this.setData({
      isJoined: joined.includes(this.circleId),
      circle
    })
  }
})
