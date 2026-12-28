'use client'
import {usePathname} from 'next/navigation'
import {useEffect,useState} from 'react'
export type Lang='en'|'am'|'om'
export function useAnanLanguage(){
 const path=usePathname()
 const route=path==='/am'?'am':path==='/om'?'om':path==='/en'?'en':null
 const [saved,set]=useState<Lang>('en')
 useEffect(()=>{
 function sync(){
 const v=localStorage.getItem('anan-campaign-language')
 const lang=route||(v==='am'||v==='om'?v:'en')
 set(lang);document.documentElement.lang=lang
 }
 if(route)localStorage.setItem('anan-campaign-language',route)
 sync();window.addEventListener('anan-language',sync);window.addEventListener('storage',sync)
 return ()=>{window.removeEventListener('anan-language',sync);window.removeEventListener('storage',sync)}
 },[route])
 function change(v:Lang){
 localStorage.setItem('anan-campaign-language',v)
 if(route||path==='/'){location.assign('/'+v+location.hash);return}
 set(v);window.dispatchEvent(new Event('anan-language'))
 }
 return {lang:route||saved,change}
}