/**
 * 文档区（`src/content/docs/` 内容集合）在官网里的共用定义与工具。
 *
 * - 文档正文 = `src/content/docs/**`（Astro 内容集合 `docs`）
 * - 页面路由 = `/docs/<slug>/`（由 `src/pages/docs/[...slug].astro` 生成）
 * - 章节划分与顺序 = 下面的 `DOC_SECTIONS`，各页用 frontmatter 的 `section` 字段归属章节
 */
import { url } from "../utils/url-utils";

export interface DocSection {
	id: string;
	title: string;
	/** 一句话说明，用在文档首页的章节标题下 */
	desc: string;
}

export const DOC_SECTIONS: DocSection[] = [
	{
		id: "start",
		title: "入门",
		desc: "CraftDock 是什么、能做什么，以及从下载到开服的完整流程。",
	},
	{
		id: "usage",
		title: "使用",
		desc: "网页面板与 TUI 的常用操作与快捷键。",
	},
	{
		id: "reference",
		title: "参考",
		desc: "系统要求、默认端口与常见问题。",
	},
];

/** 文档页 slug：`xxx.md` → `xxx`，`index.md` → 空字符串 */
export function docSlug(id: string): string {
	return id.replace(/\.mdx?$/i, "").replace(/(^|\/)index$/, "");
}

/** 拼一个文档页地址（带上部署 base）；`slug` 留空即文档首页，`hash` 传 `#xxx` */
export function docsUrl(slug = "", hash = ""): string {
	return `${url(slug ? `/docs/${slug}/` : "/docs/")}${hash}`;
}

/** 章节定义（找不到时返回 undefined） */
export function docSection(id: string): DocSection | undefined {
	return DOC_SECTIONS.find((section) => section.id === id);
}
