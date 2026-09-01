import { motion } from 'framer-motion';
import { useListPosts } from '@workspace/api-client-react';
import { contentQueryOptions, fallbackPosts, withFallback } from '@/lib/content-fallbacks';

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

export function Insights() {
  const { data } = useListPosts(contentQueryOptions);
  const insights = withFallback(data, fallbackPosts).slice(0, 3);

  return (
    <section id="insights" className="py-32 bg-background" data-testid="insights-section">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.h2
              className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              From the Team
            </motion.h2>
            <motion.div
              className="w-20 h-1 bg-primary rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            />
          </div>
          <motion.a
            href="#insights"
            className="text-primary font-medium hover:text-foreground transition-colors inline-flex items-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            View All Notes →
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {insights.map((post, idx) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group cursor-pointer"
              data-testid={`insight-card-${idx}`}
            >
              <div className="block p-8 rounded-2xl bg-muted border border-border group-hover:bg-white group-hover:shadow-clay group-hover:border-primary/20 transition-all duration-500 h-full flex flex-col">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="px-3 py-1 bg-white border border-border rounded-md text-xs font-mono font-medium text-foreground tracking-wide group-hover:border-primary/20 transition-colors">
                    {post.category}
                  </span>
                  <span className="text-sm text-secondary-foreground">
                    {dateFormatter.format(new Date(post.publishedAt))}
                  </span>
                  <span className="text-sm text-secondary-foreground">
                    · {post.readMinutes} min read
                  </span>
                </div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-secondary-foreground mb-8 leading-relaxed flex-grow">
                  {post.excerpt}
                </p>
                <div className="mt-auto font-medium text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                  Read More <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
