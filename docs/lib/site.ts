const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://ui.xingxingmofashu.com";

const pathPrefix =
  process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || "";

export const siteUrl = `${siteOrigin}${pathPrefix}`;
export const siteName = "@xingxingmofashu/ui";
export const siteDescription =
  "Liquid Glass components for React and Vue built on UI SDK behaviors, with Tailwind CSS 4 and Tailwind Variants.";
export const siteDescriptionZh =
  "@xingxingmofashu/ui 是一套建立在 UI SDK 行为层之上的 React 与 Vue Liquid Glass 组件库，使用 Tailwind CSS 4 与 Tailwind Variants 构建。";
export const githubUrl = "https://github.com/xingxingmofashu/ui";
export const npmUrl = "https://www.npmjs.com/package/@xingxingmofashu/ui";

export function absoluteUrl(path = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export const ogImage = {
  url: absoluteUrl("/og.png"),
  width: 1200,
  height: 630,
  type: "image/png",
  alt: `${siteName} — Between black and white, glass finds its light.`,
};
