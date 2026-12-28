import {Schema,Crumb,Extras} from '@/components/discovery'
import {meta} from '@/lib/travel'
export const metadata=meta('contact')
export default function Layout({children}:{children:React.ReactNode}){return <><Schema slug="contact"/><Crumb slug="contact"/>{children}<Extras slug="contact"/></>}