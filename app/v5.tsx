'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './v5.css';

const base = process.env.NODE_ENV === 'production' ? '/shixian-portfolio' : '';
const frames = [
  ['品牌欢迎', 'screen-0-0.png', '首次打开时介绍食鲜的品牌定位。'],
  ['引导页面', 'screen-0-1.png', '以食物内容引导进入应用。'],
  ['首页推荐', 'screen-0-2.png', '以分类和推荐内容作为浏览入口。'],
  ['食材分类', 'screen-1-0.png', '以食材类别组织商品信息。'],
  ['商品详情', 'screen-1-1.png', '集中展示商品信息与操作入口。'],
  ['菜谱详情', 'screen-1-2.png', '将食材和烹饪步骤放在同一页面。'],
  ['购物车', 'screen-2-0.png', '在清单中查看已选食材。'],
  ['个人中心', 'screen-2-1.png', '汇集个人相关入口。'],
  ['加载状态', 'screen-3-0.png', '使用骨架屏表达内容加载。'],
  ['空购物车', 'screen-3-1.png', '用空状态提示下一步操作。'],
  ['搜索空状态', 'screen-3-2.png', '搜索没有结果时提供后续入口。'],
  ['网络异常', 'screen-4-0.png', '网络异常时提供重新尝试入口。'],
];
export function Experience() {
  const [frame,setFrame]=useState(0), [preview,setPreview]=useState<number|null>(null);
  const story = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!story.current || reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm=gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)',()=>{
      const parts=gsap.utils.toArray<HTMLElement>('.story-step',story.current!);
      parts.forEach((part,i)=>ScrollTrigger.create({trigger:part,start:'top center',end:'bottom center',onEnter:()=>setFrame(i),onEnterBack:()=>setFrame(i)}));
    });
    return ()=>mm.revert();
  },[reduce]);
  useEffect(()=>{ if(preview===null)return; const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setPreview(null); if(preview<100 && e.key==='ArrowRight')setPreview((preview+1)%frames.length); if(preview<100 && e.key==='ArrowLeft')setPreview((preview+frames.length-1)%frames.length)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close); },[preview]);
  return <div className="experience">
    <section className="v5-story" ref={story} id="experience-app"><div className="story-intro"><span>食鲜 App · 概念设计</span><h2>真实界面的<br/>滚动叙事</h2><p>界面直接取自提供的设计稿。滚动阅读，或点击右侧步骤切换。</p></div><div className="story-layout"><div className="story-sticky"><div className="story-phone"><motion.img key={frame} initial={reduce?false:{opacity:0}} animate={{opacity:1}} transition={{duration:.25}} src={`${base}/design/${frames[frame][1]}`} alt={`${frames[frame][0]}设计稿`}/></div><button onClick={()=>setPreview(frame)}>放大查看</button></div><div className="story-steps">{frames.slice(0,8).map(([name,,description],i)=><button className="story-step" key={name} aria-pressed={frame===i} onClick={()=>setFrame(i)}><span>{String(i+1).padStart(2,'0')}</span><h3>{name}</h3><p>{description}</p></button>)}</div></div><div className="v5-section"><h3>界面画廊与特殊状态</h3><div className="v5-gallery">{frames.map(([name,src],i)=><button key={src} onClick={()=>setPreview(i)}><img loading="lazy" src={`${base}/design/${src}`} alt={`${name}，点击放大`}/><span>{name}</span></button>)}</div></div></section>
    {preview!==null && <div className="v5-modal" onClick={()=>setPreview(null)}><div role="dialog" aria-modal="true" aria-label="设计稿放大预览" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setPreview(null)}>关闭预览</button>{preview<100 && <div className="modal-controls"><button onClick={()=>setPreview((preview+frames.length-1)%frames.length)}>上一张</button><span>{preview+1} / {frames.length}</span><button onClick={()=>setPreview((preview+1)%frames.length)}>下一张</button></div>}<img src={`${base}/design/${preview===100?'foundations.webp':preview===101?'components.webp':frames[preview][1]}`} alt={preview>=100?'设计规范原稿':`${frames[preview][0]}原始设计稿`}/></div></div>}
  </div>;
}

export function ReadingProgress() { const [progress,setProgress]=useState(0); useEffect(()=>{const update=()=>{const d=document.documentElement;setProgress(d.scrollHeight>d.clientHeight?d.scrollTop/(d.scrollHeight-d.clientHeight):0)};window.addEventListener('scroll',update,{passive:true});update();return()=>window.removeEventListener('scroll',update)},[]);return <div className="reading-progress" aria-hidden="true"><div style={{transform:`scaleX(${progress})`}}/></div> }
