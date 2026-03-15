# 🎁 FriendClaw - 部署指南

## 📱 本地预览

项目已构建完成，静态文件位于 `dist/` 目录。

### 方式1：直接打开 HTML 文件
用浏览器打开 `dist/index.html` 即可预览。

### 方式2：本地服务器
```bash
cd /root/.openclaw/workspace/friendclaw/dist
npx serve
# 或
python3 -m http.server 3456
```
然后访问 http://localhost:3456

## 🚀 推送到 GitHub

### 步骤1：创建 GitHub 仓库
1. 访问 https://github.com/new
2. 仓库名称填写：`friendclaw`
3. 选择 Public（公开）或 Private（私有）
4. **不要**勾选 "Add a README file"
5. 点击 "Create repository"

### 步骤2：推送代码
在终端运行以下命令（将 `YOUR_USERNAME` 替换为你的 GitHub 用户名）：

```bash
cd /root/.openclaw/workspace/friendclaw

# 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/friendclaw.git

# 重命名分支为 main
git branch -M main

# 推送代码
git push -u origin main
```

### 步骤3：启用 GitHub Pages（免费在线访问）
1. 进入仓库页面
2. 点击 Settings（设置）
3. 左侧菜单点击 Pages
4. Source 选择 "Deploy from a branch"
5. Branch 选择 "main"，文件夹选择 "/ (root)"
6. 点击 Save
7. 等待几分钟后，访问 https://YOUR_USERNAME.github.io/friendclaw

## 📁 项目结构

```
friendclaw/
├── src/
│   └── app/
│       ├── page.tsx          # 首页
│       ├── draw/page.tsx     # 抽礼物页面
│       ├── match/page.tsx    # 匹配页面
│       ├── profile/page.tsx  # 个人中心
│       └── about/page.tsx    # 关于页面
├── dist/                      # 构建输出（静态网站）
├── README.md
└── package.json
```

## 🛠️ 技术栈

- Next.js 14 + React + TypeScript
- Tailwind CSS
- Framer Motion（动画）
- Lucide React（图标）

## 📝 功能说明

### ✅ 已实现功能
1. **首页** - 酷炫的 Landing Page，介绍平台理念
2. **抽礼物** - 盲盒抽取动画，8种礼物随机抽取
3. **匹配** - 查看抽到相同礼物的同学，发送见面邀请
4. **个人中心** - 礼物记录、成就系统、个人资料

### 🔮 待开发功能
- 后端 API 接入（用户认证、真实数据）
- 即时聊天
- 扫码确认见面
- 校园圈子

## 🎨 设计特点

- 深色主题 + 渐变配色（紫/青/粉）
- 毛玻璃效果（Glassmorphism）
- 流畅的 Framer Motion 动画
- 移动端优先响应式设计

## 💝 礼物类型

- 📓 星空手账（文创）
- 🌵 多肉盆栽（植物）
- 🕯️ 香薰蜡烛（生活）
- 🔑 钥匙挂件（配饰）
- 📷 胶片相机（摄影）
- ☕ 咖啡挂耳（美食）
- 🎨 手绘明信片（艺术）
- 🧩 迷你拼图（益智）

---

Made with ❤️ for College Students
