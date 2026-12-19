# CraftDock 官网

CraftDock 官方站点源码，托管于 GitHub Pages：<https://craftdock-mcserver.github.io/>

## 结构

```text
index.html          首页：产品定位、真实界面截图、功能概览、快速开始、下载入口
features.html       功能页：双端管理 / 服务端核心 / 游戏资源 / Java / 备份 / 穿透 / 文件 / 单文件分发
docs.html           文档页：简介、快速开始、网页面板、快捷键、系统要求、常见问题
download.html       下载页：v2.0.0 发布包、系统要求、发布说明与相关链接
about.html          关于页：项目背景、设计原则、技术组成、维护者与许可
assets/style.css    全站设计系统（Fluent 2 / Azure 色阶 × GitHub 信息秩序 × PaperMod 文档节奏），深浅双主题
assets/app.js       主题切换、移动导航、复制命令、滚动显现、文档目录高亮
assets/*.png        CraftDock v2.0.0 实机截图（网页面板深色 / 浅色、TUI 总览、实例详情）
favicon.svg         站点图标（>_ 标记）
.nojekyll           关闭 Jekyll 处理，直接发布静态文件
```

## 本地预览

直接用浏览器打开 `index.html`，或启动任意静态服务器：

```bash
npx serve .
```

## 发布

推送到 `main` 分支后由 GitHub Pages 自动发布。全站零外部依赖（无 CDN、无网络字体），可直接离线打开。

## 相关仓库

- 主程序：<https://github.com/CraftDock-MCSERVER/craftdock>
- 组织主页：<https://github.com/CraftDock-MCSERVER>
