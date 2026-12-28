import {graph,pages,topics} from '@/lib/travel'
import {Plane,BookOpen,Hotel,Compass,CalendarDays,MapPin,FileCheck,Phone,Navigation} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
export function Schema({slug}:{slug:string}){return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph(slug)).replace(/</g,'\\u003c')}}/>}
export function Crumb({slug}:{slug:string}){return <nav aria-label="Breadcrumb" className="trail"><Link href="/">ANAN TRAVEL</Link> / {pages[slug][0]}</nav>}
function Kaaba(){return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M3 6l9-3 9 3v13l-9 3-9-3zM3 6l9 3 9-3M12 9v13M3 10l9 3 9-3M16 21v-6l2-.7v6"/></svg>}
export function Directory(){
 const icons=[Kaaba,BookOpen,CalendarDays,Plane,FileCheck,Hotel,Compass,MapPin,MapPin,BookOpen]
 return <nav className="discover links" aria-label="Travel planning">{topics.map((s,i)=>{const Icon=icons[i];return <Link key={s} href={'/'+s}><Icon/>{['Umrah','Umrah packages','Ramadan Umrah','Flight booking','Visa assistance','Hotel reservations','Dubai','Makkah','Madinah','Travel guides'][i]}</Link>})}</nav>
}
export function Extras({slug}:{slug:string}){
 const [,,photo,q,a,next]=pages[slug]
 return <section className="discover"><div className="advice">
 <Image src={'/images/'+photo+'.jpg'} alt="" width={560} height={330} sizes="(max-width:760px) 90vw,40vw"/>
 <div><h2>{q}</h2><p>{a}</p><Link href={'/'+next}>{pages[next][0]} →</Link>
 <div className="book"><a href="tel:+251960555000"><Phone/>Call ANAN</a>{slug==='contact'?<a href="https://www.google.com/maps/dir/?api=1&destination=Garad+Building+Wollo+Sefer+Addis+Ababa+Ethiopia"><Navigation/>Directions</a>:<Link href="/contact">Contact us</Link>}</div></div>
 </div></section>
}