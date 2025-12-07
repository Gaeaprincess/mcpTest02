// utils/request.js
import { mockApi } from './mock';

const BASE_URL = 'https://api.example.com'; // Placeholder

export const request = (url, method = 'GET', data = {}) => {
  // Check if we should use mock data
  if (url === '/login') {
    return mockApi.login();
  }
  if (url === '/products') {
    return mockApi.getProducts(data.page, data.pageSize);
  }

  // Real request implementation (for reference)
  return new Promise((resolve, reject) => {
    const token = wx.getStorageSync('token');
    wx.request({
      url: `${BASE_URL}${url}`,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else {
          reject(res);
        }
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
};