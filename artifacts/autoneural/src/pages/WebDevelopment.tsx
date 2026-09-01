import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'wouter';
import {
  ArrowRight,
  Blocks,
  Boxes,
  Check,
  Cpu,
  CreditCard,
  Gauge,
  Globe,
  Layers,
  LayoutTemplate,
  LineChart,
  Lock,
  MonitorSmartphone,
  Search,
  ShoppingCart,
  Sparkles,
  Store,
  Timer,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  SiCloudflare,
  SiFramer,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiSanity,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiWordpress,
} from 'react-icons/si';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { ClientResults } from '@/components/home/ClientResults';
import { Faq } from '@/components/home/Faq';
import { TrustSignals } from '@/components/home/TrustSignals';
import { Contact } from '@/components/home/Contact';
import { fallbackWebsiteFaqs } from '@/lib/content-fallbacks';

const buildTypes = [
  {
    icon: Globe,
    title: 'Business & marketing sites',
    desc: 'The site that convinces a buyer you are worth talking to — fast, clear, and built to convert.',
    points: ['Custom design', 'CMS editing', 'Lead capture'],
  },
  {
    icon: LayoutTemplate,
    title: 'Landing pages & campaigns',
    desc: 'Single-purpose pages built around one offer, wired to your ads and analytics from day one.',
    points: ['A/B ready', 'Conversion tracking', 'Fast turnaround'],
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce storefronts',
    desc: 'Shopify, WooCommerce, or a custom headless store with the checkout flow your margins need.',
    points: ['Payments', 'Inventory sync', 'Abandoned cart flows'],
  },
  {
    icon: Layers,
    title: 'Web applications',
    desc: 'Dashboards, portals, and internal tools with real logins, roles, and data behind them.',
    points: ['Auth & roles', 'Live data', 'Admin panels'],
  },
  {
    icon: Users,
    title: 'Customer & partner portals',
    desc: 'A private area where clients track orders, download documents, and raise requests themselves.',
    points: ['Self-service', 'Document vault', 'Ticketing'],
  },
  {
    icon: Wrench,
    title: 'Rescue & redesign',
    desc: 'Slow, dated, or broken site? We audit it, keep the pages that earn traffic, and rebuild the rest.',
    points: ['SEO-safe migration', 'Speed fixes', 'Redirect mapping'],
  },
];

const anatomy = [
  {
    icon: Zap,
    title: 'Loads in under a second',
    desc: 'Code splitting, image optimisation, edge caching, and zero blocking scripts. Speed is a design constraint, not a cleanup task.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Designed mobile-first',
    desc: 'Most of your visitors arrive on a phone on a mid-range connection. That is the device we design for first.',
  },
  {
    icon: Search,
    title: 'Search-ready at launch',
    desc: 'Semantic markup, structured data, sitemaps, canonical tags, Open Graph cards, and analytics wired up before go-live.',
  },
  {
    icon: Blocks,
    title: 'Your team edits the content',
    desc: 'A CMS or admin panel for text, images, blog posts, and case studies. No developer in the loop for a price change.',
  },
  {
    icon: Sparkles,
    title: 'AI built in, not bolted on',
    desc: 'An assistant that answers visitor questions and books calls, using the same knowledge base as your other channels.',
  },
  {
    icon: Lock,
    title: 'Secure and accessible',
    desc: 'HTTPS, security headers, spam-protected forms, keyboard navigation, and WCAG AA contrast throughout.',
  },
];

const scores = [
  { label: 'Performance', value: 98, note: 'Lighthouse, mobile' },
  { label: 'Accessibility', value: 96, note: 'WCAG AA baseline' },
  { label: 'Best practices', value: 100, note: 'Security & modern APIs' },
  { label: 'SEO', value: 100, note: 'Crawlable & structured' },
];

const process = [
  {
    step: 'Discover',
    days: 'Days 1–3',
    desc: 'We learn what the site has to achieve, who it speaks to, and what your competitors already own.',
  },
  {
    step: 'Design',
    days: 'Week 1–2',
    desc: 'Wireframes, then a full visual design of every key page. You approve the look before a line of code.',
  },
  {
    step: 'Build',
    days: 'Week 2–4',
    desc: 'Pixel-accurate front end, CMS wiring, forms, integrations, and a staging link you can watch grow daily.',
  },
  {
    step: 'Launch',
    days: 'Week 4–5',
    desc: 'Performance pass, SEO checks, redirects, analytics, and a supervised go-live with rollback ready.',
  },
  {
    step: 'Grow',
    days: 'Ongoing',
    desc: 'Monthly reporting, content support, speed monitoring, and iterative improvements based on real traffic.',
  },
];

const stack = [
  { icon: SiReact, name: 'React', color: '#61DAFB' },
  { icon: SiNextdotjs, name: 'Next.js', color: '#1F1F1F' },
  { icon: SiTypescript, name: 'TypeScript', color: '#3178C6' },
  { icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
  { icon: SiVite, name: 'Vite', color: '#646CFF' },
  { icon: SiFramer, name: 'Motion', color: '#0055FF' },
  { icon: SiSanity, name: 'Sanity CMS', color: '#F03E2F' },
  { icon: SiWordpress, name: 'WordPress', color: '#21759B' },
  { icon: SiStripe, name: 'Stripe', color: '#635BFF' },
  { icon: SiPostgresql, name: 'PostgreSQL', color: '#4169E1' },
  { icon: SiVercel, name: 'Vercel', color: '#1F1F1F' },
  { icon: SiCloudflare, name: 'Cloudflare', color: '#F38020' },
];

const packages = [
  {
    name: 'Launch',
    tag: 'For a first professional presence',
    timeline: '2–3 weeks',
    features: [
      'Up to 6 custom-designed pages',
      'Mobile-first responsive build',
      'Contact form with phone capture',
      'Basic SEO setup + sitemap',
      'Analytics and search console',
      '30 days of post-launch support',
    ],
    icon: Store,
    featured: false,
  },
  {
    name: 'Growth',
    tag: 'For businesses that sell through the site',
    timeline: '4–6 weeks',
    features: [
      'Everything in Launch',
      'Up to 15 pages + blog / case studies',
      'CMS so your team edits everything',
      'AI website assistant + lead routing',
      'CRM, WhatsApp, and payment integrations',
      'Advanced SEO, schema, and speed tuning',
      '90 days of support and reporting',
    ],
    icon: LineChart,
    featured: true,
  },
  {
    name: 'Custom',
    tag: 'For portals, stores, and web apps',
    timeline: 'Scoped per project',
    features: [
      'Everything in Growth',
      'Logins, roles, and permissions',
      'Custom database and API layer',
      'E-commerce or booking engine',
      'Third-party system integrations',
      'Dedicated staging and CI pipeline',
      'Ongoing retainer available',
    ],
    icon: Boxes,
    featured: false,
  },
];

const heroStats = [
  { icon: Timer, value: '<1s', label: 'Typical load time' },
  { icon: Gauge, value: '90+', label: 'Lighthouse on mobile' },
  { icon: Cpu, value: '2–6 wk', label: 'Design to launch' },
];

function ScoreRing({ value, label, note, delay }: { value: number; label: string; note: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);
  const circumference = 2 * Math.PI * 42;

  useEffect(() => {
    if (!inView) return;
    let frame: number;
    let start: number | undefined;
    const step = (ts: number) => {
      if (start === undefined) start = ts;
      const p = Math.min((ts - start) / 1400, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - p, 4))));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center"
    >
      <div className="relative mb-4 h-28 w-28">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="7" />
          <motion.circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={inView ? { strokeDashoffset: circumference * (1 - value / 100) } : {}}
            transition={{ duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-heading text-2xl font-bold text-white">
          {display}
        </span>
      </div>
      <p className="font-heading text-sm font-semibold text-white">{label}</p>
      <p className="mt-1 text-xs text-gray-500">{note}</p>
    </motion.div>
  );
}

function BrowserMockup() {
  return (
    <motion.div
      className="mt-14 overflow-hidden rounded-3xl border border-border bg-card shadow-clay"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-3 border-b border-border bg-muted/70 px-5 py-3.5">
        <span className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-[#F5544C]" />
          <span className="h-3 w-3 rounded-full bg-[#F5BE4F]" />
          <span className="h-3 w-3 rounded-full bg-[#4FC46B]" />
        </span>
        <span className="mx-auto flex max-w-sm flex-1 items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-xs text-secondary-foreground">
          <Lock size={11} className="text-[#4FC46B]" />
          yourbusiness.com
        </span>
        <span className="hidden font-mono text-[0.62rem] uppercase tracking-[0.14em] text-secondary-foreground sm:inline">
          98 / 100
        </span>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-[1.1fr_0.9fr] md:p-9">
        <div>
          <div className="mb-4 h-2.5 w-24 rounded-full bg-primary/40" />
          <div className="mb-3 h-7 w-full rounded-lg bg-foreground/[0.09]" />
          <div className="mb-3 h-7 w-4/5 rounded-lg bg-foreground/[0.09]" />
          <div className="mb-6 h-4 w-3/5 rounded-lg bg-foreground/[0.05]" />
          <div className="flex gap-3">
            <div className="h-10 w-32 rounded-full bg-foreground" />
            <div className="h-10 w-28 rounded-full border border-border bg-background" />
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border bg-background/70 p-3">
                <stat.icon size={15} className="mb-2 text-primary" />
                <p className="font-heading text-base font-bold text-foreground">{stat.value}</p>
                <p className="text-[0.62rem] leading-4 text-secondary-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(150deg,_rgba(211,106,38,0.14),_rgba(38,70,57,0.12))] p-5">
          <div className="mb-4 h-3 w-20 rounded-full bg-foreground/15" />
          <div className="space-y-3">
            {[92, 76, 84, 61].map((w, i) => (
              <motion.div
                key={i}
                className="h-9 rounded-lg border border-border/60 bg-card/80"
                style={{ width: `${w}%` }}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.12 }}
              />
            ))}
          </div>
          <motion.div
            className="mt-5 flex items-center gap-2 rounded-xl bg-foreground px-4 py-3 text-background"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            <Sparkles size={15} className="text-primary" />
            <span className="text-xs">Assistant: “Want a quote for this?”</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function WebDevelopment() {
  return (
    <PageLayout>
      <PageHero
        breadcrumb="Website Development"
        eyebrow="Website Development"
        title={
          <>
            Websites that load fast,
            <span className="block text-primary">read well, and actually sell.</span>
          </>
        }
        description="Design, build, and launch — from a five-page business site to a full customer portal. Every build ships fast on mobile, ranks properly, and gives your team the controls to run it without calling a developer."
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:shadow-clay-hover md:text-base"
              data-testid="webdev-cta-primary"
            >
              Start your website
              <ArrowRight size={17} />
            </Link>
            <a
              href="#packages"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-foreground hover:bg-card md:text-base"
            >
              See packages
            </a>
          </>
        }
      >
        <BrowserMockup />
      </PageHero>

      {/* What we build */}
      <section className="border-y border-border bg-muted/50 py-24 md:py-28">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-14 max-w-3xl">
            <motion.p
              className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              What we build
            </motion.p>
            <motion.h2
              className="mb-5 font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              Six kinds of build, one standard.
            </motion.h2>
            <motion.p
              className="text-lg leading-8 text-secondary-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Whether it is a brochure site or a logged-in portal, the same rules apply: fast, clear,
              measurable, and yours to control.
            </motion.p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {buildTypes.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
                className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-clay"
                data-testid={`webdev-build-${idx}`}
              >
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon size={22} />
                </span>
                <h3 className="mb-3 font-heading text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mb-6 flex-grow text-sm leading-6 text-secondary-foreground">
                  {item.desc}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 border-t border-border pt-5">
                  {item.points.map((point) => (
                    <span
                      key={point}
                      className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {point}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Anatomy */}
      <section className="bg-background py-24 md:py-28">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <motion.p
                className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5 }}
              >
                Inside every build
              </motion.p>
              <motion.h2
                className="font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
              >
                The parts you cannot see
                <span className="block text-primary">are the parts that pay off.</span>
              </motion.h2>
            </div>
            <motion.p
              className="max-w-xl text-lg leading-8 text-secondary-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              A pretty site that loads in four seconds loses money quietly. These six things are
              standard on every project, not upsells.
            </motion.p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {anatomy.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.07 }}
                className="group rounded-2xl border border-border bg-card/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-card hover:shadow-clay"
              >
                <item.icon
                  size={24}
                  className="mb-4 text-secondary-foreground transition-colors group-hover:text-primary"
                />
                <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-6 text-secondary-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scores */}
      <section className="relative overflow-hidden bg-foreground py-24 text-background md:py-28">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px]" />
        <div className="pointer-events-none absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative z-10 mx-auto px-6 md:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <div>
              <motion.p
                className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5 }}
              >
                Performance we hold ourselves to
              </motion.p>
              <motion.h2
                className="mb-6 font-serif text-5xl font-semibold leading-[0.96] text-white md:text-6xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
              >
                We do not launch a slow website.
              </motion.h2>
              <motion.p
                className="mb-8 max-w-xl text-lg leading-8 text-gray-400"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Before go-live, every site is measured on a throttled mobile connection. If it does
                not clear our bar, it does not ship — and you get the report either way.
              </motion.p>
              <ul className="space-y-3">
                {[
                  'Real-device testing, not just desktop Chrome',
                  'Core Web Vitals monitored after launch, not just before',
                  'A written performance report handed over with the site',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-6 text-gray-300">
                    <Check size={17} className="mt-0.5 flex-shrink-0 text-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {scores.map((score, idx) => (
                <ScoreRing key={score.label} {...score} delay={idx * 0.12} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-border bg-muted/50 py-24 md:py-28">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-14 max-w-3xl">
            <motion.p
              className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              How it runs
            </motion.p>
            <motion.h2
              className="font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              Five stages. No surprises.
            </motion.h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {process.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <h3 className="font-heading text-lg font-semibold text-foreground">{stage.step}</h3>
                <p className="mb-3 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-primary">
                  {stage.days}
                </p>
                <p className="text-sm leading-6 text-secondary-foreground">{stage.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="bg-background py-20">
        <div className="container mx-auto px-6 md:px-12">
          <motion.p
            className="mb-8 text-center text-sm font-medium uppercase tracking-widest text-secondary-foreground"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            The stack we build on
          </motion.p>
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {stack.map((tool, idx) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: (idx % 6) * 0.05 }}
                className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-card hover:shadow-sm"
                title={tool.name}
              >
                <tool.icon
                  size={30}
                  style={{ color: tool.color }}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
                <span className="text-xs font-medium text-secondary-foreground">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="border-y border-border bg-muted/50 py-24 md:py-28">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-14 max-w-3xl">
            <motion.p
              className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              Packages
            </motion.p>
            <motion.h2
              className="mb-5 font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              Pick the scope. We quote a fixed price.
            </motion.h2>
            <motion.p
              className="text-lg leading-8 text-secondary-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Every package is quoted as a fixed number after a short call, so you know the cost
              before anything starts. Hosting and domain are billed at cost, in your own accounts.
            </motion.p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {packages.map((pkg, idx) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className={`relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                  pkg.featured
                    ? 'border-primary/40 bg-foreground text-background shadow-clay'
                    : 'border-border bg-card shadow-sm hover:border-primary/30 hover:shadow-clay'
                }`}
                data-testid={`webdev-package-${idx}`}
              >
                {pkg.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-primary px-3.5 py-1.5 font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white">
                    Most chosen
                  </span>
                )}

                <span
                  className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${
                    pkg.featured ? 'bg-primary/20 text-primary' : 'bg-primary/10 text-primary'
                  }`}
                >
                  <pkg.icon size={22} />
                </span>

                <h3
                  className={`font-heading text-2xl font-bold ${
                    pkg.featured ? 'text-white' : 'text-foreground'
                  }`}
                >
                  {pkg.name}
                </h3>
                <p
                  className={`mb-5 text-sm ${
                    pkg.featured ? 'text-gray-400' : 'text-secondary-foreground'
                  }`}
                >
                  {pkg.tag}
                </p>

                <p
                  className={`mb-6 inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] ${
                    pkg.featured
                      ? 'bg-white/10 text-primary'
                      : 'border border-border bg-muted text-secondary-foreground'
                  }`}
                >
                  <Timer size={13} />
                  {pkg.timeline}
                </p>

                <ul className="mb-8 flex-grow space-y-3">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-3 text-sm leading-6 ${
                        pkg.featured ? 'text-gray-300' : 'text-secondary-foreground'
                      }`}
                    >
                      <Check size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 md:text-base ${
                    pkg.featured
                      ? 'bg-primary text-white hover:bg-primary/90'
                      : 'bg-foreground text-background hover:bg-accent'
                  }`}
                >
                  Get a quote
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ClientResults
        category="website"
        eyebrow="Website results"
        title="Sites we shipped, and what moved."
        description="A website is worth what it earns. These are the numbers our clients tracked after launch."
      />

      <TrustSignals />

      <Faq
        topic="website"
        title="Website questions, answered plainly."
        description="The things every business asks us before a website project starts."
        fallback={fallbackWebsiteFaqs}
      />

      <Contact source="website-development" />
    </PageLayout>
  );
}
