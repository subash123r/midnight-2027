import {useEffect,useState} from 'react';import {Menu,X} from 'lucide-react'
const L=[['home','Home'],['countdown','Countdown'],['celebration','Celebration'],['memories','Memories'],['wishes','Wishes'],['goals','My Goals'],['surprise','Surprise']]
export default function Navbar(){
 const [open,setOpen]=useState(false),[on,setOn]=useState('home')
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setOn(e.target.id)),{rootMargin:'-45% 0px -50% 0px'});L.forEach(([id])=>{const el=document.getElementById(id);el&&o.observe(el)});return()=>o.disconnect()},[])
 return <nav className="fixed top-0 inset-x-0 z-30 glass !rounded-none px-4 py-2 flex flex-wrap items-center justify-between">
  <b className="disp gold">Midnight 2027</b>
  <button className="md:hidden p-2" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  <div className={`${open?'flex':'hidden'} md:flex flex-col md:flex-row w-full md:w-auto`}>{L.map(([id,t])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)} className={`px-3 py-2 ${on===id?'text-amber-300 underline underline-offset-8':''}`}>{t}</a>)}</div></nav>
}
