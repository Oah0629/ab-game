/* 第一人稱戰場：0 是自己（畫面下方的手和武器），1 是對手（正面）。用法和 Arena 相同，不含遊戲規則。 */
{
const INK='#2a1620',SKIN='#ffd3a8',ST='#d9dee3',ST2='#9aa6b2',WOOD='#8a4b1f',WOOD2='#64330f',Y='#ffc93c',Y2='#d9962a',C='#1d9a92',D='#0c6b67',RED='#e8452c',PINK='#ff8fb0';
const star=(n,R,r)=>'M'+Array.from({length:n*2},(_,i)=>{const q=i%2?r:R,t=Math.PI*i/n;return(q*Math.sin(t)).toFixed(1)+' '+(-q*Math.cos(t)).toFixed(1)}).join('L')+'z';
const face=`<ellipse cx="-8" cy="-75" rx="2.8" ry="4.2" fill="${INK}"/><ellipse cx="8" cy="-75" rx="2.8" ry="4.2" fill="${INK}"/><path d="M-13-83l9 3M13-83l-9 3" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
const mouth=`<path d="M-4-65q4-2 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
const legs=`<path d="M-17-28h14v28h-18v-6q0-3 4-4zM3-28h14v18q4 1 4 4v6H3z" fill="${INK}"/>`;
/* 對手，正面，腳底中心是原點 */
const FOE={
 warrior:`${legs}<path d="M-22-60q22-10 44 0l3 36h-50z" fill="${C}"/><path d="M4-65q10 1 18 5l3 36H4z" fill="${D}"/><path d="M-24-34h48l1 8h-50z" fill="${INK}"/><rect x="-6" y="-35" width="12" height="10" rx="2" fill="${ST}"/>
  <circle cy="-78" r="22" fill="${SKIN}"/>${face}${mouth}
  <path d="M-4-100q-10-24 4-32 14 8 4 32z" fill="${RED}"/><path d="M-25-66q-6-39 25-39t25 39l-7 6q0-22-9-25-9 3-18 0-9 3-9 25z" fill="${ST}"/><path d="M4-105q27 2 21 39l-7 6q0-22-9-25l-5 1z" fill="${ST2}"/><path d="M-17-86q4-10 13-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g class="arm" style="transform-origin:-22px -52px"><path d="M-46-50l-5-52 7-11 7 11-1 52z" fill="${ST}"/><path d="M-44-113l7 11-1 52h-6z" fill="${ST2}"/><rect x="-55" y="-53" width="26" height="7" rx="3" fill="${WOOD}"/><path d="M-20-54q-10 2-20 12" stroke="${C}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="-42" cy="-41" r="7.5" fill="${SKIN}"/></g>
  <path d="M10-60q12 1 19-6 7 7 19 6 1 31-19 41-20-10-19-41z" fill="${INK}"/><path d="M15-56q8 0 14-4 6 4 14 4 0 23-14 31-14-8-14-31z" fill="${C}"/><path d="M29-60q6 4 14 4 0 23-14 31z" fill="${D}"/>`,
 mage:`<path d="M-19-62q19-9 38 0 3 34 16 62-35 7-70 0 13-28 16-62z" fill="${C}"/><path d="M6-66q7 1 13 4 3 34 16 62-9 2-19 3Q12-34 6-66z" fill="${D}"/><path d="M-32-8q32 7 64 0l3 8q-35 7-70 0z" fill="#fff4df"/><path d="M-21-37q21 6 42 0" stroke="${INK}" stroke-width="5" fill="none"/>
  <circle cy="-77" r="21" fill="${SKIN}"/>${face}<path d="M-21-73q8 10 21 6 13 4 21-6 3 32-21 46-24-14-21-46z" fill="#fff"/><path d="M4-68q10 1 17-5 3 32-21 46 8-20 4-41z" fill="#e6e0dc"/><path d="M-4-60q4 3 8 0" stroke="${INK}" stroke-width="2" fill="none"/>
  <path d="M-23-88q8-42 32-54-3 10 3 18 9 14 11 36z" fill="${C}"/><path d="M9-142q-3 10 3 18 9 14 11 36H8q4-26 1-54z" fill="${D}"/><ellipse cy="-88" rx="37" ry="8" fill="${INK}"/><path d="M-22-95q22 8 44 0l1 8q-23 8-46 0z" fill="${RED}"/>
  <g class="arm" style="transform-origin:-18px -50px"><path d="M-45-2l1-94" stroke="${WOOD}" stroke-width="6" stroke-linecap="round"/><path d="M-55-98q-1 13 11 13t11-13" stroke="${WOOD}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-44" cy="-106" r="12" fill="${PINK}"/><circle cx="-48" cy="-110" r="4" fill="#fff"/><path d="M-15-55q-16 0-28 10l5 11q14-6 24-6z" fill="${C}"/><circle cx="-44" cy="-40" r="7" fill="${SKIN}"/></g><path d="M16-56q16 6 18 22l-12 4q-4-10-10-14z" fill="${D}"/><circle cx="29" cy="-28" r="7" fill="${SKIN}"/>`,
 archer:`<path d="M-16-66q-26 24-24 58 40 10 80 0 2-34-24-58z" fill="${D}"/><g transform="rotate(20 24 -80)"><rect x="17" y="-94" width="15" height="34" rx="5" fill="${WOOD}"/><path d="M21-94v-12M28-94v-15" stroke="${ST}" stroke-width="2.5"/><path d="M17-106l4-6 4 6v7h-8zM24-109l4-6 4 6v7h-8z" fill="${RED}"/></g>${legs}
  <path d="M-19-61q19-9 38 0l3 37h-44z" fill="#fff4df"/><path d="M5-65q8 1 14 4l3 37H5z" fill="#e6d3b3"/><path d="M17-58L-18-30" stroke="${WOOD}" stroke-width="5"/><path d="M-22-32h44v8h-44z" fill="${WOOD}"/>
  <circle cy="-78" r="21" fill="${SKIN}"/><path d="M-18-84q10-3 20-14 6 12 17 14-3-18-18-18t-19 18z" fill="${WOOD}"/>${face}${mouth}
  <path d="M-19-55q-14-14-9-36 6-22 28-24 22 2 28 24 5 22-9 36l-6-6q9-12 6-26-4-13-19-13t-19 13q-3 14 6 26z" fill="${C}"/><path d="M0-115q22 2 28 24 5 22-9 36l-6-6q9-12 6-26-4-13-19-13z" fill="${D}"/>
  <g class="arm"><path d="M-40-96Q-68-50-40-6" stroke="${WOOD}" stroke-width="6.5" fill="none" stroke-linecap="round"/><path d="M-40-96L-40-6" stroke="#fff" stroke-width="2"/><path d="M-17-55L-50-50" stroke="${C}" stroke-width="11" stroke-linecap="round"/><circle cx="-53" cy="-50" r="7.5" fill="${SKIN}"/></g><g class="rest"><path d="M18-55q14 8 8 24" stroke="${D}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="25" cy="-28" r="7" fill="${SKIN}"/></g>
  <g class="aim" style="display:none"><path d="M17-53L39-57 20-61" stroke="${D}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="as" d="M-19-104L-24-52-19 0" stroke="#fff" stroke-width="1.6" opacity=".6" fill="none"/><g class="aa"><path d="M18-60L-24-50" stroke="${INK}" stroke-width="3.5"/><path d="M-36-47l12-8 2 9z" fill="${ST}"/></g><circle class="ah" cx="17" cy="-60" r="7" fill="${SKIN}"/><path d="M-19-104Q-39-52-19 0" stroke="${WOOD}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-16-52L-24-51" stroke="${C}" stroke-width="13" stroke-linecap="round"/><circle cx="-29" cy="-50" r="8" fill="${SKIN}"/></g>`
};
/* 自己的手和武器，直接用畫面座標 */
const fist=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-17 8l-8 60h56L19 6z" fill="${Y}"/><path d="M6 8l7 60h18L19 6z" fill="${Y2}"/><path d="M-20 8h42v10h-42z" fill="${INK}"/><rect x="-20" y="-17" width="42" height="28" rx="12" fill="${SKIN}"/><path d="M-9-16v15M1-17v17M11-16v15" stroke="#d99a68" stroke-width="2.5" stroke-linecap="round"/></g>`;
const ME={
 warrior:`<g class="off"><path d="M-30 142q48 4 74-14 30 20 78 14 6 74-26 128H-10q-28-48-20-128z" fill="${INK}"/><path d="M-20 152q42 2 64-12 26 16 68 12 2 66-24 118H0q-24-48-20-118z" fill="${Y}"/><path d="M44 140q26 16 68 12 2 66-24 118H44z" fill="${Y2}"/><path d="${star(4,26,9)}" transform="translate(44 196)" fill="#fff4df"/></g>
  <g class="wp" style="transform-origin:330px 262px"><path d="M306 196L268 66l4-24 18 16 40 130z" fill="${ST}"/><path d="M272 42l18 16 40 130-12 4z" fill="${ST2}"/><path d="M301 180L277 78" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M288 203l54-17 4 12-54 17z" fill="${WOOD}"/><path d="M314 198l14-4 16 52-14 4z" fill="${WOOD2}"/>${fist(332,222,-16)}</g>`,
 mage:`<g class="off">${fist(62,214,20)}<circle cx="60" cy="176" r="15" fill="${PINK}" opacity=".45"/><path d="${star(4,15,4)}" transform="translate(60 176)" fill="#fff"/></g>
  <g class="wp" style="transform-origin:335px 262px"><path d="M340 262L308 98" stroke="${WOOD}" stroke-width="15" stroke-linecap="round"/><path d="M346 262L315 100" stroke="${WOOD2}" stroke-width="5"/><path d="M280 88q2 27 27 22t18-30" stroke="${WOOD}" stroke-width="11" fill="none" stroke-linecap="round"/><g class="orb"><circle cx="300" cy="74" r="32" fill="${PINK}" opacity=".35"/><circle cx="300" cy="74" r="22" fill="${PINK}"/><circle cx="292" cy="66" r="7" fill="#fff"/></g>${fist(332,214,-12)}</g>`,
 archer:`<g class="wp" style="transform-origin:300px 262px"><path class="str" d="M292 28L300 140 330 252" stroke="#fff" stroke-width="2.5" fill="none"/><path d="M292 28Q236 146 330 252" stroke="${WOOD}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M294 32Q244 146 332 250" stroke="${WOOD2}" stroke-width="4" fill="none"/><g class="arw"><path d="M338 172L238 124" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M244 116l-26-2 17 20z" fill="${ST}"/><path d="M340 162l20 18-26 0z" fill="${RED}"/></g>${fist(271,158,14)}</g><g class="off">${fist(356,200,-28)}</g>`
};
const SCENE=`<defs><linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${RED}"/><stop offset="1" stop-color="#ffa552"/></linearGradient></defs>
<rect x="-200" y="-150" width="800" height="152" fill="${RED}"/><rect x="-200" width="800" height="170" fill="url(#fsky)"/><circle cx="200" cy="92" r="72" fill="#ffdf8a"/>
<path d="M-20 52q28-18 58-2 22-14 44 2zM312 38q24-16 48-2 24-13 50 2z" fill="#ffb877"/>
<path d="M-200 170V110l90-30 80 46 58-44 50 46 42-22 70 36h20l60-34 50 24 60-50 56 44 90-34 74 30v48z" fill="#d5573a"/>
<g fill="#a93a32"><path d="M-200 176v-22q200-18 400 0t400 0v22z"/><path d="M22 160V88h-8V70h12v8h9v-8h13v8h9v-8h12v18h-8v72zM332 160V86l22-32 22 32v74z"/></g><path d="M354 56V32l22 8-22 8" fill="${Y}"/><rect x="37" y="102" width="9" height="16" rx="4.5" fill="${Y}"/><rect x="349" y="98" width="10" height="17" rx="5" fill="${Y}"/>
<path d="M-200 164q400-16 800 0v250h-800z" fill="#5b2434"/><path d="M168 158h64l150 260H18z" fill="#733040"/><path d="M-200 164q400-16 800 0v5q-400-16-800 0z" fill="#8a3a41"/><g fill="#8a4350"><ellipse cx="182" cy="172" rx="9" ry="1.8"/><ellipse cx="236" cy="188" rx="14" ry="2.5"/><ellipse cx="146" cy="212" rx="22" ry="4"/></g>`;
const CSS=`.fp{position:relative;overflow:hidden}.fp svg{display:block;width:100%;height:100%}
@media(prefers-reduced-motion:no-preference){.fp .idle{animation:fp-i 1.5s ease-in-out infinite alternate}.fp .hold{animation:fp-h 1.9s ease-in-out infinite alternate}@keyframes fp-i{to{transform:translateY(-3px)}}@keyframes fp-h{to{transform:translate(-2px,5px)}}}`;
/* 招式圖示，中心在原點，約 48 見方 */
const ICONS={
 stun:`<path d="${star(5,22,9)}" fill="${Y}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-5 3a6 6 0 1 1 6 5" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 shield:`<path d="M-19-17q11 1 19-6 8 7 19 6 2 29-19 40-21-11-19-40z" fill="${ST}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M0-23q8 7 19 6 2 29-19 40z" fill="${ST2}"/><path d="${star(4,12,4)}" fill="${Y}"/>`,
 peek:`<path d="M-15 21q15-9 30 0z" fill="${WOOD}"/><circle cy="-3" r="19" fill="${PINK}" stroke="${INK}" stroke-width="2.5"/><circle cx="-7" cy="-10" r="4.5" fill="#fff"/><path d="${star(4,10,3)}" transform="translate(4 1)" fill="#fff"/>`,
 fog:`<path d="M-15 8a10 10 0 0 1 1-20 14 14 0 0 1 26-1 11 11 0 0 1 3 21z" fill="#f4f0fa" stroke="${INK}" stroke-width="2.5"/><path d="M-19 15h26M-9 21h26" stroke="#d9d3e6" stroke-width="4" stroke-linecap="round"/>`,
 double:[-8,8].map(q=>`<g transform="translate(${q*.7} ${q})"><path d="M-19 9L13-9" stroke="${WOOD}" stroke-width="4"/><path d="M20-13l-14 1 7 11z" fill="${ST}" stroke="${INK}" stroke-width="1.5"/><path d="M-22 5l10 0-4 11z" fill="${RED}"/></g>`).join(''),
 eye:`<path d="M-23 0Q0-26 23 0 0 26-23 0z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle r="10" fill="${Y}"/><circle r="5" fill="${INK}"/><path d="M-23-10Q0-32 23-10" stroke="${WOOD}" stroke-width="5" fill="none" stroke-linecap="round"/>`
};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const TX=(x,y=0,s=1,r=0)=>({transform:`translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`});

class ArenaFP{
 constructor(el,l='warrior',r='mage'){
  if(!document.getElementById('fp-css')){const s=document.createElement('style');s.id='fp-css';s.textContent=CSS;document.head.append(s)}
  el.classList.add('fp');this.busy=false;this.kind=[l,r];
  el.innerHTML=`<svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMax slice" role="img" aria-label="第一人稱視角，對手站在正前方，下方是你的武器"><g class="cam">${SCENE}<g transform="translate(200 206) scale(1.22)"><ellipse cy="1" rx="42" ry="6" fill="#3a1424"/><g class="act"><g class="hit"><g class="idle foe"></g></g></g></g><g class="fx"></g></g><g class="hands"><g class="hold me"></g></g><g class="top"></g></svg>`;
  this.svg=el.firstChild;this.reset();
 }
 $(s){return this.svg.querySelector(s)}
 hero(i,k){this.kind[i]=k;this.$(i?'.foe':'.me').innerHTML=i?FOE[k]:k==='archer'?ME[k]:`<g transform="translate(0 -16)">${ME[k]}</g>`}
 reset(){for(const a of this.svg.getAnimations({subtree:true}))if(!(a instanceof CSSAnimation))a.cancel();this.$('.fx').replaceChildren();this.$('.top').replaceChildren();[0,1].forEach(i=>this.hero(i,this.kind[i]))}
 add(g,html){const n=document.createElementNS('http://www.w3.org/2000/svg','g');n.innerHTML=html;this.$(g).append(n);return n}
 go(e,f,duration,x={}){return e.animate(f,{duration,easing:'ease-in-out',fill:'forwards',...x}).finished.catch(()=>{})}
 /* onhit 在打中的瞬間呼叫，讓遊戲同步公布結果 */
 async attack(i,[a,b],onhit,label){
  if(this.busy)return;this.busy=true;
  try{
   this.reset();
   const r={a,b,win:a===4,miss:!a&&!b,calm:matchMedia('(prefers-reduced-motion:reduce)').matches};
   if(!r.calm)await(i?this.foeMove(r):this.myMove(r));
   onhit?.();if(i)this.hurtMe(r);else this.hurtFoe(r);
   const word=i?(r.win?'被擊倒！':r.miss?'閃過了':a?'被命中！':'擦傷'):(r.win?'必殺！':r.miss?'揮空':a?'命中！':'擦傷');
   const t=this.add('.top',`<g text-anchor="middle" font-weight="800" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke" font-family="ui-rounded,'SF Pro Rounded','PingFang TC','Noto Sans TC',sans-serif"><text x="74" y="52" font-size="38">${label||`${a}A${b}B`}</text><text x="74" y="82" font-size="23" fill="#ffdf8a">${label&&a+b?'迷霧中':word}</text></g>`);
   if(!r.calm){this.go(t,[{transform:'translateY(12px)',opacity:0},{transform:'none',opacity:1}],160);await wait(260);await this.back(i,r)}
   if(!r.win){await wait(r.calm?1200:450);await this.go(t,[{opacity:1},{opacity:0}],180);this.reset()}
  }finally{this.busy=false}
 }
 /* 招式：i 是施展的人，k 是招式；note 是結果文字；blocked 表示被對方的盾擋下；k 為 skip 表示被震暈跳過 */
 async skill(i,k,{title,note='',blocked=false},onhit){
  if(this.busy)return;this.busy=true;
  try{
   this.reset();
   const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,self=k==='shield'||k==='double'||k==='skip',on=self?i:1-i,[x,y]=on?[200,104]:[200,176];
   const pop=(e,d=260)=>calm?0:this.go(e,[{transform:'scale(.2)',opacity:0},{transform:'scale(1.15)',opacity:1,offset:.7},{transform:'scale(1)',opacity:1}],d);
   if(!calm&&k!=='skip'){const c=i?this.$('.act'):this.$('.hands');await this.go(c,[TX(0),TX(0,-14),TX(0)],300)}
   const icon=(n,z)=>`<circle r="${17*z}" fill="${INK}" opacity=".55"/><g transform="scale(${z*.62})">${ICONS[n]}</g>`;
   const g=this.add('.top',`<g transform="translate(${x} ${y})"><g class="em0"></g></g>`),put=h=>{const n=document.createElementNS('http://www.w3.org/2000/svg','g');n.innerHTML=h;g.querySelector('.em0').append(n);return n};
   if(blocked){
    const e=put(icon(k,1.7));pop(e);await wait(calm?0:320);
    const w=put(`<g transform="scale(1.9)">${ICONS.shield}</g>`);pop(w,200);if(!calm)this.go(e,[{transform:'none',opacity:1},{transform:'translate(50px,-50px) rotate(80deg)',opacity:0}],420);
   }else if(k==='stun'||k==='skip'){
    if(k==='stun'&&!calm){this.go(on?this.$('.hit'):this.$('.cam'),[TX(0),TX(-7,0,1,-4),TX(7,0,1,4),TX(0)],420)}
    const cy=on?-54:-90,R=on?58:120;
    for(let n=0;n<6;n++){const st=put(`<path d="${star(5,on?12:19,on?5:8)}" fill="${Y}" stroke="${INK}" stroke-width="2"/>`),P=Array.from({length:13},(_,q)=>{const t=(n/6+q/12)*2*Math.PI;return TX(R*Math.cos(t),cy+R*.28*Math.sin(t),.8+.25*Math.sin(t))});if(calm)st.style.transform=P[0].transform;else this.go(st,P,1500,{easing:'linear'})}
   }else if(k==='fog'){
    for(let n=0;n<9;n++){const px=(n*67%9-4)*(on?18:42),py=(n%3-1)*(on?26:34)-(on?0:50),f=put(`<g transform="translate(${px} ${py})"><circle r="${on?27:46}" fill="#d9d3e6" opacity=".82"/><circle cx="-7" cy="-7" r="${on?17:30}" fill="#f4f0fa" opacity=".8"/></g>`);if(!calm)this.go(f,[{transform:`translateX(${n%2?70:-70}px)`,opacity:0},{transform:'none',opacity:1}],420+n*30)}
   }else{
    const e=put((k==='shield'?`<g transform="scale(${on?2.3:3})">${ICONS.shield}</g>`:icon(k,on?2:2.2)));pop(e);
    if(k==='eye'||k==='peek'){const r=put(`<circle r="44" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="16 9"/>`);if(!calm)this.go(r,[TX(0,0,1.9,0),TX(0,0,1,120)],600)}
   }
   onhit?.();
   const t=this.add('.top',`<g text-anchor="middle" font-weight="800" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke" font-family="ui-rounded,'SF Pro Rounded','PingFang TC','Noto Sans TC',sans-serif"><text x="80" y="48" font-size="34">${title}</text><text x="80" y="76" font-size="20" fill="#ffdf8a">${blocked?'被擋下！':note}</text></g>`);
   if(!calm)this.go(t,[{transform:'translateY(12px)',opacity:0},{transform:'none',opacity:1}],160);
   await wait(note||blocked?1500:1200);
   if(!calm)await this.go(this.$('.top'),[{opacity:1},{opacity:0}],200);
   this.reset();
  }finally{this.busy=false}
 }
 /* 直接擺出某一方倒下的結局 */
 fallen(i){this.reset();const r={a:4,b:0,win:true,miss:false,calm:matchMedia('(prefers-reduced-motion:reduce)').matches};if(i)this.hurtFoe(r);else this.hurtMe(r)}
 /* 我攻擊：東西往畫面深處飛，越遠越小 */
 async myMove({a,b,win,miss}){
  const wp=this.$('.wp'),k=this.kind[0],dodge=()=>miss&&this.go(this.$('.hit'),[TX(0),TX(46,0,1,14),TX(46,0,1,14),TX(0)],620);
  if(k==='warrior'){
   await this.go(wp,[TX(0),TX(34,12,1,24)],300);dodge();
   const s=this.add('.fx',`<path d="M322 44Q190 74 92 190 176 92 322 44z" fill="${win?'#ffdf8a':'#fff'}"/>`);this.go(s,[{opacity:0},{opacity:0,offset:.3},{opacity:1,offset:.6},{opacity:0}],420);
   await this.go(wp,[TX(34,12,1,24),TX(-70,-34,.92,-58)],190,{easing:'ease-in'});
  }else if(k==='mage'){
   await this.go(wp,[TX(0),TX(16,16,1,8)],330);this.go(this.$('.orb'),[{opacity:1},{opacity:0}],80);
   const n=20+a*3+b,c=win?'#ffdf8a':PINK,p=this.add('.fx',`<circle r="${n*1.6}" fill="${c}" opacity=".4"/><circle r="${n}" fill="${c}"/><path d="${star(4,n*1.5,n*.35)}" fill="#fff"/>`);
   this.go(wp,[TX(16,16,1,8),TX(-22,-14,1,-9)],150);setTimeout(dodge,110);
   await this.go(p,[TX(290,82,1.25),miss?TX(118,40,.18,300):TX(200,124,.5,300)],miss?480:370,{easing:'ease-out'});p.remove();
  }else{
   const st=this.$('.str'),aw=this.$('.arw'),of=this.$('.off');
   st.setAttribute('d','M292 28L352 188 330 252');this.go(aw,[TX(0),TX(14,8)],300);await this.go(of,[TX(-14,-8),TX(4,2)],330);await wait(150);
   st.setAttribute('d','M292 28L300 140 330 252');aw.style.display='none';this.go(this.$('.wp'),[TX(0),TX(6,8),TX(0)],220);this.go(of,[TX(4,2),TX(20,16)],160);
   const p=this.add('.fx',`${win?'<path d="M0 0l130 50-122-70z" fill="#ffdf8a"/>':''}<path d="M100 48L10 5" stroke="${INK}" stroke-width="6"/><path d="M14-4l-26-3 18 19z" fill="${ST}"/><path d="M98 38l22 18-28 0z" fill="${RED}"/>`);setTimeout(dodge,60);
   await this.go(p,[TX(232,122,1),miss?TX(112,56,.14):TX(203,128,.3)],miss?380:260,{easing:'ease-out'});p.remove();
  }
 }
 /* 對手攻擊：對手或飛行物往鏡頭逼近，越近越大 */
 async foeMove({a,b,win,miss}){
  const k=this.kind[1],act=this.$('.act'),arm=this.$('.arm');
  const lean=()=>miss&&this.go(this.$('.cam'),[TX(0),TX(-44,8,1,-5),TX(-44,8,1,-5),TX(0)],700);
  const col=win?'#ffdf8a':'#fff';
  if(k==='warrior'){
   this.go(arm,[TX(0),TX(0,0,1,26)],320);await this.go(act,[TX(0),TX(0,-5,.93)],320);
   lean();await this.go(act,[TX(0,-5,.93),TX(0,-22,1.3),TX(0,48,1.75)],330,{easing:'ease-in'});
   const s=this.add('.fx',`<path d="${miss?'M-10 60Q60 120 70 240 20 140-10 60z':'M40-10Q250 60 380 236 190 110 40-10z'}" fill="${col}"/>`);this.go(s,[{opacity:0},{opacity:1},{opacity:0}],340);
   await this.go(arm,[TX(0,0,1,26),TX(0,0,1,-120)],140,{easing:'ease-in'});
  }else if(k==='mage'){
   this.go(act,[TX(0),TX(0,-9)],420);this.go(arm,[TX(0),TX(0,-6,1,8)],420);
   const n=11+a*2+b,c=win?'#ffdf8a':PINK,p=this.add('.fx',`<circle r="${n*1.6}" fill="${c}" opacity=".4"/><circle r="${n}" fill="${c}"/><path d="${star(4,n*1.5,n*.35)}" fill="#fff"/>`);
   await this.go(p,[TX(158,66,0),TX(158,66,1.1)],420);this.go(arm,[TX(0,-6,1,8),TX(4,4,1,-18)],140);setTimeout(lean,90);
   await this.go(p,[TX(158,66,1.1),miss?TX(-70,130,5,240):TX(200,140,6,240)],miss?520:430,{easing:'cubic-bezier(.6,0,.9,.5)'});p.remove();
  }else{
   const aim=this.$('.aim'),str=this.$('.as'),pull=q=>{str.setAttribute('d',`M-19-104L${-24+41*q} ${-52-8*q}-19 0`)};
   arm.style.display=this.$('.rest').style.display='none';aim.style.display='';pull(0);
   this.go(this.$('.aa'),[TX(-20,5),TX(0)],300);this.go(this.$('.ah'),[TX(-36,8),TX(0)],300);
   for(let q=1;q<=10;q++){await wait(30);pull(q/10)}
   await this.go(act,[TX(0),TX(0,-3,1.04)],330);
   pull(0);this.$('.aa').style.display='none';this.go(this.$('.ah'),[TX(0),TX(9,-3)],90);this.go(act,[TX(0,-3,1.04),TX(0,2,.98),TX(0)],220);
   /* 箭尾留在遠處變細，箭頭靠近變大；角度永遠跟著飛行方向 */
   const x0=163,y0=147,[x1,y1]=miss?[-60,92]:[104,246],an=Math.atan2(y1-y0,x1-x0)*180/Math.PI,c=win?'#ffdf8a':'#fff';
   const at=(q,sx,sy)=>({transform:`translate(${x0+(x1-x0)*q}px,${y0+(y1-y0)*q}px) rotate(${an}deg) scale(${sx},${sy})`});
   const p=this.add('.fx',`<path d="M-10-7L-66 0-10 7z" fill="${c}" opacity="${win?.85:.35}"/><path d="M-9-2.2L-58-.7v1.4L-9 2.2z" fill="${INK}"/><path d="M-52-.5l-4-1.1-8 0 4 1.1v1l-4 1.1 8 0 4-1.1z" fill="${RED}"/><path d="M0 0L-15-6.5-11 0z" fill="${ST}"/><path d="M0 0L-15 6.5-11 0z" fill="${ST2}"/>`);
   setTimeout(lean,60);
   await this.go(p,[at(.04,.3,.4),at(1,miss?3:2,miss?3.2:3.4)],miss?430:340,{easing:'cubic-bezier(.45,0,.85,.6)'});p.remove();
  }
 }
 hurtFoe({a,b,win,miss,calm}){
  if(miss)return;const z=win?82:20+a*14+b*4,n=win?14:9;
  const s=this.add('.fx',`<g transform="translate(200 128)"><path d="${star(n,z,z*.5)}" fill="${a?Y:'#fff4df'}"/><path d="${star(n,z*.62,z*.32)}" fill="#fff"/></g>`);
  this.go(s,[{opacity:1},{opacity:1,offset:.5},{opacity:0}],win?650:380);
  const h=this.$('.hit');
  if(win){if(calm)this.go(h,[TX(66,-14,.92,-88),TX(66,-14,.92,-88)],1);else this.go(h,[TX(0),TX(28,-46,.95,-45),TX(66,-14,.92,-88)],650,{easing:'ease-out'})}
  else if(!calm)this.go(h,[TX(0),TX(0,-4-a*3,.95-a*.035,-3-a*2),TX(0)],380);
  if(!calm&&a>1)this.go(this.$('.cam'),[TX(0),TX(-a*2,a),TX(a*2,-a),TX(0)],260);
 }
 hurtMe({a,b,win,miss,calm}){
  if(miss)return;
  const f=this.add('.top',`<rect width="400" height="230" fill="#8c0f1c"/>`);this.go(f,[{opacity:a?.2+a*.09:.16},{opacity:0}],win?700:420);
  if(a){const q=[[352,48],[44,150],[336,176]].slice(0,Math.min(a,3)).map(([x,y],i)=>`<path transform="translate(${x} ${y}) rotate(${i*50}) scale(${.8+a*.15})" d="M0 0l-22-14-6-20M0 0l8-28 18-10M0 0l30 8 12 18M0 0l-8 26-20 10M8-28l-10-12M30 8l14-8" stroke="#fff" stroke-width="2.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`).join('');const c=this.add('.top',q);if(!win)this.go(c,[{opacity:.95},{opacity:.95,offset:.6},{opacity:0}],900)}
  if(win){
   const lid=this.add('.top',`<path class="u" d="M-20-10h440v62q-220 42-440 0z" fill="#1a0c14"/><path class="d" d="M-20 240h440v-54q-220-42-440 0z" fill="#1a0c14"/>`);
   if(!calm){this.go(lid.querySelector('.u'),[TX(0,-100),TX(0,-100),TX(0,-46)],1000);this.go(lid.querySelector('.d'),[TX(0,90),TX(0,90),TX(0,16)],1000);
    this.go(this.$('.cam'),[TX(0),TX(20,-20,1.1,6),TX(96,-46,1.2,22)],850,{easing:'ease-in'});this.go(this.$('.hands'),[TX(0),TX(30,170,1,20)],600)}
   else{this.$('.u').style.transform='translateY(-46px)';this.$('.d').style.transform='translateY(16px)'}
  }else if(!calm){const m=3+a*3;this.go(this.$('.cam'),[TX(0),TX(-m,m),TX(m,-m/2),TX(-m/2,0),TX(0)],340);this.go(this.$('.hands'),[TX(0),TX(m*1.5,m*2.5),TX(0)],380)}
 }
 async back(i,{win}){
  const k=this.kind[i],at=(e,ms)=>{const c=getComputedStyle(e).transform;return this.go(e,[{transform:c==='none'?'translate(0)':c},{transform:'translate(0)'}],ms)};
  if(i){if(k==='archer'){this.$('.aim').style.display='none';this.$('.arm').style.display=this.$('.rest').style.display=''}at(this.$('.arm'),330);await at(this.$('.act'),380);if(win){await wait(350);await this.go(this.$('.act'),[TX(0),TX(0,-22),TX(0),TX(0,-22),TX(0)],760)}}
  else{at(this.$('.wp'),330);if(k==='archer')at(this.$('.off'),330);if(k==='mage')this.go(this.$('.orb'),[{opacity:0},{opacity:1}],330);await wait(340);if(k==='archer')this.$('.arw').style.display='';if(win)await this.go(this.$('.hands'),[TX(0),TX(0,-26),TX(0),TX(0,-26),TX(0)],760)}
 }
}
ArenaFP.ICONS=ICONS;
ArenaFP.HEROES={warrior:'戰士',mage:'魔法師',archer:'弓箭手'};
ArenaFP.portrait=k=>`<svg viewBox="-62 -146 124 150" aria-hidden="true">${FOE[k].replaceAll(C,Y).replaceAll(D,Y2)}</svg>`;
window.ArenaFP=ArenaFP;
}
