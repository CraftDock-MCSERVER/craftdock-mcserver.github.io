# CraftDock 官网

CraftDock 官方站点源码，托管于 GitHub Pages：<https://craftdock-mcserver.github.io/>

## 结构

```text
index.html          单页官网（这是什么 / 主要功能 / 快速开始 / 快捷键 / 系统要求 / 下载）
assets/style.css    深色与浅色主题、卡片布局、终端预览样式
assets/app.js       主题切换、滚动显现与导航高亮
favicon.svg         站点图标
.nojekyll           关闭 Jekyll 处理，直接发布静态文件
```

## 本地预览

直接用浏览器打开 `index.html`，或启动任意静态服务器：

```bash
npx serve .
```

## 发布

推送到 `main` 分支后由 GitHub Pages 自动发布。

## 相关仓库

- 主程序：<https://github.com/CraftDock-MCSERVER/craftdock>
- 组织主页：<https://github.com/CraftDock-MCSERVER>
