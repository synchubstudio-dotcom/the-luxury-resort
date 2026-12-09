'use client';
import { assets } from '@/data/assets';
import { useReducedMotion } from '@/hooks/useReducedMotion';
export function HeroVideo(){const reducedMotion=useReducedMotion();if(reducedMotion)return null;return <video className="hero-video" autoPlay muted loop playsInline poster={assets.heroPoster} onError={e=>{e.currentTarget.style.display='none'}}><source src={assets.heroVideo} type="video/mp4"/></video>}
