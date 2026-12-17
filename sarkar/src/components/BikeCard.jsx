import {Link} from 'react-router-dom';import {rupees,waLink} from '../lib/supabase.js';
export default function BikeCard({b}){const sold=b.status==='Sold';return(
<div className="bg-neutral-950 border border-neutral-800 rounded-lg overflow-hidden hover:border-gold transition">
<Link to={`/bike/${b.id}`} className="block relative"><img loading="lazy" src={b.images?.[0]||'https://placehold.co/600x400/111/C9A24B?text=Photo+soon'} alt={`${b.brand} ${b.model}`} className="w-full h-48 object-cover"/>
{sold&&<span className="absolute top-2 left-2 bg-red-600 text-xs px-2 py-1 rounded">SOLD</span>}</Link>
<div className="p-4"><h3 className="font-semibold">{b.brand} {b.model}</h3>
<p className="text-sm text-neutral-400">{b.mfg_year} · {Number(b.km).toLocaleString('en-IN')} km · {b.fuel} · {b.owner}</p>
<p className="text-gold text-xl mt-2">{rupees(b.price)}</p>
<div className="flex gap-2 mt-3"><Link to={`/bike/${b.id}`} className="btn-o text-sm">Details</Link>
{!sold&&<a className="btn text-sm" target="_blank" rel="noreferrer" href={waLink(`Hi, I'm interested in the ${b.brand} ${b.model} (${b.mfg_year}) priced at ${rupees(b.price)}.`)}>Enquire now</a>}</div></div></div>)}
