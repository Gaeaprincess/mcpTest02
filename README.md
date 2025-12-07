# WeChat Mini Program Demo

This is a complete demo of a WeChat Mini Program featuring user authentication and a paginated product list.

## Features

1.  **User Login System**
    *   Simulated WeChat Authorization (using Mock API).
    *   Local Token Storage (`wx.setStorageSync`).
    *   Auto-redirect logic (Login -> Home, Home -> Login if unauthorized).
    *   Login state management in `app.js` and `local storage`.

2.  **Product List**
    *   Paginated list of products.
    *   Pull-to-refresh to reload data.
    *   Infinite scroll (load more) when reaching the bottom.
    *   Responsive Grid Layout (2 columns).
    *   Product Card Component with lazy-loading images.

3.  **Architecture**
    *   **Native Framework**: Uses standard WXML, WXSS, JS, JSON.
    *   **Mock Data**: Built-in mock service in `utils/mock.js` to simulate backend responses.
    *   **Request Wrapper**: `utils/request.js` handles API calls and mock interception.

## Project Structure

```
├── app.js              # Global logic (Login check)
├── app.json            # Global configuration
├── app.wxss            # Global styles
├── project.config.json # Project settings
├── components/         # Reusable components
│   └── product-card/   # Product display card
├── pages/              # App pages
│   ├── index/          # Product list (Home)
│   └── login/          # Login page
└── utils/              # Utilities
    ├── mock.js         # Mock data service
    ├── request.js      # API wrapper
    └── util.js         # Helper functions
```

## Setup & Configuration

1.  **Prerequisites**:
    *   Download and install [WeChat Developer Tools](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html).

2.  **Import Project**:
    *   Open WeChat Developer Tools.
    *   Click "Import Project" (or "+" button).
    *   Select the root directory of this project (`demo01`).
    *   **AppID**: You can use your own AppID or a Test AppID. The `project.config.json` is set to `touristappid` (Tourist mode) or you can change it.

3.  **Run**:
    *   The project should compile automatically.
    *   If you are not logged in, you will be redirected to the Login page.
    *   Click "WeChat Login" to simulate login.
    *   Browse the product list.

## Mock Data

The project uses local mock data by default.
- **Login**: `POST /login` -> Returns a dummy token.
- **Products**: `GET /products` -> Returns a list of generated products.

To connect to a real backend, update `utils/request.js` to point to your API server.

## License

MIT