import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';

type AivoraPanelProps = HTMLAttributes<HTMLDivElement> & {
  /** `thin` for chips and icon tiles, `regular` for full product surfaces. */
  variant?: 'thin' | 'regular';
  children: ReactNode;
};

/**
 * The warm glass surface the Aivora product UI is drawn on. Content cards on
 * the page use the site's normal `bg-card` treatment — this is reserved for
 * the mockups, so the product reads as a device rather than another section.
 */
export const AivoraPanel = forwardRef<HTMLDivElement, AivoraPanelProps>(function AivoraPanel(
  { variant = 'regular', className = '', children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={`aivora-panel ${variant === 'thin' ? 'aivora-panel-thin' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});
