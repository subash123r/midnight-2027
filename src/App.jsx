import {useEffect,useState} from 'react';import {AnimatePresence,MotionConfig} from 'framer-motion';import {load,save,boom} from './utils'
import Navbar from './components/Navbar';import WelcomeScreen from './components/WelcomeScreen';import Countdown from './components/Countdown';import Fireworks from './components/Fireworks';import PersonalizedWish from './components/PersonalizedWish';import MusicPlayer from './components/MusicPlayer';import MemoryGallery from './components/MemoryGallery';import WishWall from './components/WishWall';import Goals from './components/Goals';import SurpriseGift from './components/SurpriseGift';import Footer from './components/Footer'
export default function App(){
 const [name,setName]=useState(()=>load('m27name',''))
 useEffect(()=>{if(name)setTimeout(()=>boom(8),300)},[name])
 const done=n=>{save('m27name',n);scrollTo(0,0);setName(n)}
 return <MotionConfig reducedMotion="user"><div className="stars"/><Fireworks/>
  <AnimatePresence>{!name&&<WelcomeScreen key="w" onDone={done}/>}</AnimatePresence>
  {name&&<><Navbar/><main><PersonalizedWish name={name} onChange={()=>{save('m27name','');setName('')}}/><Countdown name={name}/><MemoryGallery name={name}/><WishWall key={name} name={name}/><Goals name={name}/><SurpriseGift name={name}/></main><Footer name={name}/><MusicPlayer/></>}
 </MotionConfig>
}
