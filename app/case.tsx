'use client';
import {useState} from 'react';
import type {ReactNode} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import './case.css';
import UXAnalysis from './ux-analysis';
import V8Story from './v8';
const base=process.env.NODE_ENV==='production'?'/shixian-portfolio':'';
const appColors=[['品牌主色','#F27935'],['品牌强调','#E96024'],['浅橙背景','#FFF0E6'],['新鲜浅绿','#84B879'],['辅助浅绿','#EAF4E7'],['成功','#5F9D68'],['警告','#F5C95F'],['错误','#E45C50'],['主要文本','#26352A'],['次要文本','#748077'],['页面背景','#FAF8F3'],['分割线','#E9E7DF']];
const issues={P0:['移动端搜索入口','搜索无结果反馈','投票数据可信度'],P1:['排序选中状态','采买单与评论持久化','步骤完成状态','弹窗键盘可访问性'],P2:['图片资源性能','随机选菜的再次选择','菜谱独立分享地址']};
export default function CaseStudy({app}:{app:ReactNode}){
 const [copy,C]=useState(''),[qty,Q]=useState(1),[tag,T]=useState(false),[favorite,F]=useState(false),[query,U]=useState(''),[state,A]=useState<keyof typeof issues>('P0'),[device,D]=useState<'desktop'|'mobile'>('desktop'),[version,V]=useState(0);
 const reduced=useReducedMotion();
 return <div className="case-study">
 <section className="case-intro" id="case-overview"><div><span>项目定位</span><h2>一套设计语言，<br/>两种产品体验。</h2></div><div><p>食鲜 App 围绕食材、商品与菜谱展开，展示为概念设计；赣味收藏馆是已上线的江西美食网站，以地域文化和饮食决策为核心。</p><dl><div><dt>产品平台</dt><dd>移动端概念 / Web</dd></div><div><dt>语言</dt><dd>中文 · 韩文</dd></div></dl></div><div className="case-decisions"><h3>三条设计判断</h3><p><b>01</b> 首页优先给出推荐答案，帮助做出选择。</p><p><b>02</b> 以江西地域作为主要分类线索。</p><p><b>03</b> 中文承担主体，韩文作为辅助信息。</p></div></section>
 <V8Story />
 <UXAnalysis />
 <section className="case-tokens" id="case-tokens"><div><span>食鲜 App / 原稿规范</span><h2>产品色彩，<br/>为操作与食材服务。</h2><p>下列色值以 Figma 原稿为准，与作品集的森林绿展示色区分。案例 HTML 记载的主色、强调色与浅绿分别为 #F27533、#E86024、#84BB79，与原稿存在差异。点击色块复制。</p></div><div className="portfolio-palette"><span>作品集视觉色</span><div><i style={{background:"#143D32"}}/>深森林绿 #143D32</div><div><i style={{background:"#F5F0E5"}}/>奶油白 #F5F0E5</div><div><i style={{background:"#EB6A2C"}}/>暖橙 #EB6A2C</div></div><div className="token-grid">{appColors.map(([name,hex])=><button key={hex} onClick={async()=>{try{await navigator.clipboard.writeText(hex);C(`已复制 ${hex}`)}catch{C('复制失败，请手动记录色值')}}}><i style={{background:hex}}/><b>{name}</b><span>{hex}</span></button>)}</div><p aria-live="polite">{copy}</p><div className="token-type"><div><span>字号</span><p>32 主标题 / 22 模块标题 / 16 正文 / 12 辅助文字 / 24 价格</p></div><div><span>几何规范</span><p>圆角 8 / 12 / 20 / 胶囊；间距 4 / 8 / 12 / 16 / 20 / 24 / 32。</p></div><div><span>原始组件</span><p>案例记录 24 个原生组件：12 个基础控件、8 个业务组件、4 个状态与浮层。</p></div></div><details className="source-boards"><summary>查看原始设计规范与组件稿</summary><img loading="lazy" src={`${base}/design/foundations.webp`} alt="原始设计稿中的色彩、字体与间距规范"/><img loading="lazy" src={`${base}/design/components.webp`} alt="原始设计稿中的组件与状态"/></details><div className="case-lab"><h3>组件交互演示</h3><p>用于展示作品集内的交互状态，不连接真实商品或订单。</p><label>搜索食材 <input value={query} onChange={e=>U(e.target.value)} placeholder="输入食材名称"/></label><button onClick={()=>U('')}>清空</button><div className="lab-row"><span>数量</span><button aria-label="减少数量" onClick={()=>Q(Math.max(1,qty-1))}>−</button><output>{qty}</output><button aria-label="增加数量" onClick={()=>Q(qty+1)}>+</button><button aria-pressed={tag} onClick={()=>T(!tag)}>{tag?'已选标签':'选择标签'}</button><button aria-pressed={favorite} onClick={()=>F(!favorite)}>{favorite?'已收藏':'收藏'}</button></div></div></section>
 {app}
 <section className="case-web" id="case-web"><div className="case-web-header"><span>真实产品 / 赣味收藏馆</span><h2>江西烟火气，<br/>从屏幕走向餐桌。</h2><p>Web 端围绕地域风味、今日推荐与烹饪流程展开。以下截图为 2026-11-30 实际访问原站时记录的界面。</p><a href="https://97225667-cloud.github.io/yhc/" target="_blank" rel="noreferrer">体验真实网站 ↗</a></div><div className="case-web-tabs"><button aria-pressed={device==='desktop'} onClick={()=>D('desktop')}>桌面端</button><button aria-pressed={device==='mobile'} onClick={()=>D('mobile')}>移动端</button></div><motion.div key={device} initial={reduced?false:{opacity:0}} animate={{opacity:1}} className={`case-device ${device}`}><img src={`${base}/design/${device==='desktop'?'web-current-desktop.png':'web-current-mobile.png'}`} alt={`赣味收藏馆${device==='desktop'?'桌面':'移动'}端当前真实截图`}/></motion.div><div className="v10-web-steps"><div><span>01 / 随机入口</span><p>从首页随机选菜，直接进入一道菜谱。</p></div><div><span>02 / 菜谱详情</span><p>阅读步骤，查看预计时间并使用计时器。</p></div><img loading="lazy" src={`${base}/design/web-random-desktop.png`} alt="原站随机菜品详情、计时器和步骤实际截图"/></div><p className="case-caption">当前原站截图 · 2026-11-30</p></section>

 </div>
}
