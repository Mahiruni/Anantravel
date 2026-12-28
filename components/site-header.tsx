'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Globe2,Menu,X,Phone,ArrowRight} from 'lucide-react';
import {useAnanLanguage,type Lang} from './anan-language';
const words={
 en:{home:'Home',services:'Services',destinations:'Destinations',umrah:'Umrah',about:'About',faq:'FAQ',contact:'Contact',plan:'Plan a journey',menu:'Explore ANAN',close:'Close menu',open:'Open menu',language:'Language',tag:'YOUR PATHWAY TO EXPLORATION'},
 am:{home:'መነሻ',services:'አገልግሎቶች',destinations:'መዳረሻዎች',umrah:'ኡምራ',about:'ስለ እኛ',faq:'ጥያቄዎች',contact:'ያግኙን',plan:'ጉዞዎን ያቅዱ',menu:'አናን ትራቭል',close:'ማውጫ ዝጋ',open:'ማውጫ ክፈት',language:'ቋንቋ',tag:'የጉዞዎ መንገድ'},
 om:{home:'Seensa',services:'Tajaajiloota',destinations:'Bakkeewwan',umrah:'Umraa',about:'Waa’ee keenya',faq:'Gaaffilee',contact:'Nu qunnamaa',plan:'Imala qopheessaa',menu:'ANAN daawwadhaa',close:'Baafata cufi',open:'Baafata bani',language:'Afaan',tag:'DAANDII KEESSAN GARA DAWWANNAATTI'}
} as const;
export default function SiteHeader(){
 const {lang,change}=useAnanLanguage();const t=words[lang];const pathname=usePathname();const [open,setOpen]=useState(false);const [scrolled,setScrolled]=useState(false);const menuButton=useRef<HTMLButtonElement>(null);const first=useRef<HTMLAnchorElement>(null);
 const nav=[{name:t.home,href:lang==='en'?'/':'/'+lang},{name:t.services,href:'/services'},{name:t.destinations,href:'/destinations'},{name:t.umrah,href:'/umrah'},{name:t.about,href:'/about'},{name:t.faq,href:'/faq'}];
 useEffect(()=>{const scroll=()=>setScrolled(window.scrollY>12);scroll();window.addEventListener('scroll',scroll,{passive:true});return()=>window.removeEventListener('scroll',scroll)},[]);
 useEffect(()=>{if(!open)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';first.current?.focus();const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);menuButton.current?.focus()}};window.addEventListener('keydown',close);return()=>{document.body.style.overflow=old;window.removeEventListener('keydown',close)}},[open]);
 useEffect(()=>{setOpen(false)},[pathname]);
 const language=<label className="ed-language"><Globe2 size={16} aria-hidden="true"/><select aria-label={t.language} value={lang} onChange={e=>change(e.target.value as Lang)}><option value="en">EN</option><option value="am">አማ</option><option value="om">OM</option></select></label>;
 return <header lang={lang} className={'ed-header'+(scrolled?' ed-scrolled':'')+(open?' ed-open':'')}>
 <div className="ed-header-inner"><Link href="/" className="ed-brand" aria-label="ANAN TRAVEL" onClick={()=>setOpen(false)}><img src="/images/anan-travel-logo.svg" alt="" width="58" height="36"/><span><strong>ANAN <b>TRAVEL</b></strong><small>{t.tag}</small></span></Link>
 <nav className="ed-nav" aria-label={t.menu}>{nav.map(n=><Link key={n.href} href={n.href} aria-current={pathname===n.href?'page':undefined}>{n.name}</Link>)}</nav>
 <div className="ed-header-actions">{language}<Link className="ed-header-contact" href="/contact">{t.contact}<ArrowUpRight size={15}/></Link><button ref={menuButton} className="ed-menu-button" type="button" aria-label={open?t.close:t.open} aria-expanded={open} aria-controls="ed-mobile-menu" onClick={()=>setOpen(v=>!v)}>{open?<X size={27}/>:<Menu size={27}/>}</button></div></div>
 {open&&<><button className="ed-menu-backdrop" aria-label={t.close} onClick={()=>setOpen(false)}/><nav id="ed-mobile-menu" aria-label={t.menu} className="ed-mobile"><p className="ed-menu-caption">ANAN TRAVEL / 01</p><h2>{t.menu}<span>.</span></h2><div className="ed-mobile-links">{nav.map((n,i)=><Link key={n.href} ref={i===0?first:undefined} href={n.href} onClick={()=>setOpen(false)}><small>0{i+1}</small><span>{n.name}</span><ArrowUpRight size={20}/></Link>)}</div><Link className="ed-mobile-plan" href="/contact" onClick={()=>setOpen(false)}>{t.plan}<ArrowRight size={20}/></Link><a className="ed-mobile-phone" href="tel:+251960555000"><Phone size={15}/>+251 960 555 000</a></nav></>}
 </header>
}