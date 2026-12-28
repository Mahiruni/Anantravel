import {Schema,Crumb,Extras} from '@/components/discovery'
import {meta} from '@/lib/travel'
export const metadata=meta('services')
export default function Layout({children}:{children:React.ReactNode}){return <><Schema slug="services"/><Crumb slug="services"/>{children}<Extras slug="services"/></>}