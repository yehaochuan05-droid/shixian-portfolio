'use client';
import {useEffect,useRef,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'motion/react';
const base=process.env.NODE_ENV==='production'?'/shixian-portfolio':'';
const views=[['首页推荐','screen-0-2.png'],['食材分类','screen-1-0.png'],['菜谱详情','screen-1-2.png'],['购物车','screen-2-0.png']];
export default function PrototypeDemo(){
 const [step,setStep]=useState(0),[playing,setPlaying]=useState(true),[visible,setVisible]=useState(false),[foreground,setForeground]=useState(true),[globalPause,setGlobalPause]=useState(false);const ref=useRef<HTMLDivElement>(null);const reduced=useReducedMotion();
 useEffect(()=>{const el=ref.current;if(!el)return;const obs=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.15});obs.observe(el);return()=>obs.disconnect()},[]);
 useEffect(()=>{const on=()=>setForeground(!document.hidden);document.addEventListener('visibilitychange',on);return()=>document.removeEventListener('visibilitychange',on)},[]);
 useEffect(()=>{const root=document.documentElement;const sync=()=>setGlobalPause(root.classList.contains('v12-paused'));const obs=new MutationObserver(sync);obs.observe(root,{attributes:true,attributeFilter:['class']});sync();return()=>obs.disconnect()},[]);
 useEffect(()=>{if(!visible||!foreground||!playing||reduced||globalPause)return;const timer=window.setInterval(()=>setStep(n=>(n+1)%views.length),10000);return()=>window.clearInterval(timer)},[visible,foreground,playing,reduced,globalPause]);
 return <div className="v12-demo" ref={ref}><div className="v12-demo-copy"><span>真实设计稿 / 交互原型演示</span><strong>{views[step][0]}</strong><div className="v12-demo-actions"><button onClick={()=>setStep(n=>(n+views.length-1)%views.length)} aria-label="上一张设计稿">←</button><button onClick={()=>setPlaying(v=>!v)} aria-pressed={!playing}>{playing?'暂停演示':'播放演示'}</button><button onClick={()=>setStep(n=>(n+1)%views.length)} aria-label="下一张设计稿">→</button></div><small>概念演示，不代表 App 已上线。</small></div><div className="v12-demo-screen"><AnimatePresence initial={false} mode="wait"><motion.img key={step} src={`${base}/design/${views[step][1]}`} alt={`食鲜 App ${views[step][0]}设计稿`} initial={reduced?false:{opacity:0,x:18}} animate={{opacity:1,x:0}} exit={reduced?undefined:{opacity:0,x:-18}} transition={{duration:.45}} /></AnimatePresence></div></div>
}
