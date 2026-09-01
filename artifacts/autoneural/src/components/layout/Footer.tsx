import { FaLinkedin } from 'react-icons/fa';
import { SiX, SiGithub } from 'react-icons/si';
import { Link } from 'wouter';
import { NewsletterForm } from '@/components/layout/NewsletterForm';
import logoPath from '@assets/autoneural_logo.webp';

const columns = [
  {
    title: 'Company',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Process', href: '/services#process' },
      { name: 'Industries', href: '/industries' },
      { name: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { name: 'Aivora — AI Calling Agent', href: '/aivora' },
      { name: 'Website Development', href: '/website-development' },
      { name: 'AI Chatbots & Agents', href: '/ai-chatbots' },
      { name: 'Task Automation', href: '/services' },
      { name: 'Custom Software', href: '/services' },
    ],
  },
  {
    title: 'Capabilities',
    links: [
      { name: 'What Aivora Does', href: '/aivora#aivora-capabilities' },
      { name: 'Aivora Plans', href: '/aivora#aivora-plans' },
      { name: 'Omnichannel Support', href: '/ai-chatbots#omnichannel' },
      { name: 'Chatbot Features', href: '/ai-chatbots#chatbot-features' },
      { name: 'Integrations', href: '/ai-chatbots#integrations' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background pb-12 pt-24" data-testid="footer">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-6 lg:gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="mb-6 flex items-center gap-3">
              <img
                src={logoPath}
                alt="Autoneural"
                width={32}
                height={32}
                loading="lazy"
                decoding="async"
                className="h-8 w-8 rounded-full"
              />
              <span className="font-heading text-xl font-bold text-primary">AUTONEURAL</span>
            </Link>
            <p className="mb-8 max-w-sm text-secondary-foreground">
              Custom AI agents, chatbots, automations, dashboards, and high-performing websites for
              businesses that want to save time and grow faster.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/company/autoneural"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-foreground transition-colors hover:text-primary"
                aria-label="Autoneural on LinkedIn"
                data-testid="social-linkedin"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://twitter.com/autoneural"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-foreground transition-colors hover:text-primary"
                aria-label="Autoneural on X"
                data-testid="social-twitter"
              >
                <SiX size={20} />
              </a>
              <a
                href="https://github.com/autoneural"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-foreground transition-colors hover:text-primary"
                aria-label="Autoneural on GitHub"
                data-testid="social-github"
              >
                <SiGithub size={20} />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-6 font-heading font-semibold text-foreground">{column.title}</h4>
              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-secondary-foreground transition-colors hover:text-primary"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="mb-6 font-heading font-semibold text-foreground">Newsletter</h4>
            <p className="mb-4 text-sm text-secondary-foreground">
              Simple notes on AI, automation, and business growth.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-secondary-foreground md:flex-row">
          <p>&copy; {new Date().getFullYear()} Autoneural. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition-colors hover:text-foreground">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
