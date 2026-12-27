import {shopSeed,T,cl,lerp,rg,eio,eo,back,S,E,hash,M,own,basic,mesh,box,cyl,sph,cap,G,tube,canvasTex,label,drop,hero,fan,hold,headPos,wind,heat,sun,confetti,palm,tree,street,busStop,standFan,cat,umbrella,phone,clock} from './lib.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
await document.fonts.load('800 90px Baloo');
const TM=await(await fetch('/src/timing.json')).json();
const L=Object.fromEntries(TM.lines.map(l=>[l.id,l]));const W=(id,i)=>L[id].words[i].s;const st=id=>L[id].start-.12;
const $=q=>document.getElementById(q);
const R=new T.WebGLRenderer({canvas:$('c'),antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1080/1920,.1,200);cam.setViewOffset(1080,1920,0,150,1080,1920);
const pm=new T.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
const key=new T.DirectionalLight('#fff',2.4);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0005;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:40});
const hemi=new T.HemisphereLight('#fff','#9ac48a',1);const pt=new T.PointLight('#ffd9a0',0,12,1.6);scene.add(key,key.target,hemi,pt);
const skyC=new Map();
function sky(a,b,stars){const k=a+b+stars;if(!skyC.has(k))skyC.set(k,canvasTex(270,480,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(.62,b);x.fillStyle=q;x.fillRect(0,0,w,h);if(stars){x.fillStyle='#fff';for(let i=0;i<60;i++)x.fillRect(hash(i)*w,hash(i+99)*h*.55,1.4,1.4)}}));scene.background=skyC.get(k)}
const LT={day:['#1f8fe8','#a9e4ff',2.5,.75,.35,'#fff6e2'],hot:['#ff8a2b','#ffe08a',2.6,.75,.35,'#ffe3b0'],night:['#0b1140','#2c3c86',.5,.35,.12,'#9fb6ff'],dusk:['#4a2c86','#ff9a6b',1.6,.6,.3,'#ffc79a'],rain:['#5c6f86','#a9b8c6',1.1,.8,.35,'#dfe9f5'],cool:['#0fa3d8','#c9f6ff',2.3,.8,.4,'#fff'],stu:['#0d8f86','#5fe0c8',2.2,.7,.6,'#fff']};
function light(n,x=0,y=0,z=0){const l=LT[n];sky(l[0],l[1],n==='night');key.intensity=l[2];hemi.intensity=l[3];scene.environmentIntensity=l[4];key.color.set(l[5]);key.target.position.set(x,y,z);key.position.set(x+4.5,y+11,z+8);pt.intensity=0}
function C(px,py,pz,tx,ty,tz,fov=35){cam.fov=fov;cam.position.set(px,py,pz);cam.lookAt(tx,ty,tz);cam.updateProjectionMatrix()}
/* ---- DOM ---- */
function put(el,x,y,s=1,r=0,o=1){el.style.display=s<=.01||o<=0?'none':'';el.style.opacity=o;el.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) rotate(${r}deg) scale(${s})`}
const BD={x:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#ff3b4a" stroke="#fff" stroke-width="8"/><path d="M33 33l34 34M67 33L33 67" stroke="#fff" stroke-width="12" stroke-linecap="round"/></svg>',v:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#19c26b" stroke="#fff" stroke-width="8"/><path d="M29 52l15 15 28-32" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'};
let bk;function badge(k,t,at,x=840,y=330){if(t<at)return;if(bk!==k){$('badge').innerHTML=BD[k];bk=k}put($('badge'),x,y,S(t,at,.3),Math.sin((t-at)*30)*12*Math.max(0,1-(t-at)*2.5))}
function tag(id,txt,bg,fg,x,y,s,r=-3){const e=$(id);if(e.textContent!==txt)e.textContent=txt;e.style.background=bg;e.style.color=fg;put(e,x,y,s,r)}
const V=(x,y,z)=>new T.Vector3(x,y,z);
const bigSun=(g,x,y,z,s)=>{const q=sun();q.position.set(x,y,z);q.scale.setScalar(s);g.add(q);return q};
function clouds(g,z=-14,c='#fff'){const r=[];for(let i=0;i<5;i++){const q=G();for(let j=0;j<4;j++){const s=sph(.8+hash(i*4+j)*.6,basic(c),j*.9-1.4,hash(i+j)*.4,0);s.castShadow=false;s.scale.y=.6;q.add(s)}q.position.set((i-2)*5,6.5+hash(i+3)*3.5,z);g.add(q);r.push(q)}g.cl=t=>r.forEach((q,i)=>q.position.x=(i-2)*5+t*.15)}

const shots=[];const shot=(a,b,build)=>shots.push({a,b,build});
const end=TM.total;

/* 1. HOOK */
shot(0,st('harihari'),()=>{const g=G(street());clouds(g);const sn=bigSun(g,1,3.4,-.9,.5),h=hero();g.add(h);
  const pud=mesh(new T.CircleGeometry(1,48),new T.MeshStandardMaterial({color:'#5cc4f2',roughness:.05,metalness:.1,transparent:true,opacity:.9}),0,.008,.1);pud.rotation.x=-Math.PI/2;pud.castShadow=false;g.add(pud);
  const sh=G(cyl(.42,.36,.12,M('#dfe5ec',{metalness:.6,roughness:.25}),0,0,0),cyl(.1,.16,.2,M('#dfe5ec',{metalness:.6,roughness:.25}),0,.14,0),tube([[0,.2,0],[0,.55,0],[.25,.8,0],[1.2,.85,0],[4,.85,0]],.05,M('#dfe5ec',{metalness:.6,roughness:.25})));g.add(sh);
  const wa=[];for(let i=0;i<60;i++){const m=cap(.016,.22,new T.MeshBasicMaterial({color:'#9fe0ff',transparent:true,opacity:.85}));m.castShadow=false;g.add(m);wa.push(m)}
  const dk=G(sph(.2,'#ffd21f',0,.12,0),sph(.13,'#ffd21f',0,.36,.08));const bb=sph(.06,'#ff8a2b',0,.34,.22);bb.scale.y=.5;dk.add(bb,sph(.02,'#111',-.05,.4,.19),sph(.02,'#111',.05,.4,.19));g.add(dk);
  return{g,u(t){light('day');sn.tick(t);g.cl(t);sn.position.set(.98+Math.sin(t*2)*.05,3.35+Math.sin(t*3)*.06,-.9);const a=W('hook',5),b=W('hook',9),k=E(t,0,a);h.position.z=lerp(-1.3,.2,k);
    if(t<a){h.walk(t*11,.65);h.arm('L',Math.sin(t*11)*.6,.12,.35);h.arm('R',-Math.sin(t*11)*.6,.12,.35);h.face('grin',.15)}else{h.walk(0,0);h.b.position.y=.0;const j=S(t,a,.3);h.arm('L',.35*j,.75*j,.9*j);h.arm('R',.35*j,.75*j,.9*j);h.face(t<b?'open':'sad',-.35)}
    h.squint(t>b?.85:0);h.head.rotation.x=t>a&&t<b?.42*S(t,a,.25):0;h.wet(E(t,a-.3,a+.7));h.sweat(t,cl(rg(t,.4,a+.3)),.5);
    const p=eo(rg(t,a,b+.9));pud.scale.setScalar(.001+1.25*p);
    const q=S(t,b-.25,.35);sh.position.set(0,lerp(6,3.35,q),.2);wa.forEach((m,i)=>{m.visible=t>b;const f=(t*2.6+hash(i))%1;const an=hash(i+5)*6.28,r=.36*Math.sqrt(hash(i+8));m.position.set(Math.cos(an)*r*(1+f*.7),3.25-f*3.2,.2+Math.sin(an)*r*(1+f*.7))});
    dk.visible=t>b+.1;dk.position.set(.82,.0+Math.sin(t*7)*.03,.75);dk.scale.setScalar(S(t,b+.1,.35)*1.15+.001);dk.rotation.y=-.4+Math.sin(t*3)*.3;
    const z=E(t,a-.2,a+.5),z2=E(t,b-.3,b+.3);C(lerp(1.1,.25,z),lerp(1.5,2.1,z),lerp(7.2,6.0,z)+z2*2.0,0,lerp(1.95,1.65,z)+z2*.05,0);
    const m=Math.min(300,300*rg(t,.15,W('hook',3)+.1));tag('tag',`${String(Math.floor(m/60)).padStart(2,'0')}:${String(Math.floor(m%60)).padStart(2,'0')}`,'#14121d',m>=300?'#ff5a5a':'#ffe23d',330,250,t<a?1.35:1.35*(1-E(t,a,a+.2)),-3)}}});

/* 2. HARI-HARI */
shot(st('harihari'),st('bas'),()=>{const g=G(street({shops:false}));clouds(g);const h=hero();h.position.set(0,0,1.3);g.add(h);const t1=palm(4),t2=palm(3.4);t1.position.set(-2.8,0,-2);t2.position.set(2.7,0,-2.4);g.add(t1,t2);
  const bd=G();bd.position.set(0,3.15,-1.2);g.add(bd);bd.add(box(3.2,3.5,.14,'#fff',0,0,0,.09),box(3.2,.5,.18,'#ff3b4a',0,1.6,.02,.09));const ti=label('MINGGU INI',2.2,.4,{bg:'#ff3b4a',fg:'#fff',size:86});ti.position.set(0,1.6,.12);bd.add(ti);for(const x of[-1,1])bd.add(cyl(.05,.05,.45,'#444',x,1.8,.05));
  const D=['ISN','SEL','RAB','KHA','JUM','SAB','AHD'],ts=[];D.forEach((d,i)=>{const r=i<3?0:i<6?1:2,x=i<6?(i%3-1)*1:0,q=G();q.position.set(x,.88-r*1,.1);q.add(box(i<6?.92:2.9,.9,.05,'#eef3f8',0,0,0,.02));const l=label(d,.7,.24,{bg:'#eef3f8',fg:'#14121d',size:130});l.position.set(i<6?0:-1.0,i<6?.3:0,.03);q.add(l);const s=sun();s.position.set(i<6?0:.0,i<6?-.1:0,.2);q.add(s);q.s=s;bd.add(q);ts.push(q)});
  const ht=heat(6,2.6);ht.position.set(0,.05,2.1);g.add(ht);
  return{g,u(t,l){light('day');g.cl(t);const a=W('harihari',6);h.wet(.75);h.sweat(t,.5);h.blink(t);h.breathe(t);h.face('sad',-.3);h.head.rotation.y=Math.sin(l*2.2)*.25;const j=E(t,a+.5,a+.9);h.arm('L',2.6*j,.1+.5*j,1.3*j);h.arm('R',2.6*j,.1+.5*j,1.3*j);
    bd.scale.setScalar(S(l,.0,.35)*.0+1);ts.forEach((q,i)=>{const k=S(t,a+i*.12,.3);q.s.scale.setScalar(.001+k*.215);q.s.tick(t+i);q.rotation.x=-(1-rg(t,a+i*.12,a+i*.12+.2))*0+Math.sin(cl((t-a-i*.12)*4)*3.14)*.18});ht.rise(t,.9,.6);
    const z=E(t,a-.2,a+.4);C(lerp(-.9,.35,E(l,0,3.8)),2.3,lerp(10,9,z),0,lerp(2.35,2.6,z),0);badge('x',t<a-.12?t:-9,W('harihari',4),850,300)}}});

/* 3. BAS */
shot(st('bas'),st('tren'),()=>{const g=G(street()),bs=busStop(),h=hero();bs.position.z=-.3;h.position.set(0,0,.5);g.add(bs,h);const sn=bigSun(g,-.95,3.75,.7,.42);const ht=heat(7,3);ht.position.set(0,.05,1.2);g.add(ht);
  return{g,u(t,l){light('hot');sn.tick(t);h.wet(.85);h.sweat(t,.75);h.face('sad',-.4);h.squint(.5);h.breathe(t);h.head.rotation.x=.12;h.arm('R',2.35,.35,1.6+Math.sin(l*10)*.25);h.arm('L',.05,.15,.1);h.spine.rotation.z=.06;ht.rise(t,1,.9);C(lerp(1.7,1.1,l),1.9,lerp(8.2,7.4,l),.1,1.75,0);badge('x',t,W('bas',2)+.12)}}});

/* 4. TREN */
shot(st('tren'),st('tangan'),()=>{const g=G();g.add(box(7,.1,3,'#6b7688',0,-.05,0,.01),box(7,3.6,.1,'#e9eef4',0,1.8,-1.4,.01),box(7,.1,3,'#f6f8fb',0,3.55,0,.01));const wn=[];for(const x of[-2.2,0,2.2]){g.add(box(1.7,1.15,.06,'#30343f',x,2.35,-1.34,.1));const w=mesh(new T.PlaneGeometry(1.55,1),basic('#8fdcff'),x,2.35,-1.29,false);g.add(w);for(let i=0;i<2;i++){const b=mesh(new T.PlaneGeometry(.3,.5+i*.2),basic(i?'#5fae62':'#ffffff'),x,2.15,-1.28,false);g.add(b);wn.push([b,x,i])}}
  g.add(box(7,.16,.1,'#1d6fb8',0,1.5,-1.33,.02));const bar=cyl(.04,.04,7,'#ffd21f',0,3.15,.1);bar.rotation.z=1.5708;g.add(bar);
  const P=[[-1.02,-.55,{shirt:'#ff8a2b',wet:'#a84a08',skin:'#8f5b3a',glasses:true}],[1.0,-.5,{shirt:'#7a5cff',wet:'#3a2790',skin:'#e0ad83',hair:'#4a2f22'}],[-.8,.5,{shirt:'#ff5d8f',wet:'#a0214c',skin:'#d99f74',pants:'#6b4b3a'}],[.86,.55,{shirt:'#5b8cff',wet:'#234a9e',skin:'#a86f48',glasses:true}],[0,.12,{}]];
  const H=P.map(([x,z,o])=>{const h=hero({stripe:false,...o});h.position.set(x,0,z);g.add(h);return h});H[4].stripe&&0;const ht=heat(7,2.6);ht.position.set(0,2.3,1);g.add(ht);
  return{g,u(t,l){light('hot');hemi.intensity=1.3;H.forEach((h,i)=>{h.wet(.9);h.sweat(t+i,.55);h.face(i===4?'open':i%2?'sad':'open',-.4);h.squint(i===4?.75:.25);h.b.rotation.z=Math.sin(t*7+i*.4)*.06;h.b.position.y=Math.abs(Math.sin(t*9+i))*.03;h.arm(i%2?'R':'L',3.0,.12,.1);h.arm(i%2?'L':'R',.1,.05,.2);h.head.rotation.y=[.5,-.5,.35,-.4,0][i]});H[4].arm('L',.1,-.05,.3);H[4].arm('R',.1,-.05,.3);H[4].b.scale.set(.88,1.05,.9);
    wn.forEach(([b,x,i])=>{b.position.x=x+.6-((t*2.6+i*.55+hash(x))%1)*1.2});ht.rise(t,1,1);C(Math.sin(t*9)*.04,2.1,lerp(7.6,6.7,l/1.7),0,1.75+Math.sin(t*13)*.02,0);badge('x',t,W('tren',3)+.1)}}});

/* 5. KIPAS TANGAN */
shot(st('tangan'),st('pikul'),()=>{const g=G(street());clouds(g);const h=hero();h.position.z=.5;g.add(h);const f=G(cyl(.02,.025,.42,'#a9713c',0,.1,0));const d=cyl(.34,.34,.025,'#e6c07a',0,.58,0,40);d.rotation.x=1.5708;f.add(d);for(let i=0;i<5;i++)f.add(box(.6-Math.abs(i-2)*.12,.025,.035,i%2?'#ff5d5d':'#12b3a0',0,.42+i*.08,0,.005));h.AR.h.add(f);const ht=heat(6,2.4);ht.position.set(0,.05,1.3);g.add(ht);const sn=bigSun(g,-.95,3.15,-.6,.42);
  const ln=[];for(let i=0;i<6;i++){const m=mesh(new T.TorusGeometry(.5+i%3*.1,.015,6,20,1),new T.MeshBasicMaterial({color:'#fff',transparent:true}),.62,2.05,1.15,false);g.add(m);ln.push(m)}
  return{g,u(t,l){light('hot');sn.tick(t);g.cl(t);const a=W('tangan',3),b=W('tangan',7);const x=Math.max(0,t-a),ph=l*13+x*x*7,am=t<b+.35?1:.25;const s=Math.sin(ph)*am;
    h.arm('R',1.5+s*.3,.25,1.45-s*.5);f.rotation.set(2.75,.35+s*.25,s*.35);h.arm('L',.05,.16,.15);const k=rg(t,a,b);h.wet(lerp(.45,1,k));h.sweat(t,lerp(.25,1,k),.6*k);h.b.position.x=s*.03*k;const tired=E(t,b,b+.45);h.spine.rotation.x=.38*tired;h.head.rotation.x=.25*tired+s*.03;h.face(tired>.3?'open':k>.3?'sad':'smile',-.35*k);h.squint(k*.6+tired*.25);ht.rise(t,lerp(.4,1,k),.8);
    ln.forEach((m,i)=>{m.material.opacity=(t>a&&t<b+.3)?(.5+.5*Math.sin(ph*1.0+i*2))*.8:0;m.rotation.z=.2+i*.9+ph*.2});
    C(lerp(-.7,.5,E(l,0,3.9)),2.1,lerp(7,5.7,E(t,a,b)),.05,lerp(1.85,1.95,k),0);badge('x',t,b+.15)}}});

/* 6. PIKUL KIPAS */
shot(st('pikul'),st('sains1'),()=>{const g=G(street());clouds(g);const h=hero();g.add(h);const sf=standFan();sf.scale.setScalar(1.05);sf.position.set(.1,-.5,-.52);sf.rotation.set(-.18,.0,.3);h.spine.add(sf);const c=box(.5,.36,.14,'#8a4b2a',0,-.26,0,.05);c.add(box(.18,.06,.05,'#5e2f18',0,.21,0,.02));h.AR.h.add(c);
  const cb=[];for(let i=0;i<26;i++){const s=sph(.032,'#30343f');g.add(s);cb.push(s)}const pl=G(box(.2,.14,.14,'#30343f',0,0,0,.03),box(.1,.02,.03,'#ddd',-.14,.03,0,0),box(.1,.02,.03,'#ddd',-.14,-.03,0,0));g.add(pl);const ct=cat();g.add(ct);
  return{g,u(t,l){light('day');g.cl(t);const x=-1.8+l*1.15;h.position.set(x,0,.7);h.rotation.y=.95;h.walk(l*8,.45);h.spine.rotation.x=.34+Math.sin(l*16)*.03;h.wet(.9);h.sweat(t,.8);h.face('sad',-.4);h.squint(.45);h.head.rotation.set(-.2,-.45,0);h.arm('L',2.3,.25,1.6);h.arm('R',.25,.1,.15);sf.rot.rotation.z=l*1.5;
    cb.forEach((s,i)=>{const k=i/25;s.position.set(x-.55-k*2.1,Math.max(.035,.62*(1-k*3)),.35+Math.sin(k*9+l*3)*.12)});pl.position.set(x-2.75,.08,.35+Math.sin(9+l*3)*.12);
    ct.position.set(x-3.0+Math.abs(Math.sin(l*5))*.12,Math.abs(Math.sin(l*7))*.13,.4);ct.rotation.y=1.57;ct.legs.forEach((q,i)=>q.rotation.x=Math.sin(l*18+i*1.6)*.7);ct.tail.rotation.z=Math.sin(l*9)*.4;
    C(x-.35,2.15,8.6,x-.35,1.85,.5);badge('x',t,W('pikul',6)+.1,850,300)}}});

/* 7-8. SAINS PELUH */
shot(st('sains1'),st('reveal'),()=>{const g=G();const sk=own('#d98a62',{roughness:.62});const c0=new T.Color('#e8663f'),c1=new T.Color('#d79a70');const arm=mesh(new T.CapsuleGeometry(1.5,9,14,48),sk);arm.rotation.z=1.5708;arm.position.set(0,-.75,0);g.add(arm);
  for(let i=0;i<34;i++){const x=(hash(i)-.5)*5,a=.05+hash(i+40)*1.0,r=1.5;const q=tube([[0,0,0],[.03,.12,.02],[.1,.2,.04]],.012,'#5e3420',8);q.position.set(x,-.75+Math.cos(a)*r,Math.sin(a)*r);q.rotation.x=a;g.add(q)}
  const D=[];[[-.95,.35,.95],[0,.18,1.15],[.95,.4,.9],[-.5,.78,.85],[.52,.82,.95],[-1.15,.95,.7],[1.2,.98,.72]].forEach(([x,a,s],i)=>{const q=G();q.position.set(x,-.75+Math.cos(a)*1.47,Math.sin(a)*1.47);q.rotation.x=a*.55;const d=sph(.32,own('#58c6ff',{roughness:.08,emissive:'#1583cc',emissiveIntensity:.35}),0,.2,0);d.scale.set(1,.9,1);const e=G();for(const s2 of[-1,1]){const y=sph(.045,'#14121d',s2*.11,.26,.29);y.scale.y=1.3;e.add(y)}const sm=mesh(new T.TorusGeometry(.06,.014,6,14,Math.PI),M('#14121d'));sm.position.set(0,.18,.312);e.add(sm);e.sm=sm;const hl=sph(.05,basic('#fff'),-.12,.4,.2);q.add(d,e,hl);q.s0=s;q.sm=sm;q.i=i;g.add(q);D.push(q)});
  const wd=wind(34);wd.position.set(-3.2,1.05,.6);wd.rotation.y=1.5708;g.add(wd);const ht=heat(7,3,'#ff3b1f');ht.position.set(0,.6,1.2);g.add(ht);
  const vp=[];for(let i=0;i<22;i++){const s=sph(.1,new T.MeshBasicMaterial({color:'#fff',transparent:true,depthWrite:false}));s.castShadow=false;g.add(s);vp.push(s)}
  return{g,u(t,l){const a=W('sains1',1),b=W('sains1',4),c=W('sains2',2),d=W('sains2',4);const wk=E(t,a,a+.4)*(1-E(t,c-.1,c+.2));light(t>a+.2&&t<c?'cool':'hot');const cool=E(t,b,b+1)*(1-E(t,c,c+.7));sk.color.lerpColors(c0,c1,cool);
    wd.blow(t,6.4,.8,1.0,wk,1.5,.035);ht.rise(t,1-E(t,a,a+.5)+E(t,c,c+.5),.9);
    D.forEach((q,i)=>{const o=b+.05+i*.13,off=E(t,o,o+.4),on=S(t,d+i*.05,.35);const s=t<c?1-off:on*1.18;q.scale.set(q.s0*s*(1+Math.sin(t*9+i)*.04)+.0001,q.s0*s*(1-Math.sin(t*9+i)*.05)+.0001,q.s0*s+.0001);q.rotation.z=-wk*.3*(1+Math.sin(t*20+i)*.3);q.sm.rotation.z=t<c?0:Math.PI;q.sm.position.y=t<c?.16:.2});
    vp.forEach((s,i)=>{const q=D[i%7],o=b+.1+(i%7)*.13+hash(i)*.25,p=rg(t,o,o+.8);s.visible=p>0&&p<1;s.position.set(q.position.x+p*1.3,q.position.y+.3+p*(.7+hash(i+3)*.7),q.position.z);s.scale.setScalar(.5+p*1.4);s.material.opacity=.8*(1-p)});
    C(lerp(-.5,.5,l/5.4),2.7,6.6,0,.75,.3);if(t<c){badge('v',t,W('sains1',6)+.15,850,330);tag('tag','ANGIN + PELUH = SEJUK','#ffe23d','#14121d',540,560,S(t,b,.3),-2)}else badge('x',t,W('sains2',6),850,330)}}});

/* latar sinar */
function rays(c1,c2){const g=G();for(let i=0;i<18;i++){const s=new T.Shape();s.moveTo(0,0);s.lineTo(30*Math.cos(0),30*Math.sin(0));s.lineTo(30*Math.cos(.175),30*Math.sin(.175));s.closePath();const m=mesh(new T.ShapeGeometry(s),basic(c2,{transparent:true,opacity:.55}),0,0,0,false);m.rotation.z=i/18*6.283;g.add(m)}g.position.set(0,2,-9);return g}
/* 9. REVEAL */
shot(st('reveal'),st('poket'),()=>{const g=G(),ry=rays('','#8df0dc'),f=fan(),pd=G(cyl(1.15,1.25,.3,'#fff',0,-.15,0,60),cyl(1.17,1.17,.06,'#ffd21f',0,-.02,0,60)),wd=wind(26),cf=confetti();const fl=mesh(new T.CircleGeometry(9,60),M('#12a294'));fl.rotation.x=-1.5708;fl.position.y=-.3;g.add(ry,f,pd,wd,cf,fl);
  return{g,u(t,l){light('stu');ry.rotation.z=t*.25;const a=W('reveal',1)-.1,k=rg(t,a,a+.32),y=k<1?lerp(7,0,k*k):Math.abs(Math.sin((t-a-.32)*8))*.35*Math.exp(-(t-a-.32)*5);const sq=k<1?1:1-.22*Math.exp(-(t-a-.32)*9)*Math.cos((t-a-.32)*22);f.scale.set(1.75*(2-sq),1.75*sq,1.75*(2-sq));f.position.set(0,.71*sq+y,0);
    f.rotation.y=lerp(-3.2,-.5,eo(rg(t,a,a+1.3)))+Math.max(0,t-a-1.3)*.12;f.spin(t,1);wd.position.set(0,1.86,0);wd.rotation.y=f.rotation.y;wd.translateZ(.55);wd.blow(t,3.2,.15,.9,E(t,a+.9,a+1.3),2.4,.035);cf.go(t-a-.3);
    const p=l<a-shots.cur.a?Math.sin(l*18)*.02:0;C(p,2.2,lerp(8.2,6.6,E(t,a+.3,a+1.6)),0,1.35,0);if(t>W('reveal',4))tag('tag','ANGIN YANG IKUT KORANG','#ffe23d','#14121d',540,330,S(t,W('reveal',5),.3),-2)}}});

/* 10a. SAIZ */
const PK=W('poket',6)-.1;
shot(st('poket'),PK,()=>{const g=G(),ry=rays('','#ffd9a8'),f=fan(),p=phone();const fl=mesh(new T.CircleGeometry(12,60),M('#ff9f5a'));fl.rotation.x=-1.5708;g.add(ry,fl,f,p);const dm=G(box(.035,2.05,.035,'#fff',0,0,0,.01),box(.22,.035,.035,'#fff',0,1.02,0,.01),box(.22,.035,.035,'#fff',0,-1.02,0,.01));g.add(dm);
  return{g,u(t,l){light('hot');ry.rotation.z=-t*.2;const s=1.6;f.scale.setScalar(s);f.position.set(-.5,.64,0);f.rotation.y=-.42+l*.12;f.spin(t,1);p.scale.setScalar(s);const k=S(l,.12,.4);p.position.set(lerp(3.5,.92,k),1.19,-.1);p.rotation.y=-.28;dm.position.set(-1.25,1.06,.1);dm.scale.y=S(t,W('poket',3)-.2,.35)+.001;C(.05,1.9,lerp(10.4,9.8,l/2),.0,1.35,0);tag('tag','12.5 CM','#fff','#14121d',330,330,1.2*S(t,W('poket',3)-.1,.3),-4)}}});
/* 10b. POKET */
shot(PK,st('angin'),()=>{const g=G(street());clouds(g);const h=hero({}),f=fan();g.add(h);const pk=G(box(.36,.32,.1,'#0c8374',0,0,0,.05),box(.38,.07,.13,'#ffd21f',0,.15,0,.03));pk.position.set(.14,.13,.44);h.spine.add(pk,f);
  return{g,u(t,l){light('day');g.cl(t);h.wet(.2);h.sweat(t,0);const a=PK,k=E(t,a+.05,a+.5);f.scale.setScalar(.36);f.position.set(.14,lerp(.95,.17,k)+Math.sin(cl((t-a-.5)*5)*3.14)*.03,lerp(.75,.33,E(t,a,a+.35)));f.rotation.y=-.25;h.arm('R',lerp(1.4,.55,k),.32,lerp(.9,.25,k));h.arm('L',.2,.6,1.1);h.face('grin',.2);h.head.rotation.set(.3*(1-E(t,a+.6,a+.8)),.1,.06);h.b.rotation.z=-.03;C(lerp(.9,.5,l),1.7,lerp(4.6,5.8,E(t,a+.45,a+.95)),.08,lerp(1.35,1.6,E(t,a+.45,a+.95)),0);badge('v',t,W('poket',9),850,330)}}});

/* 11. ANGIN 9 m/s */
shot(st('angin'),st('tahap'),()=>{const g=G(street());clouds(g);const h=hero(),f=fan(),wd=wind(44,'#fff',true),ct=cat();g.add(h,f,wd,ct);const lp=G(cyl(.055,.07,5,'#3d4658',0,2.5,0),box(.9,.08,.1,'#3d4658',.35,5,0,.03));lp.position.set(-.62,0,-.55);g.add(lp);const pp=[];for(let i=0;i<8;i++){const m=mesh(new T.PlaneGeometry(.22,.3),basic(i%2?'#fff':'#ffe9a8',{side:2}),0,0,0,false);g.add(m);pp.push(m)}
  return{g,u(t,l){light('day');g.cl(t);const a=W('angin',1),k=E(t,a,a+.3);h.position.set(.2,0,.4);h.rotation.y=.85;h.wet(.95*(1-E(t,a+.1,a+1.3)));h.sweat(0,0);const js=Math.sin(t*38)*.015*k;h.spine.rotation.x=-.13*k+js;h.head.rotation.set(-.12*k,-.25+js,0);h.tuft.rotation.x=-1.0*k+Math.sin(t*30)*.13*k;h.tuft.position.set(0,.2*k,-.24*k);h.face(k>.5?'grin':'sad',k>.5?.25:-.3);h.squint(k*.6);h.arm('R',1.45,.3,.3,.0);h.arm('L',.1-.5*k,.3+.3*k,.2+js*4);
    const hp=headPos(h,.32);hold(f,h,'R',hp,.72);f.spin(t,1.3);wd.position.copy(f.position);wd.quaternion.copy(f.quaternion);wd.translateY(.47);wd.translateZ(.28);wd.blow(t,3.6,.12,.95,k,2.6,.028);
    ct.position.set(-1.12,3.1+Math.sin(t*25)*.03,-.42);ct.rotation.set(0,1.57,0);ct.scale.setScalar(1.15);ct.rotation.x=0;ct.legs.forEach((q,i)=>q.rotation.x=(i%2?-1.5:1.4)+Math.sin(t*28+i)*.12);ct.tail.rotation.x=-.9+Math.sin(t*30)*.3;ct.visible=true;if(k<.5){ct.position.set(-.95,0,.2);ct.legs.forEach(q=>q.rotation.x=0);ct.rotation.y=.7}
    pp.forEach((m,i)=>{const p=(t*1.3+hash(i))%1;m.visible=k>.5;m.position.set(2.2-p*5.5,1.2+hash(i+4)*2.6+Math.sin(p*9+i)*.25,-.8-hash(i)*.6);m.rotation.set(t*8+i,t*6,i)});
    C(lerp(.5,.1,k)+js,2.1,lerp(6.6,8.6,k),lerp(.25,.0,k),1.95+js,0);if(t>W('angin',5)-.1)tag('tag','9 m/s','#17a9ff','#fff',790,300,1.35*S(t,W('angin',5)-.05,.3),4)}}});

/* 12. 100 TAHAP */
shot(st('tahap'),st('bateri'),()=>{const g=G(),ry=rays('','#b9a8ff'),f=fan(),wd=wind(40);g.add(ry,f,wd);const fg=G(cap(.13,.7,own('#c68a5e',{roughness:.6}),0,-.42,0));const nl=sph(.09,'#f0c3a2',0,.05,.09);nl.scale.set(1,1.25,.5);fg.add(nl);g.add(fg);
  return{g,u(t,l){light('stu');sky('#4b35c9','#b7a5ff',false);ry.rotation.z=t*.3;f.scale.setScalar(2.3);f.position.set(0,.6,0);f.rotation.set(.0,-.3+l*.06,0);const p4=[4,5,6,7].map(i=>W('tahap',i));const a=W('tahap',1);let n,pr=0;if(t<p4[0]-.12)n=1+99*eio(rg(t,a-.1,a+1.0)),pr=rg(t,a-.2,a)*(1-rg(t,a+1.0,a+1.1));else{n=20;p4.forEach((p,i)=>{if(t>=p+.02)n=40+i*20;pr=Math.max(pr,1-Math.abs(t-p-.02)/.1)})}f.num(n);f.spin(t,.3+n/100);f.btn[0].position.z=.268-.018*pr;
    f.updateWorldMatrix(true,true);const bp=f.btn[0].getWorldPosition(V());fg.position.set(bp.x+.12,bp.y-.06,bp.z+.32-.12*pr);fg.rotation.set(-1.0,0,.45);
    wd.position.set(0,2.1,.75);wd.rotation.y=f.rotation.y;wd.blow(t,4.5,.5,1.5,n/100,2.6,.028);C(.0,1.75,lerp(8.6,8.1,l/2.6),.05,1.5,0);if(t>=a-.1)tag('tag',`TAHAP ${Math.round(n)}`,'#14121d','#ffe23d',540,170,1.15*S(t,a-.1,.25)*(1+.08*pr),0)}}});

/* 13. BATERI */
shot(st('bateri'),st('settle'),()=>{const g=G(street({shops:false}));clouds(g);const c=clock(1.12),f=fan(),wd=wind(20),sn=sun(),mn=G(mesh(new T.CircleGeometry(.75,40),basic('#fff6cf'),0,0,0,false));c.position.set(0,2.95,-1.6);g.add(c,f,wd,sn,mn);const bt=G(box(1.5,.62,.16,'#fff',0,0,0,.07),box(.1,.28,.14,'#fff',.8,0,0,.03),box(1.38,.5,.17,'#14121d',0,0,.005,.05));const cel=[];for(let i=0;i<4;i++){const m=box(.29,.4,.06,own('#19c26b'),-.495+i*.33,0,.09,.03);bt.add(m);cel.push(m)}bt.position.set(.62,1.4,.7);g.add(bt);
  return{g,u(t,l){const a=W('bateri',2),b=W('bateri',6)+.2,k=E(t,a-.3,b);const m=k<.5?'day':k<.85?'dusk':'night';light(m);g.cl(t);c.set(8+12*k);const an=lerp(2.4,-.4,k);sn.position.set(Math.cos(an)*2.7,Math.sin(an)*5.3+.6,-7);sn.scale.setScalar(.8);sn.tick(t);const a2=an+2.7;mn.position.set(Math.cos(a2)*2.6,Math.sin(a2)*5.4+.4,-7.2);mn.visible=k>.6;
    f.scale.setScalar(1.45);f.position.set(-.55,.58,.9);f.rotation.y=.35;f.spin(t,1);f.num(20);wd.position.set(-.55,1.55,.9);wd.rotation.y=.35;wd.translateZ(.45);wd.blow(t,3,.15,.6,1,2.2,.024);cel.forEach((q,i)=>q.visible=true);const bs=S(l,.1,.35);bt.scale.setScalar(bs*.8+.001);bt.rotation.y=-.15;C(lerp(.6,-.2,k),2.1,8.8,0,1.95,0);tag('tag','SAMPAI 12 JAM*','#ffe23d','#14121d',540,190,1.15*S(t,W('bateri',4),.3),-2);$('note').textContent='*Ikut spesifikasi penjual. Bergantung pada tahap kelajuan.';$('note').style.display=t>W('bateri',4)?'':'none'}}});

/* 14. SETTLE x3 */
const holdF=(h,f,wd,t,sc=.62)=>{h.arm('R',1.3,.62,.62);const p=headPos(h,.32);hold(f,h,'R',p,sc);f.spin(t,1);wd.position.copy(f.position);wd.quaternion.copy(f.quaternion);wd.translateY(.65*sc);wd.translateZ(.2);wd.blow(t,1.55,.1,.62,1,2.2,.022);h.tuft.rotation.x=-.45+Math.sin(t*26)*.08;h.tuft.position.set(0,.17,-.2)};
const PS=W('settle',2)-.08,BO=W('settle',4)-.08;
shot(st('settle'),PS,()=>{const g=G(street()),bs=busStop(),h=hero(),f=fan(),wd=wind(20,'#fff',true);bs.position.z=-.3;h.position.set(-.1,0,.5);h.rotation.y=.25;g.add(bs,h,f,wd);const sn=bigSun(g,-1.9,6.2,-6,1.05);return{g,u(t,l){light('day');sn.tick(t);h.face('grin',.25);h.blink(t);h.breathe(t);h.arm('L',.2,.6,1.2);holdF(h,f,wd,t);C(lerp(-.6,-.2,l),1.95,lerp(7.6,7,l),.15,1.75,0)}}});
shot(PS,BO,()=>{const g=G(street()),h=hero(),f=fan(),wd=wind(20,'#fff',true);h.position.set(.25,0,.9);h.rotation.y=.2;g.add(h,f,wd);const s=G();s.position.set(-.3,0,-.7);g.add(s);s.add(box(3.6,.9,1.1,'#c98a4f',0,.45,0,.03));for(let i=0;i<9;i++)s.add(box(.42,.06,1.7,i%2?'#fff':'#19a463',(i-4)*.42,3.0,.1,.01));for(const x of[-1.75,1.75])s.add(cyl(.05,.05,3,'#8a5c38',x,1.5,.7));const C1=['#ff5b3a','#ffd21f','#5bbf4a','#ff9d2e'];for(let j=0;j<4;j++){s.add(box(.82,.16,.8,'#a86f3b',(j-1.5)*.88,.97,.05,.02));for(let i=0;i<14;i++)s.add(sph(.115,C1[j],(j-1.5)*.88+(i%4-1.5)*.18,1.09+(i>11?.12:0),(Math.floor(i/4)-1)*.2+.05))}const p=hero({shirt:'#ff5d8f',skin:'#d99f74',stripe:false});p.position.set(-1.0,0,-1.5);g.add(p);
  return{g,u(t,l){light('day');h.face('grin',.25);h.arm('L',.15,.15,.6);holdF(h,f,wd,t);p.face('open',.1);p.arm('R',2.7+Math.sin(t*12)*.2,.3,.3);C(lerp(.8,.4,l),2.1,lerp(7.4,6.8,l),0,1.75,0)}}});
shot(BO,st('payung'),()=>{const g=G();g.add(box(6,.1,5,'#8a6a4c',0,-.05,0,.01),box(6,4.6,.1,'#7f8fc4',0,2.3,-1.7,.01));const w=G(box(1.5,1.5,.08,'#fff',0,0,0,.03),mesh(new T.PlaneGeometry(1.3,1.3),basic('#1a2766'),0,0,.05,false),mesh(new T.CircleGeometry(.28,30),basic('#fff6cf'),.25,.25,.06,false),box(.05,1.3,.05,'#fff',0,0,.05,.01),box(1.3,.05,.05,'#fff',0,0,.05,.01));w.position.set(-.85,3.25,-1.62);g.add(w);g.add(cyl(.012,.012,1,'#222',.75,4.1,-.6));const bl=sph(.13,own('#fff',{emissive:'#ffe08a'}),.75,3.55,-.6);g.add(bl);
  g.add(box(2.5,.35,2.6,'#8a4b2a',0,.25,-.1,.05),box(2.4,.3,2.5,'#fff',0,.52,-.1,.1),box(2.5,1.4,.15,'#8a4b2a',0,.9,-1.45,.08));const pw=box(1.0,.6,.25,'#cfe4ff',0,1.0,-1.15,.12);pw.rotation.x=-.3;g.add(pw);const h=hero({shirt:'#f3f3f3',wet:'#9aa3ad',stripe:false,pants:'#5b6fb5',shoe:'#c68a5e'}),f=fan(),wd=wind(20,'#fff',true);h.position.set(0,-.13,-.55);g.add(h,f,wd);const bk2=box(2.45,.16,1.3,'#ff8a5b',0,.78,.65,.08);g.add(bk2);const ct=cat();ct.position.set(-.8,.84,.6);ct.rotation.y=.5;ct.scale.setScalar(.85);g.add(ct);
  return{g,u(t,l){const off=l>.18;light('night');hemi.intensity=off?.6:1;key.intensity=off?.8:2;scene.environmentIntensity=off?.16:.4;bl.material.emissiveIntensity=off?0:1.6;pt.position.set(.2,2.2,1.6);pt.color.set('#a9c8ff');pt.intensity=off?5:12;h.L.h.rotation.x=h.R.h.rotation.x=-1.5;const s=W('settle',7);h.face(l<.75?'open':'grin',l<.75?-.3:.25);h.arm('L',.3,.3,.4);if(t<BO+.65){f.visible=wd.visible=false;h.arm('R',.3,.3,.4)}else{f.visible=true;holdF(h,f,wd,t)}ct.tail.rotation.z=Math.sin(t*4)*.4;C(lerp(-.8,.3,E(l,0,2.6)),2.6,lerp(7.6,6.9,E(l,0,2)),0,1.75,-.3);badge('v',t,W('settle',8),850,330)}}});

/* 15-16. PAYUNG / PANAS */
shot(st('payung'),st('panas'),()=>{const g=G(street());clouds(g,-12,'#8593a3');const h=hero({}),um=umbrella();h.position.z=.5;g.add(h,um);const rn=[];const im=new T.InstancedMesh(new T.CylinderGeometry(.009,.009,.5,4),basic('#d9ecff',{transparent:true,opacity:.75}),240);g.add(im);const m4=new T.Matrix4();const pd=[];for(let i=0;i<12;i++){const r=mesh(new T.RingGeometry(.8,1,24),basic('#cfe6fa',{transparent:true}),0,.01,0,false);r.rotation.x=-1.5708;r.position.set((hash(i)-.5)*4,.012,hash(i+4)*2.4-.4);g.add(r);pd.push(r)}
  return{g,u(t,l){light('rain');g.cl(t);for(let i=0;i<240;i++){const x=(hash(i)-.5)*7,z=hash(i+500)*6-2.5,p=(t*2.4+hash(i+900))%1;let y=6.5-p*6.5;if(Math.hypot(x-.1,z-.5)<1.15&&y<3.0)y=-9;m4.makeTranslation(x,y,z);im.setMatrixAt(i,m4)}im.instanceMatrix.needsUpdate=true;pd.forEach((r,i)=>{const p=(t*2+hash(i+8))%1;r.scale.setScalar(.02+p*.22);r.material.opacity=1-p});h.arm('R',1.42,.1,1.45);h.arm('L',.1,.15,.2);h.face('smile',.1);h.blink(t);h.breathe(t);h.updateWorldMatrix(true,true);const p=h.AR.h.getWorldPosition(V());um.position.set(p.x-.12,p.y+.5,p.z-.1);um.scale.setScalar(1.15);um.rotation.z=.08;C(.3,2.1,lerp(8.3,7.9,l),.05,1.85,0)}}});
shot(st('panas'),st('perlu'),()=>{const g=G(street());clouds(g);const h=hero({}),f=fan(),wd=wind(20,'#fff',true);h.position.z=.5;g.add(h,f,wd);const sn=bigSun(g,1.3,5.9,-6,1.25),ht=heat(6,3);ht.position.set(0,.05,1.3);g.add(ht);
  return{g,u(t,l){light('hot');sn.tick(t);g.cl(t);ht.rise(t,.6,.6);h.arm('L',.2,.65,1.25);h.face('grin',.25);h.breathe(t);h.blink(t);h.head.rotation.y=.1;holdF(h,f,wd,t,.72);C(.3,2.1,lerp(8.0,7.4,l/1.8),.05,1.85,0)}}});

/* 17. KEPERLUAN */
shot(st('perlu'),st('cta'),()=>{const g=G(),ry=rays('','#ffe99a'),f=fan(),cf=confetti(90),fl=mesh(new T.CircleGeometry(12,60),M('#ffb52e'));fl.rotation.x=-1.5708;const f2=fan({body:'#e9e7e6',head:'#8f8f92',txt:'#a9a7a7'}),f3=fan({body:'#f2b3b0',head:'#d9747a',txt:'#c4525c'}),f4=fan({body:'#cdb6f5',head:'#9a7fe0',txt:'#7a55c9'});g.add(ry,fl,f,f2,f3,f4,cf);
  return{g,u(t,l){light('hot');sky('#ff9a1f','#ffe07a',false);ry.rotation.z=t*.25;const b=W('perlu',4);f.scale.setScalar(1.35);const j=Math.abs(Math.sin(cl((t-b)*2.2)*3.14))*.4*(t>b?1:0);f.position.set(0,.54+j,.6);f.rotation.y=lerp(-.55,.55,E(l,0,2.8))+(t>b?E(t,b,b+.5)*6.283:0);f.spin(t,1);[f2,f3,f4].forEach((q,i)=>{const k=S(t,b+.05+i*.08,.35);q.scale.setScalar(1.05*k+.001);q.position.set([-1.05,1.05,0][i],[.42,.42,.42][i]*k,[-.1,-.1,-1.2][i]);q.rotation.y=[-.2,-.45,-.3][i];q.spin(t,1)});f4.visible=false;cf.go(t-b);C(0,1.9,7.6,0,1.75,0);
    const a=W('perlu',2);put($('stamp'),0,0,1);const s1=$('s1'),s2=$('s2');put(s1,540,330,S(t,a,.25),-3,1);$('sl').style.width=`calc(${eo(rg(t,a+.55,a+.85))*100}% - ${40*eo(rg(t,a+.55,a+.85))}px)`;const k=rg(t,b,b+.16);put(s2,540,535,k<=0?0:lerp(2.3,1.02,eo(k)),lerp(-14,-4,eo(k)),k)}}});

/* 18. CTA */
shot(st('cta'),end+1,()=>{const g=G(street());clouds(g);const h=hero(),f=fan(),wd=wind(20,'#fff',true),m=hero({shirt:'#ff8a2b',wet:'#ff6a1a',skin:'#e0ad83',stripe:false,hair:'#4a2f22'});h.position.set(.62,0,.6);m.position.set(-.68,0,.5);g.add(h,f,wd,m);const pd=mesh(new T.SphereGeometry(1,40,16),new T.MeshStandardMaterial({color:'#ff8a2b',roughness:.15}));g.add(pd);const p2=mesh(new T.SphereGeometry(1,40,16),new T.MeshStandardMaterial({color:'#e0ad83',roughness:.2}));g.add(p2);const sn=bigSun(g,-1.4,2.55,-.8,.34);
  return{g,u(t,l){light('day');sn.tick(t);g.cl(t);const a=W('cta',5),k=E(t,a-.1,W('cta',9)+.55);h.rotation.y=-.1;h.breathe(t);h.blink(t);const lk=E(t,a+.3,a+.7);h.face(lk>.5?'open':'grin',lk>.5?-.2:.25);h.head.rotation.y=-.75*lk;const pt2=1-E(t,a,a+.4);h.arm('L',lerp(.2,.75+Math.sin(t*10)*.12,pt2),lerp(.5,.35,pt2),lerp(.9,.1,pt2));holdF(h,f,wd,t,.68);
    m.wet(.7);m.sweat(t,1-k*.9,.3);m.face(k>.2?'open':'sad',-.4);m.squint(k*.4);m.arm('L',.1+2.6*Math.sin(k*3.14),.4,.3);m.arm('R',.1+2.6*Math.sin(k*3.14),.4,.3);m.scale.set(1+k*.42,1-k*.68,1+k*.42);m.b.rotation.z=Math.sin(t*7)*.09*k;m.position.y=-.12*k;m.wobble=0;pd.position.set(-.68,0,.6);pd.scale.set(.001+1.15*k,.001+.09*k,.001+.95*k);p2.position.set(-.5,.01,.95);p2.scale.set(.001+.6*k,.001+.09*k,.001+.42*k);
    C(lerp(-.2,.1,E(l,0,3)),1.9,10,0,1.45,0);put($('card'),540,265,.86*S(l,.12,.35),-1.5);const ar=S(t,W('cta',1)-.1,.3);put($('arrow'),170,1560+Math.sin(t*9)*26,ar,0)}}});

/* ---- kapsyen ---- */
const caps=[];for(const l of TM.lines){let c=[];const fl=()=>{if(c.length)caps.push({w:c,l});c=[]};for(const w of l.words){const n=c.reduce((a,q)=>a+q.w.length+1,0);if(c.length>=3||(c.length&&n+w.w.length>15))fl();c.push(w);if(/[.,?!]$/.test(w.w))fl()}fl()}
caps.forEach((c,i)=>{c.s=c.w[0].s-.03;const nx=caps[i+1];c.e=nx&&nx.l===c.l?nx.w[0].s-.03:Math.min(c.w.at(-1).e+.25,nx?nx.w[0].s-.03:1e9)});
let ck;function caption(t){const el=$('cap'),c=caps.find(c=>t>=c.s&&t<c.e);if(!c||c.l.id==='perlu'){el.style.display='none';ck=null;return}el.style.display='';let on=0;c.w.forEach((w,i)=>{if(t>=w.s-.02)on=i});const k=c.s+'_'+on;if(k!==ck){el.innerHTML=c.w.map((w,i)=>`<span class="${i===on?'on':''}">${w.w.replace(/[.,]/g,'')}</span>`).join('');ck=k}el.style.transform=`scale(${.82+.18*back(cl((t-c.s)/.16))})`}

function frame(t){const s=shots.find(s=>t>=s.a&&t<s.b)||shots.at(-1);if(!s.o){shopSeed(shots.indexOf(s)*2);s.o=s.build()};if(shots.cur!==s){if(shots.cur?.o)scene.remove(shots.cur.o.g);scene.add(s.o.g);shots.cur=s}
  for(const q of['tag','tag2','card','arrow','stamp','badge','note'])$(q).style.display='none';
  const l=t-s.a;s.o.u(t,l);const p=s.a>0?1-eo(cl(l/.28)):0;if(p>0){cam.fov*=1-.16*p;cam.rotateZ(.05*p*(shots.indexOf(s)%2?1:-1));cam.updateProjectionMatrix()}
  $('flash').style.cssText=`position:absolute;inset:0;background:#fff;opacity:${s.a>0?.45*(1-cl(l/.1)):0}`;caption(t);R.render(scene,cam)}
window.frame=frame;window.info={total:end,cuts:shots.map(s=>s.a),L};window.ready=1;
