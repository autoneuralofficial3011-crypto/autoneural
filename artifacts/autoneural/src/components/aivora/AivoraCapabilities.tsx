import { useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { BarChart3, Bot, Database, Workflow } from 'lucide-react';
import { AivoraMark } from '@/components/aivora/AivoraWordmark';

const capabilities = [
  {
    icon: Bot,
    title: 'AI calling agent',
    description:
      'Answers your business number and places follow-up calls, using your greeting, your business hours, your qualification questions and your escalation rules.',
    points: ['Inbound and outbound', 'Natural interruptions', 'Warm transfer to a person'],
  },
  {
    icon: Database,
    title: 'CRM that fills itself',
    description:
      'Every contact, transcript, summary, qualification detail and next step lands on one customer record while the call is still happening.',
    points: ['Auto-created contacts', 'Call summaries', 'Pipeline stages'],
  },
  {
    icon: Workflow,
    title: 'Automations',
    description:
      'The moment a call ends, Aivora sends the reminder, assigns the owner, books the slot and moves the deal — no one has to remember to do it.',
    points: ['Appointment booking', 'Follow-up sequences', 'Owner assignment'],
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description:
      'Which calls convert, which questions stall the conversation, and where a real person is worth putting on the line instead.',
    points: ['Conversion by source', 'Objection tracking', 'Agent vs human split'],
  },
];

function CapabilityCard({ item }: { item: (typeof capabilities)[number] }) {
  const [light, setLight] = useState({ x: 50, y: 50 });

  const track = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setLight({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      onMouseMove={track}
      className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/70 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-aivora/40 hover:bg-card hover:shadow-clay"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at ${light.x}% ${light.y}%, rgba(224,190,132,.22), transparent 46%)`,
        }}
      />
      <div className="relative z-10">
        <span className="aivora-panel aivora-panel-thin mb-6 grid h-11 w-11 place-items-center rounded-[15px] text-aivora-deep">
          <item.icon size={20} />
        </span>
        <h3 className="mb-3 font-heading text-lg font-semibold text-foreground">{item.title}</h3>
        <p className="mb-5 text-sm leading-6 text-secondary-foreground">{item.description}</p>
        <ul className="flex flex-wrap gap-2">
          {item.points.map((point) => (
            <li
              key={point}
              className="rounded-full border border-aivora/25 bg-aivora/[0.07] px-3 py-1 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-aivora-deep"
            >
              {point}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

/**
 * A slow parallax field of glass tiles orbiting the Aivora mark. Purely
 * decorative, and it flattens entirely under prefers-reduced-motion.
 */
function OrbitField() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rawY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [35, -35]);
  const y = useSpring(rawY, { stiffness: 120, damping: 25 });
  const rotate = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-4, 7]);

  const tiles = [
    { position: 'left-[10%] top-[16%]', size: 'h-20 w-20', tilt: -18 },
    { position: 'right-[12%] top-[12%]', size: 'h-16 w-16', tilt: 14 },
    { position: 'bottom-[14%] left-[16%]', size: 'h-14 w-14', tilt: 10 },
    { position: 'bottom-[20%] right-[10%]', size: 'h-24 w-24', tilt: -12 },
    { position: 'left-[4%] top-[52%]', size: 'h-10 w-10', tilt: 20 },
  ];

  return (
    <div ref={ref} className="relative min-h-[360px] [perspective:900px] sm:min-h-[440px]">
      <motion.div
        style={{ y, rotateZ: rotate, transformStyle: 'preserve-3d' }}
        className="absolute inset-8"
        aria-hidden="true"
      >
        {tiles.map((tile, index) => (
          <motion.div
            key={tile.position}
            animate={reduceMotion ? undefined : { y: [0, index % 2 ? -12 : 14, 0] }}
            transition={{
              duration: 6 + index,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * -1.1,
            }}
            className={`aivora-panel aivora-panel-thin absolute ${tile.position} ${tile.size} rounded-[22px]`}
            style={{ transform: `rotate(${tile.tilt}deg) translateZ(${index * 8}px)` }}
          />
        ))}
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[30px] border border-white/80 bg-white/60 shadow-[0_0_70px_rgba(201,160,99,.35),0_24px_50px_-20px_rgba(120,80,30,.4)] backdrop-blur"
        >
          <AivoraMark className="h-14 w-14" />
        </motion.div>
        <div className="absolute inset-[28%] -z-10 rounded-full bg-aivora/25 blur-[55px]" />
      </motion.div>
    </div>
  );
}

export function AivoraCapabilities() {
  return (
    <section
      id="aivora-capabilities"
      className="bg-background py-24 md:py-28"
      data-testid="aivora-capabilities"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.p
              className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              What is inside
            </motion.p>
            <motion.h2
              className="mb-5 font-serif text-4xl font-semibold leading-[0.98] text-foreground md:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              Four parts, one system.
            </motion.h2>
            <motion.p
              className="max-w-md text-base leading-7 text-secondary-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Aivora turns a phone conversation into a clear next step, without asking anyone on
              your team to update another tool by hand.
            </motion.p>

            <div className="hidden lg:block">
              <OrbitField />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {capabilities.map((item) => (
              <CapabilityCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
