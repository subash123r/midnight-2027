import {useState} from 'react';import {Trash2,ImagePlus} from 'lucide-react';import {load,save,uid} from '../utils'
const shrink=f=>createImageBitmap(f).then(b=>{const s=Math.min(1,900/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*s;c.height=b.height*s;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.75)})
export default function MemoryGallery({name}){
 const [list,setList]=useState(()=>load('m27photos',[])),[view,setView]=useState(),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false)
 const put=l=>{setList(l);setMsg(save('m27photos',l)?'':'Storage is full. New photos will last only until you close this page.')}
 const add=async e=>{const files=[...e.target.files];e.target.value='';setBusy(true);const out=[];let bad=0
  for(const f of files)try{out.push({id:uid(),src:await shrink(f)})}catch{bad++}
  put([...list,...out]);if(bad)setMsg(`${bad} file(s) could not be read as photos.`);setBusy(false)}
 return <section id="memories"><h2 className="gold">{name}'s memories</h2>
  <label className="btn"><ImagePlus size={18}/>{busy?'Adding…':'Add photos'}<input type="file" accept="image/*" multiple className="sr-only" onChange={add}/></label>
  <p role="status" className="my-3 text-amber-300">{msg||(!list.length&&'Add your favourite photos from this year.')}</p>
  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{list.map(p=><div key={p.id} className="relative glass overflow-hidden">
   <button onClick={()=>setView(p.src)} className="block w-full cursor-zoom-in"><img src={p.src} alt="Memory" className="w-full aspect-square object-cover hover:scale-110 transition"/></button>
   <button aria-label="Delete photo" onClick={()=>put(list.filter(q=>q.id!==p.id))} className="btn absolute top-2 right-2 !p-2 !min-h-0"><Trash2 size={16}/></button></div>)}</div>
  {view&&<button onClick={()=>setView(null)} className="fixed inset-0 z-[60] bg-black/95 grid place-items-center p-4" aria-label="Close preview"><img src={view} alt="Preview" className="max-h-[90vh] max-w-full"/></button>}</section>
}
