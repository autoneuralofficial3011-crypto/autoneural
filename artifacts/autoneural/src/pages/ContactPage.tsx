import { PageLayout } from '@/components/layout/PageLayout';
import { PageHero } from '@/components/layout/PageHero';
import { Contact } from '@/components/home/Contact';
import { TrustSignals } from '@/components/home/TrustSignals';
import { Faq } from '@/components/home/Faq';
import { fallbackFaqs } from '@/lib/content-fallbacks';

const WHATSAPP_URL =
  "https://wa.me/916297927642?text=Hi%20Autoneural!%20I'd%20like%20to%20discuss%20an%20AI%20project%20for%20my%20business.";

export default function ContactPage() {
  return (
    <PageLayout>
      <PageHero
        breadcrumb="Contact"
        eyebrow="Contact"
        title={
          <>
            Tell us what is slow,
            <span className="block text-primary">and we will tell you what to do.</span>
          </>
        }
        description="Send the details below and we reply within one working day — usually the same day. Prefer to talk first? Call or WhatsApp us and skip the form entirely."
        actions={
          <>
            <a
              href="tel:+916297927642"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-accent md:text-base"
            >
              Call +91 62979 27642
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F8F52] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#177242] md:text-base"
            >
              Message on WhatsApp
            </a>
          </>
        }
      />

      <Contact source="contact-page" />
      <TrustSignals />
      <Faq fallback={fallbackFaqs} />
    </PageLayout>
  );
}
