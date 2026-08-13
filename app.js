App({
  onLaunch() {
    // 初始化本地存储
    this.initStorage()
  },

  initStorage() {
    // 初始化用户信息
    if (!wx.getStorageSync('userInfo')) {
      wx.setStorageSync('userInfo', {
        nickname: '业主' + Math.floor(Math.random() * 1000),
        avatar: '/images/default-avatar.png',
        roomNumber: ''
      })
    }

    // 初始化公告数据
    if (!wx.getStorageSync('notices')) {
      wx.setStorageSync('notices', [
        {
          id: '1',
          title: '欢迎来到璟秀钱城',
          content: '欢迎使用璟秀钱城小程序！这里是小区业主的互动平台，大家可以发帖交流、组织活动、互帮互助。\n\n请文明发言，共建和谐社区！',
          author: '系统管理员',
          time: '2026-08-11',
          isTop: true
        }
      ])
    }

    // 初始化帖子数据
    if (!wx.getStorageSync('posts')) {
      wx.setStorageSync('posts', [
        {
          id: '1',
          title: '欢迎大家！介绍一下我们的小区',
          content: '大家好，我是3栋的业主，在这里住了两年了，小区环境很好，邻居们也很友善。希望大家在这里愉快交流！',
          author: '阳光业主',
          avatar: '/images/default-avatar.png',
          time: '2026-08-11 10:00',
          likes: 12,
          comments: [
            { id: 'c1', author: '花园业主', content: '欢迎欢迎！', time: '2026-08-11 11:00' }
          ],
          images: []
        }
      ])
    }

    // 初始化活动数据
    if (!wx.getStorageSync('activities')) {
      wx.setStorageSync('activities', [
        {
          id: '1',
          title: '周末小区篮球友谊赛',
          content: '本周六下午3点在小区篮球场举行友谊赛，欢迎喜欢篮球的邻居参加！',
          author: '篮球爱好者',
          time: '2026-08-15 15:00',
          location: '小区篮球场',
          maxPeople: 20,
          joinedPeople: 8,
          status: 'recruiting'
        }
      ])
    }

    // 初始化互助数据
    if (!wx.getStorageSync('helps')) {
      wx.setStorageSync('helps', [
        {
          id: '1',
          title: '求推荐好的家政阿姨',
          content: '家里需要找个家政阿姨做日常保洁，有经验的邻居推荐一下，谢谢！',
          author: '5栋业主',
          time: '2026-08-11 09:00',
          type: 'need',
          status: 'open',
          replies: [
            { id: 'r1', author: '2栋业主', content: '我认识一个不错的，私聊你', time: '2026-08-11 10:30' }
          ]
        }
      ])
    }

    // 初始化圈子数据
    if (!wx.getStorageSync('circles')) {
      wx.setStorageSync('circles', [
        { id: '1', name: '篮球圈', icon: '🏀', desc: '以球会友，周末约球', img: '/images/circle-basketball.jpg', members: 32, messages: [] },
        { id: '2', name: '足球圈', icon: '⚽', desc: '绿茵场见，激情碰撞', img: '/images/circle-football.jpg', members: 24, messages: [] },
        { id: '3', name: '羽毛球圈', icon: '🏸', desc: '羽球飞扬，约场开打', img: '/images/circle-badminton.jpg', members: 35, messages: [] },
        { id: '4', name: '钓鱼圈', icon: '🎣', desc: '分享钓点，交流钓技', img: '/images/circle-fishing.jpg', members: 18, messages: [] },
        { id: '5', name: '宠物圈', icon: '🐾', desc: '萌宠交流，遛弯约伴', img: '/images/circle-pet.jpg', members: 45, messages: [] },
        { id: '6', name: '炒股圈', icon: '📈', desc: '投资交流，理性理财', img: '/images/circle-stock.jpg', members: 26, messages: [] },
        { id: '7', name: '骑行圈', icon: '🚴', desc: '绿色出行，周末骑行', img: '/images/circle-cycling.jpg', members: 21, messages: [] },
        { id: '8', name: '自驾圈', icon: '🚗', desc: '自驾攻略，周末出行', img: '/images/circle-driving.jpg', members: 28, messages: [] },
        { id: '9', name: '美食圈', icon: '🍳', desc: '分享美食，交流厨艺', img: '/images/circle-food.jpg', members: 38, messages: [] },
        { id: '10', name: '亲子圈', icon: '👶', desc: '育儿经验，亲子活动', img: '/images/circle-parenting.jpg', members: 42, messages: [] },
        { id: '11', name: '健身圈', icon: '💪', desc: '一起运动，互相监督', img: '/images/circle-fitness.jpg', members: 29, messages: [] },
        { id: '12', name: '二手圈', icon: '♻️', desc: '闲置转让，物尽其用', img: '/images/circle-secondhand.jpg', members: 53, messages: [] }
      ])
    }

    // 初始化相册数据
    if (!wx.getStorageSync('albums')) {
      wx.setStorageSync('albums', [
        { id: '1', category: '小区风景', images: [] },
        { id: '2', category: '活动照片', images: [] },
        { id: '3', category: '装修分享', images: [] },
        { id: '4', category: '璟城成长', images: [] },
        { id: '5', category: '美食分享', images: [] },
        { id: '6', category: '亲子时光', images: [] },
        { id: '7', category: '施工进度', images: [] },
        { id: '8', category: '规划效果', images: [] },
        { id: '9', category: '邻里互助', images: [] },
        { id: '10', category: '节日庆典', images: [] }
      ])
    }
  },

  globalData: {
    userInfo: null
  }
})
