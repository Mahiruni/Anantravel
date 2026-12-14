'use client';
import {useEffect,useState} from 'react';
export type Lang='en'|'am'|'om';
export function useAnanLanguage(){
 const [lang,setLang]=useState<Lang>('en');
 useEffect(()=>{const sync=()=>{const v=localStorage.getItem('anan-campaign-language');if(v==='en'||v==='am'||v==='om'){setLang(v);document.documentElement.lang=v}};sync();window.addEventListener('anan-language',sync);window.addEventListener('storage',sync);return()=>{window.removeEventListener('anan-language',sync);window.removeEventListener('storage',sync)}},[]);
 const change=(v:Lang)=>{setLang(v);localStorage.setItem('anan-campaign-language',v);document.documentElement.lang=v;window.dispatchEvent(new Event('anan-language'))};
 return {lang,change};
}