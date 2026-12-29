/* 戰場畫面：只負責畫圖和動畫，不含遊戲規則。
   const a=new Arena(元素,'warrior','mage'); a.hero(0,'archer'); await a.attack(0,[2,1]); a.reset() */
{
const INK='#2a1620',SKIN='#ffd3a8',STEEL='#d9dee3',STEEL2='#9aa6b2';
const TEAM=[{c:'#ffc93c',d:'#d9962a'},{c:'#1d9a92',d:'#0c6b67'}];
const eyes='<g class="eye"><ellipse cx="9" cy="-75" rx="2.8" ry="4.2" fill="#2a1620"/><ellipse cx="20" cy="-75" rx="2.8" ry="4.2" fill="#2a1620"/></g><path d="M12-66q3 2 6 0" stroke="#2a1620" stroke-width="2" fill="none" stroke-linecap="round"/>';
const legs=`<path d="M-15-28h13v23h5v5h-18zM3-28h13v23h5v5H3z" fill="${INK}"/>`;
const HERO={
 warrior:{name:'戰士',draw:t=>`${legs}
  <path d="M-18-62q18-9 38 0l5 38h-47z" fill="${t.c}"/><path d="M8-65q7 1 12 3l5 38H9z" fill="${t.d}"/>
  <path d="M-22-33h46l1 8h-48z" fill="${INK}"/><rect x="-3" y="-34" width="10" height="10" rx="2" fill="${STEEL}"/>
  <circle cx="4" cy="-79" r="22" fill="${SKIN}"/>${eyes}
  <path d="M-2-101q-24-22-36 2 16-6 20 10z" fill="#e8452c"/>
  <path d="M-19-76q-2-27 23-27t24 23H2v21q-18 0-21-17z" fill="${STEEL}"/><path d="M-19-76q0 17 21 17v-8q-16-1-21-9z" fill="${STEEL2}"/><path d="M-14-86q4-11 15-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g class="arm" style="transform-origin:16px -50px"><path d="M27-52l5-55 6-9 6 9-5 57z" fill="${STEEL}"/><path d="M38-116l6 9-5 57h-5z" fill="${STEEL2}"/><rect x="21" y="-55" width="25" height="7" rx="3" fill="#8a4b1f" transform="rotate(5 33 -51)"/><path d="M14-52q8-4 17 7" stroke="${t.d}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="32" cy="-43" r="7" fill="${SKIN}"/></g>
  <path d="M-33-58q14 1 19-6 6 7 19 6 1 29-19 38-20-9-19-38z" fill="${INK}"/><path d="M-28-54q10 0 14-4 5 4 14 4 0 21-14 28-14-7-14-28z" fill="${t.c}"/><path d="M-14-58q5 4 14 4 0 21-14 28z" fill="${t.d}"/>`},
 mage:{name:'魔法師',draw:t=>`
  <path d="M-15-64q18-8 34 0 3 34 14 62-32 6-62 0 12-30 14-62z" fill="${t.c}"/><path d="M9-66l10 2q3 34 14 62-9 2-18 2Q14-34 9-66z" fill="${t.d}"/>
  <path d="M-28-8q31 6 60 0l1 6q-32 6-62 0z" fill="#fff4df"/><path d="M-18-38q20 5 39 0" stroke="${INK}" stroke-width="5" fill="none"/>
  <circle cx="4" cy="-77" r="21" fill="${SKIN}"/>${eyes}
  <path d="M-16-73q8 10 20 7 12 3 20-5 3 27-15 39Q-10-44-16-73z" fill="#fff"/><path d="M12-61q3 3 7 0" stroke="${INK}" stroke-width="2" fill="none"/>
  <path d="M-18-87Q-15-128-34-141q34-2 57 53z" fill="${t.c}"/><path d="M-34-141q34-2 57 53l-15 2Q-2-130-34-141z" fill="${t.d}"/><ellipse cx="4" cy="-87" rx="36" ry="7.5" fill="${INK}"/><path d="M-18-94q20 7 38-1l3 8q-20 7-42 0z" fill="#e8452c"/>
  <g class="arm" style="transform-origin:14px -50px"><path d="M40-4L35-98" stroke="#8a4b1f" stroke-width="6" stroke-linecap="round"/><path d="M26-98q-3 12 9 13 12-1 9-15" stroke="#8a4b1f" stroke-width="5" fill="none" stroke-linecap="round"/><circle class="orb" cx="35" cy="-106" r="11" fill="#ff8fb0"/><circle cx="31" cy="-110" r="3.5" fill="#fff"/><path d="M12-54q12-2 24 8l-3 12Q18-34 10-44z" fill="${t.d}"/><circle cx="37" cy="-43" r="6.5" fill="${SKIN}"/></g>`},
 archer:{name:'弓箭手',draw:t=>`
  <path d="M-12-66q-26 26-25 56 14-2 26-10l8-40z" fill="${t.d}"/><g transform="rotate(-24 -20 -58)"><rect x="-29" y="-76" width="14" height="42" rx="5" fill="#8a4b1f"/><path d="M-26-76v-14M-19-76v-17" stroke="${STEEL}" stroke-width="2.5"/><path d="M-30-90l4-6 4 6v7h-8zM-23-93l4-6 4 6v7h-8z" fill="#e8452c"/></g>${legs}
  <path d="M-14-62q16-8 32 0l4 38h-40z" fill="#fff4df"/><path d="M8-65q6 1 10 3l4 38H9z" fill="#e6d3b3"/><path d="M-16-56L20-28" stroke="#8a4b1f" stroke-width="5"/><path d="M-18-30h39v7h-39z" fill="#8a4b1f"/>
  <circle cx="4" cy="-78" r="21" fill="${SKIN}"/>${eyes}
  <path d="M6-87q10 0 18 7-1-18-14-20z" fill="#8a4b1f"/>
  <path d="M-34-96q14-13 36-10 24 1 25 25-8-12-22-12-17 2-13 21 3 10 9 14-18 3-25-13-5-15-10-25z" fill="${t.c}"/><path d="M-24-71q-5-15-10-25 8 3 17 8 2 20 18 30-18 3-25-13z" fill="${t.d}"/>
  <g class="arm" style="transform-origin:12px -50px"><path d="M32-92Q66-50 32-8" stroke="#8a4b1f" stroke-width="6" fill="none" stroke-linecap="round"/><path class="string" d="M32-92L32-50 32-8" stroke="#fff" stroke-width="2" fill="none"/><path class="nock" d="M22-50h40m-7-5l9 5-9 5" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M12-53L46-50" stroke="${t.d}" stroke-width="10" stroke-linecap="round"/><circle cx="48" cy="-50" r="6.5" fill="${SKIN}"/></g>`}
};
const SCENE=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8452c"/><stop offset="1" stop-color="#ffa552"/></linearGradient></defs>
<rect width="400" height="230" fill="url(#sky)"/><circle cx="200" cy="112" r="52" fill="#ffdf8a"/>
<path d="M-10 60q26-16 52-2 20-14 40 2zM300 44q22-15 44-2 24-13 44 2z" fill="#ffb877"/>
<path d="M0 150l46-42 34 26 44-46 48 50 38-22 46 28 50-50 40 34 54-32v90H0z" fill="#d5573a"/>
<g fill="#a93a32"><path d="M0 172q60-24 130-8t140-4 130 4v40H0z"/><path d="M30 166v-46h-5v-12h8v6h6v-6h8v6h6v-6h8v12h-5v46zM350 164v-60l14-20 14 20v60z"/></g><path d="M364 84V66l16 6-16 6" fill="#ffc93c"/><path d="M364 84V66" stroke="#a93a32" stroke-width="2"/><rect x="39" y="128" width="7" height="12" rx="3.5" fill="#ffc93c"/><rect x="360" y="112" width="7" height="13" rx="3.5" fill="#ffc93c"/>
<path d="M0 188q200-20 400 0v42H0z" fill="#5b2434"/><path d="M0 188q200-20 400 0v6q-200-20-400 0z" fill="#8a3a41"/>
<g fill="#733040"><ellipse cx="205" cy="212" rx="34" ry="3.5"/><ellipse cx="30" cy="221" rx="22" ry="3"/><ellipse cx="376" cy="219" rx="20" ry="3"/></g>`;
const CSS=`.arena{position:relative;overflow:hidden}.arena svg{display:block;width:100%;height:100%}.arena .arm,.arena .act,.arena .hit{transform-box:view-box}
@media(prefers-reduced-motion:no-preference){.arena .idle{animation:ar-idle 1.5s ease-in-out infinite alternate}.arena .s1 .idle{animation-delay:-.7s}@keyframes ar-idle{to{transform:translateY(-3px)}}}`;
const star=(n,R,r)=>'M'+Array.from({length:n*2},(_,i)=>{const q=i%2?r:R,t=Math.PI*i/n;return(q*Math.sin(t)).toFixed(1)+' '+(-q*Math.cos(t)).toFixed(1)}).join('L')+'z';
const wait=ms=>new Promise(r=>setTimeout(r,ms));

class Arena{
 constructor(el,l='warrior',r='mage'){
  if(!document.getElementById('arena-css')){const s=document.createElement('style');s.id='arena-css';s.textContent=CSS;document.head.append(s)}
  el.classList.add('arena');this.busy=false;this.kind=[];
  el.innerHTML=`<svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMax slice" role="img" aria-label="兩位角色在夕陽下的城堡前對戰"><g class="cam">${SCENE}
   ${[0,1].map(i=>`<g class="s${i}" transform="${i?'translate(318 210) scale(-1 1)':'translate(82 210)'}"><ellipse cy="1" rx="36" ry="6" fill="#3a1424"/><g class="act"><g class="hit"><g class="idle"><g class="body"></g></g></g></g><g class="fx"></g></g>`).join('')}<g class="top"></g></g></svg>`;
  this.svg=el.firstChild;this.hero(0,l);this.hero(1,r);
 }
 q(i,s){return this.svg.querySelector(`.s${i} ${s}`)}
 hero(i,k){this.kind[i]=k;this.q(i,'.body').innerHTML=HERO[k].draw(TEAM[i])}
 reset(){for(const a of this.svg.getAnimations({subtree:true}))if(!(a instanceof CSSAnimation))a.cancel();this.svg.querySelectorAll('.fx,.top').forEach(g=>g.replaceChildren());[0,1].forEach(i=>this.hero(i,this.kind[i]))}
 add(g,html){const n=document.createElementNS('http://www.w3.org/2000/svg','g');n.innerHTML=html;g.append(n);return n}
 async attack(i,[a,b]){
  if(this.busy)return;this.busy=true;
  try{
   this.reset();
   const o=1-i,k=this.kind[i],win=a===4,miss=!a&&!b,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
   const act=this.q(i,'.act'),arm=this.q(i,'.arm'),fx=this.q(i,'.fx');
   const go=(e,f,duration,x={})=>e.animate(f,{duration,easing:'ease-in-out',fill:'forwards',...x}).finished.catch(()=>{});
   const T=(x,y=0,r=0)=>({transform:`translate(${x}px,${y}px) rotate(${r}deg)`}),R=r=>({transform:`rotate(${r}deg)`});
   if(!calm){
    const dodge=()=>{if(miss)go(this.q(o,'.hit'),[T(0),T(-34,-16,-10),T(0)],520)};
    if(k==='warrior'){
     go(arm,[R(0),R(-55)],260);await go(act,[T(0),T(-14)],260);
     await go(act,[T(-14),T(75,-34),T(152)],300,{easing:'ease-in'});dodge();
     const s=this.add(fx,`<path d="M150-128Q236-96 206-12Q214-88 150-128z" fill="${win?'#ffdf8a':'#fff'}"/>`);go(s,[{opacity:0},{opacity:1},{opacity:0}],330);
     await go(arm,[R(-55),R(88)],130,{easing:'ease-in'});
    }else if(k==='mage'){
     go(act,[T(0),T(0,-9)],420);go(arm,[R(0),R(-14)],420);
     const n=win?20:9+a*3+b,c=win?'#ffdf8a':'#ff8fb0';
     const p=this.add(fx,`<circle r="${n*1.7}" fill="${c}" opacity=".4"/><circle r="${n}" fill="${c}"/><circle r="${n*.5}" fill="#fff"/><path d="${star(4,n*1.6,n*.3)}" fill="#fff" opacity=".8"/>`);
     await go(p,[{transform:'translate(30px,-122px) scale(0)'},{transform:'translate(30px,-122px) scale(1)'}],420);
     go(arm,[R(-14),R(20)],150);setTimeout(dodge,170);
     await go(p,[{transform:'translate(30px,-122px) rotate(0)'},{transform:`translate(${miss?330:226}px,${miss?-190:-62}px) rotate(300deg)`}],miss?480:360,{easing:'ease-in'});p.remove();
    }else{
     const st=this.q(i,'.string'),nk=this.q(i,'.nock');
     st.setAttribute('d','M32-92L8-50 32-8');go(nk,[T(0),T(-22)],320);await go(act,[T(0),T(-7)],420);await wait(130);
     st.setAttribute('d','M32-92L32-50 32-8');nk.style.display='none';go(act,[T(-7),T(-12),T(0)],260);
     const p=this.add(fx,`${win?'<path d="M-66-7L30 0-66 7z" fill="#ffdf8a"/>':''}<path d="M-28 0h50" stroke="${INK}" stroke-width="4"/><path d="M20-7l15 7-15 7z" fill="${STEEL}"/><path d="M-32-6l12 6-12 6z" fill="#e8452c"/>`);
     setTimeout(dodge,90);await go(p,[T(50,-50),T(miss?340:206,miss?-190:-54)],miss?380:240,{easing:'linear'});p.remove();
    }
   }
   const word=win?'必殺！':miss?'揮空':a?'命中！':'擦傷',x=o?318:82;
   if(!miss){
    const z=win?74:18+a*13+b*4;
    const s=this.add(this.svg.querySelector('.top'),`<g transform="translate(${x} 150)"><path d="${star(win?14:9,z,z*.5)}" fill="${a?'#ffc93c':'#fff4df'}"/><path d="${star(win?14:9,z*.62,z*.32)}" fill="#fff"/></g>`);
    go(s,[{opacity:1},{opacity:1,offset:.5},{opacity:0}],win?650:380);
    if(!calm){
     if(a>1)go(this.svg.querySelector('.cam'),[T(0),T(-a*2,a),T(a*2,-a),T(-a,0),T(0)],300);
     const h=this.q(o,'.hit');
     if(win)go(h,[T(0),T(24,-44,-45),T(66,-16,-88)],620,{easing:'ease-out'});
     else go(h,[T(0),T(-6-a*7,0,-4-a*5),T(0)],360);
    }else if(win)go(this.q(o,'.hit'),[T(66,-16,-88),T(66,-16,-88)],1);
   }
   const t=this.add(this.svg.querySelector('.top'),`<g text-anchor="middle" font-weight="800" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke" font-family="ui-rounded,'SF Pro Rounded','PingFang TC','Noto Sans TC',sans-serif"><text x="200" y="${win?62:54}" font-size="${win?46:36}">${a}A${b}B</text><text x="200" y="${win?100:84}" font-size="${win?32:23}" fill="#ffdf8a">${word}</text></g>`);
   if(!calm)go(t,[{transform:'translateY(14px)',opacity:0},{transform:'translateY(0)',opacity:1}],180);
   if(!calm){
    if(k==='warrior'){await wait(170);go(arm,[R(88),R(0)],300);await go(act,[T(152),T(76,-26),T(0)],380)}
    else{go(arm,[R(k==='mage'?20:0),R(0)],250);if(k==='mage')go(act,[T(0,-9),T(0)],250);await wait(350)}
    if(win){await wait(150);await go(act,[T(0),T(0,-26),T(0),T(0,-26),T(0)],800)}
   }
   if(k==='archer')this.q(i,'.nock').style.display='';
   if(!win){await wait(calm?1200:500);await go(t,[{opacity:1},{opacity:0}],200);t.remove()}
  }finally{this.busy=false}
 }
}
Arena.HERO=HERO;window.Arena=Arena;
}
