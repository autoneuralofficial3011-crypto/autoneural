import { useId } from 'react';

/**
 * The Aivora lockup.
 *
 * Aivora is a product of Autoneural, not a separate company, so the byline is
 * part of the mark rather than an afterthought — wherever the name appears,
 * the parent brand appears with it.
 */

/** The Aivora mark: a call waveform inside a gold aperture. */
export function AivoraMark({ className = 'h-9 w-9' }: { className?: string }) {
  // The mark repeats on the page, so the gradient needs a document-unique id.
  const id = useId().replace(/:/g, '');

  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#E8D5B7" />
          <stop offset="0.55" stopColor="#C9A063" />
          <stop offset="1" stopColor="#A67C3D" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="12" fill={`url(#${id}-fill)`} />
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="12"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1.2"
      />
      <g stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.95">
        <path d="M12 17.5v5" />
        <path d="M16.5 13.5v13" />
        <path d="M21 10.5v19" />
        <path d="M25.5 15v10" />
        <path d="M30 18.5v3" />
      </g>
    </svg>
  );
}

type WordmarkProps = {
  /** Shows the “by Autoneural” byline under the name. */
  byline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

const sizes = {
  sm: { mark: 'h-7 w-7', name: 'text-lg', byline: 'text-[0.55rem]' },
  md: { mark: 'h-9 w-9', name: 'text-2xl', byline: 'text-[0.6rem]' },
  lg: { mark: 'h-12 w-12', name: 'text-4xl', byline: 'text-[0.68rem]' },
};

export function AivoraWordmark({ byline = true, size = 'md', className = '' }: WordmarkProps) {
  const scale = sizes[size];

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <AivoraMark className={scale.mark} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif font-semibold tracking-tight text-foreground ${scale.name}`}>
          Aivora
        </span>
        {byline && (
          <span
            className={`mt-1 font-mono font-semibold uppercase tracking-[0.18em] text-aivora-deep ${scale.byline}`}
          >
            by Autoneural
          </span>
        )}
      </span>
    </span>
  );
}
