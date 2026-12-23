/* ==========================================================================
   青柚论坛 · 全站脚本
   帖子/会员数据 → 导航登录态 → 首页统计 → 版块筛选 → 帖子详情/回复 → 发帖 → 会员 → 规则折叠
   ========================================================================== */

/* ---------- 用户 ---------- */
const USERS = [
  { id: "u1", name: "龙龙", role: "会员", posts: 12, joined: "2026-09", bio: "生医工在读，记录学习与日常。", color: "linear-gradient(135deg,#2563eb,#7c3aed)" },
  { id: "u2", name: "娜娜", role: "会员", posts: 28, joined: "2026-03", bio: "喜欢折腾开发环境和工具。", color: "linear-gradient(135deg,#059669,#10b981)" },
  { id: "u3", name: "小虹", role: "会员", posts: 19, joined: "2026-05", bio: "前端入门中，欢迎交流路线。", color: "linear-gradient(135deg,#d97706,#f59e0b)" },
  { id: "u4", name: "济医", role: "版主", posts: 86, joined: "2025-12", bio: "论坛版主，负责维护版块秩序。", color: "linear-gradient(135deg,#dc2626,#f97316)" },
  { id: "u5", name: "南山", role: "会员", posts: 7, joined: "2026-08", bio: "爱看书，也爱分享书单。", color: "linear-gradient(135deg,#4f46e5,#6366f1)" },
  { id: "u6", name: "栗子", role: "会员", posts: 15, joined: "2026-06", bio: "校园生活观察员。", color: "linear-gradient(135deg,#0d9488,#14b8a6)" }
];

/* ---------- 帖子 ---------- */
const CATEGORIES = ["全部", "学习交流", "技术分享", "校园生活", "灌水闲聊"];

const THREADS = [
  {
    id: "guide",
    title: "【置顶】论坛发帖规则与新手指南",
    category: "灌水闲聊",
    author: "u4",
    pinned: true,
    time: "2026-09-01",
    views: 1024,
    excerpt: "欢迎来到青柚论坛！发帖前请先了解版块划分、发言规范和如何找到自己感兴趣的讨论。",
    tags: ["公告", "新手必读"],
    content: [
      "这里是同学们交流学习、技术与校园生活的小型论坛。发帖前建议先看一遍各版块的定位，把帖子发到合适的分类下。",
      "请尊重每一位发言者，不人身攻击、不发布无关广告；转载内容请注明出处。遇到违规帖子可以联系版主处理。"
    ],
    replies: [
      { author: "u1", time: "2026-09-02", content: "刚注册，指南很清楚，谢谢版主！" },
      { author: "u6", time: "2026-09-03", content: "请问可以在这里求学习资料吗？" }
    ]
  },
  {
    id: "signal-help",
    title: "求助：信号与系统这道卷积题怎么做？",
    category: "学习交流",
    author: "u1",
    pinned: false,
    time: "2026-11-28",
    views: 326,
    excerpt: "课后题里两个信号的卷积卡住了，想问问大家画图和列式分别怎么入手，附了题目思路。",
    tags: ["信号与系统", "求助"],
    content: [
      "这周信号与系统的课后题里，有一道两个离散信号卷积的题，我画图的时候总觉得移位对不上，列式计算也和答案差了一步。",
      "想请教大家：这类题是先画滑动示意图比较直观，还是直接用卷积公式按区间分段？如果有整理过的步骤思路也欢迎分享。"
    ],
    replies: [
      { author: "u2", time: "2026-11-28", content: "建议先画图把两个信号的区间对齐，再按非零区间分段列式，不容易漏项。" },
      { author: "u3", time: "2026-11-29", content: "同正在复习这章，蹲一个整理好的例题。" }
    ]
  },
  {
    id: "frontend-roadmap",
    title: "分享我整理的前端入门学习路线（HTML / CSS / JS）",
    category: "技术分享",
    author: "u3",
    pinned: false,
    time: "2026-11-20",
    views: 254,
    excerpt: "从零开始学前端两个多月，把走过的弯路和建议顺序整理成一条路线，供同样入门的同学参考。",
    tags: ["前端", "学习路线"],
    content: [
      "先把 HTML 语义化标签和 CSS 布局基础打牢，再进入 JavaScript；不要一上来就啃框架，基础语法和 DOM 操作熟了再看 Vue 会轻松很多。",
      "每个阶段都建议做一个能跑通的小页面，比只看视频印象深得多。我把每一步对应的练习项目也列在了帖子里。"
    ],
    replies: [
      { author: "u1", time: "2026-11-21", content: "感谢分享，正好在纠结先学框架还是先打基础。" }
    ]
  },
  {
    id: "canteen-review",
    title: "食堂三楼新开的窗口测评，值得一试吗",
    category: "校园生活",
    author: "u6",
    pinned: false,
    time: "2026-11-18",
    views: 418,
    excerpt: "连着三天试了新窗口的几个菜品，说说口味、分量和排队情况，大家也可以补充自己的体验。",
    tags: ["食堂", "测评"],
    content: [
      "三楼新开的窗口这两天排队有点长，我分别试了盖饭、面和套餐，分量中等，口味偏咸，价格在食堂里算正常水平。",
      "错峰去不用等位，饭点排队大概十五分钟。大家吃过的也来说说哪道比较推荐。"
    ],
    replies: [
      { author: "u5", time: "2026-11-18", content: "那家面偏干，下次想试试盖饭。" },
      { author: "u2", time: "2026-11-19", content: "分量对男生来说可能不太够，建议加个配菜。" }
    ]
  },
  {
    id: "python-env",
    title: "Python 环境配置踩坑记录（Anaconda 篇）",
    category: "技术分享",
    author: "u2",
    pinned: false,
    time: "2026-11-10",
    views: 187,
    excerpt: "新建虚拟环境、换源、装包失败的几个常见问题和解决办法，按顺序记下来，供后来人少踩坑。",
    tags: ["Python", "环境配置"],
    content: [
      "一开始 base 环境里装了一堆包，后来学会给每个项目建独立虚拟环境，版本冲突少了很多。",
      "装包慢或超时一般是源的问题，换成国内镜像即可；报错先看最后一行信息，再对症查。"
    ],
    replies: []
  },
  {
    id: "book-list",
    title: "大家最近在看什么书？来交换书单",
    category: "灌水闲聊",
    author: "u5",
    pinned: false,
    time: "2026-11-05",
    views: 502,
    excerpt: "不限类型，小说、科普、专业书都可以，留下书名和一句话理由，互相种草。",
    tags: ["书单", "闲聊"],
    content: [
      "想给自己假期攒一份书单，欢迎大家把最近在读或读完觉得不错的书留下来，附一句推荐理由就更好了。",
      "文学、科普、技术、人文都欢迎，我先来：《万物解释者》，把复杂事物讲得很通俗，适合碎片时间翻。"
    ],
    replies: [
      { author: "u1", time: "2026-11-06", content: "《活着》，篇幅不长但后劲很大。" },
      { author: "u3", time: "2026-11-07", content: "《Python 编程：从入门到实践》，边读边练很合适。" },
      { author: "u6", time: "2026-11-08", content: "求推荐轻松一点的校园日常类小说。" }
    ]
  },
  {
    id: "circuit-study",
    title: "期中复习组队：电路分析基础",
    category: "学习交流",
    author: "u1",
    pinned: false,
    time: "2026-10-28",
    views: 176,
    excerpt: "想找几个同学一起过一遍电路分析的重点，串并联、基尔霍夫定律、戴维南等效，互相讲题。",
    tags: ["电路", "组队复习"],
    content: [
      "期中临近，想组一个小范围的复习队，把电路分析基础的核心章节过一遍：串并联化简、基尔霍夫定律、节点电压法和戴维南等效。",
      "可以线上对题，也可以约图书馆，有意向的同学在楼下报到。"
    ],
    replies: [
      { author: "u5", time: "2026-10-29", content: "我也在复习这门，算我一个。" }
    ]
  },
  {
    id: "rizhao-walk",
    title: "闲聊：周末在海边散步随拍",
    category: "校园生活",
    author: "u6",
    pinned: false,
    time: "2026-10-20",
    views: 132,
    excerpt: "天气好的时候去海边走了一圈，风很大但心情放松，分享几张随手拍和路线。",
    tags: ["随拍", "日照"],
    content: [
      "周末没课，沿着海边走了一大圈，秋天的风比想象中凉，但傍晚的光线很舒服。",
      "从学校过去不算远，想散心的同学可以挑个晴天去。"
    ],
    replies: []
  }
];

/* ---------- 辅助 ---------- */
function $(sel, root = document) { return root.querySelector(sel); }
function $all(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, s => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[s]));
}
function userById(id) { return USERS.find(u => u.id === id) || USERS[0]; }
function avatarHtml(user, size = 44) {
  return `<span class="avatar" style="width:${size}px;height:${size}px;background:${user.color}">${escapeHtml(user.name.charAt(0))}</span>`;
}
function badgeClass(cat) { return `badge cat-${escapeHtml(cat)}`; }

/* ---------- 登录 / 注册（前端演示） ---------- */
const USERS_KEY = "forum_users";
const SESSION_KEY = "forum_session";
function getUsers() { try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; } catch { return {}; } }
function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
function currentUser() { return localStorage.getItem(SESSION_KEY); }

function renderAuth() {
  const box = $("#nav-auth");
  if (!box) return;
  const name = currentUser();
  if (name) {
    const initial = escapeHtml(name.trim().charAt(0).toUpperCase());
    box.innerHTML = `
      <span class="nav-user">
        <span class="dot">${initial}</span>
        <span>${escapeHtml(name)}</span>
        <button class="logout" id="logout-btn" type="button">退出</button>
      </span>`;
   $("#logout-btn", box).addEventListener("click", () => {
  localStorage.removeItem(SESSION_KEY);
  renderAuth();
  refreshProfileView(); // 新增这一行，退出后刷新个人主页视图
});

  } else {
    box.innerHTML = `
      <a class="auth-link" href="login.html">登录</a>
      <a class="btn btn-sm btn-primary" href="register.html">注册</a>`;
  }
  

}

function markInvalid(field, msg) {
  const row = field.closest(".form-row");
  row.classList.add("invalid");
  $(".error-msg", row).textContent = msg;
}
function clearFormErrors(form) { $all(".form-row", form).forEach(r => r.classList.remove("invalid")); }

function initLogin() {
  const form = $("#login-form");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    clearFormErrors(form);
    const banner = $("#auth-error"); banner.classList.remove("show");
    const username = $("#login-username"), password = $("#login-password");
    let valid = true;
    if (!username.value.trim()) { markInvalid(username, "请输入用户名"); valid = false; }
    if (!password.value) { markInvalid(password, "请输入密码"); valid = false; }
    if (!valid) return;
    const users = getUsers();
    const u = users[username.value.trim()];
    if (!u || u.password !== password.value) {
      banner.textContent = "用户名或密码不正确；还没有账号？先去注册页创建一个。";
      banner.classList.add("show"); return;
    }
    localStorage.setItem(SESSION_KEY, u.name || username.value.trim());
    location.href = "index.html";
  });
}

function initRegister() {
  const form = $("#register-form");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    clearFormErrors(form);
    const name = $("#reg-name"), username = $("#reg-username"),
          password = $("#reg-password"), confirm = $("#reg-confirm");
    let valid = true;
    if (name.value.trim().length < 2) { markInvalid(name, "称呼至少 2 个字"); valid = false; }
    if (username.value.trim().length < 3) { markInvalid(username, "用户名至少 3 个字符"); valid = false; }
    if (password.value.length < 6) { markInvalid(password, "密码至少 6 位"); valid = false; }
    if (confirm.value !== password.value) { markInvalid(confirm, "两次输入的密码不一致"); valid = false; }
    if (!valid) return;
    const users = getUsers(), key = username.value.trim();
    if (users[key]) { markInvalid(username, "该用户名已被注册"); return; }
    users[key] = { name: name.value.trim(), password: password.value };
    saveUsers(users);
    localStorage.setItem(SESSION_KEY, name.value.trim());
    location.href = "index.html";
  });
}

/* ---------- 导航 ---------- */
function initNav() {
  const menu = $(".nav-menu"), toggle = $(".nav-toggle");
  if (toggle && menu) toggle.addEventListener("click", () => menu.classList.toggle("open"));
  const path = location.pathname.split("/").pop() || "index.html";
  $all(".nav-menu a").forEach(a => { if (a.getAttribute("href") === path) a.classList.add("active"); });
}

/* ---------- 帖子卡片 ---------- */
function threadCard(t) {
  const author = userById(t.author);
  return `
    <article class="thread-card">
      ${avatarHtml(author)}
      <div class="thread-main">
        <div class="thread-title">
          ${t.pinned ? '<span class="pin">📌</span>' : ""}
          <a href="thread.html?id=${t.id}">${escapeHtml(t.title)}</a>
        </div>
        <p class="thread-excerpt">${escapeHtml(t.excerpt)}</p>
        <div class="thread-meta">
          <span class="${badgeClass(t.category)}">${escapeHtml(t.category)}</span>
          <span>${escapeHtml(author.name)}</span>
          <span>${t.time}</span>
          <span>回复 ${t.replies.length}</span>
          <span>阅读 ${t.views}</span>
        </div>
      </div>
    </article>`;
}

/* ---------- 首页 ---------- */
function initHome() {
  const hot = $("#hot-list");
  if (hot) hot.innerHTML = [...THREADS].sort((a, b) => b.views - a.views).slice(0, 4).map(threadCard).join("");
  const stats = $("#stats");
  if (stats) {
    const replyTotal = THREADS.reduce((s, t) => s + t.replies.length, 0);
    stats.innerHTML = `
      <div class="stat-card"><div class="num">${THREADS.length}</div><div class="label">讨论主题</div></div>
      <div class="stat-card"><div class="num">${USERS.length}</div><div class="label">注册会员</div></div>
      <div class="stat-card"><div class="num">${replyTotal}</div><div class="label">总回复数</div></div>`;
  }
}

/* ---------- 版块筛选 ---------- */
function initForum() {
  const bar = $("#filter-bar"), grid = $("#thread-list"), hint = $("#result-hint");
  if (!bar || !grid) return;
  bar.innerHTML = CATEGORIES.map((c, i) =>
    `<button class="filter-btn ${i === 0 ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");

  function render(cat) {
    const list = cat === "全部" ? THREADS : THREADS.filter(t => t.category === cat);
    const sorted = [...list].sort((a, b) => Number(b.pinned) - Number(a.pinned));
    grid.innerHTML = sorted.map(threadCard).join("");
    hint.textContent = `共 ${list.length} 个主题`;
  }
  render("全部");
  bar.addEventListener("click", e => {
    const btn = e.target.closest(".filter-btn"); if (!btn) return;
    $all(".filter-btn", bar).forEach(b => b.classList.remove("active"));
    btn.classList.add("active"); render(btn.dataset.cat);
  });
}

/* ---------- 帖子详情 ---------- */
function renderReplies(t) {
  const box = $("#reply-list");
  if (!box) return;
  box.innerHTML = t.replies.map(r => {
    const author = userById(r.author);
    return `
      <div class="reply-item">
        ${avatarHtml(author, 40)}
        <div class="reply-body">
          <div class="reply-meta"><b>${escapeHtml(author.name)}</b> · ${r.time}</div>
          <div>${escapeHtml(r.content)}</div>
        </div>
      </div>`;
  }).join("") || "<p class='result-hint'>还没有回复，来抢沙发。</p>";
}

function initThread() {
  const wrap = $("#thread-body");
  if (!wrap) return;
  const id = new URLSearchParams(location.search).get("id");
  const t = THREADS.find(x => x.id === id) || THREADS[0];
  const author = userById(t.author);

  $("#thread-title").textContent = t.title;
  $("#thread-meta").innerHTML = `
    <span class="${badgeClass(t.category)}">${escapeHtml(t.category)}</span>
    <span>${escapeHtml(author.name)}</span>
    <span>${t.time}</span>
    <span>阅读 ${t.views}</span>`;
  $("#thread-author").innerHTML = `
    ${avatarHtml(author, 48)}
    <div class="who"><b>${escapeHtml(author.name)}</b><span>${escapeHtml(author.role)} · 加入于 ${author.joined}</span></div>`;

  wrap.innerHTML = `
    <div class="post-content">
      ${t.content.map(p => `<p>${escapeHtml(p)}</p>`).join("")}
      <div class="post-tags">${t.tags.map(x => `<span class="tag">${escapeHtml(x)}</span>`).join("")}</div>
    </div>`;
  renderReplies(t);

  const form = $("#reply-form");
  form.addEventListener("submit", e => {
    e.preventDefault();
    clearFormErrors(form);
    const content = $("#reply-content");
    if (content.value.trim().length < 5) { markInvalid(content, "回复至少写 5 个字"); return; }
    const me = currentUser() || "热心会员";
    t.replies.push({ author: "u1", time: "2026-12-02", content: content.value.trim() });
    renderReplies(t);
    content.value = "";
    $("#reply-success").classList.add("show");
  });

  const idx = THREADS.findIndex(x => x.id === t.id);
  const prev = THREADS[idx - 1], next = THREADS[idx + 1];
  $("#thread-nav").innerHTML = `
    <div>${prev ? `<a href="thread.html?id=${prev.id}">← ${escapeHtml(prev.title)}</a>` : "<span></span>"}</div>
    <div style="text-align:right">${next ? `<a href="thread.html?id=${next.id}">${escapeHtml(next.title)} →</a>` : "<span></span>"}</div>`;
}

/* ---------- 发帖 ---------- */
function initNew() {
  const form = $("#new-form");
  if (!form) return;
  const sel = $("#new-category");
  sel.innerHTML = CATEGORIES.filter(c => c !== "全部").map(c => `<option>${c}</option>`).join("");

  form.addEventListener("submit", e => {
    e.preventDefault();
    clearFormErrors(form);
    const title = $("#new-title"), content = $("#new-content");
    let valid = true;
    if (title.value.trim().length < 5) { markInvalid(title, "标题至少 5 个字"); valid = false; }
    if (content.value.trim().length < 10) { markInvalid(content, "内容至少写 10 个字"); valid = false; }
    if (!valid) return;
    $("#new-success").classList.add("show");
    form.reset();
  });
}

/* ---------- 会员 ---------- */
function memberCard(u) {
  return `
    <div class="member-card">
      <div class="avatar" style="background:${u.color}">${escapeHtml(u.name.charAt(0))}</div>
      <h3>${escapeHtml(u.name)}</h3>
      <div class="role"><span class="badge role-${u.role === "版主" ? "mod" : "user"}">${escapeHtml(u.role)}</span></div>
      <p>${escapeHtml(u.bio)}</p>
      <div class="stats-row">
        <span><b>${u.posts}</b>主题</span>
        <span><b>${u.joined}</b>加入</span>
      </div>
    </div>`;
}

function initMembers() {
  const grid = $("#member-grid");
  if (!grid) return;
  function render(role) {
    const list = role === "全部" ? USERS : USERS.filter(u => u.role === role);
    grid.innerHTML = list.map(memberCard).join("");
  }
  render("全部");
  const tabs = $(".tabs");
  tabs.addEventListener("click", e => {
    const btn = e.target.closest(".tab-btn"); if (!btn) return;
    $all(".tab-btn", tabs).forEach(b => b.classList.remove("active"));
    btn.classList.add("active"); render(btn.dataset.role);
  });
}

/* ---------- 论坛规则折叠 ---------- */
const RULES = [
  { title: "版块划分", items: ["学习交流：课程疑问、复习组队、作业讨论。", "技术分享：编程、工具、环境配置等经验帖。", "校园生活：食堂、活动、日常随拍等校园话题。", "灌水闲聊：轻松聊天、书单、兴趣话题。"] },
  { title: "发言规范", items: ["尊重他人，不人身攻击、不抬杠骂人。", "不发布广告、二维码和未经核实的信息。", "转载内容注明出处，原创帖尽量写清背景。"] },
  { title: "发帖建议", items: ["标题写清问题或主题，方便他人快速理解。", "一个帖子只讨论一个主题，避免刷屏。", "求助帖附上已尝试过的方法，便于大家帮你定位问题。"] }
];

function initRules() {
  const wrap = $("#rules-wrap");
  if (!wrap) return;
  wrap.innerHTML = RULES.map((r, i) => `
    <div class="rule-group ${i === 0 ? "open" : ""}">
      <button class="rule-toggle" aria-expanded="${i === 0}">
        <span>${escapeHtml(r.title)}</span><span class="arrow">▶</span>
      </button>
      <div class="rule-body"><ul>${r.items.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul></div>
    </div>`).join("");
  wrap.addEventListener("click", e => {
    const btn = e.target.closest(".rule-toggle"); if (!btn) return;
    const group = btn.closest(".rule-group");
    group.classList.toggle("open");
    btn.setAttribute("aria-expanded", group.classList.contains("open"));
  });
}

/* ---------- 启动 ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  renderAuth();
  initHome();
  initForum();
  initThread();
  initNew();
  initMembers();
  initRules();
  initLogin();
  initRegister();
  initProfile(); // 加上这句
});

/* 登录态变化时刷新：未登录则隐藏整个主页 */
function refreshProfileView() {
  const main = $("#profile-container"), guest = $("#guest-box");
  if (!main) return;
  const name = currentUser();
  if (!name) {
    main.hidden = true;          // 隐藏个人主页内容
    if (guest) guest.hidden = false;  // 显示登录提示
    return;
  }
  if (guest) guest.hidden = true;
  main.hidden = false;
  renderProfileData(name);
  bindProfileOnce();
  renderProfilePanel(profileTab);
}

function initProfile() {
  if (!$("#profile-container")) return;
  refreshProfileView();
}

let profileTab = "threads";

function renderProfileData(username) {
  const users = getUsers();
  const match = Object.values(users).find(u => u.name === username);
  if (!match) return;

  $("#user-name").textContent = match.name;
  $("#user-bio").textContent = match.bio || "这个人很懒，什么都没写";
  $("#user-role").textContent = "会员";
  $("#user-join-time").textContent = "2026-12";
  $("#user-avatar").textContent = match.name.charAt(0).toUpperCase();
}
function bindProfileOnce() {
  const tabBtns = document.querySelectorAll(".tab-btn");
  tabBtns.forEach(btn => {
    btn.onclick = () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      profileTab = btn.dataset.type;
      renderProfilePanel(profileTab);
    };
  })
}
function renderProfilePanel(type) {
  $("#list-content").innerHTML = `<p>当前标签：${type}</p>`;
}


