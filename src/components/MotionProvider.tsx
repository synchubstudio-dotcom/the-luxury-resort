'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function MotionProvider({ children }: { children: React.ReactNode }) { useEffect(()=>{const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced)return;const lenis=new Lenis({duration:1.15,smoothWheel:true});let frame=0;const tick=(time:number)=>{lenis.raf(time);frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);const ctx=gsap.context(()=>{gsap.utils.toArray<HTMLElement>('.section-intro,.split-copy,.experience-card,.villa-card').forEach((el)=>{gsap.fromTo(el,{y:22,opacity:0},{y:0,opacity:1,duration:.9,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}})})});const refresh=()=>ScrollTrigger.refresh();const timer=window.setTimeout(refresh,350);return()=>{cancelAnimationFrame(frame);clearTimeout(timer);ctx.revert();ScrollTrigger.getAll().forEach(t=>t.kill());lenis.destroy()}},[]);return <>{children}</>; }
