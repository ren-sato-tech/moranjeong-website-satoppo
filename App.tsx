import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { newsPosts, type NewsPost } from './news-data';
import { deleteNewsPost, fetchNewsPosts, newsBackendConfigured, saveNewsPost, verifyNewsAdmin } from './news-service';

const A = './assets/';
const art = { hero:'be411.png', mediaHero:'hero-media-shattered-memories.webp', aboutHero:'hero-about-bird-garden.webp', contactHero:'hero-contact-writing-letter.webp', newsHero:'news-hero-blue-bird.png', newsPageHero:'news-detail-duyeonang.png', gameHero:'game-hero-gates.png', garden:'b95a0.png', dream:'f0bf1.png', story:'story-dream.jpg', reality:'dd105.png', man:'930cc.png', woman:'87131.png', couple:'92368.png', original:'274ca.png', film:'videos/teaser-poster-title-51s.jpg', rabbit:'e8bb8.png', demo:'c7890.png' };
const pages = [{id:'home',label:'HOME',kr:'처음으로',glyph:'序'}, {id:'news',label:'NEWS',kr:'소식',glyph:'報'}, {id:'game',label:'GAME',kr:'게임 소개',glyph:'夢'}, {id:'media',label:'MEDIA',kr:'정원의 기억',glyph:'映'}, {id:'about',label:'ABOUT US',kr:'작품 소개',glyph:'緣'}, {id:'contact',label:'CONTACT',kr:'문의',glyph:'信'}];
// The HOME chapter explorer uses each destination's own hero image, in navigation order.
const homeExploreCards = [
 {id:'news',label:'NEWS',kr:'소식',image:art.newsHero},
 {id:'game',label:'GAME',kr:'게임 소개',image:art.gameHero},
 {id:'media',label:'MEDIA',kr:'정원의 기억',image:art.mediaHero},
 {id:'about',label:'ABOUT US',kr:'작품 소개',image:art.aboutHero},
 {id:'contact',label:'CONTACT',kr:'문의',image:art.contactHero},
];
const button = 'inline-flex min-h-12 items-center justify-center gap-8 border border-[#c9ac7b]/70 px-7 py-3 text-sm tracking-widest transition-colors hover:bg-[#d9c39c] hover:text-[#171a1b]';
const wrap = 'mx-auto w-[86%] max-w-7xl';
function Picture({name,alt,className=''}:{name:string;alt:string;className?:string}) { const [error,setError]=useState(false); return error ? <div className={`${className} flex items-center justify-center bg-[#1c2630] text-[#dbc9ab]`}>{alt}</div> : <img src={A+name} alt={alt} className={className} onError={()=>setError(true)}/>; }
function Kicker({children}:{children:ReactNode}) {const numbered=typeof children==='string' && /^\d{2}$/.test(children);return <p className={numbered?'chapter-number mb-5':'mb-5 text-sm tracking-[.25em] text-[#c8ad80]'}>{children}</p>}
function Heading({eyebrow,children}:{eyebrow:string;children:ReactNode}) {return <div className="mb-12"><Kicker>{eyebrow}</Kicker><h2 className="font-serif text-3xl leading-relaxed tracking-wide md:text-5xl">{children}</h2></div>}
function LinkButton({href,children,solid=false}:{href:string;children:ReactNode;solid?:boolean}) {return <a href={href} className={`${button} ${solid?'bg-[#d7c29b] text-[#1d2222]':'text-[#e7d9bf]'}`}>{children}<span aria-hidden>↗</span></a>}

/** Site-wide social links stay at the lower-left, clear of the page title and Mongmong chat. */
function ShareLinks(){
 const [notice,setNotice]=useState('');
 const homeUrl=new URL('index.html',window.location.href).href;
 const title='모란정: 두 개의 꿈';
 const shareUrl=encodeURIComponent(homeUrl);
 const shareTitle=encodeURIComponent(title);
 const copyAddress=()=>{
  if(!navigator.clipboard?.writeText){setNotice('주소 표시줄에서 링크를 복사해 주세요.');return;}
  void navigator.clipboard.writeText(homeUrl).then(()=>setNotice('홈페이지 링크를 복사했어요.'),()=>setNotice('주소 표시줄에서 링크를 복사해 주세요.'));
 };
 const instagram=()=>{
  // Instagram does not offer a public web URL-share endpoint. Open it and copy the page link for manual use.
  window.open('https://www.instagram.com/','_blank','noopener,noreferrer');
  copyAddress();
 };
 return <nav className="site-share" aria-label="홈페이지 공유">
  <span className="site-share-caption" aria-hidden="true">SHARE</span>
  <a className="site-share-icon" aria-label="Facebook에 공유" title="Facebook에 공유" href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer">
   <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M13.7 21v-8.2h2.8l.42-3.24H13.7V7.5c0-.94.26-1.58 1.61-1.58H17V3.02C16.7 3.01 15.78 3 14.7 3 12.44 3 10.9 4.38 10.9 6.91v2.65H8.4v3.24h2.5V21h2.8Z"/></svg>
  </a>
  <button type="button" className="site-share-icon" aria-label="Instagram 열고 링크 복사" title="Instagram 열기 · 공유 주소 복사" onClick={instagram}>
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>
  </button>
  <a className="site-share-icon" aria-label="X에 공유" title="X에 공유" href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`} target="_blank" rel="noopener noreferrer">
   <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.44L5.54 22H2.41l7.25-8.32L1.93 2h6.41l4.42 6.75L18.9 2Zm-1.1 18h1.73L7.4 3.9H5.55L17.8 20Z"/></svg>
  </a>
  <a className="site-share-icon" aria-label="이메일로 공유" title="이메일로 공유" href={`mailto:?subject=${shareTitle}&body=${encodeURIComponent(homeUrl)}`}>
   <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
  </a>
  <button type="button" className="site-share-icon" aria-label="홈페이지 링크 복사" title="링크 복사" onClick={copyAddress}>
   <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.2.4l2-2a5 5 0 0 0-7.1-7.1l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.2-.4l-2 2a5 5 0 1 0 7.1 7.1l1.2-1.2"/></svg>
  </button>
  {notice&&<span className="site-share-notice" role="status">{notice}</span>}
 </nav>;
}

function Ornament(){return <div aria-hidden className="my-7 flex items-center justify-center gap-4 text-[#c5aa7a]"><span className="h-px w-16 bg-linear-to-r from-transparent to-[#b39768]"/>◇<span className="h-px w-16 bg-linear-to-l from-transparent to-[#b39768]"/></div>}

function Story({full=false}:{full?:boolean}) {return <section id="story" className={`${wrap} grid items-center gap-14 py-24 md:grid-cols-2 md:gap-24 md:py-36`}>
 <div className={`relative mx-auto w-full ${full?'max-w-[430px]':''}`}><Picture name={full ? 'two-worlds-story.webp' : art.story} alt={full ? '달빛 아래 같은 정원에서 서로 다른 세계에 있는 유몽매와 두여낭' : '꽃이 가득한 정원의 툇마루에서 두여낭과 유몽매가 행복하게 이야기하는 장면'} className={`w-full ${full?'aspect-[9/16] bg-[#11171f] object-cover':'aspect-[4/5] object-cover'}`}/>{!full&&<span className="absolute -right-5 top-8 border border-[#b19a75] bg-[#1c2630] px-4 py-6 font-calligraphy text-2xl text-[#d9c7a8] [writing-mode:vertical-rl]">夢中之緣</span>}<div className="pointer-events-none absolute inset-3 border border-[#e8cfaa]/40"/></div>
 <div><Heading eyebrow={full ? "01" : "02"}>{full?<>우리는 같은 곳에 있지만,<br/><span className="text-[#c4ab80]">서로를 볼 수 없다.</span></>:<>꿈에서 만난 인연은<br/>두 세계를 가로지른다.</>}</Heading>
 <div className="space-y-6 text-base leading-9 text-[#c4c8cd]">{full?<><p>꿈속의 정원에서 봄날에 만난 두여낭과 유몽매. 짧은 만남 이후 두 사람은 서로를 잊지 못한다.</p><p>어느 날, 다시 익숙한 정원에서 눈을 뜬 두여낭. 그곳에는 꽃이 가득하지만 사람의 흔적은 없다. 같은 시각, 유몽매는 색을 잃고 낡아버린 정원으로 들어선다.</p><p>같은 장소, 다른 세계. 두 사람은 서로를 찾기 위해 정원에 숨겨진 수수께끼를 풀기 시작한다.</p></>:<><p>봄날의 정원, 꿈속에서 만난 두 사람.<br/>눈을 뜬 순간 두여낭과 유몽매는 같은 공간에 있지만 서로 다른 풍경을 마주한다.</p><p>한 사람의 정원에는 꽃이 가득하고, 다른 사람의 정원에서는 모든 색이 사라졌다. 서로 보이지 않는 두 사람은 각자의 세계에 남겨진 단서로 길을 열어야 한다.</p></>}</div>
 {full?<blockquote className="mt-9 border-l border-[#bfa77e] pl-6 font-serif text-xl text-[#d7c4a5]">“당신의 세계에서 나를 찾아줘.”</blockquote>:<a className="mt-9 inline-flex min-h-11 items-center gap-14 border-b border-[#a98e66] text-sm text-[#ddc7a1]" href="game.html#story">STORY 자세히 보기 <span>↗</span></a>}</div>
 </section>}
function ScrollWorlds() {
  const [dreamShown,setDreamShown]=useState(false);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const dream = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!section.current || !stage.current || !dream.current) return;
      const bounds = section.current.getBoundingClientRect();
      const distance = Math.max(1, bounds.height - stage.current.offsetHeight);
      const progress = Math.min(1, Math.max(0, -bounds.top / distance));
      // Finish before the sticky stage releases, leaving a brief full-dream view.
      const reveal = Math.min(1, Math.max(0, (progress - 0.08) / 0.8));
      const visible = reducedMotion.matches ? (reveal >= 0.5 ? 100 : 0) : reveal * 100;
      dream.current.style.clipPath = `inset(0 ${100 - visible}% 0 0)`;
      setDreamShown(visible >= 50);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    if (section.current) resize.observe(section.current);
    if (stage.current) resize.observe(stage.current);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reducedMotion.addEventListener('change', schedule);
    update();
    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reducedMotion.removeEventListener('change', schedule);
    };
  }, []);
  return <section ref={section} id="worlds" aria-labelledby="worlds-title" className="relative h-[260svh]">
    <div ref={stage} className="sticky top-0 h-dvh overflow-hidden">
      <Picture name={art.reality} alt="색을 잃은 유몽매의 현실 정원" className="absolute inset-0 h-full w-full object-cover"/>
      <div ref={dream} className="absolute inset-0" style={{clipPath:'inset(0 100% 0 0)'}}>
        <Picture name={art.dream} alt="꽃이 피어난 두여낭의 꿈의 정원" className="h-full w-full object-cover"/>
      </div>
      <div className="world-fade pointer-events-none absolute inset-0"/>
      <div className={`pointer-events-none relative ${wrap} pt-20`}>
        <Kicker>04</Kicker>
        <h2 id="worlds-title" className="font-serif text-4xl leading-relaxed text-white [text-shadow:0_2px_20px_#000] md:text-6xl">하나의 정원,<br/>두 개의 세계</h2>
      </div>
      <div className={`absolute inset-x-0 bottom-14 ${wrap}`}>
        <div aria-live="off" className="world-current-label">
          <strong>{dreamShown ? "두여낭의 꿈세계" : "유몽매의 현실세계"}</strong>
        </div>
        <div className="mt-4 flex justify-center">
          <a href="media.html#dream-reality-film" className="world-media-link">미디어 페이지에서 보기 <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  </section>;
}
function Worlds() {
  // This request is scoped to Home; leave the Game page's existing presentation untouched.
  return /(?:^|\/)game(?:\.html)?\/?$/.test(location.pathname) ? <ComparisonWorlds/> : <ScrollWorlds/>;
}
function ComparisonWorlds(){return <section id="worlds" aria-labelledby="game-worlds-heading" className="game-world-cycle relative h-[680px] overflow-hidden md:h-[800px]">
  <Picture name={art.reality} alt="색을 잃은 현실의 정원" className="absolute inset-0 h-full w-full object-cover"/>
  <div className="game-world-dream absolute inset-0">
    <Picture name={art.dream} alt="매화꽃이 만개한 꿈의 정원" className="h-full w-full object-cover"/>
  </div>
  <span aria-hidden="true" className="game-world-reveal-glow absolute inset-y-0 z-[1]"/>
  <div className="world-fade pointer-events-none absolute inset-0"/>
  <div className={`pointer-events-none relative ${wrap} pt-20`}>
    <Kicker>02</Kicker>
    <h2 id="game-worlds-heading" className="font-serif text-4xl leading-relaxed text-white [text-shadow:0_2px_20px_#000] md:text-6xl">하나의 정원,<br/>두 개의 세계</h2>
  </div>
</section>}

const characters=[{name:'유몽매',cn:'柳夢梅',img:art.man,scene:'character-reality-wide.jpg',brief:'색을 잃은 현실의 정원을 찾은 서생',desc:'꿈에서 만난 여인의 흔적을 좇아 오래된 정원에 도착한 서생. 색이 사라진 현실 속에서 초상화와 기록, 장치를 통해 진실의 실마리를 찾는다.',tag:'#색을 잃은 세계 #기억 #현실'},{name:'두여낭',cn:'杜麗娘',img:art.woman,scene:'character-dream-wide.jpg',brief:'꽃으로 가득한 꿈의 정원에서 깨어난 여인',desc:'모란꽃으로 가득한 고요한 정원에서 깨어난 여인. 자신이 다시 꿈속에 들어왔다고 생각하며 꿈에서 만난 유몽매를 찾아 나선다.',tag:'#꽃의 세계 #꿈 #빛'}];
/** HOME only: full-screen character showcase, with the original GAME biographies intact. */
function HomeCharacterCinema(){
 const [selected,setSelected]=useState(1);
 const [visible,setVisible]=useState(false);
 const holder=useRef<HTMLElement>(null);
 const videos=useRef<(HTMLVideoElement|null)[]>([]);
 const motionReduced=useRef(false);
 useEffect(()=>{
   const target=holder.current;
   if(!target)return;
   motionReduced.current=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   const observer=new IntersectionObserver(entries=>setVisible(entries[0].intersectionRatio>=0.2),{threshold:[0,.2,.45]});
   observer.observe(target);
   return ()=>observer.disconnect();
 },[]);
 useEffect(()=>{
   const sync=()=>{
     videos.current.forEach((v,i)=>{
       if(!v)return;
       if(i===selected&&visible&&!document.hidden&&!motionReduced.current){v.muted=true;void v.play().catch(()=>{});}
       else v.pause();
     });
   };
   sync();document.addEventListener('visibilitychange',sync);
   return ()=>{document.removeEventListener('visibilitychange',sync);videos.current.forEach(v=>v?.pause());};
 },[selected,visible]);
 const people=[
   {name:'유몽매',cn:'柳夢梅',glyph:'現',cutout:'character-yumongmae-upper.png',movie:'videos/character-reality-loop.mp4',poster:'character-reality-poster.jpg'},
   {name:'두여낭',cn:'杜麗娘',glyph:'夢',cutout:'character-duyeonang-upper.png',movie:'videos/character-dream-loop.mp4',poster:'character-dream-poster.jpg'}
 ];
 const person=people[selected];
 return <section ref={holder} id="characters" className="character-cinema" aria-labelledby="character-cinema-title">
   <div className="character-cinema-background" aria-hidden="true">
     {people.map((p,i)=><video key={p.name} ref={el=>{videos.current[i]=el}} muted playsInline loop preload="metadata" poster={A+p.poster} className={'character-cinema-video'+(selected===i?' is-active':'')} src={A+p.movie}/>)}
   </div>
   <div className="character-cinema-wash" aria-hidden="true"/>
   <div className="character-cinema-heading">
     <p className="character-cinema-kicker chapter-number">03</p>
     <h2 id="character-cinema-title">서로를 향한<br/>두 사람</h2>
     <div className="character-cinema-tabs" role="tablist" aria-label="캐릭터 선택">
       {people.map((p,i)=><button key={p.name} type="button" id={'cinema-tab-'+i} role="tab" aria-selected={selected===i} aria-controls="cinema-panel" className={selected===i?'is-selected':''} onClick={()=>setSelected(i)} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){setSelected(1-i);document.getElementById('cinema-tab-'+(1-i))?.focus()}}}>{p.name}<span>{p.cn}</span></button>)}
     </div>
   </div>
   <div className="character-cinema-identity" role="tabpanel" id="cinema-panel" aria-labelledby={'cinema-tab-'+selected} key={person.name}>
     <strong>{person.name}</strong><span>{person.cn}</span>
   </div>
   <div className="character-cinema-figure" key={person.cutout}>
     <img src={A+person.cutout} alt={person.name+'의 상반신 캐릭터 모습'} draggable={false}/>
   </div>
   <a className="character-cinema-detail" href="game.html#characters">게임 속 두 인물 자세히 보기 <span aria-hidden="true">↗</span></a>
 </section>;
}

function Characters({full=false}:{full?:boolean}) {
 const [selected,setSelected]=useState(1);
 const person=characters[selected];
 const scene={backgroundImage:`url(${A+person.scene})`};
 return <section id="characters" className="character-atmosphere relative isolate overflow-hidden py-20 text-[#42372e] md:py-28">
   <div className="character-landscape" style={scene} aria-hidden="true"/>
   <div className="character-landscape-tint" aria-hidden="true"/>
   <div className={`${wrap} character-inner relative z-10`}>
     <div className="mb-9 md:mb-12">
       <p className="chapter-number mb-5 text-[#975b4b]">03</p>
       <h2 className="font-serif text-3xl leading-relaxed tracking-wide md:text-5xl">서로를 향한 두 사람</h2>
     </div>
     <div className="character-layout grid items-center gap-8 md:grid-cols-[.95fr_1.05fr]">
       <div className="character-description order-2 md:order-1">
         <div className="mb-8 flex gap-8" role="tablist" aria-label="인물 선택">
           {characters.map((c,i)=><button key={c.name} role="tab" aria-selected={selected===i} aria-controls="character-panel" id={`character-tab-${i}`}
             onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){setSelected(1-i);document.getElementById(`character-tab-${1-i}`)?.focus()}}}
             onClick={()=>setSelected(i)} className={`min-h-12 border-b px-2 text-lg ${selected===i?'border-[#a65458] text-[#973f45]':'border-transparent text-[#705e53]'}`}>{c.name}</button>)}
         </div>
         <div role="tabpanel" id="character-panel" aria-labelledby={`character-tab-${selected}`}>
           <h3 className="mb-5 font-serif text-5xl">{person.name}<span className="ml-5 font-calligraphy text-3xl text-[#a35452]">{person.cn}</span></h3>
           <p className="mb-6 font-serif text-xl">{person.brief}</p>
           <p className="max-w-lg leading-8 text-[#625249]">{person.desc}</p>
           <p className="mt-6 text-sm text-[#96594e]">{person.tag}</p>
         </div>
         {!full&&<a href="game.html#characters" className="mt-9 inline-flex min-h-11 items-center border-b border-[#a76e61] text-[#71473f]">두 인물의 이야기 자세히 보기 ↗</a>}
       </div>
       <div className="character-visual order-1 md:order-2" style={{"--scene-image":`url(${A+person.scene})`} as { [key:string]:string }} role="img" aria-label={`${person.name}의 복장과 얼굴을 담은 정원 초상` }>
         <span className="character-kanji" aria-hidden="true">{selected?'夢':'現'}</span>
       </div>
     </div>
   </div>
 </section>;
}
function News({posts,backendReady}:{posts:NewsPost[];backendReady:boolean}){
 const items=backendReady?posts:newsPosts;
 const featured=items[0];
 if(!featured)return <section className={`${wrap} py-24 md:py-32`}><Heading eyebrow="01">정원에 닿은 새 소식</Heading><p className="text-[#c4c8cd]">새로운 소식이 도착하면 이곳에 전해드릴게요.</p></section>;
 return <section className={`${wrap} py-24 md:py-32`} aria-labelledby="latest-news-heading">
  <div className="flex flex-wrap items-end justify-between gap-4">
   <div className="mb-12"><Kicker>01</Kicker><h2 id="latest-news-heading" className="font-serif text-3xl leading-relaxed tracking-wide md:text-5xl">정원에 닿은 새 소식</h2></div>
   <a href="news.html" className="mb-12 inline-flex min-h-11 items-center gap-7 text-sm text-[#d5c29f]">모든 소식 보기 <span aria-hidden="true">↗</span></a>
  </div>
  <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
   <a href={`news.html#news-${featured.id}`} className="news-feature group relative min-h-88 overflow-hidden" aria-label={`${featured.title} 자세히 보기`}>
    <Picture name={featured.image ?? art.garden} alt={featured.imageAlt ?? '달밤의 모란 정원으로 편지를 전하는 파란 새'} className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"/>
    <div className="absolute inset-0 bg-linear-to-t from-[#0b141f]/95 via-[#0b141f]/25 to-transparent"/>
    <div className="relative flex h-full min-h-88 flex-col justify-end p-7 md:p-9">
     <p className="mb-4 text-sm tracking-[.13em] text-[#ecd8b3]">{featured.category} · {featured.date}</p>
     <h3 className="news-feature-title font-serif leading-[1.4] text-[#fff0dc]">{featured.title} <span aria-hidden="true" className="ml-3 inline-block align-middle text-xl">↗</span></h3>
    </div>
   </a>
   <div className="news-brief-list">
    {items.slice(1,5).map(item=><a href={`news.html#news-${item.id}`} key={item.id} className="group flex items-center justify-between gap-4 border-b border-[#35434d]/60 py-5 first:pt-0">
      <div><p className="mb-2 text-sm text-[#c6ad80]">{item.category}<span className="ml-3 text-[#aeb6ad]">{item.date}</span></p><h3 className="mb-2 font-serif text-lg group-hover:text-[#dec295]">{item.title}</h3><p className="text-sm leading-6 text-[#a9b1bb]">{item.summary}</p></div><span aria-hidden="true">↗</span>
    </a>)}
   </div>
  </div>
 </section>;
}

function NewsAdminPanel({posts,backendReady,onRefresh}:{posts:NewsPost[];backendReady:boolean;onRefresh:()=>Promise<void>}){
 const [open,setOpen]=useState(false);
 const [authenticated,setAuthenticated]=useState(false);
 const [password,setPassword]=useState('');
 const [message,setMessage]=useState('');
 const [busy,setBusy]=useState(false);
 const [editingId,setEditingId]=useState<string|null>(null);
 const [editingPost,setEditingPost]=useState<NewsPost|null>(null);
 const [category,setCategory]=useState('소식');
 const [date,setDate]=useState('');
 const [title,setTitle]=useState('');
 const [summary,setSummary]=useState('');
 const [body,setBody]=useState('');
 const [linkUrl,setLinkUrl]=useState('');
 const reset=()=>{setEditingId(null);setEditingPost(null);setCategory('소식');setDate('');setTitle('');setSummary('');setBody('');setLinkUrl('');};
 const login=async(e:FormEvent)=>{e.preventDefault();setBusy(true);setMessage('');try{if(!backendReady)throw new Error('관리자 게시판 서버 설정이 필요합니다. 아래 설정 안내를 먼저 완료해 주세요.');await verifyNewsAdmin(password);setAuthenticated(true);setMessage('관리자 인증이 완료되었습니다.');}catch(error){setMessage(error instanceof Error?error.message:'로그인에 실패했습니다.');}finally{setBusy(false)}};
 const save=async(e:FormEvent)=>{e.preventDefault();setBusy(true);setMessage('');try{const post:NewsPost={id:editingId??`news-${Date.now()}`,category,date,title:title.trim(),summary:summary.trim(),paragraphs:body.split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean),image:editingPost?.image,imageAlt:editingPost?.imageAlt,detailImage:editingPost?.detailImage,detailImageAlt:editingPost?.detailImageAlt,linkUrl:linkUrl.trim()||undefined};await saveNewsPost(post,password);await onRefresh();reset();setMessage('게시물이 저장되어 모든 방문자에게 반영되었습니다.');}catch(error){setMessage(error instanceof Error?error.message:'저장하지 못했습니다.');}finally{setBusy(false)}};
 const edit=(post:NewsPost)=>{setEditingId(post.id);setEditingPost(post);setCategory(post.category);setDate(post.date);setTitle(post.title);setSummary(post.summary);setBody(post.paragraphs.join('\n\n'));setLinkUrl(post.linkUrl??'');setMessage('게시물을 수정한 뒤 저장해 주세요.');};
 const remove=async(id:string)=>{if(!window.confirm('이 소식을 삭제할까요?'))return;setBusy(true);try{await deleteNewsPost(id,password);await onRefresh();if(editingId===id)reset();setMessage('게시물이 삭제되었습니다.');}catch(error){setMessage(error instanceof Error?error.message:'삭제하지 못했습니다.');}finally{setBusy(false)}};
 return <section className="news-admin" aria-label="관리자 소식 편집">
  <div className="news-admin-toggle-row"><button type="button" className="news-admin-toggle" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'관리자 창 닫기':'관리자 로그인'} <span aria-hidden="true">{open?'−':'＋'}</span></button></div>
  {open&&<div className="news-admin-panel">
   {!authenticated?<form onSubmit={login} className="news-admin-login"><h3 className="font-serif text-2xl">정원지기 로그인</h3><p>관리자 비밀번호를 입력하면 소식을 작성하고 수정할 수 있습니다.</p><label>비밀번호<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="관리자 비밀번호" required/></label><button type="submit" disabled={busy} className="news-admin-submit">{busy?'확인 중…':'로그인'}</button>{!backendReady&&<p className="news-admin-warning">실제 게시물 공유를 위해 Supabase 연결이 필요합니다. 프로젝트의 `SUPABASE_SETUP_KO.md` 안내를 확인해 주세요.</p>}</form>:
   <div className="space-y-8"><div className="flex flex-wrap items-center justify-between gap-4"><div><h3 className="font-serif text-2xl">소식 관리</h3><p className="mt-2 text-sm text-[#b9c2c9]">새 글을 올리거나 기존 글을 수정·삭제할 수 있습니다.</p></div><button type="button" className="news-admin-logout" onClick={()=>{setAuthenticated(false);setPassword('');reset();setMessage('로그아웃했습니다.')}}>로그아웃</button></div>
    <form onSubmit={save} className="news-admin-form"><div className="grid gap-4 sm:grid-cols-2"><label>분류<input value={category} onChange={e=>setCategory(e.target.value)} required/></label><label>날짜 (직접 입력)<input value={date} onChange={e=>setDate(e.target.value)} placeholder="2026.12.13" required/></label></div><label>제목<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="소식 제목" required/></label><label>간단한 소개<input value={summary} onChange={e=>setSummary(e.target.value)} placeholder="목록에 표시될 짧은 소개" required/></label><label>본문<textarea value={body} onChange={e=>setBody(e.target.value)} rows={6} placeholder="문단과 문단 사이는 빈 줄로 구분해 주세요." required/></label><label>연결할 링크 (선택)<input type="url" value={linkUrl} onChange={e=>setLinkUrl(e.target.value)} placeholder="https://…"/></label><div className="flex flex-wrap gap-3"><button type="submit" disabled={busy} className="news-admin-submit">{busy?'저장 중…':editingId?'수정 내용 저장':'게시물 올리기'}</button>{editingId&&<button type="button" className="news-admin-logout" onClick={reset}>수정 취소</button>}</div></form>
    <div><h4 className="mb-4 font-serif text-xl">등록된 소식</h4><div className="news-admin-posts">{posts.map(post=><div key={post.id} className="news-admin-post"><div><strong>{post.title}</strong><span>{post.category} · {post.date}</span></div><div className="flex gap-2"><button type="button" onClick={()=>edit(post)}>수정</button><button type="button" onClick={()=>remove(post.id)} disabled={busy}>삭제</button></div></div>)}</div></div>
   </div>}
   {message&&<p className="news-admin-message" role="status">{message}</p>}
  </div>}
 </section>;
}

function NewsPage({posts,backendReady,onRefresh}:{posts:NewsPost[];backendReady:boolean;onRefresh:()=>Promise<void>}){
 const items=backendReady?posts:newsPosts;
 return <section className={`${wrap} news-page py-20 md:py-28`} aria-labelledby="news-page-title">
  <div className="news-page-intro"><Kicker>01</Kicker><h2 id="news-page-title" className="font-serif text-4xl md:text-5xl">정원의 편지를 펼치다</h2><p className="mt-5 max-w-2xl leading-8 text-[#c4c8cd]">모란정에서 전해지는 이야기와 새로운 소식들을 이곳에 모았습니다.</p></div>
  <NewsAdminPanel posts={items} backendReady={backendReady} onRefresh={onRefresh}/>
  <div className="news-page-list">
    {items.length===0&&<p className="py-16 text-center text-[#c4c8cd]">아직 등록된 소식이 없습니다.</p>}
    {items.map((item,i)=><article key={item.id} id={`news-${item.id}`} className="news-entry scroll-mt-10">
     <div className="news-entry-meta"><span>{String(i+1).padStart(2,'0')}</span><span>{item.category}</span><time>{item.date}</time></div>
     <div className="news-entry-body">
      {(item.detailImage || item.image) && <Picture name={item.detailImage || item.image!} alt={item.detailImageAlt || item.imageAlt || item.title} className="news-entry-image"/>}
      <h3 className="font-serif text-2xl leading-relaxed md:text-3xl">{item.title}</h3>
      <p className="news-entry-summary">{item.summary}</p>
      <div className="news-entry-paragraphs">{item.paragraphs.map((para,j)=><p key={j}>{para}</p>)}</div>
      {item.linkUrl&&<a href={item.linkUrl} target="_blank" rel="noopener noreferrer" className="news-go-button">보러가기 <span aria-hidden="true">↗</span></a>}
     </div>
    </article>)}
  </div>
  <a className="news-back-link" href="index.html">← HOME으로 돌아가기</a>
 </section>;
}

function HomeFilm(){
 const video=useRef<HTMLVideoElement>(null); const frame=useRef<HTMLDivElement>(null); const paused=useRef(false); const [playing,setPlaying]=useState(false); const [failed,setFailed]=useState(false);
 useEffect(()=>{const v=video.current;const target=frame.current;if(!v||!target)return;let visible=false;const motion=window.matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>{if(!visible||document.hidden){v.pause();return}if(!paused.current&&!motion.matches){v.muted=true;void v.play().catch(()=>{})}};const observer=new IntersectionObserver(entries=>{visible=entries[0].intersectionRatio>=.33;sync()},{threshold:[0,.33,.7]});observer.observe(target);document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);return()=>{observer.disconnect();document.removeEventListener('visibilitychange',sync);motion.removeEventListener('change',sync);v.pause()}},[]);
 return <section id="dream-reality-film" className={`${wrap} py-24 md:py-32`}><Heading eyebrow="02">꿈과 현실의 경계</Heading><div ref={frame} className="film-atmosphere relative aspect-video min-h-52 overflow-hidden"><video ref={video} muted playsInline loop preload="metadata" poster={A+'videos/home-dream-reality-poster.jpg'} src={A+'videos/home-dream-reality-cinematic.mp4'} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setFailed(true)} className="absolute inset-0 h-full w-full object-cover" aria-label="색을 잃은 현실에서 꽃이 만개하는 꿈의 정원으로 바뀌는 영상"/><div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#11171f]/75 via-transparent to-transparent"/><div className="absolute inset-x-0 bottom-0 flex items-center justify-end gap-4 p-4 md:p-8">{failed&&<span role="status" className="text-sm text-[#e4dfd8]">영상을 재생할 수 없습니다.</span>}<button className={`${button} bg-[#11171f]/65`} aria-pressed={playing} onClick={()=>{const v=video.current;if(!v)return;if(v.paused){paused.current=false;void v.play().catch(()=>{})}else{paused.current=true;v.pause()}}}>{playing?'Ⅱ 일시정지':'▷ 재생'}</button></div></div><div className="flex flex-wrap justify-between gap-5 border-b border-[#35434d] py-6"><p className="text-sm leading-7 text-[#c4c8cd]">색이 사라진 현실과 꽃으로 피어난 꿈, 서로 다른 두 세계.</p><a href="media.html#dream-reality-film" className="text-sm text-[#d3bd98]">MEDIA 페이지에서 더 보기 ↗</a></div></section>
}
function Trailer({onPlaying}:{onPlaying:(playing:boolean)=>void}){
 const [failed,setFailed]=useState(false);const [play,setPlay]=useState(false);const video=useRef<HTMLVideoElement>(null);
 useEffect(()=>()=>onPlaying(false),[onPlaying]);
 return <section id="trailer" className={`${wrap} py-24 md:py-32`}><Heading eyebrow="01">공식 티저 영상</Heading><div className="relative aspect-video min-h-72 overflow-hidden border border-[#c0a576]/40">{play&&!failed?<video ref={video} controls autoPlay playsInline preload="metadata" className="absolute inset-0 h-full w-full bg-black object-contain" poster={A+art.film} onPlay={()=>onPlaying(true)} onPause={()=>onPlaying(false)} onEnded={()=>onPlaying(false)} onError={()=>{setFailed(true);onPlaying(false)}} src={A+'videos/trailer-01.mp4'}/>:<><Picture name={art.film} alt="모란정: 두 개의 꿈 공식 티저" className="absolute h-full w-full object-cover"/><div className="absolute inset-0 bg-[#0b1319]/35"/><div className="absolute inset-0 flex flex-col items-center justify-center gap-5"><button aria-label="공식 티저 재생" onClick={()=>{setPlay(true);setFailed(false)}} className="flex size-20 items-center justify-center rounded-full border border-[#ead8b9] bg-[#111c20]/60 text-2xl transition hover:bg-[#d4bd94] hover:text-black">▷</button><p className="text-sm tracking-[.22em] text-white">{failed?'영상 파일을 불러오지 못했습니다':'OFFICIAL TEASER'}</p></div></>}</div><div className="border-b border-[#a78f69]/30 py-6"><h3 className="font-serif text-xl">《모란정: 두 개의 꿈》 공식 티저</h3></div></section>
}
const gallery=[
 // Requested order: swap the original #10 with #3, then swap the resulting #10 with #1.
 {img:'gallery-03-yumongmae-moon.webp',portrait:false},
 {img:'gallery-02-lovers-bird.webp',portrait:false},
 {img:'gallery-10-reunion-couple.webp',portrait:false},
 {img:'gallery-04-scholar-writing.webp',portrait:false},
 {img:'gallery-05-duyeonang-painting.webp',portrait:false},
 {img:'gallery-06-letter-bird.webp',portrait:false},
 {img:'gallery-07-magic-gate.webp',portrait:false},
 {img:'gallery-08-shattered-memory.webp',portrait:false},
 {img:'gallery-09-dream-reality-garden.webp',portrait:false},
 {img:'gallery-01-couple-dream.webp',portrait:false},
];
function Gallery(){
 const [index,setIndex]=useState(0);
 const [expanded,setExpanded]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const current=gallery[index];
 useEffect(()=>{if(expanded)dialog.current?.showModal();else dialog.current?.close()},[expanded]);
 const previous=()=>setIndex(i=>(i+gallery.length-1)%gallery.length);
 const next=()=>setIndex(i=>(i+1)%gallery.length);
 return <section id="artwork" className={`${wrap} pb-28`}>
  <Heading eyebrow="03">정원의 기억</Heading>
  <div className={`relative mx-auto overflow-hidden bg-[#11171f] ${current.portrait?'aspect-[9/16] max-h-[720px] max-w-[405px]':'aspect-video w-full'}`}>
   <button type="button" onClick={()=>setExpanded(true)} aria-label="현재 사진 크게 보기" className="group block h-full w-full">
    <Picture key={current.img} name={current.img} alt={`정원의 기억 사진 ${index+1}`} className="h-full w-full object-contain transition duration-700 group-hover:scale-[1.015]"/>
    <span aria-hidden="true" className="pointer-events-none absolute inset-3 border border-[#e8cfaa]/25"/>
   </button>
  </div>
  <div className="mt-5 flex items-center justify-between gap-3">
   <button className={button} aria-label="이전 사진" onClick={previous}>←</button>
   <div className="flex flex-wrap justify-center gap-1" aria-label="사진 선택">
    {gallery.map((item,i)=><button type="button" aria-label={`${i+1}번째 사진 보기`} aria-pressed={i===index} onClick={()=>setIndex(i)} key={item.img} className="flex size-9 items-center justify-center">
     <span className={`size-2 rotate-45 border border-[#c1a77a] ${i===index?'bg-[#c1a77a]':''}`}/>
    </button>)}
   </div>
   <button className={button} aria-label="다음 사진" onClick={next}>→</button>
  </div>
  <dialog ref={dialog} onCancel={()=>setExpanded(false)} className="fixed inset-0 m-auto max-h-[95dvh] w-[95vw] max-w-6xl border border-[#af956d] bg-[#1c2630] p-4 text-[#efe5d2] backdrop:bg-black/90">
   <div className="mb-3 flex justify-end"><button autoFocus onClick={()=>setExpanded(false)} className="size-11 text-2xl" aria-label="이미지 닫기">×</button></div>
   <Picture name={current.img} alt={`정원의 기억 사진 ${index+1}`} className={`mx-auto max-h-[80dvh] w-full ${current.portrait?'max-w-[430px]':'max-w-6xl'} object-contain`}/>
  </dialog>
 </section>
}

function Demo(){return <section id="demo-play" className={`${wrap} pb-28`}><Heading eyebrow="04">제1장 체험판 — 정원의 문 · 꽃과 석등</Heading><p className="mb-8 leading-8 text-[#c4c8cd]">정원의 수수께끼를 풀며, 닫힌 문을 열 수 있도록 도와 주세요!</p><div className="relative flex min-h-[520px] items-center justify-center overflow-hidden border border-[#aa936c]/50 p-8"><Picture name={art.demo} alt="제1장 체험판 정원의 문" className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-[#10151d]/65"/><div className="relative max-w-xl border border-[#c1a67b]/50 bg-[#11171f]/90 p-8 text-center md:p-12"><Kicker>THE PEONY PAVILION · CHAPTER 01</Kicker><h3 className="font-calligraphy text-6xl">牡丹亭</h3><p className="my-6 font-serif text-xl">제1장 체험판 — 정원의 문 · 꽃과 석등</p><a href="play/index.html" target="_blank" rel="noopener noreferrer" className={button}>탐험 시작 ↗</a><p className="mt-6 text-sm leading-7 text-[#c4c8bc]">PC 브라우저에서 제1장 체험판을 새 창으로 엽니다.</p></div></div><div className="mt-6 flex flex-wrap gap-6 text-sm text-[#c6c9bd]">{['W A S D · 이동 (Shift 달리기)','마우스 · 시점 회전','E · 물건 조사하기','Q · 세계 전환 (유몽매의 현실 ↔ 두여낭의 꿈)','Esc · 옵션 메뉴 열기 · 마우스 잠금 해제','F9 · 장면 건너뛰기'].map(t=><span key={t}>{t}</span>)}</div></section>}

const aboutSections=[{id:'project',img:art.couple,eyebrow:'01',title:'꿈에서 시작된 사랑을, 함께 걷는 여정으로.',paragraphs:['《모란정: 두 개의 꿈》은 중국 명나라의 극작가 탕현조의 희곡 《모란정》을 바탕으로 기획한 2인 협동 퍼즐 어드벤처 게임입니다.','원작의 꿈, 초상화, 그리움, 다시 만남이라는 핵심 소재를 간직하면서, 서로 다른 세계를 바라보는 두 인물이 단서를 공유해 길을 열고 서로를 찾는 이야기로 각색했습니다.','특히 같은 장소의 다른 풍경과 사물의 변화가 단순한 배경이 아니라 이야기와 퍼즐의 일부가 되도록 설계했습니다.']},{id:'original-work',img:art.original,eyebrow:'02',title:'원작 《모란정》, 꿈을 넘어 이어진 사랑.',paragraphs:['《모란정(牡丹亭)》은 명나라 극작가 탕현조(湯顯祖)가 1598년에 완성한 중국 고전 희곡입니다. 꿈과 현실, 삶과 죽음의 경계를 넘나드는 사랑을 그린 작품입니다.','봄날 정원을 거닐던 두여낭(杜麗娘)은 꿈속에서 서생 유몽매(柳夢梅)를 만나 사랑에 빠집니다. 잠에서 깨어난 후에도 그를 잊지 못한 두여낭은 그리움에 병들고, 자신의 초상화를 남긴 채 세상을 떠납니다.','훗날 정원을 찾아온 유몽매는 그녀의 초상화를 발견합니다. 두 사람은 꿈과 영혼을 통해 다시 만나고, 마침내 두여낭이 되살아나 사랑을 이룹니다.','이 작품의 꿈, 초상화, 그리움과 재회라는 소재는 게임 《모란정: 두 개의 꿈》의 세계관에도 영감을 주었습니다.']}];
function About(){return <><p className={`${wrap} border-b border-[#a9936b]/30 py-10 leading-8 text-[#c4c8cd]`}>《모란정: 두 개의 꿈》과 원작인 탕현조의 《모란정》, 콘텐츠 개요를 소개합니다.</p>{aboutSections.map((s,i)=><section key={s.id} id={s.id} className={`${wrap} grid items-center gap-14 py-24 md:grid-cols-[.8fr_1.2fr] md:gap-24`}><Picture name={s.img} alt={s.title} className={`max-h-[650px] w-full object-contain ${i?'md:order-2':''}`}/><div><Heading eyebrow={s.eyebrow}>{s.title}</Heading><div className="space-y-5 text-base leading-9 text-[#c4c8cd]">{s.paragraphs.map(p=><p key={p}>{p}</p>)}</div></div></section>)}<section className={`${wrap} py-20`}><Heading eyebrow="03">프로젝트 정보</Heading><dl className="grid md:grid-cols-2">{[['프로젝트명','모란정: 두 개의 꿈'],['원작','탕현조 《모란정》'],['장르','스토리 중심 협동 퍼즐 어드벤처'],['플랫폼 / 인원','PC / 2인'],['강의명','중국의스토리텔링과콘텐츠'],['제작자','경영학부 사토렌']].map(([k,v])=><div key={k} className="border-t border-[#35434d]/30 py-7"><dt className="mb-3 text-sm text-[#c3a97c]">{k}</dt><dd className="font-serif text-xl">{v}</dd></div>)}</dl></section><section className="notice-atmosphere py-20 text-[#e4dfd8]"><div className={wrap}><p className="chapter-number mb-5">04</p><h2 className="max-w-4xl font-serif text-2xl leading-loose">본 사이트는 중국의스토리텔링과콘텐츠 강의 콘텐츠 기획을 위해 제작한 가상 공식 홈페이지입니다.</h2><p className="my-6 leading-8">실제 게임은 제작되지 않아 체험판만 제작되었습니다.</p><a href="contact.html" className="inline-flex min-h-11 items-center border-b border-[#c9a1ab]/60">문의 페이지 보기 ↗</a></div></section></>}
function Contact(){const [sent,setSent]=useState(false);return <section className={`${wrap} grid gap-16 py-24 md:grid-cols-2 md:py-32`}><div><Heading eyebrow="01">이야기의 다음 장을<br/>기다립니다.</Heading><div className="my-10 font-calligraphy text-9xl text-[#8e9c84]/40" aria-hidden>信</div><p className="max-w-sm text-base leading-8 text-[#c4c8cd]">정원에 남기고 싶은 이야기를 들려주세요.<br/>게임과 프로젝트에 대한 문의를 기다립니다.</p></div><form id="demo-contact-form" onSubmit={e=>{e.preventDefault();setSent(true)}} onChange={()=>setSent(false)} className="space-y-7"><div className="grid gap-7 sm:grid-cols-2">{[['name','이름','이름을 입력해 주세요','text'],['email','이메일','example@email.com','email']].map(([id,label,placeholder,type])=><label key={id} className="block text-sm">{label} <span className="text-[#d3b080]">*</span><input required name={id} type={type} placeholder={placeholder} className="mt-3 min-h-13 w-full border-b border-[#667481] bg-transparent px-1 py-3 text-base placeholder:text-[#a9b1bb]"/></label>)}</div><label className="block text-sm">문의 유형<select name="kind" className="mt-3 min-h-13 w-full border-b border-[#667481] bg-[#1c2630] px-1 py-3 text-base">{['일반 문의','게임 및 체험판','미디어 및 협업','기타'].map(x=><option key={x}>{x}</option>)}</select></label><label className="block text-sm">문의 내용 <span className="text-[#d3b080]">*</span><textarea required name="message" placeholder="내용을 입력해 주세요" rows={6} className="mt-3 w-full resize-y border-b border-[#667481] bg-transparent p-2 text-base placeholder:text-[#a9b1bb]"/></label><p className="text-sm leading-7 text-[#c4c8cd]">이 폼은 화면 시연용입니다. 입력 내용은 서버에 전송되거나 저장되지 않습니다.</p><button className={`${button} w-full bg-[#d3bd94] text-[#172221]`}>전송 ↗</button>{sent&&<p role="status" className="border border-[#53616d]/50 p-5 text-sm leading-7 text-[#dfdac8]">입력 내용 확인이 완료되었습니다. 데모 폼이므로 실제 문의는 전송되지 않았습니다.</p>}</form></section>}

type ChatMessage = {who:'몽몽'|'나';text:string;href?:string;label?:string};
const chatDestinations = [
  {label:'GAME',title:'게임 소개',href:'game.html'},
  {label:'NEWS',title:'정원의 소식',href:'news.html'},
  {label:'MEDIA',title:'영상·갤러리',href:'media.html'},
  {label:'ABOUT US',title:'프로젝트 소개',href:'about.html'},
  {label:'CONTACT',title:'직접 문의',href:'contact.html#demo-contact-form'}
];
function chatReply(question:string):ChatMessage {
 const q=question.toLowerCase().replace(/\s+/g,'');
 if(/소식|뉴스|news|공지|업데이트/.test(q))return {who:'몽몽',text:'파란 새가 편지를 전해왔어요! 정원의 새로운 소식은 NEWS에서 한 장씩 펼쳐 볼 수 있답니다. 🐇',href:'news.html',label:'NEWS · 정원 소식 보기 ↗'};
 if(/문의|연락|메일|contact|이메일|질문보내/.test(q))return {who:'몽몽',text:'편지를 남기고 싶으신가요? CONTACT에서 문의 내용을 적어 보세요. 제가 문 앞까지 안내할게요! 🐇',href:'contact.html#demo-contact-form',label:'CONTACT · 직접 문의하기 ↗'};
 if(/체험|플레이|시작|퍼즐|데모|demo|play/.test(q))return {who:'몽몽',text:'정원의 문이 기다리고 있어요! GAME 페이지의 제1장 체험판에서 꽃과 석등의 비밀을 찾아보세요.',href:'game.html#demo-play',label:'제1장 체험판 플레이 ↗'};
 if(/두여낭|유몽매|캐릭터|인물|character|주인공/.test(q))return {who:'몽몽',text:'두여낭은 꿈의 정원, 유몽매는 현실의 정원에서 서로의 흔적을 찾아요. 두 사람의 이야기는 GAME에서 더 자세히 볼 수 있답니다!',href:'game.html#characters',label:'두 인물 자세히 보기 ↗'};
 if(/세계|현실|꿈|world|정원/.test(q))return {who:'몽몽',text:'같은 정원인데 두 사람 눈에는 다르게 보여요! HOME의 두 세계 화면을 스크롤하면 현실에서 꿈으로 풍경이 바뀌어요.',href:'index.html#worlds',label:'두 세계 비교하기 ↗'};
 if(/영상|티저|트레일러|사진|미디어|갤러리|media|trailer/.test(q))return {who:'몽몽',text:'꽃잎이 흩날리는 장면을 보고 싶으신가요? MEDIA에 영상과 갤러리가 기다리고 있어요!',href:'media.html#trailer',label:'MEDIA 구경하기 ↗'};
 if(/회사|소개|원작|모란정|about|제작/.test(q))return {who:'몽몽',text:'《모란정》의 고전 이야기에서 시작된 프로젝트예요. 원작과 제작 의도는 ABOUT US에서 펼쳐 보세요.',href:'about.html',label:'ABOUT US 살펴보기 ↗'};
 if(/게임|방식|협동|조작|game/.test(q))return {who:'몽몽',text:'두 주인공의 시선을 오가며 단서를 연결하는 협동 퍼즐 어드벤처예요. GAME에서 게임의 특징을 알아볼까요?',href:'game.html#characters',label:'GAME 소개 보기 ↗'};
 if(/안녕|반가|고마|감사|hello|hi/.test(q))return {who:'몽몽',text:'반가워요! 전 정원의 길잡이 몽몽(夢夢)이에요. 게임과 두 인물, 꿈과 현실에 관해 무엇이든 물어봐 주세요. 🌸'};
 return {who:'몽몽',text:'보내주신 이야기에 바로 답해 드리지 못해 미안해요… ㅜㅜ 저는 아직 정해진 이야기와 페이지 안내만 도와드릴 수 있어요. 너그럽게 이해해 주세요. 🐇'};
}
function Chat(){
 const [open,setOpen]=useState(false);
 const [messages,setMessages]=useState<ChatMessage[]>([{who:'몽몽',text:'어서 오세요! 저는 정원의 길잡이 몽몽(夢夢)이에요. 무엇이 궁금하신가요? 🌸'}]);
 const [text,setText]=useState('');
 const close=useRef<HTMLButtonElement>(null);
 const log=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(open)close.current?.focus()},[open]);
 useEffect(()=>{if(open&&log.current)log.current.scrollTop=log.current.scrollHeight},[messages,open]);
 function send(input:string){const q=input.trim();if(!q)return;setMessages(m=>[...m,{who:'나',text:q},chatReply(q)]);setText('');}
 return <div className="mongmong-chat">
  {open&&<section role="dialog" aria-label="몽몽 정원 안내" onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);document.getElementById('chat-toggle')?.focus()}}} className="mongmong-panel">
   <div className="mongmong-header"><div><p className="mongmong-title">몽몽 夢夢</p><p className="mongmong-subtitle">꿈의 길을 안내하는 작은 토끼</p></div><button type="button" ref={close} className="mongmong-close" aria-label="몽몽 닫기" onClick={()=>{setOpen(false);document.getElementById('chat-toggle')?.focus()}}>×</button></div>
   <div ref={log} className="mongmong-messages" aria-live="polite" aria-relevant="additions text">{messages.map((m,i)=><div key={i} className={'mongmong-message '+(m.who==='나'?'from-me':'from-rabbit')}><p className="mongmong-sender">{m.who}</p><p>{m.text}</p>{m.href&&<a href={m.href} onClick={()=>setOpen(false)} className="mongmong-answer-link">{m.label}</a>}</div>)}</div>
   <div className="mongmong-actions"><p>원하는 페이지로 바로 가기</p><div className="mongmong-page-grid">{chatDestinations.map(d=><a key={d.href} href={d.href} title={d.title} onClick={()=>setOpen(false)}>{d.label}<span aria-hidden="true">↗</span></a>)}</div><p>몽몽에게 물어보기</p><div className="mongmong-questions">{['체험판 플레이','두 주인공 소개','꿈과 현실','티저·사진'].map(q=><button type="button" key={q} onClick={()=>send(q)}>{q}</button>)}</div></div>
   <form className="mongmong-form" onSubmit={e=>{e.preventDefault();send(text)}}><input aria-label="몽몽에게 질문" value={text} onChange={e=>setText(e.target.value)} placeholder="몽몽에게 이야기를 건네주세요…"/><button type="submit" aria-label="질문 보내기" disabled={!text.trim()}>↗</button></form>
  </section>}
  <div className="mongmong-launcher">{!open&&<span className="mongmong-hint">꿈의 길잡이, 몽몽</span>}<button type="button" id="chat-toggle" aria-label={open?'몽몽 상담창 닫기':'몽몽 상담창 열기'} aria-expanded={open} onClick={()=>setOpen(!open)} className="mongmong-toggle"><Picture name={art.rabbit} alt="몽몽" className="h-full w-full object-contain"/></button></div>
 </div>
}

function MusicControl({suspend}:{suspend:boolean}){
 const audio=useRef<HTMLAudioElement>(null);
 const [enabled,setEnabled]=useState(true);
 const [volume,setVolume]=useState(0.28);
 const [open,setOpen]=useState(false);
 const [blocked,setBlocked]=useState(false);
 useEffect(()=>{
  const element=audio.current;if(!element)return;
  element.loop=true;element.volume=volume;
  if(!enabled||suspend){element.pause();return;}
  void element.play().then(()=>setBlocked(false)).catch(()=>setBlocked(true));
 },[enabled,suspend,volume]);
 useEffect(()=>{
  const startAfterGesture=()=>{
   const element=audio.current;
   if(enabled&&!suspend&&element?.paused)void element.play().then(()=>setBlocked(false)).catch(()=>setBlocked(true));
  };
  document.addEventListener('pointerdown',startAfterGesture);
  document.addEventListener('keydown',startAfterGesture);
  return()=>{document.removeEventListener('pointerdown',startAfterGesture);document.removeEventListener('keydown',startAfterGesture)};
 },[enabled,suspend]);
 const toggle=()=>{
  const element=audio.current;
  if(enabled){element?.pause();setEnabled(false);}
  else{setEnabled(true);if(!suspend&&element){element.volume=volume;void element.play().then(()=>setBlocked(false)).catch(()=>setBlocked(true));}}
 };
 return <div className="music-control">
  <audio ref={audio} src={A+'music/reunion-beyond-dreams.mp3'} preload="auto" loop/>
  <button type="button" className="music-control-trigger" aria-label="배경음악 설정 열기" aria-expanded={open} title="배경음악 설정" onClick={()=>setOpen(!open)}>
   <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
  </button>
  {open&&<div className="music-control-panel" role="dialog" aria-label="배경음악 설정"><div className="music-control-heading"><strong>정원의 배경음악</strong><button type="button" aria-label="음악 설정 닫기" onClick={()=>setOpen(false)}>×</button></div><button type="button" className="music-power-button" aria-pressed={enabled} onClick={toggle}>{enabled?'음악 끄기':'음악 켜기'}</button><label className="music-volume-label">음량 <span>{Math.round(volume*100)}%</span><input type="range" min="0" max="1" step="0.01" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></label><p>{suspend?'티저 영상 재생 중에는 배경음악이 자동으로 멈춥니다.':blocked&&enabled?'브라우저 자동재생 제한으로 음악이 대기 중입니다. 이 설정 창을 연 뒤 음악을 켜 주세요.':'배경음악은 반복 재생됩니다.'}</p></div>}
 </div>;
}

function App(){
 const [releaseNoticeOpen,setReleaseNoticeOpen]=useState(false);
 const releaseNoticeRef=useRef<HTMLDialogElement>(null);
 const [teaserPlaying,setTeaserPlaying]=useState(false);
 const [newsItems,setNewsItems]=useState<NewsPost[]>(newsPosts);
 const current=()=>{const p=location.pathname.split('/').pop()?.replace('.html','');return pages.some(x=>x.id===p)?p!:'home'};
 const [page,setPage]=useState(current);
 const [menu,setMenu]=useState(false);
 const refreshNews=async()=>{if(!newsBackendConfigured)return;const items=await fetchNewsPosts();setNewsItems(items);};
 useEffect(()=>{const dialog=releaseNoticeRef.current;if(!dialog)return;if(releaseNoticeOpen&&!dialog.open)dialog.showModal();else if(!releaseNoticeOpen&&dialog.open)dialog.close();},[releaseNoticeOpen]);
 useEffect(()=>{
  const navigate=()=>{setPage(current());setMenu(false)};
  window.addEventListener('popstate',navigate);
  const click=(e:MouseEvent)=>{const a=(e.target as Element).closest('a');if(!a||a.origin!==location.origin||e.metaKey||e.ctrlKey||a.target)return;const u=new URL(a.href);e.preventDefault();history.pushState({},'',u.pathname+u.search+u.hash);setPage(current());setMenu(false);if(u.hash)setTimeout(()=>document.getElementById(u.hash.slice(1))?.scrollIntoView({behavior:'smooth'}),50);else window.scrollTo({top:0,behavior:'instant'})};
  document.addEventListener('click',click);
  return()=>{window.removeEventListener('popstate',navigate);document.removeEventListener('click',click)};
 },[]);
 useEffect(()=>{document.title=`${pages.find(p=>p.id===page)?.label} · 모란정: 두 개의 꿈`},[page]);
 useEffect(()=>{
  if(!newsBackendConfigured)return;
  let active=true;
  const load=()=>{void fetchNewsPosts().then(items=>{if(active)setNewsItems(items)}).catch(()=>{});};
  load();const timer=window.setInterval(load,10000);
  return()=>{active=false;window.clearInterval(timer)};
 },[]);
 const p=pages.find(x=>x.id===page)!;
 return <div className="site-shell min-h-dvh text-[#e4dfd8]">
  <a href="#content" className="fixed -top-20 left-4 z-[100] bg-[#e7d7b9] p-4 text-black focus:top-4">본문으로 건너뛰기</a>
  <header className="absolute inset-x-0 top-0 z-40 border-b border-[#d4c29d]/20 bg-linear-to-b from-[#0a1217]/85 to-[#0e171b]/20">
   <div className="mx-auto flex h-24 w-[92%] items-center justify-between gap-5">
    <a href="index.html" aria-label="모란정 홈" className="flex items-center gap-3"><span className="font-calligraphy text-[38px] tracking-[3px] text-[#e8d5b3]">牡丹亭</span></a>
    <nav aria-label="주 메뉴" className="hidden h-full items-center gap-5 lg:flex xl:gap-8">{pages.map(item=><a key={item.id} href={`./${item.id==='home'?'index':item.id}.html`} aria-current={page===item.id?'page':undefined} className={`relative flex h-full items-center text-xs tracking-[.10em] xl:text-sm transition-colors hover:text-[#ebd0a0] ${page===item.id?'text-[#dfc596] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#dec49b]':'text-[#deddd2]'}`}>{item.label}{page===item.id&&<span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[12px]">◆</span>}</a>)}</nav>
    <MusicControl suspend={teaserPlaying}/>
    <button type="button" onClick={()=>setReleaseNoticeOpen(true)} aria-haspopup="dialog" className={`${button} hidden bg-[#d3bd98]/10 sm:inline-flex`}>게임 다운로드 <span aria-hidden="true">↗</span></button>
    <button aria-label="메뉴 열기" aria-expanded={menu} onClick={()=>setMenu(!menu)} className="size-12 text-2xl lg:hidden">{menu?'×':'☰'}</button>
   </div>
   {menu&&<nav aria-label="모바일 메뉴" className="absolute inset-x-0 flex flex-col border-b border-[#ad966b] bg-[#1c2630] p-6 lg:hidden">{pages.map(item=><a key={item.id} href={`./${item.id==='home'?'index':item.id}.html`} aria-current={page===item.id?'page':undefined} className="border-b border-[#35434d]/30 py-4 text-[#e9dbc1]">{item.label}<span className="float-right text-sm">{item.kr}</span></a>)}</nav>}
  </header>
  <main>
   <section className="site-hero relative isolate flex min-h-[850px] h-dvh max-h-[1200px] items-end overflow-hidden">
    <Picture name={page==='news'?art.newsPageHero:page==='game'?art.gameHero:page==='media'?art.mediaHero:page==='about'?art.aboutHero:page==='contact'?art.contactHero:art.hero} alt={page==='news'?'달빛 정원에서 두여낭이 파란 새가 전하는 편지를 받는 모습':page==='game'?'서로 다른 세계에서 닫힌 문을 열려는 유몽매와 두여낭':page==='media'?'색을 잃은 정원에 떠 있는 유리 파편 속 꿈의 기억':page==='about'?'꽃이 핀 꿈의 정원에서 새를 바라보는 두여낭과 유몽매':page==='contact'?'자신의 방에서 편지를 쓰는 유몽매':'현실과 꿈으로 나뉜 고전 중국 정원'} className={`absolute inset-0 -z-30 h-full w-full object-cover ${page==='home'?'object-[57%_center]':'object-center'}`}/>
    <div className="hero-fade absolute inset-0 -z-20"/><div className="absolute inset-0 -z-10 bg-linear-to-r from-[#0d1620]/60 via-transparent to-transparent"/>
    {page==='home'?<div className="relative mx-auto mb-32 w-[90%] text-center md:mb-28"><div className="flex items-center justify-center gap-3"><h1 className="font-calligraphy text-[100px] leading-[1.2] tracking-[.05em] text-[#f7ebcf] [text-shadow:0_3px_25px_#15171d] md:text-[140px]">牡丹亭</h1></div><p className="mt-1 font-serif text-xl tracking-[.3em] text-[#f3e7ce] md:text-2xl">모란정: 두 개의 꿈</p><Ornament/><div className="flex flex-wrap justify-center gap-4"><LinkButton href="game.html#demo-play" solid>제1장 체험판 플레이</LinkButton><a href="media.html#trailer" className={`${button} bg-[#15212a]/40 text-[#f1e4cc]`}><span>▷</span>공식 티저 감상</a></div><p className="mt-5 text-sm tracking-wider text-[#d0ccb9]">PC · 2인 협동 퍼즐 어드벤처</p></div>:<div className={`${wrap} mb-24 text-center`}><h1 className="font-serif text-5xl tracking-[.12em] md:text-7xl">{p.id==='game'?'THE GAME':p.label}</h1><Ornament/><p className="font-serif text-lg tracking-[.25em] text-[#e1d4b9]">{p.kr}</p></div>}
    <ShareLinks/>
    <a href="#content" aria-label="본문으로 스크롤" className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 px-6 py-2 text-[12px] tracking-[.25em] text-[#d9c8a9]"><span className="hero-scroll-word">SCROLL</span><span className="h-7 w-px bg-[#ccb78e]"/></a>
   </section>
   <div id="content" className="site-content scroll-mt-8">
    {page==='home'?<><News posts={newsItems} backendReady={newsBackendConfigured}/><Story/><HomeCharacterCinema/><Worlds/><section className="border-y border-[#35434d]/25 py-20"><div className={`${wrap} flex flex-wrap items-center justify-between gap-9`}><div><Kicker>05</Kicker><h2 className="font-serif text-3xl">정원의 문 — 꽃과 석등</h2><p className="mt-5 text-[#c4c8cd]">제1장 체험판은 GAME 페이지에서 체험할 수 있습니다.</p></div><LinkButton href="game.html#demo-play" solid>체험판 플레이</LinkButton></div></section><section className="py-24 text-center"><Kicker>06</Kicker><h2 className="font-serif text-4xl">다음 장을 펼치다</h2><p className="mt-5 text-[#c4c8cd]">정원의 또 다른 이야기를 만나 보세요.</p><div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">{homeExploreCards.map(item=><a href={`./${item.id}.html`} key={item.id} aria-label={`${item.kr} (${item.label}) 페이지로 이동`} className="home-explore-card group relative flex h-80 flex-col items-center justify-center overflow-hidden border-r border-[#c3ae86]/20 sm:last:col-span-2 lg:last:col-span-1"><Picture name={item.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-80"/><span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0c121a]/75 via-[#101820]/30 to-[#0c121a]/40"/><span className="relative z-10 -translate-y-7 font-serif text-2xl tracking-[.4em] [writing-mode:vertical-rl]">{item.kr}</span><span className="home-explore-card-footer"><span className="text-sm tracking-widest text-[#e2cda7]">{item.label}</span><span aria-hidden="true" className="text-lg leading-none">↗</span></span></a>)}</div></section></>:page==='news'?<NewsPage posts={newsItems} backendReady={newsBackendConfigured} onRefresh={refreshNews}/>:page==='game'?<><div className={`${wrap} flex flex-wrap items-center justify-between gap-6 border-b border-[#35434d]/30 py-10`}><p className="max-w-2xl leading-8 text-[#c4c8cd]">꿈의 정원에서 시작된 이야기. 두 세계의 경계를 넘어 서로를 찾아가는 협동 퍼즐 어드벤처.</p><LinkButton href="#demo-play">제1장 체험판 플레이</LinkButton></div><Story full/><Worlds/><Characters full/><Demo/></>:page==='media'?<><p className={`${wrap} border-b border-[#35434d]/30 py-10 leading-8 text-[#c4c8cd]`}>티저 영상과 콘셉트 아트로 만나는 《모란정: 두 개의 꿈》.</p><Trailer onPlaying={setTeaserPlaying}/><HomeFilm/><Gallery/></>:page==='about'?<About/>:<Contact/>}
   </div>
  </main>
  <footer className="border-t border-[#a58e67]/30 bg-[#11171f] pb-12 pt-20"><div className={wrap}><div className="mb-12 flex flex-wrap items-center justify-between gap-8"><a href="index.html" className="font-calligraphy text-5xl tracking-wider text-[#d7c19a]">牡丹亭</a><p className="font-serif text-xl text-[#d4c3a4]">한 폭의 그림처럼, 이어지는 두 개의 꿈</p><a href="#" aria-label="맨 위로" className="flex size-12 items-center justify-center border border-[#9b8e71]/50">↑</a></div><div className="mb-8 flex flex-wrap gap-6">{pages.map(item=><a key={item.id} href={`./${item.id==='home'?'index':item.id}.html`} className="flex min-h-11 items-center text-sm tracking-widest text-[#c4c8cd]">{item.label}</a>)}</div><div className="flex flex-wrap justify-between gap-5 border-t border-[#35434d]/25 pt-7 text-sm leading-7 text-[#a9b1bb]"><p>© 2026 《모란정: 두 개의 꿈》 프로젝트</p><p className="max-w-xl">중국 고전 희곡 《모란정》을 바탕으로 한 수업용 가상 콘텐츠 소개용 사이트입니다.<br/>실제 출시·판매 게임이 아닙니다.</p></div></div></footer>
  <dialog ref={releaseNoticeRef} onCancel={()=>setReleaseNoticeOpen(false)} onClose={()=>setReleaseNoticeOpen(false)} aria-labelledby="release-notice-heading" className="release-notice"><button type="button" autoFocus className="release-notice-close" aria-label="안내창 닫기" onClick={()=>setReleaseNoticeOpen(false)}>×</button><Picture name={art.rabbit} alt="정원의 길잡이 몽몽" className="release-notice-rabbit"/><p className="release-notice-label">夢夢 · 몽몽의 편지</p><h2 id="release-notice-heading" className="release-notice-title">정원의 다음 계절을 기다려 주세요</h2><p className="release-notice-message">게임이 공식적으로 나오면<br/>바로 알려드릴게요!<br/>잠시 기다려 주세요! 🌸</p><div className="release-notice-actions"><a href="news.html" onClick={()=>setReleaseNoticeOpen(false)}>정원 소식 보러 가기 ↗</a><button type="button" onClick={()=>setReleaseNoticeOpen(false)}>닫기</button></div></dialog>
  <Chat/>
 </div>;
}
export default App;
