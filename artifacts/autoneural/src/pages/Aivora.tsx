import { PageLayout } from '@/components/layout/PageLayout';
import { AivoraHero } from '@/components/aivora/AivoraHero';
import { AivoraIntro } from '@/components/aivora/AivoraIntro';
import { AivoraCapabilities } from '@/components/aivora/AivoraCapabilities';
import { AivoraLiveCall } from '@/components/aivora/AivoraLiveCall';
import { AivoraHowItWorks } from '@/components/aivora/AivoraHowItWorks';
import { AivoraPlans } from '@/components/aivora/AivoraPlans';
import { Integrations } from '@/components/home/Integrations';
import { TrustSignals } from '@/components/home/TrustSignals';
import { Testimonials } from '@/components/home/Testimonials';
import { Faq } from '@/components/home/Faq';
import { Contact } from '@/components/home/Contact';
import { fallbackAivoraFaqs } from '@/lib/content-fallbacks';

/**
 * Autoneural's Aivora — the AI calling agent and CRM.
 *
 * The product sections are its own; the proof and the enquiry flow are the
 * site's, so a visitor who arrives straight on this page still meets the same
 * Autoneural.
 */
export default function Aivora() {
  return (
    <PageLayout>
      <AivoraHero />
      <AivoraIntro />
      <AivoraCapabilities />
      <AivoraLiveCall />
      <AivoraHowItWorks />
      <Integrations />
      <AivoraPlans />
      <TrustSignals />
      <Testimonials />
      <Faq
        topic="aivora"
        title="Aivora questions, answered plainly."
        description="What businesses ask us before letting an AI agent pick up the phone."
        fallback={fallbackAivoraFaqs}
      />
      <Contact source="aivora" />
    </PageLayout>
  );
}
