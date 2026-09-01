import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  BarChart3,
  Bell,
  Bot,
  ContactRound,
  LayoutDashboard,
  LineChart,
  Phone,
  Search,
  Settings,
  Users,
  Workflow,
} from 'lucide-react';
import { AivoraPanel } from '@/components/aivora/AivoraPanel';
import { AivoraMark } from '@/components/aivora/AivoraWordmark';

const MotionPanel = motion.create(AivoraPanel);

const railItems = [
  [LayoutDashboard, 'Dashboard'],
  [Users, 'Leads'],
  [ContactRound, 'Contacts'],
  [Bot, 'AI Agent'],
  [Phone, 'Calls'],
  [BarChart3, 'Pipelines'],
  [Workflow, 'Automations'],
  [LineChart, 'Analytics'],
  [Settings, 'Settings'],
] as const;

const calls = [
  ['JM', 'James Miller', 'Interested in services', '08:42'],
  ['SO', 'Sophia Owen', 'Follow-up call', '05:18'],
  ['DL', 'Daniel Lee', 'Qualified call', '11:04'],
  ['AK', 'Ava King', 'Not interested', '02:26'],
  ['NR', 'Noah Reed', 'Booked appointment', '07:39'],
] as const;

const stats = [
  ['Total Leads', 2543, '+23.5%'],
  ['Calls This Month', 1382, '+18.2%'],
  ['Appointments', 328, '+12.8%'],
  ['Qualified Leads', 128, '+9.4%'],
] as const;

const pipeline = [
  ['New Lead', 320, 100],
  ['Contacted', 240, 82],
  ['Qualified', 128, 65],
  ['Proposal', 64, 48],
  ['Won', 32, 32],
] as const;

function Counter({ value, delta }: { value: number; delta: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const [display, setDisplay] = useState(0);
  const [settled, setSettled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView) return;

    if (reduceMotion) {
      setDisplay(value);
      setSettled(true);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
      onComplete: () => setSettled(true),
    });

    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <div className="mt-1 flex items-end justify-between gap-1">
      <span
        ref={ref}
        className="aivora-numerals text-[17px] font-semibold leading-none text-foreground xl:text-xl"
      >
        {display.toLocaleString()}
      </span>
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        animate={settled ? { opacity: 1, y: 0 } : undefined}
        className="text-[8px] font-semibold text-aivora-live xl:text-[10px]"
      >
        {delta}
      </motion.span>
    </div>
  );
}

/**
 * A representation of the Aivora workspace, drawn in CSS rather than shipped
 * as a screenshot so it stays sharp at any width and reads correctly against
 * the page background. Sizes are percentages of the panel, which keeps the
 * proportions of a real screen as the card scales down.
 */
export function AivoraDashboard() {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 260, damping: 26 });
  const rotateY = useSpring(rawY, { stiffness: 260, damping: 26 });
  const [highlight, setHighlight] = useState({ x: 50, y: 30, visible: false });

  const tilt = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawX.set((0.5 - py) * 12);
    rawY.set((px - 0.5) * 12);
    setHighlight({ x: px * 100, y: py * 100, visible: true });
  };

  return (
    <div className="relative [perspective:1400px]">
      <MotionPanel
        onMouseMove={tilt}
        onMouseLeave={() => {
          rawX.set(0);
          rawY.set(0);
          setHighlight((value) => ({ ...value, visible: false }));
        }}
        initial={{ opacity: 0, scale: 0.94, rotateY: 8 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative mx-auto aspect-[1.36/1] w-full max-w-[720px] overflow-hidden rounded-[30px] p-2 sm:p-3"
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
          animate={{ opacity: highlight.visible ? 1 : 0 }}
          style={{
            background: `radial-gradient(circle at ${highlight.x}% ${highlight.y}%, rgba(255,255,255,.5), rgba(224,190,132,.12) 18%, transparent 42%)`,
          }}
        />

        <div className="relative flex h-full overflow-hidden rounded-[22px] border border-white/70 bg-white/55 shadow-[inset_0_1px_0_white]">
          <aside className="hidden w-[22%] shrink-0 border-r border-[var(--aivora-hairline)] bg-background/60 p-[2.4%] sm:block">
            <div className="mb-[12%] flex items-center gap-1.5">
              <AivoraMark className="h-3.5 w-3.5" />
              <span className="font-serif text-[11px] font-semibold text-foreground md:text-xs">
                Aivora
              </span>
            </div>
            <div className="space-y-[3%]">
              {railItems.map(([Icon, label], index) => (
                <div
                  key={label}
                  className={`flex items-center gap-2 rounded-lg px-[7%] py-[4.7%] text-[7px] font-medium md:text-[8px] xl:text-[9px] ${
                    index === 0
                      ? 'bg-aivora/15 text-aivora-deep'
                      : 'text-secondary-foreground/80'
                  }`}
                >
                  <Icon className="h-2.5 w-2.5 shrink-0 xl:h-3 xl:w-3" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="flex h-[13%] items-center justify-between border-b border-[var(--aivora-hairline)] px-[4%]">
              <div className="flex h-[52%] w-[46%] items-center gap-2 rounded-full border border-[var(--aivora-hairline)] bg-white/50 px-3 text-[7px] text-secondary-foreground/70 md:text-[8px]">
                <Search className="h-2.5 w-2.5" />
                Search leads and calls
              </div>
              <div className="flex items-center gap-2">
                <div className="relative grid h-6 w-6 place-items-center rounded-full bg-white/60">
                  <Bell className="h-2.5 w-2.5 text-secondary-foreground" />
                  <span className="absolute -right-0.5 -top-0.5 grid h-2.5 min-w-2.5 place-items-center rounded-full bg-primary px-0.5 text-[5px] text-white">
                    3
                  </span>
                </div>
                <div className="grid h-6 w-6 place-items-center rounded-full bg-[linear-gradient(145deg,#d9b77f,#f8ead2)] text-[6px] font-semibold text-aivora-deep">
                  PM
                </div>
              </div>
            </div>

            <div className="h-[87%] p-[3%]">
              <div className="grid grid-cols-2 gap-[2%] xl:grid-cols-4">
                {stats.map(([label, value, delta]) => (
                  <div
                    key={label}
                    className="rounded-[11px] border border-white/75 bg-white/60 p-[8%] shadow-[0_4px_14px_-10px_rgba(150,110,60,.32)] xl:rounded-[13px]"
                  >
                    <p className="truncate text-[7px] font-medium text-secondary-foreground md:text-[8px] xl:text-[9px]">
                      {label}
                    </p>
                    <Counter value={value} delta={delta} />
                  </div>
                ))}
              </div>

              <div className="mt-[2.5%] grid h-[62%] grid-cols-[1.25fr_.75fr] gap-[2.5%]">
                <div className="min-w-0 rounded-[13px] border border-white/75 bg-white/55 p-[4%]">
                  <div className="mb-[2%] flex items-center justify-between">
                    <p className="text-[8px] font-semibold text-foreground md:text-[9px] xl:text-[11px]">
                      Recent calls
                    </p>
                    <span className="text-[6px] font-medium text-aivora-deep md:text-[7px]">
                      View all
                    </span>
                  </div>
                  <div className="space-y-[1%]">
                    {calls.map(([initials, name, status, duration], index) => (
                      <motion.div
                        key={name}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + index * 0.07 }}
                        className="flex items-center gap-2 rounded-lg px-1 py-[1.35%]"
                      >
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-aivora-soft/50 text-[5px] font-semibold text-aivora-deep md:h-6 md:w-6 md:text-[6px]">
                          {initials}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[6px] font-semibold leading-tight text-foreground md:text-[7px] xl:text-[8px]">
                            {name}
                          </span>
                          <span className="block truncate text-[5px] leading-tight text-secondary-foreground/80 md:text-[6px] xl:text-[7px]">
                            {status}
                          </span>
                        </span>
                        <span className="aivora-numerals text-[5px] text-secondary-foreground/70 md:text-[6px] xl:text-[7px]">
                          {duration}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[13px] border border-white/75 bg-white/55 p-[6%]">
                  <p className="mb-[8%] text-[8px] font-semibold text-foreground md:text-[9px] xl:text-[11px]">
                    Leads pipeline
                  </p>
                  <div className="space-y-[6%]">
                    {pipeline.map(([label, count, width], index) => (
                      <div key={label}>
                        <div className="mb-1 flex justify-between text-[5px] text-secondary-foreground md:text-[6px] xl:text-[7px]">
                          <span>{label}</span>
                          <span className="aivora-numerals">{count}</span>
                        </div>
                        <div className="h-1 overflow-hidden rounded-full bg-aivora-soft/35 md:h-1.5">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{
                              delay: 0.4 + index * 0.1,
                              duration: 0.7,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="h-full origin-left rounded-full bg-[linear-gradient(90deg,#E8D5B7,#C9A063)]"
                            style={{ width: `${width}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionPanel>
    </div>
  );
}
