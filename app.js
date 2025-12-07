// app.js
App({
  onLaunch() {
    // Check local storage for token
    const token = wx.getStorageSync('token')
    if (token) {
      this.globalData.isLoggedIn = true;
      this.globalData.token = token;
      // Optionally verify token validity here
    }
  },
  globalData: {
    userInfo: null,
    isLoggedIn: false,
    token: null
  }
})