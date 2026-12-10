export { services, serviceCategories } from './services-data';
export type { ServiceItem, VisualKind } from './services-data';

/* ---------------------------------------------------------------- Industries */

export interface IndustryItem {
  slug: string;
  title: string;
  icon: string;
  sectorCode: string;
  description: string;
  intro: string;
  challenges: readonly string[];
  solutions: readonly string[];
  relatedServices: readonly string[];
}

export const industries: readonly IndustryItem[] = [
  {
    slug: 'healthcare',
    title: 'Healthcare',
    icon: 'health',
    sectorCode: 'SECTOR 01',
    description: 'Appointment, queue and administrative systems for clinics, diagnostic labs and hospitals.',
    intro:
      'Clinics and hospitals lose time to paper registers, phone bookings and disconnected billing. We build patient-facing and administrative software that reduces waiting and gives managers clear numbers.',
    challenges: ['Long queues and double-booked appointments', 'Billing, lab and pharmacy records kept separately', 'Limited visibility for management'],
    solutions: ['Online appointment and queue booking', 'Patient and visit management portals', 'Billing, lab and pharmacy integration', 'Administrative dashboards and reports'],
    relatedServices: ['custom-software-development', 'mobile-app-development', 'crm-erp-development'],
  },
  {
    slug: 'real-estate',
    title: 'Real Estate',
    icon: 'building',
    sectorCode: 'SECTOR 02',
    description: 'Property portals, lead management and instalment tracking for developers and agencies.',
    intro:
      'Real-estate teams handle many leads, brokers and payment schedules at once. We help developers and agencies keep every enquiry, unit and instalment in one organised system.',
    challenges: ['Leads scattered across calls, WhatsApp and portals', 'Manual instalment and payment tracking', 'Slow response to investor enquiries'],
    solutions: ['Project and inventory portals', 'Lead CRM with broker management', 'Automated WhatsApp and SMS follow-ups', 'Client dashboards for instalments'],
    relatedServices: ['crm-erp-development', 'web-development', 'gohighlevel-crm'],
  },
  {
    slug: 'education',
    title: 'Education',
    icon: 'education',
    sectorCode: 'SECTOR 03',
    description: 'Admissions, student portals and fee management for schools, colleges and training providers.',
    intro:
      'Institutions manage admissions, attendance, fees and parent communication, often across disconnected tools. We build platforms that bring these together and keep families informed.',
    challenges: ['Admission enquiries handled by hand', 'Fee tracking across registers and spreadsheets', 'Parents not informed in time'],
    solutions: ['Admissions CRM and enquiry tracking', 'Student and parent portals', 'Fee and attendance management', 'Automated parent notifications'],
    relatedServices: ['web-development', 'crm-erp-development', 'business-process-automation'],
  },
  {
    slug: 'manufacturing',
    title: 'Manufacturing',
    icon: 'factory',
    sectorCode: 'SECTOR 04',
    description: 'Inventory, purchasing, production and dispatch visibility for factories and distributors.',
    intro:
      'Manufacturers need to know what is in stock, what is in production and what is ready to ship. We build systems that connect procurement, the shop floor and dispatch.',
    challenges: ['Raw material and finished-goods mismatches', 'Paper-based approvals and purchase orders', 'Little visibility into production status'],
    solutions: ['ERP with inventory and purchasing', 'Production and dispatch dashboards', 'Supplier and purchase-order workflows', 'Multi-level approval automation'],
    relatedServices: ['crm-erp-development', 'enterprise-software-development', 'business-process-automation'],
  },
  {
    slug: 'retail-ecommerce',
    title: 'Retail & E-commerce',
    icon: 'shop',
    sectorCode: 'SECTOR 05',
    description: 'Online stores, POS and multi-branch inventory synced with couriers and WhatsApp.',
    intro:
      'Retail brands sell across stores, websites and social channels. We connect these channels so stock, orders and customer messages stay consistent.',
    challenges: ['Stock out of sync across channels', 'Manual courier booking and tracking', 'Weak customer retention'],
    solutions: ['Shopify, WooCommerce and custom storefronts', 'POS and inventory integration', 'WhatsApp order notifications', 'Loyalty and re-engagement flows'],
    relatedServices: ['ecommerce-development', 'shopify-development', 'crm-erp-development'],
  },
  {
    slug: 'logistics',
    title: 'Logistics',
    icon: 'truck',
    sectorCode: 'SECTOR 06',
    description: 'Shipment tracking, fleet operations and customer notifications for logistics companies.',
    intro:
      'Logistics businesses depend on accurate, timely status information. We build tracking, dispatch and reporting tools that reduce phone calls and missed updates.',
    challenges: ['Customers calling for shipment status', 'Dispatch planned in spreadsheets', 'Limited proof-of-delivery records'],
    solutions: ['Shipment tracking portals', 'Dispatch and route planning tools', 'Driver and field mobile apps', 'Automated status notifications'],
    relatedServices: ['mobile-app-development', 'custom-software-development', 'api-development-integration'],
  },
  {
    slug: 'banking-finance',
    title: 'Banking & Finance',
    icon: 'bank',
    sectorCode: 'SECTOR 07',
    description: 'Secure customer portals, onboarding flows and reporting for finance and fintech teams.',
    intro:
      'Financial services need strong access control, clear audit trails and reliable integrations. We build secure portals and internal tools with these requirements at the centre.',
    challenges: ['Paper-heavy onboarding and approvals', 'Strict access and audit requirements', 'Fragmented reporting'],
    solutions: ['Digital onboarding and document workflows', 'Role-based internal platforms', 'Reporting and reconciliation dashboards', 'Secure API integrations'],
    relatedServices: ['enterprise-software-development', 'cloud-devops', 'api-development-integration'],
  },
  {
    slug: 'hospitality',
    title: 'Hospitality',
    icon: 'hotel',
    sectorCode: 'SECTOR 08',
    description: 'Booking, ordering and guest communication for hotels, restaurants and event venues.',
    intro:
      'Hospitality brands compete on guest experience. We build booking, ordering and communication tools that make reservations and service easier for guests and staff.',
    challenges: ['Bookings managed by phone and chat', 'No unified view of guests', 'Manual table, room and order coordination'],
    solutions: ['Online reservations and ordering', 'Guest CRM and loyalty tools', 'Staff dashboards and POS integration', 'WhatsApp confirmations and reminders'],
    relatedServices: ['web-development', 'mobile-app-development', 'business-process-automation'],
  },
  {
    slug: 'professional-services',
    title: 'Professional Services',
    icon: 'briefcase',
    sectorCode: 'SECTOR 09',
    description: 'Client portals, proposals, project tracking and billing for firms and consultancies.',
    intro:
      'Firms manage clients, documents, time and invoices across many tools. We bring onboarding, delivery tracking and billing into one clear workflow.',
    challenges: ['Client documents shared over email', 'Proposals and contracts created by hand', 'Little insight into utilisation and revenue'],
    solutions: ['Client portals and document rooms', 'CRM and pipeline management', 'Proposal and contract automation', 'Utilisation and revenue dashboards'],
    relatedServices: ['custom-software-development', 'business-process-automation', 'gohighlevel-crm'],
  },
  {
    slug: 'startups-smes',
    title: 'Startups & SMEs',
    icon: 'rocket',
    sectorCode: 'SECTOR 10',
    description: 'MVPs, internal tools and growth systems for young companies that need to move quickly.',
    intro:
      'Growing companies need to ship fast without building something they will regret. We help founders and owners prioritise, launch a first version and add structure as they grow.',
    challenges: ['Limited budget and a short runway', 'Unclear product scope', 'No in-house technical team'],
    solutions: ['MVP scoping and delivery', 'Internal tools and dashboards', 'Website, CRM and automation set-up', 'Flexible team extension'],
    relatedServices: ['saas-development', 'web-development', 'business-process-automation'],
  },
] as const;

/* ---------------------------------------------------------------- Technologies */

export const technologies = [
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Full-Stack' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Python', category: 'AI & Data' },
  { name: 'Laravel', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'OpenAI', category: 'AI' },
  { name: 'n8n', category: 'Automation' },
  { name: 'WordPress', category: 'CMS' },
  { name: 'Shopify', category: 'Commerce' },
  { name: 'Microsoft Azure', category: 'Cloud' },
] as const;

export const techGroups = [
  { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue', 'Figma'] },
  { name: 'Backend & APIs', items: ['Node.js', 'Laravel', 'Python', 'FastAPI', 'REST', 'GraphQL'] },
  { name: 'Mobile', items: ['React Native', 'Flutter', 'Firebase', 'Push notifications'] },
  { name: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Vector search'] },
  { name: 'Cloud & DevOps', items: ['AWS', 'Microsoft Azure', 'Docker', 'GitHub Actions', 'Nginx', 'Linux'] },
  { name: 'AI & Automation', items: ['OpenAI', 'n8n', 'Make', 'WhatsApp Business API', 'LangChain', 'GoHighLevel'] },
  { name: 'CMS & Commerce', items: ['WordPress', 'WooCommerce', 'Shopify', 'Headless CMS'] },
] as const;

/* ---------------------------------------------------------------- Process */

export const process = [
  {
    phase: 'PHASE 01',
    title: 'Discover',
    text: 'We learn your business goals, users, existing tools and constraints, then agree on scope, priorities and success measures.',
  },
  {
    phase: 'PHASE 02',
    title: 'Design',
    text: 'We define the architecture, data model and interface through wireframes and prototypes you can review before development.',
  },
  {
    phase: 'PHASE 03',
    title: 'Build',
    text: 'Engineers work in short sprints with staging links, weekly check-ins and testing on every milestone.',
  },
  {
    phase: 'PHASE 04',
    title: 'Launch & Support',
    text: 'We deploy with monitoring and documentation, train your team and continue with support and improvements.',
  },
] as const;

export const engagementModels = [
  {
    title: 'Fixed-scope project',
    text: 'Best for a clearly defined product or website. Agreed deliverables, milestones and timeline.',
    points: ['Written scope and milestones', 'Staged payments', 'Defined handover'],
  },
  {
    title: 'Dedicated team',
    text: 'A group of engineers and a designer working as an extension of your team on an ongoing roadmap.',
    points: ['Monthly commitment', 'Direct communication', 'Flexible priorities'],
  },
  {
    title: 'Support retainer',
    text: 'Ongoing maintenance, monitoring and improvements for systems that are already live.',
    points: ['Agreed response targets', 'Reserved improvement hours', 'Monthly reporting'],
  },
] as const;

/* ---------------------------------------------------------------- Solutions */

export const solutionBundles = [
  {
    slug: 'lead-to-revenue',
    tag: 'CRM / AUTOMATION',
    title: 'Lead-to-Revenue Pipeline',
    summary:
      'A website, CRM and WhatsApp workflow that captures every enquiry, routes it to the right person and tracks it through to a closed sale.',
    stack: ['Next.js', 'n8n', 'PostgreSQL', 'GoHighLevel'],
    outcomes: ['Instant enquiry routing', 'No manual spreadsheet entry', 'Source-to-sale tracking'],
    services: ['web-development', 'gohighlevel-crm', 'business-process-automation'],
    visual: 'workflow',
  },
  {
    slug: 'omnichannel-retail',
    tag: 'COMMERCE / ERP',
    title: 'Omnichannel Retail Core',
    summary:
      'Storefront, POS, inventory and courier integrations connected, so stock and orders stay accurate across every channel.',
    stack: ['Shopify', 'Node.js', 'Docker', 'AWS'],
    outcomes: ['Synchronised stock levels', 'Automated dispatch updates', 'Branch-level sales reports'],
    services: ['ecommerce-development', 'crm-erp-development', 'api-development-integration'],
    visual: 'commerce',
  },
  {
    slug: 'ai-knowledge-assistant',
    tag: 'AI / KNOWLEDGE',
    title: 'AI Knowledge Assistant',
    summary:
      'A private assistant that answers staff or customer questions from your policies, manuals and product documents, with sources and human escalation.',
    stack: ['Python', 'OpenAI', 'PostgreSQL', 'Microsoft Azure'],
    outcomes: ['Faster answers', 'Source-cited responses', 'Strict access boundaries'],
    services: ['ai-machine-learning', 'ai-agents-chatbots', 'n8n-automation'],
    visual: 'chat',
  },
  {
    slug: 'operations-dashboard',
    tag: 'DATA / REPORTING',
    title: 'Operations Dashboard',
    summary:
      'One reporting layer that pulls sales, stock and finance data into live management dashboards.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    outcomes: ['Daily management view', 'Reports in minutes', 'Single source of truth'],
    services: ['enterprise-software-development', 'crm-erp-development', 'cloud-devops'],
    visual: 'dashboard',
  },
  {
    slug: 'customer-mobile-app',
    tag: 'MOBILE / PRODUCT',
    title: 'Customer Mobile App',
    summary:
      'A branded iOS and Android app with sign-in, notifications and an admin dashboard for your team.',
    stack: ['React Native', 'Node.js', 'Firebase', 'PostgreSQL'],
    outcomes: ['One codebase for both stores', 'Push notifications', 'Admin control panel'],
    services: ['mobile-app-development', 'ui-ux-product-design', 'saas-development'],
    visual: 'mobile',
  },
  {
    slug: 'secure-cloud-platform',
    tag: 'CLOUD / DEVOPS',
    title: 'Secure Cloud Platform',
    summary:
      'Containerised hosting with automated deployment, monitoring and tested backups for business-critical applications.',
    stack: ['AWS', 'Docker', 'GitHub Actions', 'Nginx'],
    outcomes: ['Repeatable releases', 'Early alerting', 'Recoverable backups'],
    services: ['cloud-devops', 'software-maintenance-support', 'it-consulting'],
    visual: 'cloud',
  },
] as const;

export const caseStudyFramework = [
  { step: '01', title: 'Context', text: 'Who the client is, what they do and what was not working.' },
  { step: '02', title: 'Approach', text: 'Discovery findings, architecture decisions and the delivery plan.' },
  { step: '03', title: 'Delivery', text: 'What was built, in what order and how it was tested.' },
  { step: '04', title: 'Result', text: 'Measured outcomes, shared only with the client’s consent.' },
] as const;

/* ---------------------------------------------------------------- Company */

export const principles = [
  {
    title: 'Understand before building',
    text: 'We spend time on your business model, users and constraints first. The best code cannot fix the wrong scope.',
  },
  {
    title: 'Small, visible steps',
    text: 'You see working software on a staging link every sprint, so direction is corrected early rather than at the end.',
  },
  {
    title: 'Clear, honest scope',
    text: 'Written deliverables, milestones and assumptions. We tell you what we recommend and what we would leave out.',
  },
  {
    title: 'Code you own',
    text: 'Clean repositories, documentation and a proper handover. You are never locked in to us.',
  },
  {
    title: 'Quality as a habit',
    text: 'Code review, automated checks and testing on every milestone, not just before launch.',
  },
  {
    title: 'Built for Pakistan',
    text: 'Mobile-first design, WhatsApp integrations, cash-on-delivery flows and Urdu-friendly interfaces where needed.',
  },
] as const;

export const teamDisciplines = [
  { title: 'Engineering', text: 'Full-stack, mobile and cloud engineers who build and maintain production systems.', tags: ['Next.js & React', 'Node.js & Laravel', 'React Native', 'DevOps'] },
  { title: 'Product & Design', text: 'Product thinkers and designers who turn business needs into clear, usable interfaces.', tags: ['UX research', 'UI design', 'Design systems', 'Prototyping'] },
  { title: 'AI & Automation', text: 'Specialists in workflow automation, integrations and applied AI.', tags: ['n8n', 'LLM integration', 'APIs', 'WhatsApp workflows'] },
  { title: 'Delivery & QA', text: 'Project leads and testers who keep scope, schedule and quality on track.', tags: ['Sprint planning', 'QA & testing', 'Documentation', 'Client reporting'] },
] as const;

export const careerAreas = [
  { title: 'Frontend Engineering', text: 'React, Next.js and TypeScript for production web applications.' },
  { title: 'Backend Engineering', text: 'Node.js, Laravel or Python, APIs and databases.' },
  { title: 'Mobile Engineering', text: 'React Native or Flutter apps for iOS and Android.' },
  { title: 'UI/UX Design', text: 'Product design, prototyping and design systems.' },
  { title: 'DevOps & Cloud', text: 'AWS, Azure, Docker and CI/CD.' },
  { title: 'Project & Delivery', text: 'Planning, client communication and quality.' },
] as const;

export const careerValues = [
  'Work on real products for real businesses',
  'Code review and learning built into the week',
  'Clear expectations and direct feedback',
  'Remote-friendly collaboration where the role allows',
] as const;

/* ---------------------------------------------------------------- Blog */

export interface Post {
  slug: string;
  category: string;
  readTime: string;
  title: string;
  description: string;
  body: readonly { h?: string; p: string }[];
}

export const posts: readonly Post[] = [
  {
    slug: 'where-to-start-with-ai',
    category: 'AI & STRATEGY',
    readTime: '5 MIN READ',
    title: 'Where should your business start with AI?',
    description: 'A practical way to pick a first AI project that is useful, low-risk and easy to measure.',
    body: [
      { p: 'Most businesses do not need a large AI programme. They need one repetitive task done faster and more consistently. The best first projects are narrow, well understood and easy to measure.' },
      { h: 'Look for repetitive, rules-based work', p: 'Customer FAQ replies, internal policy search, invoice data entry and call summaries are common starting points. They involve a lot of volume, limited judgement and clear examples of what “good” looks like.' },
      { h: 'Measure a baseline first', p: 'Before choosing a tool, record how long the task takes today, how often errors occur and how many cases need a human. Without a baseline, you cannot tell whether the pilot worked.' },
      { h: 'Keep people in the loop', p: 'For financial, legal or customer-sensitive decisions, keep a human review step. Limit what data the system can access and test it on difficult real cases before wider rollout.' },
    ],
  },
  {
    slug: 'connected-business-systems',
    category: 'SYSTEMS',
    readTime: '5 MIN READ',
    title: 'Why connected systems matter more than adding more tools',
    description: 'How to stop duplicate data entry by connecting the software your team already uses.',
    body: [
      { p: 'Many companies keep adding tools: a CRM, a form builder, an accounting package, a chat tool. Each one helps, until staff spend their day copying data from one to another.' },
      { h: 'Map where data enters', p: 'List every place information arrives: website forms, WhatsApp, calls, POS and spreadsheets. Then note where someone re-types it. Those points are your integration opportunities.' },
      { h: 'Choose one source of truth', p: 'For each type of data, such as customers, orders or stock, decide which system is the master. Everything else reads from it or updates it through an API.' },
      { h: 'Build in failure handling', p: 'Integrations fail: networks drop, vendors change fields. Good ones validate data, retry safely and alert someone when manual attention is needed.' },
    ],
  },
  {
    slug: 'website-that-converts',
    category: 'WEB ENGINEERING',
    readTime: '4 MIN READ',
    title: 'What separates a company website from a digital brochure?',
    description: 'Clarity, speed and a connected enquiry process make a website a working part of your business.',
    body: [
      { p: 'A brochure website describes a company. A business website helps a visitor decide and makes the next step easy.' },
      { h: 'Say who you help, quickly', p: 'Within a few seconds, a visitor should know what you do, who it is for and how to start a conversation.' },
      { h: 'Respect mobile and slow networks', p: 'Most visitors in Pakistan use phones. Compressed images, light scripts and clear tap targets directly affect enquiries and search ranking.' },
      { h: 'Connect it to your pipeline', p: 'Every enquiry should reach a tracked system with an owner and a follow-up time, not sit in a shared inbox.' },
    ],
  },
  {
    slug: 'custom-software-vs-off-the-shelf',
    category: 'SOFTWARE STRATEGY',
    readTime: '6 MIN READ',
    title: 'Custom software or off-the-shelf: how to decide',
    description: 'A simple framework for choosing between building, buying and integrating.',
    body: [
      { p: 'Neither option is always better. The right choice depends on how unique your process is and how much it matters to your advantage.' },
      { h: 'Buy when the process is common', p: 'Accounting, email and standard HR are well solved. A packaged product is usually cheaper and safer.' },
      { h: 'Build when the process is your edge', p: 'If the way you quote, dispatch or serve customers is what makes you different, software that fits that process can be worth the investment.' },
      { h: 'Often the answer is integrate', p: 'A common pattern is to use packaged tools for the basics and build a thin custom layer that connects them and covers the gaps.' },
    ],
  },
  {
    slug: 'planning-a-mobile-app',
    category: 'MOBILE',
    readTime: '5 MIN READ',
    title: 'Planning a mobile app: what to decide before development',
    description: 'The product, platform and budget decisions that save weeks later.',
    body: [
      { p: 'Mobile projects go wrong when scope is vague. A few early decisions keep the build focused.' },
      { h: 'Define one core journey', p: 'Pick the single task users must complete easily, and design the first release around it.' },
      { h: 'Choose platform approach', p: 'Cross-platform frameworks fit most business apps. Native development makes sense for heavy device features.' },
      { h: 'Plan the back end', p: 'Apps need APIs, an admin panel and notifications. Budget for these, not just the screens.' },
    ],
  },
  {
    slug: 'whatsapp-automation-for-business',
    category: 'AUTOMATION',
    readTime: '4 MIN READ',
    title: 'WhatsApp automation: useful, not annoying',
    description: 'How to use WhatsApp for confirmations, reminders and support without spamming customers.',
    body: [
      { p: 'WhatsApp is where many Pakistani customers prefer to communicate. Automation can help, if it is done respectfully.' },
      { h: 'Use it for transactional messages', p: 'Order confirmations, appointment reminders and delivery updates are expected and valued.' },
      { h: 'Respect consent and platform rules', p: 'Use the official Business API, collect opt-in and follow Meta’s policies on message templates.' },
      { h: 'Always offer a human', p: 'Let customers reach a person easily. Automation should handle routine questions, not block real help.' },
    ],
  },
] as const;

/* ---------------------------------------------------------------- FAQs */

export const faqs = [
  {
    q: 'Do you work with startups and SMEs as well as large organisations?',
    a: 'Yes. We scope work to your stage: a lean MVP for a startup, a structured system for an SME, or a phased programme for a larger organisation.',
  },
  {
    q: 'Can you integrate with our existing ERP, CRM or accounting software?',
    a: 'Usually, yes. We start with a technical review of the tools and APIs you use, then design integrations that do not disrupt daily operations.',
  },
  {
    q: 'How do you price projects and set timelines?',
    a: 'After a discovery conversation we provide a written proposal with scope, milestones and a fixed or estimated price in PKR (or USD for international clients) before any development begins.',
  },
  {
    q: 'Who owns the code and data?',
    a: 'You do. On delivery you receive the source code, documentation and deployment details for the work you paid for.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. We offer support plans covering monitoring, security updates, fixes and improvement hours, with response targets agreed upfront.',
  },
  {
    q: 'Can we start with a small pilot?',
    a: 'Absolutely. A focused first release is often the fastest way to prove value before investing further.',
  },
] as const;
