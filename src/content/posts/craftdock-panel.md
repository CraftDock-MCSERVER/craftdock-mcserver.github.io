---
title: 网页面板与 TUI：同一个 daemon，两端同步
published: 2026-12-18
description: 了解 CraftDock 的网页面板与终端界面如何协同工作，以及 F6 / F7 与默认端口说明。
tags: [网页面板, TUI, 快捷键]
category: 使用指南
draft: false
---

## 两端，同一份数据

CraftDock 只有一个 daemon。TUI 保持单文件 exe，复制过去就能用；需要图形界面时按 <kbd>F6</kbd>，页面和终端看到的是同一份数据。

![CraftDock 网页面板（浅色主题）](/brand/screenshots/panel-light.png)

### 打开网页面板

- 按 <kbd>F6</kbd> 启动网页面板并自动复制面板地址，再按一次 <kbd>F6</kbd> 关闭。
- 按 <kbd>F7</kbd> 再次复制面板地址。
- 默认监听 **24444** 端口，可在设置中修改；访问需要 daemon key。
- 面板内可以切换深色 / 浅色主题。

### 终端界面

![CraftDock TUI 总览](/brand/screenshots/tui.png)

常用快捷键：<kbd>↑</kbd> <kbd>↓</kbd> 移动选择、<kbd>Enter</kbd> 确认、<kbd>←</kbd> 打开导航、<kbd>Esc</kbd> 返回、<kbd>n</kbd> 新建实例、<kbd>?</kbd> 帮助。

完整列表见 [快捷键](/docs/shortcuts/) 与 [网页面板](/docs/panel/)。
