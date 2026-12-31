import {useState} from 'react';import {motion,AnimatePresence} from 'framer-motion';import {load,save,uid} from '../utils'
export default function WishWall({name}){
 const [list,setList]=useState(()=>load('m27wishes',[])),[who,setWho]=useState(name),[text,setText]=useState(''),[msg,setMsg]=useState('')
 const put=l=>{setList(l);return save('m27wishes',l)}
 const add=e=>{e.preventDefault();if(!who.trim()||!text.trim())return setMsg('Enter both your name and a wish.')
  setMsg(put([{id:uid(),who:who.trim(),text:text.trim()},...list])?'Your wish is on the wall ✨':'Added, but storage is unavailable.');setText('')}
 return <section id="wishes"><h2 className="gold">Wish wall</h2>
  <form onSubmit={add} className="glass p-5 space-y-3 max-w-lg mx-auto">
   <input className="inp" aria-label="Name" value={who} onChange={e=>setWho(e.target.value)} placeholder="Your name"/>
   <textarea className="inp" aria-label="Wish" value={text} onChange={e=>setText(e.target.value)} placeholder="Your New Year wish"/>
   <button className="btn">Post wish</button><p role="status">{msg}</p></form>
  <div className="grid sm:grid-cols-2 gap-4 mt-6"><AnimatePresence>{list.map(w=><motion.article key={w.id} initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} exit={{opacity:0}} whileHover={{y:-4}} className="glass p-5 text-left break-words">
   <p>{w.text}</p><p className="gold disp mt-2">{w.who}</p><button className="underline text-sm cursor-pointer" onClick={()=>put(list.filter(q=>q.id!==w.id))}>Delete</button></motion.article>)}</AnimatePresence></div></section>
}
