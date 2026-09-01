import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mic, MicOff, PhoneOff, Volume2 } from 'lucide-react';
import { AivoraPanel } from '@/components/aivora/AivoraPanel';

/**
 * The floating "call in progress" card. It runs its own clock and waveform so
 * the hero has something genuinely live in it, and both stop under
 * prefers-reduced-motion.
 */
export function AivoraCallCard({ className = '' }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const [seconds, setSeconds] = useState(127);
  const [muted, setMuted] = useState(false);
  const bars = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);

    if (reduceMotion) return () => window.clearInterval(timer);

    // Written straight to the DOM: 24 bars at 11fps through React state would
    // re-render the whole card for a purely decorative effect.
    const wave = window.setInterval(() => {
      bars.current.forEach((bar, index) => {
        if (bar) {
          bar.style.transform = `scaleY(${0.22 + ((Math.random() * 0.78 + index * 0.04) % 0.78)})`;
        }
      });
    }, 90);

    return () => {
      window.clearInterval(timer);
      window.clearInterval(wave);
    };
  }, [reduceMotion]);

  const time = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <motion.div
      animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      className={`relative z-20 w-[264px] sm:w-[296px] ${className}`}
      aria-label="Aivora call in progress"
    >
      <AivoraPanel className="p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-[linear-gradient(145deg,#ead5b6,#fff8ed)] text-sm font-semibold text-aivora-deep">
              ER
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight text-foreground">Emily Roberts</p>
              <p className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-aivora-live">
                <span className="relative flex h-2 w-2">
                  <span className="aivora-ping absolute inset-0 rounded-full bg-aivora-live" />
                  <span className="relative h-2 w-2 rounded-full bg-aivora-live" />
                </span>
                Live AI call
              </p>
            </div>
          </div>
          <span className="aivora-numerals text-xs font-medium text-secondary-foreground">
            {time}
          </span>
        </div>

        <div
          className="mb-4 flex h-10 items-center justify-center gap-[3px] rounded-2xl bg-aivora/10 px-3"
          aria-hidden="true"
        >
          {Array.from({ length: 24 }).map((_, index) => (
            <span
              key={index}
              ref={(node) => {
                bars.current[index] = node;
              }}
              className="h-7 w-[2px] origin-center rounded-full bg-[linear-gradient(to_top,#a67c3d,#e0be84)] transition-transform duration-[90ms]"
              style={{ transform: `scaleY(${0.25 + ((index * 7) % 8) / 12})` }}
            />
          ))}
        </div>

        <div className="flex items-center justify-center gap-3">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => setMuted((value) => !value)}
            aria-label={muted ? 'Unmute call' : 'Mute call'}
            aria-pressed={muted}
            className="aivora-panel aivora-panel-thin grid h-10 w-10 place-items-center rounded-full text-foreground"
          >
            {muted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </motion.button>
          <span
            className="grid h-11 w-11 place-items-center rounded-full bg-destructive text-white shadow-sm"
            aria-hidden="true"
          >
            <PhoneOff className="h-4 w-4" />
          </span>
          <span
            className="aivora-panel aivora-panel-thin grid h-10 w-10 place-items-center rounded-full text-foreground"
            aria-hidden="true"
          >
            <Volume2 className="h-4 w-4" />
          </span>
        </div>
      </AivoraPanel>
    </motion.div>
  );
}
