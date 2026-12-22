import type {
	AnnouncementConfig,
	CommentConfig,
	ExpressiveCodeConfig,
	FooterConfig,
	FullscreenWallpaperConfig,
	LicenseConfig,
	MusicPlayerConfig,
	NavBarConfig,
	ProfileConfig,
	SakuraConfig,
	SidebarLayoutConfig,
	SiteConfig,
} from "./types/config";
import { CRAFTDOCK } from "./constants/craftdock";
import { LinkPreset } from "./types/config";

// 移除i18n导入以避免循环依赖

// 定义站点语言
const SITE_LANG = "zh_CN";

export const siteConfig: SiteConfig = {
	title: "CraftDock",
	subtitle: CRAFTDOCK.tagline,

	keywords: [
		"CraftDock",
		"Minecraft",
		"Minecraft 服务端",
		"Windows Server Core",
		"服务器管理器",
		"TUI",
	],

	lang: SITE_LANG,

	themeColor: {
		hue: 35, // 主题色的默认色相，范围从 0 到 360。
		fixed: false, // 对访问者隐藏主题色选择器
	},

	featurePages: {
		anime: false,
		diary: false,
		friends: false,
		projects: false,
		skills: false,
		timeline: false,
		albums: false,
	},

	navbarTitle: {
		text: "CraftDock",
	},

	bangumi: {
		userId: "your-bangumi-id",
	},

	anime: {
		mode: "local",
	},

	// 文章列表布局配置
	postListLayout: {
		defaultMode: "grid",
		allowSwitch: true,
	},

	banner: {
		enable: true,

		// 横幅壁纸（三张轮播）
		src: {
			desktop: [
				"/brand/wallpapers/1.jpg",
				"/brand/wallpapers/2.jpg",
				"/brand/wallpapers/3.jpg",
			],
			mobile: [
				"/brand/wallpapers/1.jpg",
				"/brand/wallpapers/2.jpg",
				"/brand/wallpapers/3.jpg",
			],
		},

		position: "center",

		carousel: {
			enable: true,
			interval: 3,
		},

		waves: {
			enable: true,
			performanceMode: true,
			mobileDisable: false,
		},

		imageApi: {
			enable: false,
			url: "http://domain.com/api_v2.php?format=text&count=4",
		},

		homeText: {
			enable: true,
			title: "CraftDock",

			subtitle: [
				CRAFTDOCK.tagline,
				"单文件 exe · 免装 Node.js · 可离线使用",
				"TUI 与网页面板同步 · 支持 8 种服务端核心",
			],
			typewriter: {
				enable: true,
				speed: 100,
				deleteSpeed: 50,
				pauseTime: 2000,
			},
		},

		credit: {
			enable: false,
			text: "Describe",
			url: "",
		},

		navbar: {
			transparentMode: "semifull",
		},
	},
	toc: {
		enable: true,
		depth: 3,
	},
	generateOgImages: false,
	// 不设置网站小图标（favicon），只保留页面里的作者头像
	favicon: [],

	// 字体配置
	font: {
		zenMaruGothic: {
			enable: true,
		},
		hanalei: {
			enable: false,
		},
	},
	showLastModified: true,
};

export const fullscreenWallpaperConfig: FullscreenWallpaperConfig = {
	enable: true,
	src: {
		desktop: [
			"/brand/wallpapers/1.jpg",
			"/brand/wallpapers/2.jpg",
			"/brand/wallpapers/3.jpg",
		],
		mobile: [
			"/brand/wallpapers/1.jpg",
			"/brand/wallpapers/2.jpg",
			"/brand/wallpapers/3.jpg",
		],
	},
	position: "center",
	carousel: {
		enable: true,
		interval: 3,
	},
	zIndex: -1,
	opacity: 0.8,
	blur: 1,
};

// 导航：主页 / 功能 / 文档 / 下载 / 关于
export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		{
			name: "功能",
			url: "/features/",
			icon: "material-symbols:dashboard-customize-outline-rounded",
		},
		{
			name: "文档",
			url: "/docs/",
			icon: "material-symbols:menu-book",
		},
		{
			name: "下载",
			url: "/download/",
			icon: "material-symbols:download",
		},
		{
			name: "关于",
			url: "/about/",
			icon: "material-symbols:info",
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "/brand/author-avatar.jpg",
	name: "mmm",
	bio: CRAFTDOCK.tagline,
	typewriter: {
		enable: false,
		speed: 80,
	},
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: CRAFTDOCK.github,
		},
		{
			name: "Releases",
			icon: "material-symbols:new-releases",
			url: CRAFTDOCK.githubReleasesUrl,
		},
		{
			name: "问题反馈",
			icon: "material-symbols:bug-report-rounded",
			url: CRAFTDOCK.githubIssuesUrl,
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: `CraftDock · ${CRAFTDOCK.license}`,
	url: CRAFTDOCK.licenseUrl,
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};

export const commentConfig: CommentConfig = {
	enable: false,
	twikoo: {
		envId: "https://twikoo.vercel.app",
		lang: "en",
	},
};

export const announcementConfig: AnnouncementConfig = {
	title: "CraftDock",
	content: `当前版本 ${CRAFTDOCK.versionDisplay}（${CRAFTDOCK.name}）：面向 Windows Server Core 的 Minecraft 服务端管理器。单文件 exe，免装 Node.js；TUI 与网页面板共用同一个 daemon，${CRAFTDOCK.license} 开源。`,
	closable: false,
	link: {
		enable: true,
		text: "前往下载",
		url: "/download/",
		external: false,
	},
	link2: {
		enable: true,
		text: "查看文档",
		url: "/docs/",
		external: false,
	},
	link3: {
		enable: true,
		text: "GitHub 仓库",
		url: CRAFTDOCK.github,
		external: true,
	},
};

export const musicPlayerConfig: MusicPlayerConfig = {
	enable: false,
	mode: "local",
};

export const footerConfig: FooterConfig = {
	enable: false,
};

/**
 * 侧边栏布局配置
 */
export const sidebarLayoutConfig: SidebarLayoutConfig = {
	enable: true,

	position: "left",

	components: [
		{
			type: "profile",
			enable: true,
			order: 1,
			position: "top",
			class: "onload-animation",
			animationDelay: 0,
		},
		{
			type: "announcement",
			enable: true,
			order: 2,
			position: "top",
			class: "onload-animation",
			animationDelay: 50,
		},
		{
			type: "categories",
			enable: false,
			order: 3,
			position: "sticky",
			class: "onload-animation",
			animationDelay: 150,
			responsive: {
				collapseThreshold: 5,
			},
		},
		{
			type: "tags",
			enable: false,
			order: 5,
			position: "sticky",
			class: "onload-animation",
			animationDelay: 250,
			responsive: {
				collapseThreshold: 20,
			},
		},
	],

	defaultAnimation: {
		enable: true,
		baseDelay: 0,
		increment: 50,
	},

	responsive: {
		breakpoints: {
			mobile: 768,
			tablet: 1024,
			desktop: 1280,
		},
		layout: {
			mobile: "sidebar",
			tablet: "sidebar",
			desktop: "sidebar",
		},
	},
};

export const sakuraConfig: SakuraConfig = {
	enable: false, // 默认关闭樱花特效
	sakuraNum: 21,
	limitTimes: -1,
	size: {
		min: 0.5,
		max: 1.1,
	},
	opacity: {
		min: 0.3,
		max: 0.9,
	},
	speed: {
		horizontal: {
			min: -1.7,
			max: -1.2,
		},
		vertical: {
			min: 1.5,
			max: 2.2,
		},
		rotation: 0.03,
		fadeSpeed: 0.03,
	},
	zIndex: 100,
};

// Pio 看板娘配置（官网使用 public/firefly-live2d/ 的 Live2D 加载器，这里保持关闭）
export const pioConfig: import("./types/config").PioConfig = {
	enable: false,
	models: ["live2d/firefly/FileReferences_Moc_0.model3.json"],
	position: "left",
	width: 280,
	height: 280,
	mode: "draggable",
	hiddenOnMobile: false,
	dialog: {
		welcome: "欢迎来到 CraftDock 官方网站",
		touch: [
			"呜……不要乱摸啦～",
			"再碰我就要生气啦！",
			"那里不可以碰哦～",
			"痒痒的，快住手啦！",
		],
		close: "QWQ 下次再见啦~",
		link: CRAFTDOCK.github,
	},
};

// 导出所有配置的统一接口
export const widgetConfigs = {
	profile: profileConfig,
	announcement: announcementConfig,
	music: musicPlayerConfig,
	layout: sidebarLayoutConfig,
	sakura: sakuraConfig,
	fullscreenWallpaper: fullscreenWallpaperConfig,
	pio: pioConfig,
} as const;

export const umamiConfig = {
	enabled: false,
	apiKey: import.meta.env.UMAMI_API_KEY || "api_xxxxxxxx",
	baseUrl: "https://api.umami.is",
	scripts: ``.trim(),
} as const;
