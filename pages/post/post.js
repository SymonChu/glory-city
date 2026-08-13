const util = require('../../utils/util')

Page({
  data: {
    posts: [],
    currentTab: 'all'
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
    }
    this.loadData()
  },

  loadData() {
    const posts = wx.getStorageSync('posts') || []
    this.setData({ posts: posts.reverse() })
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/post/detail?id=' + id })
  },

  goCreate() {
    wx.navigateTo({ url: '/pages/post/create' })
  },

  onLike(e) {
    const id = e.currentTarget.dataset.id
    const posts = wx.getStorageSync('posts') || []
    const post = posts.find(p => p.id === id)
    if (post) {
      post.likes = (post.likes || 0) + 1
      wx.setStorageSync('posts', posts)
      this.loadData()
    }
  }
})
