const util = require('../../utils/util')

Page({
  data: {
    albums: [],
    searchKey: ''
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 })
    }
    this.loadData()
  },

  loadData() {
    const albums = wx.getStorageSync('albums') || []
    this.setData({ albums })
  },

  onSearch(e) {
    this.setData({ searchKey: e.detail.value })
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/album/detail?id=' + id })
  },

  uploadPhoto(e) {
    const category = e.currentTarget.dataset.category
    const userInfo = util.getUserInfo()

    wx.chooseMedia({
      count: 9,
      mediaType: ['image'],
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const albums = wx.getStorageSync('albums') || []
        const targetAlbum = albums.find(a => a.category === category)
        
        if (!targetAlbum) {
          wx.showToast({ title: '相册不存在', icon: 'none' })
          return
        }

        res.tempFiles.forEach(file => {
          targetAlbum.images.push({
            id: util.generateId(),
            url: file.tempFilePath,
            author: userInfo.nickname,
            avatar: userInfo.avatar,
            time: util.formatTime(new Date()),
            likes: 0
          })
        })

        // 设置封面为第一张照片
        if (!targetAlbum.cover && targetAlbum.images.length > 0) {
          targetAlbum.cover = targetAlbum.images[0].url
        }

        wx.setStorageSync('albums', albums)
        wx.showToast({ title: `上传成功 ${res.tempFiles.length} 张`, icon: 'success' })
        this.loadData()
      }
    })
  },

  addAlbum() {
    wx.showModal({
      title: '新建相册',
      editable: true,
      placeholderText: '输入相册名称',
      success: (res) => {
        if (res.confirm && res.content && res.content.trim()) {
          const albums = wx.getStorageSync('albums') || []
          const exists = albums.find(a => a.category === res.content.trim())
          if (exists) {
            wx.showToast({ title: '相册已存在', icon: 'none' })
            return
          }
          albums.push({
            id: util.generateId(),
            category: res.content.trim(),
            images: [],
            cover: ''
          })
          wx.setStorageSync('albums', albums)
          wx.showToast({ title: '创建成功', icon: 'success' })
          this.loadData()
        }
      }
    })
  }
})
