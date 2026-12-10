/* Brand marks from Simple Icons (https://simpleicons.org), CC0 1.0.
   Logos remain trademarks of their owners and are shown only to name the
   technologies we work with. The SVG files live in /public/logos and are
   cached by the browser, so they add nothing to each page's HTML. */

export type BrandLogo = { file: string; dark?: boolean };

export const brandLogos: Record<string, BrandLogo> = {
  "React": {
    "file": "react"
  },
  "Next.js": {
    "file": "nextdotjs",
    "dark": true
  },
  "TypeScript": {
    "file": "typescript"
  },
  "Tailwind CSS": {
    "file": "tailwind-css"
  },
  "Vue": {
    "file": "vuedotjs"
  },
  "Figma": {
    "file": "figma"
  },
  "Node.js": {
    "file": "nodedotjs"
  },
  "Laravel": {
    "file": "laravel"
  },
  "Python": {
    "file": "python"
  },
  "FastAPI": {
    "file": "fastapi"
  },
  "GraphQL": {
    "file": "graphql"
  },
  "React Native": {
    "file": "react"
  },
  "Flutter": {
    "file": "flutter"
  },
  "Firebase": {
    "file": "firebase"
  },
  "PostgreSQL": {
    "file": "postgresql"
  },
  "MongoDB": {
    "file": "mongodb"
  },
  "MySQL": {
    "file": "mysql"
  },
  "Redis": {
    "file": "redis"
  },
  "Docker": {
    "file": "docker"
  },
  "GitHub Actions": {
    "file": "github-actions"
  },
  "Nginx": {
    "file": "nginx"
  },
  "Linux": {
    "file": "linux"
  },
  "n8n": {
    "file": "n8n"
  },
  "Make": {
    "file": "make",
    "dark": true
  },
  "WhatsApp Business API": {
    "file": "whatsapp"
  },
  "WhatsApp": {
    "file": "whatsapp"
  },
  "LangChain": {
    "file": "langchain"
  },
  "WordPress": {
    "file": "wordpress"
  },
  "WooCommerce": {
    "file": "woocommerce"
  },
  "Shopify": {
    "file": "shopify"
  },
  "Stripe": {
    "file": "stripe"
  },
  "Vercel": {
    "file": "vercel",
    "dark": true
  },
  "Supabase": {
    "file": "supabase"
  },
  "Kotlin": {
    "file": "kotlin"
  },
  "Swift": {
    "file": "swift"
  },
  "Django": {
    "file": "django",
    "dark": true
  },
  "Angular": {
    "file": "angular",
    "dark": true
  },
  "PHP": {
    "file": "php"
  },
  "Git": {
    "file": "git"
  },
  "Prisma": {
    "file": "prisma"
  },
  "Expo": {
    "file": "expo",
    "dark": true
  },
  "Google Cloud": {
    "file": "google-cloud"
  },
  "Zapier": {
    "file": "zapier"
  },
  "HubSpot": {
    "file": "hubspot"
  },
  "Strapi": {
    "file": "strapi"
  },
  "Sanity": {
    "file": "sanity",
    "dark": true
  }
};

/* Brands not distributed by Simple Icons: shown as a monogram in brand colour. */
export const brandMonograms: Record<string, { label: string; hex: string }> = {
  AWS: { label: 'aws', hex: 'FF9900' },
  'Microsoft Azure': { label: 'Az', hex: '0078D4' },
  OpenAI: { label: 'AI', hex: '10A37F' },
  GoHighLevel: { label: 'GHL', hex: '188BF6' },
};
