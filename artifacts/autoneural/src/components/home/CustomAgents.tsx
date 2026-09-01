import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Blocks,
  ClipboardList,
  Cog,
  MessageSquareQuote,
  Rocket,
  ShieldCheck,
  Sparkles,
  Wand2,
} from 'lucide-react';

const rotatingRoles = [
  'sales agent',
  'WhatsApp assistant',
  'support desk',
  'voice caller',
  'operations agent',
  'internal copilot',
];

const pillars = [
  {
    icon: ClipboardList,
    title: 'Built from your requirements',
    desc: 'We start with your process, your words, and your edge cases — not a template someone else outgrew.',
  },
  {
    icon: Blocks,
    title: 'Your data, your tone',
    desc: 'Trained on your catalogue, SOPs, and past conversations so it sounds like your business, not a generic bot.',
  },
  {
    icon: Cog,
    title: 'It does the work',
    desc: 'Books, updates, refunds, escalates, files. An agent that only talks is only half a solution.',
  },
  {
    icon: ShieldCheck,
    title: 'You stay in control',
    desc: 'Approval steps, guardrails, audit logs, and a human handover path on every critical action.',
  },
];

const steps = [
  { label: 'You describe the job', note: '“Answer order questions on WhatsApp and log them in Zoho.”' },
  { label: 'We map the flow', note: 'Decisions, data sources, tools, and the handover rules.' },
  { label: 'We build & train', note: 'Your documents, your systems, your tone of voice.' },
  { label: 'Live in 2–4 weeks', note: 'Tested, measured, and improved after launch.' },
];

export function CustomAgents() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setRoleIndex((i) => (i + 1) % rotatingRoles.length),
      2400,
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="custom-agents"
      className="relative overflow-hidden border-y border-primary/20 py-24 md:py-28"
      data-testid="custom-agents-section"
    >
      <div className="absolute inset-0 bg-[linear-gradient(125deg,_rgba(238,221,196,0.85)_0%,_rgba(250,247,239,0.95)_45%,_rgba(230,214,190,0.9)_100%)]" />
      <div className="pointer-events-none absolute -left-24 -top-24 h-[460px] w-[460px] rounded-full bg-primary/[0.12] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-[420px] w-[420px] rounded-full bg-accent/[0.12] blur-3xl" />

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <motion.p
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/80 px-4 py-2 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-primary shadow-sm backdrop-blur"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles size={13} />
              Custom-built · Not off the shelf
            </motion.p>

            <motion.h2
              className="mb-6 font-serif text-[clamp(2.7rem,5.4vw,4.6rem)] font-semibold leading-[0.94] text-foreground"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.65 }}
            >
              We build custom AI agents and chatbots
              <span className="block text-primary">exactly to your requirements.</span>
            </motion.h2>

            <motion.div
              className="mb-7 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-heading text-xl font-semibold text-foreground md:text-2xl"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="text-secondary-foreground">Tell us what it should do —</span>
              <span className="relative inline-flex h-9 min-w-[13rem] items-baseline overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingRoles[roleIndex]}
                    initial={{ y: 26, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -26, opacity: 0 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 whitespace-nowrap text-primary"
                  >
                    {rotatingRoles[roleIndex]}.
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            <motion.p
              className="mb-9 max-w-xl text-lg leading-8 text-secondary-foreground"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              Most businesses do not fit a ready-made bot. So we build yours around your actual
              process — the questions your customers really ask, the systems you really use, and the
              rules your team really follows.
            </motion.p>

            <motion.div
              className="flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:shadow-clay-hover md:text-base"
                data-testid="custom-agents-cta"
              >
                <Wand2 size={17} />
                Describe your agent
              </a>
              <a
                href="/ai-chatbots"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-foreground hover:bg-card md:text-base"
              >
                See what they can do
                <ArrowRight size={17} />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-3xl border border-border bg-card/85 p-7 shadow-clay backdrop-blur-sm md:p-9"
          >
            <div className="mb-7 flex items-start gap-3 rounded-2xl border border-primary/25 bg-primary/[0.07] p-5">
              <MessageSquareQuote size={20} className="mt-0.5 flex-shrink-0 text-primary" />
              <p className="text-sm leading-6 text-foreground">
                “We need something that answers dealer queries on WhatsApp in Hindi and English,
                checks stock in our ERP, and tells sales when an order is over ₹5 lakh.”
              </p>
            </div>

            <ol className="relative space-y-6 border-l border-border pl-7">
              {steps.map((step, idx) => (
                <li key={step.label} className="relative">
                  <span className="absolute -left-[2.19rem] flex h-6 w-6 items-center justify-center rounded-full border border-primary/40 bg-card font-mono text-[0.62rem] font-bold text-primary">
                    {idx + 1}
                  </span>
                  <p className="font-heading text-base font-semibold text-foreground">{step.label}</p>
                  <p className="mt-1 text-sm leading-6 text-secondary-foreground">{step.note}</p>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex items-center gap-3 rounded-2xl bg-foreground p-5 text-background">
              <Rocket size={20} className="flex-shrink-0 text-primary" />
              <p className="text-sm leading-6 text-gray-300">
                Fixed scope, fixed timeline, and a working demo before you commit to the full build.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-card hover:shadow-clay"
            >
              <pillar.icon size={24} className="mb-4 text-primary" />
              <h3 className="mb-2 font-heading text-base font-semibold text-foreground">
                {pillar.title}
              </h3>
              <p className="text-sm leading-6 text-secondary-foreground">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
