import {ImageResponse} from 'next/og'
import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {pages} from '@/lib/travel'
export const dynamic='force-static'
export const dynamicParams=false
export function generateStaticParams(){return Object.keys(pages).map(s=>({slug:s||'home'}))}
export async function GET(_:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params
 const [title,,photo]=pages[slug==='home'?'':slug]
 const label:Record<string,string>={home:'Umrah & travel from Ethiopia',am:'Umrah from Addis Ababa',om:'Imala Umraa Itoophiyaa'}
 const src=async(file:string,type:string)=>'data:image/'+type+';base64,'+(await readFile(join(process.cwd(),'public',file))).toString('base64')
 const logo=await src('brand.png','png')
 const bg=await src('images/'+photo+'.jpg','jpeg')
 return new ImageResponse(<div style={{display:'flex',width:1200,height:630,background:'#081528',color:'#FAF8F2'}}>
 <div style={{display:'flex',flexDirection:'column',width:690,padding:58,justifyContent:'space-between'}}>
 <div style={{display:'flex',alignItems:'center',color:'#D4AF37',fontSize:34}}><img src={logo} width={135} height={65} style={{marginRight:24,borderRadius:12}}/>ANAN TRAVEL</div>
 <div style={{fontSize:title.length>40?54:66,lineHeight:1.1}}>{label[slug]||title}</div>
 <div style={{fontSize:26,color:'#F3D595'}}>www.anantravelagency.com</div></div>
 <img src={bg} width={510} height={630} style={{objectFit:'cover',borderLeft:'5px solid #D4AF37'}}/></div>,{width:1200,height:630})
}