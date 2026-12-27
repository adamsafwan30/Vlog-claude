import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {T};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,k)=>a+(b-a)*k;
export const rg=(t,a,b)=>cl((t-a)/(b-a));
export const eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
export const eo=k=>1-Math.pow(1-k,3);
export const back=k=>k<=0?0:k>=1?1:1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);
export const S=(t,a,d=.35)=>back(rg(t,a,a+d));          // pop masuk
export const E=(t,a,b)=>eio(rg(t,a,b));
export const hash=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const mc=new Map();
export function M(c,o={}){const k=c+JSON.stringify(o);if(!mc.has(k))mc.set(k,new T.MeshStandardMaterial({color:c,roughness:.75,...o}));return mc.get(k)}
export const own=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.75,...o});
export const basic=(c,o={})=>new T.MeshBasicMaterial({color:c,...o});
const mm=m=>typeof m==='string'?M(m):m;
export function mesh(g,m,x=0,y=0,z=0,sh=true){const o=new T.Mesh(g,mm(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=sh;return o}
export const box=(w,h,d,m,x,y,z,r=.04)=>mesh(r?new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)):new T.BoxGeometry(w,h,d),m,x,y,z);
export const cyl=(a,b,h,m,x,y,z,s=28)=>mesh(new T.CylinderGeometry(a,b,h,s),m,x,y,z);
export const sph=(r,m,x,y,z)=>mesh(new T.SphereGeometry(r,28,20),m,x,y,z);
export const cap=(r,l,m,x,y,z)=>mesh(new T.CapsuleGeometry(r,l,6,16),m,x,y,z);
export const G=(...c)=>{const g=new T.Group();if(c.length)g.add(...c);return g};
export function tube(pts,r,m,seg=40){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),seg,r,8),m)}
export function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
export function label(txt,w,h,{bg='#fff',fg='#222',size=90,cw=512}={}){const t=canvasTex(cw,cw*h/w,(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=fg;x.font=`800 ${size}px Baloo`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,W/2,H/2+size*.06)});
  return mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.8}),0,0,0,false)}

/* ---------- WATAK ---------- */
const DROP=(()=>{const p=[];for(let i=0;i<=16;i++){const a=i/16;p.push(new T.Vector2(Math.sin(a*Math.PI)*Math.pow(1-a,.55)*.62+.0001,a*1.5-.5))}return new T.LatheGeometry(p,14)})();
export const dropMat=new T.MeshStandardMaterial({color:'#6fd0ff',roughness:.12,emissive:'#1b7fc4',emissiveIntensity:.35});
export function drop(s=.06){const d=mesh(DROP,dropMat);d.scale.setScalar(s);d.receiveShadow=false;return d}
const DRY={'#12a594':1};
export function hero({skin='#c68a5e',shirt='#12b3a0',wet='#07544d',pants='#3b3f63',hair='#1f1a1c',stripe=true,shoe='#f4f1ea',glasses=false}={}){
  const g=G(),b=G();g.add(b);g.b=b;
  const sk=own(skin,{roughness:.6}),sh=own(shirt,{roughness:.8}),hr=M(hair,{roughness:.55}),pt=M(pants);
  const cDry=new T.Color(shirt),cWet=new T.Color(wet);
  const leg=x=>{const h=G();h.position.set(x,.86,0);h.add(cap(.145,.3,pt,0,-.18,0));const k=G();k.position.y=-.4;k.add(cap(.125,.26,pt,0,-.15,0));k.add(box(.25,.15,.4,shoe,0,-.385,.07,.07));h.add(k);b.add(h);return{h,k}};
  g.L=leg(-.18);g.R=leg(.18);
  const pts=[[.0,.74],[.33,.75],[.37,.82],[.355,1.0],[.37,1.25],[.36,1.42],[.26,1.53],[.12,1.58],[0,1.58]].map(p=>new T.Vector2(...p));
  const spine=G();spine.position.y=.86;b.add(spine);g.spine=spine;
  const torso=mesh(new T.LatheGeometry(new T.SplineCurve(pts).getPoints(40),32),sh,0,-.86,0);torso.scale.z=.8;torso.material.side=T.DoubleSide;spine.add(torso);
  if(stripe){const s=mesh(new T.CylinderGeometry(.374,.366,.13,32,1,true),own('#ffffff'),0,.27,0);s.scale.z=.8;spine.add(s);g.stripe=s.material}
  spine.add(cyl(.11,.12,.16,sk,0,.74,0));
  const head=G();head.position.y=.76;spine.add(head);g.head=head;
  const sk2=sph(.44,sk,0,.38,0);sk2.scale.set(1,.96,.95);head.add(sk2);
  head.add(sph(.085,sk,-.44,.34,0),sph(.085,sk,.44,.34,0),sph(.055,sk,0,.3,.43));
  const cap1=mesh(new T.SphereGeometry(.468,32,20,0,Math.PI*2,0,Math.PI*.52),hr,0,.41,-.03);cap1.rotation.x=-.42;head.add(cap1);
  g.tuft=G();for(const[x,r,l]of[[-.2,.5,.16],[-.06,.2,.2],[.1,-.2,.2],[.24,-.55,.15]]){const q=cap(.075,l,hr,x,.77,.22);q.rotation.set(.9,0,r);g.tuft.add(q)}head.add(g.tuft);
  g.eyes=[-1,1].map(s=>{const e=G();e.position.set(s*.155,.4,.395);const w=sph(.062,M('#17120f',{roughness:.25}));w.scale.set(1,1.35,.5);w.castShadow=false;const h=sph(.02,basic('#fff'),.018,.03,.03);h.castShadow=false;e.add(w,h);head.add(e);return e});
  g.brow=[-1,1].map(s=>{const e=cap(.021,.1,hr,s*.16,.555,.4);e.rotation.z=Math.PI/2;head.add(e);return e});
  const dk=M('#6e2320',{roughness:.6});
  const smile=mesh(new T.TorusGeometry(.1,.02,8,20,Math.PI),dk);smile.rotation.z=Math.PI;smile.position.set(0,.235,.405);
  const sad=mesh(new T.TorusGeometry(.085,.02,8,20,Math.PI),dk);sad.position.set(0,.13,.4);
  const open=G();const o1=sph(.1,dk);o1.scale.set(1,1.15,.3);const o2=sph(.06,M('#e8705f'),0,-.05,.012);o2.scale.set(1,.7,.35);open.add(o1,o2);open.position.set(0,.17,.4);
  const grin=G();const g1=mesh(new T.CircleGeometry(.15,28,Math.PI,Math.PI),new T.MeshStandardMaterial({color:'#6e2320',side:2}));const g2=mesh(new T.PlaneGeometry(.24,.035),basic('#fff'),0,-.02,.006,false);grin.add(g1,g2);grin.position.set(0,.24,.432);grin.rotation.x=.12;
  g.m={smile,sad,open,grin};for(const k in g.m){head.add(g.m[k]);g.m[k].traverse(o=>o.castShadow=false)}
  if(glasses)for(const s of[-1,1]){const r=mesh(new T.TorusGeometry(.12,.016,8,24),M('#222'),s*.155,.4,.42);head.add(r)}
  const arm=s=>{const a=G();a.position.set(s*.37,.53,0);const sl=cap(.115,.14,sh,0,-.07,0);a.add(sl,cap(.078,.2,sk,0,-.2,0));const f=G();f.position.y=-.33;f.add(cap(.07,.2,sk,0,-.13,0),sph(.1,sk,0,-.32,0));const h=G();h.position.y=-.34;f.add(h);a.add(f);spine.add(a);return{a,f,h,s}};
  g.AL=arm(-1);g.AR=arm(1);
  g.arm=(w,x,z,e,y=0)=>{const A=w==='L'?g.AL:g.AR;A.a.rotation.set(-x,y,A.s*z);A.f.rotation.x=-e};
  g.face=(m,brow=0)=>{for(const k in g.m)g.m[k].visible=k===m;g.brow.forEach((b,i)=>{b.rotation.z=Math.PI/2+(i?-1:1)*-brow;b.position.y=.565+Math.max(0,-brow)*.06})};
  g.blink=t=>{const p=(t*.45+.3)%1;const k=p>.95?.12:1;g.eyes.forEach(e=>e.scale.y=k)};
  g.squint=k=>g.eyes.forEach(e=>e.scale.y=lerp(1,.18,k));
  g.wet=k=>{sh.color.lerpColors(cDry,cWet,k);sh.roughness=lerp(.8,.28,k);if(g.stripe){g.stripe.color.set('#fff').lerp(new T.Color('#8fb0ad'),k)}sk.color.set(skin).lerp(new T.Color('#d9583a'),k*.45)};
  g.walk=(p,a=.6)=>{const s=Math.sin(p);g.L.h.rotation.x=-s*a;g.R.h.rotation.x=s*a;g.L.k.rotation.x=Math.max(0,-Math.cos(p))*a*1.1;g.R.k.rotation.x=Math.max(0,Math.cos(p))*a*1.1;b.position.y=Math.abs(Math.cos(p))*.05};
  g.breathe=t=>{spine.scale.y=1+Math.sin(t*5)*.008;head.rotation.z=Math.sin(t*1.7)*.03};
  g.sw=[];for(let i=0;i<18;i++){const d=drop(.07);d.visible=false;g.add(d);g.sw.push(d)}
  g.fd=[[-.24,.66,.3],[.26,.6,.31],[-.31,.3,.31],[.32,.2,.3]].map(p=>{const d=drop(.06);d.position.set(...p);d.visible=false;head.add(d);return d});
  g.sweat=(t,amt,burst=0)=>{g.sw.forEach((d,i)=>{d.visible=i<amt*18;if(!d.visible)return;const p=(t*(1.1+hash(i)*.5)+hash(i+9))%1,an=hash(i+3)*6.28+Math.floor(t*1.1+hash(i+9))*2.4,r=.42+p*(.55+burst);d.position.set(Math.cos(an)*r,2.25+Math.sin(p*3.14)*.35-p*p*1.3,Math.sin(an)*r*.8+.1);d.scale.setScalar(.085*Math.sin(Math.min(1,p*1.15)*3.1))});
    g.fd.forEach((d,i)=>{d.visible=amt>.02;const p=(t*.5+i*.27)%1;d.position.y=[.68,.62,.33,.25][i]-p*.13;d.scale.setScalar(.065*Math.min(1,amt*3)*Math.sin(Math.min(1,p*1.05+.05)*3.1))})};
  g.face('smile');g.arm('L',0,.14,.12);g.arm('R',0,.14,.12);g.sweat(0,0);
  return g;
}
/* ---------- PRODUK (ikut gambar: kepala silinder, badan tinggi, butang +/-) ---------- */
export function fan({body='#3a3a3d',head='#141416',txt='#8f8fae'}={}){
  const g=G();const hm=own(head,{roughness:.22,metalness:.35}),bm=own(body,{roughness:.42,metalness:.25});
  g.add(box(.36,.8,.5,bm,0,0,0,.1));g.add(box(.3,.08,.42,hm,0,.42,0,.03));
  const hd=G();hd.position.set(0,.655,.03);g.add(hd);
  const sh=mesh(new T.CylinderGeometry(.24,.24,.6,48,1,true),hm);sh.material.side=2;sh.rotation.x=Math.PI/2;hd.add(sh);
  for(const z of[.3,-.3]){hd.add(mesh(new T.TorusGeometry(.225,.032,14,48),hm,0,0,z))}
  const dk=M('#0b0b0d',{roughness:.5});const bk=mesh(new T.CircleGeometry(.22,40),dk,0,0,.08);hd.add(bk);const b2=mesh(new T.CircleGeometry(.22,40),dk,0,0,-.08);b2.rotation.y=Math.PI;hd.add(b2);
  const rot=G();for(const z of[.16,-.2])for(let i=0;i<9;i++){const q=G();q.rotation.z=i/9*6.283;const b=mesh(new T.BoxGeometry(.075,.13,.012),M('#5b5b66',{roughness:.35}),0,.145,z);b.rotation.y=.6;q.add(b);rot.add(q)}hd.add(rot);g.rot=rot;
  for(let i=0;i<6;i++){const q=G();q.rotation.z=i/6*6.283+.3;q.add(mesh(new T.BoxGeometry(.018,.1,.05),hm,0,.17,.27));hd.add(q)}
  const c=cyl(.125,.125,.1,hm,0,0,.25,40);c.rotation.x=Math.PI/2;hd.add(c);
  const cv=document.createElement('canvas');cv.width=cv.height=256;const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
  const dp=mesh(new T.CircleGeometry(.112,40),basic('#fff',{map:tx}),0,0,.302,false);hd.add(dp);
  let last;g.num=n=>{n=String(Math.round(n));if(n===last)return;last=n;const x=cv.getContext('2d');x.fillStyle='#08080a';x.fillRect(0,0,256,256);
    const seg={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};const w=44,h=92,gp=18,tw=n.length*w+(n.length-1)*gp;x.strokeStyle='#eaf6ff';x.lineWidth=12;x.lineCap='round';
    [...n].forEach((ch,i)=>{const X=128-tw/2+i*(w+gp),Y=82,L={a:[0,0,w,0],b:[w,0,w,h/2],c:[w,h/2,w,h],d:[0,h,w,h],e:[0,h/2,0,h],f:[0,0,0,h/2],g:[0,h/2,w,h/2]};for(const s of seg[ch]){const[a,b,c,d]=L[s];x.beginPath();x.moveTo(X+a,Y+b);x.lineTo(X+c,Y+d);x.stroke()}});tx.needsUpdate=true};g.num(100);
  const st=canvasTex(256,512,(x)=>{x.clearRect(0,0,256,512);x.fillStyle=txt;x.font='800 21px Baloo';x.fillText('PORTABLE FAN',56,40);x.fillText('SPECIALIST',56,62);x.save();x.translate(100,92);x.rotate(Math.PI/2);x.font='800 92px Baloo';const s='GOOJODOQ';x.scale(385/x.measureText(s).width,1);x.fillText(s,0,0);x.restore()});
  for(const s of[-1,1]){const p=mesh(new T.PlaneGeometry(.4,.78),new T.MeshStandardMaterial({map:st,transparent:true,roughness:.5}),s*.1815,0,0,false);p.rotation.y=s*Math.PI/2;g.add(p)}
  const pl=box(.13,.25,.03,M('#eceef2',{roughness:.25,metalness:.6}),0,.22,.25,.0149);g.add(pl);
  g.btn=[.28,.16].map((y,i)=>{const b=G();b.position.set(0,y,.268);const k=cyl(.05,.05,.03,M('#c3c7cf',{roughness:.3,metalness:.7}));k.rotation.x=Math.PI/2;b.add(k,mesh(new T.BoxGeometry(.05,.011,.006),dk,0,0,.018));if(!i)b.add(mesh(new T.BoxGeometry(.011,.05,.006),dk,0,0,.018));g.add(b);return b});
  g.spin=(t,s=1)=>{rot.rotation.z=t*23*s};
  return g;
}
/* pegang kipas: tapak tangan -> badan kipas, muncung ke arah sasaran */
const v1=new T.Vector3(),v2=new T.Vector3();
export function hold(f,h,side,target,scale=.62,roll=0){h.updateWorldMatrix(true,true);(side==='L'?h.AL:h.AR).h.getWorldPosition(v1);f.position.copy(v1);f.scale.setScalar(scale);v2.copy(target);v2.y-=.62*scale;f.up.set(0,1,0);f.lookAt(v2);f.rotateZ(roll)}
export const headPos=(h,dy=.38)=>{h.updateWorldMatrix(true,true);return h.head.localToWorld(new T.Vector3(0,dy,0))};

/* ---------- FX ---------- */
export function wind(n=22,color='#d9f4ff',front=false){const g=G();g.it=[];for(let i=0;i<n;i++){const m=mesh(new T.CapsuleGeometry(.5,1,4,8),new T.MeshBasicMaterial({color:i%3?color:'#7fd4ff',transparent:true,depthWrite:false,depthTest:!front}),0,0,0,false);m.renderOrder=front?5:0;m.geometry.rotateX(Math.PI/2);g.add(m);g.it.push(m)}
  // meniup sepanjang +z tempatan
  g.blow=(t,len,r0,r1,k=1,sp=2.2,th=.03)=>{g.visible=k>.01;g.it.forEach((m,i)=>{const p=(t*sp*(.8+hash(i)*.4)+hash(i+50))%1,a=hash(i+7)*6.283+p*1.2,q=Math.sqrt(hash(i+21)),r=lerp(r0,r1,p)*q,l=len*(.08+.14*hash(i+2));m.position.set(Math.cos(a)*r,Math.sin(a)*r,p*len);m.scale.set(th,th,l*.6);m.material.opacity=k*.85*Math.sin(p*3.14)})};return g}
export function heat(n=5,w=2,color='#ff5a2a'){const g=G();g.it=[];for(let i=0;i<n;i++){const p=[];for(let j=0;j<=10;j++)p.push([Math.sin(j*1.25)*.07,j*.085,0]);const m=tube(p,.024,new T.MeshBasicMaterial({color,transparent:true}),40);m.castShadow=m.receiveShadow=false;m.position.x=(i/(n-1||1)-.5)*w;g.add(m);g.it.push(m)}
  g.rise=(t,k=1,h=.7)=>{g.visible=k>.01;g.it.forEach((m,i)=>{const p=(t*.75+hash(i))%1;m.position.y=p*h;m.material.opacity=k*Math.sin(p*3.14)*.95})};return g}
export function sun(){const g=G();g.add(mesh(new T.CircleGeometry(1,48),basic('#ffd21f'),0,0,.02,false));g.ray=G();for(let i=0;i<14;i++){const q=G();q.rotation.z=i/14*6.283;const s=new T.Shape();s.moveTo(-.16,1.12);s.lineTo(.16,1.12);s.lineTo(0,1.55);s.closePath();q.add(mesh(new T.ShapeGeometry(s),basic(i%2?'#ff9d1c':'#ffb81f'),0,0,0,false));g.ray.add(q)}g.add(g.ray);
  const dk=basic('#7a2c00');for(const s of[-1,1]){const e=mesh(new T.CircleGeometry(.12,24),dk,s*.32,.08,.04,false);e.scale.y=1.2;g.add(e);const b=mesh(new T.PlaneGeometry(.42,.09),dk,s*.33,.34,.05,false);b.rotation.z=s*.42;g.add(b)}
  const m=mesh(new T.CircleGeometry(.36,30,Math.PI,Math.PI),dk,0,-.18,.04,false);g.add(m);g.add(mesh(new T.PlaneGeometry(.56,.09),basic('#fff'),0,-.235,.05,false));
  g.tick=t=>{g.ray.rotation.z=t*.5;g.ray.scale.setScalar(1+Math.sin(t*6)*.03)};return g}
export function confetti(n=70){const g=G(),C=['#ffd21f','#ff4d5a','#12b3a0','#fff','#5b8cff'];g.it=[];for(let i=0;i<n;i++){const m=mesh(new T.PlaneGeometry(.1,.06),basic(C[i%5],{side:2}),0,0,0,false);g.add(m);g.it.push(m)}
  g.go=(t)=>{g.visible=t>0;g.it.forEach((m,i)=>{const a=hash(i)*6.283,v=1.2+hash(i+4)*2.4;m.position.set(Math.cos(a)*v*eo(cl(t/1.1)),2.6*eo(cl(t*1.6))*hash(i+8)+.6-1.1*t*t,Math.sin(a)*v*.5);m.rotation.set(t*6+i,t*5+i*2,i)})};return g}

/* ---------- DUNIA ---------- */
export function palm(h=3){const g=G();const p=[];for(let i=0;i<=5;i++)p.push([Math.sin(i/5*1.2)*.35,i/5*h,0]);g.add(tube(p,.12,'#9a6a3f',20));const top=p[5];for(let i=0;i<8;i++){const q=G();q.position.set(...top);q.rotation.y=i/8*6.283;const l=mesh(new T.SphereGeometry(.8,14,10),M(i%2?'#1f9a4c':'#27b058'),.62,-.12,0);l.scale.set(1,.09,.3);l.rotation.z=-.42;q.add(l);g.add(q)}return g}
export function tree(s=1,c='#2fa653'){const g=G(cyl(.12,.16,.9,'#8a5c38',0,.45,0),sph(.62,c,0,1.35,0),sph(.45,c,.4,1.1,.15),sph(.45,c,-.38,1.15,-.1));g.scale.setScalar(s);return g}
export function shop(name,wall,aw,w=3,sign='#fff'){const g=G();g.add(box(w,4.2,2,wall,0,2.1,0,.05));g.add(box(w+.1,.16,2.15,'#f3ead8',0,4.25,0),box(w+.06,.12,.3,'#f3ead8',0,2.35,1.02));
  for(const x of[-w*.27,w*.27]){g.add(box(.8,1.05,.1,'#fff6e6',x,3.25,1));g.add(box(.62,.86,.12,M('#5fa7c9',{roughness:.2}),x,3.25,1.01));g.add(box(.05,.9,.14,'#fff6e6',x,3.25,1.02))}
  g.add(box(w*.8,1.5,.1,'#3b3340',0,.8,1),box(w*.36,1.45,.12,'#d8b98a',-w*.18,.75,1.01),box(w*.3,.9,.12,M('#ffe9a8',{emissive:'#ffcf60',emissiveIntensity:.25}),w*.2,.95,1.01));
  const n=8;for(let i=0;i<n;i++){const s=box(w/n,.05,.95,i%2?'#fff':aw,(i-(n-1)/2)*w/n,1.85,1.42,.01);s.rotation.x=.42;g.add(s)}
  const l=label(name,w*.82,.42,{bg:aw,fg:sign,size:66,cw:640});l.position.set(0,2.62,1.08);g.add(box(w*.86,.48,.08,aw,0,2.62,1.03),l);return g}
let sn_=0;export const shopSeed=n=>{sn_=n%7};
export function street({shops=true,z=-4.2}={}){const g=G();const gr=mesh(new T.PlaneGeometry(90,60),M('#69c94d'));gr.rotation.x=-Math.PI/2;gr.position.y=-.02;gr.castShadow=false;g.add(gr);
  g.add(box(60,.1,3.6,'#d9d3c7',0,-.05,0,.02));for(let i=-15;i<16;i++)g.add(mesh(new T.BoxGeometry(.03,.01,3.6),M('#bdb6a8'),i*1.6,.003,0));
  g.add(box(60,.12,.22,'#efe9dc',0,0,1.9,.02));const rd=mesh(new T.PlaneGeometry(60,7),M('#4b4f5c'),0,-.012,5.5);rd.rotation.x=-Math.PI/2;g.add(rd);for(let i=-10;i<11;i++){const d=mesh(new T.PlaneGeometry(1.5,.16),M('#f6e58a'),i*3,-.004,5);d.rotation.x=-Math.PI/2;g.add(d)}
  if(shops){const L=[['KEDAI KOPI','#ffd98a','#d9483b'],['DOBI','#9ad7e8','#2b6cb0'],['RUNCIT','#f7a6a0','#1f8a5b'],['KEDAI MAKAN','#c9e29a','#e07b1f'],['GUNTING RAMBUT','#d6b8ef','#7a3fb0'],['ROTI CANAI','#ffc08a','#b0372b'],['FARMASI','#bfe6d0','#0f8b8d']];const n=sn_;sn_+=2;L.forEach((_,i)=>{const q=shop(...L[(i+n)%7]);q.position.set((i-3)*3.02,0,z);g.add(q)})}
  for(const[x,s]of[[-7,1.1],[-2.6,.9],[3.4,1],[8,1.2]]){const t=tree(s,x%2?'#2fa653':'#3bb765');t.position.set(x,0,-1.9);g.add(t)}
  return g}
export function busStop(){const g=G();g.add(box(3,.1,1.3,'#1d6fb8',0,2.85,-.2),box(3.1,.18,.08,'#ffd21f',0,2.85,.46));for(const x of[-1.4,1.4])g.add(cyl(.05,.05,2.85,'#dfe5ec',x,1.42,-.7));g.add(box(2.8,1.5,.05,M('#bfe4f3',{transparent:true,opacity:.45,roughness:.1}),0,1.6,-.75,.01));g.add(box(2.2,.1,.5,'#ff9d3c',0,.55,-.45),box(.1,.5,.4,'#888',-.8,.25,-.45),box(.1,.5,.4,'#888',.8,.25,-.45));
  const p=G(cyl(.04,.04,2.6,'#dfe5ec',0,1.3,0),cyl(.36,.36,.06,'#1d6fb8',0,2.6,0));p.children[1].rotation.x=Math.PI/2;const l=label('BAS',.5,.3,{bg:'#1d6fb8',size:170});l.position.set(0,2.6,.04);p.add(l);p.position.set(1.95,0,.4);g.add(p);return g}
export function standFan(){const g=G();g.add(cyl(.42,.48,.1,'#e8edf3',0,.05,0),cyl(.035,.035,1.5,'#e8edf3',0,.8,0),box(.2,.26,.26,'#2b6cb0',0,1.55,-.12,.08));const h=G();h.position.set(0,1.62,.1);for(const r of[.55,.4,.25])h.add(mesh(new T.TorusGeometry(r,.014,6,40),M('#dfe5ec')));for(let i=0;i<18;i++){const q=G();q.rotation.z=i/18*6.283;q.add(mesh(new T.BoxGeometry(.012,.5,.012),M('#dfe5ec'),0,.3,.03));h.add(q)}g.rot=G();for(let i=0;i<3;i++){const q=G();q.rotation.z=i/3*6.283;const b=sph(.24,M('#5fb0e8',{roughness:.3}),0,.27,-.04);b.scale.set(.75,1,.08);q.add(b);g.rot.add(q)}h.add(g.rot,cyl(.09,.09,.1,'#2b6cb0',0,0,0));h.children.at(-1).rotation.x=1.57;g.add(h);return g}
export function cat(){const g=G(),o='#ff9b45';const b=cap(.16,.3,o,0,.32,0);b.rotation.x=1.57;g.add(b);const h=G();h.position.set(0,.5,.34);h.add(sph(.2,o));for(const s of[-1,1]){const e=mesh(new T.ConeGeometry(.075,.15,4),M(o),s*.11,.2,0);h.add(e);h.add(sph(.03,'#1a1210',s*.08,.03,.175))}h.add(sph(.025,'#ff6f7d',0,-.03,.2));g.add(h);g.h=h;g.legs=[];for(const x of[-.09,.09])for(const z of[-.15,.18]){const l=G();l.position.set(x,.26,z);l.add(cap(.045,.16,o,0,-.12,0));g.add(l);g.legs.push(l)}g.tail=G();g.tail.position.set(0,.38,-.3);g.tail.add(tube([[0,0,0],[0,.1,-.15],[0,.3,-.2],[0,.42,-.12]],.04,o));g.add(g.tail);return g}
export function umbrella(){const g=G();g.add(cyl(.025,.025,1.5,'#444',0,.3,0));for(let i=0;i<8;i++){const m=mesh(new T.SphereGeometry(.95,6,12,i/8*6.283,6.283/8,0,Math.PI*.42),new T.MeshStandardMaterial({color:i%2?'#fff':'#ff4d5a',side:2,roughness:.6}),0,.25,0);g.add(m)}g.add(sph(.04,'#444',0,1.22,0));return g}
export function phone(){const g=G();g.add(box(.72,1.48,.08,M('#23252b',{metalness:.5,roughness:.3}),0,0,0,.038));const t=canvasTex(360,740,(x,w,h)=>{const q=x.createLinearGradient(0,0,w,h);q.addColorStop(0,'#5fb8ff');q.addColorStop(1,'#7a5cff');x.fillStyle=q;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.textAlign='center';x.font='800 96px Baloo';x.fillText('2:00',w/2,190);x.font='800 34px Baloo';x.fillText('Panas terik',w/2,240)});g.add(mesh(new T.PlaneGeometry(.66,1.4),basic('#fff',{map:t}),0,0,.0405,false));return g}
export function clock(r=1){const g=G();const f=cyl(r,r,.1,'#ffffff',0,0,0,60);f.rotation.x=1.5708;g.add(f,mesh(new T.TorusGeometry(r,.09*r,12,60),M('#ff4d5a'),0,0,.02));for(let i=0;i<12;i++){const q=G();q.rotation.z=i/12*6.283;q.add(mesh(new T.BoxGeometry(i%3?.03:.06,i%3?.1:.18,.02),M('#30343f'),0,r*.82,.06));g.add(q)}const hd=(l,w)=>{const q=G();q.position.z=.09;q.add(box(w,l,.03,'#30343f',0,l/2-.05,0,.01));g.add(q);return q};g.hh=hd(r*.5,.075);g.mm=hd(r*.75,.05);g.set=h=>{g.hh.rotation.z=-h/12*6.283;g.mm.rotation.z=-h*6.283};return g}
