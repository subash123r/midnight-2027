import {useEffect,useRef,useState} from 'react';import {boom} from '../utils'
const T=new Date(2027,0,1).getTime()
export default function Countdown({name}){
 const [now,setNow]=useState(Date.now()),done=useRef(false),left=Math.max(0,T-now)
 useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),250);return()=>clearInterval(t)},[])
 useEffect(()=>{if(!left&&!done.current){done.current=true;boom(15)}},[left])
 const parts={Days:left/864e5,Hours:left/36e5%24,Minutes:left/6e4%60,Seconds:left/1e3%60}
 return <section id="countdown"><h2 className="gold">{left?`${name}, midnight is near`:'HAPPY NEW YEAR 2027'}</h2>
  {left?<div className="grid grid-cols-4 gap-2 sm:gap-5">{Object.entries(parts).map(([k,v])=><div key={k} className="glass py-5">
   <div key={v|0} className="disp gold text-3xl sm:text-6xl">{String(v|0).padStart(2,'0')}</div><div className="text-sm">{k}</div></div>)}</div>
  :<button className="btn" onClick={()=>boom(12)}>Celebrate again</button>}</section>
}
