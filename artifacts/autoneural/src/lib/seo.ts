/**
 * Single source of truth for page-level SEO.
 *
 * Consumed twice:
 *  - at runtime by `<Seo />`, which keeps the document head correct as the SPA
 *    navigates between routes;
 *  - at build time by `scripts/src/prerender-seo.ts`, which writes a real HTML
 *    file per route so crawlers and social scrapers get the right tags without
 *    executing any JavaScript.
 *
 * Keep this file free of React, Vite aliases, and asset imports — the build
 * script imports it directly with tsx.
 */

export const SITE_URL = 'https://autoneural.in';
export const SITE_NAME = 'Autoneural';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export const ORG_EMAILS = [
  'official@autoneural.in',
  'autoneural.official3011@gmail.com',
  'priyanshumaity.tech@gmail.com',
];

export const ORG_PHONE = '+91-62979-27642';

export const FOUNDERS = [
  {
    name: 'Palash Lochan Mahana',
    jobTitle: 'Founder & Chief Marketing Officer',
    linkedin: 'https://www.linkedin.com/in/palash-lochan-mahana-9b274330a/',
  },
  {
    name: 'Priyanshu Maity',
    jobTitle: 'Chief Technology Officer',
    linkedin: 'https://www.linkedin.com/in/priyanshumaity/',
  },
];

/** Q&A rendered on the site. Also emitted as FAQPage structured data. */
export const FAQ_CONTENT: Record<string, { question: string; answer: string }[]> = {
  general: [
    {
      question: 'How long does a typical AI or automation project take?',
      answer:
        'Most chatbots and automations go live in two to four weeks. Custom software and larger platforms usually run six to twelve weeks, delivered in stages so you see working software early.',
    },
    {
      question: 'Do we own the code and the data?',
      answer:
        'Yes. You own the source code, the accounts, and the data. We hand over the repository, the infrastructure, and the documentation at the end of every project.',
    },
    {
      question: 'What does an AI agent or automation project cost?',
      answer:
        'We quote a fixed price per phase after a short discovery call, so there are no open-ended hourly bills. Small automations typically start in the low five figures (INR), and we tell you honestly when something is not worth building.',
    },
    {
      question: 'What happens after launch?',
      answer:
        'Every project includes a support window. After that you can stay on a monthly support plan for monitoring, improvements, and new features, or take it fully in-house — your choice.',
    },
    {
      question: 'Will you sign an NDA?',
      answer:
        'Yes, before we see anything sensitive. We also work with least-privilege access, keep credentials in a managed secret store, and can deploy inside your own cloud account if you prefer.',
    },
  ],
  chatbot: [
    {
      question: 'Where does the AI chatbot get its answers?',
      answer:
        'From your material — catalogues, price lists, SOPs, past tickets, and your website. It cites what it used, and it is guard-railed to say it does not know rather than invent an answer.',
    },
    {
      question: 'Can a human take over a chatbot conversation?',
      answer:
        'Any time. Your team gets a shared inbox with the full transcript and a suggested reply, and you can set rules that force a handover automatically — for refunds or high-value orders, for example.',
    },
    {
      question: 'Which channels can the chatbot run on?',
      answer:
        'WhatsApp, your website, Instagram, Messenger, Telegram, your mobile app, email, phone calls, and internal chat like Slack or Teams — all sharing one knowledge base.',
    },
    {
      question: 'Is customer data kept private?',
      answer:
        'Card, ID, and phone numbers are masked in transcripts and exports. Data can stay in your region, and we support on-premise deployment where compliance requires it.',
    },
  ],
  aivora: [
    {
      question: 'What is Aivora?',
      answer:
        'Aivora is Autoneural’s own AI calling agent and CRM. It answers your business number, calls leads back, qualifies them in a real conversation, books appointments, and writes the contact, transcript and next step into the CRM before the call ends.',
    },
    {
      question: 'What does Aivora cost?',
      answer:
        'Starter is ₹3,000 a month with a ₹15,000 one-time setup and 100 call minutes. Growth is ₹15,000 a month with 600 minutes, and Custom starts at ₹45,000 a month, quoted per business. All prices exclude GST, and the full inclusions for each plan are listed on this page.',
    },
    {
      question: 'What happens if we use more minutes than the plan includes?',
      answer:
        'You are billed per extra minute — ₹22 on Starter, ₹18 on Growth, and ₹12–15 on Custom. Usage auto-pauses at 150% of your bundle pending your confirmation, so an overage can never reach you as a surprise invoice. You can also add a 500-minute pack for ₹8,000.',
    },
    {
      question: 'Does Aivora make and answer real phone calls?',
      answer:
        'Yes. Aivora answers calls to your business number and places outbound calls to leads you provide. Callers speak naturally, hear a consistent greeting, and can ask questions or book time without pressing through a phone tree.',
    },
    {
      question: 'Is outbound calling compliant in India?',
      answer:
        'On Growth and above, yes: DLT-registered routing, dial-time DND scrubbing, calling-window enforcement between 9am and 9pm, a consent register and opt-out handling are built in. We can also complete your DLT and telemarketer registration for you as a one-time add-on.',
    },
    {
      question: 'How quickly can our first agent go live?',
      answer:
        'Usually within a few working days. We connect a number and calendar with you, load your services and common answers, then run test calls together. Real customers only reach the agent once you are happy with what you hear.',
    },
    {
      question: 'What happens when a caller needs a person?',
      answer:
        'You set the handover rules. Aivora can transfer the call immediately, take the reason and ask a teammate to call back, or route urgent topics to a dedicated number. Every handover carries the conversation context with it.',
    },
    {
      question: 'Can we control what the agent says?',
      answer:
        'Yes. You set the greeting, the business facts, the qualification questions, what it may quote, and when it must escalate. Test calls let you hear the experience before customers do, and changes go live without developer help.',
    },
    {
      question: 'Which languages can Aivora handle?',
      answer:
        'English and Hindi on every plan. Bengali, Tamil, Marathi and further languages on request come with the Custom tier. Tell us which languages your callers use and we will confirm what is supported before you commit.',
    },
    {
      question: 'How is Aivora different from a custom Autoneural agent?',
      answer:
        'Aivora is a finished product you configure, so it starts in days rather than weeks. A custom agent is built from scratch around an unusual process. Same team either way, and Aivora can be extended with custom work when the product alone does not cover your flow.',
    },
    {
      question: 'Who owns the calls, recordings and customer data?',
      answer:
        'You do. Numbers, recordings, transcripts and CRM records belong to your business and can be exported at any time. Where compliance requires it, we deploy Aivora inside your own cloud account.',
    },
  ],
  website: [
    {
      question: 'What do you build websites with?',
      answer:
        'React and TypeScript on the front, with a Node API when the site needs a backend. For content-led sites we wire in a headless CMS so your team edits pages without calling us.',
    },
    {
      question: 'Will my website be fast and rank well on Google?',
      answer:
        'We target 90+ Lighthouse scores on mobile, ship clean semantic markup and structured data, and set up sitemaps, meta tags, and analytics before launch.',
    },
    {
      question: 'Can we edit the website content ourselves?',
      answer:
        'Yes. We connect a CMS or an admin panel so text, images, blog posts, and case studies are yours to change, with no developer in the loop.',
    },
    {
      question: 'Do you redesign existing websites?',
      answer:
        'Often. We audit what you have, keep the pages that already earn traffic, redirect the rest properly, and rebuild the experience without losing your search rankings.',
    },
  ],
};

export type PageSeo = {
  path: string;
  /** Under ~60 characters so Google does not truncate it. */
  title: string;
  /** 150–160 characters, written to earn the click. */
  description: string;
  keywords: string;
  /** Drives the sitemap. */
  priority: number;
  changefreq: 'weekly' | 'monthly';
  /** Extra JSON-LD beyond the site-wide Organization/WebSite graph. */
  schema?: () => Record<string, unknown>[];
};

function breadcrumb(trail: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  };
}

function faqPage(topic: keyof typeof FAQ_CONTENT): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: FAQ_CONTENT[topic].map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

function service(name: string, description: string, serviceType: string[]): Record<string, unknown> {
  return {
    '@type': 'Service',
    name,
    description,
    serviceType,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    audience: { '@type': 'BusinessAudience', audienceType: 'Small and medium businesses' },
  };
}

/**
 * Aivora is a named product rather than a service, so it gets its own entity.
 * The offers mirror the published plan sheet — if the prices on `/aivora`
 * change, change them here too or Google will surface the stale figure.
 */
function aivoraApplication(): Record<string, unknown> {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#aivora`,
    name: 'Aivora',
    alternateName: "Autoneural's Aivora",
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'AI calling agent and CRM',
    operatingSystem: 'Web',
    url: `${SITE_URL}/aivora`,
    description:
      'Aivora is Autoneural’s AI calling agent and CRM. It answers and places business calls, qualifies leads in conversation, books appointments and updates the customer record automatically.',
    publisher: { '@id': `${SITE_URL}/#organization` },
    provider: { '@id': `${SITE_URL}/#organization` },
    featureList: [
      'AI calling agent for inbound and outbound calls',
      'CRM populated automatically from each call',
      'Appointment booking and calendar sync',
      'Automated follow-up sequences',
      'Call transcripts, summaries and analytics',
      'Rule-based handover to a human',
    ],
    inLanguage: ['en', 'hi', 'bn', 'ta', 'mr'],
    audience: { '@type': 'BusinessAudience', audienceType: 'Small and medium businesses' },
    offers: [
      { name: 'Starter', price: '3000' },
      { name: 'Growth', price: '15000' },
      { name: 'Custom', price: '45000' },
    ].map((tier) => ({
      '@type': 'Offer',
      name: `Aivora ${tier.name}`,
      price: tier.price,
      priceCurrency: 'INR',
      // Excludes GST and any one-time setup fee; both are stated on the page.
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: tier.price,
        priceCurrency: 'INR',
        unitCode: 'MON',
        valueAddedTaxIncluded: false,
      },
      availability: 'https://schema.org/InStock',
      seller: { '@id': `${SITE_URL}/#organization` },
      url: `${SITE_URL}/aivora#aivora-plans`,
    })),
  };
}

export const PAGES: PageSeo[] = [
  {
    path: '/',
    title: 'Autoneural | AI Agents, Chatbots & Automation for Business',
    description:
      'We build custom AI agents, WhatsApp chatbots, workflow automation, dashboards and websites for growing businesses. Fixed-price scope, live in 2–4 weeks. Talk to us.',
    keywords:
      'AI agency India, custom AI agents, AI chatbot development, WhatsApp chatbot, business process automation, n8n automation, AI software development company, workflow automation services',
    priority: 1.0,
    changefreq: 'weekly',
  },
  {
    path: '/website-development',
    title: 'Website Development Company | Fast, SEO-Ready Sites',
    description:
      'Custom website development that loads in under a second, ranks properly and converts. Business sites, e-commerce, portals and web apps. Fixed price, 2–6 weeks.',
    keywords:
      'website development company, custom website design India, business website development, ecommerce website development, React website development, SEO friendly website, web application development, landing page development',
    priority: 0.9,
    changefreq: 'monthly',
    schema: () => [
      service(
        'Website Development',
        'Design, build and launch of fast, search-optimised business websites, e-commerce storefronts, customer portals and web applications.',
        ['Website design', 'Web development', 'E-commerce development', 'SEO'],
      ),
      faqPage('website'),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Website Development', path: '/website-development' },
      ]),
    ],
  },
  {
    path: '/ai-chatbots',
    title: 'AI Chatbot & WhatsApp Agent Development | Autoneural',
    description:
      'Custom AI chatbots and agents trained on your business, running on WhatsApp, your website, Instagram and voice calls. They answer, book, update your CRM and escalate.',
    keywords:
      'AI chatbot development, WhatsApp chatbot development, custom AI agents, conversational AI, omnichannel chatbot, Instagram chatbot, AI voice agent, customer support automation, chatbot for business',
    priority: 0.9,
    changefreq: 'monthly',
    schema: () => [
      service(
        'AI Chatbot and Agent Development',
        'Custom AI chatbots and autonomous agents trained on your own content, deployed across WhatsApp, web, Instagram, email and voice, integrated with your CRM and business systems.',
        ['Chatbot development', 'Conversational AI', 'AI agents', 'Customer service automation'],
      ),
      faqPage('chatbot'),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'AI Chatbots & Agents', path: '/ai-chatbots' },
      ]),
    ],
  },
  {
    path: '/aivora',
    title: "Aivora by Autoneural | AI Calling Agent & CRM",
    description:
      'Aivora is Autoneural’s AI calling agent and CRM. It answers your business number, calls leads back, qualifies them, books appointments and updates the CRM automatically.',
    keywords:
      'AI calling agent, AI phone agent, AI voice agent India, automated outbound calling, AI receptionist, lead qualification automation, appointment booking AI, AI CRM, call automation software, Aivora, Autoneural Aivora',
    priority: 0.9,
    changefreq: 'weekly',
    schema: () => [
      aivoraApplication(),
      service(
        'Aivora AI Calling Agent and CRM',
        'Deployment and configuration of Aivora, an AI calling agent with a built-in CRM that answers and places business calls, qualifies leads, books appointments and keeps customer records up to date.',
        ['AI calling agent', 'Voice AI', 'CRM automation', 'Appointment booking', 'Lead qualification'],
      ),
      faqPage('aivora'),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Aivora', path: '/aivora' },
      ]),
    ],
  },
  {
    path: '/services',
    title: 'AI, Automation & Software Development Services',
    description:
      'AI planning, custom agents, chatbots, task automation, CRM and ERP integration, dashboards and custom software — scoped around the work that is slowing your team down.',
    keywords:
      'AI development services, business automation services, custom software development, CRM automation, ERP integration, AI consulting India, intelligent document processing, dashboard development',
    priority: 0.8,
    changefreq: 'monthly',
    schema: () => [
      {
        '@type': 'ItemList',
        name: 'Autoneural services',
        itemListElement: [
          'Custom AI Agents',
          'AI Chatbots',
          'Website Development',
          'Task Automation',
          'Custom Software',
          'CRM & ERP Automation',
          'Intelligent Document Processing',
          'Dashboards & Reporting',
        ].map((name, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: { '@type': 'Service', name, provider: { '@id': `${SITE_URL}/#organization` } },
        })),
      },
      faqPage('general'),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
      ]),
    ],
  },
  {
    path: '/industries',
    title: 'AI & Automation by Industry | Autoneural',
    description:
      'How we apply AI and automation in logistics, healthcare, retail, manufacturing, real estate, finance, export and more — with the measurable outcomes clients agreed to publish.',
    keywords:
      'AI for logistics, healthcare automation, retail AI chatbot, manufacturing automation, real estate lead automation, AI for exporters, industry AI solutions, finance document automation',
    priority: 0.7,
    changefreq: 'monthly',
    schema: () => [
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries' },
      ]),
    ],
  },
  {
    path: '/about',
    title: 'About Autoneural | AI-First Software Studio',
    description:
      'A small AI-first engineering team for businesses without an in-house dev department. We scope honestly, build in the open, hand over everything and stay reachable after launch.',
    keywords:
      'Autoneural, AI software studio, AI development team India, Palash Lochan Mahana, Priyanshu Maity, AI startup India, custom AI development company',
    priority: 0.6,
    changefreq: 'monthly',
    schema: () => [
      {
        '@type': 'AboutPage',
        name: 'About Autoneural',
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      },
      ...FOUNDERS.map((person) => ({
        '@type': 'Person',
        name: person.name,
        jobTitle: person.jobTitle,
        worksFor: { '@id': `${SITE_URL}/#organization` },
        sameAs: [person.linkedin],
      })),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  },
  {
    path: '/contact',
    title: 'Contact Autoneural | Book a Free AI Consultation',
    description:
      'Tell us what is slow and we will reply within one working day with a practical plan. Call, WhatsApp or send the form — no obligation, no sales script.',
    keywords:
      'contact Autoneural, AI consultation, book AI demo, hire AI developers India, AI automation quote, chatbot development enquiry',
    priority: 0.8,
    changefreq: 'monthly',
    schema: () => [
      {
        '@type': 'ContactPage',
        name: 'Contact Autoneural',
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ],
  },
];

export function seoForPath(pathname: string): PageSeo {
  const normalised = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  return PAGES.find((page) => page.path === normalised) ?? PAGES[0];
}

/**
 * Site-wide entities, emitted on every page. Individual pages reference the
 * organisation by @id rather than repeating it.
 */
export function siteGraph(): Record<string, unknown>[] {
  return [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: 'Autoneural AI Systems',
      url: SITE_URL,
      // Google needs a raster for the logo; SVG is not accepted for rich results.
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
      image: DEFAULT_OG_IMAGE,
      description:
        'Autoneural builds custom AI agents, chatbots, workflow automation, dashboards, websites and custom software for growing businesses.',
      email: ORG_EMAILS[0],
      telephone: ORG_PHONE,
      foundingDate: '2024',
      founder: FOUNDERS.map((person) => ({
        '@type': 'Person',
        name: person.name,
        jobTitle: person.jobTitle,
        sameAs: [person.linkedin],
      })),
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
      sameAs: [
        'https://www.linkedin.com/company/autoneural',
        'https://twitter.com/autoneural',
        ...FOUNDERS.map((person) => person.linkedin),
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: ORG_EMAILS[0],
        telephone: ORG_PHONE,
        availableLanguage: ['English', 'Hindi', 'Bengali'],
      },
      knowsAbout: [
        'Artificial intelligence',
        'AI agents',
        'AI calling agents',
        'Voice AI',
        'Chatbot development',
        'WhatsApp Business API',
        'Workflow automation',
        'Large language models',
        'Web development',
        'Business intelligence dashboards',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
  ];
}

/** The full JSON-LD graph for one page. */
export function jsonLdForPage(page: PageSeo): string {
  const graph = [...siteGraph(), ...(page.schema?.() ?? [])];

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}
