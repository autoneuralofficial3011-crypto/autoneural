import type { FormEvent } from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  SendHorizonal,
} from 'lucide-react';
import { useCreateLead, type LeadInput } from '@workspace/api-client-react';

const CONTACT_EMAILS = [
  'priyanshumaity.tech@gmail.com',
  'autoneural.official3011@gmail.com',
  'official@autoneural.in',
];

function buildGmailUrl(lead: LeadInput): string {
  const subject = `New Autoneural enquiry from ${lead.name || 'website visitor'}`;
  const body = [
    'New project enquiry from the Autoneural website',
    '',
    `Name: ${lead.name}`,
    `Company: ${lead.company || 'Not provided'}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    `Service needed: ${lead.service}`,
    '',
    'Message:',
    lead.message,
  ].join('\n');

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT_EMAILS.join(','),
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Contact({ source = 'website' }: { source?: string }) {
  const [reference, setReference] = useState<string | null>(null);
  const [gmailFallbackUrl, setGmailFallbackUrl] = useState<string | null>(null);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const createLead = useCreateLead();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const lead: LeadInput = {
      name: String(data.get('name') || ''),
      company: String(data.get('company') || ''),
      email: String(data.get('email') || ''),
      phone: String(data.get('phone') || ''),
      service: String(data.get('service') || ''),
      message: String(data.get('message') || ''),
      source,
    };

    setGmailFallbackUrl(null);
    setPopupBlocked(false);

    /**
     * The enquiry must reach the Autoneural inbox even when server-side SMTP is
     * not configured or the API is unreachable. In that case we hand the
     * visitor a Gmail compose window with every field already filled in, and
     * keep a visible link in case the browser blocks the popup.
     */
    const openMailCompose = () => {
      const url = buildGmailUrl(lead);
      setGmailFallbackUrl(url);
      const opened = window.open(url, '_blank', 'noopener,noreferrer');
      setPopupBlocked(!opened);
    };

    try {
      const result = await createLead.mutateAsync({ data: lead });
      setReference(result.reference);
      form.reset();

      if (!result.delivered) openMailCompose();
    } catch {
      setReference('unsent');
      openMailCompose();
    }
  };

  const isSubmitting = createLead.isPending;
  const serverDelivered = reference !== null && reference !== 'unsent' && !gmailFallbackUrl;

  return (
    <section id="contact" className="bg-foreground py-0 text-background" data-testid="contact-section">
      <div className="grid min-h-[780px] grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-20 md:px-12 lg:px-20 xl:px-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Get in touch
            </p>
            <h2 className="mb-6 font-serif text-5xl font-semibold leading-[0.96] text-white md:text-6xl">
              Tell us what you want to make easier.
            </h2>
            <p className="mb-10 max-w-xl text-lg leading-8 text-gray-400">
              Share the work that takes too much time, the customer questions you keep answering, or the reports your team builds by hand. We will suggest a practical AI or automation plan.
            </p>

            {reference ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-primary/30 bg-primary/10 p-8"
                data-testid="contact-success"
              >
                {serverDelivered ? (
                  <>
                    <CheckCircle2 size={30} className="mb-4 text-primary" />
                    <h3 className="mb-3 font-heading text-2xl font-bold text-white">
                      Enquiry sent.
                    </h3>
                    <p className="mb-4 max-w-lg text-base leading-7 text-gray-300">
                      It has landed in our inbox. We reply to every enquiry within one working day —
                      usually the same day. If it is urgent, WhatsApp or call us on the number below.
                    </p>
                    <p className="mb-6 font-mono text-xs uppercase tracking-[0.16em] text-primary">
                      Reference {reference}
                    </p>
                  </>
                ) : (
                  <>
                    <SendHorizonal size={30} className="mb-4 text-primary" />
                    <h3 className="mb-3 font-heading text-2xl font-bold text-white">
                      {popupBlocked ? 'One last tap' : 'Your email is ready to send.'}
                    </h3>
                    <p className="mb-6 max-w-lg text-base leading-7 text-gray-300">
                      {popupBlocked
                        ? 'Your browser blocked the new tab. Open your email with everything already filled in — just press send.'
                        : 'We opened your email with every detail already filled in. Press send there and it reaches us straight away.'}
                    </p>

                    {gmailFallbackUrl && (
                      <a
                        href={gmailFallbackUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 md:text-base"
                        data-testid="contact-open-mail"
                      >
                        <Mail size={17} />
                        Open email and send
                      </a>
                    )}

                    <p className="mb-6 text-sm leading-6 text-gray-400">
                      Prefer not to? WhatsApp or call us on the number below — we answer either way.
                    </p>
                  </>
                )}

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setReference(null);
                      setGmailFallbackUrl(null);
                      setPopupBlocked(false);
                    }}
                    className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-primary hover:text-primary"
                  >
                    Send another enquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form className="space-y-5" data-testid="contact-form" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-gray-400">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors placeholder:text-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-company" className="mb-2 block text-sm font-medium text-gray-400">Company</label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors placeholder:text-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="Business name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-gray-400">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors placeholder:text-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="mb-2 block text-sm font-medium text-gray-400">Phone number</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      minLength={6}
                      maxLength={24}
                      pattern="[+0-9][0-9\s()\-]{5,23}"
                      title="Include the country code, for example +91 98765 43210"
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors placeholder:text-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="+91 98765 43210"
                      data-testid="input-phone"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="mb-2 block text-sm font-medium text-gray-400">What do you need?</label>
                  <select
                    id="contact-service"
                    name="service"
                    defaultValue=""
                    required
                    className="w-full appearance-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="" disabled className="text-black">Choose one</option>
                    <option value="Custom AI agent or chatbot" className="text-black">Custom AI agent or chatbot</option>
                    <option value="Website development" className="text-black">Website development</option>
                    <option value="Save time with automation" className="text-black">Save time with automation</option>
                    <option value="Dashboard or reports" className="text-black">Dashboard or reports</option>
                    <option value="Custom business software" className="text-black">Custom business software</option>
                    <option value="Not sure yet" className="text-black">Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-gray-400">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors placeholder:text-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Example: We spend 3 hours every day copying order details into spreadsheets..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-base font-semibold text-white shadow-clay transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                  data-testid="button-submit-enquiry"
                >
                  {isSubmitting && <Loader2 size={18} className="animate-spin" />}
                  {isSubmitting ? 'Sending…' : 'Send enquiry'}
                </button>

                <p className="text-center text-xs leading-5 text-gray-500">
                  We reply within one working day. Your details are never shared or sold.
                </p>
              </form>
            )}
          </motion.div>
        </div>

        <div className="relative flex overflow-hidden border-l border-white/5 bg-[#111]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_20%,_#111_100%)]" />

          <div className="relative z-10 flex flex-col justify-center gap-10 p-8 md:p-12 lg:p-20">
            <div>
              <h3 className="mb-4 font-heading text-3xl font-bold text-white">What happens next</h3>
              <p className="max-w-xl text-base leading-8 text-gray-400">
                We read your message, understand the business problem, and reply with the simplest next step. No heavy technical explanation needed.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
                <div className="mb-2 flex items-center gap-3 text-white">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <span className="font-semibold">1. Quick discussion</span>
                </div>
                <p className="text-sm leading-6 text-gray-400">We discuss your current work process and where time is being lost.</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
                <div className="mb-2 flex items-center gap-3 text-white">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="font-semibold">2. Simple solution plan</span>
                </div>
                <p className="text-sm leading-6 text-gray-400">You get a clear plan for what can be automated, what it may cost, and how long it can take.</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
                <div className="mb-2 flex items-center gap-3 text-white">
                  <Phone className="h-5 w-5 text-primary" />
                  <span className="font-semibold">3. Build and support</span>
                </div>
                <p className="text-sm leading-6 text-gray-400">We build, test, launch, and help your team use the system confidently.</p>
              </div>
            </div>

            <div>
              <h3 className="mb-6 font-heading text-2xl font-bold text-white">Contact Information</h3>
              <div className="space-y-4">
                {CONTACT_EMAILS.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="flex items-center gap-4 text-gray-400 transition-colors hover:text-primary"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5">
                      <Mail size={18} className="text-white" />
                    </span>
                    <span className="break-all text-base">{email}</span>
                  </a>
                ))}
                <a
                  href="tel:+916297927642"
                  className="flex items-center gap-4 text-gray-400 transition-colors hover:text-primary"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5">
                    <Phone size={18} className="text-white" />
                  </span>
                  <span className="text-base">+91 62979 27642</span>
                </a>
                <div className="flex items-center gap-4 text-gray-400">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5">
                    <MapPin size={18} className="text-white" />
                  </span>
                  <span className="text-base">India, serving businesses worldwide</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
