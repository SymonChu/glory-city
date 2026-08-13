const util = require('../../utils/util')

Page({
  data: {
    post: null,
    commentText: ''
  },

  onLoad(options) {
    const posts = wx.getStorageSync('posts') || []
    const post = posts.find(p => p.id === options.id)
    if (post) {
      this.setData({ post })
    }
  },

  onInputComment(e) {
    this.setData({ commentText: e.detail.value })
  },

  onSendComment() {
    const text = this.data.commentText.trim()
    if (!text) {
      wx.showToast({ title: '请输入评论内容', icon: 'none' })
      return
    }

    const posts = wx.getStorageSync('posts') || []
    const post = posts.find(p => p.id === this.data.post.id)
    if (post) {
      const userInfo = util.getUserInfo()
      post.comments.push({
        id: util.generateId(),
        author: userInfo.nickname,
        avatar: userInfo.avatar,
        content: text,
        time: util.formatTime(new Date())
      })
      wx.setStorageSync('posts', posts)
      this.setData({ post: { ...post }, commentText: '' })
      wx.showToast({ title: '评论成功', icon: 'success' })
    }
  },

  onLike() {
    const posts = wx.getStorageSync('posts') || []
    const post = posts.find(p => p.id === this.data.post.id)
    if (post) {
      post.likes = (post.likes || 0) + 1
      wx.setStorageSync('posts', posts)
      this.setData({ post: { ...post } })
    }
  }
})
