import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Boxes, PhoneCall, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { AivoraMark } from '@/components/aivora/AivoraWordmark';

const lineage = [
  {
    icon: Boxes,
    title: 'A product, not a project',
    desc: 'The calling agent, the CRM and the automations already exist. You configure them for your business instead of commissioning them from scratch.',
  },
  {
    icon: Wrench,
    title: 'Still Autoneural underneath',
    desc: 'The same team that builds custom agents builds Aivora. If your call flow needs something the product does not do yet, we build that too.',
  },
  {
    icon: ShieldCheck,
    title: 'Your data stays yours',
    desc: 'Your numbers, recordings, transcripts and customer records belong to you, exportable at any time — the same handover terms as every Autoneural project.',
  },
];

const comparison = [
  {
    label: 'Start with Aivora when',
    tone: 'aivora' as const,
    points: [
      'Calls are being missed, or returned too late to matter',
      'Leads sit in a spreadsheet until someone finds time',
      'You want a phone agent running in days, not a scoping cycle',
    ],
  },
  {
    label: 'Start with a custom build when',
    tone: 'neutral' as const,
    points: [
      'The work is chat, documents or back-office rather than calls',
      'The process is unusual enough that no product will fit it',
      'It has to live entirely inside systems you already run',
    ],
  },
];

/**
 * The introduction. A visitor arriving here from an ad has never heard of
 * Aivora, and a visitor arriving from the Autoneural home page needs to know
 * how a product fits a studio that sells custom work — so this section answers
 * both before any feature is mentioned.
 */
export function AivoraIntro() {
  return (
    <section
      id="aivora-intro"
      className="relative overflow-hidden border-y border-aivora/25 py-24 md:py-28"
      data-testid="aivora-intro"
    >
      <div className="absolute inset-0 bg-[linear-gradient(125deg,_rgba(238,221,196,0.85)_0%,_rgba(250,247,239,0.95)_45%,_rgba(230,214,190,0.9)_100%)]" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-aivora/[0.16] blur-3xl" />

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
          <div>
            <motion.p
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-aivora/40 bg-card/80 px-4 py-2 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-aivora-deep shadow-sm backdrop-blur"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles size={13} />
              Introducing Autoneural's Aivora
            </motion.p>

            <motion.h2
              className="mb-6 font-serif text-[clamp(2.5rem,5vw,4.3rem)] font-semibold leading-[0.95] text-foreground"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.65 }}
            >
              Autoneural builds AI agents to order.
              <span className="block text-primary">Aivora is the one we built for the phone.</span>
            </motion.h2>

            <motion.div
              className="mb-9 max-w-xl space-y-5 text-lg leading-8 text-secondary-foreground"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p>
                Every business we work with loses the same thing: the enquiry that came in at 8 PM,
                the quote nobody followed up, the caller who rang twice and then rang a competitor.
                Chat agents solve part of it. The phone was still on its own.
              </p>
              <p>
                So Aivora is a finished product rather than a proposal — a calling agent, a CRM that
                fills itself in from the conversation, and the automations that carry the next step
                forward. You set the greeting, the questions and the rules; it does the calling.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:shadow-clay-hover md:text-base"
              >
                <PhoneCall size={17} />
                Talk to us about Aivora
              </Link>
              <Link
                href="/ai-chatbots"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-foreground hover:bg-card md:text-base"
              >
                See our custom agents
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-3xl border border-border bg-card/85 p-7 shadow-clay backdrop-blur-sm md:p-9"
          >
            <div className="mb-7 flex items-center gap-3 border-b border-border pb-6">
              <AivoraMark className="h-10 w-10" />
              <div>
                <p className="font-heading text-base font-semibold text-foreground">
                  Where Aivora fits
                </p>
                <p className="text-sm text-secondary-foreground">
                  Honestly, it is not always the right first step.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {comparison.map((group) => (
                <div key={group.label}>
                  <p
                    className={`mb-3 font-mono text-[0.62rem] font-bold uppercase tracking-[0.18em] ${
                      group.tone === 'aivora' ? 'text-aivora-deep' : 'text-secondary-foreground'
                    }`}
                  >
                    {group.label}
                  </p>
                  <ul className="space-y-2.5">
                    {group.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm leading-6 text-secondary-foreground"
                      >
                        <span
                          className={`mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full ${
                            group.tone === 'aivora' ? 'bg-aivora' : 'bg-border'
                          }`}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {lineage.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-aivora/40 hover:bg-card hover:shadow-clay"
            >
              <item.icon size={24} className="mb-4 text-aivora-deep" />
              <h3 className="mb-2 font-heading text-base font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-6 text-secondary-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
