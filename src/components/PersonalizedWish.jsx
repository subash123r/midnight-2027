import {useEffect,useState} from 'react';import {motion} from 'framer-motion';import {wishFor} from '../utils'
export default function PersonalizedWish({name,onChange}){
 const full=wishFor(name),[n,setN]=useState(0)
 useEffect(()=>{setN(0);const t=setInterval(()=>setN(i=>i<full.length?i+1:i),30);return()=>clearInterval(t)},[full])
 return <><section id="home" className="min-h-screen grid place-content-center gap-6">
   <motion.h1 key={name} initial={{opacity:0,scale:.7}} animate={{opacity:1,scale:1}} transition={{duration:1}} className="gold text-4xl sm:text-6xl font-extrabold break-words">Happy New Year 2027, {name}! ❤️</motion.h1>
   <p className="max-w-xl mx-auto text-lg min-h-32">{full.slice(0,n)}<span className="animate-pulse">|</span></p>
   <button className="underline cursor-pointer" onClick={onChange}>Change name</button></section>
  <section id="celebration"><motion.div initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="glass p-8 space-y-4 text-lg">
   <h2 className="gold">Dear {name}</h2>
   <p>I wish you happiness that stays on ordinary days, not only festival nights.</p>
   <p>I wish you success that comes from work you are proud of, {name}.</p>
   <p>May your friendships grow deeper, and may you call the people you miss.</p>
   <p className="disp gold text-2xl">Your dreams are waiting. Take the first step this January.</p>
  </motion.div></section></>
}
