const util = require('../../utils/util')

Page({
  data: {
    circle: null,
    messages: [],
    inputText: '',
    scrollToView: ''
  },

  onLoad(options) {
    this.circleId = options.id
    const circles = wx.getStorageSync('circles') || []
    const circle = circles.find(c => c.id === options.id)
    const messages = wx.getStorageSync('chat_' + options.id) || []
    this.setData({ circle, messages })
    wx.setNavigationBarTitle({ title: circle ? circle.name : '圈子聊天' })
    this.scrollToBottom()
  },

  onInput(e) {
    this.setData({ inputText: e.detail.value })
  },

  onSend() {
    const text = this.data.inputText.trim()
    if (!text) return

    const userInfo = util.getUserInfo()
    const msg = {
      id: util.generateId(),
      author: userInfo.nickname,
      avatar: userInfo.avatar,
      content: text,
      time: util.formatTime(new Date()),
      isSelf: true
    }

    const messages = this.data.messages
    messages.push(msg)
    wx.setStorageSync('chat_' + this.circleId, messages)

    this.setData({ messages, inputText: '' })
    this.scrollToBottom()

    // 模拟自动回复
    setTimeout(() => {
      this.autoReply(text)
    }, 1500)
  },

  autoReply(originalText) {
    const replies = [
      '说得好！我也这么觉得',
      '有道理，支持一下',
      '哈哈，同感！',
      '欢迎欢迎，一起交流',
      '这个想法不错！',
      '赞同，期待更多分享',
      '太好了，学到了',
      '有邻居一起吗？'
    ]
    const authors = ['钓鱼老王', '快乐小李', '阳光大姐', '运动达人', '美食家小陈']
    const userInfo = util.getUserInfo()

    const msg = {
      id: util.generateId(),
      author: authors[Math.floor(Math.random() * authors.length)],
      avatar: '/images/default-avatar.png',
      content: replies[Math.floor(Math.random() * replies.length)],
      time: util.formatTime(new Date()),
      isSelf: false
    }

    const messages = this.data.messages
    messages.push(msg)
    wx.setStorageSync('chat_' + this.circleId, messages)
    this.setData({ messages })
    this.scrollToBottom()
  },

  scrollToBottom() {
    if (this.data.messages.length > 0) {
      const lastMsg = this.data.messages[this.data.messages.length - 1]
      this.setData({ scrollToView: 'msg-' + lastMsg.id })
    }
  }
})
