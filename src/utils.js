export const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
export const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
export const boom=(n=6)=>window.dispatchEvent(new CustomEvent('boom',{detail:n}))
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2)
const W=['May this year bring you unlimited happiness, success, good health and unforgettable memories. May all your dreams become reality. Keep smiling and keep shining!',
'May every month open a new door, every effort bear fruit, and every evening end with people who love you.',
'Here is to brave beginnings, calm days, loud laughter and the courage to chase what you dream about.',
'May your health be strong, your work be rewarding and your heart stay light all year long.']
export const wishFor=n=>W[[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%W.length]
