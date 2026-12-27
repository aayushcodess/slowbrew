import {Component,lazy,Suspense,useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Canvas,advance} from '@react-three/fiber'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {motion,AnimatePresence} from 'framer-motion'
import {S,poses,flavors} from './state'
import './style.css'
gsap.registerPlugin(ScrollTrigger)
const Scene=lazy(()=>import('./Scene').then(async m=>{await Promise.allSettled([document.fonts.load('600 40px Fraunces'),document.fonts.load('700 20px Manrope')]);window.dispatchEvent(new Event('scene'));return m}))
const sceneLoaded=new Promise(r=>addEventListener('scene',r,{once:true}))
const gl=!!document.createElement('canvas').getContext('webgl2')
const Fallback=()=><div className="fallback">SLOW<br/>BREW</div>
class Guard extends Component{state={e:0};static getDerivedStateFromError(){return{e:1}}componentDidCatch(){window.dispatchEvent(new Event('scene'))}render(){return this.state.e?<Fallback/>:this.props.children}}
const Split=({t})=>t.split('\n').map((l,i)=><span className="line" key={i} aria-label={l}>{[...l].map((c,j)=><i aria-hidden="true" key={j}>{c===' '?'\u00a0':c}</i>)}</span>)
const faqs=[['How long does SLOWBREW steep?','Our recipe calls for a long, cold steep, so the coffee tastes smooth and less sharp.'],['Should I shake the can?','Give it a gentle turn, then pour over ice.'],['How should I store it?','Keep it chilled and finish it soon after opening.']]
function App(){
 const [load,setLoad]=useState(0),[flavor,setF]=useState(0),[open,setOpen]=useState(-1),[email,setEmail]=useState(''),[msg,setMsg]=useState('')
 const mobile=innerWidth<768
 useEffect(()=>{let n=0;const tasks=[document.fonts.load('600 40px Fraunces'),document.fonts.load('700 20px Manrope'),gl?sceneLoaded:0]
  tasks.forEach(t=>Promise.resolve(t).catch(()=>{}).then(()=>setLoad(++n/tasks.length)))},[])
 useEffect(()=>{if(load<1)return
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
  const lenis=reduce?null:new Lenis();lenis?.on('scroll',ScrollTrigger.update)
  const tick=t=>{lenis?.raf(t*1000);document.body.style.backgroundColor=S.trio>.6&&S.show>.6?flavors[S.flavor].bg:S.bg;if(gl)advance(t)}
  gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0)
  const ctx=gsap.context(()=>{const els=gsap.utils.toArray('section')
   els.slice(1).forEach((el,i)=>gsap.fromTo(S,{...poses[i]},{...poses[i+1],ease:'none',immediateRender:false,scrollTrigger:{trigger:el,start:'top bottom',end:'top top',scrub:true}}))
   gsap.from('.hero i',{yPercent:110,opacity:0,stagger:.035,delay:.5})
   if(!reduce){els.slice(1).forEach(el=>{const c=el.querySelectorAll('h2 i');c.length&&gsap.from(c,{opacity:.08,y:30,stagger:.05,scrollTrigger:{trigger:el,start:'top 75%',end:'top 15%',scrub:true}})})
    gsap.fromTo('.drift',{y:120},{y:-120,scrollTrigger:{trigger:'.story',scrub:true}})}
   gsap.fromTo(S,{flow:0},{flow:1,ease:'none',immediateRender:false,scrollTrigger:{trigger:'.pour',start:'top top',end:'bottom bottom',scrub:true}})
   gsap.to('.bar',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}})})
  const move=e=>{S.mx=e.clientX/innerWidth-.5;S.my=e.clientY/innerHeight-.5;gsap.to('.cursor',{x:e.clientX,y:e.clientY,duration:.25})}
  addEventListener('pointermove',move)
  return()=>{ctx.revert();gsap.ticker.remove(tick);lenis?.destroy();removeEventListener('pointermove',move)}},[load])
 const pick=i=>{S.flavor=i;setF(i)}
 const join=async e=>{e.preventDefault()
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return setMsg('Enter an email like name@example.com.')
  setMsg('Subscribing…')
  try{const r=await fetch('https://formspree.io/f/mwlbazlz',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({email})})
   if(!r.ok)throw 0
   setMsg('You’re on the list.');setEmail('')
  }catch{setMsg('That didn’t go through. Please try again.')}}
 const stages=[['Pick','Coffee cherries are carefully selected.'],['Roast','Beans are roasted to develop their flavour.'],['Steep','Coffee slowly brews in cold water.'],['Seal','The finished brew is filtered and packaged.']]
 return <>
 <AnimatePresence>{load<1&&<motion.div className="loader" exit={{y:'-100%'}} transition={{duration:.8,ease:[.7,0,.2,1]}}><b>SLOWBREW</b><p>Good things take time.</p><div className="cup"><div style={{height:load*100+'%'}}/></div><span>{Math.round(load*100)}%</span></motion.div>}</AnimatePresence>
 <div className="bar"/><div className="cursor"/><header>SLOWBREW</header>
 <div className="stage" aria-hidden="true">{gl?<Guard><Canvas frameloop="never" dpr={[1,mobile?1.3:1.8]} camera={{fov:28,position:[0,0,7]}} gl={{alpha:true}} style={{pointerEvents:'none'}}><Suspense fallback={null}><Scene mobile={mobile}/></Suspense></Canvas></Guard>:<Fallback/>}</div>
 <main>
 <section className="hero"><h1><Split t={'Good coffee.\nNo rush.'}/></h1><p>Slow brewed. Bold by nature.</p></section>
 <section><h2><Split t={'Closer,\nwarmer.'}/></h2><p>Deep roast, caramel edges and an amber finish.</p></section>
 <section className="right"><h2><Split t={'Cold by\ndesign.'}/></h2><p>Never hurried by heat.</p></section>
 <section><h2><Split t={'Full of\nmovement.'}/></h2><p>Rich, round coffee in every turn of the can.</p></section>
 <section className="show"><h2><Split t="Find your slow."/></h2><div><div className="tabs">{flavors.map((f,i)=><button key={f.name} aria-pressed={flavor===i} onClick={()=>pick(i)}>{f.name}</button>)}</div><p aria-live="polite">{flavors[flavor].note}</p></div></section>
 {stages.map(([a,b],i)=><section className="light" key={a}>{i===0&&<h2><Split t={'It starts with\nthe bean.'}/></h2>}<div><h3>{i+1}. {a}</h3><p>{b}</p></div></section>)}
 <section className="pour"><div><h2><Split t={'Poured\nover ice.'}/></h2><p>Keep scrolling to fill the glass.</p></div></section>
 <section className="story light"><h2><Split t={'Less rush.\nMore flavour.'}/></h2><p className="drift">We believe the best part of a coffee is the minute you give it. So we make ours slowly, and hope you drink it that way.</p></section>
 <section className="light faq"><h2><Split t="Questions"/></h2><div>{faqs.map(([q,a],i)=><div key={q}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}>{q}<b>{open===i?'−':'+'}</b></button>
  <AnimatePresence>{open===i&&<motion.p initial={{height:0}} animate={{height:'auto'}} exit={{height:0}} onAnimationComplete={()=>ScrollTrigger.refresh()}>{a}</motion.p>}</AnimatePresence></div>)}</div></section>
 <section className="news"><h2><Split t={'Get the\nfirst sip.'}/></h2><form onSubmit={join} noValidate><input type="email" aria-label="Email address" placeholder="name@example.com" value={email} onChange={e=>setEmail(e.target.value)}/><motion.button whileHover={{scale:1.05}} whileTap={{scale:.95}}>Subscribe</motion.button><p role="status">{msg}</p></form></section>
 </main></>}
createRoot(document.getElementById('root')).render(<App/>)
