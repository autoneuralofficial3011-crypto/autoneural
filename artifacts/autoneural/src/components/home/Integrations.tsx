import type { IconType } from 'react-icons';
import { motion } from 'framer-motion';
import {
  SiAirtable,
  SiAnthropic,
  SiAsana,
  SiCalendly,
  SiCloudflare,
  SiDiscord,
  SiDropbox,
  SiFacebook,
  SiGmail,
  SiGoogleads,
  SiGoogleanalytics,
  SiGooglecalendar,
  SiGooglechat,
  SiGoogledrive,
  SiGooglegemini,
  SiGooglemeet,
  SiGooglesheets,
  SiGoogletagmanager,
  SiHubspot,
  SiInstagram,
  SiJira,
  SiMailchimp,
  SiMessenger,
  SiN8N,
  SiNotion,
  SiOdoo,
  SiPaypal,
  SiPaytm,
  SiPhonepe,
  SiQuickbooks,
  SiRazorpay,
  SiSap,
  SiShopify,
  SiStripe,
  SiSupabase,
  SiTelegram,
  SiTrello,
  SiWhatsapp,
  SiWoocommerce,
  SiWordpress,
  SiZapier,
  SiZendesk,
  SiZoho,
  SiZoom,
} from 'react-icons/si';
import { ArrowRight, CheckCircle2, Plug, Send, Sparkles } from 'lucide-react';

type Logo = { icon: IconType; name: string; color: string };

type Group = {
  title: string;
  desc: string;
  items: Logo[];
};

/** Official brand colours, so the grid reads like the tools people recognise. */
const logo = {
  hubspot: { icon: SiHubspot, name: 'HubSpot', color: '#FF7A59' },
  zoho: { icon: SiZoho, name: 'Zoho', color: '#E42527' },
  odoo: { icon: SiOdoo, name: 'Odoo', color: '#714B67' },
  sap: { icon: SiSap, name: 'SAP', color: '#0FAAFF' },
  jira: { icon: SiJira, name: 'Jira', color: '#0052CC' },
  asana: { icon: SiAsana, name: 'Asana', color: '#F06A6A' },
  trello: { icon: SiTrello, name: 'Trello', color: '#0079BF' },
  zendesk: { icon: SiZendesk, name: 'Zendesk', color: '#03363D' },
  whatsapp: { icon: SiWhatsapp, name: 'WhatsApp', color: '#25D366' },
  instagram: { icon: SiInstagram, name: 'Instagram', color: '#E4405F' },
  messenger: { icon: SiMessenger, name: 'Messenger', color: '#00B2FF' },
  facebook: { icon: SiFacebook, name: 'Facebook', color: '#0866FF' },
  telegram: { icon: SiTelegram, name: 'Telegram', color: '#26A5E4' },
  discord: { icon: SiDiscord, name: 'Discord', color: '#5865F2' },
  googlechat: { icon: SiGooglechat, name: 'Google Chat', color: '#34A853' },
  gmail: { icon: SiGmail, name: 'Gmail', color: '#EA4335' },
  shopify: { icon: SiShopify, name: 'Shopify', color: '#7AB55C' },
  woocommerce: { icon: SiWoocommerce, name: 'WooCommerce', color: '#96588A' },
  razorpay: { icon: SiRazorpay, name: 'Razorpay', color: '#3395FF' },
  stripe: { icon: SiStripe, name: 'Stripe', color: '#635BFF' },
  paypal: { icon: SiPaypal, name: 'PayPal', color: '#0070E0' },
  paytm: { icon: SiPaytm, name: 'Paytm', color: '#00BAF2' },
  phonepe: { icon: SiPhonepe, name: 'PhonePe', color: '#5F259F' },
  quickbooks: { icon: SiQuickbooks, name: 'QuickBooks', color: '#2CA01C' },
  sheets: { icon: SiGooglesheets, name: 'Google Sheets', color: '#34A853' },
  drive: { icon: SiGoogledrive, name: 'Drive', color: '#4285F4' },
  calendar: { icon: SiGooglecalendar, name: 'Calendar', color: '#4285F4' },
  notion: { icon: SiNotion, name: 'Notion', color: '#1F1F1F' },
  airtable: { icon: SiAirtable, name: 'Airtable', color: '#18BFFF' },
  n8n: { icon: SiN8N, name: 'n8n', color: '#EA4B71' },
  zapier: { icon: SiZapier, name: 'Zapier', color: '#FF4F00' },
  claude: { icon: SiAnthropic, name: 'Claude', color: '#D97757' },
  gemini: { icon: SiGooglegemini, name: 'Gemini', color: '#8E75B2' },
  supabase: { icon: SiSupabase, name: 'Supabase', color: '#3FCF8E' },
  mailchimp: { icon: SiMailchimp, name: 'Mailchimp', color: '#FFB800' },
  analytics: { icon: SiGoogleanalytics, name: 'Analytics', color: '#E37400' },
  googleads: { icon: SiGoogleads, name: 'Google Ads', color: '#4285F4' },
  tagmanager: { icon: SiGoogletagmanager, name: 'Tag Manager', color: '#246FDB' },
  wordpress: { icon: SiWordpress, name: 'WordPress', color: '#21759B' },
  calendly: { icon: SiCalendly, name: 'Calendly', color: '#006BFF' },
  zoom: { icon: SiZoom, name: 'Zoom', color: '#0B5CFF' },
  meet: { icon: SiGooglemeet, name: 'Meet', color: '#00832D' },
  dropbox: { icon: SiDropbox, name: 'Dropbox', color: '#0061FF' },
  cloudflare: { icon: SiCloudflare, name: 'Cloudflare', color: '#F38020' },
} satisfies Record<string, Logo>;

const groups: Group[] = [
  {
    title: 'CRM & Business Systems',
    desc: 'Every conversation lands in the record your sales and ops team already work from.',
    items: [
      logo.hubspot,
      logo.zoho,
      logo.odoo,
      logo.sap,
      logo.jira,
      logo.asana,
      logo.trello,
      logo.zendesk,
    ],
  },
  {
    title: 'Messaging & Social',
    desc: 'Official APIs, not scrapers — so your account stays safe and your delivery rates stay high.',
    items: [
      logo.whatsapp,
      logo.instagram,
      logo.messenger,
      logo.facebook,
      logo.telegram,
      logo.discord,
      logo.googlechat,
      logo.gmail,
    ],
  },
  {
    title: 'Commerce & Payments',
    desc: 'Orders, refunds, and payment links handled inside the chat instead of a separate portal.',
    items: [
      logo.shopify,
      logo.woocommerce,
      logo.razorpay,
      logo.stripe,
      logo.paypal,
      logo.paytm,
      logo.phonepe,
      logo.quickbooks,
    ],
  },
  {
    title: 'Workspace, Data & AI',
    desc: 'Read from and write to the sheets, docs, and models your workflows already depend on.',
    items: [
      logo.sheets,
      logo.drive,
      logo.calendar,
      logo.notion,
      logo.airtable,
      logo.n8n,
      logo.zapier,
      logo.claude,
    ],
  },
];

const marqueeLogos: Logo[] = [
  logo.whatsapp,
  logo.hubspot,
  logo.shopify,
  logo.sheets,
  logo.razorpay,
  logo.n8n,
  logo.instagram,
  logo.zoho,
  logo.stripe,
  logo.notion,
  logo.claude,
  logo.gemini,
  logo.supabase,
  logo.zapier,
  logo.mailchimp,
  logo.analytics,
  logo.googleads,
  logo.tagmanager,
  logo.wordpress,
  logo.woocommerce,
  logo.calendly,
  logo.zoom,
  logo.meet,
  logo.dropbox,
  logo.cloudflare,
  logo.zendesk,
];

const bulkPoints = [
  'Marketing and promotional broadcasts',
  'Order, delivery, and product updates',
  'Transactional alerts and OTPs',
  'Segment-based sending with opt-out handling',
];

export function Integrations() {
  return (
    <section
      id="integrations"
      className="border-y border-border bg-muted/50 py-24 md:py-28"
      data-testid="integrations-section"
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
              Seamless Integrations
            </motion.p>
            <motion.h2
              className="font-serif text-5xl font-semibold leading-[0.96] text-foreground md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              Plugs into the tools
              <span className="block text-primary">you already run on.</span>
            </motion.h2>
          </div>
          <motion.p
            className="max-w-xl text-lg leading-8 text-secondary-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            No rip-and-replace. We connect to your CRM, store, payments, sheets, and messaging
            accounts so information moves on its own — and if a tool has an API, we can wire it in
            even when it is not on this list.
          </motion.p>
        </div>

        <div className="mb-6 grid gap-5 md:grid-cols-2">
          {groups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (idx % 2) * 0.1 }}
              className="rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-clay"
            >
              <h3 className="mb-2 font-heading text-xl font-semibold text-foreground">
                {group.title}
              </h3>
              <p className="mb-6 text-sm leading-6 text-secondary-foreground">{group.desc}</p>
              <div className="grid grid-cols-4 gap-3">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    title={item.name}
                    className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-border/70 bg-background/70 p-2 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card hover:shadow-sm"
                  >
                    <item.icon
                      size={22}
                      style={{ color: item.color }}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                    <span className="w-full truncate px-0.5 text-[0.6rem] font-medium leading-tight text-secondary-foreground">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bulk messaging highlight */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="mb-10 grid gap-8 rounded-3xl border border-border bg-foreground p-8 text-background md:grid-cols-[1.1fr_0.9fr] md:items-center md:p-12"
        >
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/15 px-3.5 py-1.5 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-primary">
              <Send size={13} />
              Bulk template messages
            </p>
            <h3 className="mb-4 font-heading text-3xl font-bold text-white md:text-4xl">
              Reach thousands on WhatsApp with one click.
            </h3>
            <p className="mb-7 max-w-xl text-base leading-7 text-gray-400">
              Approved templates, segmented audiences, and delivery reporting from a single
              dashboard — running on the official WhatsApp Business API.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90 md:text-base"
            >
              Set up broadcasts
              <ArrowRight size={17} />
            </a>
          </div>
          <ul className="space-y-3">
            {bulkPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-gray-300"
              >
                <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                {point}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Logo marquee */}
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card/60 py-7">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-muted to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-muted to-transparent" />
          <div className="flex w-max [animation:marquee_46s_linear_infinite] items-center gap-12 px-6">
            {[...marqueeLogos, ...marqueeLogos].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex flex-shrink-0 items-center gap-2.5 text-secondary-foreground"
                title={item.name}
              >
                <item.icon size={26} style={{ color: item.color }} />
                <span className="whitespace-nowrap text-sm font-medium">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          <p className="inline-flex items-center gap-2 text-sm text-secondary-foreground">
            <Plug size={16} className="text-primary" />
            Using something else? We build custom API and webhook connectors.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
          >
            <Sparkles size={15} className="text-primary" />
            Request an integration
          </a>
        </div>
      </div>
    </section>
  );
}
