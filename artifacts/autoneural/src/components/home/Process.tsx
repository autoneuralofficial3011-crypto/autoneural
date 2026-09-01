import { motion } from 'framer-motion';
import type { ComponentType, ReactNode } from 'react';
import {
  BookOpen,
  Bot,
  BrainCircuit,
  Calculator,
  Check,
  Database,
  FileText,
  GitBranch,
  Image,
  PenLine,
  Plus,
  Split,
} from 'lucide-react';
import { SiTelegram, SiWikipedia } from 'react-icons/si';

type FlowNodeProps = {
  className?: string;
  icon: ComponentType<{ className?: string }>;
  label: string;
  sublabel: string;
  active?: boolean;
  wide?: boolean;
};

const tools = [
  { label: 'Content', icon: FileText, x: 650 },
  { label: 'Picture', icon: Image, x: 770 },
  { label: 'Rewrite text', icon: PenLine, x: 890 },
  { label: 'Post', icon: GitBranch, x: 1010 },
  { label: 'Calculator', icon: Calculator, x: 1130 },
  { label: 'Wikipedia', icon: SiWikipedia, x: 1250 },
];

function FlowNode({ className = '', icon: Icon, label, sublabel, active = false, wide = false }: FlowNodeProps) {
  return (
    <div
      className={`absolute rounded-md border bg-[#34373f] shadow-[0_12px_34px_rgba(0,0,0,0.28)] ${
        active ? 'border-emerald-500/70' : 'border-slate-500/70'
      } ${wide ? 'h-[74px] w-[190px]' : 'h-[78px] w-[78px]'} ${className}`}
    >
      <div className="relative flex h-full items-center justify-center">
        <span className={`flex h-10 w-10 items-center justify-center rounded-full ${active ? 'bg-emerald-500/12 text-emerald-300' : 'bg-slate-700/70 text-slate-200'}`}>
          <Icon className="h-5 w-5" />
        </span>
        <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-slate-500 bg-[#555a64]" />
        <span className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-slate-500 bg-[#555a64]" />
        {active && (
          <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full text-emerald-400">
            <Check className="h-4 w-4" />
          </span>
        )}
      </div>
      <div className="absolute left-1/2 top-full mt-2 w-32 -translate-x-1/2 text-center">
        <p className="text-sm font-bold leading-tight text-white">{label}</p>
        <p className="mt-0.5 text-[10px] leading-tight text-slate-400">{sublabel}</p>
      </div>
    </div>
  );
}

function ToolNode({ x, icon: Icon, label, danger = false }: { x: number; icon: ComponentType<{ className?: string }>; label: string; danger?: boolean }) {
  return (
    <div className="absolute top-[522px]" style={{ left: x }}>
      <div className={`relative flex h-[62px] w-[62px] items-center justify-center rounded-full border bg-[#34373f] ${danger ? 'border-red-400/70' : 'border-emerald-500/70'}`}>
        <Icon className="h-6 w-6 text-slate-100" />
        <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border border-slate-500 bg-[#555a64]" />
        <Check className={`absolute bottom-0 right-1 h-4 w-4 ${danger ? 'text-red-400' : 'text-emerald-400'}`} />
      </div>
      <p className="mt-2 w-[78px] -translate-x-2 text-center text-sm font-bold text-white">{label}</p>
    </div>
  );
}

function PortLabel({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span className={`absolute font-mono text-[10px] font-semibold text-emerald-300 ${className}`}>
      {children}
    </span>
  );
}

export function Process() {
  return (
    <section id="process" className="relative scroll-mt-28 overflow-hidden bg-[#191b1f] py-24 text-white" data-testid="process-section">
      <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.035)_0,rgba(255,255,255,0.035)_2px,transparent_2px,transparent_10px)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,211,102,0.10),transparent_34%),radial-gradient(circle_at_85%_65%,rgba(211,106,38,0.12),transparent_28%)]" />

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="mb-10 grid gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <motion.p
              className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
            >
              n8n-style Agent Flow
            </motion.p>
            <motion.h2
              className="font-serif text-5xl font-semibold leading-[0.96] md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              A real automation map, not just theory.
            </motion.h2>
          </div>
          <motion.p
            className="max-w-2xl text-lg leading-8 text-slate-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            This is how we design agentic workflows: a trigger starts the flow, conditions split the path, AI prepares the data, the agent uses memory and tools, then the final answer or action is sent back.
          </motion.p>
        </div>

        <motion.div
          className="rounded-lg border border-white/10 bg-[#202226] shadow-[0_30px_90px_rgba(0,0,0,0.35)]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-col gap-3 border-b border-white/10 bg-[#2a2d33] px-5 py-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-white">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-bold">Telegram support agent workflow</h3>
                <p className="text-sm text-slate-400">Trigger, branch, transcribe, edit fields, call AI agent, use tools, send response.</p>
              </div>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Workflow running
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="relative h-[690px] min-w-[1420px]">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1420 690" fill="none" aria-hidden="true">
                <defs>
                  <filter id="flowGlow">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <path d="M122 236 H170" stroke="#8a929e" strokeWidth="2.2" />
                <path d="M250 226 C270 226 246 108 284 108" stroke="#8a929e" strokeWidth="2.2" />
                <path d="M250 246 H418" stroke="#58d08c" strokeWidth="2.4" filter="url(#flowGlow)" />
                <path d="M362 108 H430" stroke="#8a929e" strokeWidth="2.2" />
                <path d="M508 108 H576" stroke="#8a929e" strokeWidth="2.2" />
                <path d="M654 108 C735 108 690 248 808 248" stroke="#8a929e" strokeWidth="2.2" />
                <path d="M496 250 H808" stroke="#58d08c" strokeWidth="2.4" filter="url(#flowGlow)" />
                <path d="M988 250 H1114" stroke="#58d08c" strokeWidth="2.4" filter="url(#flowGlow)" />

                <path d="M720 382 C748 310 786 306 850 292" stroke="#58d08c" strokeWidth="2.1" />
                <path d="M842 386 C852 332 868 312 890 292" stroke="#58d08c" strokeWidth="2.1" />
                <path d="M932 324 C894 366 714 442 682 522" stroke="#8a929e" strokeWidth="1.8" />
                <path d="M934 324 C910 368 808 442 802 522" stroke="#58d08c" strokeWidth="2.1" />
                <path d="M938 324 C934 372 924 444 922 522" stroke="#8a929e" strokeWidth="1.8" />
                <path d="M944 324 C970 372 1036 446 1042 522" stroke="#8a929e" strokeWidth="1.8" />
                <path d="M952 322 C1016 370 1118 440 1162 522" stroke="#8a929e" strokeWidth="1.8" />
                <path d="M960 318 C1050 354 1222 430 1282 522" stroke="#8a929e" strokeWidth="1.8" />
              </svg>

              <FlowNode className="left-[44px] top-[198px]" icon={SiTelegram} label="Telegram Trigger" sublabel="Updates: message" active />
              <FlowNode className="left-[178px] top-[198px]" icon={Split} label="If" sublabel="branch check" active />
              <FlowNode className="left-[284px] top-[70px]" icon={SiTelegram} label="Telegram1" sublabel="get: file" />
              <FlowNode className="left-[430px] top-[70px]" icon={BrainCircuit} label="OpenAI" sublabel="transcribe recording" />
              <FlowNode className="left-[576px] top-[70px]" icon={PenLine} label="Edit Fields" sublabel="manual" />
              <FlowNode className="left-[418px] top-[212px]" icon={PenLine} label="Edit Fields1" sublabel="manual" active />

              <FlowNode className="left-[808px] top-[211px]" icon={Bot} label="AI Agent" sublabel="Tools Agent" active wide />
              <FlowNode className="left-[1114px] top-[212px]" icon={BrainCircuit} label="OpenAI1" sublabel="Message Model" active wide />

              <div className="absolute left-[666px] top-[342px]">
                <div className="relative flex h-[62px] w-[62px] items-center justify-center rounded-full border border-emerald-500/70 bg-[#34373f]">
                  <BrainCircuit className="h-7 w-7 text-slate-100" />
                  <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border border-slate-500 bg-[#555a64]" />
                  <Check className="absolute bottom-0 right-1 h-4 w-4 text-emerald-400" />
                </div>
                <p className="mt-2 w-[94px] -translate-x-4 text-center text-sm font-bold text-white">OpenAI Chat Model</p>
              </div>

              <div className="absolute left-[794px] top-[342px]">
                <div className="relative flex h-[62px] w-[62px] items-center justify-center rounded-full border border-emerald-500/70 bg-[#34373f]">
                  <Database className="h-7 w-7 text-slate-100" />
                  <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border border-slate-500 bg-[#555a64]" />
                  <Check className="absolute bottom-0 right-1 h-4 w-4 text-emerald-400" />
                </div>
                <p className="mt-2 w-[112px] -translate-x-6 text-center text-sm font-bold text-white">Window Buffer Memory</p>
              </div>

              {tools.map((tool, index) => (
                <ToolNode key={tool.label} x={tool.x} icon={tool.icon} label={tool.label} danger={index === 1} />
              ))}

              <PortLabel className="left-[254px] top-[214px]">true</PortLabel>
              <PortLabel className="left-[254px] top-[246px]">false</PortLabel>
              <PortLabel className="left-[336px] top-[250px]">1 item</PortLabel>
              <PortLabel className="left-[650px] top-[250px]">1 item</PortLabel>
              <PortLabel className="left-[1038px] top-[250px]">1 item</PortLabel>
              <PortLabel className="left-[690px] top-[320px]">Model</PortLabel>
              <PortLabel className="left-[808px] top-[320px]">Memory</PortLabel>
              <PortLabel className="left-[945px] top-[336px]">Tool</PortLabel>

              <div className="absolute left-[934px] top-[286px] grid h-6 w-6 place-items-center rounded-sm border border-slate-600 bg-[#2d3036] text-slate-400">
                <Plus className="h-4 w-4" />
              </div>
              <div className="absolute left-[1268px] top-[287px] grid h-6 w-6 place-items-center rounded-sm border border-slate-600 bg-[#2d3036] text-slate-400">
                <Plus className="h-4 w-4" />
              </div>

              <div className="absolute bottom-5 left-5 max-w-[570px] rounded-lg border border-white/10 bg-black/22 p-4 backdrop-blur">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
                  <BookOpen className="h-4 w-4 text-primary" />
                  Simple explanation
                </div>
                <p className="text-sm leading-6 text-slate-300">
                  Example: a Telegram or WhatsApp message arrives. The workflow checks what kind of message it is, transcribes voice if needed, prepares clean data, lets the AI agent use memory and tools, then sends the right answer or update.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
