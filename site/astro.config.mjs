// Tellframe's documentation, for https://alenjosesr.github.io/tellframe/.
// .github/workflows/docs.yml builds and publishes it.
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightLinksValidator from 'starlight-links-validator';

const repo = 'https://github.com/alenjosesr/tellframe';
const description = 'Tell your AI agent a topic, get a finished Short or Reel.';

export default defineConfig({
	site: 'https://alenjosesr.github.io',
	base: '/tellframe',
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'Tellframe',
			description,
			// The title is written next to the logo, so the logo itself is decorative.
			logo: { src: './src/assets/logo.svg', alt: '' },
			favicon: '/favicon.svg',
			social: [{ icon: 'github', label: 'GitHub', href: repo }],
			editLink: { baseUrl: `${repo}/edit/main/site/` },
			lastUpdated: false,
			credits: false,
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			customCss: [
				'@fontsource/inter/latin-400.css',
				'@fontsource/inter/latin-500.css',
				'@fontsource/inter/latin-600.css',
				'@fontsource/archivo/latin-700.css',
				'@fontsource/archivo/latin-800.css',
				'@fontsource/jetbrains-mono/latin-400.css',
				'@fontsource/jetbrains-mono/latin-500.css',
				'./src/styles/theme.css',
			],
			head: [
				{ tag: 'meta', attrs: { property: 'og:image', content: `${repo.replace('github.com', 'raw.githubusercontent.com')}/main/docs/images/social-preview.png` } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1280' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '640' } },
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: `Tellframe: ${description}` } },
				{ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
			],
			expressiveCode: {
				themes: ['github-dark', 'github-light'],
				styleOverrides: {
					borderRadius: '10px',
					borderColor: 'var(--mg-rule)',
					codeFontFamily: "'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace",
					uiFontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif",
					codeBackground: 'var(--mg-code-bg)',
					frames: {
						editorTabBarBackground: 'var(--mg-surface-2)',
						editorActiveTabBackground: 'var(--mg-code-bg)',
						editorActiveTabIndicatorTopColor: 'var(--mg-accent)',
						terminalBackground: 'var(--mg-code-bg)',
						terminalTitlebarBackground: 'var(--mg-surface-2)',
						terminalTitlebarBorderBottomColor: 'var(--mg-rule)',
						frameBoxShadowCssValue: 'none',
					},
				},
			},
			plugins: [starlightLinksValidator({ errorOnInvalidHashes: true, errorOnLocalLinks: true })],
			sidebar: [
				{ label: 'Start here', items: [{ label: 'What Tellframe is', link: '/' }, { label: 'Your first video', slug: 'first-video' }] },
				{ label: 'Make it yours', items: [{ label: 'Voice and music', slug: 'voice-and-music' }, { label: 'Your own brand', slug: 'your-brand' }] },
				{ label: 'Help', items: [{ label: 'Set up your AI tool', slug: 'ai-tools' }, { label: 'Fix a problem', slug: 'troubleshooting' }] },
			],
		}),
	],
});
