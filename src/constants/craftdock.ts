/**
 * CraftDock 官网的站点级真实信息（单一出处）。
 *
 * 取值来源：
 * - 版本号、文件名、许可：CraftDock 仓库 README / Releases / LICENSE
 * - 站点与仓库地址：CraftDock-MCSERVER GitHub 组织
 */
export const CRAFTDOCK = {
	/** 程序名 / 站点名 */
	name: "CraftDock",
	/** 简称，用于导航标题与徽标 */
	shortName: "CraftDock",
	/** 当前版本号 */
	version: "2.0.0",
	versionDisplay: "v2.0.0",
	/** 作者 */
	author: "mmm",
	/** 版权与维护者（见 LICENSE） */
	authors: "mmm、OrangeArc655743、OrangeArtc0915",
	/** 许可摘要 */
	license: "Apache-2.0",
	/** 一句话简介（官网首页、侧栏与页脚共用） */
	tagline: "终端里的 Minecraft 服务端管理器",
	/** 站点描述，用于 meta description */
	description:
		"CraftDock 是面向 Windows Server Core 的 Minecraft 服务端管理器：单文件 exe，TUI 与网页面板共用同一个 daemon，支持 8 种服务端核心、Modrinth / CurseForge / Spigot 资源安装、Java 运行时、备份与内网穿透。",
	/** 站点根地址（不带结尾斜杠） */
	site: "https://craftdock-mcserver.github.io",
	/** 主程序仓库 */
	github: "https://github.com/CraftDock-MCSERVER/craftdock",
	/** 组织主页 */
	org: "https://github.com/CraftDock-MCSERVER",
	/** 官网源码仓库 */
	siteSource:
		"https://github.com/CraftDock-MCSERVER/craftdock-mcserver.github.io",
	/** GitHub Issues */
	githubIssuesUrl:
		"https://github.com/CraftDock-MCSERVER/craftdock/issues",
	/** GitHub Releases */
	githubReleasesUrl:
		"https://github.com/CraftDock-MCSERVER/craftdock/releases",
	/** 最新版 Release（固定跳转） */
	latestReleaseUrl:
		"https://github.com/CraftDock-MCSERVER/craftdock/releases/latest",
	/** 仓库内许可正文 */
	licenseUrl:
		"https://github.com/CraftDock-MCSERVER/craftdock/blob/main/src/LICENSE",
	/** 发行包文件名 */
	zipName: "craftdock-windows-amd64-v2.0.0.7z",
	/** 目标平台 */
	platform: "Windows 10 / 11 / Server 2016+ (x64)",
} as const;
