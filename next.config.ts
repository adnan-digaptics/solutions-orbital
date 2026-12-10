import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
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

export default nextConfig;
