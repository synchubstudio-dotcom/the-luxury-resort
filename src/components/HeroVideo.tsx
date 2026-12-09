'use client';
import { assets } from '@/data/assets';
export function HeroVideo(){return <video className="hero-video" autoPlay muted loop playsInline poster={assets.heroPoster} onError={e=>{e.currentTarget.style.display='none'}}><source src={assets.heroVideo} type="video/mp4"/></video>}
