const util = require('../../utils/util')

Page({
  data: {
    latestNotices: [],
    latestPosts: [],
    latestActivities: [],
    latestHelps: [],
    latestPhotos: [],
    userInfo: {}
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
    }
    this.loadData()
  },

  loadData() {
    const notices = wx.getStorageSync('notices') || []
    const posts = wx.getStorageSync('posts') || []
    const activities = wx.getStorageSync('activities') || []
    const helps = wx.getStorageSync('helps') || []
    const albums = wx.getStorageSync('albums') || []
    const userInfo = util.getUserInfo()

    // 获取最新照片
    const allPhotos = []
    albums.forEach(album => {
      album.images.forEach(img => {
        allPhotos.push({ ...img, category: album.category })
      })
    })
    allPhotos.sort((a, b) => new Date(b.time) - new Date(a.time))

    this.setData({
      latestNotices: notices.slice(0, 3),
      latestPosts: posts.slice(0, 3),
      latestActivities: activities.slice(0, 2),
      latestHelps: helps.slice(0, 2),
      latestPhotos: allPhotos.slice(0, 6),
      userInfo
    })
  },

  goNotice() {
    wx.navigateTo({ url: '/pages/notice/notice' })
  },

  goNoticeDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/notice/detail?id=' + id })
  },

  goActivity() {
    wx.navigateTo({ url: '/pages/activity/activity' })
  },

  goActivityDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/activity/detail?id=' + id })
  },

  goHelp() {
    wx.navigateTo({ url: '/pages/help/help' })
  },

  goHelpDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/help/detail?id=' + id })
  },

  goPostDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/post/detail?id=' + id })
  },

  goAlbum() {
    wx.switchTab({ url: '/pages/album/album' })
  },

  previewAlbumImage(e) {
    const src = e.currentTarget.dataset.src
    const urls = this.data.latestPhotos.map(img => img.url)
    wx.previewImage({ current: src, urls })
  }
})
