import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { Industries } from '@/components/home/Industries';
import { CaseStudies } from '@/components/home/CaseStudies';
import { ClientResults } from '@/components/home/ClientResults';
import { Testimonials } from '@/components/home/Testimonials';
import { TrustSignals } from '@/components/home/TrustSignals';
import { Contact } from '@/components/home/Contact';

export default function IndustriesPage() {
  return (
    <PageLayout>
      <PageHero
        breadcrumb="Industries"
        eyebrow="Industries"
        title={
          <>
            We learn your industry
            <span className="block text-primary">before we write any code.</span>
          </>
        }
        description="Twelve sectors, one method: understand how the work actually happens, find where time and money leak, and build the smallest system that closes the gap."
        actions={
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:shadow-clay-hover md:text-base"
          >
            Talk about your sector
            <ArrowRight size={17} />
          </Link>
        }
      />

      <Industries />
      <ClientResults />
      <CaseStudies />
      <Testimonials />
      <TrustSignals />
      <Contact source="industries" />
    </PageLayout>
  );
}
