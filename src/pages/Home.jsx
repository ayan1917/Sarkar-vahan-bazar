import {useEffect,useState,useMemo} from 'react';import {Link} from 'react-router-dom';import {Helmet} from 'react-helmet-async';
import {supabase} from '../lib/supabase.js';import BikeCard from '../components/BikeCard.jsx';
const reviews=[['Rahul P.','Fair price and clean papers. Got my Classic in one day.'],['Sneha K.','Sold my Activa here without any hassle.'],['Imran S.','Honest owner, bike was exactly as shown.']];
export default function Home(){
const [bikes,setBikes]=useState([]),[loading,setL]=useState(true),[err,setErr]=useState('');
const [sel,setSel]=useState(null),[q,setQ]=useState(''),[brand,setBrand]=useState(''),[maxP,setMaxP]=useState(''),[minY,setMinY]=useState(''),[maxKm,setMaxKm]=useState('');
useEffect(()=>{supabase.from('bikes').select('*').order('created_at',{ascending:false}).then(({data,error})=>{error?setErr('Could not load bikes. Please refresh.'):setBikes(data);setL(false)})},[]);
const brands=[...new Set(bikes.map(b=>b.brand))];
const list=useMemo(()=>bikes.filter(b=>`${b.brand} ${b.model}`.toLowerCase().includes(q.toLowerCase())&&(!brand||b.brand===brand)&&(!maxP||b.price<=+maxP)&&(!minY||b.mfg_year>=+minY)&&(!maxKm||b.km<=+maxKm)),[bikes,q,brand,maxP,minY,maxKm]);
const featured=bikes.filter(b=>b.featured&&b.status!=='Sold').slice(0,5);
const pick=bikes.find(b=>b.id===sel)||featured[0]||bikes[0];
return(<main>
<Helmet><title>Sarkar Vahan Bazar | Buy & Sell Used Bikes</title></Helmet>
<section className="px-3 pt-4"><div className="frame relative max-w-6xl mx-auto overflow-hidden rounded-[2rem] border border-gold/70 min-h-[560px] grid md:grid-cols-2 items-center gap-4 p-8 md:p-14">
<div className="relative z-10"><h1 className="font-display text-6xl md:text-8xl leading-[0.95] tracking-wide">Find your<br/><span className="shimmer">perfect ride</span></h1>
<p className="mt-4 text-neutral-400 max-w-sm">Buy & sell quality used bikes at the best prices.</p>
{pick&&<><p className="mt-8 font-display text-xl tracking-wide">Featured bikes</p>
<div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 font-display text-lg tracking-wide">{(featured.length?featured:bikes.slice(0,5)).map(b=><button key={b.id} onClick={()=>setSel(b.id)} className={b.id===pick.id?'text-white':'text-neutral-500 hover:text-neutral-300'}>{b.model}</button>)}</div></>}
<div className="mt-8 flex flex-wrap gap-3 items-center"><Link to={pick?`/bike/${pick.id}`:'#bikes'} className="pill">Explore {pick?pick.model:'bikes'} <span aria-hidden>⟶</span></Link><Link to="/sell" className="text-sm text-gold underline underline-offset-4">Sell your bike</Link></div></div>
<div className="relative flex items-center justify-center">
<div className="glow absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(191,160,102,.28),transparent_65%)]"/>
{pick&&<img key={pick.id} src={pick.images?.[0]||'https://placehold.co/700x450/0b0b0b/BFA066?text='+encodeURIComponent(pick.brand+' '+pick.model)} alt={`${pick.brand} ${pick.model}`} className="float relative w-full max-h-[380px] object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,.8)] animate-[fade_.6s_ease]"/>}</div>
<p aria-hidden className="pointer-events-none absolute -bottom-6 left-0 right-0 text-center font-display text-[9rem] md:text-[13rem] leading-none text-white/[0.04] select-none">SARKAR</p>
<a href="#bikes" className="hidden md:flex absolute right-5 bottom-10 flex-col items-center gap-3 text-xs tracking-[.3em] text-neutral-400 [writing-mode:vertical-rl]">SCROLL<span className="w-px h-16 bg-neutral-500"/></a></div></section>

<div data-r className="mt-10 overflow-hidden border-y border-neutral-800 py-4" aria-hidden><div className="marq font-display text-3xl tracking-widest text-neutral-600">{[...brands,...brands,...brands].map((x,i)=><span key={i} className="mx-8 whitespace-nowrap">{x} <span className="text-gold">✦</span></span>)}</div></div>
<section id="bikes" className="max-w-6xl mx-auto px-4 mt-12"><h2 className="font-display text-3xl mb-4">All bikes</h2>
<div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-6">
<input className="input col-span-2 md:col-span-1" placeholder="Search bike" value={q} onChange={e=>setQ(e.target.value)}/>
<select className="input" value={brand} onChange={e=>setBrand(e.target.value)}><option value="">All brands</option>{brands.map(x=><option key={x}>{x}</option>)}</select>
<input className="input" type="number" placeholder="Max price ₹" value={maxP} onChange={e=>setMaxP(e.target.value)}/>
<input className="input" type="number" placeholder="Year from" value={minY} onChange={e=>setMinY(e.target.value)}/>
<input className="input" type="number" placeholder="Max km" value={maxKm} onChange={e=>setMaxKm(e.target.value)}/></div>
{loading&&<p className="text-gold animate-pulse">Loading bikes…</p>}{err&&<p className="text-red-400">{err}</p>}
{!loading&&!err&&list.length===0&&<p className="text-neutral-400">No bikes match these filters. Clear a filter to see more.</p>}
<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{list.map(b=><BikeCard key={b.id} b={b}/>)}</div></section>
<section data-r className="max-w-6xl mx-auto px-4 mt-16 grid md:grid-cols-3 gap-5">{[['Verified papers','Every bike is checked for RC, insurance and clear ownership.'],['Fair pricing','Prices are set against the market, with room to talk.'],['Direct contact','Message the owner on WhatsApp, no middlemen.']].map(([t,d])=><div key={t} className="border-l-2 border-gold pl-4 bg-gradient-to-r from-gold/5 to-transparent py-3 rounded-r"><h3 className="font-semibold">{t}</h3><p className="text-neutral-400 text-sm">{d}</p></div>)}</section>
<section data-r className="max-w-6xl mx-auto px-4 mt-16"><h2 className="font-display text-3xl mb-4">What riders say</h2><div className="grid md:grid-cols-3 gap-5">{reviews.map(([n,t])=><blockquote key={n} className="card-p p-5"><span className="font-display text-5xl text-gold leading-none">“</span><p>{t}</p><footer className="text-gold text-sm mt-2">{n}</footer></blockquote>)}</div></section>
</main>)}
