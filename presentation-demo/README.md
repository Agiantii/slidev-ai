# Presentation Demo

这是一个基于 Express 的演示项目，完全按照 `presentation.controller.ts` (第 1-56 行) 的逻辑实现。

## 功能

- 提供 `/presentation/:id` 路由用于访问特定 ID 的演示文稿首页
- 提供 `/presentation/:id/*` 路由用于访问特定 ID 的演示文稿的所有资源文件

## 使用方法

1. 安装依赖：
```bash
npm install
```

2. 启动服务器：
```bash
npm start
```

3. 访问演示文稿：
- 访问 `http://localhost:3000/presentation/1` 查看 ID 为 1 的演示文稿首页
- 访问 `http://localhost:3000/presentation/1/style.css` 查看 ID 为 1 的演示文稿的 CSS 文件

## 目录结构

此实现严格遵循原 NestJS 控制器的逻辑，包括：
- 动态路径拼接
- 文件存在性检查
- 404 错误处理
- 文件发送功能