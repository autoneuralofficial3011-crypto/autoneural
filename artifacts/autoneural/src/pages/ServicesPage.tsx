import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { Services } from '@/components/home/Services';
import { Process } from '@/components/home/Process';
import { TechStack } from '@/components/home/TechStack';
import { CustomAgents } from '@/components/home/CustomAgents';
import { TrustSignals } from '@/components/home/TrustSignals';
import { ClientResults } from '@/components/home/ClientResults';
import { Faq } from '@/components/home/Faq';
import { Contact } from '@/components/home/Contact';
import { fallbackFaqs } from '@/lib/content-fallbacks';

export default function ServicesPage() {
  return (
    <PageLayout>
      <PageHero
        breadcrumb="Services"
        eyebrow="Services"
        title={
          <>
            Practical AI, automation,
            <span className="block text-primary">and software that earns its cost.</span>
          </>
        }
        description="We start from the work that is slowing your team down — not from a product we are trying to sell. Then we build the smallest thing that fixes it, and grow from there."
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:shadow-clay-hover md:text-base"
            >
              Book a discovery call
              <ArrowRight size={17} />
            </Link>
            <Link
              href="/website-development"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-foreground hover:bg-card md:text-base"
            >
              Website development
            </Link>
          </>
        }
      />

      <Services />
      <CustomAgents />
      <Process />
      <TechStack />
      <ClientResults />
      <TrustSignals />
      <Faq fallback={fallbackFaqs} />
      <Contact source="services" />
    </PageLayout>
  );
}
