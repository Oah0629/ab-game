/* 遊戲規則（純計算，沒有畫面和連線）。
   每人一份行動紀錄 acts：猜測是 "1234"，招式是 "!stun"、"!peek7"（數字）、"!eye2"（第幾位，0 起算）。
   對手的手機回覆 reps，位置和 acts 對齊：猜測 [A,B]，迷霧中只有 [A+B]，透視／鷹眼是 [1或0]。
   兩支手機用同樣的紀錄推算，所以回合、能量和效果一定一致。 */
{
const HEROES=['warrior','mage','archer'],MAX=5;
const SKILLS={
 stun:{hero:'warrior',name:'震暈',cost:4,tip:'對方下次不能猜'},
 shield:{hero:'warrior',name:'舉盾',cost:2,tip:'擋掉對方下一個招式'},
 peek:{hero:'mage',name:'透視',cost:3,tip:'查一個數字在不在答案裡',pick:'0123456789'},
 fog:{hero:'mage',name:'迷霧',cost:2,tip:'對方下次只看得到總數'},
 double:{hero:'archer',name:'連射',cost:4,tip:'這回合可以猜兩次'},
 eye:{hero:'archer',name:'鷹眼',cost:2,tip:'查某一位是奇數或偶數',pick:'1234'}
};
const valid=s=>typeof s==='string'&&/^\d{4}$/.test(s)&&new Set(s).size===4;
const parse=s=>{const m=typeof s==='string'&&/^!(?:(stun|shield|fog|double)|(peek)(\d)|(eye)([0-3]))$/.exec(s);return m?{k:m[1]||m[2]||m[4],x:m[3]??m[5]??''}:null};
const validAct=s=>valid(s)||!!parse(s);
function judge(secret,guess){let a=0,b=0;for(let i=0;i<4;i++){if(secret[i]===guess[i])a++;else if(secret.includes(guess[i]))b++}return[a,b]}
/* need 是 simulate 給的「等回覆的行動」 */
function reply(secret,need){
 if(need.k==='peek')return[secret.includes(need.x)?1:0];
 if(need.k==='eye')return[+secret[+need.x]%2];
 const[a,b]=judge(secret,need.v);return need.fog&&a<4?[a+b]:[a,b];
}
/* 現在能不能用這招；不能時回傳原因 */
function cannot(p,k,turn){
 const s=SKILLS[k];
 if(s.hero!==p.hero)return'不是這個角色的招式';
 if(turn.used)return'每回合只能用一招';
 if(turn.guessed)return'要在猜之前用';
 if(p.e<s.cost)return`還差 ${s.cost-p.e} 點能量`;
 if(k==='stun'&&p.stunned)return'震暈不能連續兩回合用';
 if(k==='shield'&&p.shield)return'盾牌還在';
 return'';
}
/* players[0] 是先手：{hero,acts,reps}。回傳 {over|turn,waiting,need,p,t,ev} */
function simulate(players,special){
 const p=players.map(x=>({hero:x.hero,e:0,shield:false,fog:false,stun:false,stunned:false,win:false,pos:0})),ev=[];
 for(;;)for(const i of[0,1]){
  const me=p[i],op=p[1-i],{acts,reps}=players[i];
  if(me.stun){me.stun=false;if(!(i===1&&op.win)){me.stunned=false;ev.push({i,skip:true});continue}}
  if(special)me.e=Math.min(MAX,me.e+1);
  const t={left:1,used:'',guessed:0};
  while(t.left>0){
   const act=acts[me.pos],rep=reps[me.pos];
   if(act===undefined)return{turn:i,p,t,ev};
   const s=parse(act);
   if(s){
    if(!special||cannot(me,s.k,t)){me.pos++;continue}
    const blocked=op.shield;
    if(!blocked&&SKILLS[s.k].pick&&!rep?.length)return{turn:i,waiting:true,need:{pos:me.pos,...s},p,t,ev};
    me.pos++;me.e-=SKILLS[s.k].cost;t.used=s.k;
    if(blocked)op.shield=false;
    else if(s.k==='stun')op.stun=true;
    else if(s.k==='shield')me.shield=true;
    else if(s.k==='fog')op.fog=true;
    else if(s.k==='double')t.left=2;
    ev.push({i,...s,blocked,rep:blocked?[]:rep||[]});
   }else{
    if(!rep?.length)return{turn:i,waiting:true,need:{pos:me.pos,v:act,fog:me.fog},p,t,ev};
    const fog=me.fog;me.fog=false;me.pos++;t.left--;t.guessed++;
    ev.push({i,v:act,rep,fog});
    if(rep.length>1&&rep[0]===4){me.win=true;t.left=0}
    else if(special&&!(rep[0]+(rep[1]||0)))me.e=Math.min(MAX,me.e+1);
   }
  }
  me.stunned=t.used==='stun';
  if(i===1&&(me.win||op.win))return{over:true,p,t,ev};
 }
}
const Rules={HEROES,MAX,SKILLS,valid,parse,validAct,judge,reply,cannot,simulate};
if(typeof module!=='undefined')module.exports=Rules;else window.Rules=Rules;
}
