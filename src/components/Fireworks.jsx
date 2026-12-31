import {useEffect,useRef} from 'react'
export default function Fireworks(){
 const ref=useRef()
 useEffect(()=>{
  const c=ref.current,x=c.getContext('2d');let p=[],raf,w,h
  const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight}
  const burst=(a=Math.random()*w,b=Math.random()*h*.5+40)=>{const hue=[45,45,45,330,200,140][Math.random()*6|0]
   for(let i=0;i<(w<600?36:60)&&p.length<900;i++){const t=Math.random()*6.28,s=Math.random()*4+1;p.push({x:a,y:b,vx:Math.cos(t)*s,vy:Math.sin(t)*s,l:1,c:`hsl(${hue} 95% ${55+Math.random()*30}%)`,r:2})}}
  const boom=e=>{const n=e.detail;for(let i=0;i<n;i++)setTimeout(burst,i*220)
   for(let i=0;i<n*20&&p.length<900;i++)p.push({x:Math.random()*w,y:-Math.random()*h*.4,vx:Math.random()*2-1,vy:Math.random()*2+1,l:2,c:`hsl(${Math.random()*360} 90% 65%)`,r:5})}
  const tap=e=>{if(!e.target.closest('button,input,textarea,a,label'))burst(e.clientX,e.clientY)}
  const draw=()=>{x.clearRect(0,0,w,h);p=p.filter(q=>q.l>0&&q.y<h)
   for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.025;q.vx*=.99;q.l-=.012;x.globalAlpha=Math.max(0,Math.min(1,q.l));x.fillStyle=q.c;x.fillRect(q.x,q.y,q.r,q.r*1.4)}
   raf=requestAnimationFrame(draw)}
  size();draw()
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches
  const auto=setInterval(()=>{if(!document.hidden&&!still)burst()},2200)
  addEventListener('resize',size);addEventListener('boom',boom);addEventListener('click',tap)
  return()=>{cancelAnimationFrame(raf);clearInterval(auto);removeEventListener('resize',size);removeEventListener('boom',boom);removeEventListener('click',tap)}
 },[])
 return <canvas ref={ref} className="fixed inset-0 pointer-events-none z-50"/>
}
