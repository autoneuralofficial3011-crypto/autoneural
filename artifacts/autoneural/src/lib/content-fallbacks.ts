import type {
  Faq,
  Post,
  Project,
  Service,
  Stat,
  Testimonial,
} from '@workspace/api-client-react';
import { FAQ_CONTENT } from '@/lib/seo';

/**
 * The site is backed by the API, but it must still render completely when the
 * API is unreachable (first paint, a cold backend, or a static preview build).
 * These values mirror what `pnpm --filter @workspace/scripts run seed` writes,
 * and are used until the real rows arrive.
 */
export function withFallback<T>(data: T[] | undefined, fallback: T[]): T[] {
  return data && data.length > 0 ? data : fallback;
}

/**
 * Static hosting (Hostinger) serves the forms through PHP but has no Node
 * process for the content endpoints. Building with `VITE_CONTENT_API=off`
 * disables those queries so the site renders straight from the fallbacks
 * instead of firing requests that would 404.
 */
export const contentApiEnabled = import.meta.env.VITE_CONTENT_API !== 'off';

/**
 * The generated option types mark `queryKey` as required, but each hook falls
 * back to its own key when we omit it (`queryOptions?.queryKey ?? getXQueryKey()`).
 * The cast lets one shared object satisfy every hook's option type.
 */
export const contentQueryOptions = {
  query: { enabled: contentApiEnabled },
} as { query: { enabled: boolean; queryKey: readonly unknown[] } };

export const fallbackStats: Stat[] = [
  { id: 1, key: 'projects', label: 'Projects Delivered', value: 120, suffix: '+' },
  { id: 2, key: 'clients', label: 'Business Clients', value: 40, suffix: '+' },
  { id: 3, key: 'countries', label: 'Countries Served', value: 12, suffix: '' },
  { id: 4, key: 'processes', label: 'Processes Automated', value: 2, suffix: 'M+' },
  { id: 5, key: 'hours', label: 'Hours Saved', value: 500, suffix: 'K+' },
  { id: 6, key: 'satisfaction', label: 'Client Satisfaction', value: 98, suffix: '%' },
];

export const fallbackServices: Service[] = [
  { id: 1, slug: 'ai-planning', name: 'AI Planning', description: 'We find where AI can save time and money in your business.', icon: 'Lightbulb', category: 'ai', featured: false },
  { id: 2, slug: 'ai-agents', name: 'Custom AI Agents', description: 'Agents built to your requirements that answer, decide, and take action in your systems.', icon: 'Bot', category: 'ai', featured: true },
  { id: 13, slug: 'aivora', name: 'Aivora — AI Calling Agent', description: 'Our own product: an AI agent that answers and places business calls, qualifies leads, books appointments, and keeps the CRM current.', icon: 'PhoneCall', category: 'ai', featured: true },
  { id: 3, slug: 'chatbots', name: 'Smart Chatbots', description: 'Support and sales bots for WhatsApp, websites, Instagram, and messaging platforms.', icon: 'Sparkles', category: 'ai', featured: true },
  { id: 4, slug: 'website-development', name: 'Website Development', description: 'Fast, secure, search-friendly websites and web apps that turn visitors into enquiries.', icon: 'Globe', category: 'web', featured: true },
  { id: 5, slug: 'task-automation', name: 'Task Automation', description: 'Remove repeated copy-paste work between apps and spreadsheets.', icon: 'Workflow', category: 'automation', featured: false },
  { id: 6, slug: 'custom-software', name: 'Custom Software', description: 'Web apps, portals, and tools built around the way your team works.', icon: 'Code', category: 'software', featured: false },
  { id: 7, slug: 'crm-erp', name: 'CRM & ERP Help', description: 'Keep sales, stock, finance, and customer records updated automatically.', icon: 'Database', category: 'software', featured: false },
  { id: 8, slug: 'integrations', name: 'App Connections', description: 'Connect WhatsApp, websites, CRMs, payment tools, and other systems.', icon: 'Unplug', category: 'automation', featured: false },
  { id: 9, slug: 'document-ai', name: 'Document Reading', description: 'Extract useful details from invoices, forms, contracts, and reports.', icon: 'BrainCircuit', category: 'ai', featured: false },
  { id: 10, slug: 'cloud', name: 'Secure Cloud Setup', description: 'Host your software safely so it can grow with your business.', icon: 'Cloud', category: 'software', featured: false },
  { id: 11, slug: 'dashboards', name: 'Dashboards', description: 'See orders, leads, finance, performance, and team activity in one place.', icon: 'LineChart', category: 'software', featured: false },
  { id: 12, slug: 'support', name: 'Ongoing Support', description: 'We monitor, improve, and support the system after launch.', icon: 'Cpu', category: 'software', featured: false },
];

export const fallbackTestimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      'Autoneural did not just build us software; they re-engineered the workflow around it. The system paid for itself inside three months.',
    name: 'James Harrington',
    role: 'COO',
    company: 'Global Logistics Ltd',
    result: '3-month payback',
    rating: 5,
  },
  {
    id: 2,
    quote:
      'The WhatsApp assistant now handles most of our dealer questions. Our team only steps in for the orders that actually need a decision.',
    name: 'Aparna Nair',
    role: 'Head of Sales',
    company: 'Meridian Exports',
    result: '68% fewer routine queries',
    rating: 5,
  },
  {
    id: 3,
    quote:
      'Rare combination of deep ML knowledge and pragmatic engineering. They scoped it honestly, shipped on time, and stayed for the handover.',
    name: 'Sarah Jenkins',
    role: 'VP of Engineering',
    company: 'FinTech Solutions',
    result: 'Delivered on schedule',
    rating: 5,
  },
  {
    id: 4,
    quote:
      'Our new website loads instantly and reads well on a phone. Enquiries through the site more than doubled in the first quarter.',
    name: 'Rohit Menon',
    role: 'Founder',
    company: 'Corewave Interiors',
    result: '2.4x more enquiries',
    rating: 5,
  },
  {
    id: 5,
    quote:
      'The agents they built removed almost all of our sales admin. The team spends its day selling instead of updating records.',
    name: 'Michael Chen',
    role: 'Head of Sales Ops',
    company: 'Enterprise CRM Inc',
    result: 'Admin work near zero',
    rating: 5,
  },
  {
    id: 6,
    quote:
      'They explained everything in plain language. For a non-technical team, that made the whole project feel manageable.',
    name: 'Fatima Rahman',
    role: 'Operations Manager',
    company: 'Bluecrest Health',
    result: 'Live in 5 weeks',
    rating: 5,
  },
];

export const fallbackProjects: Project[] = [
  {
    id: 1,
    slug: 'whatsapp-dealer-assistant',
    title: 'WhatsApp dealer assistant',
    client: 'Meridian Exports',
    industry: 'Seafood Export',
    category: 'chatbot',
    summary:
      'A bilingual WhatsApp agent that answers dealer stock and pricing questions, checks the ERP live, and escalates high-value orders to sales.',
    outcome: '68% fewer routine queries reaching the team',
    tags: ['WhatsApp', 'ERP', 'Bilingual'],
    featured: true,
  },
  {
    id: 2,
    slug: 'logistics-ops-dashboard',
    title: 'Live operations dashboard',
    client: 'Global Logistics Ltd',
    industry: 'Logistics',
    category: 'dashboard',
    summary:
      'One screen for shipments, delays, and driver performance, replacing four spreadsheets updated by hand every morning.',
    outcome: '6 hours of manual reporting removed each day',
    tags: ['Dashboards', 'Data', 'Automation'],
    featured: true,
  },
  {
    id: 3,
    slug: 'interiors-website-rebuild',
    title: 'Marketing site rebuild',
    client: 'Corewave Interiors',
    industry: 'Interior Design',
    category: 'website',
    summary:
      'A fast, image-heavy portfolio site with a conversational enquiry form, structured data, and a 98 Lighthouse performance score.',
    outcome: '2.4x more qualified enquiries',
    tags: ['Website', 'SEO', 'Performance'],
    featured: true,
  },
  {
    id: 4,
    slug: 'invoice-processing-agent',
    title: 'Invoice processing agent',
    client: 'Bluecrest Health',
    industry: 'Healthcare',
    category: 'automation',
    summary:
      'Reads supplier invoices from email, extracts line items, matches them to purchase orders, and files exceptions for a human to review.',
    outcome: '92% of invoices processed without a person',
    tags: ['Document AI', 'Finance', 'n8n'],
    featured: false,
  },
  {
    id: 5,
    slug: 'realty-lead-router',
    title: 'Property lead router',
    client: 'Northgate Realty',
    industry: 'Real Estate',
    category: 'automation',
    summary:
      'Captures leads from the site, portals, and Instagram, scores them, and assigns each one to the right agent within a minute.',
    outcome: 'First response time down to under 60 seconds',
    tags: ['CRM', 'Lead scoring', 'Instagram'],
    featured: false,
  },
  {
    id: 6,
    slug: 'manufacturing-quality-portal',
    title: 'Quality inspection portal',
    client: 'Arcline Manufacturing',
    industry: 'Manufacturing',
    category: 'software',
    summary:
      'A tablet-friendly portal for shop-floor inspections with photo capture, offline support, and automatic defect reporting.',
    outcome: 'Inspection paperwork eliminated entirely',
    tags: ['Custom software', 'Offline-first', 'Reporting'],
    featured: false,
  },
];

/**
 * FAQ copy lives in `seo.ts` so the visible answers and the FAQPage structured
 * data can never drift apart — Google penalises schema that does not match the
 * rendered page.
 */
function faqsFor(topic: keyof typeof FAQ_CONTENT, idBase: number): Faq[] {
  return FAQ_CONTENT[topic].map((item, index) => ({
    id: idBase + index,
    topic,
    question: item.question,
    answer: item.answer,
  }));
}

export const fallbackFaqs: Faq[] = faqsFor('general', 1);
export const fallbackChatbotFaqs: Faq[] = faqsFor('chatbot', 101);
export const fallbackWebsiteFaqs: Faq[] = faqsFor('website', 201);
export const fallbackAivoraFaqs: Faq[] = faqsFor('aivora', 301);

export const fallbackPosts: Post[] = [
  {
    id: 1,
    slug: 'ai-agents-vs-chatbots',
    title: 'AI agents vs chatbots: what actually changes for your business',
    excerpt:
      'A chatbot answers. An agent acts. Here is where the line sits, and how to tell which one your process needs.',
    category: 'AI Agents',
    readMinutes: '6',
    publishedAt: '2026-06-18T09:00:00.000Z',
  },
  {
    id: 2,
    slug: 'whatsapp-automation-playbook',
    title: 'The WhatsApp automation playbook for Indian businesses',
    excerpt:
      'Template approval, opt-outs, broadcast limits, and the flows that actually convert on the official Business API.',
    category: 'Automation',
    readMinutes: '8',
    publishedAt: '2026-05-02T09:00:00.000Z',
  },
  {
    id: 3,
    slug: 'website-speed-is-revenue',
    title: 'Website speed is a revenue metric, not a vanity score',
    excerpt:
      'What a 1-second delay costs on mobile, and the five fixes that recover most of it without a redesign.',
    category: 'Web Development',
    readMinutes: '5',
    publishedAt: '2026-03-21T09:00:00.000Z',
  },
];
