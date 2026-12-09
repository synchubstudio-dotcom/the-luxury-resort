'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Footer } from './layout/Footer';
import { MotionProvider } from './MotionProvider';
const links = [['Home','/'],['Villas & Residences','/villas'],['Experiences','/experiences'],['Dining','/dining'],['Wellness','/wellness'],['Discover','/discover']];
export function SiteShell({ children }: { children: React.ReactNode }) { const [solid,setSolid]=useState(false); const [open,setOpen]=useState(false);
 useEffect(()=>{const handle=()=>setSolid(window.scrollY>36);window.addEventListener('scroll',handle,{passive:true});return()=>window.removeEventListener('scroll',handle)},[]);
 return <MotionProvider><nav className={`nav ${solid?'solid':''}`} aria-label="Main navigation"><Link className="brand" href="/" onClick={()=>setOpen(false)}>AURELIA<small>MALDIVES</small></Link><div className="nav-links">{links.map(([label,url])=><Link href={url} key={url}>{label}</Link>)}<Link className="nav-book" href="/contact">Book your stay <ArrowUpRight size={12}/></Link></div><button className="menu-toggle" aria-label="Open menu" onClick={()=>setOpen(true)}><Menu/></button></nav><div className={`mobile-menu ${open?'open':''}`} aria-hidden={!open}><button className="mobile-close" aria-label="Close menu" onClick={()=>setOpen(false)}><X/></button>{links.map(([label,url])=><Link href={url} key={url} onClick={()=>setOpen(false)}>{label}</Link>)}<Link href="/contact" onClick={()=>setOpen(false)}>Book your stay ↗</Link></div>{children}<Footer/></MotionProvider>;
}
