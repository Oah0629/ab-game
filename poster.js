/* 主頁主視覺：決戰場面。角色造型取自 arena.js 的 Arena.HERO。 */
{
const INK='#2a1620',Y={c:'#ffc93c',d:'#d9962a'},T={c:'#1d9a92',d:'#0c6b67'},RED='#e8452c';
const star=(n,R,r)=>'M'+Array.from({length:n*2},(_,i)=>{const q=i%2?r:R*(i%4?.72:1),t=Math.PI*i/n;return(q*Math.sin(t)).toFixed(1)+' '+(-q*Math.cos(t)).toFixed(1)}).join('L')+'z';
const fierce=s=>s.replace(/<path d="M12-66q3 2 6 0"[^>]*>/,`<path d="M10-64q5-4 10 0" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M2-84l10 4M27-84l-9 4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`);
const arm=(s,r)=>s.replace(/<g class="arm" style="transform-origin:(-?\d+)px (-?\d+)px">/,(_,x,y)=>`<g transform="rotate(${r} ${x} ${y})">`);
const leap=s=>s.replace(/<path d="M-15-28h13[^>]*>/,`<path d="M-14-32L0-24-22-8-46-8-48-18-28-20zM2-32L20-32 30-14 26 2 38 6 36 12 14 8 16-10z" fill="${INK}"/>`);
const CX=212,CY=118;
/* 兩軍的長槍與旗幟 */
const army=(x0,dir,c)=>Array.from({length:13},(_,i)=>{const x=x0+dir*i*11,h=17+(i*7%5)*3,y=203-(12-i)*.9;return`<path d="M${x} ${y}v-${h}l-2-1 2-7 2 7-2 1" fill="#4a1526" stroke="#4a1526" stroke-width="1.6"/><circle cx="${x}" cy="${y-5}" r="4.6" fill="#4a1526"/>${i%4===1?`<path d="M${x} ${y-h-14}v16l${dir*13}-4-4-4 4-4z" fill="${c}"/><path d="M${x} ${y-h-14}v${h+10}" stroke="#4a1526" stroke-width="1.8"/>`:''}`}).join('');
const embers=Array.from({length:26},(_,i)=>{const x=(i*97+31)%396,y=(i*61+17)%236+18,s=1.4+(i*5%4)*.8;return`<path class="em" style="animation-delay:${-(i*.37%3).toFixed(2)}s" d="M${x} ${y-s*1.6}l${s} ${s*1.6}-${s} ${s*1.6}-${s}-${s*1.6}z" fill="${x>250?'#9ff0e2':i%3?'#ffc93c':'#ff8a4a'}"/>`}).join('');
const rays=Array.from({length:18},(_,i)=>{const a=i*20*Math.PI/180,b=a+.13,R=420;return`M${CX} ${CY}L${(CX+R*Math.cos(a)).toFixed(0)} ${(CY+R*Math.sin(a)).toFixed(0)} ${(CX+R*Math.cos(b)).toFixed(0)} ${(CY+R*Math.sin(b)).toFixed(0)}z`}).join('');
window.poster=()=>{
 const H=Arena.HERO,war=leap(arm(fierce(H.warrior.draw(Y)),46)),mag=arm(fierce(H.mage.draw(T)),30),arc=fierce(H.archer.draw(Y));
 return `<defs><linearGradient id="ps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b0f26"/><stop offset=".38" stop-color="#8c1f2e"/><stop offset=".62" stop-color="#e8452c"/><stop offset=".78" stop-color="#ffa552"/></linearGradient>
  <linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1424" stop-opacity="0"/><stop offset="1" stop-color="#3a1424"/></linearGradient>
  <radialGradient id="pg"><stop offset="0" stop-color="#fff4df"/><stop offset=".3" stop-color="#ffdf8a" stop-opacity=".95"/><stop offset="1" stop-color="#ffb03c" stop-opacity="0"/></radialGradient></defs>
 <rect width="400" height="300" fill="url(#ps)"/><path d="${rays}" fill="#ffc46b" opacity=".2"/><circle cx="${CX}" cy="${CY}" r="150" fill="url(#pg)" opacity=".75"/>
 <path d="M0 0h400v34q-20 20-46 8-14 24-44 10-18 18-42 0-24 14-48-6-26 16-48-2-22 22-50 4-26 20-50 2-34 18-72-8z" fill="#1f0a1d"/><path d="M0 0h400v18q-30 18-60 4-30 18-64 0-40 16-76-2-36 18-70 2-40 18-68 2-34 12-62-4z" fill="#13060f"/>
 <path class="bolt" d="M346 30l-18 36 13-1-17 36 40-49-14 1 14-23z" fill="#d6fff6"/><path class="bolt" style="animation-delay:-2.3s" d="M386 24l-10 24 8-1-10 24 24-33-9 1 8-15z" fill="#9ff0e2"/>
 <path d="M0 196l40-54 26 22 40-34 44 46 50-26 48 30 40-44 38 32 36-30 38 40v60H0z" fill="#b8382f"/>
 <g fill="#7c2230"><path d="M300 206v-70h-6v-15h9v7h7v-7h8v7h7v-7h9v15h-6v18h18v-44l-5 0 17-28 17 28h-5v44h14v-26h-5v-13h8v6h6v-6h7v77z"/></g><g fill="#ffc93c"><rect x="308" y="146" width="6" height="12" rx="3"/><rect x="354" y="122" width="7" height="13" rx="3.5"/><rect x="384" y="146" width="5" height="10" rx="2.5"/></g>
 <path d="M0 204q200-20 400 0v96H0z" fill="#6b1f30"/>${army(6,1,'#ffc93c')}${army(394,-1,'#3cc4b4')}
 <path d="M-4 300V176l18-10 12 6 22-9 20 9 4 26 16 22 6 80z" fill="#33101f"/><path d="M14 166l12 6 22-9 20 9-28 7z" fill="#8a3a41"/><path d="M40 179l-8 40 14 30" stroke="#54202f" stroke-width="3" fill="none"/>
 <g transform="translate(40 172) scale(.74)"><g class="bob" style="animation-delay:-.6s">${arc}</g></g>
 <path d="M94 132L176 96" stroke="#fff4df" stroke-width="9" opacity=".25"/><path d="M118 121l54-23" stroke="${INK}" stroke-width="2.6"/><path d="M180 94l-12 1 4 8z" fill="#d9dee3"/><path d="M112 119l8-3 3 7-10 4z" fill="${RED}"/>
 <path d="M0 262q90-34 200-16 116-20 200 10v44H0z" fill="#3a1424"/>
 <path d="M212 246l-14 12 10 8-30 20M212 246l18 14-8 10 34 18M212 246l-44 8-20 14M212 246l50 4 18 12" stroke="#ff9d3c" stroke-width="3.5" fill="none" stroke-linejoin="round"/><path d="M212 246l-14 12 10 8M212 246l18 14-8 10" stroke="#ffe9a8" stroke-width="1.6" fill="none"/>
 <g fill="#54202f"><path d="M168 236l10-14 9 12-6 9zM246 234l12-10 7 12-12 7zM190 214l7-8 6 9-8 5zM236 208l6-9 7 7-6 8z"/></g><g fill="#8a3a41"><path d="M168 236l10-14 2 12zM246 234l12-10-3 11zM190 214l7-8 0 8z"/></g>
 <ellipse cx="122" cy="262" rx="50" ry="7" fill="#1f0a14"/><ellipse cx="308" cy="266" rx="58" ry="8" fill="#1f0a14"/>
 <g transform="translate(112 226) rotate(9) scale(1.42)"><g class="bob"><path d="M-10-62Q-46-66-66-44-54-42-50-34-66-32-74-18-40-12-16-30z" fill="${RED}"/><path d="M-10-50Q-40-46-50-34-66-32-74-18-40-12-16-30z" fill="#b92f1b"/>${war}</g></g>
 <g transform="translate(312 262) rotate(4) scale(-1.4 1.4)"><g class="bob" style="animation-delay:-1s">${mag}</g></g>
 <path d="M66 40Q176 26 206 112 160 62 66 40z" fill="#fff" opacity=".85"/>
 <g transform="translate(${CX} ${CY})"><ellipse rx="86" ry="22" fill="none" stroke="#fff4df" stroke-width="2.5" opacity=".6" transform="rotate(-24)"/><g class="clash"><path d="${star(14,66,17)}" fill="#ffc93c"/><path d="${star(12,45,13)}" fill="#ff8fb0" transform="rotate(11)"/><path d="${star(10,36,12)}" fill="#fff"/></g></g>
 ${embers}<rect y="232" width="400" height="69" fill="url(#pf)"/>`;
};
}
