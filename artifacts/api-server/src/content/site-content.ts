/**
 * Site content served by the API.
 *
 * This is the single source of truth for the copy the website loads at runtime
 * (stats, services, testimonials, projects, FAQs, insights). Editing this file
 * and redeploying updates the live site without touching any components.
 *
 * It is deliberately in-memory: the site needs no database, so there is none to
 * provision, back up, or pay for. If it ever outgrows this, swap the exports
 * for database queries — the HTTP contract in `lib/api-spec/openapi.yaml`
 * stays the same.
 */

export type Stat = {
  id: number;
  key: string;
  label: string;
  value: number;
  suffix: string;
};

export type Service = {
  id: number;
  slug: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  featured: boolean;
};

export type Testimonial = {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  result: string | null;
  rating: number;
};

export type Project = {
  id: number;
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: string;
  summary: string;
  outcome: string;
  tags: string[];
  featured: boolean;
};

export type Faq = {
  id: number;
  topic: string;
  question: string;
  answer: string;
};

export type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: string;
  publishedAt: string;
};

export const stats: Stat[] = [
  { id: 1, key: "projects", label: "Projects Delivered", value: 120, suffix: "+" },
  { id: 2, key: "clients", label: "Business Clients", value: 40, suffix: "+" },
  { id: 3, key: "countries", label: "Countries Served", value: 12, suffix: "" },
  { id: 4, key: "processes", label: "Processes Automated", value: 2, suffix: "M+" },
  { id: 5, key: "hours", label: "Hours Saved", value: 500, suffix: "K+" },
  { id: 6, key: "satisfaction", label: "Client Satisfaction", value: 98, suffix: "%" },
];

export const services: Service[] = [
  { id: 1, slug: "ai-planning", name: "AI Planning", description: "We find where AI can save time and money in your business.", icon: "Lightbulb", category: "ai", featured: false },
  { id: 2, slug: "ai-agents", name: "Custom AI Agents", description: "Agents built to your requirements that answer, decide, and take action in your systems.", icon: "Bot", category: "ai", featured: true },
  { id: 13, slug: "aivora", name: "Aivora — AI Calling Agent", description: "Our own product: an AI agent that answers and places business calls, qualifies leads, books appointments, and keeps the CRM current.", icon: "PhoneCall", category: "ai", featured: true },
  { id: 3, slug: "chatbots", name: "Smart Chatbots", description: "Support and sales bots for WhatsApp, websites, Instagram, and messaging platforms.", icon: "Sparkles", category: "ai", featured: true },
  { id: 4, slug: "website-development", name: "Website Development", description: "Fast, secure, search-friendly websites and web apps that turn visitors into enquiries.", icon: "Globe", category: "web", featured: true },
  { id: 5, slug: "task-automation", name: "Task Automation", description: "Remove repeated copy-paste work between apps and spreadsheets.", icon: "Workflow", category: "automation", featured: false },
  { id: 6, slug: "custom-software", name: "Custom Software", description: "Web apps, portals, and tools built around the way your team works.", icon: "Code", category: "software", featured: false },
  { id: 7, slug: "crm-erp", name: "CRM & ERP Help", description: "Keep sales, stock, finance, and customer records updated automatically.", icon: "Database", category: "software", featured: false },
  { id: 8, slug: "integrations", name: "App Connections", description: "Connect WhatsApp, websites, CRMs, payment tools, and other systems.", icon: "Unplug", category: "automation", featured: false },
  { id: 9, slug: "document-ai", name: "Document Reading", description: "Extract useful details from invoices, forms, contracts, and reports.", icon: "BrainCircuit", category: "ai", featured: false },
  { id: 10, slug: "cloud", name: "Secure Cloud Setup", description: "Host your software safely so it can grow with your business.", icon: "Cloud", category: "software", featured: false },
  { id: 11, slug: "dashboards", name: "Dashboards", description: "See orders, leads, finance, performance, and team activity in one place.", icon: "LineChart", category: "software", featured: false },
  { id: 12, slug: "support", name: "Ongoing Support", description: "We monitor, improve, and support the system after launch.", icon: "Cpu", category: "software", featured: false },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Autoneural did not just build us software; they re-engineered the workflow around it. The system paid for itself inside three months.",
    name: "James Harrington",
    role: "COO",
    company: "Global Logistics Ltd",
    result: "3-month payback",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "The WhatsApp assistant now handles most of our dealer questions. Our team only steps in for the orders that actually need a decision.",
    name: "Aparna Nair",
    role: "Head of Sales",
    company: "Meridian Exports",
    result: "68% fewer routine queries",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "Rare combination of deep ML knowledge and pragmatic engineering. They scoped it honestly, shipped on time, and stayed for the handover.",
    name: "Sarah Jenkins",
    role: "VP of Engineering",
    company: "FinTech Solutions",
    result: "Delivered on schedule",
    rating: 5,
  },
  {
    id: 4,
    quote:
      "Our new website loads instantly and reads well on a phone. Enquiries through the site more than doubled in the first quarter.",
    name: "Rohit Menon",
    role: "Founder",
    company: "Corewave Interiors",
    result: "2.4x more enquiries",
    rating: 5,
  },
  {
    id: 5,
    quote:
      "The agents they built removed almost all of our sales admin. The team spends its day selling instead of updating records.",
    name: "Michael Chen",
    role: "Head of Sales Ops",
    company: "Enterprise CRM Inc",
    result: "Admin work near zero",
    rating: 5,
  },
  {
    id: 6,
    quote:
      "They explained everything in plain language. For a non-technical team, that made the whole project feel manageable.",
    name: "Fatima Rahman",
    role: "Operations Manager",
    company: "Bluecrest Health",
    result: "Live in 5 weeks",
    rating: 5,
  },
];

export const projects: Project[] = [
  {
    id: 1,
    slug: "whatsapp-dealer-assistant",
    title: "WhatsApp dealer assistant",
    client: "Meridian Exports",
    industry: "Seafood Export",
    category: "chatbot",
    summary:
      "A bilingual WhatsApp agent that answers dealer stock and pricing questions, checks the ERP live, and escalates high-value orders to sales.",
    outcome: "68% fewer routine queries reaching the team",
    tags: ["WhatsApp", "ERP", "Bilingual"],
    featured: true,
  },
  {
    id: 2,
    slug: "logistics-ops-dashboard",
    title: "Live operations dashboard",
    client: "Global Logistics Ltd",
    industry: "Logistics",
    category: "dashboard",
    summary:
      "One screen for shipments, delays, and driver performance, replacing four spreadsheets updated by hand every morning.",
    outcome: "6 hours of manual reporting removed each day",
    tags: ["Dashboards", "Data", "Automation"],
    featured: true,
  },
  {
    id: 3,
    slug: "interiors-website-rebuild",
    title: "Marketing site rebuild",
    client: "Corewave Interiors",
    industry: "Interior Design",
    category: "website",
    summary:
      "A fast, image-heavy portfolio site with a conversational enquiry form, structured data, and a 98 Lighthouse performance score.",
    outcome: "2.4x more qualified enquiries",
    tags: ["Website", "SEO", "Performance"],
    featured: true,
  },
  {
    id: 4,
    slug: "invoice-processing-agent",
    title: "Invoice processing agent",
    client: "Bluecrest Health",
    industry: "Healthcare",
    category: "automation",
    summary:
      "Reads supplier invoices from email, extracts line items, matches them to purchase orders, and files exceptions for a human to review.",
    outcome: "92% of invoices processed without a person",
    tags: ["Document AI", "Finance", "n8n"],
    featured: false,
  },
  {
    id: 5,
    slug: "realty-lead-router",
    title: "Property lead router",
    client: "Northgate Realty",
    industry: "Real Estate",
    category: "automation",
    summary:
      "Captures leads from the site, portals, and Instagram, scores them, and assigns each one to the right agent within a minute.",
    outcome: "First response time down to under 60 seconds",
    tags: ["CRM", "Lead scoring", "Instagram"],
    featured: false,
  },
  {
    id: 6,
    slug: "manufacturing-quality-portal",
    title: "Quality inspection portal",
    client: "Arcline Manufacturing",
    industry: "Manufacturing",
    category: "software",
    summary:
      "A tablet-friendly portal for shop-floor inspections with photo capture, offline support, and automatic defect reporting.",
    outcome: "Inspection paperwork eliminated entirely",
    tags: ["Custom software", "Offline-first", "Reporting"],
    featured: false,
  },
];

export const faqs: Faq[] = [
  {
    id: 1,
    topic: "general",
    question: "How long does a typical project take?",
    answer:
      "Most chatbots and automations go live in two to four weeks. Custom software and larger platforms usually run six to twelve weeks, delivered in stages so you see working software early.",
  },
  {
    id: 2,
    topic: "general",
    question: "Do we own the code and the data?",
    answer:
      "Yes. You own the source code, the accounts, and the data. We hand over the repository, the infrastructure, and the documentation at the end of every project.",
  },
  {
    id: 3,
    topic: "general",
    question: "What does it cost?",
    answer:
      "We quote a fixed price per phase after a short discovery call, so there are no open-ended hourly bills. Small automations typically start in the low five figures (INR), and we tell you honestly when something is not worth building.",
  },
  {
    id: 4,
    topic: "general",
    question: "What happens after launch?",
    answer:
      "Every project includes a support window. After that you can stay on a monthly support plan for monitoring, improvements, and new features, or take it fully in-house — your choice.",
  },
  {
    id: 5,
    topic: "general",
    question: "Will you sign an NDA?",
    answer:
      "Yes, before we see anything sensitive. We also work with least-privilege access, keep credentials in a managed secret store, and can deploy inside your own cloud account if you prefer.",
  },
  {
    id: 101,
    topic: "chatbot",
    question: "Where does the chatbot get its answers?",
    answer:
      "From your material — catalogues, price lists, SOPs, past tickets, and your website. It cites what it used, and it is guard-railed to say it does not know rather than invent an answer.",
  },
  {
    id: 102,
    topic: "chatbot",
    question: "Can a human take over a conversation?",
    answer:
      "Any time. Your team gets a shared inbox with the full transcript and a suggested reply, and you can set rules that force a handover automatically — for refunds or high-value orders, for example.",
  },
  {
    id: 103,
    topic: "chatbot",
    question: "Which channels can it run on?",
    answer:
      "WhatsApp, your website, Instagram, Messenger, Telegram, your mobile app, email, phone calls, and internal chat like Slack or Teams — all sharing one knowledge base.",
  },
  {
    id: 104,
    topic: "chatbot",
    question: "Is customer data kept private?",
    answer:
      "Card, ID, and phone numbers are masked in transcripts and exports. Data can stay in your region, and we support on-premise deployment where compliance requires it.",
  },
  {
    id: 201,
    topic: "website",
    question: "What do you build websites with?",
    answer:
      "React and TypeScript on the front, with a Node API when the site needs a backend. For content-led sites we wire in a headless CMS so your team edits pages without calling us.",
  },
  {
    id: 202,
    topic: "website",
    question: "Will it be fast and rank well?",
    answer:
      "We target 90+ Lighthouse scores on mobile, ship clean semantic markup and structured data, and set up sitemaps, meta tags, and analytics before launch.",
  },
  {
    id: 203,
    topic: "website",
    question: "Can we edit the content ourselves?",
    answer:
      "Yes. We connect a CMS or an admin panel so text, images, blog posts, and case studies are yours to change, with no developer in the loop.",
  },
  {
    id: 204,
    topic: "website",
    question: "Do you redesign existing sites?",
    answer:
      "Often. We audit what you have, keep the pages that already earn traffic, redirect the rest properly, and rebuild the experience without losing your search rankings.",
  },
  {
    id: 301,
    topic: "aivora",
    question: "What is Aivora?",
    answer:
      "Aivora is Autoneural's own AI calling agent and CRM. It answers your business number, calls leads back, qualifies them in a real conversation, books appointments, and writes the contact, transcript and next step into the CRM before the call ends.",
  },
  {
    id: 309,
    topic: "aivora",
    question: "What does Aivora cost?",
    answer:
      "Starter is ₹3,000 a month with a ₹15,000 one-time setup and 100 call minutes. Growth is ₹15,000 a month with 600 minutes, and Custom starts at ₹45,000 a month, quoted per business. All prices exclude GST.",
  },
  {
    id: 310,
    topic: "aivora",
    question: "What happens if we use more minutes than the plan includes?",
    answer:
      "You are billed per extra minute — ₹22 on Starter, ₹18 on Growth, and ₹12–15 on Custom. Usage auto-pauses at 150% of your bundle pending your confirmation, so an overage can never reach you as a surprise invoice. You can also add a 500-minute pack for ₹8,000.",
  },
  {
    id: 311,
    topic: "aivora",
    question: "Is outbound calling compliant in India?",
    answer:
      "On Growth and above, yes: DLT-registered routing, dial-time DND scrubbing, calling-window enforcement between 9am and 9pm, a consent register and opt-out handling are built in. We can also complete your DLT and telemarketer registration for you as a one-time add-on.",
  },
  {
    id: 302,
    topic: "aivora",
    question: "Does Aivora make and answer real phone calls?",
    answer:
      "Yes. Aivora answers calls to your business number and places outbound calls to leads you provide. Callers speak naturally, hear a consistent greeting, and can ask questions or book time without pressing through a phone tree.",
  },
  {
    id: 303,
    topic: "aivora",
    question: "How quickly can our first agent go live?",
    answer:
      "Usually within a few working days. We connect a number and calendar with you, load your services and common answers, then run test calls together. Real customers only reach the agent once you are happy with what you hear.",
  },
  {
    id: 304,
    topic: "aivora",
    question: "What happens when a caller needs a person?",
    answer:
      "You set the handover rules. Aivora can transfer the call immediately, take the reason and ask a teammate to call back, or route urgent topics to a dedicated number. Every handover carries the conversation context with it.",
  },
  {
    id: 305,
    topic: "aivora",
    question: "Can we control what the agent says?",
    answer:
      "Yes. You set the greeting, the business facts, the qualification questions, what it may quote, and when it must escalate. Test calls let you hear the experience before customers do, and changes go live without developer help.",
  },
  {
    id: 306,
    topic: "aivora",
    question: "Which languages can Aivora handle?",
    answer:
      "English and Hindi are standard, and we regularly add regional Indian languages for specific deployments. Tell us which languages your callers use and we will confirm what is supported before you commit.",
  },
  {
    id: 307,
    topic: "aivora",
    question: "How is Aivora different from a custom Autoneural agent?",
    answer:
      "Aivora is a finished product you configure, so it starts in days rather than weeks. A custom agent is built from scratch around an unusual process. Same team either way, and Aivora can be extended with custom work when the product alone does not cover your flow.",
  },
  {
    id: 308,
    topic: "aivora",
    question: "Who owns the calls, recordings and customer data?",
    answer:
      "You do. Numbers, recordings, transcripts and CRM records belong to your business and can be exported at any time. Where compliance requires it, we deploy Aivora inside your own cloud account.",
  },
];

export const posts: Post[] = [
  {
    id: 1,
    slug: "ai-agents-vs-chatbots",
    title: "AI agents vs chatbots: what actually changes for your business",
    excerpt:
      "A chatbot answers. An agent acts. Here is where the line sits, and how to tell which one your process needs.",
    category: "AI Agents",
    readMinutes: "6",
    publishedAt: "2026-06-18T09:00:00.000Z",
  },
  {
    id: 2,
    slug: "whatsapp-automation-playbook",
    title: "The WhatsApp automation playbook for Indian businesses",
    excerpt:
      "Template approval, opt-outs, broadcast limits, and the flows that actually convert on the official Business API.",
    category: "Automation",
    readMinutes: "8",
    publishedAt: "2026-05-02T09:00:00.000Z",
  },
  {
    id: 3,
    slug: "website-speed-is-revenue",
    title: "Website speed is a revenue metric, not a vanity score",
    excerpt:
      "What a 1-second delay costs on mobile, and the five fixes that recover most of it without a redesign.",
    category: "Web Development",
    readMinutes: "5",
    publishedAt: "2026-03-21T09:00:00.000Z",
  },
  {
    id: 4,
    slug: "measuring-automation-roi",
    title: "How to measure whether an automation is earning its keep",
    excerpt:
      "The four numbers to track from week one, and the trap of counting hours saved that nobody reclaims.",
    category: "Operations",
    readMinutes: "7",
    publishedAt: "2026-01-14T09:00:00.000Z",
  },
];
