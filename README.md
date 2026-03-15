# 🎁 FriendClaw

> 大学生专属交友平台 —— 抽礼物，遇知己

![FriendClaw Banner](https://img.shields.io/badge/FriendClaw-抽礼物%20遇知己-purple?style=for-the-badge)

## ✨ 项目介绍

FriendClaw 是一个专为大学生设计的创新社交平台。用户通过抽取神秘礼物盲盒，与抽到相同礼物的其他同学匹配，线下见面免费领取精美包装的实物礼物。

**核心理念：** 用共同的品味和选择，开启真实的社交连接。

## 🎨 设计特色

- **前卫视觉风格**：深色主题 + 渐变配色 + 毛玻璃效果
- **流畅动画**：Framer Motion 驱动的丝滑交互体验
- **移动端优先**：完美适配手机端使用场景
- **大学生审美**：活泼、时尚、富有活力的设计语言

## 🚀 功能特性

### 已实现功能

| 功能 | 描述 |
|------|------|
| 🎁 礼物盲盒 | 酷炫的开箱动画，8种精选礼物随机抽取 |
| 💝 智能匹配 | 自动匹配抽到相同礼物的用户 |
| 👥 缘分列表 | 查看匹配对象，发送见面邀请 |
| ✅ 见面确认 | 线下扫码确认，安全领取礼物 |
| 👤 个人中心 | 礼物记录、成就系统、个人资料 |
| 📊 数据统计 | 抽取次数、成功匹配、认识朋友 |

### 礼物类型

- 📓 星空手账（文创）
- 🌵 多肉盆栽（植物）
- 🕯️ 香薰蜡烛（生活）
- 🔑 钥匙挂件（配饰）
- 📷 胶片相机（摄影）
- ☕ 咖啡挂耳（美食）
- 🎨 手绘明信片（艺术）
- 🧩 迷你拼图（益智）

## 🛠️ 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **动画**: Framer Motion
- **图标**: Lucide React

## 📦 安装运行

```bash
# 克隆项目
git clone https://github.com/YOUR_USERNAME/friendclaw.git
cd friendclaw

# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 预览构建结果
npx serve dist
```

访问 http://localhost:3000 查看网站

## 📱 页面结构

```
/
├── /              # 首页 Landing Page
├── /draw          # 礼物抽取页面
├── /match         # 匹配/缘分页面
├── /profile       # 个人中心
└── /about         # 关于我们
```

## 🎯 使用流程

1. **抽取礼物** - 进入 `/draw` 页面，点击盲盒抽取礼物
2. **查看匹配** - 进入 `/match` 页面，查看抽到相同礼物的同学
3. **发送邀请** - 对感兴趣的同学发送见面邀请
4. **线下见面** - 约定时间地点，扫码确认领取礼物
5. **记录美好** - 在个人中心查看礼物记录和成就

## 🎨 定制主题

网站使用 CSS 变量控制主题色，可在 `globals.css` 中修改：

```css
:root {
  --primary: #a855f7;      /* 紫色 */
  --secondary: #06b6d4;    /* 青色 */
  --accent: #f472b6;       /* 粉色 */
}
```

## 🔮 未来规划

- [ ] 接入后端 API（用户认证、真实数据）
- [ ] 即时聊天功能
- [ ] 礼物交换记录
- [ ] 校园圈子
- [ ] 礼物推荐算法
- [ ] 小程序版本

## 📄 开源协议

MIT License

## 💌 联系我们

- 邮箱: hello@friendclaw.com
- 公众号: FriendClaw官方

---

Made with ❤️ for College Students
