import {Schema,Crumb,Extras} from '@/components/discovery'
import {meta} from '@/lib/travel'
export const metadata=meta('about')
export default function Layout({children}:{children:React.ReactNode}){return <><Schema slug="about"/><Crumb slug="about"/>{children}<Extras slug="about"/></>}