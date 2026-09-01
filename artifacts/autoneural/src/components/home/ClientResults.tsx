import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { useListProjects } from '@workspace/api-client-react';
import { contentQueryOptions, fallbackProjects, withFallback } from '@/lib/content-fallbacks';

type ClientResultsProps = {
  category?: string;
  title?: string;
  eyebrow?: string;
  description?: string;
};

export function ClientResults({
  category,
  eyebrow = 'Measured outcomes',
  title = 'What changed after we shipped.',
  description = 'Every engagement is judged on one thing: whether a real number moved. These are the outcomes clients agreed we could publish.',
}: ClientResultsProps) {
  const { data } = useListProjects(category ? { category } : undefined, contentQueryOptions);
  const all = withFallback(data, fallbackProjects);
  const projects = category ? all.filter((p) => p.category === category) : all;

  if (projects.length === 0) return null;

  return (
    <section
      id="results"
      className="bg-background py-24 md:py-28"
      data-testid="client-results-section"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <motion.p
              className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              {eyebrow}
            </motion.p>
            <motion.h2
              className="font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              {title}
            </motion.h2>
          </div>
          <motion.p
            className="max-w-xl text-lg leading-8 text-secondary-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {description}
          </motion.p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
              className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-clay"
              data-testid={`client-result-${idx}`}
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="rounded-full border border-border bg-muted px-3 py-1.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-secondary-foreground">
                  {project.industry}
                </span>
                <ArrowUpRight
                  size={17}
                  className="text-secondary-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </div>

              <div className="mb-5 flex items-start gap-3 rounded-2xl bg-primary/[0.07] p-4">
                <TrendingUp size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                <p className="font-heading text-base font-semibold leading-6 text-foreground">
                  {project.outcome}
                </p>
              </div>

              <h3 className="mb-2 font-heading text-xl font-semibold text-foreground">
                {project.title}
              </h3>
              <p className="mb-6 flex-grow text-sm leading-6 text-secondary-foreground">
                {project.summary}
              </p>

              <div className="mt-auto flex flex-wrap gap-2 border-t border-border pt-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-background px-3 py-1 font-mono text-[0.66rem] text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          className="mt-8 rounded-2xl border border-primary/25 bg-primary/5 px-5 py-4 text-sm leading-6 text-secondary-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="font-semibold text-foreground">Client privacy note:</span> client names
          are published only with permission, and we never expose live systems, credentials, or
          confidential processes.{' '}
          <Link href="/contact" className="font-semibold text-primary hover:underline">
            Ask us for references
          </Link>{' '}
          if you would like to speak to someone directly.
        </motion.p>
      </div>
    </section>
  );
}
