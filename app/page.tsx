'use client';

import { useEffect, useState } from 'react';

const originalSite = 'https://97225667-cloud.github.io/yhc/#menu-start';

const sections = [
  ['概述', 'overview'], ['目标', 'goals'], ['架构', 'architecture'], ['流程', 'journey'], ['视觉', 'visual'], ['系统', 'system'], ['界面', 'screens'], ['交互', 'motion'], ['总结', 'summary']
];

function Phone({ className = '', variant = 'home' }: { className?: string; variant?: string }) {
  const [saved, setSaved] = useState(false);
  return <div className={`phone ${className}`}>
    <div className="phone-top"><span>9:41</span><i></i><span>● ◔</span></div>
    {variant === 'home' ? <>
      <div className="app-head"><span className="app-mark">食鲜</span><button aria-label="打开购物袋" onClick={() => setSaved(!saved)}>{saved ? '✓' : '♧'}</button></div>
      <div className="app-hello"><small>早上好，今天想吃点什么？</small><h3>一桌鲜味，<em>不必将就</em></h3></div>
      <div className="search">⌕　搜一搜：拌粉、瓦罐汤、辣椒炒肉</div>
      <div className="food-photo dish-one"><span>本周推荐</span><strong>南昌拌粉</strong><b>15 分钟上桌</b></div>
      <div className="chips"><b>热门</b><span>早餐</span><span>快手菜</span><span>赣味</span></div>
      <div className="mini-cards"><div className="mini dish-two">瓦罐汤</div><div className="mini dish-three">三杯鸡</div></div>
      <nav className="app-nav"><span>⌂<b>首页</b></span><span>◈<b>发现</b></span><span>◌<b>清单</b></span><span>☺<b>我的</b></span></nav>
    </> : <>
      <div className="detail-photo dish-four"><button aria-label="返回">‹</button><button aria-label="收藏">♡</button></div>
      <div className="recipe"><small>赣味 · 家常菜</small><h3>宁都三杯鸡</h3><p>米酒、酱油与芝麻油，三杯成一味。</p><div className="recipe-data"><span>45 分钟</span><span>难度 · 中等</span><span>🌶 轻辣</span></div><h4>准备食材</h4><ul><li>宁都三黄鸡</li><li>农家米酒</li><li>紫苏与姜片</li></ul><button onClick={() => alert('已加入采买清单')}>加入采买清单</button></div>
    </>}
  </div>;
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
          <p className="eyebrow">UI/UX CASE STUDY　—　移动端 & Web 端</p>
          <h1>食鲜<br/><em>美食生活</em><br/>数字化体验设计</h1>
          <p className="hero-note">面向赣味美食爱好者的食谱发现、烹饪指引与采买清单体验。以真实产品功能为基础，重构一套温暖、清晰、可延展的数字界面语言。</p>
          <div className="hero-actions"><a href="#goals">查看设计过程</a><a href={originalSite} target="_blank" rel="noreferrer" className="text-action">打开原网站 ↗</a></div>
        </div>
        <div className="hero-visual" aria-label="食鲜移动端首页设计展示"><div className="leaf leaf-a">✦</div><div className="leaf leaf-b">●</div><Phone className="hero-phone"/><div className="hero-orbit">SHIXIAN&nbsp; · &nbsp;FOOD IS A DAILY RITUAL&nbsp; · &nbsp;</div></div>
        <div className="hero-foot"><span>项目类型 / 个人 UI/UX 作品集</span><span>视觉方向 / 深森林绿 · 奶油白 · 暖橙</span></div>
      </section>

      <section className="split intro" id="goals"><div><p className="eyebrow">01 / 项目概述</p><h2>让地方风味<br/>有一条更近的路</h2></div><div className="intro-body"><p>原产品以丰富的江西美食内容、菜谱详情、互动投票与采买清单为核心。本次设计聚焦内容的层次、从“看见”到“下厨”的连续操作，以及跨端体验的一致性。</p><div className="fact-grid"><div><b>发现</b><span>地方菜谱与日常灵感</span></div><div><b>烹饪</b><span>清晰的步骤与时间提示</span></div><div><b>采买</b><span>食材一键汇入清单</span></div></div></div></section>

      <section className="architecture" id="architecture"><div className="section-head"><p className="eyebrow">02 / 产品架构</p><h2>从一顿饭开始的<br/>内容服务闭环</h2></div><div className="arch-map"><div className="arch-center"><span>食鲜</span><small>美食生活服务</small></div><div className="arch-node n1"><b>发现</b><span>地域 · 时令 · 口味</span></div><div className="arch-node n2"><b>菜谱</b><span>食材 · 步骤 · 计时</span></div><div className="arch-node n3"><b>清单</b><span>归集 · 编辑 · 购买</span></div><div className="arch-node n4"><b>社区</b><span>收藏 · 投票 · 分享</span></div><svg viewBox="0 0 900 420" aria-hidden="true"><path d="M450 210 L200 100 M450 210 L700 100 M450 210 L200 330 M450 210 L700 330"/></svg></div></section>

      <section className="journey" id="journey"><div className="section-head"><p className="eyebrow">03 / 用户体验流程</p><h2>从灵感到餐桌，<br/>每一步都被看见</h2></div><div className="journey-line"><div><i>01</i><b>发现食物</b><p>用地域、场景与口味缩小选择范围。</p></div><div><i>02</i><b>理解菜谱</b><p>把材料、时长、难度放到第一眼。</p></div><div><i>03</i><b>开始烹饪</b><p>按步骤推进，让复杂信息留在恰当位置。</p></div><div><i>04</i><b>沉淀偏好</b><p>收藏与清单，为下一顿饭留下线索。</p></div></div></section>

      <section className="visual" id="visual"><div className="section-head"><p className="eyebrow">04 / 品牌视觉</p><h2>森林里的火，<br/>餐桌上的光</h2></div><div className="visual-grid"><div className="swatch forest"><b>深森林绿</b><span>#143D32</span></div><div className="swatch cream"><b>奶油白</b><span>#F5F0E5</span></div><div className="swatch orange"><b>暖橙色</b><span>#EB6A2C</span></div><div className="type-card"><span>品牌字形</span><strong>食鲜</strong><p>宋体的温度与无衬线的秩序共同构成品牌的日常感。</p></div></div></section>

      <section className="system" id="system"><div className="system-text"><p className="eyebrow">05 / 设计系统</p><h2>把复杂功能<br/>收进一套规则</h2><p>以 8pt 间距体系组织内容；圆角、色彩、标签与状态保持克制，让食物始终是画面的主角。</p><div className="system-tokens"><span>8</span><span>16</span><span>24</span><span>32</span><span>48</span></div></div><div className="component-board"><div className="comp-head"><b>组件库 / 食鲜 v1.0</b><i>● 已发布</i></div><div className="comp-row"><span>按钮</span><button>加入清单</button><button className="secondary">查看食谱</button></div><div className="comp-row"><span>标签</span><em>快手菜</em><em className="orange-tag">今日推荐</em></div><div className="comp-row"><span>卡片</span><div className="tiny-card"><div></div><b>南昌拌粉</b><small>15 分钟</small></div></div></div></section>

      <section className="screens" id="screens"><div className="screens-title"><p className="eyebrow">06 / APP 界面展示</p><h2>把一顿饭的<br/>选择变轻一些</h2><p>首页以场景化推荐建立入口；菜谱详情把行动需要的信息前置；底部导航保持低干扰、易抵达。</p></div><div className="phone-stage"><Phone className="phone-back" variant="detail"/><Phone className="phone-front"/><div className="stage-label a">发现当下的<br/>一口鲜味</div><div className="stage-label b">从食材到步骤<br/>清晰可循</div></div></section>

      <section className="web-showcase"><div className="web-copy"><p className="eyebrow">07 / WEB 界面展示</p><h2>内容密度更高，<br/>但不让人疲惫</h2><p>Web 端承接搜索、榜单与菜谱浏览等更具探索性的任务。信息分区、筛选与卡片尺寸均以可阅读性为优先。</p><a href={originalSite} target="_blank" rel="noreferrer">访问原产品网站 ↗</a></div><div className="browser"><div className="browser-bar"><i></i><i></i><i></i><span>shixian.food / discovery</span></div><div className="web-app"><aside><b>食鲜</b><a className="selected">首页</a><a>热门菜谱</a><a>我的清单</a><a>关于食鲜</a></aside><div className="web-main"><div className="web-welcome"><small>中午好，叶川</small><h3>今天吃点鲜的</h3><div>搜一搜你想吃的菜</div></div><div className="web-cards"><article className="card-img c1"><b>赣南小炒鱼</b><span>家常 · 30 分钟</span></article><article className="card-img c2"><b>瓦罐煨汤</b><span>早餐 · 45 分钟</span></article><article className="card-img c3"><b>辣椒炒肉</b><span>快手 · 20 分钟</span></article></div></div></div></div></section>

      <section className="motion" id="motion"><div className="motion-card"><p className="eyebrow">08 / 核心交互</p><h2>不是装饰，<br/>而是给出反馈</h2><p>食谱卡片在悬停时放大图像；采买按钮即时反馈；移动端通过轻微层级位移提示内容切换。动效服务于确认、聚焦与连续操作。</p><div className="motion-demo"><span>菜谱卡片</span><button onClick={(e) => { e.currentTarget.textContent = '已加入 ✓'; setTimeout(() => e.currentTarget.textContent = '加入采买清单', 1500) }}>加入采买清单</button></div></div></section>

      <section className="summary" id="summary"><p className="eyebrow">09 / 项目总结</p><h2>食鲜不是一个<br/>只展示菜谱的界面。</h2><p>它把地方美食的发现、理解与实践放进同一条更自然的体验路径。下一步可围绕真实内容运营数据继续验证信息排序和个性化推荐策略。</p><a href={originalSite} target="_blank" rel="noreferrer">查看原产品体验 ↗</a></section>
    </main>
    <footer><span>食鲜 · 美食生活数字化体验设计</span><span>© 2026　UI/UX Portfolio</span></footer>
  </>;
}
