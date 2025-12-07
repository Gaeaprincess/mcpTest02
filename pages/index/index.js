// pages/index/index.js
import { request } from '../../utils/request';

const app = getApp();

Page({
  data: {
    products: [],
    page: 1,
    pageSize: 10,
    hasMore: true,
    isLoading: false
  },

  onLoad() {
    this.checkLogin();
  },

  onShow() {
    // Optional: Re-check login status if user cleared storage manually? 
    // Usually onLoad is enough unless we support logout.
  },

  checkLogin() {
    const token = wx.getStorageSync('token');
    if (!token) {
      wx.redirectTo({
        url: '/pages/login/login'
      });
    } else {
      this.loadProducts(true);
    }
  },

  async loadProducts(reset = false) {
    if (this.data.isLoading || (!reset && !this.data.hasMore)) return;

    this.setData({ isLoading: true });

    try {
      const page = reset ? 1 : this.data.page;
      const res = await request('/products', 'GET', {
        page,
        pageSize: this.data.pageSize
      });

      if (res.code === 0) {
        const { list, hasMore } = res.data;
        this.setData({
          products: reset ? list : this.data.products.concat(list),
          page: page + 1,
          hasMore,
          isLoading: false
        });
      } else {
        wx.showToast({ title: 'Failed to load', icon: 'none' });
        this.setData({ isLoading: false });
      }
    } catch (err) {
      console.error(err);
      wx.showToast({ title: 'Network Error', icon: 'none' });
      this.setData({ isLoading: false });
    } finally {
      if (reset) {
        wx.stopPullDownRefresh();
      }
    }
  },

  onPullDownRefresh() {
    this.loadProducts(true);
  },

  onReachBottom() {
    this.loadProducts(false);
  }
});