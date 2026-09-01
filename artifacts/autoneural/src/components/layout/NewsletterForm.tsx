import type { FormEvent } from 'react';
import { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { useCreateSubscriber } from '@workspace/api-client-react';

export function NewsletterForm({ source = 'footer' }: { source?: string }) {
  const [status, setStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const subscribe = useCreateSubscriber();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const email = String(new FormData(form).get('email') || '');

    try {
      const result = await subscribe.mutateAsync({ data: { email, source } });
      setStatus('done');
      setMessage(
        result.delivered
          ? 'You are on the list. Thank you.'
          : 'Received. If you do not hear from us, email official@autoneural.in.',
      );
      form.reset();
    } catch {
      setStatus('error');
      setMessage('Could not subscribe right now. Please email us instead.');
    }
  };

  return (
    <form className="flex flex-col gap-3" data-testid="form-newsletter" onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email" className="sr-only">
        Work email address
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        placeholder="Work email address"
        className="rounded-lg border border-border bg-muted px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
        data-testid="input-newsletter-email"
        required
      />
      <button
        type="submit"
        disabled={subscribe.isPending}
        className="flex items-center justify-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary disabled:opacity-70"
        data-testid="button-newsletter-submit"
      >
        {subscribe.isPending && <Loader2 size={15} className="animate-spin" />}
        {status === 'done' && <Check size={15} />}
        {subscribe.isPending ? 'Subscribing…' : status === 'done' ? 'Subscribed' : 'Subscribe'}
      </button>
      {message && (
        <p
          className={`text-xs leading-5 ${
            status === 'error' ? 'text-destructive' : 'text-secondary-foreground'
          }`}
          role="status"
        >
          {message}
        </p>
      )}
    </form>
  );
}
