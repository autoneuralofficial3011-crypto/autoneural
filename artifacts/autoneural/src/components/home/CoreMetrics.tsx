import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Clock4,
  Download,
  Gauge,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';

function useCountUp(target: number, active: boolean, duration = 1600, decimals = 0) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame: number;
    let start: number | undefined;

    const step = (ts: number) => {
      if (start === undefined) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Number((target * eased).toFixed(decimals)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, active, duration, decimals]);

  return value;
}

const kpis = [
  { icon: Users, label: 'Conversations handled', value: 48250, suffix: '', accent: 'text-primary' },
  { icon: Target, label: 'Qualified leads captured', value: 6410, suffix: '', accent: 'text-primary' },
  { icon: Gauge, label: 'Resolved without a human', value: 82, suffix: '%', accent: 'text-primary' },
  { icon: Clock4, label: 'Average first response', value: 1.4, suffix: 's', accent: 'text-primary', decimals: 1 },
];

const weekly = [
  { day: 'Mon', chat: 62, voice: 28 },
  { day: 'Tue', chat: 74, voice: 34 },
  { day: 'Wed', chat: 58, voice: 40 },
  { day: 'Thu', chat: 88, voice: 46 },
  { day: 'Fri', chat: 96, voice: 52 },
  { day: 'Sat', chat: 71, voice: 30 },
  { day: 'Sun', chat: 45, voice: 22 },
];

const split = [
  { label: 'WhatsApp', share: 41, color: '#1F8F52' },
  { label: 'Website', share: 27, color: '#D36A26' },
  { label: 'Voice calls', share: 16, color: '#8B5CF6' },
  { label: 'Instagram', share: 10, color: '#C13584' },
  { label: 'Others', share: 6, color: '#7A6B5B' },
];

const reportPoints = [
  {
    icon: TrendingUp,
    title: 'Funnel visibility',
    desc: 'See where conversations start, stall, and convert — per channel, per campaign, per agent.',
  },
  {
    icon: BarChart3,
    title: 'Patterns, not just numbers',
    desc: 'The top unanswered questions and repeat complaints, grouped automatically each week.',
  },
  {
    icon: Download,
    title: 'Exportable reports',
    desc: 'Scheduled CSV and PDF summaries delivered to your inbox or straight into your BI tool.',
  },
];

function KpiTile({ kpi, active, index }: { kpi: (typeof kpis)[number]; active: boolean; index: number }) {
  const decimals = 'decimals' in kpi ? (kpi.decimals as number) : 0;
  const value = useCountUp(kpi.value, active, 1600 + index * 120, decimals);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <kpi.icon size={18} className="mb-4 text-primary" />
      <div className="font-heading text-2xl font-bold text-white md:text-3xl">
        {decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString('en-IN')}
        {kpi.suffix}
      </div>
      <p className="mt-1.5 text-xs leading-5 text-gray-400">{kpi.label}</p>
    </div>
  );
}

export function CoreMetrics() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const maxBar = Math.max(...weekly.map((w) => w.chat + w.voice));

  return (
    <section
      id="metrics"
      ref={ref}
      className="relative overflow-hidden bg-foreground py-24 text-background md:py-28"
      data-testid="core-metrics-section"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="pointer-events-none absolute -right-20 top-10 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <div>
            <motion.p
              className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              Analyse · Core Metrics
            </motion.p>
            <motion.h2
              className="mb-6 font-serif text-5xl font-semibold leading-[0.96] text-white md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              Track what matters. Download the proof.
            </motion.h2>
            <motion.p
              className="mb-9 max-w-xl text-lg leading-8 text-gray-400"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Every conversation is measured — volume, response time, resolution rate, leads
              captured, and revenue influenced. You get one dashboard that tells you whether the
              system is actually earning its place.
            </motion.p>

            <div className="mb-10 space-y-5">
              {reportPoints.map((point, idx) => (
                <motion.div
                  key={point.title}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: 0.15 + idx * 0.1 }}
                >
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white/5 text-primary">
                    <point.icon size={19} />
                  </span>
                  <div>
                    <h3 className="mb-1 font-heading text-base font-semibold text-white">
                      {point.title}
                    </h3>
                    <p className="max-w-md text-sm leading-6 text-gray-400">{point.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-white shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              See a live dashboard
              <ArrowUpRight size={18} />
            </motion.a>
          </div>

          {/* Dashboard mock */}
          <motion.div
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm md:p-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-heading text-sm font-semibold text-white">Conversation analytics</p>
                <p className="text-xs text-gray-500">Last 7 days · all channels</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1.5 text-xs font-semibold text-primary">
                <TrendingUp size={13} />
                +34% vs last week
              </span>
            </div>

            <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {kpis.map((kpi, idx) => (
                <KpiTile key={kpi.label} kpi={kpi} active={inView} index={idx} />
              ))}
            </div>

            <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                  Volume by day
                </p>
                <div className="flex items-center gap-4 text-[0.68rem] text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm bg-primary" /> Chat
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm bg-[#8B5CF6]" /> Voice
                  </span>
                </div>
              </div>

              <div className="flex h-40 items-end justify-between gap-2 sm:gap-3">
                {weekly.map((bar, idx) => {
                  const total = bar.chat + bar.voice;
                  return (
                    <div key={bar.day} className="flex flex-1 flex-col items-center gap-2">
                      <div className="flex w-full flex-col justify-end gap-0.5" style={{ height: '9rem' }}>
                        <motion.div
                          className="w-full rounded-t-md bg-[#8B5CF6]"
                          initial={{ height: 0 }}
                          animate={inView ? { height: `${(bar.voice / maxBar) * 100}%` } : { height: 0 }}
                          transition={{ duration: 0.7, delay: 0.2 + idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                        />
                        <motion.div
                          className="w-full rounded-b-md bg-primary"
                          initial={{ height: 0 }}
                          animate={inView ? { height: `${(bar.chat / maxBar) * 100}%` } : { height: 0 }}
                          transition={{ duration: 0.7, delay: 0.25 + idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                          title={`${total} conversations`}
                        />
                      </div>
                      <span className="text-[0.66rem] font-medium text-gray-500">{bar.day}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                Where conversations came from
              </p>
              <div className="space-y-3.5">
                {split.map((row, idx) => (
                  <div key={row.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="text-gray-300">{row.label}</span>
                      <span className="font-mono font-semibold text-white">{row.share}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: row.color }}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${row.share}%` } : { width: 0 }}
                        transition={{ duration: 0.9, delay: 0.35 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-5 text-center text-[0.68rem] leading-5 text-gray-600">
              Illustrative dashboard. Your metrics, channels, and report schedule are configured to
              your business.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
