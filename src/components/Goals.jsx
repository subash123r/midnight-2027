import {useState} from 'react';import {Trash2} from 'lucide-react';import {load,save,uid} from '../utils'
export default function Goals({name}){
 const [list,setList]=useState(()=>load('m27goals',[])),[t,setT]=useState(''),[err,setErr]=useState('')
 const put=l=>{setList(l);setErr(save('m27goals',l)?'':'Could not save on this browser.')}
 const add=e=>{e.preventDefault();if(!t.trim())return setErr('Type a goal first.');put([...list,{id:uid(),t:t.trim(),done:false}]);setT('')}
 const n=list.filter(g=>g.done).length,pct=list.length?Math.round(n/list.length*100):0
 return <section id="goals"><h2 className="gold">{name}'s 2027 goals</h2><div className="glass p-5 max-w-xl mx-auto">
  <form onSubmit={add} className="flex gap-2"><input className="inp" aria-label="New goal" value={t} onChange={e=>setT(e.target.value)} placeholder="Add a goal"/><button className="btn">Add</button></form>
  <p role="status" className="text-rose-300">{err}</p>
  <div className="h-3 rounded-full bg-white/10 my-2"><div className="h-full rounded-full bg-amber-400 transition-all duration-700" style={{width:pct+'%'}}/></div>
  <p>{n} completed, {list.length-n} pending ({pct}%)</p>
  <ul className="text-left mt-3">{list.map(g=><li key={g.id} className="flex items-center gap-3 py-2 border-b border-white/10">
   <label className="flex gap-3 flex-1 min-w-0 break-words"><input type="checkbox" className="size-5 accent-amber-400" checked={g.done} onChange={()=>put(list.map(q=>q.id===g.id?{...q,done:!q.done}:q))}/><span className={g.done?'line-through opacity-50':''}>{g.t}</span></label>
   <button aria-label="Delete goal" className="p-2 cursor-pointer" onClick={()=>put(list.filter(q=>q.id!==g.id))}><Trash2 size={18}/></button></li>)}</ul></div></section>
}
