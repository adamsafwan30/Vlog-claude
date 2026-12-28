// Bahagian kongsi: masa, babak, kapsyen, cip bab, kad produk
import * as K from './lib.js';export * from './lib.js';
const {X,INK,cl,lerp,rg,eo,back,S,E,at,sh,rr,el,ln,txt,tag,badge,hero,rays,confetti}=K;
await document.fonts.load('800 90px Baloo');
const V='/videos/'+window.VID;
export const TM=await(await fetch(V+'/timing.json')).json();export const Ls=Object.fromEntries(TM.lines.map(l=>[l.id,l]));
export const W=(id,i)=>Ls[id].words[i].s,st=id=>typeof id==='number'?id:Ls[id].start-.1,end=TM.total,P=d=>new Path2D(d);
export const cam=(cx,cy,z,r,f)=>{X.save();X.translate(540,960);X.scale(z,z);if(r)X.rotate(r);X.translate(-cx,-cy);f();X.restore()};
const shots=[];export const shot=(a,b,u,wipe)=>shots.push({a,b,u,wipe});
/* gambar produk sebenar: letak videos/<id>/produk.png (atau .jpg). Kalau tiada, kad kosong bertanda dilukis */
let IM=null;for(const n of['produk.png','produk.jpg']){const r=await fetch(V+'/'+n);if(r.ok){IM=await createImageBitmap(await r.blob());break}}
export const foto=()=>IM;let KAD='#ffffff';export const kad=c=>{KAD=c};
export function produk(x,y,w,h,k=1,r=0){if(k<=.01)return;at(x,y,k,r,()=>{X.fillStyle=INK;X.fill(rr(-w/2-12,-h/2-12,w+24,h+44,60));sh(rr(-w/2,-h/2,w,h,50),IM?KAD:'#ffffff',10);if(IM){const s=Math.min((w-50)/IM.width,(h-50)/IM.height);X.drawImage(IM,-IM.width*s/2,-IM.height*s/2,IM.width*s,IM.height*s)}
  else{X.setLineDash([34,26]);ln(rr(-w/2+34,-h/2+34,w-68,h-68,34),'#b7b3cc',9);X.setLineDash([]);const z=Math.min(w,h)/620;at(0,-90*z,z,0,()=>{sh(rr(-120,-70,240,170,30),'#e6e3f2',10,0,'#8f8aad');sh(rr(-46,-104,92,44,12),'#e6e3f2',10,0,'#8f8aad');sh(el(0,16,52),'#fff',10,0,'#8f8aad')});txt('GAMBAR PRODUK',0,90*z,62*z,'#8f8aad');txt('SEBENAR DI SINI',0,156*z,62*z,'#8f8aad')}})}
export const note=(s,y=1800)=>{X.font='800 34px Baloo';X.textAlign='center';X.textBaseline='middle';X.lineWidth=9;X.lineJoin='round';X.strokeStyle=INK;X.strokeText(s,540,y);X.fillStyle='#fff';X.fillText(s,540,y)};
export const save=(t,a)=>{const s=S(t,a,.3);if(s>0)at(930,1600,s*(1+.06*Math.sin(t*9)),0,()=>{sh('M-62-100H62Q74-100 74-88V104L0 46L-74 104V-88Q-74-100-62-100Z','#ffd21f',12);txt('SIMPAN',0,-26,34,INK)})};
export const arrow=(t,a)=>{const r=S(t,a,.3);if(r>0)at(170,1600+Math.sin(t*10)*24,r,0,()=>sh('M-34-110H34V10H88L0 112L-88 10H-34Z','#ffd21f',12))};
export const glow=(x,y,r,c,a=1)=>{const g=X.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');X.save();X.globalAlpha*=a;X.fillStyle=g;X.fillRect(x-r,y-r,r*2,r*2);X.restore()};
let CH=[];export const bab=a=>{CH=a};
function chip(t){CH.forEach(([s,a,b],i)=>{const A=st(a),B=st(b);if(t<A||t>=B)return;const k=S(t,A+.12,.3);if(k<=0)return;X.font='800 54px Baloo';const T=X.measureText(s).width+128;at(540,190,k,0,()=>{X.fillStyle=INK;X.fill(rr(-T/2-8,-50,T+16,108,54));sh(rr(-T/2,-52,T,96,48),'#ffffff',8);sh(el(-T/2+48,-4,36),'#ff4d5a',7);txt(String(i+1),-T/2+48,-4,48,'#fff');txt(s,-T/2+98,-4,54,INK,'left')})})}
const caps=[];for(const l of TM.lines){let c=[];const fl=()=>{if(c.length)caps.push({w:c,l});c=[]};for(const w of l.words){const n=c.reduce((a,q)=>a+q.w.length+1,0);if(c.length>=3||(c.length&&n+w.w.length>16))fl();c.push(w);if(/[.,?!]$/.test(w.w))fl()}fl()}
caps.forEach((c,i)=>{c.s=c.w[0].s-.03;const n=caps[i+1];c.e=Math.min(c.w.at(-1).e+.2,n?n.w[0].s-.03:1e9)});
function caption(t){const c=caps.find(c=>t>=c.s&&t<c.e);if(!c)return;let on=0;c.w.forEach((w,i)=>{if(t>=w.s-.02)on=i});const ws=c.w.map(w=>w.w.replace(/[.,]/g,''));X.font='800 100px Baloo';X.textBaseline='middle';X.textAlign='left';const sp=26,wd=ws.map(w=>X.measureText(w).width),tot=wd.reduce((a,b)=>a+b)+sp*(ws.length-1);
  at(540,1292,(.8+.2*back(cl((t-c.s)/.15)))*Math.min(1,960/tot),0,()=>{let x=-tot/2;const xs=wd.map(w=>{const q=x;x+=w+sp;return q});X.lineJoin='round';X.strokeStyle=X.fillStyle=INK;X.lineWidth=26;ws.forEach((w,i)=>{X.strokeText(w,xs[i],8);X.strokeText(w,xs[i],0)});ws.forEach((w,i)=>{X.fillStyle=i===on?'#ffe23d':'#ffffff';X.fillText(w,xs[i],0)})})}
const WC=['#ff4d5a','#ffd21f','#3f9dff','#8a63f2','#ff8a3d'];
function wipe(p,c){const x=lerp(-2300,1700,p);for(const[o,q]of[[-90,INK],[0,WC[c%5]]]){X.fillStyle=q;X.beginPath();X.moveTo(x+o,-20);X.lineTo(x+1500-o,-20);X.lineTo(x+1900-o,1940);X.lineTo(x+400+o,1940);X.fill()}}
export function mula(){let n=0;shots.forEach(s=>{if(s.wipe)s.c=n++});window.frame=t=>{const i=Math.max(0,shots.findLastIndex(s=>t>=s.a)),s=shots[i],l=t-s.a;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.clearRect(0,0,1080,1920);const z=!s.wipe&&i?1+.1*(1-eo(cl(l/.22))):1;X.save();X.translate(540,960);X.scale(z,z);X.translate(-540,-960);s.u(t,l);X.restore();chip(t);shots.forEach(q=>{if(q.wipe&&Math.abs(t-q.a)<.17)wipe((t-q.a+.17)/.34,q.c)});caption(t)};window.ready=1}
