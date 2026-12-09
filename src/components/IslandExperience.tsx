'use client';
import dynamic from 'next/dynamic';
import { Component, useState } from 'react';
import { hotspots } from '@/data/content';
const IslandCanvas = dynamic(() => import('./three/IslandCanvas').then(m=>m.IslandCanvas), { ssr:false, loading:()=> <div className="island-fallback"><p>Preparing your island view…</p></div> });
class WebGLBoundary extends Component<{children:React.ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true}}componentDidCatch(){ }render(){return this.state.failed?<div className="island-fallback" role="status"><div><div className="eyebrow">AURELIA ISLAND GUIDE</div><p>Explore the island guide through our villas, experiences and wellness pages. Interactive 3D is unavailable on this device.</p></div></div>:this.props.children}}
export function IslandExperience(){const [selected,setSelected]=useState(0);return <div className="island-frame"><WebGLBoundary><IslandCanvas selected={selected} onSelect={setSelected}/></WebGLBoundary><div className="island-controls">Drag to explore · Select a marker to discover</div><div className="hotspot-card" aria-live="polite"><div className="eyebrow">0{selected+1} / 0{hotspots.length}</div><h3>{hotspots[selected].name}</h3><p>{hotspots[selected].description}</p></div></div>}
