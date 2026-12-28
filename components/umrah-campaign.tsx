'use client';
import {useEffect,useRef,useState} from 'react';
import {useAnanLanguage} from './anan-language';
import Image from 'next/image';
import {ArrowUpRight,Plane,BedDouble,Bus,FileCheck,MapPin,Phone,CalendarDays,Users,ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react';
type Lang='en'|'am'|'om';
const copy={
en:{kicker:'ANAN TRAVEL • FEATURED UMRAH',title:'A 10-day sacred journey',lead:'Journey to the holy cities of Makkah and Madinah with ANAN TRAVEL.',date:'January 7–17, 2027',ec:'Tahsas 29 – Tir 9, 2019 E.C.',days:'10 days',makkah:'7 days in Makkah',madinah:'3 days in Madinah',included:'Your package includes',items:['Flight ticket','One-year Umrah visa','Room only','Transportation'],guides:'Your journey guides',names:['Brother Ali Shemsu','Ustaz Abdulmenan Sheikh Mustefa'],office:'Visit our office',address:'Wollo Sefer, Garad Building, Tower B, Ground Floor, Office 22B, Addis Ababa',cta:'Enquire about this journey',note:'Meals are not included. Visa issuance, validity, permitted stay, availability and price are subject to official requirements and written confirmation. An enquiry is not a confirmed booking.',msg:'Hello ANAN TRAVEL, I would like to enquire about the January 7–17, 2027 Umrah package.'},
am:{kicker:'አናን ትራቭል • ልዩ የኡምራ ጉዞ',title:'የ10 ቀናት የኡምራ ጉዞ',lead:'ከአናን ትራቭል ጋር ወደ ተቀደሱት የመካ እና የመዲና ከተሞች የኡምራ ጉዞዎን ያድርጉ።',date:'ጃንዋሪ 7–17፣ 2027',ec:'ታኅሣሥ 29 – ጥር 9፣ 2019 ዓ.ም.',days:'10 ቀናት',makkah:'7 ቀናት በመካ',madinah:'3 ቀናት በመዲና',included:'ጥቅሉ የሚያካትታቸው',items:['የአውሮፕላን ትኬት','የአንድ ዓመት የኡምራ ቪዛ','የመኝታ ክፍል ብቻ','መጓጓዣ'],guides:'የጉዞ መሪዎች',names:['ወንድም አሊ ሸምሱ','ኡስታዝ አብዱልመናን ሸህ ሙስጠፋ'],office:'ቢሯችንን ይጎብኙ',address:'ወሎ ሰፈር፣ ጋራድ ሕንፃ፣ ታወር B፣ መሬት ወለል፣ ቢሮ 22B፣ አዲስ አበባ',cta:'ስለ ጉዞው መረጃ ይጠይቁ',note:'ምግብ አልተካተተም። የቪዛ መሰጠት፣ ቆይታ፣ የቦታ መገኘትና ዋጋ በባለሥልጣናት መስፈርቶችና በጽሑፍ ማረጋገጫ ይወሰናሉ። ጥያቄ ብቻ ቦታ አያስይዝም።',msg:'ሰላም አናን ትራቭል፣ ስለ ታኅሣሥ 29 – ጥር 9 የኡምራ ጉዞ መረጃ እፈልጋለሁ።'},
om:{kicker:'ANAN TRAVEL • IMALA UMRAA ADDAA',title:'Imala Umraa guyyoota 10',lead:'ANAN TRAVEL waliin gara magaalota qulqulluu Makkaa fi Madiinaa imalaa.',date:'Amajjii 7–17, 2027',ec:'Muddee 29 – Amajjii 9, 2019 A.L.I.',days:'Guyyoota 10',makkah:'Guyyaa 7 Makkaa',madinah:'Guyyaa 3 Madiinaa',included:'Wanti paakeejicha keessatti hammatame',items:['Tikeetii xiyyaaraa','Viizaa Umraa waggaa tokkoo','Kutaa ciisichaa qofa','Geejjiba'],guides:'Qajeelchitoota imalaa',names:['Obboleessa Ali Shemsu','Ustaaz Abdulmenan Sheek Mustefa'],office:'Waajjira keenya daawwadhaa',address:'Wollo Sefer, Gamoo Garad, Tower B, darbii lafaa, Waajjira 22B, Finfinnee',cta:'Waa’ee imala kanaa gaafadhaa',note:'Nyaanni hin hammatamne. Kennamuun viizaa, yeroo turtii, argamummaan bakkaafi gatiin ulaagaalee mootummaa fi mirkaneessa barreeffamaa irratti hundaa’a. Gaaffiin qofti bakka hin mirkaneessu.',msg:'Akkam ANAN TRAVEL, waa’ee imala Umraa Amajjii 7–17, 2027 odeeffannoo barbaada.'}
} as const;
const icons=[Plane,FileCheck,BedDouble,Bus];
export default function UmrahCampaign(){
 const {lang}=useAnanLanguage();
 const t=copy[lang];
 const slides:Lang[]=['en','am','om'];
 const labels:Record<Lang,string>={en:'English',am:'አማርኛ',om:'Afaan Oromoo'};
 const controls={en:{previous:'Previous poster',next:'Next poster',pause:'Pause posters',play:'Play posters',view:'View full poster'},am:{previous:'ያለፈው ፖስተር',next:'ቀጣይ ፖስተር',pause:'አቁም',play:'አስጀምር',view:'ሙሉ ፖስተር ይመልከቱ'},om:{previous:'Poostara darbe',next:'Poostara itti aanu',pause:'Dhaabi',play:'Jalqabi',view:'Poostara guutuu ilaalaa'}}[lang];
 const [active,setActive]=useState<Lang>(lang);
 const [paused,setPaused]=useState(false);
 const [visible,setVisible]=useState(false);
 const stage=useRef<HTMLDivElement>(null);
 const gesture=useRef<number|null>(null);
 useEffect(()=>{setActive(lang)},[lang]);
 useEffect(()=>{
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>setPaused(motion.matches);
  sync();motion.addEventListener('change',sync);
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0.15});
  if(stage.current)observer.observe(stage.current);
  return()=>{observer.disconnect();motion.removeEventListener('change',sync)};
 },[]);
 useEffect(()=>{
  if(!visible||paused)return;
  const timer=window.setInterval(()=>{if(!document.hidden)setActive(s=>slides[(slides.indexOf(s)+1)%3])},8000);
  return()=>window.clearInterval(timer);
 },[active,paused,visible]);
 const choose=(s:Lang)=>{setActive(s);setPaused(true)};
 const step=(n:number)=>choose(slides[(slides.indexOf(active)+n+3)%3]);
 const posterSrc='/images/umrah-final-'+active+'.webp';
 return <section id="umrah" className="sacred-campaign container" lang={lang} data-campaign-localized>
 <div className="sacred-panel"><div className="sacred-poster poster-carousel" ref={stage} role="region" aria-label={t.kicker} aria-roledescription="carousel">
 <a href={posterSrc} className="poster-stage" target="_blank" rel="noopener noreferrer" aria-label={controls.view+' — '+labels[active]}
 onTouchStart={e=>{gesture.current=e.touches[0].clientX}} onTouchEnd={e=>{const start=gesture.current;gesture.current=null;if(start!==null&&Math.abs(e.changedTouches[0].clientX-start)>45){e.preventDefault();step(e.changedTouches[0].clientX<start?1:-1)}}}>
 {slides.map(s=><Image key={s} src={'/images/umrah-final-'+s+'.webp'} alt={copy[s].title+' — '+copy[s].date+' — '+copy[s].makkah+' — '+copy[s].madinah+' — '+copy[s].names.join(' / ')} lang={s} aria-hidden={active!==s} className={active===s?'poster-slide active':'poster-slide'} width={1152} height={1536} unoptimized />)}
 </a>
 <div className="poster-controls"><button type="button" aria-label={controls.previous} onClick={()=>step(-1)}><ChevronLeft size={20}/></button>
 <div className="poster-languages" role="group" aria-label="Poster language">{slides.map(s=><button key={s} type="button" lang={s} aria-label={labels[s]} aria-pressed={active===s} onClick={()=>choose(s)}>{s==='am'?'አማ':s.toUpperCase()}</button>)}</div>
 <button type="button" aria-label={controls.next} onClick={()=>step(1)}><ChevronRight size={20}/></button><button type="button" aria-label={paused?controls.play:controls.pause} onClick={()=>setPaused(v=>!v)}>{paused?<Play size={18}/>:<Pause size={18}/>}</button></div>
 <a href={posterSrc} className="poster-expand" target="_blank" rel="noopener noreferrer">{controls.view} · {labels[active]}<ArrowUpRight size={16} aria-hidden="true"/></a></div>
 <div className="sacred-copy"><div className="sacred-top"><span>{t.kicker}</span></div><h2>{t.title}</h2><p>{t.lead}</p><div className="sacred-date"><CalendarDays size={24}/><div><strong>{t.date}</strong><small>{t.ec}</small></div></div><div className="sacred-route"><div><MapPin size={19}/><strong>{t.makkah}</strong></div><span aria-hidden="true">······</span><div><MapPin size={19}/><strong>{t.madinah}</strong></div></div><a className="sacred-cta" href={'https://wa.me/251960555000?text='+encodeURIComponent(t.msg)} target="_blank" rel="noopener noreferrer">{t.cta}<ArrowUpRight size={19}/></a></div></div>
 <div className="sacred-info"><div><h3>{t.included}</h3><div className="sacred-inclusions">{t.items.map((item,i)=>{const Icon=icons[i];return <div key={i}><Icon size={25}/><strong>{item}</strong></div>})}</div></div><div><h3>{t.guides}</h3><div className="sacred-guides">{t.names.map((name,i)=><div key={i}><Users size={22}/><strong>{name}</strong></div>)}</div></div></div>
 <div className="sacred-office"><div><h3><MapPin size={18}/>{t.office}</h3><p>{t.address}</p></div><div><a href="tel:+251960555000"><Phone size={16}/>+251 960 555 000</a><a href="tel:+251960444000"><Phone size={16}/>+251 960 444 000</a></div></div><p className="sacred-note">{t.note}</p>
 </section>
}
