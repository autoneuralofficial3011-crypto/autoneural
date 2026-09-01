import { motion } from 'framer-motion';
import {
  ArrowRight,
  BellRing,
  BookOpenCheck,
  Braces,
  CalendarClock,
  FileSearch,
  Fingerprint,
  GitBranch,
  Handshake,
  Languages,
  Layers,
  MailCheck,
  ShieldCheck,
  Sparkles,
  Timer,
  Workflow,
} from 'lucide-react';

const highlights = [
  {
    icon: Handshake,
    title: 'Hybrid AI + live agent',
    desc: 'The bot handles the routine. The moment a conversation needs a person, it hands over with the full transcript, customer record, and a suggested reply already drafted.',
    points: ['Instant human takeover', 'Shared inbox for your team', 'Zero context lost'],
  },
  {
    icon: BookOpenCheck,
    title: 'Trained on your business',
    desc: 'We feed it your catalogue, price lists, SOPs, PDFs, past tickets, and website. It answers from your material — with source citations — instead of guessing.',
    points: ['Docs, sheets & site ingestion', 'Cited answers', 'Guard-railed against invented facts'],
  },
];

const features = [
  { icon: GitBranch, title: 'Condition-based flows', desc: 'Different journeys for different answers, plans, and customer tiers.' },
  { icon: Languages, title: 'Multilingual', desc: 'English, Hindi, Bengali, Arabic and more — including full RTL support.' },
  { icon: MailCheck, title: 'Automated follow-ups', desc: 'Email and WhatsApp sequences that chase quiet leads for you.' },
  { icon: Fingerprint, title: 'Email & mobile OTP', desc: 'Dual verification before the bot reveals account-level information.' },
  { icon: ShieldCheck, title: 'Data masking', desc: 'Card, ID, and phone numbers masked in transcripts and exports.' },
  { icon: CalendarClock, title: 'Booking & scheduling', desc: 'Real-time calendar slots, reminders, and automatic rescheduling.' },
  { icon: Workflow, title: 'Action-taking agents', desc: 'Creates the ticket, updates the CRM, raises the invoice — not just chat.' },
  { icon: FileSearch, title: 'Document understanding', desc: 'Reads invoices, POs, and forms a customer sends mid-conversation.' },
  { icon: BellRing, title: 'Smart notifications', desc: 'Alerts to your team the moment a high-value lead starts chatting.' },
  { icon: Braces, title: 'Custom API actions', desc: 'Any internal system with an endpoint becomes a bot capability.' },
  { icon: Timer, title: 'Sub-second replies', desc: 'Cached retrieval and streaming responses keep waiting time near zero.' },
  { icon: Layers, title: 'Multi-agent routing', desc: 'Sales, support, and billing agents in one bot, each with its own rules.' },
];

export function ChatbotFeatures() {
  return (
    <section
      id="chatbot-features"
      className="bg-background py-24 md:py-28"
      data-testid="chatbot-features-section"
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
            Feature Rich AI Chatbot
          </motion.p>
          <motion.h2
            className="mb-5 font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            Everything the conversation needs. Nothing you have to babysit.
          </motion.h2>
          <motion.p
            className="text-lg leading-8 text-secondary-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            A chatbot is only useful if it can finish the job. Ours answers, verifies, books, updates
            your systems, and knows exactly when to bring in a human.
          </motion.p>
        </div>

        {/* Two big highlights */}
        <div className="mb-6 grid gap-6 lg:grid-cols-2">
          {highlights.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-clay md:p-10"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-primary/[0.06] blur-2xl transition-opacity duration-500 group-hover:opacity-70" />
              <div className="relative">
                <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <item.icon size={26} />
                </span>
                <h3 className="mb-3 font-heading text-2xl font-semibold text-foreground md:text-3xl">
                  {item.title}
                </h3>
                <p className="mb-6 max-w-lg text-base leading-7 text-secondary-foreground">
                  {item.desc}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3.5 py-2 text-xs font-medium text-secondary-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
              className="group rounded-2xl border border-border bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-card hover:shadow-clay"
              data-testid={`chatbot-feature-${idx}`}
            >
              <feature.icon
                size={24}
                className="mb-4 text-secondary-foreground transition-colors group-hover:text-primary"
              />
              <h4 className="mb-2 font-heading text-base font-semibold text-foreground">
                {feature.title}
              </h4>
              <p className="text-sm leading-6 text-secondary-foreground">{feature.desc}</p>
            </motion.div>
          ))}

          <motion.a
            href="/contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="group flex flex-col justify-between rounded-2xl border border-primary/30 bg-foreground p-6 text-background transition-all duration-300 hover:-translate-y-1 hover:shadow-clay-hover sm:col-span-2 lg:col-span-1"
            data-testid="chatbot-feature-more"
          >
            <div>
              <Sparkles size={24} className="mb-4 text-primary" />
              <h4 className="mb-2 font-heading text-xl font-semibold text-white">
                50+ more features
              </h4>
              <p className="text-sm leading-6 text-gray-400">
                Sentiment scoring, A/B tested flows, on-premise deployment, custom analytics, role
                permissions, and whatever else your process needs.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Ask us about yours
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
