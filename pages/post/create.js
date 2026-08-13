const util = require('../../utils/util')

Page({
  data: {
    title: '',
    content: '',
    images: []
  },

  onInputTitle(e) {
    this.setData({ title: e.detail.value })
  },

  onInputContent(e) {
    this.setData({ content: e.detail.value })
  },

  chooseImage() {
    wx.chooseMedia({
      count: 9 - this.data.images.length,
      mediaType: ['image'],
      success: (res) => {
        const newImages = res.tempFiles.map(f => f.tempFilePath)
        this.setData({
          images: [...this.data.images, ...newImages]
        })
      }
    })
  },

  removeImage(e) {
    const idx = e.currentTarget.dataset.index
    const images = this.data.images
    images.splice(idx, 1)
    this.setData({ images })
  },

  onPublish() {
    const { title, content, images } = this.data
    if (!title.trim()) {
      wx.showToast({ title: '请输入标题', icon: 'none' })
      return
    }
    if (!content.trim()) {
      wx.showToast({ title: '请输入内容', icon: 'none' })
      return
    }

    const userInfo = util.getUserInfo()
    const posts = wx.getStorageSync('posts') || []
    const newPost = {
      id: util.generateId(),
      title: title.trim(),
      content: content.trim(),
      author: userInfo.nickname,
      avatar: userInfo.avatar,
      time: util.formatTime(new Date()),
      likes: 0,
      comments: [],
      images
    }
    posts.push(newPost)
    wx.setStorageSync('posts', posts)

    wx.showToast({ title: '发布成功', icon: 'success' })
    setTimeout(() => {
      wx.navigateBack()
    }, 1000)
  }
})
