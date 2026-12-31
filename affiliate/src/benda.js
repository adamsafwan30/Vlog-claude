// Benda kongsi: latar, bingkai foto, telefon, lengan
import {X,INK,at,sh,rr,el,ln,txt,mix,hash} from './lib.js';
export const latar=(a,b)=>{X.fillStyle=a;X.fillRect(-300,-300,1700,2600);X.fillStyle=b;X.fill(el(540,820,650))};
export const muat=async u=>createImageBitmap(await(await fetch(u)).blob());
/* gambar tanpa bingkai, asal di tengah */
export const gam=(im,x,y,w,r=0,k=1)=>{if(k<=.01)return;at(x,y,k,r,()=>{const h=w*im.height/im.width;X.imageSmoothingQuality='high';X.drawImage(im,-w/2,-h/2,w,h)})};
/* foto penuh dalam bingkai */
export const bingkai=(im,x,y,w,k=1,r=0)=>{if(k<=.01)return;const h=w*im.height/im.width;at(x,y,k,r,()=>{X.fillStyle=INK;X.fill(rr(-w/2-12,-h/2-12,w+24,h+44,56));X.save();X.clip(rr(-w/2,-h/2,w,h,46));X.imageSmoothingQuality='high';X.drawImage(im,-w/2,-h/2,w,h);X.restore();ln(rr(-w/2,-h/2,w,h,46),INK,10)})};
export const mata=(d,y,m,t,s=1)=>{for(const q of[-1,1]){if(m==='happy')ln(`M${q*d-18*s} ${y+6}q${18*s}-${26*s} ${36*s} 0`,INK,9);else{sh(el(q*d,y,20*s,25*s),'#fff',7);X.fillStyle=INK;X.fill(el(q*d+Math.sin(t*2)*3,y+3,m==='shock'?5*s:10*s));if(m==='mad')ln(`M${q*(d-24*s)} ${y-22*s}L${q*(d+24*s)} ${y-40*s}`,INK,9);if(m==='bosan')ln(`M${q*d-24*s} ${y-6}h${48*s}`,INK,10)}}};
export const mulut=(m,y,s=1)=>{if(m==='smile')ln(`M${-28*s} ${y}Q0 ${y+26*s} ${28*s} ${y}`,INK,10);else if(m==='flat')ln(`M${-24*s} ${y+6}H${24*s}`,INK,10);else if(m==='sad')ln(`M${-26*s} ${y+18}Q0 ${y-10} ${26*s} ${y+18}`,INK,10);else sh(el(0,y+10,18*s,22*s),'#7a1f3d',7)};
export function telefon(x,y,s,{t=0,m='open',b=.4,mouth='smile',r=0}={}){at(x,y,s,r,()=>{sh(rr(-150,-300,300,600,50),'#24263f',11);X.save();X.clip(rr(-128,-276,256,552,34));X.fillStyle='#e9f3ff';X.fillRect(-140,-290,280,580);X.fillStyle=b<.25?'#ff6b6b':'#59e08a';X.fillRect(-140,276-552*b,280,560);X.restore();sh(rr(-36,-262,72,20,10),INK,0);mata(52,-70,m,t);mulut(mouth,-6);txt(Math.round(b*100)+'%',0,150,84,INK)})}
/* lengan bawah melintang, tapak tangan di kanan. pergelangan di (0,0) */
export function lengan(x,y,s,{r=0,skin='#d79a6b',baju='#12b8a4',flip=1}={}){at(x,y,[s*flip,s],r,()=>{const d=mix(skin,'#8a3b4a',.28);
  for(let i=0;i<4;i++)sh(rr(250,-128+i*62,210-Math.abs(i-1.2)*26,62,31),skin,10);
  sh('M-760-150L-60-104Q40-96 90-120Q190-150 290-130Q330-120 330 0Q330 130 270 132Q160 140 90 112Q30 98-60 108L-760 160Z',skin,11,()=>{X.fillStyle=d;X.globalAlpha=.55;X.fill(new Path2D('M-760 80Q-100 60 60 70Q200 100 340 60V240H-760Z'));X.globalAlpha=1});
  sh('M110-104Q120-210 210-250Q262-262 262-214Q220-190 220-112Z',skin,10);ln('M20-70Q36-10 18 62',d,8);ln('M46-74Q64-10 44 66',d,8);
  sh('M-800-200H-430Q-400 0-430 210H-800Z',baju,11)})}
export const kartu=(x,y,w,h,k,c='#fff')=>{if(k>.01)at(x,y,k,0,()=>{X.fillStyle=INK;X.fill(rr(-w/2-8,-h/2-8,w+16,h+34,50));sh(rr(-w/2,-h/2,w,h,44),c,9)})};
/* kuman / serpihan bermuka */
export const kuman=(x,y,s,t,c='#7bd23f',m='mad')=>at(x,y,s,Math.sin(t*6+x)*.12,()=>{for(let i=0;i<9;i++){const a=i/9*6.283;ln(`M${Math.cos(a)*60} ${Math.sin(a)*60}L${Math.cos(a)*88} ${Math.sin(a)*88}`,INK,20);ln(`M${Math.cos(a)*60} ${Math.sin(a)*60}L${Math.cos(a)*86} ${Math.sin(a)*86}`,c,9)}sh(el(0,0,66),c,9);mata(24,-10,m,t,.8);mulut(m==='mad'?'open':'sad',22,.7)});
export const sisa=(i,x,y,s=1,r=0)=>at(x,y,s*(.7+hash(i)*.6),r+hash(i+3)*6,()=>i%3===0?sh(el(0,0,26,17),'#c98a4b',7):i%3===1?sh('M-24 14L0-24L24 12Z','#f1b24a',7):sh('M-20-14q18-16 34 0t-4 28t-30-6Z','#9aa0b8',7));
/* nyala api */
export const api=(x,y,s,t)=>at(x,y,s,0,()=>{const q=Math.sin(t*13)*10;sh(`M0 120C-90 120-110 30-60-30C-50 0-30 10-20 0C-40-60 ${q}-110 20-150C20-90 100-50 90 40C86 96 50 120 0 120Z`,'#ff7a2e',10);sh(`M0 118C-46 118-52 62-20 26C-8 48 4 40 ${8+q*.5}-20C50 20 60 118 0 118Z`,'#ffe23d',0)});
