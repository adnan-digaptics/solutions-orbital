import type { NextConfig } from 'next';

/*
 * GITHUB_PAGES=true builds a static export for
 * https://adnan-digaptics.github.io/solutions-orbital/ (see .github/workflows/pages.yml).
 * Otherwise the site builds as a normal Next.js server app.
 */
const isPages = process.env.GITHUB_PAGES === 'true';
const repoBase = '/solutions-orbital';

const serverConfig: NextConfig = {
  output: 'standalone',
  async redirects() {
    return [
      { source: '/insights', destination: '/blog', permanent: true },
      { source: '/insights/:slug', destination: '/blog/:slug', permanent: true },
      { source: '/work', destination: '/portfolio', permanent: true },
      // Legacy service slugs
      { source: '/services/ai-solutions', destination: '/services/ai-machine-learning', permanent: true },
      { source: '/services/business-automation', destination: '/services/business-process-automation', permanent: true },
      { source: '/services/business-software', destination: '/services/crm-erp-development', permanent: true },
      { source: '/services/cloud-it', destination: '/services/cloud-devops', permanent: true },
      { source: '/services/data-analytics', destination: '/services/enterprise-software-development', permanent: true },
      { source: '/services/design-branding', destination: '/services/ui-ux-product-design', permanent: true },
      { source: '/services/digital-growth', destination: '/services/digital-marketing', permanent: true },    ];
  },
};

const pagesConfig: NextConfig = {
  output: 'export',
  basePath: repoBase,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: repoBase },
};

export default isPages ? pagesConfig : serverConfig;
