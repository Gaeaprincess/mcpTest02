// utils/mock.js
const products = Array.from({ length: 50 }).map((_, index) => ({
  id: index + 1,
  name: `Product Item ${index + 1}`,
  price: (Math.random() * 1000).toFixed(2),
  image: `https://picsum.photos/300/300?random=${index}`,
  description: `This is a description for product ${index + 1}. It is a very good product.`
}));

export const mockApi = {
  login: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          code: 0,
          data: {
            token: 'mock_token_' + Date.now(),
            userInfo: {
              nickName: 'WeChat User',
              avatarUrl: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'
            }
          },
          message: 'Login successful'
        });
      }, 1000);
    });
  },

  getProducts: (page = 1, pageSize = 10) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        const list = products.slice(start, end);
        resolve({
          code: 0,
          data: {
            list,
            total: products.length,
            hasMore: end < products.length
          },
          message: 'Success'
        });
      }, 500);
    });
  }
};