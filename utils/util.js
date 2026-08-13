/* 工具函数 */

// 生成唯一ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9)
}

// 格式化时间
function formatTime(date) {
  if (typeof date === 'string') date = new Date(date)
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  return `${year}-${padZero(month)}-${padZero(day)} ${padZero(hour)}:${padZero(minute)}`
}

// 相对时间
function timeAgo(timeStr) {
  const now = Date.now()
  const past = new Date(timeStr).getTime()
  const diff = now - past
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return minutes + '分钟前'
  if (hours < 24) return hours + '小时前'
  if (days < 30) return days + '天前'
  return timeStr.split(' ')[0]
}

function padZero(n) {
  return n < 10 ? '0' + n : '' + n
}

// 获取当前用户信息
function getUserInfo() {
  return wx.getStorageSync('userInfo') || {
    nickname: '匿名用户',
    avatar: '/images/default-avatar.png'
  }
}

module.exports = {
  generateId,
  formatTime,
  timeAgo,
  getUserInfo
}
