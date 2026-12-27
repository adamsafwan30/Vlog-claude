import * as K from './lib.js';
const {X,INK,cl,lerp,rg,eio,eo,back,S,E,hash,mix,dark,at,sh,rr,el,ln,txt,al,hose,hero,rays,speed,confetti,ring,street,badge,tag,cat}=K;
await document.fonts.load('800 90px Baloo');
const img=async s=>{const i=new Image();i.src=s;await i.decode();return i};const BOT=await img('/assets/botol.png'),BR=BOT.width/BOT.height;
const TM=await(await fetch('/src/timing.json')).json();const Ls=Object.fromEntries(TM.lines.map(l=>[l.id,l]));
const W=(id,i)=>Ls[id].words[i].s,st=id=>Ls[id].start-.1,end=TM.total;
const cam=(cx,cy,z,r,f)=>{X.save();X.translate(540,960);X.scale(z,z);if(r)X.rotate(r);X.translate(-cx,-cy);f();X.restore()};
const shots=[];const shot=(a,b,u,wipe)=>shots.push({a,b,u,wipe});
const P=d=>new Path2D(d);

/* botol sebenar (gambar penjual). asal di tapak botol, h = tinggi piksel */
function bottle(x,y,h,r=0,sq=1){at(x,y,[2-sq,sq],r,()=>{const w=h*BR;X.save();X.shadowColor='rgba(20,10,50,.35)';X.shadowBlur=34;X.shadowOffsetY=16;X.drawImage(BOT,-w/2,-h,w,h);X.restore()})}
const note=(s,y=1420)=>{X.font='800 34px Baloo';X.textAlign='center';X.textBaseline='middle';X.lineWidth=9;X.lineJoin='round';X.strokeStyle=INK;X.strokeText(s,540,y);X.fillStyle='#fff';X.fillText(s,540,y)};

/* ===== watak kecil ===== */
const eyes2=(d,y,w,h,mood,t)=>{for(const q of[-1,1]){sh(el(q*d,y,w,h),'#fff',6);X.fillStyle=INK;const p=mood==='shock'?.32:.5;X.fill(el(q*d+(mood==='shock'?0:Math.sin(t*2)*3),y+3,w*p,h*p));if(mood==='smug')ln(`M${q*(d-w)} ${y-h-2}L${q*(d+w)} ${y-h-14}`,INK,8)}};
function oil(x,y,s,{mood='smug',t=0,flat=1,seed=0}={}){const w=Math.sin(t*6+seed)*.03;at(x,y,[s*flat*(1+w),s/Math.max(1,flat*.92)*(1-w)],0,()=>{sh('M-112 0C-122-66-84-126-8-130C70-134 122-74 112 0Q0 22-112 0Z','#dd9b1f',9,()=>{X.fillStyle='#b26f10';X.fill(P('M30-140C90-80 80-20-120 4V40H140V-140Z'));X.fillStyle='#f3cc62';X.fill(el(-56,-92,22,11,-.6))});
  if(flat<1.5){eyes2(34,-66,18,22,mood,t);if(mood==='smug')ln('M-26-26Q4 0 32-32',INK,8);else if(mood==='shock')sh(el(2,-24,13,16),'#7a1f3d',6);else ln('M-22-18Q2-36 26-18',INK,8)}else{for(const q of[-1,1])ln(`M${q*30-14} -58q14-16 28 0`,INK,7);ln('M-18-32Q2-16 22-34',INK,7)}})}
function water(x,y,s,{mood='sad',t=0,r=0,seed=0}={}){at(x,y,[s*(1+Math.sin(t*9+seed)*.04),s*(1-Math.sin(t*9+seed)*.04)],r,()=>{sh('M0-178C44-120 92-84 92-34C92 6 50 12 0 12S-92 6-92-34C-92-84-44-120 0-178Z','#5cc8ff',9,()=>{X.fillStyle='#2f9fe0';X.fill(P('M40-190C120-80 80 0-20 20H140V-190Z'));X.fillStyle='#fff';X.fill(el(-44,-66,13,24,.4))});eyes2(26,-50,15,19,mood,t);if(mood==='shock')sh(el(0,-18,10,13),'#7a1f3d',6);else ln(mood==='smile'?'M-16-22Q0-4 16-22':'M-14-14Q0-26 14-14',INK,8)})}
function mol(x,y,s,r,{t=0,seed=0,face=1}={}){at(x,y,s,r,()=>{const w=Math.sin(t*7+seed)*8,d=`M0 40q${-30-w} 26 0 52t0 52t0 48`;ln(d,INK,40);ln(d,'#ffd21f',22);sh(el(0,0,58),'#3f9dff',9,()=>{X.fillStyle='#2474d6';X.fill(el(30,28,56));X.fillStyle='#8fd0ff';X.fill(el(-24,-28,13,9,-.6))});if(face){for(const q of[-1,1]){X.fillStyle='#fff';X.fill(el(q*20,-6,12,15));X.fillStyle=INK;X.fill(el(q*20,-4,6,8))}ln('M-14 20Q0 34 14 20',INK,7)}})}
/* keratan rentas cermin */
function slab(y,label=1,cl2=0){sh(rr(-120,y,1320,170,0),mix('#bfe3ee','#c9f6ff',cl2),10,()=>{X.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<4;i++)X.fill(P(`M${60+i*330} ${y+180}L${200+i*330} ${y-10}H${250+i*330}L${110+i*330} ${y+180}Z`))});if(label)txt('CERMIN',905,y+84,64,'#3f7f99')}
function wiperX(x,y,s,face){/* bilah wiper dari sisi */at(x,y,s,0,()=>{sh('M-14 0L-30-70H30L14 0Z','#2b2740',8);sh(rr(-62,-120,124,56,16),'#565a72',9);ln('M0-120L70-330',INK,48);ln('M0-120L70-330','#8a90aa',28);if(face)eyes2(24,-92,13,15,'sad',0)})}

/* ===== pandangan pemandu ===== */
const WS=P('M10 306Q540 216 1070 306L1190 1190Q540 1118 -110 1190Z');
function carFront(x,y,s){at(x,y,s,0,()=>{al(.35,()=>{X.fillStyle='#000';X.fill(el(0,8,250,26))});for(const q of[-1,1])sh(rr(q*160-36,-70,72,80,14),INK,0);sh('M-150-250Q-140-300-100-300H100Q140-300 150-250L190-170H-190Z','#7fb4e6',9);sh(rr(-220,-186,440,140,40),'#ff4d5a',9,()=>{X.fillStyle='#c93443';X.fillRect(-230,-100,460,80)});sh(rr(-80,-128,160,46,14),INK,0);for(const q of[-1,1])sh(el(q*160,-126,42),'#fffbe0',8)})}
function pov(t,o={}){const{glare=0,smear=0,fog=0,fogUp=0,w=null,rain=1,eye='open',car=.4,rainbow=0,ac=0,spray=0,sky=['#10153d','#4253a3'],scratch=0,kitty=0,press=0,brow=0,dry=0}=o,day=sky[0]==='#45b8f5';
  X.fillStyle='#262140';X.fillRect(-300,-300,1700,2600);X.save();X.clip(WS);
  const g=X.createLinearGradient(0,200,0,800);g.addColorStop(0,sky[0]);g.addColorStop(1,sky[1]);X.fillStyle=g;X.fillRect(-200,100,1500,1200);
  for(let i=-1;i<10;i++){const h=130+hash(i+4)*270,x=i*128-30;if(i===4)continue;X.fillStyle=day?(i%2?'#8fb8d9':'#a3c8e4'):i%2?'#1c2358':'#222b68';X.fillRect(x,790-h,118,h);X.fillStyle=day?'#d9eefb':'#ffd97a';for(let r=0;r<Math.floor(h/52)-1;r++)for(let c=0;c<3;c++)if(hash(i*31+r*7+c)>.55)X.fillRect(x+16+c*34,790-h+22+r*50,18,24)}
  X.fillStyle=day?'#7fd06a':'#1f3a4d';X.fillRect(-200,780,1500,500);X.fillStyle=day?'#6d7390':'#3b4064';X.fill(P('M496 780H584L1420 1300H-340Z'));ln('M496 780L-340 1300M584 780L1420 1300','#cfd6ee',8);
  for(let i=0;i<6;i++){const p=Math.pow((i/6+t*.55)%1,2.4),y=782+p*470;X.fillStyle='#ffe58a';X.fill(P(`M${540-2-p*13} ${y}H${540+2+p*13}L${540+3+p*18} ${y+6+p*80}H${540-3-p*18}Z`))}
  for(let i=0;i<4;i++){const p=Math.pow((i/4+t*.55)%1,2.6),x=488-p*760,y=784+p*330,s=.1+p*1.5;at(x,y,s,0,()=>{ln('M0 0V-430Q0-470 50-470H110',INK,24);ln('M0 0V-430Q0-470 50-470H110','#6f78a8',12);sh(el(122,-462,34,16),'#ffe9a8',6)})}
  const cs=lerp(.13,.78,car*car),cx=lerp(566,850,car*car),cy=lerp(800,1075,car*car);if(car>0)carFront(cx,cy,cs);
  if(kitty)cat(kitty.x,kitty.y,kitty.s,{t,run:1});
  if(rain)for(let i=0;i<60;i++){const f=(t*2.4+hash(i))%1,x=hash(i+30)*1300-60-f*70;ln(`M${x} ${150+f*1100}l-10 70`,'rgba(190,215,255,.55)',5)}
  /* titis di cermin */
  if(rain)for(let i=0;i<34;i++){const f=(t*.35+hash(i+3))%1,x=20+hash(i+50)*1040,y=290+hash(i+70)*830+f*46;al(.8*Math.min(1,f*5)*(1-f),()=>{X.fillStyle='#d5e9ff';X.fill(el(x,y,9+hash(i)*9,12+hash(i)*12));X.fillStyle='#fff';X.fill(el(x-3,y-5,4))})}
  if(car>0)for(const q of[-1,1]){const x=cx+q*160*cs,y=cy-126*cs,r=lerp(100,620,glare)*(.4+car*.7);X.save();X.globalCompositeOperation='lighter';const h=X.createRadialGradient(x,y,2,x,y,r);h.addColorStop(0,'rgba(255,250,215,1)');h.addColorStop(.1,'rgba(255,240,190,.75)');h.addColorStop(.35,`rgba(255,226,150,${.18+.2*glare})`);h.addColorStop(.7,'rgba(255,215,130,.08)');h.addColorStop(1,'rgba(255,220,140,0)');X.fillStyle=h;X.fillRect(x-r,y-r,r*2,r*2);if(glare>.2){X.translate(x,y);X.rotate(.3+Math.sin(t)*.05);for(let i=0;i<8;i++){X.rotate(Math.PI/4);X.fillStyle=`rgba(255,246,205,${.38*glare})`;X.fill(P(`M0-16L${r*(i%2?.8:1.25)} 0L0 16Z`))}}X.restore()}
  const PV=[[215,1205],[650,1205]];
  if(smear>0){X.fillStyle=`rgba(206,214,228,${.30*smear})`;X.fillRect(-200,100,1500,1200);for(const[px,py]of PV)for(let i=0;i<9;i++){X.lineWidth=20+hash(i+px)*26;X.lineCap='round';X.strokeStyle=`rgba(236,232,214,${smear*(.16+hash(i*3+px)*.2)})`;X.beginPath();X.arc(px,py,170+i*62,-Math.PI/2-.55+hash(i)*.25,-.18-hash(i+9)*.2);X.stroke()}}
  if(rainbow>0){const C=['#ff5d6c','#ffb02e','#ffe95c','#59e08a','#4fb4ff','#b07bff'];for(const[px,py]of PV)for(let k=0;k<2;k++)C.forEach((c,i)=>{X.lineCap='round';X.lineWidth=17;X.globalAlpha=.6*rainbow;X.strokeStyle=c;X.beginPath();X.arc(px,py,420+k*230+i*15+Math.sin(t*3+i)*3,-Math.PI/2-.4,-Math.PI/2-.4+1.5*rainbow);X.stroke();X.globalAlpha=1})}
  if(scratch>0)for(let i=0;i<9;i++){X.lineWidth=5;X.strokeStyle='rgba(255,255,255,.85)';X.beginPath();const a=-.35-hash(i)*.2;X.arc(PV[i%2][0],PV[i%2][1],260+i*62,a-1.1*scratch,a);X.stroke()}
  if(spray>0)for(const x0 of[300,760])for(let k=-1;k<2;k++)for(let i=0;i<9;i++){const f=((t*2.4+i/9+k*.37+x0)%1);if(f>spray*1.2)continue;const x=x0+k*f*210+Math.sin(i*7+k)*18,y=1190-Math.sin(f*2.2)*760;al(1-f*.5,()=>sh(el(x,y,12+f*15),'#ffb07c',5,()=>{X.fillStyle='#fff';X.fill(el(x-4,y-4,4))}))}
  if(fog>0){const y=lerp(1250,-100,fogUp),f=X.createLinearGradient(0,y-260,0,y+60);f.addColorStop(0,`rgba(232,240,248,${.9*fog})`);f.addColorStop(1,'rgba(232,240,248,0)');X.fillStyle=f;X.fillRect(-200,100,1500,1200)}
  if(w!==null){const A=lerp(1.42,-.55,w);for(const[px,py]of PV)at(px,py,1,A,()=>{ln('M0 0V-330',INK,34);ln('M0 0V-330','#565a72',16);ln('M0-150V-610',INK,30);ln('M0-150V-610','#8a90aa',10);if(dry&&Math.sin(t*40)>-.2)for(let i=0;i<4;i++)ln(`M${26} ${-220-i*110}l${30+hash(i+Math.floor(t*15))*34} -16`,'#ffe23d',9)})}
  X.restore();ln(WS,INK,34);ln(WS,'#5a5382',14);
  /* cermin pandang belakang: mata pemandu */
  at(540,352,1,Math.sin(t*3)*.012,()=>{ln('M0-150V-40',INK,30);sh(rr(-186,-66,372,132,50),'#4a4470',9);sh(rr(-166,-48,332,96,36),'#d79a6b',7,()=>{X.fillStyle='#2b1d2e';X.fillRect(-170,-60,340,24)});for(const q of[-1,1]){const ex=q*62;if(eye==='happy')ln(`M${ex-26} 14Q${ex}-24 ${ex+26} 14`,INK,10);else if(eye==='shut')ln(q<0?`M${ex-22} -12L${ex+18} 6L${ex-22} 24`:`M${ex+22} -12L${ex-18} 6L${ex+22} 24`,INK,10);else{const b=eye==='shock'?1.15:1;sh(el(ex,8,26*b,30*b),'#fff',7,()=>{const p=eye==='shock'?9:15;X.fillStyle=INK;X.fill(el(ex,10,p));X.fillStyle='#fff';X.fill(el(ex+5,4,5));if(eye==='half'){X.fillStyle='#b87a55';X.fillRect(ex-40,-40,80,42);ln(`M${ex-40} 2H${ex+40}`,INK,7)}})}const yy=-30-(eye==='shock'?6:0);ln(`M${ex-24} ${yy-brow*8*(q<0?1:-1)}L${ex+24} ${yy+brow*8*(q<0?1:-1)}`,'#2b1d2e',10)}});
  /* papan pemuka */
  sh('M-120 1196Q540 1122 1200 1196V2100H-120Z','#3d3763',10,()=>{X.fillStyle='#4c4579';X.fill(P('M-120 1196Q540 1122 1200 1196V1236Q540 1162-120 1236Z'));X.fillStyle='#2f2a50';X.fillRect(-120,1690,1320,500)});
  sh(rr(60,1384,330,150,26),'#262140',9);for(let i=0;i<4;i++)ln(`M88 ${1412+i*32}H362`,'#6a639c',11);
  sh(rr(60,1562,330,104,26),'#262140',9);sh(el(130,1614,36),ac?'#4fd1ff':'#6a639c',7);txt('A/C',130,1612,30,'#fff');sh(el(226,1614,36),'#6a639c',7);sh(el(322,1614,36),'#ff6b6b',7);
  if(ac)for(let i=0;i<7;i++){const f=(t*1.5+i/7)%1;al((1-f)*ac,()=>ln(`M${90+i*42} ${1376-f*330}q18-26 0-52t0-52`,'#bff0ff',11))}
  const wr=Math.sin(t*2.2)*.05;hose(1130,1980,905,1545,470,-.5,96,'#d79a6b',{c2:'#ffb02e',k2:.6});hose(330,2010,522,1560,480,.5,96,'#d79a6b',{c2:'#ffb02e',k2:.6});
  at(720,1690,1,wr,()=>{ln(el(0,0,268),INK,82);ln(el(0,0,268),'#5a5382',60);ln('M-250 20H250M0 30V250',INK,74);ln('M-250 20H250M0 30V250','#5a5382',54);sh(rr(-92,-54,184,140,46),'#4a4470',9);sh(el(0,14,30),'#ffd21f',7);for(const q of[-1,1])at(q*202,-146,1,q*.75,()=>{sh(rr(-44,-50,88,100,40),'#d79a6b',9);for(const k of[-16,12])ln(`M-38 ${k}H4`,INK,7)})});
  if(press){at(148-press*10,1634-press*10,1,0,()=>{hose(-60,560,24,24,620,.12,74,'#d79a6b',{c2:'#ffb02e',k2:.35});sh('M-20 2C-18-24 20-32 36-6L88 70L36 112L-12 38Q-22 18-20 2Z','#d79a6b',9)})}}
const wipe01=t=>.5-.5*Math.cos(t*6.6);

/* 1. HOOK */
shot(0,st('salah'),t=>{const b=E(t,1.1,2.0);cam(540,960,1+.05*rg(t,0,3.8),Math.sin(t*2)*.004,()=>pov(t,{smear:lerp(.35,1,b),glare:lerp(.25,.95,b),w:wipe01(t),car:rg(t,-.6,4.2),eye:t<1.4?'open':t<2.8?'shock':'shut',brow:-1}));
  const q=S(t,.05,.3)*(1-E(t,3.55,3.75));tag('KENAPA MAKIN KABUR?',540,560,84,'#ffe23d',INK,q*(t>1.5?1+.04*Math.sin(t*16):1),-.04)});

/* 2. SUSPEK */
shot(st('salah'),st('punca'),(t,l)=>{const a=W('salah',4),b=W('salah',8)-.1;cam(540,960,1+.04*rg(l,0,4.8),0,()=>{X.fillStyle='#ece6f7';X.fillRect(-300,-300,1700,2600);for(let i=0;i<8;i++){X.fillStyle='#cfc4e6';X.fillRect(-300,330+i*130,1700,9);txt(`${190-i*20}`,56,300+i*130,40,'#a698c9')}X.fillStyle='#8f84b8';X.fillRect(-300,1330,1700,1000);ln('M-300 1330H1500',INK,9);
  const k=E(t,a,a+.45),fx=lerp(540,800,k);al(.32,()=>{X.fillStyle='#fff6b8';X.fill(P(`M${fx-60} -300H${fx+60}L${fx+330} 1470H${fx-330}Z`))});al(.5,()=>{X.fillStyle='#fff6b8';X.fill(el(fx,1470,330,60))});
  const sx=lerp(540,265,k),sw=Math.sin(t*(k<.5?28:3))*(k<.5?.018:.03);at(sx,1470,1,sw,()=>{al(.25,()=>{X.fillStyle=INK;X.fill(el(0,6,120,20))});for(const q of[-1,1]){ln(`M${q*22} -120V-14`,INK,34);ln(`M${q*22} -120V-14`,'#565a72',16);sh(el(q*34,-8,36,18),'#ff4d5a',8)}sh(rr(-46,-1010,92,900,40),'#565a72',10,()=>{X.fillStyle='#434763';X.fillRect(10,-1020,60,940)});sh(rr(-62,-1040,26,960,12),'#2b2740',7);
     eyes2(30,-800,30,36,k<.5?'shock':'x',t);ln(k<.5?'M-24-716q8-14 16 0t16 0t16 0':'M-26-724Q0-692 26-724',INK,10);for(const q of[-1,1])hose(q*44,-600,q*96,-420,215,q*1,30,'#8a90aa');sh(rr(-150,-480,300,136,18),'#fff',10);txt(k<.5?'SUSPEK':'TAK SALAH',0,-412,k<.5?70:54,k<.5?'#ff3b4a':'#1a9e58')});
  const j=S(t,b,.4);if(j>0){sh(rr(620,1238,360,236,14),'#b9aedb',10,()=>{X.fillStyle='#a294cc';X.fillRect(860,1230,140,260)});oil(800,1240,1.75*j,{t,mood:'smug'});}else if(t>a)txt('?',800,1000,300+Math.sin(t*18)*12,'#8f84b8');
  if(t<a){const p=S(l,.15,.3);at(900,1600,1,0,()=>{});hero({x:850,y:1760,s:1.02*p+.001,t,flip:-1,turn:.6,mouth:'open',eye:'open',brow:1,L:[-165,-250],R:[235,-520+Math.sin(t*16)*14],rb:.5,shirt:'#ffb02e'})}});
  if(t>=b)tag('LAPISAN MINYAK',700,860,82,'#ffe23d',INK,S(t,b+.12,.3),-.04);if(t>a)badge('v',265,340,S(t,a+.2))},1);

/* 3. PUNCA */
const car=(x,y,s,t)=>at(x,y+Math.sin(t*22)*3,s,0,()=>{al(.25,()=>{X.fillStyle=INK;X.fill(el(0,6,430,28))});sh('M-400-96Q-410-220-320-240L-230-250Q-170-400-60-410H70Q160-406 250-262L370-232Q424-210 416-96Q410-50 360-50H-360Q-398-50-400-96Z','#ffb02e',10,()=>{X.fillStyle='#e08c12';X.fillRect(-430,-120,870,90)});sh('M-180-262Q-130-364-50-368H4V-262Z','#a5e2fa',8);sh('M36-262V-368H70Q130-366 204-262Z','#a5e2fa',8,()=>{X.fillStyle='#dff6ff';X.fill(P('M80-262L130-372H160L112-262Z'))});sh(el(392,-168,22,30),'#fffbe0',7);sh(rr(-412,-190,26,54,8),'#ff4d5a',7);for(const q of[-240,240]){sh(el(q,-48,80),INK,0);sh(el(q,-48,42),'#cfd6e4',7);at(q,-48,1,t*12,()=>ln('M-26 0H26M0-26V26',INK,8))}});
const CLS=W('punca',7)-.08;
shot(st('punca'),CLS,(t,l)=>{cam(540,960,1.02,0,()=>{street(t,{off:2,px:l*620});
  at(1010,1640,1,Math.sin(t*20)*.004,()=>{sh(rr(-210,-820,640,740,20),'#2f74bb',10,()=>{X.fillStyle='#255e9a';for(let i=0;i<6;i++)X.fillRect(-170+i*90,-830,14,770)});sh(rr(-230,-100,700,50,10),'#3a3d52',9);sh(el(-80,-50,96),INK,0);sh(el(-80,-50,46),'#cfd6e4',7);ln('M-216-70H-262',INK,46);ln('M-216-70H-262','#8a90aa',26)});
  for(let i=0;i<13;i++){const f=(t*.75+i/13)%1,on=rg(l,.05,.4),x=740-f*760,y=1560-Math.sin(f*2.2)*420-f*160+hash(i)*120;al(on*Math.min(1,(1-f)*2.2),()=>sh(el(x,y,40+f*120),i%2?'#7d7a92':'#a3a0b0',7))}
  const d=rg(t,W('punca',2)-.1,W('punca',2)+.2);if(d)for(let i=0;i<46;i++){const f=(t*1.1+hash(i))%1;al(d*Math.sin(f*3.14),()=>sh(el(1100-f*1000,900+hash(i+7)*760+Math.sin(f*8+i)*40,8+hash(i+2)*12),'#b98a4e',0))}
  const m=rg(t,W('punca',3)-.1,W('punca',3)+.15);if(m)for(let i=0;i<14;i++){const f=(t*1.5+hash(i+4))%1;al(m*(1-f*.4),()=>at(820-f*600,1680-Math.sin(f*2.6)*(380+hash(i)*330),.45+hash(i)*.3,-1.2+f*2,()=>sh('M0-60C28-20 40 0 40 22A40 40 0 0 1-40 22C-40 0-28-20 0-60Z','#c5851a',10)))}
  car(330,1690,.98,t)});
  [['ASAP',0,300,470,'#97949f','#fff'],['DEBU',2,560,610,'#d9b27a',INK],['MINYAK JALAN',3,560,770,'#dd9b1f','#fff']].forEach(([s,w,x,y,b,f],i)=>tag(s,x,y,76,b,f,S(t,W('punca',w)-.05,.28),i%2?.04:-.05))},1);
shot(CLS,st('silau'),(t,l)=>{cam(540,960,1+l*.03,0,()=>{X.fillStyle='#4a4470';X.fillRect(-300,-300,1700,2600);const G=rr(70,300,940,1210,90);sh(G,'#a9def2',14,()=>{X.fillStyle='#c8eefa';X.fill(P('M70 1300L700 200H980L200 1600Z'));X.fillStyle='#dcf6fd';X.fill(P('M560 1500L1060 640V840L700 1520Z'));const n=rg(l,0,2.4);X.fillStyle=`rgba(190,130,30,${.42*n})`;X.fillRect(0,200,1100,1400)});
  [[300,640,1.0],[760,560,1.15],[520,900,1.3],[230,1130,1.05],[840,1010,1.1],[560,1230,1.0],[830,1420,1.05],[300,1440,1.1]].forEach(([x,y,s],i)=>{const a=CLS+.05+i*.29,k=rg(t,a,a+.13);if(k<=0)return;const u=t-a-.13,q=k<1?1:1-.35*Math.exp(-u*11)*Math.cos(u*26);at(x,y,k<1?lerp(1.8,1,k):1,0,()=>{al(k,()=>oil(0,0,s,{t,mood:'smug',flat:2-q,seed:i}))})})});tag('SIKIT DEMI SIKIT…',540,390,78,'#fff',INK,S(t,W('punca',10)-.05,.3),-.03)});

/* 4. SILAU */
const RJ=W('silau',8)-.08,SI=W('silau',11)-.08;
shot(st('silau'),RJ,(t,l)=>{const k=rg(t,W('silau',2)-.2,RJ);cam(lerp(540,600,k),lerp(960,900,k),1+.12*k,0,()=>pov(t,{smear:.9,glare:lerp(.15,.85,E(t,W('silau',5)-.2,W('silau',7)+.3)),w:null,car:lerp(.12,.9,k),eye:k>.6?'shock':'open',brow:-.8}))},1);
shot(RJ,SI,(t,l)=>{const g=E(t,W('silau',10)-.1,W('silau',10)+.35);X.fillStyle='#1d2259';X.fillRect(0,0,1080,1920);X.fillStyle='#272d70';X.fillRect(540,0,540,1920);
  for(const[ox,oily]of[[0,0],[540,1]]){const c=ox+270;at(c,560,.62,0,()=>{});carFront(c,560,.62);
    X.save();X.beginPath();X.rect(ox,0,540,1920);X.clip();for(let i=-2;i<=2;i++){const x=c+i*52,p=cl(l*3.2);X.strokeStyle='#fff3b0';X.lineCap='round';X.lineWidth=16;X.beginPath();X.moveTo(x,520);X.lineTo(x,520+360*p);X.stroke();const p2=cl(l*3.2-1);if(p2>0){if(!oily){X.beginPath();X.moveTo(x,880);X.lineTo(x,880+330*p2);X.stroke()}else for(let j=-2;j<=2;j++){if(j&&g<=0)continue;const a=j*.42*g+i*.12*g;X.lineWidth=j?11:15;X.globalAlpha=j?.8:1;X.beginPath();X.moveTo(x,880);X.lineTo(x+Math.sin(a)*330*p2,880+Math.cos(a)*330*p2);X.stroke();X.globalAlpha=1}}}
    sh(rr(ox-20,840,580,84,0),'#bfe9f7',9);if(oily)for(let i=0;i<4;i++)oil(ox+75+i*132,846,.62,{t,seed:i,mood:'smug'});X.restore();
    const ey=1440;const bad=oily&&g>.3;at(c,ey+130,1.15,0,()=>{sh(el(0,0,170,96),'#fff',10,()=>{X.fillStyle=bad?'#ffeeb0':'#7a4a2a';X.fill(el(0,0,bad?0:62));X.fillStyle=INK;X.fill(el(0,0,bad?10:32));X.fillStyle='#fff';X.fill(el(18,-20,bad?0:13))});if(bad){ln('M-60-10L-20 10M60-10L20 10M-60 40L-20 20M60 40L20 20','#ff6b6b',9)}ln('M-170-70Q0-190 170-70','#2b1d2e',26)})}
  ln('M540-20V1940',INK,14);tag('BERSIH',270,320,70,'#fff',INK,S(l,.02,.25),0);tag('BERMINYAK',810,320,70,'#ffb02e',INK,S(l,.08,.25),0);badge('v',460,1700,.8*S(l,.3));badge('x',1000,1700,.8*S(t,W('silau',10)+.35))});
shot(SI,st('uji'),(t,l)=>{cam(640,880,1.16+l*.08,Math.sin(t*40)*.004,()=>pov(t,{smear:1,glare:1.15,car:.95,eye:'shut',brow:-1}));speed(640,820,560,t,'#fff3b0',.7)});

/* 5. UJI */
shot(st('uji'),st('wap'),(t,l)=>{const a=W('uji',5),b=W('uji',7)+.2,c=W('uji',12)-.1;const w=t<a?0:t<b?eio(rg(t,a,b)):1-eio(rg(t,b,b+.55));const rb=E(t,b-.1,c+.3);cam(540,lerp(960,900,rb),1+.08*rb,0,()=>{pov(t,{sky:['#20265e','#7a6bb8'],smear:.45,glare:.3,w,car:.2,rainbow:rb,rain:t<b?1:.6,eye:t>c?'shock':'open',brow:.4});
  const m=S(t,c,.4);if(m>0)at(lerp(980,700,m),lerp(1250,760,m),1.0,-.25+Math.sin(t*3)*.04,()=>{ln('M150 150L330 330',INK,76);ln('M150 150L330 330','#ff4d5a',54);X.save();X.clip(el(0,0,200));X.fillStyle='rgba(255,255,255,.14)';X.fillRect(-210,-210,420,420);['#ff5d6c','#ffb02e','#ffe95c','#59e08a','#4fb4ff','#b07bff'].forEach((q,i)=>{X.strokeStyle=q;X.lineWidth=34;X.globalAlpha=.8;X.beginPath();X.arc(-330,420,470+i*33,-1.5,0);X.stroke()});X.restore();ln(el(0,0,200),INK,50);ln(el(0,0,200),'#dfe5ee',30)})});
  if(t>=W('uji',13)-.05)tag('PELANGI = MINYAK',480,500,86,'#ffe23d',INK,S(t,W('uji',13)-.05,.3),-.04)},1);

/* 6. WAP */
shot(st('wap'),st('air'),(t,l)=>{const a=W('wap',8),b=W('wap',9),k=E(t,b+.02,b+.75),z=E(t,a-.35,a+.05)*(1-E(t,b+.25,b+.6));cam(lerp(540,370,z),lerp(960,1290,z),lerp(1,1.32,z),0,()=>pov(t,{fog:1,fogUp:k,ac:t>b?1:0,car:.25,glare:.12,rain:.5,eye:k>.6?'happy':'half',press:t>a-.3&&t<b+.35?1-Math.abs(cl((t-b)*8,-1,1))*.9+.05:0,brow:k>.6?.3:-.6}));
  if(t<a-.2)tag('KABUR DARI DALAM = WAP',540,620,76,'#fff',INK,S(t,W('wap',5)-.05,.3),-.03);badge('v',900,330,S(t,b+.5))},1);

/* 7. AIR PAIP */
shot(st('air'),st('sains'),(t,l)=>{const a=W('air',4)-.1,b=W('air',9)-.1,c=W('air',11)+.25,wx=lerp(-160,1240,eio(rg(t,b,c)));cam(540,960,1.02+l*.008,0,()=>{X.fillStyle='#8fd6f2';X.fillRect(-300,-300,1700,2600);X.fillStyle='#b3e6f8';X.fill(el(540,900,760,560));slab(1060);X.fillStyle='#4a4470';X.fillRect(-300,1235,1700,1200);
  const on=1-E(t,b-.3,b);at(300,lerp(-420,95,S(l,.05,.35)*on+0),1,0,()=>{sh(rr(-420,330,560,96,20),'#cfd6e4',10,()=>{X.fillStyle='#aab3c8';X.fillRect(-420,388,560,50)});sh('M96 330H190Q250 330 250 400V500H150V426H96Z','#cfd6e4',10);sh(rr(20,250,30,90,8),'#8a90aa',8);sh(rr(-40,212,150,48,22),'#ff4d5a',9)});
  const OX=[150,345,540,735,930];OX.forEach((x,i)=>{const f=wx>x?lerp(1,1.62,rg(wx,x,x+120)):1;oil(x,1066,1.02,{t,seed:i,mood:'smug',flat:f})});
  if(t>W('air',2)-.2&&t<b+.25)for(let i=0;i<6;i++){const T=.95,u=(t-W('air',2)+.2-i*T/6);if(u<0)continue;const n=Math.floor(u/T),f=(u%T)/T,tx=OX[(i*2+n)%5];if(u-n*T+t<0)continue;const hit=.45;let x,y,r=0;if(f<hit){const q=f/hit;x=lerp(500,tx,q);y=lerp(680,930,q*q)}else{const q=(f-hit)/(1-hit),d=tx>500?1:-1;x=tx+d*q*330;y=930-Math.sin(q*3.1)*200+q*q*330;r=d*q*3}al(f>.88?(1-f)/.12:1,()=>water(x,y,.62,{t,r,mood:f<hit?'smile':'shock',seed:i}))}
  if(t>b&&t<c+.2)wiperX(wx,1050,1.35)});
  if(t<b)tag('AIR + MINYAK = TAK CAMPUR',540,800,72,'#fff',INK,S(t,W('air',6)-.05,.3),-.03);else tag('MASIH ADA!',540,640,110,'#ffb02e',INK,S(t,W('air',12)-.05,.28),-.05);badge('x',900,400,S(t,W('air',12)))},1);

/* 8. SAINS */
const M1=W('sains',3)-.1,M2=W('sains',13)-.1;
shot(st('sains'),M1,(t,l)=>cam(540,960,1.03,0,()=>{X.fillStyle='#ffc08a';X.fillRect(-300,-300,1700,2600);X.fillStyle='#ffd3aa';X.fill(el(540,900,760,560));slab(1060);X.fillStyle='#4a4470';X.fillRect(-300,1235,1700,1200);[150,345,540,735,930].forEach((x,i)=>oil(x,1066,1.02,{t,seed:i,mood:l>.35?'shock':'smug'}));for(let i=0;i<16;i++){const p=eo(rg(l,.05+i*.045,.75+i*.045));mol(60+(i*383%960),lerp(-260,330+(i%4)*135,p)+Math.sin(t*5+i)*12,.72,Math.sin(t*3+i)*.25,{t,seed:i})}}),1);
shot(M1,M2,(t,l)=>{const a=W('sains',7)-.12,b=W('sains',11)-.12;cam(540,960,1+l*.01,0,()=>{const g=X.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#3aa0e8');g.addColorStop(.48,'#9fdcff');g.addColorStop(.52,'#ffe0a3');g.addColorStop(1,'#e8a63a');X.fillStyle=g;X.fillRect(-300,-300,1700,2600);
  const ka=S(t,a,.4),kb=S(t,b,.4);oil(540,1690,lerp(2.2,3.3,ka),{t,mood:ka>.5?'shock':'smug'});if(kb>0){water(215,lerp(100,760,kb),1.25,{t,mood:'smile'});water(865,lerp(60,760,kb),1.25,{t,mood:'smile',seed:2})}
  const p=S(l,.02,.4);mol(540,700,3.35*p+.001,Math.sin(t*2)*.05,{t:t*.5});});
  tag('PEGANG MINYAK',540,1745,86,'#ffd21f',INK,S(t,a,.3)*(1+.03*Math.sin(t*9)),.03);tag('PEGANG AIR',540,355,86,'#3f9dff','#fff',S(t,b,.3),-.03)});
shot(M2,st('produk'),(t,l)=>{const k=E(t,W('sains',14),W('sains',15)+.45);cam(540,960,1.03,0,()=>{X.fillStyle='#ffc08a';X.fillRect(-300,-300,1700,2600);X.fillStyle='#ffd3aa';X.fill(el(540,900,760,560));slab(1060,1,1);X.fillStyle='#4a4470';X.fillRect(-300,1235,1700,1200);
  [[215,1.0,.12],[540,1.35,0],[865,1.0,.2]].forEach(([x,s,d],j)=>{const q=cl(k*1.3-d),y=lerp(1000,j===1?690:560,q);for(let i=0;i<9;i++){const a=i/9*6.283+t*.5*q+j,near=q<.05&&Math.sin(a)>.55;const R=(118+82)*s;const o=eo(rg(l,.0+i*.02,.3+i*.02));if(near)continue;mol(x+Math.cos(a)*R*lerp(2.2,1,o),y-60*s+Math.sin(a)*R*lerp(2.2,1,o),.52*s,a+Math.PI/2,{t,seed:i})}at(x,y-62*s,s*.8,Math.sin(t*4+j)*.08,()=>{sh(el(0,0,112,lerp(74,108,q)),'#dd9b1f',10,()=>{X.fillStyle='#b26f10';X.fill(el(50,50,110));X.fillStyle='#f3cc62';X.fill(el(-48,-50,22,12,-.6))});eyes2(32,-12,18,22,'shock',t);sh(el(0,34,14,17),'#7a1f3d',6)})});
  if(k>.5)for(let i=0;i<5;i++){const z=S(t,W('sains',15)+.1+i*.07,.3)*(1+.15*Math.sin(t*8+i));at(120+i*205,1120+(i%2)*46,z*.9,0,()=>sh('M0-54Q8-8 54 0Q8 8 0 54Q-8 8-54 0Q-8-8 0-54Z','#fff',7))}});badge('v',900,360,S(t,W('sains',15)+.25));note('Ilustrasi: cara bahan pencuci cermin berfungsi',1420)});

/* 9. PRODUK (gambar sebenar) */
const TU=W('produk',6)-.08;
shot(st('produk'),TU,(t,l)=>{const a=W('produk',1)-.38,k=rg(t,a,a+.28),u=t-a-.28,y=k<1?lerp(-1300,0,k*k):-Math.abs(Math.sin(u*9))*70*Math.exp(-u*6),sq=k<1?1.05:1-.12*Math.exp(-u*9)*Math.cos(u*22);
  cam(540,960,lerp(1,1.05,E(t,a+.2,a+1.6)),0,()=>{rays('#1b7fc4','#2b94db',t,540,820);ring(540,1180,rg(t,a+.28,a+.8));sh('M130 1200V1290Q540 1450 950 1290V1200Z','#ffffff',10,()=>{X.fillStyle='#d9dcee';X.fillRect(640,1100,400,400)});sh(el(540,1200,410,96),'#ffd93b',10);if(k>0)bottle(540,1222+y,810,Math.sin(t*2)*.012,sq);confetti(540,900,t-a-.25)});
  if(t<a+.1)txt('?',540,1010,320+Math.sin(t*20)*14,'#fff');tag('TAK PAYAH BANCUH',540,325,84,'#ffe23d',INK,S(t,W('produk',3)-.05,.3),-.03)},1);
shot(TU,st('cara'),(t,l)=>{const f=E(t,W('produk',7)-.05,W('produk',10)+.35);cam(540,960,1+l*.02,0,()=>{X.fillStyle='#5a5f7d';X.fillRect(-300,-300,1700,2600);X.fillStyle='#4b5070';for(let i=0;i<9;i++)X.fillRect(-60+i*150,-300,60,2600);sh(rr(-100,1195,1300,900,0),'#3a3f5c',10);
  bottle(290,1222,810,0);
  at(765,-278,1,0,()=>{const T=rr(-215,900,430,590,50);sh(rr(-66,800,132,120,14),'#e9f3fa',10);if(f>0&&f<1){ln('M0 260V'+lerp(920,1440,1),INK,58);ln('M0 260V1440','#ff9a63',40);ln('M-8 260V1440','#ffc9a3',9)}else if(f<=0)sh(rr(-84,lerp(720,600,E(t,TU,W('produk',7))),168,70,20),'#3f9dff',10);
    const y=lerp(1440,985,f);X.save();X.globalAlpha=.55;X.fillStyle='#f4fbff';X.fill(T);X.restore();X.save();X.clip(T);X.globalAlpha=.94;X.fillStyle='#ff9a63';const p=new Path2D();p.moveTo(-230,1520);for(let x=-230;x<=230;x+=20)p.lineTo(x,y+Math.sin(x*.03+t*9)*9*(f>0&&f<1?1:.4));p.lineTo(230,1520);X.fill(p);X.restore();ln(T,INK,11);ln('M-176 960V1380','rgba(255,255,255,.8)',16);
    at(20,1200,1.25,0,()=>{ln('M-100 60Q0 96 100 60L74-34Q0-64-74-34Z',INK,12);ln('M0 20V-20M0-70V-96M-34-66Q-40-90-62-92M34-66Q40-90 62-92',INK,11)});if(f>=1)sh(rr(-84,760,168,70,20),'#3f9dff',10)});
  const q=S(t,W('produk',6),.3);if(q>0)at(545,470,q,Math.sin(t*9)*.05,()=>sh('M-96 40Q-70-80 30-84V-124L112-50L30 24V-20Q-24-14-34 52Z','#ffd21f',11))});
  tag('TANGKI WIPER',765,1450,88,'#fff',INK,S(t,W('produk',9)-.05,.3),-.03);badge('v',960,520,S(t,W('produk',10)+.2))});

/* 10. CARA */
const SB=W('cara',6)-.08;
shot(st('cara'),SB,(t,l)=>{const a=W('cara',3)-.05,k=rg(t,a,SB);cam(540+(t>a?Math.sin(t*70)*4:0),920,1.05,0,()=>pov(t,{sky:['#45b8f5','#cdefff'],rain:0,smear:.55,car:0,w:t>a?.5-.5*Math.cos((t-a)*7.5):0,dry:t>a,scratch:E(t,a+.3,SB-.2),eye:t>a?'shock':'open',brow:-.6}));tag('CERMIN KERING',540,560,92,'#ff4d5a','#fff',S(t,a,.3),-.04);badge('x',900,340,S(t,W('cara',5)+.1))},1);
shot(SB,st('perlu'),(t,l)=>{const a=W('cara',8),c=W('cara',10)+.3,w=t<a?0:.5-.5*Math.cos(rg(t,a,c+.1)*6.283);cam(540,920,1.05,0,()=>{pov(t,{sky:['#45b8f5','#cdefff'],rain:0,car:0,smear:.55*(1-E(t,a+.1,c)),spray:rg(l,.05,.4)*(1-E(t,a+.2,a+.6)),w,eye:t>a+.3?'happy':'open'});});tag('1  SEMBUR',330,520,88,'#ffb07c',INK,S(l,.08,.28),-.04);tag('2  WIPER',760,680,88,'#ffe23d',INK,S(t,a,.28),.04);badge('v',900,340,S(t,W('cara',10)+.1))});

/* 11. KEPERLUAN */
const KM=W('perlu',3)-.1;
shot(st('perlu'),KM,(t,l)=>{const k=E(l,.15,.75);cam(540,lerp(960,930,k),1+.06*k,0,()=>pov(t,{smear:1-k,glare:.8*(1-k)+.05,car:.35,w:k<1?.5-.5*Math.cos(cl(l/.85)*6.283):0,rain:1-k*.6,eye:k>.6?'open':'half',kitty:{x:lerp(180,560,l/1.4),y:1010,s:.75}}))},1);
shot(KM,st('cta'),(t,l)=>{const a=KM+.05,b=W('perlu',6)-.04,k=rg(t,b,b+.13),u=t-b-.13;cam(540,960,1+(k>=1?.05*Math.exp(-u*6):0),k>=1?Math.sin(u*55)*.014*Math.exp(-u*7):0,()=>{rays('#ffb52e','#ffc75a',t,540,1000);al(.2,()=>{X.fillStyle='#7a3a00';X.fill(el(540,1610,260,36))});bottle(540,1620,860,Math.sin(t*2.4)*.015);confetti(540,820,t-b);
  const q=S(t,a,.25);if(q>0)at(540,290,q,-.04,()=>{sh(rr(-370,-92,740,184,44),'#ffffff',10);txt('KEMAHUAN',0,0,136,'#9a98ad');const w=eo(rg(t,W('perlu',4)+.4,W('perlu',4)+.65));if(w>0)ln(`M-330 14L${-330+660*w} ${14-34*w}`,'#ff3b4a',24)});
  if(k>0)at(540,560,lerp(2.6,1,eo(k)),lerp(-.25,-.045,eo(k)),()=>{X.fillStyle=INK;X.fill(rr(-470,-110,940,248,56));sh(rr(-460,-118,920,232,52),'#1cc46d',11);txt('KEPERLUAN',0,0,154,'#fff')})})});

/* 12. CTA */
shot(st('cta'),end+1,(t,l)=>{const a=W('cta',1)-.05,b=W('cta',3)-.05,c=W('cta',5)-.05,d=W('cta',9)-.05;cam(540,960,1,0,()=>{rays('#e5383f','#f04f55',t,540,900);al(.2,()=>{X.fillStyle='#4a0010';X.fill(el(540,1205,480,46))});const p=S(t,a-.15,.35),q=S(t,b,.35);if(p>0)bottle(lerp(-300,290,p),1212,790,-.03+Math.sin(t*3)*.012);if(q>0)bottle(lerp(1380,790,q),1212,790,.03-Math.sin(t*3)*.012);
  hero({x:540,y:1735,s:.47,t,shirt:'#ffb02e',stripe:null,mouth:'grin',eye:t>c&&t<d?'open':'happy',brow:.3,look:t>c&&t<d?[-.8,1]:[0,0],L:t>c&&t<d?[-215,-120]:[-205,-560+Math.sin(t*10)*22],R:[205,-560-Math.sin(t*10)*22],lb:t>c&&t<d?.4:-1,rb:1});confetti(540,700,t-b)});
  tag('BELI 1 PERCUMA 1*',540,300,104,'#ffe23d',INK,S(t,b,.3)*(1+.025*Math.sin(t*8)),-.035);
  if(t>b)note('*Tawaran penjual, boleh berubah. Semak harga semasa.',1800);
  const r=S(t,c,.3);if(r>0)at(170,1610+Math.sin(t*10)*24,r,0,()=>sh('M-34-110H34V10H88L0 112L-88 10H-34Z','#ffd21f',12));
  const s=S(t,d,.3);if(s>0)at(930,1610,s*(1+.06*Math.sin(t*9)),0,()=>{sh('M-62-100H62Q74-100 74-88V104L0 46L-74 104V-88Q-74-100-62-100Z','#ffd21f',12);txt('SIMPAN',0,-26,34,INK)})},1);

/* ===== cip bab ===== */
const CH=[['PUNCA','punca','silau'],['KENAPA SILAU?','silau','uji'],['CARA UJI','uji','wap'],['MINYAK ATAU WAP?','wap','air'],['CUKUP AIR PAIP?','air','sains'],['CARA PENCUCI BERFUNGSI','sains','produk'],['CARA GUNA','produk','perlu']];
function chip(t){CH.forEach(([s,a,b],i)=>{const A=st(a),B=st(b);if(t<A||t>=B)return;const k=S(t,A+.12,.3);if(k<=0)return;X.font='800 54px Baloo';const w=X.measureText(s).width,T=w+128;at(540,190,k,0,()=>{X.fillStyle=INK;X.fill(rr(-T/2-8,-50,T+16,108,54));sh(rr(-T/2,-52,T,96,48),'#ffffff',8);sh(el(-T/2+48,-4,36),'#ff4d5a',7);txt(String(i+1),-T/2+48,-4,48,'#fff');txt(s,-T/2+98,-4,54,INK,'left')})})}
/* ===== kapsyen ===== */
const caps=[];for(const l of TM.lines){let c=[];const fl=()=>{if(c.length)caps.push({w:c,l});c=[]};for(const w of l.words){const n=c.reduce((a,q)=>a+q.w.length+1,0);if(c.length>=3||(c.length&&n+w.w.length>16))fl();c.push(w);if(/[.,?!]$/.test(w.w))fl()}fl()}
caps.forEach((c,i)=>{c.s=c.w[0].s-.03;const n=caps[i+1];c.e=Math.min(c.w.at(-1).e+.2,n?n.w[0].s-.03:1e9)});
function caption(t){const c=caps.find(c=>t>=c.s&&t<c.e);if(!c||(c.l.id==='perlu'&&t>=KM))return;let on=0;c.w.forEach((w,i)=>{if(t>=w.s-.02)on=i});const ws=c.w.map(w=>w.w.replace(/[.,]/g,''));X.font='800 100px Baloo';X.textBaseline='middle';X.textAlign='left';const sp=26,wd=ws.map(w=>X.measureText(w).width),tot=wd.reduce((a,b)=>a+b)+sp*(ws.length-1);
  at(540,1292,(.8+.2*back(cl((t-c.s)/.15)))*Math.min(1,960/tot),0,()=>{let x=-tot/2;const xs=wd.map(w=>{const q=x;x+=w+sp;return q});X.lineJoin='round';X.strokeStyle=X.fillStyle=INK;X.lineWidth=26;ws.forEach((w,i)=>{X.strokeText(w,xs[i],8);X.strokeText(w,xs[i],0)});ws.forEach((w,i)=>{X.fillStyle=i===on?'#ffe23d':'#ffffff';X.fillText(w,xs[i],0)})})}
const WC=['#ff4d5a','#ffd21f','#3f9dff','#8a63f2','#ff8a3d'];let wn=0;shots.forEach(s=>{if(s.wipe)s.c=wn++});
function wipe(p,c){const x=lerp(-2300,1700,p);for(const[o,q]of[[-90,INK],[0,WC[c%5]]]){X.fillStyle=q;X.beginPath();X.moveTo(x+o,-20);X.lineTo(x+1500-o,-20);X.lineTo(x+1900-o,1940);X.lineTo(x+400+o,1940);X.fill()}}
function frame(t){const i=Math.max(0,shots.findLastIndex(s=>t>=s.a)),s=shots[i],l=t-s.a;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.clearRect(0,0,1080,1920);const z=!s.wipe&&i?1+.1*(1-eo(cl(l/.22))):1;X.save();X.translate(540,960);X.scale(z,z);X.translate(-540,-960);s.u(t,l);X.restore();chip(t);
  shots.forEach(q=>{if(q.wipe&&Math.abs(t-q.a)<.17)wipe((t-q.a+.17)/.34,q.c)});caption(t)}
window.frame=frame;window.ready=1;
