import type { Metadata } from 'next';
import './globals.css';
import './brand-cleanup.css';
import './travel-hero.css';
import './ananbot.css';
import './hisabtech-credit.css';
import './site-refresh.css';
import './payoneer-refresh.css';
import './mobile-menu-fix.css';
import './logo-equal.css';
import './ph-globe-animation.css';
import './sacred-campaign.css';
import './editorial-signature.css';
import FullPageTranslator from '../components/full-page-translator';
import AnanBot from '../components/anan-bot';
import FooterCredit from '../components/footer-credit';
import SiteHeader from '../components/site-header';
import SiteFooter from '../components/site-footer';
import BackToTop from '../components/back-to-top';

import './discovery.css'
import {origin,meta} from '@/lib/travel'
export const metadata:Metadata={
 ...meta(''),metadataBase:new URL(origin),manifest:'/manifest.webmanifest',
 icons:{icon:[{url:'/favicon.ico',sizes:'16x16 32x32 48x48'},{url:'/192.png',sizes:'192x192',type:'image/png'},{url:'/512.png',sizes:'512x512',type:'image/png'}],apple:[{url:'/180.png',sizes:'180x180'}],other:[{rel:'mask-icon',url:'/pinned.svg',color:'#081528'}]},
 verification:{google:process.env.GOOGLE_SITE_VERIFICATION,...(process.env.BING_SITE_VERIFICATION?{other:{'msvalidate.01':process.env.BING_SITE_VERIFICATION}}:{})}
}
export const viewport={themeColor:'#081528'}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /><FooterCredit /><BackToTop /><FullPageTranslator /><AnanBot /></body></html>;
}
