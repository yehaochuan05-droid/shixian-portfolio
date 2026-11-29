'use client';

import { useEffect, useState } from 'react';

const originalSite = 'https://97225667-cloud.github.io/yhc/#menu-start';

const sections = [
  ['概述', 'overview'], ['目标', 'goals'], ['架构', 'architecture'], ['流程', 'journey'], ['视觉', 'visual'], ['系统', 'system'], ['界面', 'screens'], ['交互', 'motion'], ['总结', 'summary']
];

function Phone({ className = '', variant = 'home' }: { className?: string; variant?: string }) {
  const base = process.env.NODE_ENV === 'production' ? '/shixian-portfolio' : '';
  return <div className={`phone real-phone ${className}`}><img src={`${base}/design/${variant === 'home' ? 'screen-0-2.png' : 'screen-1-2.png'}`} alt={variant === 'home' ? '食鲜 App 首页原始设计稿' : '食鲜 App 菜谱详情原始设计稿'} /></div>;
}

export default function Home() {
  const [active, setActive] = useState('overview');
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const handler = () => { const closest = sections.find(([, id]) => { const el = document.getElementById(id); return el && el.getBoundingClientRect().top > -220 && el.getBoundingClientRect().top < 260; }); if (closest) setActive(closest[1]); };
    window.addEventListener('scroll', handler, { passive: true }); return () => window.removeEventListener('scroll', handler);
  }, []);
  return <>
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
          <h1><span className="hero-brand">食鲜</span><span className="hero-subtitle">美食生活<br/>数字化体验设计</span></h1>
          <p className="hero-note">面向赣味美食爱好者的食谱发现、烹饪指引与采买清单体验。以真实产品功能为基础，重构一套温暖、清晰、可延展的数字界面语言。</p>
          <div className="hero-actions"><a href="#goals">查看设计过程</a><a href={originalSite} target="_blank" rel="noreferrer" className="text-action">打开原网站 ↗</a></div>
        </div>
        <div className="hero-visual" aria-label="食鲜移动端原始设计展示"><Phone className="poster-back" variant="detail"/><Phone className="hero-phone"/><div className="poster-copy">发现食材<br/>探索菜谱<br/>记录日常</div></div>
        <div className="hero-foot"><span>项目类型 / 个人 UI/UX 作品集</span><span>视觉方向 / 深森林绿 · 奶油白 · 暖橙</span></div>
      </section>

      <section className="split intro" id="goals"><div><p className="eyebrow">项目概述</p><h2>为美食发现与烹饪<br/>设计完整体验</h2></div><div className="intro-body"><p>原产品围绕江西菜谱、地域分类、投票与采买清单展开。移动端界面为基于原始设计稿的概念设计，Web 展示为已上线的真实产品。</p><div className="fact-grid"><div><b>发现</b><span>地域与菜谱浏览</span></div><div><b>烹饪</b><span>食材与步骤说明</span></div><div><b>采买</b><span>食材清单管理</span></div></div></div></section>

      <section className="architecture" id="architecture"><div className="section-head"><p className="eyebrow">02 / 产品架构</p><h2>从一顿饭开始的<br/>内容服务闭环</h2></div><div className="arch-map"><div className="arch-center"><span>食鲜</span><small>美食生活服务</small></div><div className="arch-node n1"><b>发现</b><span>地域 · 时令 · 口味</span></div><div className="arch-node n2"><b>菜谱</b><span>食材 · 步骤 · 计时</span></div><div className="arch-node n3"><b>清单</b><span>归集 · 编辑 · 购买</span></div><div className="arch-node n4"><b>社区</b><span>收藏 · 投票 · 分享</span></div><svg viewBox="0 0 900 420" aria-hidden="true"><path d="M450 210 L200 100 M450 210 L700 100 M450 210 L200 330 M450 210 L700 330"/></svg></div></section>

      <section className="journey" id="journey"><div className="section-head"><p className="eyebrow">03 / 用户体验流程</p><h2>从灵感到餐桌，<br/>每一步都被看见</h2></div><div className="journey-line"><div><i>01</i><b>发现食物</b><p>用地域、场景与口味缩小选择范围。</p></div><div><i>02</i><b>理解菜谱</b><p>把材料、时长、难度放到第一眼。</p></div><div><i>03</i><b>开始烹饪</b><p>按步骤推进，让复杂信息留在恰当位置。</p></div><div><i>04</i><b>沉淀偏好</b><p>收藏与清单，为下一顿饭留下线索。</p></div></div></section>

      <section className="visual" id="visual"><div className="section-head"><p className="eyebrow">品牌视觉</p><h2>色彩与字体系统</h2></div><div className="visual-grid"><div className="swatch forest"><b>深森林绿</b><span>#143D32</span></div><div className="swatch cream"><b>奶油白</b><span>#F5F0E5</span></div><div className="swatch orange"><b>暖橙色</b><span>#EB6A2C</span></div><div className="type-card"><span>品牌字形</span><strong>食鲜</strong><p>中文标题与正文采用不同字重和字形，建立清晰的阅读层级。</p></div></div></section>

      <section className="system" id="system"><div className="system-text"><p className="eyebrow">05 / 设计系统</p><h2>把复杂功能<br/>收进一套规则</h2><p>以 8pt 间距体系组织内容；圆角、色彩、标签与状态保持克制，让食物始终是画面的主角。</p><div className="system-tokens"><span>8</span><span>16</span><span>24</span><span>32</span><span>48</span></div></div><div className="component-board"><div className="comp-head"><b>组件库 / 食鲜 v1.0</b><i>● 已发布</i></div><div className="comp-row"><span>按钮</span><button>加入清单</button><button className="secondary">查看食谱</button></div><div className="comp-row"><span>标签</span><em>快手菜</em><em className="orange-tag">今日推荐</em></div><div className="comp-row"><span>卡片</span><div className="tiny-card"><div></div><b>南昌拌粉</b><small>15 分钟</small></div></div></div></section>

      <section className="source-system"><div><p>原始设计稿 / 基础规范与组件</p><h2>设计系统，<br/>从细节建立秩序。</h2><p>色彩、字体、间距与组件状态共同构成一致的产品语言。以下内容直接取自原始设计稿。</p></div><img src={`${process.env.NODE_ENV === 'production' ? '/shixian-portfolio' : ''}/design/foundations.webp`} alt="食鲜设计稿中的色彩、字体和间距规范"/><img src={`${process.env.NODE_ENV === 'production' ? '/shixian-portfolio' : ''}/design/components.webp`} alt="食鲜设计稿中的按钮、卡片、导航和组件状态"/></section>

      <section className="screens" id="screens"><div className="screens-title"><p className="eyebrow">概念设计 / 原始设计稿</p><h2>把一顿饭的<br/>选择变轻一些</h2><p>以下界面直接裁切自提供的 Frame 2 设计稿，展示食鲜 App 的概念设计。</p></div><div className="phone-stage"><Phone className="phone-back" variant="detail"/><Phone className="phone-front"/><div className="stage-label a">发现当下的<br/>一口鲜味</div><div className="stage-label b">从食材到步骤<br/>清晰可循</div></div></section>

      <section className="real-gallery"><div className="gallery-heading"><span>食鲜 App / 概念设计</span><h2>从发现到下厨，<br/>每一屏都有来处。</h2><p>首页、分类、商品、菜谱、购物车与个人中心，均来自原始 Figma 设计稿。</p></div><div className="gallery-rail">{['screen-0-0','screen-0-1','screen-0-2','screen-1-0','screen-1-1','screen-1-2','screen-2-0','screen-2-1'].map((name,i)=><div className="gallery-device" key={name}><img src={`${process.env.NODE_ENV === 'production' ? '/shixian-portfolio' : ''}/design/${name}.png`} alt={`食鲜概念界面 ${i+1}`} /></div>)}</div></section>

      <section className="web-showcase"><div className="web-copy"><p className="eyebrow">真实上线 / 江西美食网站</p><h2>真实的赣味，<br/>真实的产品。</h2><p>原江西美食网站的真实界面：从地域分类与菜谱浏览，到烹饪步骤和采买清单。</p><a href={originalSite} target="_blank" rel="noreferrer">访问原产品网站 ↗</a></div><div className="browser live-browser"><div className="browser-bar"><i></i><i></i><i></i><span>江西美食 · 线上产品</span></div><img src={`${process.env.NODE_ENV === 'production' ? '/shixian-portfolio' : ''}/design/original-web.png`} alt="江西美食网站真实页面截图" /></div></section>

      <section className="motion" id="motion"><div className="motion-card"><p className="eyebrow">核心交互</p><h2>操作反馈与<br/>信息层级</h2><p>悬停反馈帮助识别可操作内容；清晰的步骤和食材信息帮助用户理解菜谱。下方按钮展示交互反馈，不会修改原站数据。</p><div className="motion-demo"><span>交互演示</span><button onClick={(e) => { e.currentTarget.textContent = '已加入 ✓'; setTimeout(() => e.currentTarget.textContent = '加入采买清单', 1500) }}>加入采买清单</button></div></div></section>

      <section className="summary" id="summary"><p className="eyebrow">项目总结</p><h2>从菜谱浏览到<br/>烹饪与采买</h2><p>本项目整理了原产品的内容与功能，并以移动端概念设计探索更清晰的食材、菜谱和清单体验。后续设计需要结合真实使用反馈继续验证。</p><a href={originalSite} target="_blank" rel="noreferrer">查看原产品体验 ↗</a></section>
    </main>
    <footer><span>食鲜 · 美食生活数字化体验设计</span><span>© 2026　UI/UX Portfolio</span></footer>
  </>;
}
