import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowUpRight } from 'lucide-react';
import { useListServices } from '@workspace/api-client-react';
import { contentQueryOptions, fallbackServices, withFallback } from '@/lib/content-fallbacks';
import { serviceIcon } from '@/lib/service-icons';

/** Featured services link through to their own page. */
const serviceLinks: Record<string, string> = {
  aivora: '/aivora',
  'website-development': '/website-development',
  chatbots: '/ai-chatbots',
  'ai-agents': '/ai-chatbots',
};

export function Services() {
  const { data } = useListServices(undefined, contentQueryOptions);
  const services = withFallback(data, fallbackServices);

  return (
    <section id="services" className="py-24 bg-background" data-testid="services-section">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            What We Can Help With
          </motion.h2>
          <motion.div
            className="w-20 h-1 bg-primary rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = serviceIcon(service.icon);
            const href = serviceLinks[service.slug];

            const card = (
              <>
                <div
                  className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                    service.featured
                      ? 'bg-primary/12 text-primary'
                      : 'bg-muted text-primary group-hover:bg-primary/10'
                  }`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="mb-3 flex items-center gap-2 font-heading text-xl font-semibold text-foreground">
                  {service.name}
                  {href && (
                    <ArrowUpRight
                      size={17}
                      className="text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  )}
                </h3>
                <p className="text-sm leading-relaxed text-secondary-foreground">
                  {service.description}
                </p>
              </>
            );

            const className = `group block rounded-2xl border p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-clay ${
              service.featured
                ? 'border-primary/30 bg-white'
                : 'border-border bg-white'
            }`;

            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.05 }}
                data-testid={`service-card-${index}`}
              >
                {href ? (
                  <Link href={href} className={className}>
                    {card}
                  </Link>
                ) : (
                  <div className={className}>{card}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
