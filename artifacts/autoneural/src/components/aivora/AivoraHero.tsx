import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, CalendarCheck, ChevronRight, PhoneCall, Workflow } from 'lucide-react';
import { AivoraDashboard } from '@/components/aivora/AivoraDashboard';
import { AivoraCallCard } from '@/components/aivora/AivoraCallCard';
import { AivoraWordmark } from '@/components/aivora/AivoraWordmark';

const chips = [
  { icon: PhoneCall, label: 'AI calling agent' },
  { icon: Workflow, label: 'Built-in CRM' },
  { icon: CalendarCheck, label: 'Books appointments' },
];

export function AivoraHero() {
  return (
    <section className="relative overflow-hidden bg-background pb-28 pt-32 md:pb-36 md:pt-40">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,_rgba(238,221,196,0.72)_0%,_rgba(250,247,239,0.94)_52%,_rgba(244,235,219,0.86)_100%)]" />
      <div className="aivora-grid pointer-events-none absolute inset-x-0 top-0 h-[80%]" />
      <div className="pointer-events-none absolute -left-32 -top-24 h-[420px] w-[420px] rounded-full bg-aivora/[0.14] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-[380px] w-[380px] rounded-full bg-primary/[0.08] blur-3xl" />
      <div className="absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-background to-transparent" />

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <motion.nav
          className="mb-8 flex items-center gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-secondary-foreground"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          aria-label="Breadcrumb"
        >
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <ChevronRight size={13} />
          <span className="text-foreground">Aivora</span>
        </motion.nav>

        <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mb-7"
            >
              <AivoraWordmark size="lg" />
            </motion.div>

            <motion.h1
              className="mb-6 max-w-2xl font-serif text-[clamp(2.5rem,4.4vw,4.2rem)] font-semibold leading-[0.96] text-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              The AI calling agent
              <span className="block text-primary">that answers every call.</span>
            </motion.h1>

            <motion.p
              className="mb-8 max-w-xl text-lg leading-8 text-secondary-foreground"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
            >
              Aivora is Autoneural's own product. It answers your business number, calls your leads
              back, qualifies them in a real conversation, books the appointment, and writes
              everything into the CRM before it hangs up.
            </motion.p>

            <motion.div
              className="mb-8 flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:shadow-clay-hover md:text-base"
                data-testid="aivora-hero-cta"
              >
                Book an Aivora demo
                <ArrowRight size={17} />
              </Link>
              <a
                href="#aivora-live-call"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-foreground hover:bg-card md:text-base"
              >
                <PhoneCall size={17} />
                Follow a real call
              </a>
            </motion.div>

            <motion.ul
              className="flex flex-wrap gap-2.5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {chips.map((chip) => (
                <li
                  key={chip.label}
                  className="aivora-panel aivora-panel-thin flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-foreground"
                >
                  <chip.icon size={14} className="text-aivora-deep" />
                  {chip.label}
                </li>
              ))}
            </motion.ul>
          </div>

          <div className="relative mx-auto w-full max-w-[760px] pb-24 sm:pb-16 lg:translate-x-2 lg:pb-20">
            <AivoraDashboard />
            <AivoraCallCard className="absolute -bottom-2 right-0 sm:-bottom-4 sm:-right-2 lg:-right-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
