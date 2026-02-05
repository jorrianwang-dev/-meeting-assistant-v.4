const express = require('express');
const path = require('path');
const app = express();

// 设置端口，Railway会自动注入PORT环境变量
const PORT = process.env.PORT || 3000;

// 静态文件服务
app.use(express.static(__dirname));

// 健康检查端点
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// 主页路由
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// 启动服务器，监听所有网络接口
app.listen(PORT, '0.0.0.0', () => {
  console.log(`会议运营助手运行在端口 ${PORT}`);
});
