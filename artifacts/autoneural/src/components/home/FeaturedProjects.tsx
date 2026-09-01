import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import crmErpImg from '@/assets/project-visuals/crm-erp-automation.svg';
import ecommerceImg from '@/assets/project-visuals/ecommerce-support.svg';
import financeImg from '@/assets/project-visuals/finance-documents.svg';
import healthcareImg from '@/assets/project-visuals/healthcare-copilot.svg';
import manufacturingImg from '@/assets/project-visuals/manufacturing-quality.svg';
import seafoodImg from '@/assets/project-visuals/seafood-trade.svg';

const projects = [
  {
    title: "AI Seafood Trade Operating System",
    category: "Seafood Export & Trading",
    outcome: "One place to manage buyers, prices, papers, and shipments.",
    description: "A business platform for seafood exporters that helps teams prepare quotes, match buyers with products, create export documents, track shipments, and understand profit margins.",
    details: ["Find suitable buyers faster", "Prepare export papers with less manual work", "See prices and margins clearly"],
    tech: ["Next.js", "NestJS", "OpenAI", "PostgreSQL", "AWS"],
    image: seafoodImg,
  },
  {
    title: "Healthcare AI Operations Copilot",
    category: "Healthcare",
    outcome: "Less paperwork for healthcare teams.",
    description: "A support tool that helps collect patient details, organize follow-ups, prepare summaries, route appointments, and give staff clearer daily reports.",
    details: ["Collect patient information", "Summarize notes for staff", "Track follow-ups and appointments"],
    tech: ["React", "Python", "LLMs", "MongoDB", "Azure"],
    image: healthcareImg,
  },
  {
    title: "Manufacturing Quality Automation",
    category: "Manufacturing",
    outcome: "Spot quality issues earlier.",
    description: "A factory support system that flags product issues, records shift performance, alerts managers, and helps teams take action before small problems become costly.",
    details: ["Find defects quickly", "Create shift reports", "Alert managers when action is needed"],
    tech: ["Python", "TensorFlow", "Redis", "Docker", "GCP"],
    image: manufacturingImg,
  },
  {
    title: "Enterprise CRM & ERP Automation",
    category: "Professional Services",
    outcome: "Sales, support, billing, and reports stay updated.",
    description: "A system that updates customer records, follows up with leads, summarizes calls, keeps billing tasks moving, and syncs information across business tools.",
    details: ["Prioritize better leads", "Summarize calls and emails", "Keep business records in sync"],
    tech: ["Node.js", "LangChain", "n8n", "Redis", "APIs"],
    image: crmErpImg,
  },
  {
    title: "E-commerce Support Intelligence",
    category: "E-commerce",
    outcome: "Answer customers faster on WhatsApp and web chat.",
    description: "A support setup that answers product questions, checks order status, handles returns, warns staff about unhappy customers, and passes important chats to humans.",
    details: ["WhatsApp and website chatbot", "Order and return updates", "Clear support dashboard"],
    tech: ["Next.js", "OpenAI", "WhatsApp API", "MongoDB", "Vercel"],
    image: ecommerceImg,
  },
  {
    title: "Finance Document Processing",
    category: "Finance",
    outcome: "Invoices and files move faster.",
    description: "A finance tool that reads invoices, pulls out important details, checks them, sends them for approval, and keeps a clean record for audits.",
    details: ["Read invoices automatically", "Send files for approval", "Keep audit records organized"],
    tech: ["Python", "Gemini", "PostgreSQL", "Docker", "Azure"],
    image: financeImg,
  },
];

export function FeaturedProjects() {
  return (
    <section id="projects" className="bg-background py-28 md:py-32" data-testid="featured-projects-section">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
          <motion.p
            className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            Selected Work
          </motion.p>
          <motion.h2
            className="font-serif text-5xl font-semibold leading-[0.94] text-foreground md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            Examples of what we can build for you.
          </motion.h2>
          </div>
          <motion.p
            className="max-w-2xl text-lg leading-8 text-secondary-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Every project starts with a real business problem: too much manual work, slow replies, scattered data, missed follow-ups, or reports that take hours to prepare.
          </motion.p>
        </div>

        <motion.div
          className="mb-8 rounded-lg border border-primary/25 bg-primary/5 px-5 py-4 text-sm leading-6 text-secondary-foreground"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          <span className="font-semibold text-foreground">Client privacy note:</span> we do not publish live client systems or disclose confidential technology. These examples show the type of solutions we build while protecting client work, data, and business processes.
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-clay"
              data-testid={`project-card-${idx}`}
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/8 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="rounded-full border border-white/25 bg-white/86 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-foreground backdrop-blur">
                    {project.category}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-white transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
              <div className="p-6">
                <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {project.outcome}
                </p>
                <div className="mb-3 flex items-start justify-between gap-4">
                  <h3 className="font-heading text-2xl font-bold leading-tight text-foreground">
                    {project.title}
                  </h3>
                </div>
                <p className="mb-5 text-sm leading-7 text-secondary-foreground">
                  {project.description}
                </p>
                <div className="mb-5 space-y-2 border-y border-border py-4">
                  {project.details.map((detail) => (
                    <div key={detail} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-primary" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-secondary-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
