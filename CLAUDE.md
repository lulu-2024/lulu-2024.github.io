# CLAUDE.md — Portfolio Website Project

## Project Context
Building a personal portfolio website for GitHub user **lulu-2024** (Data Science / AI).
Deployed on GitHub Pages. Pure HTML/CSS/JS, zero dependencies.

## Key Paths

| Path | Purpose |
|------|---------|
| `docs/requirements.md` | User requirements & scope |
| `docs/design-spec.md` | Colors, fonts, spacing, component design |
| `docs/tech-spec.md` | Architecture, browser support, deployment |
| `docs/execution-steps.md` | Phased execution checklist (mark done here) |
| `devlog/` | Daily development logs |
| `index.html` | Main site (single page, 9 sections) |
| `css/style.css` | All styles |
| `js/main.js` | All interactivity |

## Work Instructions

1. **No frameworks** — vanilla HTML/CSS/JS only
2. **Test after changes** — open `index.html` in browser, verify
3. **Commit and push** — after each session, push to deploy

## Deployed Site

- **Live URL:** https://lulu-2024.github.io/
- **Repo:** https://github.com/lulu-2024/lulu-2024.github.io
- **Push = deploy:** any `git push` automatically updates the live site in 1-2 minutes

## How to Add a New Project

### Step 1 — Add card in `index.html`

In the Projects section, find the right category tag and add a card:

```html
<div class="project-card" data-project="keyname" data-category="分类">
  <!-- 截图放进 images/projects/，会自动压暗当背景；没有截图就写 background-image: linear-gradient(135deg, #颜色1, #颜色2); -->
  <div class="project-card-img" style="background-image: url('images/projects/图片名.jpg');"></div>
  <div class="project-card-body">
    <h3>项目标题</h3>
    <p>一句话简介</p>
    <button type="button" class="project-card-link">View Project</button>
  </div>
</div>
```

### Step 2 — Add data in `js/main.js`

Find `var projects = {` and add an entry:

```js
keyname: {
  title: '弹窗标题',
  img: '',                              // 留空用渐变色，填图片路径则显示图片
  desc: '弹窗里的详细描述文字',
  tags: ['标签1', '标签2', '标签3'],
  link: 'https://github.com/lulu-2024/仓库名',
  gradient: 'linear-gradient(135deg, #颜色1, #颜色2)'
},
```

Optional fields:
- `report: 'assets/file.pdf'` — adds a "View Dashboard (PDF)" button to the modal
- `pdf: 'assets/file.pdf'` — clicking card opens PDF in new tab instead of modal
- `html: 'pages/page.html'` — clicking card opens a custom HTML page

### Step 3 — Classify

一个项目可以属于多个分类，用空格隔开：`data-category="analytics financial"`

| `data-category` | 对应分类 |
|------|------|
| `analytics` | Data Analytics & Visualization |
| `financial` | Financial & Risk Analytics |
| `engineering` | Data Engineering & Systems |
| `ai` | AI-Assisted Data Projects |
| `other` | Others |

### Step 4 — Deploy

改过 `css/style.css` 或 `js/main.js` 时，把 `index.html` 里对应的 `?v=日期` 改成新的值，否则访客的浏览器可能继续用旧缓存。

```bash
git add -A
git commit -m "新增 XX 项目"
git push
```

## Current Phase
Live — ongoing content updates

## Reference
- Friend's portfolio: https://arsalan-ahmed17.github.io/my-portfolio/
- User's GitHub: https://github.com/lulu-2024
