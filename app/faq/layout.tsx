import {Schema,Crumb,Extras} from '@/components/discovery'
import {meta} from '@/lib/travel'
export const metadata=meta('faq')
export default function Layout({children}:{children:React.ReactNode}){return <><Schema slug="faq"/><Crumb slug="faq"/>{children}<Extras slug="faq"/></>}