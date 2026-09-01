import { motion } from 'framer-motion';
import { 
  SiNextdotjs, SiReact, SiTypescript, SiTailwindcss, 
  SiNestjs, SiNodedotjs, SiPython, SiFastapi,
  SiPostgresql, SiMongodb, SiRedis, 
  SiDocker, SiKubernetes, SiTerraform,
  SiLangchain, SiAnthropic
} from 'react-icons/si';
import { Bot, Brain, Cloud, GitBranch, Network, Workflow } from 'lucide-react';

export function TechStack() {
  const stack = [
    {
      category: "Experience Layer",
      summary: "The screens your team and customers use: dashboards, portals, forms, and admin panels.",
      techs: [
        { icon: SiReact, name: "React" },
        { icon: SiNextdotjs, name: "Next.js" },
        { icon: SiTypescript, name: "TypeScript" },
        { icon: SiTailwindcss, name: "Tailwind CSS" }
      ]
    },
    {
      category: "Backend & APIs",
      summary: "The behind-the-scenes engine that saves data, runs rules, and connects your business apps.",
      techs: [
        { icon: SiPython, name: "Python" },
        { icon: SiFastapi, name: "FastAPI" },
        { icon: SiNodedotjs, name: "Node.js" },
        { icon: SiNestjs, name: "NestJS" }
      ]
    },
    {
      category: "AI & Automation",
      summary: "The tools that answer questions, read messages, automate tasks, and help staff work faster.",
      techs: [
        { icon: Brain, name: "OpenAI" },
        { icon: SiAnthropic, name: "Claude" },
        { icon: SiLangchain, name: "LangChain" },
        { icon: Workflow, name: "n8n" },
        { icon: Bot, name: "CrewAI" },
        { icon: Network, name: "MCP" }
      ]
    },
    {
      category: "Data Systems",
      summary: "The place where customer records, orders, reports, files, and search data stay organized.",
      techs: [
        { icon: SiPostgresql, name: "PostgreSQL" },
        { icon: SiMongodb, name: "MongoDB" },
        { icon: SiRedis, name: "Redis" },
        { icon: Brain, name: "Vector DBs" }
      ]
    },
    {
      category: "Cloud & DevOps",
      summary: "The secure hosting and delivery setup that keeps your software available and ready to grow.",
      techs: [
        { icon: Cloud, name: "AWS / GCP / Azure" },
        { icon: SiDocker, name: "Docker" },
        { icon: SiTerraform, name: "Terraform" },
        { icon: GitBranch, name: "GitHub Actions" },
        { icon: SiKubernetes, name: "Kubernetes" }
      ]
    }
  ];

  return (
    <section id="stack" className="border-y border-border bg-muted/60 py-24 md:py-28" data-testid="tech-stack-section">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
          <motion.p
            className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            Technology Stack
          </motion.p>
          <motion.h2 
            className="font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            The tools behind the work.
          </motion.h2>
          </div>
          <motion.p
            className="max-w-2xl text-lg leading-8 text-secondary-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            You do not need to know every tool here. This stack simply means your product can be fast, secure, connected to your apps, and ready for real customers.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
          {stack.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-lg border border-border bg-card p-5 shadow-sm"
            >
              <h4 className="mb-3 border-b border-border pb-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-primary">
                {group.category}
              </h4>
              <p className="mb-5 min-h-[96px] text-sm leading-6 text-secondary-foreground">
                {group.summary}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {group.techs.map((tech, tIdx) => (
                  <div 
                    key={tIdx} 
                    className="group flex min-h-24 flex-col items-center justify-center rounded-lg border border-border/70 bg-background/70 p-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card hover:shadow-sm"
                    title={tech.name}
                  >
                    <tech.icon size={28} className="mb-3 text-secondary-foreground transition-colors group-hover:text-primary" />
                    <span className="text-xs font-semibold leading-tight text-secondary-foreground group-hover:text-foreground">{tech.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
