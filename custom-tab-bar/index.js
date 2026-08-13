Component({
  data: {
    selected: 0,
    list: [
      { pagePath: '/pages/index/index', text: '首页', iconClass: 'icon-home' },
      { pagePath: '/pages/post/post', text: '广场', iconClass: 'icon-post' },
      { pagePath: '/pages/album/album', text: '相册', iconClass: 'icon-album' },
      { pagePath: '/pages/circle/circle', text: '圈子', iconClass: 'icon-circle' },
      { pagePath: '/pages/mine/mine', text: '我的', iconClass: 'icon-mine' }
    ]
  },

  methods: {
    switchTab(e) {
      const data = e.currentTarget.dataset
      const url = data.path
      wx.switchTab({ url })
    }
  }
})
