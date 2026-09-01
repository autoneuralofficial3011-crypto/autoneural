import { motion } from 'framer-motion';
import { Building2, Quote, Star } from 'lucide-react';
import { useListTestimonials } from '@workspace/api-client-react';
import { contentQueryOptions, fallbackTestimonials, withFallback } from '@/lib/content-fallbacks';

export function Testimonials() {
  const { data } = useListTestimonials(contentQueryOptions);
  const testimonials = withFallback(data, fallbackTestimonials);

  return (
    <section id="testimonials" className="py-32 bg-muted" data-testid="testimonials-section">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <motion.p
            className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            Client Results
          </motion.p>
          <motion.h2
            className="mb-4 font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            What our clients say.
          </motion.h2>
          <motion.div
            className="mx-auto h-1 w-20 rounded-full bg-primary"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.12 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-clay"
              data-testid={`testimonial-card-${idx}`}
            >
              <Quote
                size={64}
                className="pointer-events-none absolute -right-3 -top-3 text-primary/[0.07] transition-colors duration-500 group-hover:text-primary/[0.13]"
              />

              <div className="relative z-10 mb-5 flex items-center gap-3">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={15}
                      className={
                        i < test.rating
                          ? 'fill-[#F5A623] text-[#F5A623]'
                          : 'text-border'
                      }
                    />
                  ))}
                </div>
                {test.result && (
                  <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-[0.62rem] font-bold uppercase tracking-[0.12em] text-primary">
                    {test.result}
                  </span>
                )}
              </div>

              <p className="relative z-10 mb-8 flex-grow text-base leading-7 text-foreground">
                “{test.quote}”
              </p>

              <div className="relative z-10 mt-auto flex items-center justify-between gap-4 border-t border-border pt-5">
                <div className="min-w-0">
                  <h4 className="truncate font-heading font-bold text-foreground">{test.name}</h4>
                  <p className="truncate text-sm text-secondary-foreground">
                    {test.role}, {test.company}
                  </p>
                </div>
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-muted text-secondary-foreground">
                  <Building2 size={19} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
