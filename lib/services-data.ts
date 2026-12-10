export type VisualKind =
  | 'dashboard'
  | 'mobile'
  | 'architecture'
  | 'chat'
  | 'workflow'
  | 'commerce'
  | 'code'
  | 'cloud'
  | 'design'
  | 'support';

export interface ServiceItem {
  slug: string;
  icon: string;
  title: string;
  tag: string;
  category: 'Core Services' | 'Specialized Services';
  description: string;
  intro: string;
  challenges: readonly { t: string; d: string }[];
  capabilities: readonly { t: string; d: string }[];
  deliverables: readonly string[];
  technologies: readonly string[];
  benefits: readonly string[];
  outcome: string;
  visual: VisualKind;
  faqs: readonly { q: string; a: string }[];
  related: readonly string[];
}

export const services: readonly ServiceItem[] = [
  {
    slug: 'custom-software-development',
    icon: 'code',
    title: 'Custom Software Development',
    tag: '01 / CORE',
    category: 'Core Services',
    description:
      'Purpose-built software that fits the way your business actually works, instead of forcing your team to adapt to off-the-shelf tools.',
    intro:
      'When spreadsheets, generic tools and patched-together systems start slowing your team down, custom software is the cleaner answer. We design and build applications around your processes, your data and your growth plans, and we hand over code you fully own.',
    challenges: [
      { t: 'Tools that do not fit', d: 'Off-the-shelf software forces workarounds, duplicate entry and manual checks.' },
      { t: 'Scattered data', d: 'Information lives in spreadsheets, chats and separate apps, so nobody sees the full picture.' },
      { t: 'Systems that cannot grow', d: 'What worked for ten users becomes slow, fragile and costly at a hundred.' },
    ],
    capabilities: [
      { t: 'Requirements & architecture', d: 'Workshops, user flows and a technical design agreed before development begins.' },
      { t: 'Full-stack engineering', d: 'Responsive front ends, secure APIs and well-structured databases.' },
      { t: 'Integrations', d: 'Connections to accounting, payment, courier, WhatsApp and government systems.' },
      { t: 'Quality assurance', d: 'Test plans, staging reviews and release checklists on every milestone.' },
    ],
    deliverables: ['Product requirements & technical design', 'Working application on a staging link', 'Admin panel with role-based access', 'Source code, documentation and handover'],
    technologies: ['Next.js', 'React', 'Node.js', 'Laravel', 'PostgreSQL', 'Docker'],
    benefits: ['Software shaped around your workflow', 'Full ownership of code and data', 'A codebase your next developer can understand'],
    outcome: 'Replace workarounds with one dependable system your team actually wants to use.',
    visual: 'code',
    faqs: [
      { q: 'How long does a custom software project take?', a: 'A focused first release usually takes 8 to 16 weeks. We confirm a timeline after discovery, once the scope is clear.' },
      { q: 'Do we own the source code?', a: 'Yes. On delivery you receive the repository, documentation and deployment details.' },
    ],
    related: ['enterprise-software-development', 'api-development-integration', 'software-maintenance-support'],
  },
  {
    slug: 'web-development',
    icon: 'globe',
    title: 'Web Development',
    tag: '02 / CORE',
    category: 'Core Services',
    description:
      'Fast, secure and search-friendly websites and web applications, from corporate sites to customer portals.',
    intro:
      'Your website is often the first thing a customer or investor sees. We build web experiences that load quickly, read clearly on a phone and connect straight into your sales and operations tools.',
    challenges: [
      { t: 'Slow, dated websites', d: 'Heavy pages and outdated layouts cost enquiries and credibility.' },
      { t: 'Poor mobile experience', d: 'Most visitors in Pakistan arrive on a phone, often on a mobile connection.' },
      { t: 'No link to the business', d: 'Enquiries arrive by email and get lost instead of reaching a tracked pipeline.' },
    ],
    capabilities: [
      { t: 'Corporate & marketing sites', d: 'Clear structure, strong content hierarchy and technical SEO built in.' },
      { t: 'Web applications & portals', d: 'Dashboards, client areas and booking tools with secure sign-in.' },
      { t: 'Performance engineering', d: 'Image optimisation, caching and Core Web Vitals tuning.' },
      { t: 'CMS & content tools', d: 'Editors your team can use without calling a developer.' },
    ],
    deliverables: ['Responsive design for every screen size', 'Optimised, accessible front end', 'CMS or admin area for content', 'Analytics and enquiry tracking set-up'],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'WordPress', 'Node.js'],
    benefits: ['Faster pages and better search visibility', 'A site that works well on mobile first', 'Enquiries routed to your CRM'],
    outcome: 'A website that builds trust quickly and turns visitors into qualified conversations.',
    visual: 'dashboard',
    faqs: [
      { q: 'Will the website be easy for our team to update?', a: 'Yes. We set up a content system suited to your team and provide a short walkthrough on handover.' },
      { q: 'Do you handle hosting and domains?', a: 'We can deploy on the cloud provider you prefer and manage domains, SSL and backups as part of a support plan.' },
    ],
    related: ['nextjs-development', 'ui-ux-product-design', 'digital-marketing'],
  },
  {
    slug: 'mobile-app-development',
    icon: 'mobile',
    title: 'Mobile App Development',
    tag: '03 / CORE',
    category: 'Core Services',
    description:
      'iOS and Android applications that feel native, work reliably on real-world networks and scale with your user base.',
    intro:
      'We build mobile apps for customer-facing products and for field teams. From the first prototype to store release, we focus on smooth interaction, dependable offline behaviour and secure data handling.',
    challenges: [
      { t: 'Two platforms, one budget', d: 'Separate iOS and Android builds double cost and slow down updates.' },
      { t: 'Unreliable connectivity', d: 'Apps that break on weak networks frustrate users and field staff.' },
      { t: 'Store and release friction', d: 'Review rules, signing and versioning slow down teams new to mobile.' },
    ],
    capabilities: [
      { t: 'Cross-platform apps', d: 'One shared codebase for iOS and Android where it makes sense.' },
      { t: 'Offline-first design', d: 'Local storage and background sync for patchy connections.' },
      { t: 'Push & in-app messaging', d: 'Notifications, deep links and onboarding flows.' },
      { t: 'Backend & admin', d: 'APIs and web dashboards that manage the app’s data.' },
    ],
    deliverables: ['Clickable prototype and UI kit', 'iOS and Android builds', 'App Store and Play Store submission support', 'Admin dashboard and API'],
    technologies: ['React Native', 'Flutter', 'Node.js', 'Firebase', 'PostgreSQL', 'REST APIs'],
    benefits: ['Single codebase, lower running cost', 'Reliable on mobile networks', 'Release process handled for you'],
    outcome: 'A polished mobile product that customers and staff use daily.',
    visual: 'mobile',
    faqs: [
      { q: 'Native or cross-platform?', a: 'For most business apps, cross-platform gives the best balance of cost and quality. We recommend native only when device features demand it.' },
      { q: 'Can you improve an existing app?', a: 'Yes. We start with a code and UX review, then agree on fixes and new features.' },
    ],
    related: ['saas-development', 'ui-ux-product-design', 'api-development-integration'],
  },
  {
    slug: 'enterprise-software-development',
    icon: 'layers',
    title: 'Enterprise Software Development',
    tag: '04 / CORE',
    category: 'Core Services',
    description:
      'Secure, scalable systems for larger organisations: multi-branch operations, approvals, audit trails and reporting.',
    intro:
      'Larger organisations need software that handles many users, many branches and strict controls. We build enterprise platforms with clear architecture, role-based access and the audit visibility management expects.',
    challenges: [
      { t: 'Disconnected departments', d: 'Finance, sales and operations each run their own tools and numbers.' },
      { t: 'Weak controls', d: 'Approvals happen over chat, and nobody can trace who changed what.' },
      { t: 'Ageing core systems', d: 'Legacy applications are hard to change and risky to replace.' },
    ],
    capabilities: [
      { t: 'Modular architecture', d: 'Services designed to evolve one part at a time.' },
      { t: 'Access & audit', d: 'Role-based permissions, approval chains and activity logs.' },
      { t: 'Legacy modernisation', d: 'Phased migration from older systems without stopping operations.' },
      { t: 'Reporting layer', d: 'Management dashboards drawn from one trusted source of data.' },
    ],
    deliverables: ['Architecture and security design', 'Role and approval model', 'Phased delivery roadmap', 'Management dashboards and exports'],
    technologies: ['Node.js', 'Laravel', 'PostgreSQL', 'Docker', 'AWS', 'Microsoft Azure'],
    benefits: ['One version of the truth', 'Traceable approvals and changes', 'Modernisation without downtime'],
    outcome: 'Gain control and visibility across departments, branches and approval chains.',
    visual: 'architecture',
    faqs: [
      { q: 'Can you work alongside our internal IT team?', a: 'Yes. We often embed with in-house teams, following your standards and review process.' },
      { q: 'How do you handle security requirements?', a: 'We design with least-privilege access, encrypted data and documented deployment practices, and adapt to your policies.' },
    ],
    related: ['crm-erp-development', 'cloud-devops', 'it-consulting'],
  },
  {
    slug: 'saas-development',
    icon: 'cloud',
    title: 'SaaS Development',
    tag: '05 / CORE',
    category: 'Core Services',
    description:
      'From MVP to multi-tenant platform: subscription billing, onboarding and analytics for software products you want to sell.',
    intro:
      'Building a SaaS product is different from building an internal tool. It needs multi-tenant architecture, billing, onboarding and the ability to ship improvements safely. We help founders and companies get a first version live and then grow it.',
    challenges: [
      { t: 'Scope that keeps growing', d: 'Without a clear MVP, launch dates slip and budgets stretch.' },
      { t: 'Multi-tenant complexity', d: 'Data isolation, plans and permissions are hard to retrofit.' },
      { t: 'Billing and retention', d: 'Subscriptions, invoices and usage limits need careful design.' },
    ],
    capabilities: [
      { t: 'MVP definition', d: 'Prioritised feature set and a realistic launch plan.' },
      { t: 'Multi-tenant architecture', d: 'Tenant-aware data, roles and plan-based features.' },
      { t: 'Billing & subscriptions', d: 'Plans, trials, invoicing and payment-provider integration.' },
      { t: 'Product analytics', d: 'Usage tracking that shows what customers actually use.' },
    ],
    deliverables: ['MVP scope and roadmap', 'Multi-tenant application', 'Billing and plan management', 'Analytics and admin console'],
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
    benefits: ['Faster path to first paying customers', 'Architecture ready for growth', 'Clear view of product usage'],
    outcome: 'Launch a SaaS product on a foundation that can carry real customers.',
    visual: 'dashboard',
    faqs: [
      { q: 'Can you help us define the MVP?', a: 'Yes. We run a short scoping phase to separate must-have features from later releases.' },
      { q: 'Which payment gateways can be integrated?', a: 'We integrate the gateways that fit your market and customers, including international providers and local options where an API is available.' },
    ],
    related: ['mobile-app-development', 'cloud-devops', 'ui-ux-product-design'],
  },
  {
    slug: 'ai-machine-learning',
    icon: 'brain',
    title: 'AI & Machine Learning',
    tag: '06 / CORE',
    category: 'Core Services',
    description:
      'Practical AI for real business tasks: document processing, knowledge search, forecasting and intelligent assistants.',
    intro:
      'We focus on AI that earns its place in your operations. That means picking a specific task, measuring a baseline, building with safeguards, and keeping a human in the loop where it matters.',
    challenges: [
      { t: 'Unclear starting point', d: 'Many teams do not know which processes are worth automating with AI.' },
      { t: 'Data privacy concerns', d: 'Sensitive documents and customer data cannot be sent anywhere.' },
      { t: 'Unreliable answers', d: 'Generic models guess when they should cite sources or escalate.' },
    ],
    capabilities: [
      { t: 'Use-case assessment', d: 'We rank opportunities by value, risk and data readiness.' },
      { t: 'Knowledge assistants', d: 'Retrieval-based assistants that answer from your documents and cite them.' },
      { t: 'Document intelligence', d: 'Extraction from invoices, forms and contracts.' },
      { t: 'Prediction & analysis', d: 'Forecasting and classification models on your own data.' },
    ],
    deliverables: ['AI opportunity assessment', 'Working pilot with success metrics', 'Access controls and review workflow', 'Monitoring and improvement plan'],
    technologies: ['Python', 'OpenAI', 'PostgreSQL', 'Vector search', 'FastAPI', 'Microsoft Azure'],
    benefits: ['Less manual repetition', 'Answers grounded in your documents', 'Pilots measured before scaling'],
    outcome: 'Reduce repetitive work and make company knowledge instantly accessible.',
    visual: 'chat',
    faqs: [
      { q: 'Is our data safe?', a: 'We design with strict access boundaries, choose deployment options that suit your data policy, and avoid sending sensitive data where it is not required.' },
      { q: 'Where should we start?', a: 'Start with one repetitive, well-defined workflow such as support triage or document search, and measure the result.' },
    ],
    related: ['ai-agents-chatbots', 'business-process-automation', 'n8n-automation'],
  },
  {
    slug: 'business-process-automation',
    icon: 'workflow',
    title: 'Business Process Automation',
    tag: '07 / CORE',
    category: 'Core Services',
    description:
      'Connect your tools and remove manual handoffs, so leads, orders, approvals and reports move without chasing.',
    intro:
      'Most businesses lose hours every week copying data between tools. We map the process, decide what should be automated, and build reliable workflows with alerts, retries and clear ownership.',
    challenges: [
      { t: 'Manual handoffs', d: 'Staff re-enter the same data across forms, sheets and chats.' },
      { t: 'Slow follow-up', d: 'Leads and requests wait because nobody is notified in time.' },
      { t: 'No visibility', d: 'Managers cannot see where a request is stuck.' },
    ],
    capabilities: [
      { t: 'Process mapping', d: 'Current-state flow, bottlenecks and a prioritised automation list.' },
      { t: 'Workflow build', d: 'Triggers, approvals, notifications and scheduled jobs.' },
      { t: 'Messaging channels', d: 'WhatsApp, email and SMS steps inside the workflow.' },
      { t: 'Monitoring', d: 'Error alerts and run history so nothing fails silently.' },
    ],
    deliverables: ['Process map and automation plan', 'Production workflows with error handling', 'Notification and approval rules', 'Run history and alerting'],
    technologies: ['n8n', 'Make', 'Node.js', 'REST APIs', 'WhatsApp Business API', 'PostgreSQL'],
    benefits: ['Hours saved every week', 'Faster response to leads and customers', 'Visible, auditable processes'],
    outcome: 'Create a consistent, trackable process across teams without extra headcount.',
    visual: 'workflow',
    faqs: [
      { q: 'Which tools can you connect?', a: 'Anything with an API or webhook, including CRMs, accounting tools, forms, spreadsheets, WhatsApp and email.' },
      { q: 'What happens if a workflow fails?', a: 'We build retries and alerts in, so failures notify the right person instead of disappearing.' },
    ],
    related: ['n8n-automation', 'gohighlevel-crm', 'api-development-integration'],
  },
  {
    slug: 'crm-erp-development',
    icon: 'data',
    title: 'CRM & ERP Development',
    tag: '08 / CORE',
    category: 'Core Services',
    description:
      'Sales pipelines, inventory, billing, HR and finance in one system designed around how your company operates.',
    intro:
      'A good CRM or ERP gives management a daily, reliable view of the business. We build and customise systems for sales, stock, purchasing, invoicing and reporting, or integrate with the platforms you already use.',
    challenges: [
      { t: 'Inventory mismatches', d: 'Stock numbers differ between branches, sheets and the accounts team.' },
      { t: 'Leads going cold', d: 'No single pipeline means follow-ups depend on memory.' },
      { t: 'Late, manual reporting', d: 'Month-end numbers take days to compile.' },
    ],
    capabilities: [
      { t: 'Sales & CRM', d: 'Lead capture, pipelines, quotes and follow-up reminders.' },
      { t: 'Inventory & purchasing', d: 'Multi-warehouse stock, suppliers and purchase orders.' },
      { t: 'Billing & POS', d: 'Invoices, receipts and branch-level sales tracking.' },
      { t: 'HR & finance modules', d: 'Attendance, payroll inputs and ledger reporting.' },
    ],
    deliverables: ['Module-by-module system design', 'Role-based access and approvals', 'Data migration from sheets or old tools', 'Live dashboards and printable reports'],
    technologies: ['Laravel', 'Node.js', 'PostgreSQL', 'React', 'Docker', 'AWS'],
    benefits: ['Real-time stock and sales visibility', 'Consistent follow-up on every lead', 'Reports ready in minutes'],
    outcome: 'Run daily operations from one reliable source of truth.',
    visual: 'dashboard',
    faqs: [
      { q: 'Custom build or an existing ERP?', a: 'We assess both. If an existing platform fits, we customise and integrate it; if not, we build only what you need.' },
      { q: 'Can you migrate our existing data?', a: 'Yes. We clean and import data from spreadsheets and older systems, then validate it with your team.' },
    ],
    related: ['enterprise-software-development', 'gohighlevel-crm', 'business-process-automation'],
  },
  {
    slug: 'ecommerce-development',
    icon: 'shop',
    title: 'E-commerce Development',
    tag: '09 / CORE',
    category: 'Core Services',
    description:
      'Online stores that load fast, convert well and stay in sync with your stock, payments and couriers.',
    intro:
      'Selling online in Pakistan means handling cash on delivery, multiple couriers and customers who buy from their phones. We build storefronts and back-office tools that handle these realities smoothly.',
    challenges: [
      { t: 'Abandoned carts', d: 'Slow pages and long checkouts lose buyers at the last step.' },
      { t: 'Stock out of sync', d: 'Online and in-store inventory drift apart.' },
      { t: 'Manual order handling', d: 'Staff copy orders to couriers and chase status updates.' },
    ],
    capabilities: [
      { t: 'Storefront build', d: 'Product pages, search, filters and a streamlined checkout.' },
      { t: 'Payments & COD', d: 'Card, wallet and cash-on-delivery flows.' },
      { t: 'Courier & inventory sync', d: 'Automatic dispatch updates and stock levels.' },
      { t: 'Customer messaging', d: 'Order confirmations and updates over WhatsApp or SMS.' },
    ],
    deliverables: ['Responsive storefront', 'Payment and shipping integrations', 'Inventory and order management', 'Customer notification flows'],
    technologies: ['Shopify', 'WooCommerce', 'Next.js', 'Node.js', 'PostgreSQL', 'REST APIs'],
    benefits: ['Smoother checkout on mobile', 'Accurate stock across channels', 'Less manual order handling'],
    outcome: 'Sell more with fewer manual steps between order and delivery.',
    visual: 'commerce',
    faqs: [
      { q: 'Shopify or a custom store?', a: 'Shopify suits most catalogues and teams. We recommend custom builds when you need unusual pricing, workflows or integrations.' },
      { q: 'Can you integrate local couriers?', a: 'Yes, wherever the courier offers an API or a reliable bulk-booking method.' },
    ],
    related: ['shopify-development', 'crm-erp-development', 'digital-marketing'],
  },
  {
    slug: 'cloud-devops',
    icon: 'server',
    title: 'Cloud & DevOps',
    tag: '10 / CORE',
    category: 'Core Services',
    description:
      'Reliable hosting, automated deployments, monitoring and backups so your software stays fast and available.',
    intro:
      'Good software still fails on poor infrastructure. We set up cloud environments, automate releases and add the monitoring and backups that keep systems running and recoverable.',
    challenges: [
      { t: 'Risky manual deployments', d: 'Releases depend on one person and break at the worst moment.' },
      { t: 'Unplanned downtime', d: 'Nobody knows a system is down until customers complain.' },
      { t: 'Rising cloud bills', d: 'Over-provisioned servers and unclear usage inflate cost.' },
    ],
    capabilities: [
      { t: 'Cloud architecture', d: 'Environments on AWS or Azure sized to your workload.' },
      { t: 'CI/CD pipelines', d: 'Automated testing and repeatable releases.' },
      { t: 'Containers', d: 'Docker-based deployments that behave the same everywhere.' },
      { t: 'Observability & backups', d: 'Monitoring, alerts and tested restore procedures.' },
    ],
    deliverables: ['Cloud environment and network design', 'Automated build and deploy pipeline', 'Monitoring dashboards and alerts', 'Backup and recovery runbook'],
    technologies: ['AWS', 'Microsoft Azure', 'Docker', 'GitHub Actions', 'Nginx', 'Linux'],
    benefits: ['Safer, faster releases', 'Earlier warning of problems', 'Controlled cloud spend'],
    outcome: 'Keep applications available, recoverable and cost-aware.',
    visual: 'cloud',
    faqs: [
      { q: 'Can you take over our current hosting?', a: 'Yes. We audit what you have, document it, and migrate in stages to avoid downtime.' },
      { q: 'Do you provide 24/7 monitoring?', a: 'We set up automated monitoring and alerts, and can agree a support plan with response times that match your needs.' },
    ],
    related: ['software-maintenance-support', 'enterprise-software-development', 'it-consulting'],
  },
  {
    slug: 'api-development-integration',
    icon: 'layers',
    title: 'API Development & Integration',
    tag: '11 / CORE',
    category: 'Core Services',
    description:
      'Well-documented APIs and dependable integrations that let your systems, partners and apps exchange data safely.',
    intro:
      'Integrations are where many projects quietly fail. We design clean APIs and build connectors with validation, retries and logging, so data stays consistent between the systems you depend on.',
    challenges: [
      { t: 'Duplicate data entry', d: 'Teams re-key information between systems.' },
      { t: 'Fragile connectors', d: 'Scripts break when a vendor changes a field.' },
      { t: 'No documentation', d: 'Nobody remembers how systems talk to each other.' },
    ],
    capabilities: [
      { t: 'API design', d: 'REST or GraphQL APIs with clear contracts and versioning.' },
      { t: 'Third-party integration', d: 'Payments, couriers, accounting, CRM and messaging platforms.' },
      { t: 'Webhooks & queues', d: 'Event-driven flows with retries and dead-letter handling.' },
      { t: 'Security & docs', d: 'Token-based authentication and OpenAPI documentation.' },
    ],
    deliverables: ['API specification', 'Secure, tested endpoints', 'Integration connectors with logging', 'Developer documentation'],
    technologies: ['Node.js', 'TypeScript', 'REST APIs', 'GraphQL', 'PostgreSQL', 'Redis'],
    benefits: ['One consistent data flow', 'Integrations that survive vendor changes', 'Clear documentation for future developers'],
    outcome: 'Make your systems work together instead of side by side.',
    visual: 'architecture',
    faqs: [
      { q: 'Can you integrate systems without an API?', a: 'Sometimes. We look at file exchange, database-level access or controlled automation, and tell you the trade-offs.' },
      { q: 'Will you document the API?', a: 'Yes. Every API we deliver comes with documentation your team or partners can follow.' },
    ],
    related: ['business-process-automation', 'custom-software-development', 'n8n-automation'],
  },
  {
    slug: 'ui-ux-product-design',
    icon: 'design',
    title: 'UI/UX & Product Design',
    tag: '12 / CORE',
    category: 'Core Services',
    description:
      'Research-led interface design and design systems that make complex products simple to use.',
    intro:
      'Good design reduces training time, support requests and abandoned sign-ups. We start with users and workflows, prototype early, and deliver design systems your developers can implement faithfully.',
    challenges: [
      { t: 'Confusing interfaces', d: 'Users cannot find features, so support tickets rise.' },
      { t: 'Inconsistent look', d: 'Each screen is designed differently, which weakens trust.' },
      { t: 'Design-to-code gaps', d: 'What ships does not match what was approved.' },
    ],
    capabilities: [
      { t: 'User research', d: 'Interviews, task analysis and journey mapping.' },
      { t: 'Wireframes & prototypes', d: 'Clickable flows tested before development.' },
      { t: 'Visual design', d: 'Brand-aligned interfaces with strong hierarchy.' },
      { t: 'Design systems', d: 'Tokens, components and usage guidelines.' },
    ],
    deliverables: ['User flows and wireframes', 'High-fidelity screens', 'Interactive prototype', 'Component library and design tokens'],
    technologies: ['Figma', 'Design tokens', 'Tailwind CSS', 'React', 'Storybook', 'Accessibility (WCAG)'],
    benefits: ['Fewer usability problems after launch', 'Consistent brand across products', 'Faster developer handoff'],
    outcome: 'Products that people understand within minutes, not weeks.',
    visual: 'design',
    faqs: [
      { q: 'Do you design for Urdu or right-to-left layouts?', a: 'Yes. We plan typography and layout for bilingual and right-to-left interfaces from the start.' },
      { q: 'Can you work from our existing brand?', a: 'Yes. We extend your brand into a usable interface system or help refine it if it needs work.' },
    ],
    related: ['web-development', 'mobile-app-development', 'saas-development'],
  },
  {
    slug: 'it-consulting',
    icon: 'briefcase',
    title: 'IT Consulting',
    tag: '13 / CORE',
    category: 'Core Services',
    description:
      'Independent technical advice on architecture, vendor choices, modernisation and digital strategy.',
    intro:
      'Sometimes you need a clear technical opinion before committing budget. We review your systems, identify risks and opportunities, and give you a practical roadmap you can execute with us or anyone else.',
    challenges: [
      { t: 'Too many options', d: 'Choosing between build, buy or integrate is hard without experience.' },
      { t: 'Hidden technical debt', d: 'Old decisions quietly slow every new feature.' },
      { t: 'No technology roadmap', d: 'Spending is reactive rather than planned.' },
    ],
    capabilities: [
      { t: 'Technology audit', d: 'Review of code, infrastructure, security and process.' },
      { t: 'Architecture advice', d: 'Design reviews and build-versus-buy analysis.' },
      { t: 'Roadmap planning', d: 'Prioritised, costed initiatives over 6 to 18 months.' },
      { t: 'Vendor evaluation', d: 'Neutral comparison of platforms and suppliers.' },
    ],
    deliverables: ['Audit findings report', 'Risk and priority matrix', 'Target architecture', 'Phased roadmap with estimates'],
    technologies: ['Architecture reviews', 'Security assessment', 'Cloud strategy', 'Data modelling', 'Vendor analysis', 'Cost modelling'],
    benefits: ['Decisions backed by evidence', 'Risks found before they cost money', 'A plan any team can follow'],
    outcome: 'Make technology decisions with clarity and a plan behind them.',
    visual: 'support',
    faqs: [
      { q: 'Do we have to hire you for development afterwards?', a: 'No. The roadmap is yours to use with any team.' },
      { q: 'How long does an audit take?', a: 'Most audits take two to four weeks depending on the size of the system.' },
    ],
    related: ['enterprise-software-development', 'cloud-devops', 'custom-software-development'],
  },
  {
    slug: 'digital-marketing',
    icon: 'growth',
    title: 'Digital Marketing',
    tag: '14 / CORE',
    category: 'Core Services',
    description:
      'Technical SEO, landing pages, paid campaigns and lifecycle messaging that connect directly to your pipeline.',
    intro:
      'We treat marketing as part of your system, not an add-on. Tracking, landing pages and follow-up automation are set up together, so you can see which activity produces real enquiries.',
    challenges: [
      { t: 'Traffic without leads', d: 'Visitors arrive but there is no clear path to enquire.' },
      { t: 'Unclear attribution', d: 'You cannot tell which channel brings customers.' },
      { t: 'Slow follow-up', d: 'Enquiries wait hours for a reply.' },
    ],
    capabilities: [
      { t: 'Technical SEO', d: 'Site structure, speed, schema and content planning.' },
      { t: 'Landing pages', d: 'Fast pages built for a single, measurable goal.' },
      { t: 'Paid campaigns', d: 'Search and social campaigns with conversion tracking.' },
      { t: 'Lifecycle automation', d: 'Email and WhatsApp sequences tied to your CRM.' },
    ],
    deliverables: ['Tracking and analytics set-up', 'SEO audit and action plan', 'Landing pages and campaigns', 'Monthly performance reporting'],
    technologies: ['Google Analytics', 'Search Console', 'Meta Ads', 'GoHighLevel', 'Next.js', 'n8n'],
    benefits: ['Measurable cost per enquiry', 'Faster response to new leads', 'One view of marketing and sales'],
    outcome: 'Turn visibility into a measurable, repeatable stream of qualified leads.',
    visual: 'dashboard',
    faqs: [
      { q: 'Do you guarantee rankings?', a: 'No one can honestly guarantee rankings. We commit to the work, transparent reporting and measurable improvements.' },
      { q: 'Can marketing connect to our CRM?', a: 'Yes. Leads from forms, ads and WhatsApp can flow into your CRM with source tracking.' },
    ],
    related: ['gohighlevel-crm', 'web-development', 'business-process-automation'],
  },
  {
    slug: 'software-maintenance-support',
    icon: 'server',
    title: 'Software Maintenance & Support',
    tag: '15 / CORE',
    category: 'Core Services',
    description:
      'Ongoing care for live systems: bug fixes, security updates, performance tuning and steady feature improvements.',
    intro:
      'Software needs attention after launch. We take responsibility for updates, monitoring and fixes, so your team can rely on the system and keep improving it at a sensible pace.',
    challenges: [
      { t: 'Nobody owns the system', d: 'The original developer has moved on and issues pile up.' },
      { t: 'Security and update risk', d: 'Outdated packages and servers become easy targets.' },
      { t: 'Slow, unplanned changes', d: 'Small requests take weeks without a process.' },
    ],
    capabilities: [
      { t: 'Bug fixing & support', d: 'A clear channel and response targets for issues.' },
      { t: 'Security & updates', d: 'Regular patching of frameworks, packages and servers.' },
      { t: 'Performance tuning', d: 'Database and front-end optimisation over time.' },
      { t: 'Monthly improvement hours', d: 'A reserved block for enhancements.' },
    ],
    deliverables: ['System health review', 'Support plan with response targets', 'Scheduled updates and backups', 'Monthly activity report'],
    technologies: ['Monitoring', 'Automated backups', 'Dependency audits', 'CI/CD', 'Logging', 'Incident response'],
    benefits: ['A named team looking after your system', 'Fewer surprise outages', 'Predictable monthly cost'],
    outcome: 'Keep your software secure, stable and improving long after launch.',
    visual: 'support',
    faqs: [
      { q: 'Can you support software you did not build?', a: 'Yes. We begin with a code and infrastructure review, then agree a support plan.' },
      { q: 'What are the response times?', a: 'Response targets are agreed in the support plan based on how critical the system is.' },
    ],
    related: ['cloud-devops', 'custom-software-development', 'it-consulting'],
  },
  {
    slug: 'nextjs-development',
    icon: 'code',
    title: 'Next.js Development',
    tag: 'S1 / SPECIALIZED',
    category: 'Specialized Services',
    description:
      'High-performance Next.js websites and applications with server rendering, SEO and a modern developer experience.',
    intro:
      'Next.js is our primary framework for production web work. We use it for marketing sites, portals and SaaS front ends where speed, search visibility and maintainability all matter.',
    challenges: [
      { t: 'Slow single-page apps', d: 'Client-only rendering hurts load time and search visibility.' },
      { t: 'Hard-to-maintain code', d: 'Unstructured projects become expensive to change.' },
      { t: 'SEO and performance gaps', d: 'Pages miss metadata, structured data and fast loading.' },
    ],
    capabilities: [
      { t: 'App Router architecture', d: 'Server and client components used where each fits.' },
      { t: 'SEO & metadata', d: 'Sitemaps, schema, social previews and clean URLs.' },
      { t: 'API routes & backends', d: 'Server-side logic, forms and integrations.' },
      { t: 'Deployment', d: 'Docker or platform deployments with preview environments.' },
    ],
    deliverables: ['Production-ready Next.js application', 'TypeScript codebase with linting', 'Performance and SEO baseline', 'Deployment pipeline'],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Docker'],
    benefits: ['Excellent loading performance', 'Strong technical SEO', 'Maintainable, typed code'],
    outcome: 'Modern, fast web applications built to rank and built to last.',
    visual: 'code',
    faqs: [
      { q: 'Can you migrate our existing site to Next.js?', a: 'Yes. We migrate in phases, keeping URLs and SEO value intact.' },
      { q: 'Which CMS works well with Next.js?', a: 'We work with headless CMS options and WordPress as a content source, depending on your team.' },
    ],
    related: ['react-development', 'web-development', 'saas-development'],
  },
  {
    slug: 'react-development',
    icon: 'code',
    title: 'React Development',
    tag: 'S2 / SPECIALIZED',
    category: 'Specialized Services',
    description:
      'Interactive dashboards, component libraries and complex front ends built with React and TypeScript.',
    intro:
      'For data-heavy dashboards and rich interfaces, React gives teams a reliable, well-supported foundation. We build components that are reusable, tested and accessible.',
    challenges: [
      { t: 'Tangled front-end code', d: 'Duplicated components make every change risky.' },
      { t: 'Slow dashboards', d: 'Large tables and charts lag on ordinary laptops.' },
      { t: 'Inconsistent UI', d: 'Different pages behave differently.' },
    ],
    capabilities: [
      { t: 'Component libraries', d: 'Reusable, documented building blocks.' },
      { t: 'State & data handling', d: 'Predictable data fetching, caching and forms.' },
      { t: 'Data visualisation', d: 'Charts and tables that stay responsive.' },
      { t: 'Testing & accessibility', d: 'Unit tests and keyboard and screen-reader support.' },
    ],
    deliverables: ['React application or component library', 'Typed components with documentation', 'Automated tests', 'Accessibility review'],
    technologies: ['React', 'TypeScript', 'Redux Toolkit', 'TanStack Query', 'Storybook', 'Vite'],
    benefits: ['Faster feature delivery', 'Consistent interface', 'Easier long-term maintenance'],
    outcome: 'A clean, scalable front end your team can extend with confidence.',
    visual: 'design',
    faqs: [
      { q: 'Can you join an existing React team?', a: 'Yes. We follow your conventions and review process.' },
      { q: 'Do you build with TypeScript?', a: 'By default. It catches errors early and makes code easier to maintain.' },
    ],
    related: ['nextjs-development', 'ui-ux-product-design', 'saas-development'],
  },
  {
    slug: 'wordpress-development',
    icon: 'globe',
    title: 'WordPress Development',
    tag: 'S3 / SPECIALIZED',
    category: 'Specialized Services',
    description:
      'Custom WordPress themes, plugins and WooCommerce stores that are secure, quick and easy for your team to manage.',
    intro:
      'WordPress remains a practical choice for content-led businesses. We build lean custom themes and plugins instead of heavy page-builder stacks, and harden sites against common issues.',
    challenges: [
      { t: 'Slow, bloated themes', d: 'Page-builder sites load slowly and are hard to maintain.' },
      { t: 'Security exposure', d: 'Outdated plugins are a common entry point for attacks.' },
      { t: 'Hard-to-edit content', d: 'Editors fear breaking layouts.' },
    ],
    capabilities: [
      { t: 'Custom themes', d: 'Lightweight, accessible and design-faithful.' },
      { t: 'Plugin development', d: 'Business-specific features without plugin overload.' },
      { t: 'WooCommerce', d: 'Product, checkout and order management.' },
      { t: 'Security & speed', d: 'Hardening, caching and managed updates.' },
    ],
    deliverables: ['Custom theme', 'Content editing guide', 'Security and backup configuration', 'Performance tuning'],
    technologies: ['WordPress', 'PHP', 'WooCommerce', 'ACF', 'MySQL', 'Cloudflare'],
    benefits: ['Editable by non-developers', 'Faster than template builds', 'Secure and maintained'],
    outcome: 'A manageable WordPress site that is fast, secure and genuinely yours.',
    visual: 'design',
    faqs: [
      { q: 'Can you redesign our current WordPress site?', a: 'Yes. We keep your content and URLs where possible and rebuild the design and performance layer.' },
      { q: 'Do you offer WordPress maintenance?', a: 'Yes, through our support plans, including updates, backups and monitoring.' },
    ],
    related: ['web-development', 'ecommerce-development', 'digital-marketing'],
  },
  {
    slug: 'shopify-development',
    icon: 'shop',
    title: 'Shopify Development',
    tag: 'S4 / SPECIALIZED',
    category: 'Specialized Services',
    description:
      'Custom Shopify themes, apps and integrations for brands that want a store that sells and scales.',
    intro:
      'We help brands launch and improve Shopify stores, from theme customisation to custom apps and back-office integrations with inventory, couriers and accounting.',
    challenges: [
      { t: 'Generic themes', d: 'Stores look like everyone else and convert poorly.' },
      { t: 'Manual back office', d: 'Orders, stock and courier booking are handled by hand.' },
      { t: 'App overload', d: 'Too many paid apps slow the store and increase cost.' },
    ],
    capabilities: [
      { t: 'Theme development', d: 'Custom Liquid themes tuned for mobile conversion.' },
      { t: 'Custom apps', d: 'Features that stock apps do not cover.' },
      { t: 'Integrations', d: 'Couriers, accounting, ERP and WhatsApp notifications.' },
      { t: 'Store optimisation', d: 'Speed, search and checkout improvements.' },
    ],
    deliverables: ['Custom theme or theme upgrade', 'Integrations and automation', 'Speed and conversion audit', 'Staff training'],
    technologies: ['Shopify', 'Liquid', 'Node.js', 'GraphQL', 'n8n', 'Klaviyo'],
    benefits: ['Distinct brand presentation', 'Less manual order handling', 'Lower app subscription cost'],
    outcome: 'A Shopify store that matches your brand and runs with less manual effort.',
    visual: 'commerce',
    faqs: [
      { q: 'Can you migrate us to Shopify?', a: 'Yes. We move products, customers and content, and set up redirects to protect search traffic.' },
      { q: 'Do you build custom Shopify apps?', a: 'Yes, when an existing app does not fit your workflow.' },
    ],
    related: ['ecommerce-development', 'business-process-automation', 'digital-marketing'],
  },
  {
    slug: 'n8n-automation',
    icon: 'workflow',
    title: 'n8n Automation',
    tag: 'S5 / SPECIALIZED',
    category: 'Specialized Services',
    description:
      'Self-hosted n8n workflows that connect CRMs, forms, WhatsApp, spreadsheets and AI under your control.',
    intro:
      'n8n gives you flexible, self-hostable automation without per-task pricing. We design, host and maintain workflows that are documented, monitored and easy for your team to follow.',
    challenges: [
      { t: 'Per-task pricing', d: 'Hosted automation tools get expensive as volume grows.' },
      { t: 'Workflows nobody understands', d: 'Undocumented flows break when staff change.' },
      { t: 'Data control', d: 'Sensitive data should stay on infrastructure you choose.' },
    ],
    capabilities: [
      { t: 'Workflow design', d: 'Clear, modular flows with naming and notes.' },
      { t: 'Self-hosting', d: 'Docker deployment with backups and updates.' },
      { t: 'AI steps', d: 'Classification, summarisation and extraction inside workflows.' },
      { t: 'Error handling', d: 'Retries, alerts and execution logs.' },
    ],
    deliverables: ['Hosted n8n instance', 'Documented production workflows', 'Alerting and backup set-up', 'Team handover session'],
    technologies: ['n8n', 'Docker', 'PostgreSQL', 'REST APIs', 'OpenAI', 'WhatsApp Business API'],
    benefits: ['Predictable automation cost', 'Data stays under your control', 'Workflows your team can follow'],
    outcome: 'Reliable, affordable automation you control and understand.',
    visual: 'workflow',
    faqs: [
      { q: 'Why n8n instead of Zapier or Make?', a: 'n8n can be self-hosted, supports custom code and avoids per-task pricing, which suits higher-volume or sensitive workflows.' },
      { q: 'Can you migrate our Zapier or Make flows?', a: 'Yes. We rebuild them in n8n with better error handling.' },
    ],
    related: ['business-process-automation', 'ai-agents-chatbots', 'api-development-integration'],
  },
  {
    slug: 'gohighlevel-crm',
    icon: 'data',
    title: 'GoHighLevel CRM',
    tag: 'S6 / SPECIALIZED',
    category: 'Specialized Services',
    description:
      'GoHighLevel set-up, pipelines, funnels and automations for agencies and service businesses.',
    intro:
      'GoHighLevel can combine CRM, funnels, calendars and messaging in one platform. We configure it around your sales process and add the custom automation that makes it work in practice.',
    challenges: [
      { t: 'Messy set-up', d: 'Default configurations leave pipelines and tags unclear.' },
      { t: 'Missed follow-ups', d: 'Leads are not contacted quickly or consistently.' },
      { t: 'Disconnected tools', d: 'Forms, calendars and ads do not feed one pipeline.' },
    ],
    capabilities: [
      { t: 'Pipeline design', d: 'Stages, tags and ownership that match your process.' },
      { t: 'Funnels & forms', d: 'Landing pages, booking flows and lead capture.' },
      { t: 'Automation', d: 'Sequences across SMS, email and WhatsApp where available.' },
      { t: 'Reporting', d: 'Dashboards for lead sources and conversion.' },
    ],
    deliverables: ['Configured sub-account', 'Pipelines, forms and calendars', 'Follow-up automations', 'Team training and documentation'],
    technologies: ['GoHighLevel', 'Webhooks', 'Zapier', 'n8n', 'Google Calendar', 'Stripe'],
    benefits: ['Faster lead response', 'One view of the pipeline', 'Fewer tools to pay for'],
    outcome: 'A CRM that your sales team uses daily and managers can trust.',
    visual: 'workflow',
    faqs: [
      { q: 'Do you work with agencies?', a: 'Yes. We configure and support accounts for agencies and their clients.' },
      { q: 'Can GoHighLevel connect to our other systems?', a: 'Yes, through webhooks and API integrations, which we build when needed.' },
    ],
    related: ['crm-erp-development', 'business-process-automation', 'digital-marketing'],
  },
  {
    slug: 'ai-agents-chatbots',
    icon: 'brain',
    title: 'AI Agents & Chatbots',
    tag: 'S7 / SPECIALIZED',
    category: 'Specialized Services',
    description:
      'Customer-facing and internal assistants that answer from your content, qualify leads and hand over to humans.',
    intro:
      'A useful assistant knows what it can answer and when to pass to a person. We build chatbots and agents for websites, WhatsApp and internal teams, grounded in your own documents and connected to your systems.',
    challenges: [
      { t: 'Repetitive questions', d: 'Support and sales teams answer the same queries daily.' },
      { t: 'After-hours silence', d: 'Enquiries wait until the next working day.' },
      { t: 'Chatbots that guess', d: 'Generic bots give wrong answers and damage trust.' },
    ],
    capabilities: [
      { t: 'Knowledge-grounded answers', d: 'Responses based on your documents, with sources.' },
      { t: 'Lead qualification', d: 'Questions, routing and CRM entry.' },
      { t: 'Channel integration', d: 'Website chat and WhatsApp Business.' },
      { t: 'Human handover', d: 'Escalation with full conversation context.' },
    ],
    deliverables: ['Assistant with defined scope and tone', 'Knowledge base ingestion', 'CRM and channel integration', 'Conversation analytics and review'],
    technologies: ['OpenAI', 'Python', 'WhatsApp Business API', 'n8n', 'PostgreSQL', 'Vector search'],
    benefits: ['Instant first response', 'Consistent, source-based answers', 'Staff time for complex cases'],
    outcome: 'Respond faster and more consistently without adding support headcount.',
    visual: 'chat',
    faqs: [
      { q: 'Can the assistant speak Urdu and English?', a: 'Yes. We design for the languages your customers use and test them with real examples.' },
      { q: 'How do you stop wrong answers?', a: 'We ground answers in your content, set clear boundaries, and add escalation when confidence is low.' },
    ],
    related: ['ai-machine-learning', 'n8n-automation', 'gohighlevel-crm'],
  },
];

export const serviceCategories = [
  { name: 'Core Services', summary: 'End-to-end software, product and infrastructure engineering.' },
  { name: 'Specialized Services', summary: 'Focused expertise in frameworks, platforms and automation tools.' },
] as const;
