import {useState} from 'react';import {motion} from 'framer-motion';import {boom,wishFor} from '../utils'
export default function SurpriseGift({name}){
 const [open,setOpen]=useState(false),[msg,setMsg]=useState('')
 const text=`Happy New Year 2027, ${name}! ❤️\n${wishFor(name)}`
 const copy=(v,ok)=>navigator.clipboard?.writeText(v).then(()=>setMsg(ok)).catch(()=>setMsg('Copy failed. Please copy it manually.'))??setMsg('Copying needs HTTPS or localhost.')
 return <section id="surprise"><h2 className="gold">A surprise for {name}</h2>
  <motion.button aria-label="Open gift" onClick={()=>{setOpen(!open);if(!open)boom(8)}} animate={open?{rotate:0,scale:1.15}:{rotate:[-4,4,-4]}} transition={open?{}:{repeat:Infinity,duration:1}} className="text-8xl cursor-pointer">{open?'🎉':'🎁'}</motion.button>
  {open?<motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}}><p className="gold disp text-3xl my-4">Your Best Chapter Starts in 2027, {name}!</p><p>This year, be as kind to yourself as you are to others.</p></motion.div>:<p>Tap the gift to open it.</p>}
  <div className="flex flex-wrap justify-center gap-3 mt-8">
   <a className="btn" target="_blank" rel="noreferrer" href={'https://wa.me/?text='+encodeURIComponent(text)}>Share on WhatsApp</a>
   <button className="btn" onClick={()=>copy(text,'Message copied')}>Copy message</button>
   <button className="btn" onClick={()=>copy(location.href,'Website link copied')}>Copy website link</button></div><p role="status" className="mt-3">{msg}</p></section>
}
