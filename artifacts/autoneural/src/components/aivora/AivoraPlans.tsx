import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Check, Info, Minus } from 'lucide-react';

/**
 * Figures come from the Aivora subscription plan sheet (v1.0, 21 Aug 2026).
 * All prices are per month and exclude GST; keep this file and that document
 * in step, because the plan names and numbers are quoted to clients.
 */

type Plan = {
  name: string;
  summary: string;
  /** Set on open-ended tiers so “from” does not compete with the figure. */
  pricePrefix?: string;
  price: string;
  priceNote: string;
  setup: string;
  setupWas?: string;
  setupNote?: string;
  minutes: string;
  overage: string;
  popular?: boolean;
  includes: string[];
  excludes?: string[];
};

const plans: Plan[] = [
  {
    name: 'Starter',
    summary: 'For solo operators and small businesses who mainly need missed calls answered.',
    price: '₹3,000',
    priceNote: 'per month',
    setup: '₹15,000',
    minutes: '100 minutes a month (~35 calls)',
    overage: '₹22 / minute',
    includes: [
      '1 AI agent, 1 phone number',
      '2 CRM users, 1,000 contacts',
      'Inbound answering + missed-call callback',
      'Recordings and transcripts, 90-day retention',
      'CRM: contacts, 1 pipeline, tasks, notes, auto call-log',
      '1 web lead-capture form',
      'Basic dashboard',
      'Email support, 48h response',
    ],
    excludes: ['Outbound campaigns'],
  },
  {
    name: 'Growth',
    summary:
      'The core product. Everything a business needs to run inbound and outbound calling on autopilot.',
    price: '₹15,000',
    priceNote: 'per month',
    setup: '₹20,000',
    setupWas: '₹40,000',
    setupNote: 'Founding-client price — first 10 businesses only.',
    minutes: '600 minutes a month (~200 calls)',
    overage: '₹18 / minute',
    popular: true,
    includes: [
      '3 AI agents, 2 phone numbers',
      '10 CRM users, 25,000 contacts',
      'Inbound answering + outbound campaigns',
      'DLT-registered routing, DND scrubbing, 9am–9pm calling window, consent register, opt-out handling',
      'Automated WhatsApp follow-up after every call',
      'Workflow rules, reminders, re-attempt logic',
      '2-way calendar sync — the agent books directly',
      'API, webhooks, web forms, IndiaMART and Meta Lead Ads',
      'Full analytics: connect rate, outcomes, cost per call, agent performance',
      'Email + WhatsApp support, 8h response',
      'Quarterly script optimisation review',
    ],
  },
  {
    name: 'Custom',
    summary: 'For businesses needing scale, multiple languages, or deep integration.',
    pricePrefix: 'from',
    price: '₹45,000',
    priceNote: 'per month, quoted per business',
    setup: 'from ₹1,00,000',
    minutes: 'Volume-priced minutes',
    overage: '₹12–15 / minute',
    includes: [
      'Everything in Growth as the baseline',
      'Unlimited AI agents and CRM users',
      'Unlimited phone numbers, multi-department',
      'Unlimited contacts',
      'Hindi, Bengali, Tamil, Marathi and more on request',
      "Custom build into your ERP, telephony or billing",
      'Dedicated database option',
      'Named account manager, 99.9% SLA, 4h response',
    ],
  },
];

const addOns = [
  ['Extra 500 minutes', '₹8,000'],
  ['Extra AI agent', '₹4,999 / month'],
  ['Extra phone number', '₹999 / month'],
  ['Extra 5 CRM users', '₹2,499 / month'],
  ['Custom integration', '₹25,000 – ₹1,00,000 one-time'],
  ['DLT + telemarketer registration, handled for you', '₹9,999 one-time'],
  ['Script rework', '₹9,999'],
  ['Team training, 2 hours', '₹7,999'],
];

const rules = [
  'Setup fee is collected in full before configuration begins.',
  'Minutes are never sold as unlimited on any plan.',
  'Usage auto-pauses at 150% of your bundle pending your confirmation, so overage never arrives as a surprise invoice.',
  'The Growth founding-client setup price applies to the first 10 signed businesses; the ₹40,000 list price resumes after that.',
];

export function AivoraPlans() {
  return (
    <section
      id="aivora-plans"
      className="border-y border-border bg-secondary/40 py-24 md:py-28"
      data-testid="aivora-plans"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-14 max-w-3xl">
          <motion.p
            className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            Plans
          </motion.p>
          <motion.h2
            className="mb-5 font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            Start small. Grow without friction.
          </motion.h2>
          <motion.p
            className="max-w-2xl text-lg leading-8 text-secondary-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Every plan includes the calling agent and the CRM. You choose the call volume and team
            size that fit today. All prices are per month and exclude GST.
          </motion.p>
        </div>

        <div className="grid items-stretch gap-4 lg:grid-cols-3 lg:gap-5">
          {plans.map((plan, index) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex h-full flex-col rounded-3xl border p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? 'border-aivora/60 bg-card shadow-clay lg:-translate-y-4 lg:hover:-translate-y-5'
                  : 'border-border bg-card/70 hover:border-aivora/40 hover:bg-card hover:shadow-clay'
              }`}
            >
              {plan.popular && (
                <span className="absolute right-6 top-6 rounded-full bg-[linear-gradient(100deg,#C9A063,#A67C3D)] px-3 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white">
                  Most popular
                </span>
              )}

              <p className="font-heading text-base font-semibold text-foreground">{plan.name}</p>
              <p className="mt-3 min-h-16 max-w-xs text-sm leading-6 text-secondary-foreground">
                {plan.summary}
              </p>

              <div className="mt-6 border-b border-border pb-6">
                <div className="flex items-end gap-2">
                  {plan.pricePrefix && (
                    <span className="pb-2 text-sm font-medium text-secondary-foreground">
                      {plan.pricePrefix}
                    </span>
                  )}
                  <span className="aivora-numerals whitespace-nowrap font-serif text-5xl font-semibold leading-none tracking-tight text-foreground">
                    {plan.price}
                  </span>
                  <span className="pb-1 text-xs leading-snug text-secondary-foreground">
                    {plan.priceNote}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-5 text-secondary-foreground">
                  Setup fee{' '}
                  {plan.setupWas && (
                    <span className="text-secondary-foreground/60 line-through">
                      {plan.setupWas}
                    </span>
                  )}{' '}
                  <span className="font-semibold text-foreground">{plan.setup}</span> one-time
                </p>
                {plan.setupNote && (
                  <p className="mt-1.5 inline-flex rounded-full bg-aivora/10 px-2.5 py-1 font-mono text-[0.58rem] font-bold uppercase tracking-[0.1em] text-aivora-deep">
                    {plan.setupNote}
                  </p>
                )}
              </div>

              <dl className="mt-6 space-y-2.5 rounded-2xl bg-aivora/[0.07] p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-xs text-secondary-foreground">Included</dt>
                  <dd className="text-right text-xs font-semibold text-foreground">
                    {plan.minutes}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-xs text-secondary-foreground">Beyond that</dt>
                  <dd className="text-right text-xs font-semibold text-foreground">
                    {plan.overage}
                  </dd>
                </div>
              </dl>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-6 text-secondary-foreground"
                  >
                    <Check size={15} className="mt-1 flex-shrink-0 text-aivora-deep" />
                    {item}
                  </li>
                ))}
                {plan.excludes?.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-6 text-secondary-foreground/60"
                  >
                    <Minus size={15} className="mt-1 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                  plan.popular
                    ? 'bg-foreground text-background shadow-clay hover:bg-accent hover:shadow-clay-hover'
                    : 'border border-border bg-card/70 text-foreground hover:border-foreground hover:bg-card'
                }`}
              >
                {plan.name === 'Custom' ? 'Request a quote' : `Start on ${plan.name}`}
                <ArrowRight size={16} />
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-border bg-card/70 p-8 backdrop-blur-sm"
          >
            <h3 className="mb-1 font-heading text-base font-semibold text-foreground">
              Add-ons, available on every plan
            </h3>
            <p className="mb-6 text-sm text-secondary-foreground">
              Bolt on what you need instead of moving up a tier for one thing.
            </p>
            <dl className="divide-y divide-border">
              {addOns.map(([item, price]) => (
                <div key={item} className="flex items-baseline justify-between gap-6 py-3">
                  <dt className="text-sm leading-6 text-secondary-foreground">{item}</dt>
                  <dd className="aivora-numerals whitespace-nowrap text-sm font-semibold text-foreground">
                    {price}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-3xl border border-border bg-card/70 p-8 backdrop-blur-sm"
          >
            <h3 className="mb-1 flex items-center gap-2 font-heading text-base font-semibold text-foreground">
              <Info size={16} className="text-aivora-deep" />
              The rules, on every plan
            </h3>
            <p className="mb-6 text-sm text-secondary-foreground">
              Worth reading once. They are the same whichever tier you pick.
            </p>
            <ul className="space-y-4">
              {rules.map((rule) => (
                <li
                  key={rule}
                  className="flex gap-3 text-sm leading-6 text-secondary-foreground"
                >
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-aivora" />
                  {rule}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-border pt-5 text-sm leading-6 text-secondary-foreground">
              Not sure which tier fits your call volume?{' '}
              <Link href="/contact" className="font-semibold text-aivora-deep hover:text-foreground">
                Tell us your numbers
              </Link>{' '}
              and we will say plainly which one to start on.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
