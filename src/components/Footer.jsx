export default function Footer({name}){return <footer className="text-center py-10 pb-28 space-y-3 border-t border-amber-500/30">
 <p className="disp gold text-xl">Made with ❤️ to welcome 2027</p><p>Wishing you a bright year, {name}.</p>
 <button className="btn" onClick={()=>scrollTo({top:0,behavior:'smooth'})}>Back to top</button><p className="text-sm opacity-60">© 2027 Midnight 2027</p></footer>}
