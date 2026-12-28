import {Schema,Crumb,Extras} from '@/components/discovery'
import {meta} from '@/lib/travel'
export const metadata=meta('destinations')
export default function Layout({children}:{children:React.ReactNode}){return <><Schema slug="destinations"/><Crumb slug="destinations"/>{children}<Extras slug="destinations"/></>}