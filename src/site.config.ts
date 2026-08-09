/*
 * Site settings — the first file a theme user edits.
 * Change these values to update meta info, OGP, RSS, and footer labels.
 * Theme internals (src/components) reference this config instead of hardcoding.
 */
export const site = {
  /** Site name. Used for <title> templates, the logo, and the RSS title */
  name: 'singu9.github.io',
  /** Full site title when no per-page title is set (e.g. home page) */
  title: 'Singu9',
  /** Title template. %s is replaced with each page's title */
  titleTemplate: '%s — singu9',
  /** Default meta description. Can be overridden per page */
  description: 'The versatile Astro starter for blogs, portfolios, and landing pages.',
  /** Production URL (no trailing slash). Change to match your deploy target */
  url: 'https://singu9.github.io',
  /** Content language */
  locale: 'en',
  /** Default author. Can be overridden in post frontmatter */
  author: 'singu9',
  /**
   * Default OGP image (absolute URL or site-root-relative absolute path).
   * Leave undefined to skip emitting og:image when no image is available.
   */
  defaultOgImage: undefined as string | undefined,
  /** SNS handles. Leave empty to omit the matching tags */
  social: {
    twitter: '@astro',
    github: 'https://github.com/singu9/singu9.github.io',
  },
  /** Number of posts per page on the blog listing */
  postsPerPage: 6,
};

export type SiteConfig = typeof site;
