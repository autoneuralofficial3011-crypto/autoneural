import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import logoPath from '@assets/autoneural_logo.webp';

const navLinks = [
  { name: 'Aivora', href: '/aivora', highlight: true },
  { name: 'Services', href: '/services' },
  { name: 'Web Development', href: '/website-development' },
  { name: 'AI Chatbots', href: '/ai-chatbots' },
  { name: 'Industries', href: '/industries' },
  { name: 'About', href: '/about' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-6'
        }`}
        data-testid="navbar"
      >
        <div className="mx-auto flex w-[calc(100%-2rem)] max-w-7xl items-center justify-between rounded-full border border-border/80 bg-card/82 px-4 py-2.5 shadow-clay backdrop-blur-xl md:px-6">
          <Link href="/" className="group flex min-w-0 items-center gap-3" data-testid="link-home">
            <img
              src={logoPath}
              alt="Autoneural"
              width={36}
              height={36}
              fetchPriority="high"
              decoding="async"
              className="h-9 w-9 rounded-full bg-white object-contain shadow-sm ring-1 ring-border"
            />
            <span className="hidden font-heading text-lg font-semibold tracking-tight text-foreground sm:inline">
              Autoneural
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-5 lg:flex xl:gap-7" data-testid="nav-desktop">
            {navLinks.map((link) => {
              const isActive = location === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`group relative whitespace-nowrap text-sm font-medium transition-colors ${
                    isActive ? 'text-foreground' : 'text-secondary-foreground hover:text-foreground'
                  }`}
                  data-testid={`link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.name}
                  {link.highlight && !isActive && (
                    <span className="ml-1.5 inline-block rounded-full bg-aivora/15 px-1.5 py-0.5 align-middle font-mono text-[0.55rem] font-bold uppercase tracking-[0.1em] text-aivora-deep">
                      New
                    </span>
                  )}
                  <span
                    className={`absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="inline-block whitespace-nowrap rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold text-background shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
              data-testid="button-book-consultation"
            >
              Get in touch
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="rounded-full border border-border bg-background p-2 text-foreground lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-background px-6 pb-6 pt-24 lg:hidden"
            data-testid="mobile-drawer"
          >
            <nav className="mt-8 flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="font-heading text-2xl font-medium text-foreground transition-colors hover:text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`mobile-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-block w-full rounded-full bg-foreground px-8 py-4 text-lg font-medium text-background shadow-sm"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="mobile-button-book-consultation"
                >
                  Get in touch
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
