App({
  globalData: {
    launchTimestamp: 0,
  },
  onLaunch() {
    this.globalData.launchTimestamp = Date.now();
    const logs = wx.getStorageSync('logs') || [];
    logs.unshift(this.globalData.launchTimestamp);
    wx.setStorageSync('logs', logs.slice(0, 20));
  },
});
