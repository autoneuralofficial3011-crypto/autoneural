import { motion } from 'framer-motion';
import { PhoneForwarded, SlidersHorizontal, Sparkles, Upload } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: PhoneForwarded,
    title: 'Connect a number',
    description:
      'We set up your workspace, point a number at Aivora — a new one or your existing line — and connect the calendar it should book into.',
  },
  {
    number: '02',
    icon: SlidersHorizontal,
    title: 'Configure the agent',
    description:
      'You tell it how you greet callers, what qualifies a good lead, what it may quote, and when it should hand the call to a person.',
  },
  {
    number: '03',
    icon: Upload,
    title: 'Send it your leads',
    description:
      'Import a list, or pipe new enquiries in from your forms, ads and WhatsApp. Aivora starts calling within your working hours.',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'It calls and follows up',
    description:
      'Aivora has the conversation, books the next step, updates the CRM, and tells your team only about the calls that need them.',
  },
];

export function AivoraHowItWorks() {
  return (
    <section
      id="aivora-how-it-works"
      className="bg-background py-24 md:py-28"
      data-testid="aivora-how-it-works"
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
            Getting started
          </motion.p>
          <motion.h2
            className="mb-5 font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            Four steps, not an implementation project.
          </motion.h2>
          <motion.p
            className="max-w-2xl text-lg leading-8 text-secondary-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            We set the first agent up with you on a call, run test calls together, and only point
            real customers at it once you are happy with what you hear.
          </motion.p>
        </div>

        <div className="relative">
          {/* The thread linking the steps, drawn as they come into view. */}
          <svg
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-12 hidden h-16 w-[80%] lg:block"
            viewBox="0 0 1000 90"
            preserveAspectRatio="none"
            fill="none"
          >
            <motion.path
              d="M0 45C90 5 220 85 330 45S570 5 665 45s230 40 335 0"
              stroke="url(#aivora-steps)"
              strokeWidth="2"
              strokeDasharray="8 10"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
            <defs>
              <linearGradient id="aivora-steps">
                <stop stopColor="#E8D5B7" />
                <stop offset=".55" stopColor="#C9A063" />
                <stop offset="1" stopColor="#A67C3D" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-2xl border border-border bg-card/70 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-aivora/40 hover:bg-card hover:shadow-clay"
              >
                <div className="mb-8 flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-[16px] bg-[linear-gradient(145deg,#E8D5B7,#C9A063)] font-mono text-sm font-bold text-white shadow-sm">
                    {step.number}
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-aivora/10 text-aivora-deep">
                    <step.icon size={16} />
                  </span>
                </div>
                <h3 className="mb-3 font-heading text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-6 text-secondary-foreground">{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
