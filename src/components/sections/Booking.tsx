import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
export function Booking(){return <section className="booking"><div className="eyebrow">YOUR ISLAND, YOUR WAY</div><h2 className="section-heading serif">Your Private Paradise Awaits.</h2><p>Some places stay with you long after the journey home. Begin your Aurelia story.</p><Link className="btn btn-light" href="/contact">Book your stay <ArrowUpRight size={14}/></Link></section>}
