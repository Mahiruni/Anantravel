import {notFound} from 'next/navigation'
import Link from 'next/link'
import {Schema,Crumb,Extras} from '@/components/discovery'
import {meta,pages,topics,langs} from '@/lib/travel'
import HomePage from '@/components/home-page'
import Search from '@/components/guide-search'
export const dynamicParams=false
const paths=[...topics,...langs]
export function generateStaticParams(){return paths.map(topic=>({topic}))}
type Props={params:Promise<{topic:string}>}
async function key({params}:Props){const {topic}=await params;if(!paths.includes(topic))notFound();return topic}
export async function generateMetadata(p:Props){return meta(await key(p))}
export default async function Page(p:Props){
 const s=await key(p)
 const [title,lead,,,,,h1,p1,h2,p2]=pages[s]
 if(langs.includes(s))return <><Schema slug={s}/><HomePage/><section className="discover local" lang={s}><h2>{title}</h2><p>{lead}</p><a href="tel:+251960555000">+251 960 555 000</a></section></>
 return <main className="content-page"><Schema slug={s}/><Crumb slug={s}/>
 <section className="content-hero"><div className="container"><p className="eyebrow">ANAN TRAVEL / ADDIS ABABA</p><h1>{title}</h1><p>{lead}</p><div className="book"><Link href="/contact">Plan your journey →</Link>{s.includes('umrah')&&<Link href="/#umrah">Featured departure</Link>}</div></div></section>
 <article className="discover advice"><div><h2>{h1}</h2><p>{p1}</p></div><div><h2>{h2}</h2><p>{p2}</p></div></article>
 {s==='travel-guides'&&<Search/>}<Extras slug={s}/></main>
}