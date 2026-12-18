export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/analyzing/index'
  ],
  subPackages: [
    {
      root: 'pkg-gift',
      pages: [
        'pages/result/index'
      ]
    }
  ],
  window: {
    navigationStyle: 'custom',
    backgroundTextStyle: 'light',
    backgroundColor: '#141413',
    navigationBarBackgroundColor: '#141413',
    navigationBarTitleText: '色笺',
    navigationBarTextStyle: 'white'
  }
})
