# 青柚论坛 · 小型校园论坛

一个用原生 **HTML / CSS / JavaScript** 搭建的静态小型论坛，无需构建工具、无需后端，双击 `index.html` 即可在浏览器打开。用于展示版块主题列表、帖子详情与回复、发帖表单、会员展示和论坛规则等论坛基础功能。

## 页面结构

| 页面 | 文件 | 说明 |
| --- | --- | --- |
| 首页 | `index.html` | 论坛概览、主题 / 会员 / 回复统计、热门主题 |
| 版块 | `forum.html` | 全部主题，按分类筛选，置顶帖优先展示 |
| 帖子详情 | `thread.html` | 主楼内容、回复列表、发表回复表单，上一主题 / 下一主题导航 |
| 发帖 | `new.html` | 新主题表单：标题、版块、正文，前端校验与提交提示 |
| 会员 | `members.html` | 会员卡片，按全部 / 版主 / 会员 Tab 切换 |
| 关于 | `about.html` | 论坛介绍与可折叠的版块划分、发言规范、发帖建议 |
| 登录 | `login.html` | 登录表单，登录态存入浏览器 |
| 注册 | `register.html` | 注册表单，校验用户名 / 密码 / 确认密码，注册后自动登录 |

## 交互功能

- **分类筛选**：`forum.html` 按「学习交流 / 技术分享 / 校园生活 / 灌水闲聊」过滤主题。
- **回复互动**：`thread.html` 填写回复后追加到回复列表（前端演示，刷新后还原）。
- **发帖表单**：`new.html` 校验标题、版块与正文长度，提交后显示成功提示。
- **Tab 切换**：`members.html` 按角色筛选会员。
- **折叠展开**：`about.html` 论坛规则按条目展开 / 收起。
- **登录 / 注册**：账号与登录态保存在浏览器 `localStorage`，导航栏据此显示「登录 / 注册」或用户头像与「退出」。**仅为前端演示，密码明文存于本地，不可用于真实生产环境。**
- **响应式布局**：适配桌面、平板（≤900px）与手机（≤640px），手机端导航折叠为菜单按钮。

## 目录

```
campus-forum/
├── index.html        # 首页
├── forum.html       # 版块主题列表（筛选）
├── thread.html      # 帖子详情 + 回复
├── new.html         # 发帖表单
├── members.html     # 会员（Tab）
├── about.html       # 关于 + 规则折叠
├── login.html       # 登录
├── register.html     # 注册
├── css/
│   └── style.css    # 全站样式（含响应式）
├── js/
│   └── main.js      # 帖子 / 会员数据与全部交互逻辑
└── README.md
```

## 本地运行

方式一：直接用浏览器打开 `index.html`。

方式二（推荐，避免部分浏览器对本地文件的限制）：

```bash
cd campus-forum
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 如何添加内容

帖子与会员数据统一维护在 `js/main.js` 顶部：

- `THREADS`：每条主题包含 `id`、`title`、`category`、`author`（会员 id）、`pinned`、`time`、`views`、`excerpt`、`tags`、`content`（正文段落）、`replies`（回复列表）。
- `USERS`：会员包含 `id`、`name`、`role`、`posts`、`joined`、`bio`、`color`（头像渐变）。

新增一条主题或一位会员，只需在对应数组中追加对象，首页统计、版块列表、详情页与会员页会自动更新。

## 推送到 GitHub

1. 在 GitHub 上新建一个空仓库（例如 `campus-forum`），不要勾选初始化 README。
2. 在项目目录执行：

```bash
cd campus-forum
git init
git add .
git commit -m "feat: 搭建小型论坛静态站点"
git branch -M main
git remote add origin https://github.com/<你的用户名>/campus-forum.git
git push -u origin main
```

3. 如需开启 GitHub Pages：仓库 **Settings → Pages**，分支选择 `main`、根目录 `/ (root)`，保存后即可通过 `https://<你的用户名>.github.io/campus-forum/` 访问。

## 技术说明

- 纯静态站点，未使用任何框架或构建工具，无外部网络依赖；
- 样式集中在 `css/style.css`，脚本集中在 `js/main.js`，各页面共用统一导航与页脚；
- 示例帖子、会员与个人信息均为演示内容，可按实际情况替换。
