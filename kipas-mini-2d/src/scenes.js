import * as K from './lib.js';
const {X,INK,cl,lerp,rg,eio,eo,back,S,E,hash,mix,dark,at,sh,rr,el,ln,txt,al,hose,drop,hero,fan,fanSide,COL,wind,heat,sun,cloud,rays,speed,confetti,ring,street,palm,badge,tag,cat,duck,standFan,clock,busStop,umbrella,handFan}=K;
await document.fonts.load('800 90px Baloo');
const img=async s=>{const i=new Image();i.src=s;await i.decode();return i};const IM=[await img('/assets/produk.jpg'),await img('/assets/warna.jpg')];
const TM=await(await fetch('/src/timing.json')).json();const Ls=Object.fromEntries(TM.lines.map(l=>[l.id,l]));
const W=(id,i)=>Ls[id].words[i].s,st=id=>Ls[id].start-.1,end=TM.total;
const cam=(cx,cy,z,r,f)=>{X.save();X.translate(540,960);X.scale(z,z);if(r)X.rotate(r);X.translate(-cx,-cy);f();X.restore()};
const GY=1330,FY=1490;
const shots=[];const shot=(a,b,u,wipe)=>shots.push({a,b,u,wipe});
const holdFan=(f=1,t=0,r=0,s=.78)=>()=>at(0,0,1,r,()=>fanSide(s,{t}));

/* 1. HOOK */
shot(0,st('harihari'),t=>{const a=W('hook',5),b=W('hook',9),c=Ls.hook.end+.05,k=eo(rg(t,0,a)),z=E(t,a-.1,a+.35),o=E(t,b-.25,b+.25);
  cam(540,lerp(960,lerp(900,960,o),z),lerp(1,lerp(1.22,1.0,o),z)*(1+.05*rg(t,0,a)),0,()=>{street(t,{off:3});
    sun(905+Math.sin(t*2)*8,300+Math.sin(t*3)*10,.92,t);if(t>a&&t<b-.1)speed(540,900,520,t,'#ffffff',.85*(1-rg(t,b-.4,b-.1)));
    const p=eo(rg(t,a,b+.8));al(.95,()=>sh(el(540,FY+14,20+400*p,4+66*p),'#6fd0f7',9*Math.min(1,p*3),()=>{X.fillStyle='#b6ebff';X.fill(el(430,FY,120*p,16*p))}));
    const w=E(t,a-.2,a+.4),q=S(t,b-.25,.35),j=S(t,a,.3);
    const water=(n,o)=>{if(t>b)for(let i=0;i<n;i++){const f=(t*2.7+hash(i+o))%1,x=540+(hash(i+5+o)-.5)*(250+f*230);ln(`M${x} ${420+f*1010}v92`,i%3?'#8fdcff':'#ffffff',14)}};water(26,0);
    hero({x:540,y:lerp(1400,FY,k),s:lerp(.86,1.12,k),t,step:t<a?t*11:null,mouth:t<a?'grin':t<b?'open':t<c?'flat':'flat',eye:t<a?'open':t<b?'shock':t<c?'shut':'half',brow:t<a?.2:-.8,wet:w,hot:w*.7,sweat:t<b?cl(rg(t,.5,a+.1)):.5,
      L:t<a?[-165,-250+Math.sin(t*11)*34]:[-165-95*j,-250-50*j],R:t<a?[165,-250-Math.sin(t*11)*34]:[165+95*j,-250-50*j],lb:t<a?1:-1,rb:t<a?-1:1,head:[0,t>a&&t<b?-8*j:0],look:[0,t>c?.2:0],turn:0});
    al(.85,()=>water(20,70));for(let i=0;i<8;i++)if(t>b){const f=(t*3+hash(i))%1,g=i%2?1:-1;drop(540+g*(90+f*190),700-Math.sin(f*3.1)*110,.8*(1-f)+.1,g*1.2)}
    if(q>0)at(540,lerp(-160,330,q),1,0,()=>{ln('M0-60V-900','#231a3a',62);ln('M0-60V-900','#cfd6e4',42);sh('M-150 50Q-140-70 0-70T150 50Z','#dfe5ee',9,()=>{X.fillStyle='#b5bfd2';X.fillRect(40,-80,140,160)});sh(rr(-170,42,340,38,18),'#cfd6e4',9)});
    const d=S(t,b+.1,.35);if(d>0)duck(800,FY+20+Math.sin(t*9)*5,1.15*d);
    if(t>b)for(let i=0;i<7;i++){const f=(t*.45+hash(i))%1;al(Math.sin(f*3.1),()=>sh(el(300+hash(i+3)*500+Math.sin(t*3+i)*20,FY-f*620,18+hash(i+7)*26),'rgba(255,255,255,.45)',6,0,'#ffffff'))}
  });
  const m=Math.min(300,300*rg(t,.05,W('hook',3)+.05)),v=t<a?1:1-E(t,a,a+.18);tag(`${String(Math.floor(m/60)).padStart(2,'0')}:${String(Math.floor(m%60)).padStart(2,'0')}`,330,300,118,INK,m>=300?'#ff6b6b':'#ffe23d',v*(m>=300?1+.08*Math.sin(t*30):1),-.05)});

/* 2. KALENDAR */
shot(st('harihari'),st('bas'),(t,l)=>{const a=W('harihari',6);cam(540,960,lerp(1.02,1.08,rg(l,0,4)),0,()=>{street(t,{shops:false});
  const sx=Math.sin(t*2)*.012;at(540,150,1,sx,()=>{sh(rr(-430,60,860,900,34),'#ffffff',10);sh('M-430 200V94Q-430 60-396 60H396Q430 60 430 94V200Z','#ff4d5a',10);txt('MINGGU INI',0,136,84,'#fff');for(const q of[-250,250])sh(rr(q-16,10,32,100,16),'#8c90a6',8);
    ['ISN','SEL','RAB','KHA','JUM','SAB','AHD'].forEach((d,i)=>{const r=Math.floor(i/3),x=i<6?(i%3-1)*276:0,y=336+r*250,k=S(t,a+i*.13,.28);at(x,y,1+Math.sin(cl((t-a-i*.13)*4)*3.14)*.1,0,()=>{sh(rr(i<6?-126:-402,-112,i<6?252:804,226,22),k>.1?'#fff1c2':'#f1f3f8',8);txt(d,i<6?0:-300,i<6?-78:0,i<6?52:70);if(k>0)sun(i<6?0:0,i<6?28:4,.36*k,t+i)})})});
  const j=E(t,a+.55,a+.9);hero({x:800,y:1580,s:.92,t,mouth:j>.5?'open':'sad',eye:j>.5?'shut':'half',brow:-.9,wet:.8,hot:.7,sweat:.55,L:[lerp(-170,-150,j),lerp(-235,-690,j)],R:[lerp(170,150,j),lerp(-235,-690,j)],lb:j>.5?-1:1,rb:j>.5?1:-1,look:[-.6,-.5],turn:-.35,tilt:Math.sin(t*3)*.04});heat(760,1560,620,t,{n:5,k:.85})});
  if(t<a-.1)badge('x',840,330,S(t,W('harihari',4)))},1);

/* 3. BAS */
shot(st('bas'),st('tren'),(t,l)=>{cam(540,960,1.02+l*.04,0,()=>{street(t,{off:1,sky:['#ff9a3d','#ffe3a0'],clouds:'#fff1cf'});busStop(520,GY+60);sun(170,300,.72,t);
  const bx=lerp(1900,-1500,rg(l,.15,.95));if(l>.1&&l<1){at(bx,1660,1,Math.sin(t*40)*.004,()=>{sh(rr(-620,-560,1240,520,50),'#ff4d5a',10,()=>{X.fillStyle='#d93a49';X.fillRect(-640,-180,1300,160);X.fillStyle='#fff';X.fillRect(-640,-206,1300,22)});for(let i=0;i<6;i++)sh(rr(-570+i*195,-500,165,190,16),'#a5e2fa',8);for(const q of[-380,380])sh(el(q,-40,92),INK,8),sh(el(q,-40,42),'#cfd6e4',7)})}
  hero({x:lerp(560,540,l),y:FY,s:1.1,t,mouth:l>.9?'sad':'wob',eye:l>.2&&l<.95?'shock':'half',brow:-1,wet:.9,hot:.85,sweat:.9,R:l<.95?[165,-245]:[120+Math.sin(t*12)*22,-700],rb:l<.95?-1:1,L:[-165,-235],lean:.03,tilt:l>.95?.07:0,look:[l<.95?lerp(1,-1,rg(l,.15,.95)):0,0]});heat(540,FY+20,900,t,{n:7,k:1,h:240})});badge('x',860,330,S(t,W('bas',2)+.12))},1);

/* 4. TREN */
shot(st('tren'),st('tangan'),(t,l)=>{cam(540+Math.sin(t*11)*7,960+Math.sin(t*17)*5,1.02+l*.05,Math.sin(t*7)*.008,()=>{X.fillStyle='#e6ebf3';X.fillRect(-300,-300,1700,2500);for(const q of[-60,400,860]){sh(rr(q-10,330,400,430,40),'#8c97ab',9);X.save();X.clip(rr(q+14,354,352,382,24));X.fillStyle='#9fe2ff';X.fillRect(q,340,400,420);for(let i=0;i<4;i++){const x=((i*190-t*900+q)%760+760)%760+q-240;X.fillStyle=i%2?'#58b368':'#f9c178';X.fillRect(x,520+hash(i)*90,120,300)}X.restore();ln(rr(q+14,354,352,382,24),INK,8)}
  X.fillStyle='#2f74bb';X.fillRect(-300,830,1700,60);X.fillStyle='#8c97ab';X.fillRect(-300,1500,1700,800);ln('M-300 1500H1500',INK,9);ln('M-300 236H1500',INK,44);ln('M-300 236H1500','#ffd93b',26);for(const q of[150,390,690,930]){const r=Math.sin(t*7+q)*.09;at(q,250,1,r,()=>{ln('M0 0V80',INK,16);ln(rr(-44,80,88,76,22),INK,30);ln(rr(-44,80,88,76,22),'#fff',14)})}
  const P=[[140,1500,.98,{shirt:'#ff8a3d',skin:'#a9683f',mouth:'wob',eye:'shut'}],[935,1500,.98,{shirt:'#8a63f2',skin:'#efc09a',style:1,hair:'#5a3324',mouth:'sad',eye:'half'}],[540,1575,1.08,{mouth:'open',eye:'shock'}],[215,1700,1.06,{shirt:'#ff5d8f',skin:'#e0a67a',style:1,hair:'#231a3a',mouth:'open',eye:'half',turn:.6}],[880,1700,1.06,{shirt:'#5b8cff',skin:'#b97a4e',mouth:'sad',eye:'shut',turn:-.6}]];
  P.forEach(([x,y,s,o],i)=>hero({x:x+Math.sin(t*7+i)*10,y:y+Math.abs(Math.sin(t*9+i))*-6,s,t:t+i,brow:-1,wet:.95,hot:.8,sweat:i===2?.8:.35,stripe:i===2?'#fff':null,L:i%2||i===2?[-150,-240]:[-100,-900],R:i%2&&i!==2?[100,-900]:[150,-240],lb:1,rb:-1,tilt:Math.sin(t*7+i)*.05,sq:i===2?1.04:1,...o}));heat(540,560,900,t,{n:6,k:.9})});badge('x',880,300,S(t,W('tren',3)+.1))});

/* 5. KIPAS TANGAN */
shot(st('tangan'),st('pikul'),(t,l)=>{const a=W('tangan',3),b=W('tangan',7),q=Math.max(0,t-a),ph=l*13+q*q*10,k=rg(t,a,b),d=E(t,b+.05,b+.4),am=t<b+.2?1:.12,s=Math.sin(ph)*am;cam(540,lerp(960,930,k),lerp(1,1.14,k*(1-d*.4)),0,()=>{street(t,{off:5,sky:['#ff9a3d','#ffe3a0'],clouds:'#fff1cf'});sun(180,330,.8,t);if(t>a+.4&&t<b)speed(540,930,620,t,'#fff6d8',.6*k);
  if(t>a&&t<b+.2)for(let i=0;i<3;i++)al(.75,()=>ln(`M${745+i*34} ${800-i*26}q${40+i*8} ${70} 0 ${150+i*50}`,'#fff',10));
  hero({x:540,y:FY,s:1.12,t,mouth:d>.3?'pant':k>.35?'wob':'smile',eye:d>.3?'half':k>.6?'shut':'open',brow:k>.3?-1:.1,wet:lerp(.4,1,k),hot:lerp(.35,1,k),sweat:lerp(.2,1,k),lean:d*.05+s*.012,head:[s*4*k,d*26],tilt:d*.09,L:[-165,-235+d*20],R:[lerp(205,190,d)+s*14,lerp(-520,-330,d)+s*10],rb:.9,inR:()=>handFan(lerp(-.25,.55,d)+s*.5)});heat(540,FY+20,820,t,{n:6,k:lerp(.3,1,k)})});badge('x',220,760,S(t,b+.15)*.0);badge('x',860,300,S(t,b+.15))},1);

/* 6. PIKUL */
shot(st('pikul'),st('sains1'),(t,l)=>{cam(540,960,1.0,0,()=>{const px=l*330;street(t,{off:0,px});const y=FY,wob=Math.sin(l*17)*.03;
  ln(`M330 ${y-330}C240 ${y-60} 150 ${y+20+Math.sin(l*8)*8} 40 ${y+6}S-120 ${y+26} -260 ${y+8}`,INK,17);
  if(l>.2){const cx=lerp(-160,150,eo(rg(l,.2,1.6)))+Math.sin(l*9)*12;ln(`M330 ${y-330}C240 ${y-60} 150 ${y+20} ${cx+110} ${y+4}`,INK,17);sh(rr(cx+86,y-14,52,36,8),'#3a3d52',7);cat(cx,y+18-Math.abs(Math.sin(l*10))*18,.95,{t,run:1})}
  hero({x:570,y,s:1.06,t,side:1,step:l*8.5,turn:.95,lean:.2+wob,tilt:-.12,mouth:t>W('pikul',3)?'open':'wob',eye:'shut',brow:-1,wet:.9,hot:.8,sweat:.85,backItem:()=>{standFan(-150,-160,1.18,-.26+wob*2,l);ln('M-92-420Q-140-330-90-250','#231a3a',30);ln('M-92-420Q-140-330-90-250','#c9793a',14)},L:[-60,-395],lb:1,R:[190,-215+Math.sin(l*8.5)*14],rb:-1,inR:()=>{sh(rr(-88,18,176,124,18),'#a45a32',9,()=>{X.fillStyle='#84421f';X.fillRect(-90,70,180,14)});ln('M-34 18Q-34-10 0-10T34 18',INK,13);sh(rr(-15,64,30,28,6),'#ffd93b',6)}})});badge('x',860,300,S(t,W('pikul',7)-.05))},1);

/* 7-8. SAINS */
shot(st('sains1'),st('reveal'),(t,l)=>{const a=W('sains1',1),b=W('sains1',4),c=W('sains2',2),d=W('sains2',4),wk=E(t,a,a+.35)*(1-E(t,c-.1,c+.15)),cool=E(t,a,a+.4)*(1-E(t,c,c+.35));
  cam(540,960,1.03+.03*Math.sin(l),0,()=>{X.fillStyle=mix('#ff9a3d','#5fd0f5',cool);X.fillRect(-300,-300,1700,2500);X.fillStyle=mix('#ffb35c','#9ae6ff',cool);X.fill(el(540,900,720,620));
  const top='M-400 1010Q540 780 1480 1010V2300H-400Z',sk=mix('#ee6f4a','#dba274',cool*rg(t,b,b+.8));sh(top,sk,10,()=>{X.fillStyle=dark(sk,.12);X.fill(new Path2D('M-400 1200Q540 970 1480 1200V2300H-400Z'));X.fillStyle=dark(sk,.24);X.fill(new Path2D('M-400 1450Q540 1230 1480 1450V2300H-400Z'))});
  for(let i=0;i<15;i++){const x=20+i*76+hash(i)*30,y=1008-Math.sin(x/1080*3.14)*105+hash(i+5)*150+20,w=wk*(34+Math.sin(t*22+i)*10);ln(`M${x} ${y}Q${x+8+w*.4} ${y-34} ${x+18+w} ${y-58+w*.4}`,'#6a3426',9)}
  heat(540,960,900,t,{n:6,k:1-cool,h:300,c:'#ff4326'});
  [[170,1010,.95],[420,930,1.1],[690,935,1.15],[930,1015,.95],[300,1130,1.05],[560,1100,1.25],[810,1140,1.05]].forEach(([x,y,s],i)=>{const o=b+.02+i*.12,off=E(t,o,o+.38),on=S(t,d+i*.06,.35),q=t<c?1-off:on*1.12;const p=rg(t,o+.05,o+.75);if(p>0&&p<1)for(let j=0;j<3;j++)al((1-p)*.9,()=>sh(el(x+p*(150+j*70),y-60-p*(150+j*60),20+p*34),'#ffffff',0));
    if(q>.02)at(x,y,[s*q*(1+Math.sin(t*10+i)*.04),s*q*(1-Math.sin(t*10+i)*.05)],wk*(.22+Math.sin(t*24+i)*.05),()=>{al(.22,()=>{X.fillStyle='#5a1a2a';X.fill(el(8,8,92,20))});sh('M0-178C44-120 92-84 92-34C92 6 50 12 0 12S-92 6-92-34C-92-84-44-120 0-178Z','#5cc8ff',9,()=>{X.fillStyle='#2f9fe0';X.fill(new Path2D('M40-190C120-80 80 0-20 20H140V-190Z'));X.fillStyle='#fff';X.fill(el(-44,-66,13,24,.4))});
      const sad=t<c;for(const g of[-26,26]){sh(el(g,-52,15,19),'#fff',6);X.fillStyle=INK;X.fill(el(g+(sad?5:0),-49,7,9))}if(sad&&wk>.3)sh(el(0,-20,10,13),'#7a1f3d',6);else ln(sad?'M-14-16Q0-24 14-16':'M-20-24Q0 2 20-24',INK,8);if(!sad)ln('M-42-82L-14-72M42-82L14-72',INK,8)})});
  wind(-140,820,.03,1150,360,t,{n:7,k:wk,w:15,sp:1.6})});
  if(t<c){tag('ANGIN + PELUH = SEJUK',540,430,84,'#ffe23d',INK,S(t,b,.3),-.03);badge('v',860,270,S(t,W('sains1',6)+.1))}else badge('x',860,300,S(t,W('sains2',6)))},1);

/* 9. REVEAL */
shot(st('reveal'),st('poket'),(t,l)=>{const a=W('reveal',2)-.05,k=rg(t,a,a+.28),u=t-a-.28,y=k<1?lerp(-900,0,k*k):-Math.abs(Math.sin(u*8.5))*120*Math.exp(-u*5.5),sq=k<1?1.08:1-.24*Math.exp(-u*9)*Math.cos(u*22);
  cam(540,960,lerp(1,1.08,E(t,a+.2,a+1.6)),k>=1?Math.sin(u*50)*.012*Math.exp(-u*7):0,()=>{rays('#0fa394','#22bfae',t,540,760);ring(540,1180,rg(t,a+.28,a+.8));
  sh('M130 1230V1330Q540 1500 950 1330V1230Z','#ffffff',10,()=>{X.fillStyle='#d9dcee';X.fillRect(640,1200,400,300)});sh(el(540,1230,410,104),'#ffd93b',10,()=>{X.fillStyle='#ffc21f';X.fill(el(540,1262,380,90))});al(.25*k,()=>{X.fillStyle='#5a3a00';X.fill(el(560,1232,220*k,40))});
  wind(330,700,3.0,520,520,t,{n:6,k:E(t,a+.7,a+1),w:15,sp:1.7});wind(620,560,-.5,420,200,t,{n:0,k:0});fan(520,1005+y,1.0,{t,sq,r:Math.sin(t*2.2)*.03});confetti(540,900,t-a-.25)});
  if(t<a+.2){txt('?',540,1010,300+Math.sin(t*20)*14,'#ffffff')}tag('ANGIN YANG IKUT KORANG',540,300,80,'#ffe23d',INK,S(t,W('reveal',5),.3),-.03)},1);

/* 10. SAIZ + POKET */
const PK=W('poket',6)-.08;
shot(st('poket'),PK,(t,l)=>{rays('#ff9f45','#ffb566',-t,540,820);al(.22,()=>{X.fillStyle='#5a1a00';X.fill(el(400,1190,220,34));X.fill(el(800,1190,200,30))});fan(390,985,.86,{t});const k=S(l,.08,.35);at(lerp(1400,800,k),850,1,.03,()=>{sh(rr(-160,-340,320,680,44),'#2a2a38',10);X.save();X.clip(rr(-138,-318,276,636,28));const g=X.createLinearGradient(0,-320,0,320);g.addColorStop(0,'#4fa8ff');g.addColorStop(1,'#8a63f2');X.fillStyle=g;X.fillRect(-150,-330,300,660);X.restore();txt('2:00',0,-190,104,'#fff');txt('35°C',0,-105,54,'#fff');sun(0,80,.36,t)});
  const d=S(t,W('poket',2),.35);if(d>0)at(150,846,[1,d],0,()=>{ln('M0-340V340M-30-340H30M-30 340H30','#231a3a',22);ln('M0-340V340M-30-340H30M-30 340H30','#ffffff',11)});tag('12.5 CM',330,330,104,'#ffffff',INK,S(t,W('poket',3),.3),-.06)});
shot(PK,st('angin'),(t,l)=>{const k=E(t,PK+.02,PK+.36),z=E(t,PK+.36,PK+.75);cam(540,lerp(1080,1000,z),lerp(1.45,1.18,z),0,()=>{street(t,{off:2});const fy=lerp(-560,-318,k)+Math.sin(cl((l-.36)*6)*3.14)*10;hero({x:540,y:FY,s:1.12,t,mouth:'grin',eye:z>.4?'happy':'open',brow:.25,wet:.15,look:[.3,z>.4?0:1],head:[0,k<1?6:0],L:[-185,-250],R:[lerp(150,215,z),lerp(-560,-520,z)],rb:.8,inR:z>.6?()=>sh('M-20-24Q-26-84 0-86T18-30Z','#d79a6b',9):undefined,
    pocket:()=>{at(34,0,1,0,()=>{X.save();X.beginPath();X.rect(-200,-900,400,636);X.clip();fan(4,fy+34,.31,{t});X.restore();sh('M-62-292H62V-216Q62-186 0-186T-62-216Z','#0c8f80',9);sh(rr(-68,-302,136,28,8),'#ffd93b',8)})}})});badge('v',860,300,S(t,W('poket',8)))});

/* 11. ANGIN */
shot(st('angin'),st('tahap'),(t,l)=>{const a=W('angin',1),k=E(t,a,a+.22),j=Math.sin(t*46)*5*k;cam(540+j*.5,960,1.02,j*.0006,()=>{street(t,{off:4});sh(rr(256,150,34,1240,8),'#4a5170',9);sh('M230 160Q270 90 390 110V150Q300 140 290 170Z','#4a5170',9);sh(el(390,140,46,24),'#ffe58a',8);
  if(k<.5)cat(250,FY+10,1.0,{t});else cat(112,760+j,1,{t,cling:1});
  if(k>.5)for(let i=0;i<9;i++){const p=(t*1.6+hash(i))%1;at(1180-p*1400,420+hash(i+4)*700+Math.sin(p*9+i)*50,1,t*7+i,()=>sh(i%2?rr(-26,-34,52,68,4):'M0-40Q34-10 0 34Q-34-10 0-40Z',i%2?'#fff':'#5fc46c',7))}
  hero({x:585,y:FY,s:1.08,t,flip:1,turn:.7,lean:-.13*k,tilt:-.08*k,blow:-k,mouth:k>.5?'grin':'sad',eye:k>.5?'happy':'half',brow:k>.5?.2:-1,wet:.95*(1-E(t,a+.1,a+1.1)),hot:.8*(1-E(t,a,a+.8)),sweat:k<.5?.7:0,L:[-190-50*k,-270-60*k],lb:-1,R:[300,-430],rb:-.7,inR:()=>fanSide(.98,{t})});
  if(k>.1&&t<a+.8)for(let i=0;i<9;i++){const p=(rg(t,a,a+.8)*1.4+hash(i)*.4)%1;drop(480-p*520,820+hash(i)*180-p*120,1.1*(1-p),-1.5)}
  wind(790,880,3.1416,880,330,t,{n:7,k,w:16,sp:2.5})});tag('9 m/s',800,330,140,'#18a4ff','#fff',S(t,W('angin',5)-.05,.3)*(1+.03*Math.sin(t*30)),.06)},1);

/* 12. TAHAP */
shot(st('tahap'),st('bateri'),(t,l)=>{const p4=[4,5,6,7].map(i=>W('tahap',i)),a=W('tahap',1);let n,pr=0;if(t<p4[0]-.1)n=1+99*eio(rg(t,a-.1,a+.95)),pr=1;else{n=20;p4.forEach((p,i)=>{if(t>=p)n=40+i*20;pr=Math.max(pr,1-Math.abs(t-p-.02)/.09)})}const pw=n/100;
  cam(540+Math.sin(t*60)*3*pw,960,1,0,()=>{rays('#6a4de0','#7f63f0',t,540,760);wind(300,700,3.02,480,620,t,{n:7,k:.35+.65*pw,w:9+8*pw,sp:.8+1.8*pw});fan(540,1000,1.12,{n,t,sp:.2+pw,press:pr});
  const fx=508-0,fy=867;at(fx+18-pr*6,fy+18-pr*6,1,0,()=>{hose(330,520,26,26,650,.25,78,'#d79a6b');sh('M-22 2C-20-26 22-34 40-6L96 74L40 120L-14 40Q-24 20-22 2Z','#d79a6b',9);sh('M-14-2Q0-22 20-10L26 8Q4 6-6 18Z','#ffd9bd',6)});if(pr>.3)ring(fx,fy,1-pr*.8,'#ffe23d')});
  tag(`TAHAP ${Math.round(n)}`,540,240,118,INK,'#ffe23d',S(t,a-.15,.25)*(1+.07*pr),0)},1);

/* 13. BATERI */
shot(st('bateri'),st('settle'),(t,l)=>{const a=W('bateri',2)-.35,k=E(t,a,W('bateri',7)+.05),nt=E(k,.62,.95),ds=E(k,.35,.6);const s0=mix(mix('#45b8f5','#ff8a5c',ds),'#1a1d52',nt),s1=mix(mix('#c4edff','#ffd08a',ds),'#4a4a9a',nt);
  cam(540,960,1.0+.03*k,0,()=>{const g=X.createLinearGradient(0,0,0,1330);g.addColorStop(0,s0);g.addColorStop(1,s1);X.fillStyle=g;X.fillRect(-200,-200,1500,1700);if(nt>.1)for(let i=0;i<40;i++)al(nt*(.5+.5*Math.sin(t*5+i)),()=>{X.fillStyle='#fff';X.fill(el(hash(i)*1080,hash(i+9)*1000,3+hash(i+4)*4))});
  const an=lerp(2.5,-.5,k);sun(540+Math.cos(an)*470,1000-Math.sin(an)*760,.62,t);const m=an+2.75;if(nt>.02)at(540+Math.cos(m)*430,1000-Math.sin(m)*780,1,0,()=>{sh(el(0,0,92),'#fff3c9',9,()=>{X.fillStyle='#ecdcA0'.toLowerCase();X.fill(el(28,-22,20));X.fill(el(-26,26,14))})});
  X.fillStyle=mix('#7fd06a','#2c5a5c',nt);X.fill(new Path2D('M-200 1240Q540 1120 1300 1240V2300H-200Z'));ln('M-200 1240Q540 1120 1300 1240',INK,9);clock(600,590,250,8+12*k);
  wind(300,820,3.05,430,300,t,{n:5,k:1,w:12});fan(400,1060,.8,{n:20,t});at(810,1090,S(l,.06,.3)*.95,.04,()=>{sh(rr(150,-44,34,88,10),'#fff',9);sh(rr(-160,-96,316,192,30),'#fff',10);for(let i=0;i<4;i++)sh(rr(-138+i*70,-72,58,144,12),i||Math.sin(t*9)>-.3||k<.9?'#1cc46d':'#ffe23d',7)})});
  tag('SAMPAI 12 JAM*',540,215,104,'#ffe23d',INK,S(t,W('bateri',4),.3),-.03);if(t>W('bateri',4)){X.font='800 37px Baloo';X.textAlign='center';X.lineWidth=10;X.lineJoin='round';X.strokeStyle=INK;X.strokeText('*Ikut spesifikasi penjual. Bergantung pada tahap kelajuan.',540,1420);X.fillStyle='#fff';X.fillText('*Ikut spesifikasi penjual. Bergantung pada tahap kelajuan.',540,1420)}},1);

/* 14. SETTLE */
const PS=W('settle',2)-.06,BO=W('settle',4)-.06;
const happy=(t,o={})=>{const{x=490,y=FY,s=1.1}=o;hero({x,y,s,t,turn:.35,blow:-.6,mouth:'grin',eye:'happy',brow:.15,L:[-190,-265],lb:-1,R:[290,-430],rb:-.7,inR:()=>fanSide(.92,{t}),...o});const q=x+(290-85)*s;wind(q-30*s,y-(430+192*.92)*s,3.1416,480*s,190*s,t,{n:5,k:1,w:11,sp:2})};
shot(st('settle'),PS,(t,l)=>cam(540,960,1.02+l*.08,0,()=>{street(t,{off:1});busStop(520,GY+60);sun(150,300,.6,t);happy(t)}),1);
shot(PS,BO,(t,l)=>cam(540,960,1.02+l*.08,0,()=>{street(t,{off:6});for(const q of[30,1050])sh(rr(q-12,470,24,1000,6),'#a86b3c');hero({x:250,y:1450,s:.92,t,shirt:'#ff5d8f',style:1,skin:'#e0a67a',stripe:null,mouth:'open',eye:'open',L:[-150,-250],R:[190,-760+Math.sin(t*14)*24],rb:1,shadow:0});
  sh(rr(-40,1130,1160,330,10),'#c98a4f',10,()=>{X.fillStyle='#ad7139';for(let i=0;i<5;i++)X.fillRect(-40,1190+i*60,1160,9)});['#ff5b3a','#ffd21f','#63c155','#ff9d2e'].forEach((c,j)=>{const x=130+j*275;for(let i=0;i<9;i++){const r=i<5?0:1,q=i<5?i:i-4.5;sh(el(x-88+q*44,1096-r*36,29),c,7,()=>{X.fillStyle='#fff';X.globalAlpha=.5;X.fill(el(x-98+q*44,1086-r*36,7));X.globalAlpha=1})}sh(rr(x-128,1104,256,64,10),'#e0a566',9)});
  for(let i=0;i<9;i++)sh(`M${-60+i*134} 400H${74+i*134}V520A67 44 0 0 1 ${-60+i*134} 520Z`,i%2?'#fff':'#22a566',9);happy(t,{x:560,y:FY+60})}));
shot(BO,st('payung'),(t,l)=>{const off=l>.12,hf=l>.6;cam(540,960,1.02+l*.03,0,()=>{X.fillStyle='#7f92d6';X.fillRect(-300,-300,1700,2500);X.fillStyle='#7488cd';for(let i=0;i<9;i++)X.fillRect(i*150-60,-300,70,1700);
  sh(rr(90,260,360,430,14),'#fff',10);X.save();X.clip(rr(116,286,308,378,6));X.fillStyle='#1a1d52';X.fillRect(100,270,340,410);sh(el(330,390,58),'#fff3c9',0);X.fillStyle='#fff';for(let i=0;i<14;i++)X.fill(el(120+hash(i)*300,290+hash(i+3)*370,3.5));X.restore();ln(rr(116,286,308,378,6),INK,8);ln('M270 286V664M116 475H424','#fff',15);
  ln('M780-200V330',INK,9);sh('M716 330Q720 250 780 250T844 330Z','#3a3d52',9);sh(el(780,366,38),off?'#8d93b5':'#ffe58a',8);if(!off)al(.35,()=>{X.fillStyle='#ffe58a';X.fill(el(780,366,220))});
  sh(rr(110,860,860,560,50),'#a45a32',10);for(const q of[-1,1])sh(rr(540+q*190-160,960,320,190,60),'#fff',9,()=>{X.fillStyle='#d5dbf2';X.fillRect(540+q*190-160,1100,320,60)});});
  cam(540,960,1.02+l*.03,0,()=>{const o={x:470,y:1530,s:1.0,noLegs:1,shadow:0,shirt:'#f4f1ff',stripe:null};if(!hf)hero({...o,t,mouth:off?'open':'smile',eye:off?'shock':'open',brow:-.8,L:[-170,-260],R:[170,-260]});else happy(t,o);
  sh('M40 1330Q540 1230 1040 1330V1760H40Z','#ff8a5c',10,()=>{X.fillStyle='#f3713f';X.fill(new Path2D('M40 1480Q540 1390 1040 1480V1530Q540 1440 40 1530Z'));X.fillStyle='#ffe3c9';X.fill(new Path2D('M40 1320Q540 1220 1040 1320V1376Q540 1276 40 1376Z'))});cat(870,1300,.95,{t})});
  if(off){const g=X.createRadialGradient(500,900,200,500,960,1150);g.addColorStop(0,hf?'rgba(24,20,80,.12)':'rgba(24,20,80,.35)');g.addColorStop(1,'rgba(14,10,50,.72)');X.fillStyle=g;X.fillRect(0,0,1080,1920)}badge('v',860,300,S(t,W('settle',8)))});

/* 15-16. PAYUNG / PANAS */
shot(st('payung'),st('panas'),(t,l)=>cam(540,960,1+l*.04,0,()=>{street(t,{off:0,sky:['#61738f','#b4c2d3'],clouds:'#8393a8',tint:'rgba(50,60,110,.26)'});for(let i=0;i<70;i++){const p=(t*2.6+hash(i))%1,x=hash(i+30)*1300-60-p*60,y=p*1700-100;if(Math.abs(x-590)<330&&y>560)continue;ln(`M${x} ${y}l-9 66`,'#d6efff',7)}for(let i=0;i<9;i++){const p=(t*2+hash(i))%1;al(1-p,()=>ln(el(hash(i+5)*1080,1450+hash(i+8)*140,10+p*52,3+p*12),'#e4f5ff',7))}
  hero({x:540,y:FY,s:1.06,t,mouth:'smile',eye:'open',brow:.1,look:[.4,-.6],L:[-165,-235],R:[150,-470],rb:.9,inR:()=>umbrella(1.12,t)})}),1);
shot(st('panas'),st('perlu'),(t,l)=>cam(540,960,1+l*.05,0,()=>{street(t,{off:0,sky:['#ff9a3d','#ffe3a0'],clouds:'#fff1cf'});sun(200,310,.95,t);heat(540,FY+20,900,t,{n:6,k:.6});happy(t,{x:490,s:1.06})}));

/* 17. KEPERLUAN */
shot(st('perlu'),st('cta'),(t,l)=>{const a=W('perlu',2),b=W('perlu',4),k=rg(t,b,b+.13),u=t-b-.13;cam(540,960,1+(k>=1?.05*Math.exp(-u*6):0),k>=1?Math.sin(u*55)*.014*Math.exp(-u*7):0,()=>{rays('#ffb52e','#ffc75a',t,540,1000);
  for(const[x,c,i]of[[180,'p',0],[905,'u',1],[330,'w',2]]){const q=S(t,b+.1+i*.07,.35);if(i<2&&q>0)fan(x,1290,.52*q,{t,c})}al(.2,()=>{X.fillStyle='#7a3a00';X.fill(el(560,1500,250,36))});const j=t>b?Math.abs(Math.sin(cl((t-b)*2.2)*3.14))*110:0;fan(540,1262-j,.98,{t,r:Math.sin(t*3)*.03});confetti(540,820,t-b);
  const q=S(t,a,.25);if(q>0)at(540,300,q,-.04,()=>{sh(rr(-370,-92,740,184,44),'#ffffff',10);txt('KEMAHUAN',0,0,136,'#9a98ad');const w=eo(rg(t,a+.5,a+.75));if(w>0)ln(`M-330 14L${-330+660*w} ${14-34*w}`,'#ff3b4a',24)});
  if(k>0)at(540,560,lerp(2.6,1,eo(k)),lerp(-.25,-.045,eo(k)),()=>{X.fillStyle=INK;X.fill(rr(-470,-110,940,248,56));sh(rr(-460,-118,920,232,52),'#1cc46d',11);txt('KEPERLUAN',0,0,154,'#fff')})})},1);

/* 18. CTA */
shot(st('cta'),end+1,(t,l)=>{const a=W('cta',5),k=E(t,a,W('cta',9)+.45);cam(540,960,1,0,()=>{street(t,{off:6});sun(130,560,.55,t);
  const x=300,y=FY-10,m=k;sh(el(x,y+16,1+250*k,1+58*k),'#ffb46b',9*Math.min(1,k*4),()=>{X.fillStyle='#e0a67a';X.fill(el(x-40,y+10,120*k,20*k))});
  at(x,y,[1+m*.38,1-m*.66],Math.sin(t*8)*.03*m,()=>hero({x:0,y:0,s:.95,t,shirt:'#ff8a3d',skin:'#efc09a',hair:'#5a3324',stripe:null,mouth:k>.15?'open':'sad',eye:k>.15?'shock':'half',brow:-1,wet:.6,hot:.9,sweat:1-k*.7,shadow:0,L:[-150-40*k,-250-Math.sin(k*3.14)*330],R:[150+40*k,-250-Math.sin(k*3.14)*330],lb:k>.1&&k<.9?-1:1,rb:k>.1&&k<.9?1:-1}));
  if(k>.05)for(let i=0;i<6;i++){const p=(t*1.4+hash(i))%1;drop(x-150+hash(i+3)*300,y-520*(1-k*.6)+p*430*(1-k*.6),.9*(1-p*.4),0,(1-p))}
  const lk=E(t,a+.25,a+.5);happy(t,{x:680,s:.95,turn:lerp(.3,-.9,lk),eye:lk>.5?'shock':'happy',mouth:lk>.5?'open':'grin',look:[-1*lk,.7*lk],brow:lk>.5?-.6:.15,L:lk>.5?[-185,-265]:[-250,-300+Math.sin(t*12)*26],lb:-1})});
  const q=S(l,.08,.32);if(q>0)at(540,275,q,-.025,()=>{X.fillStyle=INK;X.fill(rr(-372,-206,744,432,50));X.save();X.clip(rr(-364,-212,728,416,44));X.fillStyle='#fff';X.fillRect(-370,-220,740,440);X.drawImage(IM[0],0,30,300,500,-364,-212,262,416);X.drawImage(IM[1],0,0,430,380,-102,-212,466,416);X.restore();ln(rr(-364,-212,728,416,44),INK,10)});
  const r=S(t,W('cta',1)-.05,.3);if(r>0)at(170,1610+Math.sin(t*10)*24,r,0,()=>sh('M-34-110H34V10H88L0 112L-88 10H-34Z','#ffd21f',12));},1);

/* ===== kapsyen ===== */
const caps=[];for(const l of TM.lines){let c=[];const fl=()=>{if(c.length)caps.push({w:c,l});c=[]};for(const w of l.words){const n=c.reduce((a,q)=>a+q.w.length+1,0);if(c.length>=3||(c.length&&n+w.w.length>15))fl();c.push(w);if(/[.,?!]$/.test(w.w))fl()}fl()}
caps.forEach((c,i)=>{c.s=c.w[0].s-.03;const n=caps[i+1];c.e=Math.min(c.w.at(-1).e+.2,n?n.w[0].s-.03:1e9)});
function caption(t){const c=caps.find(c=>t>=c.s&&t<c.e);if(!c||c.l.id==='perlu')return;let on=0;c.w.forEach((w,i)=>{if(t>=w.s-.02)on=i});const ws=c.w.map(w=>w.w.replace(/[.,]/g,''));X.font='800 100px Baloo';X.textBaseline='middle';X.textAlign='left';const sp=26,wd=ws.map(w=>X.measureText(w).width),tot=wd.reduce((a,b)=>a+b)+sp*(ws.length-1);
  at(540,1292,(.8+.2*back(cl((t-c.s)/.15)))*Math.min(1,960/tot),0,()=>{let x=-tot/2;const xs=wd.map(w=>{const q=x;x+=w+sp;return q});X.lineJoin='round';X.strokeStyle=X.fillStyle=INK;X.lineWidth=26;ws.forEach((w,i)=>{X.strokeText(w,xs[i],8);X.strokeText(w,xs[i],0)});ws.forEach((w,i)=>{X.fillStyle=i===on?'#ffe23d':'#ffffff';X.fillText(w,xs[i],0)})})}
const WC=['#ff4d5a','#ffd21f','#12b8a4','#8a63f2','#ff8a3d'];
function wipe(p,c){const x=lerp(-2300,1700,p);for(const[o,q]of[[-90,INK],[0,WC[c%5]]]){X.fillStyle=q;X.beginPath();X.moveTo(x+o,-20);X.lineTo(x+1500-o,-20);X.lineTo(x+1900-o,1940);X.lineTo(x+400+o,1940);X.fill()}}
function frame(t){const i=Math.max(0,shots.findLastIndex(s=>t>=s.a)),s=shots[i],l=t-s.a;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.clearRect(0,0,1080,1920);const z=!s.wipe&&i?1+.1*(1-eo(cl(l/.22))):1;X.save();X.translate(540,960);X.scale(z,z);X.translate(-540,-960);s.u(t,l);X.restore();
  shots.forEach((q,j)=>{if(q.wipe&&Math.abs(t-q.a)<.17)wipe((t-q.a+.17)/.34,j)});caption(t)}
window.frame=frame;window.ready=1;
