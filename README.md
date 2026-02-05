# 会议运营助手

一个简单易用的会议运营管理工具，支持：

## 功能特性

- ✅ 会议看板 - 管理多个会议
- ✅ 会议地点 - 自动生成工单文案
- ✅ 会议议程 - 自动计算时间
- ✅ 会议人员 - 智能分组与检测
- ✅ 信息输出 - 一键导出图片/文本

## 部署到 Railway

1. 在 Railway 创建新项目
2. 连接 GitHub 仓库或直接上传代码
3. Railway 会自动检测并部署

## 本地运行

```bash
# 安装依赖
npm install

# 启动服务
npm start

# 访问 http://localhost:3000
```

## 技术栈

- 纯前端实现，使用 localStorage 存储数据
- Express 作为静态服务器
- html2canvas 用于图片导出
