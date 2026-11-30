'use client';

import { useEffect, useState } from 'react';
import { Experience, ReadingProgress } from './v5';
import CaseStudy from './case';
import VisualMotion from './v11-motion';

const originalSite = 'https://97225667-cloud.github.io/yhc/#menu-start';

const sections = [
  ['品牌总览', 'case-overview'], ['赣味探索', 'dice-lab'], ['UX体验', 'ux-flow'], ['设计语言', 'case-tokens'], ['产品界面', 'experience-app'], ['设计总结', 'summary']
];

function Phone({ className = '', variant = 'home' }: { className?: string; variant?: string }) {
  const base = process.env.NODE_ENV === 'production' ? '/shixian-portfolio' : '';
  return <div className={`phone real-phone ${className}`}><img src={`${base}/design/${variant === 'home' ? 'screen-0-2.png' : 'screen-1-2.png'}`} alt={variant === 'home' ? '食鲜 App 首页原始设计稿' : '食鲜 App 菜谱详情原始设计稿'} /></div>;
}

export default function Home() {
  const [active, setActive] = useState('case-overview');
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const handler = () => { const visible = sections.filter(([, id]) => { const el = document.getElementById(id); return el && el.getBoundingClientRect().top <= 180; }); if (visible.length) setActive(visible[visible.length - 1][1]); };
    window.addEventListener('scroll', handler, { passive: true }); return () => window.removeEventListener('scroll', handler);
  }, []);
  return <>
    <ReadingProgress />
    <VisualMotion />
    <header className="topbar">
      <a className="brand" href="#top"><span>食鲜</span><i>SHIXIAN / 2026</i></a>
      <nav className={menu ? 'nav open' : 'nav'}>{sections.map(([name, id]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={() => setMenu(false)}>{name}</a>)}</nav>
      <a className="site-link" href={originalSite} target="_blank" rel="noreferrer">访问原产品网站 <span>↗</span></a>
      <button className="menu-button" aria-label="打开章节菜单" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
    </header>
    <main id="top">
      <section className="hero" id="overview">
        <div className="hero-copy" data-enter>
          <p className="eyebrow">美食生活数字化体验 / 作品集</p>
          <h1><span className="hero-brand" aria-label="食鲜"><span aria-hidden="true">食</span><span aria-hidden="true">鲜</span></span><span className="hero-subtitle">一骰赣味，<br/>食遇江西。</span></h1>
          <p className="hero-note">食鲜 · 美食生活数字化体验设计<br/>让每一次随机，都成为一次地方美食的探索。</p>
          <div className="hero-actions"><a href="#dice-lab">试试随机选菜</a><a href="#case-overview" className="text-action">查看设计过程 ↗</a></div>
        </div>
        <div className="hero-visual" aria-label="食鲜移动端原始设计展示"><img className="hero-food" src={`${process.env.NODE_ENV === 'production' ? '/shixian-portfolio' : ''}/design/dish-1.jpg`} alt="宁都三杯鸡，原站菜品图片"/><Phone className="poster-back" variant="detail"/><Phone className="hero-phone"/><div className="hero-dice" aria-hidden="true"><i/><i/><i/><i/><i/></div><div className="poster-copy">发现食材<br/>探索菜谱<br/>记录日常</div></div>
        <div className="hero-foot"><span>项目类型 / 个人 UI/UX 作品集</span><span>视觉方向 / 深森林绿 · 奶油白 · 暖橙</span></div>
      </section>

      <CaseStudy app={<Experience />} />
      <section className="summary" id="summary"><p className="eyebrow">项目总结</p><h2>让赣菜被发现，<br/>让选择更轻松。</h2><p>以江西风味组织内容，以随机推荐打开探索入口。下一步通过真实任务验证入口发现、地域理解与菜谱完成体验。</p><a href={originalSite} target="_blank" rel="noreferrer">查看原产品体验 ↗</a></section>
    </main>
    <a className="back-to-top" href="#top" aria-label="返回顶部">↑</a>
    <footer><span>食鲜 · 美食生活数字化体验设计</span><span>© 2026　UI/UX Portfolio</span></footer>
  </>;
}
