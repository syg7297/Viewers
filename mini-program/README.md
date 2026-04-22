# 微信小程序示例（待办清单）

这个目录包含一个可直接运行的微信小程序示例，功能包括：

- 新增待办事项
- 标记完成 / 取消完成
- 删除待办事项
- 查看最近启动日志

## 目录结构

```text
mini-program/
  app.js
  app.json
  app.wxss
  project.config.json
  sitemap.json
  pages/
    index/
      index.js
      index.json
      index.wxml
      index.wxss
    logs/
      logs.js
      logs.json
      logs.wxml
      logs.wxss
  utils/
    util.js
```

## 本地运行

1. 打开微信开发者工具
2. 选择「导入项目」
3. 项目目录选择本仓库下的 `mini-program`
4. `AppID` 可先使用测试号（`touristappid`）
5. 导入后即可预览和调试

## 说明

- 待办数据通过 `wx.setStorageSync` 保存到本地缓存，键名为 `todos`。
- 小程序启动时间会记录到 `logs`，最多保留 20 条。
