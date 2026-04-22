const util = require('../../utils/util.js');

Page({
  data: {
    logs: [],
  },
  onShow() {
    const logs = wx.getStorageSync('logs') || [];
    this.setData({
      logs: logs.map(log => util.formatTime(new Date(log))),
    });
  },
});
