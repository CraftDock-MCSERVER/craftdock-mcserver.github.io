# CraftDock 官网

CraftDock 官方站点源码，托管于 GitHub Pages：<https://craftdock-mcserver.github.io/>

基于 [Astro](https://astro.build/) + [Mizuki](https://github.com/matsuzaka-yuki/mizuki) 主题（与 HMOL Web 同款：Banner 壁纸轮播、打字机标题、波浪过渡、半透明悬浮导航、OKLCH 主题色与调色盘、圆角卡片、Live2D 看板娘、站内搜索、明暗主题）。

## 页面

```text
/               首页（Banner + 左侧资料卡 / 公告卡 + 主栏卡片列表）
/features/      功能页：八项核心能力、实机界面、核心与资源、Java / 备份 / 穿透
/docs/          文档首页 + /docs/<slug>/ 单篇文档（简介、快速开始、网页面板、快捷键、系统要求、常见问题）
/download/      下载页：v2.0.0 发布包、系统要求、安装步骤、校验与界面预览
/about/         关于页：项目背景、原则、技术组成、维护者与许可
/posts/<slug>/  首页卡片的文章详情页
```

## 目录

```text
src/config.ts               站点配置：标题、Banner、导航、资料卡、公告、主题色 hue 35
src/constants/craftdock.ts  版本号 / 文件名 / 链接等站点级真实信息（单一出处）
src/data/craftdock-*.ts     下载信息、文档章节定义
src/content/posts/          首页文章（4 篇）
src/content/docs/           文档 Markdown（6 篇）
src/content/spec/about.md   关于页正文
src/pages/                  Astro 页面（首页、功能、文档、下载、关于、文章详情等）
public/brand/               图标、头像、OG 图、横幅壁纸（wallpapers）、4 张实机截图（screenshots）
public/firefly-live2d/      看板娘 Live2D 资源
```

## 本地开发

需要 Node.js 22+ 与 pnpm 9：

```bash
pnpm install
pnpm dev        # 本地开发
pnpm build      # 构建到 dist/ 并生成 Pagefind 搜索索引
pnpm preview    # 预览构建产物
```

## 发布

推送到 `main` 分支后由 GitHub Actions（`.github/workflows/deploy.yml`）构建并发布到 GitHub Pages。

> 仓库 Settings → Pages → Source 需要选择 **GitHub Actions**（只需设置一次）。

## 相关仓库

- 主程序：<https://github.com/CraftDock-MCSERVER/craftdock>
- 组织主页：<https://github.com/CraftDock-MCSERVER>
