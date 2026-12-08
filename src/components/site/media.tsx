'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';

/** Image with a shimmer while it loads and a text fallback if it fails. */
export function MediaImage({ fallbackLabel, className, alt, ...props }: ImageProps & { fallbackLabel: string }) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  return (
    <>
      {status === 'loading' && <span className="media-skeleton skeleton absolute inset-0" aria-hidden="true" />}
      {status === 'error' && <span className="absolute inset-0 grid place-items-center text-sm text-muted">{fallbackLabel}</span>}
      <Image
        {...props}
        alt={alt}
        className={cn(className, 'transition-opacity duration-700', status === 'ready' ? 'opacity-100' : 'opacity-0')}
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('error')}
      />
    </>
  );
}
