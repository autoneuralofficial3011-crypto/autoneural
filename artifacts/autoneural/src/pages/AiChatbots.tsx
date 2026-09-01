import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Bot, Building2, HeadphonesIcon, ShoppingBag, Stethoscope, Truck } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { CustomAgents } from '@/components/home/CustomAgents';
import { Omnichannel } from '@/components/home/Omnichannel';
import { ChatbotFeatures } from '@/components/home/ChatbotFeatures';
import { CoreMetrics } from '@/components/home/CoreMetrics';
import { Integrations } from '@/components/home/Integrations';
import { ClientResults } from '@/components/home/ClientResults';
import { TrustSignals } from '@/components/home/TrustSignals';
import { Testimonials } from '@/components/home/Testimonials';
import { Faq } from '@/components/home/Faq';
import { Contact } from '@/components/home/Contact';
import { fallbackChatbotFaqs } from '@/lib/content-fallbacks';

const useCases = [
  {
    icon: ShoppingBag,
    sector: 'Retail & E-commerce',
    job: 'Answers product and delivery questions, shares payment links, and recovers abandoned carts.',
  },
  {
    icon: Stethoscope,
    sector: 'Healthcare',
    job: 'Books and reschedules appointments, sends reminders, and collects intake details before a visit.',
  },
  {
    icon: Truck,
    sector: 'Logistics',
    job: 'Gives live shipment status, captures delivery exceptions, and routes escalations to the right desk.',
  },
  {
    icon: Building2,
    sector: 'Real Estate',
    job: 'Qualifies enquiries, shares matching listings, and books site visits straight into an agent calendar.',
  },
  {
    icon: HeadphonesIcon,
    sector: 'Services & B2B',
    job: 'Handles tier-one support, raises tickets, and hands complex cases to a human with full context.',
  },
  {
    icon: Bot,
    sector: 'Internal teams',
    job: 'Answers policy, stock, and reporting questions for staff inside Slack, Teams, or WhatsApp.',
  },
];

export default function AiChatbots() {
  return (
    <PageLayout>
      <PageHero
        breadcrumb="AI Chatbots & Agents"
        eyebrow="AI Chatbots & Agents"
        title={
          <>
            Custom AI agents that answer,
            <span className="block text-primary">decide, and get the job done.</span>
          </>
        }
        description="Built to your requirements, trained on your material, and connected to your systems — running on WhatsApp, your website, Instagram, phone calls, and your team's internal chat from one shared brain."
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:shadow-clay-hover md:text-base"
            >
              Describe your agent
              <ArrowRight size={17} />
            </Link>
            <a
              href="#omnichannel"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-foreground hover:bg-card md:text-base"
            >
              See the channels
            </a>
          </>
        }
      />

      <CustomAgents />
      <Omnichannel />
      <ChatbotFeatures />
      <CoreMetrics />

      {/* Use cases */}
      <section className="bg-background py-24 md:py-28">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-14 max-w-3xl">
            <motion.p
              className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              Where it earns its place
            </motion.p>
            <motion.h2
              className="font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              The same agent, shaped to your industry.
            </motion.h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((item, idx) => (
              <motion.div
                key={item.sector}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                className="group rounded-2xl border border-border bg-card/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-card hover:shadow-clay"
              >
                <item.icon
                  size={24}
                  className="mb-4 text-secondary-foreground transition-colors group-hover:text-primary"
                />
                <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                  {item.sector}
                </h3>
                <p className="text-sm leading-6 text-secondary-foreground">{item.job}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Integrations />
      <ClientResults
        eyebrow="Agent results"
        title="What our agents changed."
        description="Chatbot and automation projects, and the number each one moved."
      />
      <TrustSignals />
      <Testimonials />
      <Faq
        topic="chatbot"
        title="Chatbot questions, answered plainly."
        description="What businesses ask us before putting an AI agent in front of their customers."
        fallback={fallbackChatbotFaqs}
      />
      <Contact source="ai-chatbots" />
    </PageLayout>
  );
}
