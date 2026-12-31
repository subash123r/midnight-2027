import {useState} from 'react';import {motion} from 'framer-motion'
export default function WelcomeScreen({onDone}){
 const [v,setV]=useState(''),[err,setErr]=useState('')
 const go=e=>{e.preventDefault();const n=v.trim();n?onDone(n):setErr('Please enter your name to begin.')}
 return <motion.div exit={{opacity:0,scale:1.1}} className="fixed inset-0 z-40 grid place-items-center p-5 bg-[#05060fee]">
  <motion.form initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} onSubmit={go} className="glass w-full max-w-md p-8 text-center space-y-4">
   <h1 className="gold text-3xl font-extrabold">WELCOME TO MIDNIGHT 2027</h1>
   <input className="inp" aria-label="Your name" placeholder="Enter your name" maxLength={30} value={v} onChange={e=>setV(e.target.value)}/>
   {err&&<p role="alert" className="text-rose-300">{err}</p>}
   <button className="btn w-full">Celebrate With Me</button>
  </motion.form></motion.div>
}
