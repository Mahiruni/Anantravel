import type { NextConfig } from 'next'
const config:NextConfig={poweredByHeader:false,images:{formats:['image/avif','image/webp']},
 async redirects(){return [
 {source:'/:path*',has:[{type:'host',value:'anantravelagency\\.com'}],destination:'https://www.anantravelagency.com/:path*',permanent:true},
 {source:'/umrah-packages',destination:'/umrah-packages-ethiopia',permanent:true},
 {source:'/flight-booking',destination:'/flights',permanent:true}
 ]}}
export default config