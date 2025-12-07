// pages/login/login.js
import { request } from '../../utils/request';

const app = getApp();

Page({
  data: {
    isLoading: false,
    hasLogo: false
  },

  onLoad() {
    // Check if already logged in
    if (app.globalData.isLoggedIn) {
      wx.switchTab({
        url: '/pages/index/index',
        fail: () => {
           // Fallback if switchTab fails (e.g. if index is not a tab)
           wx.redirectTo({ url: '/pages/index/index' });
        }
      });
    }
  },

  handleLogin() {
    this.setData({ isLoading: true });

    // Simulate wx.login
    wx.login({
      success: async (res) => {
        if (res.code) {
          try {
            // Call our mock backend login
            const response = await request('/login', 'POST', { code: res.code });
            
            if (response.code === 0) {
              const { token, userInfo } = response.data;
              
              // Save to global data
              app.globalData.isLoggedIn = true;
              app.globalData.token = token;
              app.globalData.userInfo = userInfo;
              
              // Save to local storage
              wx.setStorageSync('token', token);
              wx.setStorageSync('userInfo', userInfo);
              
              wx.showToast({
                title: 'Login Success',
                icon: 'success'
              });

              // Navigate to home
              setTimeout(() => {
                wx.redirectTo({
                  url: '/pages/index/index'
                });
              }, 1500);
            } else {
              this.showError(response.message || 'Login failed');
            }
          } catch (error) {
            console.error(error);
            this.showError('Network error');
          } finally {
            this.setData({ isLoading: false });
          }
        } else {
          this.showError('WeChat login failed');
          this.setData({ isLoading: false });
        }
      },
      fail: () => {
        this.showError('WeChat login failed');
        this.setData({ isLoading: false });
      }
    });
  },

  showError(msg) {
    wx.showToast({
      title: msg,
      icon: 'none'
    });
  }
});