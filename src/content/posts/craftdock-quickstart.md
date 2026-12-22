---
title: 快速开始：四步把服务器跑起来
published: 2026-12-18
description: 下载解压、启动程序、新建实例、打开网页面板——四步完成 CraftDock 的首次开服。
tags: [快速开始, 教程, Windows Server Core]
category: 使用指南
draft: false
---

## 四步开服

### 1. 下载并解压

从 [GitHub Releases](https://github.com/CraftDock-MCSERVER/craftdock/releases/latest) 下载 `craftdock-windows-amd64-v2.0.0.7z`，解压到任意目录；只想用主程序的话，单独拿 `craftdock.exe` 也可以。

### 2. 启动

双击 `start-craftdock.bat`（窗口会自动调整为 120 × 36），或在 cmd / PowerShell 中直接运行 `craftdock.exe`。

```powershell
> tar -xf craftdock-windows-amd64-v2.0.0.7z
> .\start-craftdock.bat
```

### 3. 新建实例

左侧导航进入「实例」，按 <kbd>n</kbd> 选「镜像下载」，挑一个服务端核心和版本；下载、解压、写配置、绑定 Java 与核心预下载全部自动完成。

### 4. 打开网页面板（可选）

按 <kbd>F6</kbd> 启动网页面板并自动复制地址，用浏览器打开终端里显示的地址并输入访问密钥；按 <kbd>F7</kbd> 再次复制地址，再按一次 <kbd>F6</kbd> 关闭。

> [!TIP]
> 首次创建实例时需联网下载服务端核心与 Java 运行时，其余功能可离线使用。

完整的操作说明见 [文档](/docs/)。
