# Web 应用项目

一个使用 React + TypeScript + Express 的全栈 Web 应用项目。

## 项目结构

```
project_handoff_v1/
├── packages/
│   ├── client/              # React 前端应用
│   │   ├── src/
│   │   │   ├── main.tsx     # 入口文件
│   │   │   ├── App.tsx      # 主组件
│   │   │   └── index.css    # 全局样式
│   │   ├── index.html       # HTML 模板
│   │   ├── vite.config.ts   # Vite 配置
│   │   ├── tsconfig.json    # TypeScript 配置
│   │   └── package.json     # 前端依赖
│   └── server/              # Express 后端应用
│       ├── src/
│       │   └── server.ts    # 服务器入口
│       ├── tsconfig.json    # TypeScript 配置
│       └── package.json     # 后端依赖
├── package.json             # 根 package.json（Monorepo）
├── README.md                # 项目文档
└── .gitignore              # Git 忽略文件

```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 开发模式

在两个终端中分别运行：

```bash
# 终端 1: 运行前端开发服务器
npm run dev --workspace=client

# 终端 2: 运行后端开发服务器
npm run dev --workspace=server
```

然后访问 `http://localhost:5173` 查看前端应用。

### 3. 生产构建

```bash
npm run build
```

## 技术栈

### 前端
- **React 18**: 用户界面库
- **TypeScript**: 类型安全的 JavaScript
- **Vite**: 现代化的前端构建工具
- **Axios**: HTTP 客户端

### 后端
- **Express**: Web 框架
- **TypeScript**: 类型安全的 JavaScript
- **Node.js**: JavaScript 运行时

## API 端点

- `GET /api/hello` - 返回问候消息

示例响应：
```json
{
  "message": "你好！来自 Express 服务器的问候。"
}
```

## 后续开发步骤

1. **完善前端**: 添加更多页面和组件
2. **完善后端**: 添加数据库集成和业务逻辑
3. **认证**: 实现用户登录和身份验证
4. **测试**: 添加单元测试和集成测试
5. **部署**: 准备生产环境配置

## 许可证

MIT
