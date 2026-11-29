'use client';

import { useEffect, useState } from 'react';
import { Experience, ReadingProgress } from './v5';
import CaseStudy from './case';

const originalSite = 'https://97225667-cloud.github.io/yhc/#menu-start';

const sections = [
  ['概述', 'case-overview'], ['体验', 'case-journey'], ['系统', 'case-tokens'], ['界面', 'experience-app'], ['赣味', 'case-web'], ['复盘', 'case-reflection'], ['总结', 'summary']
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
    <header className="topbar">
      <a className="brand" href="#top"><span>食鲜</span><i>SHIXIAN / 2026</i></a>
      <nav className={menu ? 'nav open' : 'nav'}>{sections.slice(0, 7).map(([name, id]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={() => setMenu(false)}>{name}</a>)}</nav>
      <a className="site-link" href={originalSite} target="_blank" rel="noreferrer">访问原产品网站 <span>↗</span></a>
      <button className="menu-button" aria-label="打开章节菜单" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
    </header>
    <main id="top">
      <section className="hero" id="overview">
        <div className="hero-copy" data-enter>
          <p className="eyebrow">美食生活数字化体验 / 作品集</p>
          <h1><span className="hero-brand" aria-label="食鲜"><span aria-hidden="true">食</span><span aria-hidden="true">鲜</span></span><span className="hero-subtitle">美食生活<br/>数字化体验设计</span></h1>
          <p className="hero-note">面向赣味美食爱好者的食谱发现、烹饪指引与采买清单体验。以真实产品功能为基础，重构一套温暖、清晰、可延展的数字界面语言。</p>
          <div className="hero-actions"><a href="#case-overview">查看设计过程</a><a href={originalSite} target="_blank" rel="noreferrer" className="text-action">打开原网站 ↗</a></div>
        </div>
        <div className="hero-visual" aria-label="食鲜移动端原始设计展示"><Phone className="poster-back" variant="detail"/><Phone className="hero-phone"/><div className="poster-copy">发现食材<br/>探索菜谱<br/>记录日常</div></div>
        <div className="hero-foot"><span>项目类型 / 个人 UI/UX 作品集</span><span>视觉方向 / 深森林绿 · 奶油白 · 暖橙</span></div>
      </section>

      <CaseStudy app={<Experience />} />
      <section className="summary" id="summary"><p className="eyebrow">项目总结</p><h2>从菜谱浏览到<br/>烹饪与采买</h2><p>本项目整理了原产品的内容与功能，并以移动端概念设计探索更清晰的食材、菜谱和清单体验。后续设计需要结合真实使用反馈继续验证。</p><a href={originalSite} target="_blank" rel="noreferrer">查看原产品体验 ↗</a></section>
    </main>
    <footer><span>食鲜 · 美食生活数字化体验设计</span><span>© 2026　UI/UX Portfolio</span></footer>
  </>;
}
