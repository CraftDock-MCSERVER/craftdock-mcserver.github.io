---
title: 系统要求
description: 运行 CraftDock 需要的系统、网络与端口条件。
section: reference
order: 5
---

## 系统要求

- **Windows 10 / 11**，或 Windows Server 2016 及以上（含 Server Core），x64。
- 不需要安装 Node.js，也不需要 .NET 或额外的面板服务。
- 首次创建实例时需联网下载服务端核心与 Java 运行时，其余功能可离线使用。
- 网页面板默认监听 **24444** 端口，可在设置中修改；访问需要 daemon key。
- 内网穿透需要自备 Sakura / OpenFrp / ChmlFrp 的账号与令牌。

## 目录与数据

| 路径 | 说明 |
|---|---|
| `data\` | 实例配置、服务商配置等运行数据 |
| `logs\` | 运行日志 |
| `craftdock.exe` | 主程序（单文件 exe） |
| `start-craftdock.bat` | 启动脚本，自动把窗口调为 120 × 36 |

`data\` 与 `logs\` 不会被打包进发布产物；升级时替换程序文件即可，原有配置与实例数据保留在目录中。
