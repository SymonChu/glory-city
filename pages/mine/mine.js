Page({
  data: {
    userInfo: {},
    stats: { posts: 0, activities: 0, helps: 0, circles: 0 },
    nickname: '',
    roomNumber: '',
    showEdit: false
  },

  onLoad() { this.loadData() },
  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 4 })
    }
    this.loadData()
  },

  loadData() {
    const userInfo = wx.getStorageSync('userInfo') || {}
    const posts = (wx.getStorageSync('posts') || []).filter(p => p.author === userInfo.nickname)
    const activities = (wx.getStorageSync('activities') || []).filter(a => a.author === userInfo.nickname)
    const helps = (wx.getStorageSync('helps') || []).filter(h => h.author === userInfo.nickname)
    const joinedCircles = wx.getStorageSync('joinedCircles') || []

    this.setData({
      userInfo,
      stats: {
        posts: posts.length,
        activities: activities.length,
        helps: helps.length,
        circles: joinedCircles.length
      },
      nickname: userInfo.nickname || '',
      roomNumber: userInfo.roomNumber || ''
    })
  },

  toggleEdit() {
    this.setData({ showEdit: !this.data.showEdit })
  },

  onInputNickname(e) { this.setData({ nickname: e.detail.value }) },

  onNicknameReview(e) {
    if (e.detail.pass) {
      wx.showToast({ title: '昵称已获取', icon: 'success' })
    }
  },

  onInputBlur() {
    wx.hideKeyboard()
  },

  onInputRoomNumber(e) { this.setData({ roomNumber: e.detail.value }) },

  saveProfile() {
    const { nickname, roomNumber } = this.data
    if (!nickname.trim()) {
      wx.showToast({ title: '昵称不能为空', icon: 'none' }); return
    }
    const userInfo = {
      ...wx.getStorageSync('userInfo'),
      nickname: nickname.trim(),
      roomNumber: roomNumber.trim()
    }
    wx.setStorageSync('userInfo', userInfo)
    this.setData({ userInfo, showEdit: false })
    wx.showToast({ title: '保存成功', icon: 'success' })
  },

  chooseAvatar() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sizeType: ['compressed'],
      success: (res) => {
        const tempPath = res.tempFiles[0].tempFilePath
        const userInfo = wx.getStorageSync('userInfo') || {}
        userInfo.avatar = tempPath
        wx.setStorageSync('userInfo', userInfo)
        this.setData({ userInfo })
      }
    })
  },

  onChooseAvatar(e) {
    const tempPath = e.detail.avatarUrl
    const userInfo = wx.getStorageSync('userInfo') || {}
    userInfo.avatar = tempPath
    wx.setStorageSync('userInfo', userInfo)
    this.setData({ userInfo })
    wx.showToast({ title: '头像已更新', icon: 'success' })
  },

  clearData() {
    wx.showModal({
      title: '清除数据',
      content: '确定要清除所有本地数据吗？这将重置所有内容。',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync()
          getApp().initStorage()
          this.loadData()
          wx.showToast({ title: '已重置', icon: 'success' })
        }
      }
    })
  }
})
