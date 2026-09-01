import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { CalendarCheck, Check, Clock3, PhoneCall, Sparkles, UserRound } from 'lucide-react';
import { AivoraPanel } from '@/components/aivora/AivoraPanel';

const transcript = [
  {
    speaker: 'Aivora',
    text: 'Hi Maya, this is Ava from Northstar Renovations. You asked about updating your kitchen — do you have a minute?',
  },
  {
    speaker: 'Maya',
    text: 'Yes. We want to replace the cabinets and counters, ideally before November.',
  },
  {
    speaker: 'Aivora',
    text: 'Perfect. Most projects like that fall between ₹6 and ₹11 lakh. Is that close to what you had in mind?',
  },
  { speaker: 'Maya', text: 'Yes, we have about ₹9 lakh set aside.' },
  {
    speaker: 'Aivora',
    text: 'Great. I can book a design consultation for Thursday at 2:30 PM. Shall I reserve it?',
  },
  { speaker: 'Maya', text: 'Thursday at 2:30 works.' },
];

const fields = [
  { label: 'Name', value: 'Maya Patel', icon: UserRound, at: 0.2 },
  { label: 'Intent', value: 'Kitchen renovation', icon: Sparkles, at: 0.39 },
  { label: 'Budget', value: '₹9,00,000', icon: Check, at: 0.61 },
  { label: 'Appointment', value: 'Thu, 2:30 PM', icon: CalendarCheck, at: 0.82 },
];

/** How far through the transcript a given scroll position is. */
function typedLines(progress: number) {
  const scaled = progress * (transcript.length + 0.55);

  return transcript.map((line, index) => {
    const local = Math.max(0, Math.min(1, scaled - index));
    return {
      ...line,
      visible: local > 0,
      text: line.text.slice(0, Math.ceil(line.text.length * local)),
    };
  });
}

function CallPanel({ progress }: { progress: number }) {
  const listRef = useRef<HTMLDivElement>(null);
  const lines = typedLines(progress);
  const activeLine = Math.min(
    transcript.length - 1,
    Math.floor(progress * (transcript.length + 0.55)),
  );

  // Keep the line being spoken in view. Set directly rather than with
  // scrollIntoView, which would also scroll the page and fight the pinning.
  useEffect(() => {
    const list = listRef.current;
    const line = list?.children[activeLine];

    if (list && line instanceof HTMLElement) {
      list.scrollTop = Math.max(0, line.offsetTop - list.offsetTop - 8);
    }
  }, [activeLine]);

  return (
    <AivoraPanel className="relative overflow-hidden rounded-[28px] p-3 sm:p-5 lg:rounded-[36px] lg:p-7">
      <div className="absolute inset-x-0 top-0 h-1 bg-aivora-soft/40">
        <motion.div className="h-full origin-left bg-aivora" style={{ scaleX: progress }} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.25fr_.75fr] lg:gap-5">
        <div className="rounded-[22px] border border-white/70 bg-white/55 p-4 sm:p-6">
          <div className="mb-5 flex items-center justify-between border-b border-[var(--aivora-hairline)] pb-4">
            <div className="flex items-center gap-3">
              <span className="relative grid h-10 w-10 place-items-center rounded-full bg-aivora-live/10 text-aivora-live">
                <PhoneCall className="h-4 w-4" />
                <span className="aivora-ping absolute inset-0 rounded-full border border-aivora-live/40" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">Ava is speaking with Maya</p>
                <p className="text-[11px] text-aivora-live">Live qualification call</p>
              </div>
            </div>
            <div className="hidden items-center gap-1.5 text-xs text-secondary-foreground sm:flex">
              <Clock3 className="h-3.5 w-3.5" />
              <span className="aivora-numerals">03:18</span>
            </div>
          </div>

          <div
            className="mb-5 flex h-10 items-center gap-[3px] rounded-full bg-aivora/[0.08] px-4"
            aria-hidden="true"
          >
            {Array.from({ length: 38 }).map((_, index) => {
              const activity = 0.24 + Math.abs(Math.sin(index * 1.73 + progress * 48)) * 0.76;
              return (
                <motion.span
                  key={index}
                  className="h-7 flex-1 origin-center rounded-full bg-[linear-gradient(to_top,#C9A063,#E8D5B7)]"
                  animate={{ scaleY: activity }}
                  transition={{ duration: 0.09 }}
                />
              );
            })}
          </div>

          {/* Sized against the viewport so the pinned panel always fits on
              screen — a laptop and a large monitor both see the whole call. */}
          <div
            className="h-[280px] space-y-3 overflow-y-auto pr-1 lg:h-[clamp(170px,calc(100vh-520px),340px)]"
            aria-live="polite"
          >
            {lines.map((line, index) => (
              <motion.div
                key={index}
                animate={{ opacity: line.visible ? 1 : 0.18, y: line.visible ? 0 : 8 }}
                className={`flex ${line.speaker === 'Aivora' ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[88%] rounded-[18px] px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                    line.speaker === 'Aivora'
                      ? 'rounded-bl-md bg-aivora/12 text-foreground'
                      : 'rounded-br-md bg-foreground text-background'
                  }`}
                >
                  <span
                    className={`mb-1 block font-mono text-[9px] font-semibold uppercase tracking-wider ${
                      line.speaker === 'Aivora' ? 'text-aivora-deep' : 'text-background/60'
                    }`}
                  >
                    {line.speaker}
                  </span>
                  {line.text}
                  {index === activeLine &&
                    line.visible &&
                    line.text.length < transcript[index].text.length && (
                      <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                        className="ml-0.5 inline-block h-3 w-px bg-current align-middle"
                      />
                    )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="rounded-[22px] border border-white/70 bg-white/55 p-4 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-foreground">CRM record</p>
              <p className="text-[11px] text-secondary-foreground">Updating from this call</p>
            </div>
            <span className="aivora-panel aivora-panel-thin inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium text-aivora-live">
              <span className="h-1.5 w-1.5 rounded-full bg-aivora-live" />
              Auto-saving
            </span>
          </div>

          <div className="space-y-3">
            {fields.map((field) => {
              const populated = progress >= field.at;
              return (
                <motion.div
                  key={field.label}
                  animate={
                    populated
                      ? {
                          opacity: 1,
                          scale: [0.98, 1.015, 1],
                          backgroundColor: ['rgba(224,190,132,.32)', 'rgba(255,255,255,.55)'],
                        }
                      : { opacity: 0.48 }
                  }
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-[54px] items-center gap-3 rounded-[18px] border border-white/70 bg-white/55 px-4 py-2"
                >
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-[13px] ${
                      populated
                        ? 'bg-aivora/15 text-aivora-deep'
                        : 'bg-muted text-secondary-foreground/50'
                    }`}
                  >
                    <field.icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-medium text-secondary-foreground">
                      {field.label}
                    </span>
                    <span
                      className={`block truncate text-sm font-semibold ${
                        populated ? 'text-foreground' : 'text-secondary-foreground/45'
                      }`}
                    >
                      {populated ? field.value : 'Listening…'}
                    </span>
                  </span>
                  {populated && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      className="grid h-5 w-5 place-items-center rounded-full bg-aivora-live text-white"
                    >
                      <Check className="h-3 w-3" />
                    </motion.span>
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.div
            animate={{ opacity: progress > 0.93 ? 1 : 0, y: progress > 0.93 ? 0 : 8 }}
            className="mt-4 rounded-[18px] bg-aivora-live/10 p-3 text-center text-xs font-semibold text-aivora-live"
          >
            Call complete. Appointment booked and follow-up sent.
          </motion.div>
        </div>
      </div>
    </AivoraPanel>
  );
}

/**
 * `compact` drops the standfirst. While the panel is pinned it has to share a
 * single viewport with the heading, and the panel is the part worth seeing.
 */
function SectionHeading({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`text-center ${compact ? 'mb-5' : 'mb-6'}`}>
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
        One call, fully handled
      </p>
      <h2 className="font-serif text-3xl font-semibold leading-[0.98] text-foreground md:text-[2.7rem]">
        Hear the call. Watch the CRM fill in.
      </h2>
      {!compact && (
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-secondary-foreground md:text-base">
          A real qualification flow, from first hello to a booked appointment — and the record
          Aivora writes while it happens.
        </p>
      )}
    </div>
  );
}

const ROOMY = '(min-width: 1024px) and (min-height: 640px)';

/**
 * Scroll-driven playback needs a viewport tall and wide enough to hold the
 * whole panel at once. Below that — and whenever motion is reduced — the
 * section falls back to a plain block showing the finished call.
 *
 * The initial value is read synchronously rather than in an effect: the scroll
 * track has to be its full height on the very first render, or `useScroll`
 * measures a collapsed element and progress never leaves zero.
 */
function useCanPin(): boolean {
  const reduceMotion = useReducedMotion();
  const [roomy, setRoomy] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(ROOMY).matches,
  );

  useEffect(() => {
    const query = window.matchMedia(ROOMY);
    const sync = () => setRoomy(query.matches);

    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  return roomy && !reduceMotion;
}

/**
 * Scrolling through this section plays the call. The panel is held with CSS
 * `position: sticky` over a tall track, and scroll progress drives both the
 * transcript and the CRM fields, so the two are impossible to read out of sync.
 *
 * Under prefers-reduced-motion the whole thing collapses to a normal section
 * showing the finished state — no hijacked scroll, no animation.
 */
export function AivoraLiveCall() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canPin = useCanPin();
  const [scrolled, setScrolled] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    // Quantised so a render is only triggered when something visibly changes.
    setScrolled(Math.round(latest * 120) / 120);
  });

  // Both modes render the same tree so `trackRef` is attached from the first
  // render and `useScroll` always has a real element to measure. Unpinned, the
  // call is simply shown finished.
  const progress = canPin ? scrolled : 1;

  return (
    <section
      id="aivora-live-call"
      className="border-y border-border bg-secondary/40"
      data-testid="aivora-live-call"
    >
      <div ref={trackRef} className={`relative ${canPin ? 'h-[280vh]' : ''}`}>
        {/* pt clears the fixed navbar, which sits over the pinned panel. */}
        <div
          className={
            canPin
              ? 'sticky top-0 flex h-screen items-center pb-8 pt-20'
              : 'py-24 md:py-28'
          }
        >
          <div className="container mx-auto px-6 md:px-12">
            <SectionHeading compact={canPin} />
            <CallPanel progress={progress} />
          </div>
        </div>
      </div>
    </section>
  );
}
