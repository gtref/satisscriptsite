// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'SatisScript',
			favicon: '/favicon.ico',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/SatisCorprperation/SatisScript' }],
			sidebar: [
				{
					label: 'Tutorial',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Getting Started', slug: 'guides/example' },
						{ label: 'Installation', slug: 'guides/installation' },
						{
							label: 'Language-guide',
							slug: 'guides/language-guide',
						},
						{label: 'Interpreter-architecture', slug: 'guides/interpreter-architecture'},
						{label: 'Vscode-extention', slug: 'guides/vscode-extention'},
						{label: 'Contributing', slug: 'guides/contributing-docs'},
						{label: 'license', slug: 'guides/licence-docs'},
						{label: 'Thank-you', slug: 'guides/thank-you'},
						
					],
				},
				{
					label: 'Examples',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});
