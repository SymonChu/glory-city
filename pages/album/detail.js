const util = require('../../utils/util')

Page({
  data: {
    album: { category: '', images: [] },
    showDetail: false,
    currentIndex: 0,
    currentPhoto: {},
    commentText: '',
    commentFocus: false
  },

  onLoad(options) {
    this.albumId = options.id
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const albums = wx.getStorageSync('albums') || []
    const album = albums.find(a => a.id === this.albumId) || { category: '', images: [] }
    
    // 初始化 comments 数组
    album.images.forEach(img => {
      if (!img.comments) img.comments = []
    })
    
    this.setData({ 
      album,
      currentPhoto: album.images[this.data.currentIndex] || {}
    })
    wx.setNavigationBarTitle({ title: album.category || '相册详情' })
  },

  uploadPhoto() {
    const userInfo = util.getUserInfo()
    wx.chooseMedia({
      count: 9,
      mediaType: ['image'],
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const albums = wx.getStorageSync('albums') || []
        const targetAlbum = albums.find(a => a.id === this.albumId)
        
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
            likes: 0,
            liked: false,
            comments: []
          })
        })

        if (!targetAlbum.cover && targetAlbum.images.length > 0) {
          targetAlbum.cover = targetAlbum.images[0].url
        }

        wx.setStorageSync('albums', albums)
        wx.showToast({ title: `上传成功 ${res.tempFiles.length} 张`, icon: 'success' })
        this.loadData()
      }
    })
  },

  showPhotoDetail(e) {
    const index = e.currentTarget.dataset.index
    const photo = this.data.album.images[index]
    this.setData({
      showDetail: true,
      currentIndex: index,
      currentPhoto: photo,
      commentText: '',
      commentFocus: false
    })
  },

  closePhotoDetail() {
    this.setData({ showDetail: false, commentFocus: false })
  },

  onSwiperChange(e) {
    const index = e.detail.current
    const photo = this.data.album.images[index]
    this.setData({
      currentIndex: index,
      currentPhoto: photo,
      commentText: '',
      commentFocus: false
    })
  },

  previewImage(e) {
    const src = e.currentTarget.dataset.src
    const urls = this.data.album.images.map(img => img.url)
    wx.previewImage({ current: src, urls })
  },

  toggleLike() {
    const albums = wx.getStorageSync('albums') || []
    const targetAlbum = albums.find(a => a.id === this.albumId)
    if (!targetAlbum) return

    const photo = targetAlbum.images[this.data.currentIndex]
    if (!photo) return

    if (photo.liked) {
      photo.likes = Math.max(0, (photo.likes || 0) - 1)
      photo.liked = false
    } else {
      photo.likes = (photo.likes || 0) + 1
      photo.liked = true
    }

    wx.setStorageSync('albums', albums)
    this.setData({
      album: targetAlbum,
      currentPhoto: photo
    })
  },

  focusComment() {
    this.setData({ commentFocus: true })
  },

  onCommentInput(e) {
    this.setData({ commentText: e.detail.value })
  },

  submitComment() {
    const content = this.data.commentText.trim()
    if (!content) {
      wx.showToast({ title: '请输入评论内容', icon: 'none' })
      return
    }

    const userInfo = util.getUserInfo()
    const albums = wx.getStorageSync('albums') || []
    const targetAlbum = albums.find(a => a.id === this.albumId)
    if (!targetAlbum) return

    const photo = targetAlbum.images[this.data.currentIndex]
    if (!photo) return

    if (!photo.comments) photo.comments = []
    photo.comments.push({
      id: util.generateId(),
      author: userInfo.nickname,
      content: content,
      time: util.formatTime(new Date())
    })

    wx.setStorageSync('albums', albums)
    this.setData({
      album: targetAlbum,
      currentPhoto: photo,
      commentText: '',
      commentFocus: false
    })
    wx.showToast({ title: '评论成功', icon: 'success' })
  },

  deletePhoto(e) {
    const photoId = e.currentTarget.dataset.id
    wx.showModal({
      title: '删除照片',
      content: '确定要删除这张照片吗？',
      success: (res) => {
        if (res.confirm) {
          const albums = wx.getStorageSync('albums') || []
          const targetAlbum = albums.find(a => a.id === this.albumId)
          if (targetAlbum) {
            targetAlbum.images = targetAlbum.images.filter(img => img.id !== photoId)
            if (targetAlbum.images.length > 0) {
              targetAlbum.cover = targetAlbum.images[0].url
            } else {
              targetAlbum.cover = ''
            }
            wx.setStorageSync('albums', albums)
            wx.showToast({ title: '已删除', icon: 'success' })
            this.setData({ showDetail: false })
            this.loadData()
          }
        }
      }
    })
  },

  preventMove() {}
})
