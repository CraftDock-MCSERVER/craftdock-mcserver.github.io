---
title: CraftDock v2.0.0 版本说明
published: 2026-12-18
description: CraftDock v2.0.0 发布：面向 Windows Server Core 的单文件 Minecraft 服务端管理器，TUI 与网页面板共用同一个 daemon。
tags: [CraftDock, v2.0.0, 发布说明]
category: 版本发布
draft: false
---

## CraftDock v2.0.0

CraftDock 是一个面向 **Windows Server Core** 的 Minecraft 服务端管理器。v2.0.0 以单文件 exe 的形式发布，同时提供终端界面（TUI）与网页面板，两者共用同一个 daemon 内核。

### 这一版包含什么

- **单文件分发**：使用 Node.js SEA 打包成一个 exe，Node.js 运行时、frpc 客户端、terminal 数据库与网页面板静态资源全部内嵌。
- **双端管理**：TUI 与网页面板实时同步，按 <kbd>F6</kbd> 随时打开或关闭浏览器面板。
- **完整的开服流程**：8 种服务端核心、Modrinth / CurseForge / Spigot 资源安装、Temurin Java 运行时、zip 备份恢复、内置三家 frp 客户端与文件管理。
- **开源许可**：以 Apache-2.0 许可发布，源码托管在 GitHub。

### 下载

发布包通过 GitHub Releases 分发，文件名为 `craftdock-windows-amd64-v2.0.0.7z`。解压后运行 `start-craftdock.bat` 即可使用，无需安装 Node.js。

前往 [下载页](/download/) 查看系统要求与完整说明，或直接阅读 [快速开始](/docs/quickstart/)。
