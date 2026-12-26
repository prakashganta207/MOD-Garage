'use client';

import { HealthResponseSchema } from '@modgarage/shared';
import { useEffect, useState } from 'react';
import { apiGet } from '@/lib/api';

type Status = 'checking' | 'online' | 'offline';

const LABELS: Record<Status, string> = {
  checking: 'Checking API',
  online: 'API online',
  offline: 'API offline',
};

const DOT_COLOURS: Record<Status, string> = {
  checking: 'bg-dust',
  online: 'bg-emerald-400',
  offline: 'bg-red-400',
};

/** Runs in the browser, so the page itself still renders when the API is down. */
export function ApiStatus() {
  const [status, setStatus] = useState<Status>('checking');

  useEffect(() => {
    const controller = new AbortController();

    apiGet('/health', HealthResponseSchema, controller.signal)
      .then(() => setStatus('online'))
      .catch(() => {
        if (!controller.signal.aborted) setStatus('offline');
      });

    return () => controller.abort();
  }, []);

  return (
    <span
      role="status"
      className="flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-sm"
    >
      <span aria-hidden className={`size-2 rounded-full ${DOT_COLOURS[status]}`} />
      {LABELS[status]}
    </span>
  );
}
