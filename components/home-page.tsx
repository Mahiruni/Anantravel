'use client';
import {Pause,Play} from 'lucide-react';
import {useState,useEffect} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {ArrowUpRight,ArrowRight,Plane,Globe2,HeartHandshake,Compass,MapPin,Phone} from 'lucide-react';
import UmrahCampaign from './umrah-campaign';
import {useAnanLanguage} from './anan-language';
const copy={
en:{kicker:'ETHIOPIA / THE WORLD',title:'The world',accent:'is calling.',lead:'Meaningful journeys, thoughtfully arranged. From the sacred cities to your next great adventure, we take care of the details.',plan:'Plan your journey',discover:'Discover Umrah',caption:'YOUR PATHWAY TO EXPLORATION',scroll:'Explore below',serviceTag:'01 / THE ANAN EXPERIENCE',serviceTitle:'Every journey begins with a purpose.',serviceLead:'One trusted travel partner, wherever life takes you.',services:[['Flights & hotels','Thoughtful routes and comfortable stays.'],['Visa assistance','Practical guidance, every step of the way.'],['Umrah journeys','A sacred journey with dedicated support.'],['Tailor-made travel','Explore the world at your own pace.']],destTag:'02 / DESTINATIONS',destTitle:'Places that stay with you.',destLead:'Find the journey that speaks to you.',places:[['Ethiopia','Discover closer to home.'],['Dubai','A different kind of skyline.'],['Makkah & Madinah','A journey of devotion.']],more:'Explore destinations',finalTag:'03 / YOUR NEXT CHAPTER',finalTitle:'Let’s go somewhere meaningful.',finalLead:'Tell us where you want to go. Our Addis Ababa team will help you take the next step.',contact:'Talk to our team',office:'Wollo Sefer, Addis Ababa'},
am:{kicker:'ኢትዮጵያ / ዓለም',title:'ዓለም',accent:'ይጠራዎታል።',lead:'በጥንቃቄ የተዘጋጁ ትርጉም ያላቸው ጉዞዎች። ከተቀደሱ ከተሞች እስከ ቀጣዩ ጀብዱዎ ድረስ የጉዞዎን ዝርዝሮች እናስተናግዳለን።',plan:'ጉዞዎን ያቅዱ',discover:'የኡምራ ጉዞ',caption:'የጉዞዎ መንገድ',scroll:'ወደ ታች ይመልከቱ',serviceTag:'01 / የአናን አገልግሎት',serviceTitle:'እያንዳንዱ ጉዞ በዓላማ ይጀምራል።',serviceLead:'የትም ቢጓዙ አስተማማኝ የጉዞ አጋር።',services:[['በረራ እና ሆቴል','ምቹ የበረራ መስመሮች እና ማረፊያ።'],['የቪዛ እገዛ','በእያንዳንዱ ደረጃ ተግባራዊ ምክር።'],['የኡምራ ጉዞ','የተቀደሰ ጉዞ ከልዩ ድጋፍ ጋር።'],['ብጁ ጉዞዎች','ዓለምን በራስዎ ፍጥነት ያስሱ።']],destTag:'02 / መዳረሻዎች',destTitle:'በትዝታዎ የሚቀሩ ቦታዎች።',destLead:'ለእርስዎ የሚስማማውን ጉዞ ያግኙ።',places:[['ኢትዮጵያ','ከቤትዎ አቅራቢያ ያስሱ።'],['ዱባይ','ልዩ የከተማ እይታ።'],['መካ እና መዲና','የአምልኮ ጉዞ።']],more:'መዳረሻዎችን ያስሱ',finalTag:'03 / ቀጣዩ ምዕራፍ',finalTitle:'ወደ ልዩ ቦታ እንጓዝ።',finalLead:'የት መሄድ እንደሚፈልጉ ይንገሩን። የአዲስ አበባ ቡድናችን ይረዳዎታል።',contact:'ከቡድናችን ጋር ይነጋገሩ',office:'ወሎ ሰፈር፣ አዲስ አበባ'},
om:{kicker:'ITOOPHIYAA / ADDUNYAA',title:'Addunyaan',accent:'isin waamti.',lead:'Imala hiika qabu, of eeggannoodhaan qindaa’e. Magaalota qulqulluu irraa hanga imala keessan itti aanuutti, waan barbaachisu ni qindeessina.',plan:'Imala keessan qopheessaa',discover:'Imala Umraa ilaalaa',caption:'DAANDII KEESSAN GARA DAWWANNAATTI',scroll:'Gad ilaalaa',serviceTag:'01 / TAJAAJILA ANAN',serviceTitle:'Imalli hundi kaayyoodhaan jalqaba.',serviceLead:'Bakka deemtan hundatti michuu imalaa amanamaa.',services:[['Balalii fi hoteelota','Daandii balalii fi bakka boqonnaa mijataa.'],['Gargaarsa viizaa','Tarkaanfii hundatti qajeelfama.'],['Imala Umraa','Imala qulqulluu deeggarsa addaa waliin.'],['Imala dhuunfaa','Akka fedhii keessaniitti addunyaa daawwadhaa.']],destTag:'02 / BAKKEEWWAN',destTitle:'Bakkeewwan yaadannoo keessatti hafan.',destLead:'Imala isiniif malu argadhaa.',places:[['Itoophiyaa','Naannoo keessan daawwadhaa.'],['Dubaay','Mul’ata magaalaa adda ta’e.'],['Makkaa fi Madiinaa','Imala ibaadaa.']],more:'Bakkeewwan daawwadhaa',finalTag:'03 / BOQONNAA ITTI AANU',finalTitle:'Gara bakka hiika qabu haa deemnu.',finalLead:'Eessa deemuu akka barbaaddan nutti himaa. Gareen keenya Finfinnee isin gargaara.',contact:'Garee keenya qunnamaa',office:'Wollo Sefer, Finfinnee'}
} as const;
const icons=[Plane,Globe2,HeartHandshake,Compass];
const serviceLinks=['/services','/services','/#umrah','/destinations'];
const photos=['/images/hero.jpg','/images/dubai.jpg','/images/umrah.jpg'];
export default function HomePage(){
const {lang}=useAnanLanguage();const t=copy[lang];
const [active,setActive]=useState<number>(2);
const [paused,setPaused]=useState(false);
const [visible,setVisible]=useState(false);
useEffect(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const sync=()=>setPaused(motion.matches);
 sync();motion.addEventListener('change',sync);
 const hero=document.querySelector('.journey')!;
 const panel=document.querySelector('.sacred-panel')!;
 const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
    if(entry.target===hero)setVisible(entry.isIntersecting);
    if(entry.target===panel)document.body.classList.toggle('reading-umrah',entry.isIntersecting);
   }
 });
 observer.observe(hero);observer.observe(panel);
 return ()=>{observer.disconnect();motion.removeEventListener('change',sync);document.body.classList.remove('reading-umrah')};
},[]);
useEffect(()=>{
 if(paused||!visible)return;
 const timer=setInterval(()=>{if(!document.hidden)setActive(i=>(i+1)%photos.length)},5500);
 return ()=>clearInterval(timer);
},[paused,visible,active]);
const label={en:['Pause slideshow','Play slideshow'],am:['ተንሸራታቹን አቁም','ተንሸራታቹን አስጀምር'],om:['Suuraawwan dhaabi','Suuraawwan jalqabi']}[lang][paused?1:0];
return <main className="ed-home" lang={lang}>
<section className="journey">
  {photos.map((src,i)=><Image key={src} src={src} className={i===active?'current-photo':''} alt="" fill priority={i===2} sizes="100vw" />)}
  <div className="journey-inner">
    <div className="journey-copy">
      <div className="journey-kicker"><Plane size={18}/>{t.kicker}</div>
      <h1>{t.title}<br/><em>{t.accent}</em></h1>
      <p>{t.lead}</p>
      <div className="ed-hero-actions">
        <Link href="/contact" className="ed-primary">{t.plan}<ArrowUpRight size={20}/></Link>
        <Link href={active===2?'#umrah':'/destinations'} className="ed-text-link">{active===2?t.discover:t.more}<ArrowRight size={18}/></Link>
      </div>
    </div>
    <div><button type="button" className="slide-toggle" aria-label={label} title={label} onClick={()=>setPaused(v=>!v)}>{paused?<Play size={18}/>:<Pause size={18}/>}</button>
    <div className="journey-picker" role="group" aria-label={t.destTag}>
      {[2,0,1].map((i,index)=>
        <button key={i} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}>
          <span>0{index+1}</span>{t.places[i][0]}
        </button>)}</div>
    </div>
  </div>
</section>
<UmrahCampaign/>
<section className="ed-section ed-services" id="services"><div className="ed-section-intro"><p className="ed-eyebrow"><span/>{t.serviceTag}</p><h2>{t.serviceTitle}</h2><p>{t.serviceLead}</p></div><div className="ed-service-list">{t.services.map(([name,desc],i)=>{const Icon=icons[i];return <Link key={i} href={serviceLinks[i]}><small>0{i+1}</small><Icon size={26} strokeWidth={1.4}/><div><h3>{name}</h3><p>{desc}</p></div><ArrowUpRight className="ed-service-arrow" size={22}/></Link>})}</div></section>
<section className="ed-destinations"><div className="ed-section"><div className="ed-dest-head"><div><p className="ed-eyebrow"><span/>{t.destTag}</p><h2>{t.destTitle}</h2><p>{t.destLead}</p></div><Link href="/destinations" className="ed-text-link">{t.more}<ArrowRight size={18}/></Link></div><div className="ed-dest-grid">{t.places.map(([name,desc],i)=><Link key={i} className={'ed-dest ed-dest-'+i} href={i===2?'/#umrah':'/destinations'}><div className="ed-dest-image"><Image src={photos[i]} alt={name} fill sizes="(max-width: 760px) 85vw, 33vw"/></div><div className="ed-dest-label"><div><small>0{i+1}</small><h3>{name}</h3><p>{desc}</p></div><ArrowUpRight size={22}/></div></Link>)}</div></div></section>
<section className="ed-final"><div className="ed-final-pattern" aria-hidden="true"/><div className="ed-section"><p className="ed-eyebrow"><span/>{t.finalTag}</p><h2>{t.finalTitle}</h2><p>{t.finalLead}</p><div className="ed-hero-actions"><Link href="/contact" className="ed-primary">{t.contact}<ArrowUpRight size={20}/></Link><a href="tel:+251960555000" className="ed-text-link"><Phone size={16}/>+251 960 555 000</a></div><small><MapPin size={14}/>{t.office}</small></div></section>
</main>
}