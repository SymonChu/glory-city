Page({
  data: {
    activity: null,
    joined: false
  },

  onLoad(options) {
    const activities = wx.getStorageSync('activities') || []
    const activity = activities.find(a => a.id === options.id)
    if (activity) {
      const joinedList = wx.getStorageSync('joined_' + activity.id) || []
      const userInfo = wx.getStorageSync('userInfo') || {}
      this.setData({
        activity,
        joined: joinedList.includes(userInfo.nickname)
      })
    }
  },

  onJoin() {
    const { activity } = this.data
    if (activity.joinedPeople >= activity.maxPeople) {
      wx.showToast({ title: '人数已满', icon: 'none' })
      return
    }
    const userInfo = wx.getStorageSync('userInfo') || {}
    const joinedList = wx.getStorageSync('joined_' + activity.id) || []
    if (joinedList.includes(userInfo.nickname)) {
      wx.showToast({ title: '已报名', icon: 'none' })
      return
    }
    joinedList.push(userInfo.nickname)
    wx.setStorageSync('joined_' + activity.id, joinedList)

    const activities = wx.getStorageSync('activities') || []
    const act = activities.find(a => a.id === activity.id)
    if (act) {
      act.joinedPeople = joinedList.length
      wx.setStorageSync('activities', activities)
    }

    this.setData({
      activity: { ...activity, joinedPeople: joinedList.length },
      joined: true
    })
    wx.showToast({ title: '报名成功', icon: 'success' })
  }
})
