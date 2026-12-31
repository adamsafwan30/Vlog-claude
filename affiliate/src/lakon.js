// Lakonan kongsi: pelekat produk sebenar, watak kecil, babak produk dan penutup
import * as C from './core.js';import{latar,muat,mata,mulut}from'./benda.js';
const{X,INK,S,E,at,sh,rr,el,ln,al,hero,rays,confetti,tag,W,shot,st,end,note,save,arrow,mix,hash}=C;
export const gbr=n=>muat('/thumbnail/gambar/'+n+'.png');
const SIM=new Map();
function siap(im,h,o){const k=h+'|'+o;let m=SIM.get(im);if(!m)SIM.set(im,m={});if(m[k])return m[k];const w=h*im.width/im.height,p=o+16,mk=()=>new OffscreenCanvas(w+p*2,h+p*2),bay=c=>{const b=mk(),g=b.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,p,p,w,h);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,b.width,b.height);return b},a=bay(INK),q=bay('#ffffff'),r=mk(),g=r.getContext('2d');
  for(const[s,d,dy]of[[a,o+8,6],[q,o,0]])for(let i=0;i<40;i++){const z=i/40*6.2832;g.drawImage(s,Math.cos(z)*d,Math.sin(z)*d+dy)}g.imageSmoothingQuality='high';g.drawImage(im,p,p,w,h);return m[k]=r}
/* produk sebenar dengan garis putih; h = tinggi piksel, asal di tengah */
export const pelekat=(im,x,y,h,k=1,r=0,o=11)=>{if(k<=.01)return;const c=siap(im,h,o);at(x,y,k,r,()=>X.drawImage(c,-c.width/2,-c.height/2))};
export const watak=BJ=>(t,o)=>hero({x:540,y:1800,s:.55,t,...BJ,mouth:'smile',eye:'open',look:[0,-1],L:[-175,-240],R:[175,-240],shadow:0,...o});
export const penutup=(im,h,c1,c2,BJ)=>shot(st('cta'),end+1,(t,l)=>{rays(c1,c2,t,540,800);pelekat(im,540,800,h,S(l,.05,.3),Math.sin(t*2)*.03);tag('TENGOK HARGA',540,330,104,'#ffe23d',INK,S(t,W('cta',4)-.05,.3),-.03);hero({x:540,y:1745,s:.47,t,...BJ,mouth:'grin',eye:'happy',L:[-205,-560+Math.sin(t*10)*22],R:[205,-560-Math.sin(t*10)*22],lb:-1,rb:1});arrow(t,W('cta',1)-.05);save(t,W('cta',7)-.05)},1);
export{kuman,sisa,api}from'./benda.js';
