import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { Statistics } from '@/components/home/Statistics';
import { WhyAutoneural } from '@/components/home/WhyAutoneural';
import { Team } from '@/components/home/Team';
import { TrustSignals } from '@/components/home/TrustSignals';
import { Testimonials } from '@/components/home/Testimonials';
import { Insights } from '@/components/home/Insights';
import { Faq } from '@/components/home/Faq';
import { Contact } from '@/components/home/Contact';
import { fallbackFaqs } from '@/lib/content-fallbacks';

export default function AboutPage() {
  return (
    <PageLayout>
      <PageHero
        breadcrumb="About"
        eyebrow="About Autoneural"
        title={
          <>
            A small team that ships
            <span className="block text-primary">systems businesses actually use.</span>
          </>
        }
        description="We are an AI-first software team working with businesses that do not have an in-house engineering department. We scope honestly, build in the open, hand over everything, and stay reachable after launch."
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:shadow-clay-hover md:text-base"
            >
              Work with us
              <ArrowRight size={17} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-foreground hover:bg-card md:text-base"
            >
              What we do
            </Link>
          </>
        }
      />

      <Statistics />
      <WhyAutoneural />
      <Team />
      <TrustSignals />
      <Testimonials />
      <Insights />
      <Faq fallback={fallbackFaqs} />
      <Contact source="about" />
    </PageLayout>
  );
}
