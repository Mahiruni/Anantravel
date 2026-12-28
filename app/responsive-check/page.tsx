import {notFound} from 'next/navigation'
export const metadata={robots:{index:false,follow:false}}
export default function Check(){
 if(process.env.VERCEL_ENV!=='preview')notFound()
 return <main>{[320,390,768].map(w=><iframe key={w} title={String(w)} width={w} height={850} style={{display:'block',border:0,maxWidth:'none'}} src={w===320?'/am':w===390?'/':'/umrah'}/>)}</main>
}