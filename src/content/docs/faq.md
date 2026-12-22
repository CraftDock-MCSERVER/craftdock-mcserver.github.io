---
title: 常见问题
description: 安装、网页面板、离线使用与内网穿透的常见问题。
section: reference
order: 6
---

## 常见问题

### 需要先安装 Node.js 吗？

不需要。发布版使用 Node.js SEA 打包成单文件 exe，Node.js 运行时、frpc 客户端、terminal 数据库与网页面板静态资源全部内嵌，解压后即可运行。

### 网页面板怎么打开？默认端口是多少？

在 TUI 中按 <kbd>F6</kbd> 启动网页面板并自动复制地址，默认监听 24444 端口，可在设置中修改；访问需要 daemon key。按 <kbd>F7</kbd> 可再次复制地址，再按一次 <kbd>F6</kbd> 关闭面板。

### 没有网络还能用吗？

首次创建实例时需要联网下载服务端核心与 Java 运行时；完成安装后，实例管理、备份、文件管理等其余功能可离线使用。

### 内网穿透需要自己准备什么？

CraftDock 内置 Sakura、OpenFrp、ChmlFrp 三家客户端，但需要你自备对应服务商的账号与令牌。在界面中粘贴令牌后即可列出隧道、一键创建隧道并启停 frpc。

### 如何获取新版本？

发布版通过 GitHub Releases 分发，文件名为 `craftdock-windows-amd64-<版本>.7z`。历史版本与更新记录见 [GitHub Releases](https://github.com/CraftDock-MCSERVER/craftdock/releases)。

### 这是官方 Minecraft 产品吗？

不是。CraftDock 是独立的开源服务端管理工具，与 Mojang / Microsoft 无关联，也不提供游戏本体或私服售卖；你需要自行准备 Minecraft 服务端核心与游戏账号。
