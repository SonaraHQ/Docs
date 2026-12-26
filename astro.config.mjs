import starlightLinksValidator from "starlight-links-validator";
import { defineConfig } from "astro/config";
import { light, dark } from "./src/styles/code-themes.mjs";
import starlight from "@astrojs/starlight";

export default defineConfig({
	site: "https://docs.sonarahq.dev",
	trailingSlash: "never",
	integrations: [
		starlight({
			title: "SonaraHQ docs",
			description: "How to set up and use SonaLink, SonaraSrc, SonaLyrics, SonaPlayer, Sonara-API, SonaMeta and SonaPanel.",
			head: [
				{ tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.webp" } },
				{ tag: "meta", attrs: { property: "og:image", content: "https://docs.sonarahq.dev/social.webp" } },
				{ tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
				{ tag: "meta", attrs: { property: "og:image:height", content: "630" } }
			],
			routeMiddleware: "./src/route-data.ts",
			customCss: ["tokens", "layout", "content", "home"].map(name => `./src/styles/${name}.css`),
			social: [{ icon: "github", label: "GitHub", href: "https://github.com/SonaraHQ" }],
			editLink: { baseUrl: "https://github.com/SonaraHQ/docs/edit/main/" },
			plugins: [starlightLinksValidator()],
			expressiveCode: {
				themes: [dark, light],
				useStarlightUiThemeColors: true,
				defaultProps: { overridesByLang: { "bash,http,txt": { frame: "none" } } },
				styleOverrides: {
					borderRadius: "0.75rem",
					borderColor: "var(--line)",
					codeFontSize: "0.875rem",
					codeLineHeight: "1.7",
					codePaddingBlock: "1.25rem",
					codePaddingInline: "1.5rem",
					frames: { frameBoxShadowCssValue: "none" }
				}
			},
			sidebar: [
				{ label: "Setup", items: ["index", "get-started", "from-lavalink"] },
				{ label: "Server", items: ["sonalink", "sonaplayer"] },
				{
					label: "SonaraSrc",
					items: ["sonarasrc/install", "sonarasrc/sources", "sonarasrc/spotify", "sonarasrc/lyrics", "sonarasrc/mirroring", "sonarasrc/troubleshooting"]
				},
				{ label: "SonaLyrics", items: ["sonalyrics/install", "sonalyrics/api"] },
				{ label: "Sonara-API", items: ["sonara-api/install", "sonara-api/settings", "sonara-api/routes"] },
				{ label: "Optional", items: ["sonapanel", "sonameta"] },
				{ label: "Project", items: ["contribute", "credits"] }
			]
		})
	]
});
