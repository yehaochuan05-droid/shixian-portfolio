'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './v5.css';
import PrototypeDemo from './v12-demo';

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
  const [preview,setPreview]=useState<number|null>(null);
  const reduce = useReducedMotion();
  useEffect(()=>{ if(preview===null)return; const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setPreview(null); if(preview<100 && e.key==='ArrowRight')setPreview((preview+1)%frames.length); if(preview<100 && e.key==='ArrowLeft')setPreview((preview+frames.length-1)%frames.length)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close); },[preview]);
  return <div className="experience">
    <section className="v10-app" id="experience-app"><div className="v10-app-intro"><span>食鲜 App / Figma 概念设计</span><h2>每一屏，<br/>都为餐桌服务。</h2><p>从发现食材到准备烹饪，原始界面以四组任务展示。点击任意界面可查看原稿。</p></div><PrototypeDemo />{[[0,1,2],[3,4],[5],[6,7,8,9,10,11]].map((group,gi)=><div className={`v10-app-group group-${gi}`} key={gi}><div className="v10-group-copy"><span>{['01 / 开始发现','02 / 选择食材','03 / 一起下厨','04 / 状态与反馈'][gi]}</span><h3>{['从一餐开始','看见新鲜的选择','把做法留在手边','细节中的安心感'][gi]}</h3><p>{['品牌欢迎、引导与首页推荐。','食材分类与商品详情，展示概念中的选择路径。','菜谱详情将食材与制作步骤放在一起。','购物车、个人中心及加载、空状态、异常状态。'][gi]}</p></div><div className="v10-phones">{group.map(i=><button key={frames[i][1]} onClick={()=>setPreview(i)} aria-label={`放大查看${frames[i][0]}设计稿`}><span className="v12-phone-float"><motion.img layoutId={reduce ? undefined : `app-frame-${i}`} loading="lazy" src={`${base}/design/${frames[i][1]}`} alt={`食鲜 App ${frames[i][0]}原始设计稿`}/></span><span>{frames[i][0]}</span></button>)}</div></div>)}</section>
    <AnimatePresence>{preview!==null && <motion.div initial={reduce ? false : {opacity:0}} animate={{opacity:1}} exit={reduce ? undefined : {opacity:0}} className="v5-modal" onClick={()=>setPreview(null)}><div role="dialog" aria-modal="true" aria-label="设计稿放大预览" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setPreview(null)}>关闭预览</button>{preview<100 && <div className="modal-controls"><button onClick={()=>setPreview((preview+frames.length-1)%frames.length)}>上一张</button><span>{preview+1} / {frames.length}</span><button onClick={()=>setPreview((preview+1)%frames.length)}>下一张</button></div>}<motion.img key={preview} layoutId={reduce || preview>=100 ? undefined : `app-frame-${preview}`} drag={reduce || preview>=100 ? false : "x"} dragConstraints={{left:0,right:0}} dragElastic={0.18} onDragEnd={(_,info)=>{if(preview<100 && Math.abs(info.offset.x)>60)setPreview((preview+(info.offset.x<0?1:frames.length-1))%frames.length)}} src={`${base}/design/${preview===100?'foundations.webp':preview===101?'components.webp':frames[preview][1]}`} alt={preview>=100?'设计规范原稿':`${frames[preview][0]}原始设计稿`}/></div></motion.div>}</AnimatePresence>
  </div>;
}

export function ReadingProgress() { const [progress,setProgress]=useState(0); useEffect(()=>{const update=()=>{const d=document.documentElement;setProgress(d.scrollHeight>d.clientHeight?d.scrollTop/(d.scrollHeight-d.clientHeight):0)};window.addEventListener('scroll',update,{passive:true});update();return()=>window.removeEventListener('scroll',update)},[]);return <div className="reading-progress" aria-hidden="true"><div style={{transform:`scaleX(${progress})`}}/></div> }
