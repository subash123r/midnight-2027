import {useRef,useState} from 'react';import {Play,Pause,Volume2} from 'lucide-react'
export default function MusicPlayer(){
 const a=useRef(),[on,setOn]=useState(false),[err,setErr]=useState(false)
 const toggle=()=>{if(on){a.current.pause();setOn(false)}else a.current.play().then(()=>setOn(true)).catch(()=>setErr(true))}
 return <div className="fixed bottom-3 left-3 z-30 glass flex items-center gap-2 p-2">
  <audio ref={a} src="./assets/music/celebration.wav" loop preload="none"/>
  <button className="btn !px-3" onClick={toggle} aria-label={on?'Pause music':'Play music'}>{on?<Pause size={18}/>:<Play size={18}/>}{err?'No audio':on?'Music on':'Music off'}</button>
  <Volume2 size={18}/><input type="range" min="0" max="1" step=".05" defaultValue="1" aria-label="Volume" className="w-20 accent-amber-400" onChange={e=>a.current.volume=+e.target.value}/></div>
}
