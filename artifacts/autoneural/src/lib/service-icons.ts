import type { LucideIcon } from 'lucide-react';
import {
  Blocks,
  Bot,
  BrainCircuit,
  Cloud,
  Code,
  Cpu,
  Database,
  Globe,
  Lightbulb,
  LineChart,
  PhoneCall,
  Sparkles,
  Unplug,
  Workflow,
} from 'lucide-react';

/**
 * The `icon` column on the services table stores a lucide icon name.
 * Anything unrecognised falls back to Sparkles.
 */
const icons: Record<string, LucideIcon> = {
  Blocks,
  Bot,
  BrainCircuit,
  Cloud,
  Code,
  Cpu,
  Database,
  Globe,
  Lightbulb,
  LineChart,
  PhoneCall,
  Sparkles,
  Unplug,
  Workflow,
};

export function serviceIcon(name: string): LucideIcon {
  return icons[name] ?? Sparkles;
}
