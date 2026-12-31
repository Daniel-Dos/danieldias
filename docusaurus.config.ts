import type { PrismTheme } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

/* Warm brass / parchment syntax palette */
const steampunkPrism: PrismTheme = {
  plain: { color: '#e6d3b3', backgroundColor: '#120b06' },
  styles: [
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: '#7f6a4c', fontStyle: 'italic' } },
    { types: ['punctuation'], style: { color: '#b9a07d' } },
    { types: ['property', 'tag', 'constant', 'symbol', 'deleted'], style: { color: '#d97757' } },
    { types: ['boolean', 'number'], style: { color: '#e8912b' } },
    { types: ['selector', 'attr-name', 'char', 'builtin', 'inserted'], style: { color: '#a8c78f' } },
    { types: ['string'], style: { color: '#b9cf98' } },
    { types: ['operator', 'entity', 'url'], style: { color: '#c2a479' } },
    { types: ['atrule', 'attr-value', 'keyword'], style: { color: '#f0cd7a' } },
    { types: ['function', 'class-name'], style: { color: '#e9c97f' } },
    { types: ['regex', 'important', 'variable'], style: { color: '#d8a63f' } },
  ],
};

const config: Config = {
  title: 'Daniel Dias',
  tagline: 'Java · Go · Rust · Distributed Systems · Open Source',
  favicon: 'img/favicon.ico',

  url: 'https://daniel-dos.github.io',
  baseUrl: '/danieldias/',

  organizationName: 'daniel-dos',
  projectName: 'danieldias',
  trailingSlash: false,

  future: {
    v4: true,
  },

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  /* =======================
     MERMAID (OFICIAL)
     ======================= */
  themes: ['@docusaurus/theme-mermaid'],

  markdown: {
    mermaid: true,
  },

  /* ── Google Fonts + SEO loaded via <head> tags ── */
  headTags: [
    // Habilita indexação e previews grandes (Google Imagens / redes sociais).
    {
      tagName: 'meta',
      attributes: {
        name: 'robots',
        content: 'index, follow, max-image-preview:large, max-snippet:-1',
      },
    },
    // Verificação do Google Search Console (defina GOOGLE_SITE_VERIFICATION no CI).
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? [
          {
            tagName: 'meta',
            attributes: {
              name: 'google-site-verification',
              content: process.env.GOOGLE_SITE_VERIFICATION,
            },
          },
        ]
      : []),
    {
      tagName: 'link',
      attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Lora:wght@400;600;700&family=Nunito:wght@400;700;800&family=Fira+Code:wght@400;500&display=swap',
      },
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/daniel-dos/danieldias/tree/main/',
        },
        blog: {
          exclude: ['**/texto-referencia/**'],
          showReadingTime: true,
          blogSidebarCount: 50,
          feedOptions: { type: ['rss', 'atom'], xslt: true },
          editUrl: 'https://github.com/daniel-dos/danieldias/tree/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        sitemap: {
          lastmod: 'date',
          ignorePatterns: ['**/markdown-page*'],
        },
        theme: {
          customCss: ['./src/css/custom.css'],
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-blog',
      {
        id: 'blog-rust',
        routeBasePath: 'blog-rust',
        blogTitle: 'Blog-Rust',
        blogDescription: 'Artigos sobre linguagem Rust e ecossistema',
        path: './blog-rust',
        exclude: ['**/linkedin/**', '**/refencia/**'],
        authorsMapPath: '../blog/authors.yml',
        tags: '../blog/tags.yml',
        blogSidebarCount: 'ALL',
        blogSidebarTitle: 'All posts',
        postsPerPage: 10,
        showReadingTime: true,
        feedOptions: { type: ['rss', 'atom'], xslt: true },
        editUrl: 'https://github.com/daniel-dos/danieldias/tree/main/',
        onInlineTags: 'warn',
        onInlineAuthors: 'warn',
        onUntruncatedBlogPosts: 'warn',
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.jpg',

    mermaid: {
      theme: {
        light: 'default',
        dark: 'dark',
      },
    },

    navbar: {
      title: 'Daniel Dias',
      logo: { alt: 'Daniel Dias Logo', src: 'img/logo.svg' },
      items: [
        { to: '/blog', label: 'Blog', position: 'left' },
        { to: '/blog-rust', label: 'Blog-Rust', position: 'left' },
        { type: 'doc', docId: 'about-me', label: 'About', position: 'left' },
        { type: 'doc', docId: 'my-lectures', label: 'Palestras', position: 'left' },
        { type: 'doc', docId: 'books-ive-read', label: 'Livros', position: 'left' },
        { href: 'https://github.com/daniel-dos', label: 'GitHub', position: 'right' },
      ],
      hideOnScroll: false,
      style: 'dark',
    },

    footer: {
      style: 'dark',
      copyright: `© ${new Date().getFullYear()} Daniel Dias`,
    },

    prism: {
      theme: steampunkPrism,
      darkTheme: steampunkPrism,
      additionalLanguages: [
        'java',
        'rust',
        'go',
        'bash',
        'toml',
        'yaml',
        'json',
        'protobuf',
        'docker',
        'properties'
      ],
    },

    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;