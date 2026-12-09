import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { villas } from '@/data/content';
import { Media } from '@/components/Media';
export function VillaGrid(){return <div className="villa-grid">{villas.map(v=><article className="villa-card" key={v.title}><div className="card-image"><Media src={v.image} alt={v.title}/></div><div className="card-meta"><div><div className="eyebrow">{v.eyebrow}</div><h3>{v.title}</h3></div><Link className="text-link" href={v.href} aria-label={`Explore ${v.title}`}><ArrowUpRight size={14}/></Link></div><p className="card-text">{v.text}</p></article>)}</div>}
