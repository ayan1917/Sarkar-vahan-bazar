import {Routes,Route,Link} from 'react-router-dom';
import Home from './pages/Home.jsx';import Bike from './pages/Bike.jsx';import Sell from './pages/Sell.jsx';import Admin from './pages/Admin.jsx';
import {cfg,waLink} from './lib/supabase.js';
export default function App(){return(<>
<header className="sticky top-0 z-20 bg-ink/90 backdrop-blur border-b border-neutral-800"><nav className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
<Link to="/" className="font-display text-2xl tracking-wider text-white">SARKAR VAHAN BAZAR</Link>
<div className="flex gap-5 font-display text-lg tracking-wide"><Link to="/#bikes">Bikes</Link><Link to="/sell">Sell your bike</Link><Link to="/admin" className="text-neutral-500">Admin</Link></div></nav></header>
<Routes><Route path="/" element={<Home/>}/><Route path="/bike/:id" element={<Bike/>}/><Route path="/sell" element={<Sell/>}/><Route path="/admin" element={<Admin/>}/></Routes>
<footer id="contact" className="border-t border-neutral-800 mt-16"><div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
<div><p className="font-display text-3xl text-gold">SARKAR VAHAN BAZAR</p><p className="text-neutral-400 mt-1">Trusted bikes. Best deals. Happy rides.</p>
<p className="mt-4">{cfg.city}</p><p><a href={`tel:${cfg.phone}`}>{cfg.phone}</a></p><a className="text-gold" href={cfg.insta} target="_blank" rel="noreferrer">Instagram</a></div>
<iframe title="Map" loading="lazy" className="w-full h-48 rounded border border-neutral-800" src={`https://maps.google.com/maps?q=${encodeURIComponent(cfg.map)}&output=embed`}/></div></footer>
<a href={waLink('Hello Sarkar Vahan Bazar, I want to know about your bikes.')} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-30 bg-green-500 text-white rounded-full px-5 py-3 font-semibold shadow-lg">WhatsApp</a>
</>)}
