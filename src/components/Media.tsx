'use client';
import Image from 'next/image';
import { useState } from 'react';
export function Media({ src, alt, className = '', priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  return <>{!failed ? <Image src={src} alt={alt} fill sizes="(max-width: 650px) 100vw, 70vw" priority={priority} loading={priority ? undefined : 'lazy'} className={className} onError={() => setFailed(true)} /> : <div className="media-fallback" role="img" aria-label={`${alt} — image to be added`}><span>AURELIA · INDIAN OCEAN</span></div>}</>;
}
