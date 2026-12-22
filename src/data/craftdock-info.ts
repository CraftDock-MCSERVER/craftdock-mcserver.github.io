import { CRAFTDOCK } from "../constants/craftdock";

export const craftdock = CRAFTDOCK;

/** 下载链接：一律指向 GitHub Releases，不猜具体 tag */
export const releaseLinks = {
	githubLatest: CRAFTDOCK.latestReleaseUrl,
	allReleases: CRAFTDOCK.githubReleasesUrl,
} as const;

/** 系统要求 */
export const systemRequirements = [
	{
		label: "操作系统",
		value: "Windows 10 / 11，或 Windows Server 2016 及以上（含 Server Core），x64",
	},
	{
		label: "运行时",
		value: "无需安装 —— Node.js 运行时、frpc、数据库与网页面板资源已内嵌在单文件 exe 中",
	},
	{
		label: "网络",
		value: "首次创建实例时需联网下载服务端核心与 Java，其余功能可离线使用",
	},
	{
		label: "网页面板",
		value: "默认监听 24444 端口（可在设置中修改），访问需要 daemon key",
	},
	{
		label: "内网穿透",
		value: "需要自备 Sakura / OpenFrp / ChmlFrp 的账号与令牌",
	},
] as const;

/** 发布包内容 */
export const packageContents = [
	{
		name: "craftdock.exe",
		desc: "主程序：TUI 与网页面板共用同一个 daemon，Node.js SEA 单文件可执行程序",
	},
	{
		name: "start-craftdock.bat",
		desc: "启动脚本，会顺手把窗口调整为 120 × 36",
	},
	{
		name: "内置组件",
		desc: "frpc 客户端（Sakura / OpenFrp / ChmlFrp）、terminal 数据库、网页面板静态资源",
	},
	{
		name: "data\\ / logs\\",
		desc: "运行数据与日志，首次运行时生成，不会被打包进发布产物",
	},
] as const;

/** 真实界面截图（public/brand/screenshots） */
export const screenshots = [
	{ file: "panel-dark.png", alt: "CraftDock 网页面板（深色主题）实例列表" },
	{ file: "panel-light.png", alt: "CraftDock 网页面板（浅色主题）实例列表" },
	{ file: "tui.png", alt: "CraftDock TUI 总览（120 × 36 终端）" },
	{ file: "panel-console.png", alt: "CraftDock 实例详情与终端" },
] as const;
