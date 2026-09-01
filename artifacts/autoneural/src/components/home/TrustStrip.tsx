import type { IconType } from 'react-icons';
import {
  SiAnthropic,
  SiCloudflare,
  SiDocker,
  SiGooglecloud,
  SiGooglegemini,
  SiN8N,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
  SiVercel,
  SiWhatsapp,
} from 'react-icons/si';

type Tool = { icon: IconType; name: string; color: string };

/** Real brand colours — these are the platforms every build runs on. */
const tools: Tool[] = [
  { icon: SiReact, name: 'React', color: '#61DAFB' },
  { icon: SiTypescript, name: 'TypeScript', color: '#3178C6' },
  { icon: SiNodedotjs, name: 'Node.js', color: '#5FA04E' },
  { icon: SiPython, name: 'Python', color: '#3776AB' },
  { icon: SiPostgresql, name: 'PostgreSQL', color: '#4169E1' },
  { icon: SiAnthropic, name: 'Claude', color: '#D97757' },
  { icon: SiGooglegemini, name: 'Gemini', color: '#8E75B2' },
  { icon: SiN8N, name: 'n8n', color: '#EA4B71' },
  { icon: SiWhatsapp, name: 'WhatsApp API', color: '#25D366' },
  { icon: SiCloudflare, name: 'Cloudflare', color: '#F38020' },
  { icon: SiGooglecloud, name: 'Google Cloud', color: '#4285F4' },
  { icon: SiDocker, name: 'Docker', color: '#2496ED' },
  { icon: SiVercel, name: 'Vercel', color: '#1F1F1F' },
];

export function TrustStrip() {
  const duplicated = [...tools, ...tools];

  return (
    <section
      className="overflow-hidden border-y border-border bg-background py-12"
      data-testid="trust-strip"
    >
      <div className="container mx-auto mb-8 px-6 text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-secondary-foreground">
          Built on platforms your business already trusts
        </p>
      </div>

      <div className="relative flex w-full">
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />

        <div className="flex w-max animate-[marquee_36s_linear_infinite] hover:[animation-play-state:paused]">
          {duplicated.map((tool, idx) => (
            <div
              key={`${tool.name}-${idx}`}
              className="flex w-36 flex-col items-center justify-center gap-2 px-6 transition-transform duration-300 hover:scale-110 sm:w-44"
              title={tool.name}
            >
              <tool.icon size={34} style={{ color: tool.color }} />
              <span className="whitespace-nowrap text-xs font-medium text-secondary-foreground">
                {tool.name}
              </span>
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      </div>
    </section>
  );
}
