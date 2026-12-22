---
title: 简介
description: CraftDock 是什么、适合什么场景，以及它包含哪些能力。
section: start
order: 1
---

## CraftDock 是什么

CraftDock 是面向 **Windows Server Core** 的 Minecraft 服务端管理器。它同时提供终端界面（TUI）与网页面板，两者共用同一个 daemon 内核，所有操作实时同步。

在 Server Core 上开 Minecraft 服务器，通常要手动找 Java、拼启动参数、配 FRP、写备份脚本。CraftDock 把这些收进一个终端界面：实例管理、版本下载、启动参数、日志、备份与内网穿透都在同一个窗口里完成。

> [!NOTE]
> 发布版把 Node.js 运行时、frpc 客户端、terminal 数据库与网页面板静态资源全部内联在同一个 exe 中，目标机器不需要安装 Node.js，也不需要 .NET 或额外的面板服务。

## 主要能力

- **双端管理**：TUI 与网页面板共用 daemon，实例启停、文件、配置、玩家、计划任务与备份实时同步。
- **服务端核心**：Paper、Purpur、Folia、Fabric、Forge、NeoForge、Quilt 与原版，支持选择构建号。
- **游戏资源**：Modrinth、CurseForge、Spigot 三大来源，按平台分类、按下载量排序，选中即一键安装。
- **Java 运行时**：扫描本机 Java，也可从镜像拉取 Temurin JDK，按 Minecraft 版本自动匹配 Java 21 / 17 / 16 / 8。
- **备份与恢复**：世界与配置打包成 zip，支持列出、删除、恢复、世界切换与自动备份计划。
- **内网穿透**：内置 Sakura、OpenFrp、ChmlFrp 客户端，粘贴令牌即可管理隧道并启停 frpc。
- **文件管理**：浏览实例目录，上传、下载、解压、压缩、删除、搜索与在线编辑。
- **单文件分发**：Node.js SEA 单文件 exe，发布包同时提供 7z 压缩包。

## 适合谁用

CraftDock 面向的场景很具体：Windows Server Core 这类没有桌面的服务器，以及只想在一台机器上快速开个服、装几个模组、顺手做个内网穿透的情况。

- 准备在 Windows 服务器上开 Minecraft 服的个人或小团队
- 希望用键盘在终端里完成日常运维的管理员
- 需要图形界面时，可以随时按 <kbd>F6</kbd> 打开网页面板

想先看界面与完整功能，可以前往 [功能](/features/) 页；想直接开始，继续阅读 [快速开始](/docs/quickstart/)。
