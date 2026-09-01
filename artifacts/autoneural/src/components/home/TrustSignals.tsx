import { motion } from 'framer-motion';
import {
  BadgeCheck,
  FileSignature,
  GitBranch,
  Headphones,
  KeyRound,
  Lock,
  MapPin,
  ReceiptIndianRupee,
  ShieldCheck,
  Undo2,
  UserCheck,
} from 'lucide-react';

const guarantees = [
  {
    icon: FileSignature,
    title: 'NDA before anything sensitive',
    desc: 'We sign your NDA — or ours — before we look at data, systems, or documents.',
  },
  {
    icon: GitBranch,
    title: 'You own the code',
    desc: 'Source code, repositories, cloud accounts, and documentation are handed to you at the end. No lock-in.',
  },
  {
    icon: ReceiptIndianRupee,
    title: 'Fixed price per phase',
    desc: 'You approve a scope and a number before work starts. No open-ended hourly invoices.',
  },
  {
    icon: Undo2,
    title: 'Working demo before you commit',
    desc: 'We show a real, working slice of the system before you sign off on the full build.',
  },
  {
    icon: Headphones,
    title: 'Support after launch',
    desc: 'Every project ships with a support window, monitoring, and a named person to call.',
  },
  {
    icon: UserCheck,
    title: 'One team, start to finish',
    desc: 'The people who scope your project are the people who build it. Nothing gets handed to strangers.',
  },
];

const security = [
  { icon: Lock, label: 'Encrypted in transit and at rest' },
  { icon: KeyRound, label: 'Least-privilege access, secrets in a managed vault' },
  { icon: ShieldCheck, label: 'PII masking in transcripts, logs, and exports' },
  { icon: MapPin, label: 'Region-pinned or on-premise hosting on request' },
  { icon: BadgeCheck, label: 'Audit trails on every automated action' },
  { icon: GitBranch, label: 'Code review and staged releases on every change' },
];

export function TrustSignals() {
  return (
    <section
      id="trust"
      className="border-y border-border bg-muted/50 py-24 md:py-28"
      data-testid="trust-signals-section"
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
            How we work
          </motion.p>
          <motion.h2
            className="mb-5 font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            Six commitments we put in writing.
          </motion.h2>
          <motion.p
            className="text-lg leading-8 text-secondary-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Handing your operations to an outside team is a real risk. These are the terms we give
            every client so that risk stays small and reversible.
          </motion.p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guarantees.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
              className="group rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-clay"
              data-testid={`guarantee-${idx}`}
            >
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon size={22} />
              </span>
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-6 text-secondary-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-border bg-foreground p-8 text-background md:p-10"
        >
          <div className="mb-7 flex items-center gap-3">
            <ShieldCheck size={22} className="text-primary" />
            <h3 className="font-heading text-xl font-bold text-white md:text-2xl">
              Security and data handling
            </h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {security.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <item.icon size={17} className="mt-0.5 flex-shrink-0 text-primary" />
                <span className="text-sm leading-6 text-gray-300">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
