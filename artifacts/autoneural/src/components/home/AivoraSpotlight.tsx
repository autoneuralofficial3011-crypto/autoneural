import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, CalendarCheck, Database, PhoneCall } from 'lucide-react';
import { AivoraCallCard } from '@/components/aivora/AivoraCallCard';
import { AivoraWordmark } from '@/components/aivora/AivoraWordmark';

const highlights = [
  {
    icon: PhoneCall,
    title: 'Answers and calls back',
    desc: 'Picks up your business number and returns every enquiry, inside your hours.',
  },
  {
    icon: CalendarCheck,
    title: 'Books the appointment',
    desc: 'Qualifies the caller in conversation and puts the slot straight in your calendar.',
  },
  {
    icon: Database,
    title: 'Writes the CRM record',
    desc: 'Contact, transcript, summary and next step — filed before the call ends.',
  },
];

/**
 * Aivora's introduction on the home page. Enough for a visitor to understand
 * what it is and decide to open the product page; the full story lives there.
 */
export function AivoraSpotlight() {
  return (
    <section
      id="aivora"
      className="relative overflow-hidden border-y border-aivora/25 py-24 md:py-28"
      data-testid="aivora-spotlight"
    >
      <div className="absolute inset-0 bg-[linear-gradient(125deg,_rgba(240,226,203,0.9)_0%,_rgba(250,247,239,0.95)_48%,_rgba(233,218,193,0.9)_100%)]" />
      <div className="pointer-events-none absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-aivora/[0.16] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-0 h-[380px] w-[380px] rounded-full bg-primary/[0.08] blur-3xl" />

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div>
            <motion.p
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-aivora/40 bg-card/80 px-4 py-2 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-aivora-deep shadow-sm backdrop-blur"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              New · Our own product
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mb-6"
            >
              <AivoraWordmark size="lg" />
            </motion.div>

            <motion.h2
              className="mb-6 font-serif text-[clamp(2.4rem,4.4vw,3.8rem)] font-semibold leading-[0.96] text-foreground"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              Meet Aivora.
              <span className="block text-primary">The AI that answers your phone.</span>
            </motion.h2>

            <motion.p
              className="mb-9 max-w-xl text-lg leading-8 text-secondary-foreground"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.14 }}
            >
              We build AI agents to order. Aivora is the one we built for the phone, packaged as a
              product: a calling agent, a CRM that fills itself in from the conversation, and the
              follow-ups that used to depend on someone remembering.
            </motion.p>

            <div className="mb-9 grid gap-4 sm:grid-cols-3">
              {highlights.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: 0.16 + idx * 0.07 }}
                  className="rounded-2xl border border-border bg-card/75 p-5 backdrop-blur-sm"
                >
                  <item.icon size={20} className="mb-3 text-aivora-deep" />
                  <p className="mb-1.5 font-heading text-sm font-semibold text-foreground">
                    {item.title}
                  </p>
                  <p className="text-xs leading-5 text-secondary-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.24 }}
            >
              <Link
                href="/aivora"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:shadow-clay-hover md:text-base"
                data-testid="aivora-spotlight-cta"
              >
                Explore Aivora
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-foreground hover:bg-card md:text-base"
              >
                Book a demo call
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex justify-center lg:justify-end"
          >
            <AivoraCallCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
