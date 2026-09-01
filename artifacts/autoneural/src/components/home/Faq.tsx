import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'wouter';
import { MessageCircleQuestion, Minus, Plus } from 'lucide-react';
import { useListFaqs, type Faq as FaqItem } from '@workspace/api-client-react';
import { contentQueryOptions, withFallback } from '@/lib/content-fallbacks';

type FaqProps = {
  topic?: string;
  title?: string;
  description?: string;
  fallback: FaqItem[];
};

export function Faq({
  topic = 'general',
  title = 'Questions we get asked before every project.',
  description = 'If something is not covered here, ask us directly — we would rather answer honestly than let you guess.',
  fallback,
}: FaqProps) {
  const { data } = useListFaqs({ topic }, contentQueryOptions);
  const faqs = withFallback(data, fallback);
  const [openId, setOpenId] = useState<number | null>(faqs[0]?.id ?? null);

  return (
    <section id="faq" className="bg-background py-24 md:py-28" data-testid="faq-section">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.p
              className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              Straight answers
            </motion.p>
            <motion.h2
              className="mb-5 font-serif text-4xl font-semibold leading-[0.98] text-foreground md:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              {title}
            </motion.h2>
            <motion.p
              className="mb-8 max-w-md text-base leading-7 text-secondary-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-accent md:text-base"
              >
                <MessageCircleQuestion size={17} />
                Ask your question
              </Link>
            </motion.div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: Math.min(idx, 5) * 0.06 }}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen ? 'border-primary/35 bg-card shadow-clay' : 'border-border bg-card/55'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                    data-testid={`faq-question-${idx}`}
                  >
                    <span className="font-heading text-base font-semibold text-foreground md:text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-primary bg-primary text-white'
                          : 'border-border text-secondary-foreground'
                      }`}
                    >
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p className="px-6 pb-6 text-sm leading-7 text-secondary-foreground md:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
