import {createClient} from '@supabase/supabase-js';
export const supabase=createClient(import.meta.env.VITE_SUPABASE_URL,import.meta.env.VITE_SUPABASE_ANON_KEY);
const e=import.meta.env;
export const cfg={wa:e.VITE_WHATSAPP_NUMBER,city:e.VITE_CITY,phone:e.VITE_PHONE,insta:e.VITE_INSTAGRAM,map:e.VITE_MAP_QUERY};
export const rupees=n=>'₹'+Number(n).toLocaleString('en-IN');
export const waLink=t=>`https://wa.me/${cfg.wa}?text=${encodeURIComponent(t)}`;
export async function uploadImages(files,prefix){const urls=[];
 for(const f of files){const p=`${prefix}/${crypto.randomUUID()}-${f.name.replace(/[^\w.]/g,'_')}`;
  const {error}=await supabase.storage.from('bikes').upload(p,f);if(error)throw error;
  urls.push(supabase.storage.from('bikes').getPublicUrl(p).data.publicUrl);}return urls;}
