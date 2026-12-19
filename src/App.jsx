import {useEffect,useState} from 'react';import {Routes,Route,Link} from 'react-router-dom';
import Home from './pages/Home.jsx';import Bike from './pages/Bike.jsx';import Sell from './pages/Sell.jsx';import Admin from './pages/Admin.jsx';
import {cfg,waLink} from './lib/supabase.js';
export default function App(){
const [sp,setSp]=useState(0);
useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
const scan=()=>document.querySelectorAll('[data-r]:not(.in)').forEach(n=>io.observe(n));scan();const mo=new MutationObserver(scan);mo.observe(document.body,{childList:true,subtree:true});
const sc=()=>{const h=document.documentElement;setSp(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)};addEventListener('scroll',sc,{passive:true});
return()=>{io.disconnect();mo.disconnect();removeEventListener('scroll',sc)}},[]);
return(<>
<div aria-hidden className="fixed top-0 left-0 h-[2px] z-30 bg-gradient-to-r from-gold to-gold-light" style={{width:sp+'%'}}/>
<header className="sticky top-0 z-20 bg-ink/90 backdrop-blur border-b border-neutral-800"><nav className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
<Link to="/" className="flex items-center gap-3"><img src="/logo.svg" alt="" width="44" height="44" className="drop-shadow-[0_0_10px_rgba(191,160,102,.35)]"/><span className="flex flex-col leading-none"><span className="font-display text-2xl tracking-wider text-white">SARKAR VAHAN BAZAR</span><span className="text-[10px] tracking-[.35em] text-gold mt-1">TRUSTED BIKES</span></span></Link>
<div className="flex gap-5 font-display text-lg tracking-wide"><Link className="navl" to="/#bikes">Bikes</Link><Link className="navl" to="/sell">Sell your bike</Link><Link className="navl text-neutral-500" to="/admin">Admin</Link></div></nav></header>
<Routes><Route path="/" element={<Home/>}/><Route path="/bike/:id" element={<Bike/>}/><Route path="/sell" element={<Sell/>}/><Route path="/admin" element={<Admin/>}/></Routes>
<footer id="contact" className="border-t border-neutral-800 mt-16"><div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
<div><p className="font-display text-3xl text-gold">SARKAR VAHAN BAZAR</p><p className="text-neutral-400 mt-1">Trusted bikes. Best deals. Happy rides.</p>
<p className="mt-4">{cfg.city}</p><p><a href={`tel:${cfg.phone}`}>{cfg.phone}</a></p><a className="text-gold" href={cfg.insta} target="_blank" rel="noreferrer">Instagram</a></div>
<iframe title="Map" loading="lazy" className="w-full h-48 rounded border border-neutral-800" src={`https://maps.google.com/maps?q=${encodeURIComponent(cfg.map)}&output=embed`}/></div></footer>
<a href={waLink('Hello Sarkar Vahan Bazar, I want to know about your bikes.')} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="wa-btn fixed bottom-5 right-5 z-30 bg-green-500 text-white rounded-full px-5 py-3 font-semibold shadow-lg">WhatsApp</a>
</>)}
