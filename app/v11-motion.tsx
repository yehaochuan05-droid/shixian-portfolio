'use client';
import {useEffect,useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

export default function VisualMotion(){
 const [paused,setPaused]=useState(false);
 useEffect(()=>{document.documentElement.classList.toggle("v12-paused",paused);return()=>document.documentElement.classList.remove("v12-paused")},[paused]);
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add('(min-width: 769px) and (prefers-reduced-motion: no-preference)',()=>{
   gsap.from('.hero-brand > span',{y:35,rotation:-3,duration:.85,stagger:.12,ease:'power3.out'});
   gsap.from('.hero-subtitle',{y:24,duration:.75,delay:.12,ease:'power3.out'});
   gsap.from('.hero-visual .real-phone',{y:35,rotation:2,duration:.9,stagger:.15,ease:'power3.out'});
   gsap.to('.hero-food',{yPercent:-7,scale:1.04,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
   gsap.to('.v8-culture-heading h2',{x:20,ease:'none',scrollTrigger:{trigger:'.v8-culture',start:'top bottom',end:'bottom top',scrub:true}});
   gsap.from('.v8-dual-grid > div:not(.v8-cross)',{y:25,duration:.7,stagger:.12,ease:'power2.out',scrollTrigger:{trigger:'.v8-dual-grid',start:'top 88%',once:true}});
   gsap.utils.toArray<HTMLElement>('.v10-app-group .v10-phones').forEach(group=>{gsap.fromTo(group,{rotationY:-4,scale:.985},{rotationY:0,scale:1,ease:'none',scrollTrigger:{trigger:group,start:'top bottom',end:'center center',scrub:true}})});
   gsap.from('.ux-wire-frames figure',{y:24,duration:.6,stagger:.08,ease:'power2.out',scrollTrigger:{trigger:'.ux-wire-frames',start:'top 90%',once:true}});
  });
  const areas=document.querySelectorAll(".hero,.v10-app,.v8-dice,.v8-culture");
  const activity=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle("v12-active",entry.isIntersecting)),{threshold:.05});areas.forEach(el=>activity.observe(el));
  const onVisibility=()=>document.documentElement.classList.toggle("v12-background",document.hidden);document.addEventListener("visibilitychange",onVisibility);
  const flow=document.querySelector(".flow-shell");
  const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add("flow-visible");observer.unobserve(entry.target)}},{threshold:.15});
  if(flow)observer.observe(flow);
  return ()=>{observer.disconnect();activity.disconnect();document.removeEventListener("visibilitychange",onVisibility);document.documentElement.classList.remove("v12-background");mm.revert()};
 },[]);
 return <button className="v12-pause" onClick={()=>setPaused(v=>!v)} aria-pressed={paused}>{paused?"播放动态":"暂停动态"}</button>;
}
