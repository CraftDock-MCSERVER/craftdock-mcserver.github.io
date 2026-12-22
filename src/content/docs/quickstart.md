---
title: 快速开始
description: 从下载发布包到创建第一个实例、打开网页面板，四步完成。
section: start
order: 2
---

## 四步开服

发布版已经把 Node.js 运行时、frpc、terminal 数据库与网页面板资源打包进同一个 exe，按下面四步即可跑起来。

### 1. 下载并解压

从 [GitHub Releases](https://github.com/CraftDock-MCSERVER/craftdock/releases/latest) 下载 `craftdock-windows-amd64-v2.0.0.7z`，解压到任意目录；只想用主程序的话，单独拿 `craftdock.exe` 也可以。

### 2. 启动

双击 `start-craftdock.bat`（窗口会自动调整为 120 × 36），或者直接在 cmd / PowerShell 里运行 `craftdock.exe`。

```powershell
# 解压发布包后，直接启动
> tar -xf craftdock-windows-amd64-v2.0.0.7z
> .\start-craftdock.bat
```

### 3. 新建实例

左侧导航进入「实例」，按 <kbd>n</kbd> 选「镜像下载」，挑一个服务端核心和版本；下载、解压、写配置、绑定 Java 与核心预下载全部自动完成。

### 4. 打开网页面板（可选）

按 <kbd>F6</kbd> 启动网页面板并自动复制地址，用浏览器打开终端里显示的地址并输入访问密钥；按 <kbd>F7</kbd> 可再次复制地址，再按一次 <kbd>F6</kbd> 关闭面板。

> [!TIP]
> 首次创建实例时需联网下载服务端核心与 Java 运行时，其余功能可离线使用。

## 数据与日志

运行数据保存在程序目录的 `data\`（实例配置、服务商配置），日志保存在 `logs\`；两者都不会被打包进发布产物。

下一步可以阅读 [网页面板](/docs/panel/) 与 [快捷键](/docs/shortcuts/)。
