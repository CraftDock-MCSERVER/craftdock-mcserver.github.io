## 关于 CraftDock

CraftDock 是一款面向 **Windows Server Core** 的独立开源 Minecraft 服务端管理器。

它把 MCSManager 那套「实例 + 面板」的体验重新做了一遍：同时提供终端界面（TUI）与网页面板，两者共用同一个 daemon 内核，所有操作实时同步。TUI 保持单文件 exe，不需要安装 Node.js、不需要浏览器，复制过去就能用；需要图形界面时，按 <kbd>F6</kbd> 随时打开浏览器面板。

当前版本 **v2.0.0**，以单文件 exe 形式发布，Apache-2.0 开源许可。

::github{repo="CraftDock-MCSERVER/craftdock"}

### 项目原则

- **单文件与离线优先**：Node.js 运行时、frpc、terminal 数据库与网页面板资源内嵌在同一个 exe；除首次下载核心与 Java 外，其余功能可离线使用。
- **双端同一内核**：TUI 与网页面板共用同一个 daemon，不做两套数据与两套状态。
- **Server Core 优先**：面向没有桌面环境的 Windows 服务器设计，键盘操作、快捷键与文档同样完整。
- **开放与可审计**：源码托管在 GitHub，以 Apache-2.0 许可发布，欢迎提交 Issue 与 PR。

### 技术组成

- **Node.js + TypeScript**：核心服务端与管理逻辑
- **neo-blessed**：终端界面（TUI）
- **Node.js SEA**：单文件可执行程序（exe）分发
- **GitHub Releases**：发布与历史版本归档

### 维护者与许可

- **作者**：mmm、OrangeArc655743、OrangeArtc0915
- **组织**：CraftDock-MCSERVER
- **许可**：Apache-2.0（完整文本见主仓库 `src/LICENSE`）
- **官网源码**：[CraftDock-MCSERVER/craftdock-mcserver.github.io](https://github.com/CraftDock-MCSERVER/craftdock-mcserver.github.io)

### 本站（官网）用到的开源项目

- [Astro](https://astro.build/) —— 站点框架
- [Mizuki](https://github.com/matsuzaka-yuki/mizuki) —— 站点主题（基于 [Fuwari](https://github.com/saicaca/fuwari)）
- [Svelte](https://svelte.dev/) / [Tailwind CSS](https://tailwindcss.com/) —— 前端组件与样式
- [Iconify](https://iconify.design/) —— 图标
- [Expressive Code](https://expressive-code.com/) —— 代码块渲染
- [Pagefind](https://pagefind.app/) —— 站内搜索
- [JetBrains Mono](https://www.jetbrains.com/lp/mono/) —— 等宽字体
