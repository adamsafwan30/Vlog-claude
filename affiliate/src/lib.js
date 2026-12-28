// Enjin kartun 2D: semua dilukis dengan canvas
export const cv=document.getElementById('c'),X=cv.getContext('2d');
export const INK='#231a3a';
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,rg=(t,a,b)=>cl((t-a)/(b-a));
export const eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,eo=k=>1-Math.pow(1-k,3);
export const back=k=>k<=0?0:k>=1?1:1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);
export const S=(t,a,d=.35)=>back(rg(t,a,a+d)),E=(t,a,b)=>eio(rg(t,a,b));
export const hash=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
export const mix=(a,b,k)=>{const p=hx(a),q=hx(b);return'#'+p.map((v,i)=>Math.round(lerp(v,q[i],k)).toString(16).padStart(2,'0')).join('')};
export const dark=(c,k=.22)=>mix(c,'#1a1040',k);
export const at=(x,y,s,r,f)=>{X.save();X.translate(x,y);if(r)X.rotate(r);if(Array.isArray(s))X.scale(s[0],s[1]);else X.scale(s,s);f();X.restore()};
const P=d=>d instanceof Path2D?d:new Path2D(d);
/* bentuk + bayang rata (dipotong ikut bentuk) + garisan */
export function sh(d,fill,lw=9,shade,ink=INK){const p=P(d);X.fillStyle=fill;X.fill(p);if(shade){X.save();X.clip(p);shade();X.restore()}if(lw){X.lineWidth=lw;X.lineJoin=X.lineCap='round';X.strokeStyle=ink;X.stroke(p)}}
export const rr=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
export const el=(x,y,a,b=a,r=0,s=0,e=6.2832)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,s,e);return p};
export const ln=(d,c=INK,w=9)=>{X.strokeStyle=c;X.lineWidth=w;X.lineCap=X.lineJoin='round';X.stroke(P(d))};
export const txt=(s,x,y,size,c=INK,al='center',r=0)=>{X.save();X.translate(x,y);if(r)X.rotate(r);X.fillStyle=c;X.font=`800 ${size}px Baloo`;X.textAlign=al;X.textBaseline='middle';X.fillText(s,0,size*.07);X.restore()};
export const al=(a,f)=>{X.save();X.globalAlpha*=a;f();X.restore()};
/* anggota badan gaya getah */
export function hose(x0,y0,x1,y1,L,b,w,c,{c2,k2=.45,lw=9}={}){const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||1,o=Math.sqrt(Math.max(0,L*L-d*d))*.62*b,cx=(x0+x1)/2-dy/d*o,cy=(y0+y1)/2+dx/d*o;const p=new Path2D();p.moveTo(x0,y0);p.quadraticCurveTo(cx,cy,x1,y1);
  ln(p,INK,w+lw*2);ln(p,c,w);if(c2){const q=new Path2D(),k=k2,ax=lerp(x0,cx,k),ay=lerp(y0,cy,k),bx=lerp(ax,lerp(cx,x1,k),k),by=lerp(ay,lerp(cy,y1,k),k);q.moveTo(x0,y0);q.quadraticCurveTo(ax,ay,bx,by);X.lineCap='butt';X.strokeStyle=INK;X.lineWidth=w+lw*2+16;X.stroke(q);X.fillStyle=INK;X.fill(el(x0,y0,w/2+lw+8));const a=Math.atan2(by-ay,bx-ax);X.strokeStyle=c2;X.lineWidth=w+16;const q2=new Path2D();q2.moveTo(x0,y0);q2.quadraticCurveTo(ax,ay,bx-Math.cos(a)*lw,by-Math.sin(a)*lw);X.stroke(q2);X.fillStyle=c2;X.fill(el(x0,y0,w/2+8))}}
export const drop=(x,y,s,r=0,a=1)=>al(a,()=>at(x,y,s,r,()=>{sh('M0-30C14-8 20 2 20 12A20 20 0 0 1-20 12C-20 2-14-8 0-30Z','#7fdcff',6);ln('M-9 12A10 10 0 0 0-2 21','#fff',5)}));

/* ===== WATAK ===== asal di tapak kaki, tinggi ~800 */
export function hero(o){const{x,y,s=1,flip=1,turn=0,lean=0,tilt=0,head=[0,0],mouth='smile',brow=0,eye='open',look=[0,0],wet=0,hot=0,step,side,shirt='#12b8a4',skin='#d79a6b',hair='#2b1d2e',pants='#4a5391',shoe='#ffffff',stripe='#ffffff',style=0,sweat=0,blow=0,t=0,sq=1,L=[-175,-235],R=[175,-235],lb=1,rb=-1,inR,inL,backItem,sit,noLegs,shadow=1}=o;
  at(x,y,[s*flip*(2-sq),s*sq],0,()=>{
    const sk=mix(skin,'#e8573a',hot*.45),cl1=mix(shirt,dark(shirt,.55),wet*.75),skD=mix(sk,'#8a3b4a',.28);
    if(shadow)al(.2,()=>{X.fillStyle='#1a1040';X.fill(el(0,4,170,24))});
    const bob=step!=null?-Math.abs(Math.sin(step))*16:Math.sin(t*4.5)*3;
    /* kaki */
    if(!noLegs){const ft=(sx,ph)=>{let fx=sx*56,fy=-14;if(step!=null){if(side){fx=Math.cos(ph)*95;fy=-14-Math.max(0,Math.sin(ph))*60}else fy=-14-Math.max(0,Math.sin(ph))*70}
        const hx0=side?sx*22:sx*52;if(sit){fx=sx*70;fy=-40}hose(hx0,-225+bob,fx,fy-22,215,side?-.8:sx*.25,60,pants);sh(side?`M${fx-38} ${fy+14}q-6-46 32-46q22 0 34 18q46 2 46 28z`:`M${fx-48} ${fy+14}q-2-52 48-52t48 52z`,shoe,9,()=>{X.fillStyle='#d9d4ea';X.fillRect(fx-60,fy+2,140,20)})};
      ft(-1,(step||0)+3.1416);ft(1,step||0)}
    X.save();X.translate(0,bob);X.translate(0,-215);X.rotate(lean);X.translate(0,215);
    backItem&&backItem();
    const arm=(H,sx,b)=>{hose(sx*98,-412,H[0],H[1],212,b,40,sk,{c2:cl1,k2:.42});sh(el(H[0],H[1],33,31),sk,9)};
    const hi=H=>H[1]<-440;if(!hi(L))arm(L,-1,lb),inL&&at(L[0],L[1],1,0,inL);if(!hi(R)&&!inR)arm(R,1,rb);
    /* badan */
    sh('M-62-452C-112-446-122-400-124-330C-126-270-130-230-128-196Q0-172 128-196C130-230 126-270 124-330C122-400 112-446 62-452Q0-430-62-452Z',cl1,9,()=>{if(stripe){X.fillStyle=mix(stripe,'#7fa3a6',wet*.8);X.fill(P('M-140-352Q0-326 140-352V-290Q0-264-140-290Z'))}X.fillStyle=dark(cl1,.18);X.globalAlpha=.55;X.fill(P('M60-470C100-380 96-260 70-160H160V-470Z'));X.globalAlpha=1;if(wet>.15){X.fillStyle=dark(shirt,.62);X.globalAlpha=.5*wet;X.fill(el(-118,-385,46,62));X.fill(el(118,-385,46,62));X.fill(el(0,-420,58,40))}});
    if(o.pocket)o.pocket();
    /* kepala */
    X.save();X.translate(head[0],head[1]-470);X.rotate(tilt);X.translate(0,470);
    sh(rr(-34,-490,68,60,20),skD,0);
    const f=turn*46;const ear=(sx)=>sh(el(sx*168-turn*22,-588,30,38),sk,9,()=>{X.fillStyle=skD;X.fill(el(sx*168-turn*22,-582,14,20))});ear(-1);ear(1);
    sh('M0-770C120-770 172-690 170-600C168-510 110-452 0-452S-168-510-170-600C-172-690-120-770 0-770Z',sk,9,()=>{X.fillStyle=skD;X.globalAlpha=.5;X.fill(P('M95-800C150-690 150-540 60-440H200V-800Z'));X.globalAlpha=1;X.fillStyle='#ff7d6b';X.globalAlpha=.28+hot*.4;X.fill(el(-98+f,-528,34,22));X.fill(el(98+f,-528,34,22));X.globalAlpha=1});
    /* rambut */
    const w=Math.sin(t*26)*10*Math.abs(blow),b=blow*95;
    if(style===1){sh('M-190-560C-214-720-120-812 0-812S214-720 190-560C186-500 206-470 176-452C160-560 140-640 60-664C0-640-110-650-150-600C-160-540-160-480-176-452C-206-470-186-500-190-560Z',hair,9)}
    else{sh(`M-176-596C-196-700-150-776-92-790Q${-96+b*1.1} ${-846+w} ${-40+b} ${-832+w}Q${-22+b} ${-882-w} ${34+b} ${-846-w}Q${74+b} ${-880+w} ${98+b} ${-816+w}C160-780 192-700 176-596C160-640 150-668 118-686C60-650-60-650-112-684C-150-664-162-636-176-596Z`,hair,9,()=>{X.fillStyle=mix(hair,'#8a7bd0',.35);X.fill(P('M-120-742Q-60-790 20-786Q-50-764-100-716Z'))})}
    if(o.bud)for(const sx of[-1,1]){const bx=sx*170-turn*22;const bc=o.bud===2?'#34363f':'#fff';sh(rr(bx-11,-590,22,66,11),bc,7);sh(el(bx,-590,23,25),bc,7,()=>{X.fillStyle=o.bud===2?'#1d1e25':'#d5dbf2';X.fill(el(bx+8,-582,18))})}
    /* muka */
    const bl=((t*.42+.2)%1)>.955&&eye==='open';
    for(const sx of[-1,1]){const ex=sx*66+f,ey=-588;if(eye==='happy'||bl)ln(`M${ex-28} ${ey+(bl?0:10)}Q${ex} ${ey+(bl?14:-30)} ${ex+28} ${ey+(bl?0:10)}`,INK,11);
      else if(eye==='shut')ln(sx<0?`M${ex-26} ${ey-20}L${ex+22} ${ey}L${ex-26} ${ey+20}`:`M${ex+26} ${ey-20}L${ex-22} ${ey}L${ex+26} ${ey+20}`,INK,11);
      else{const big=eye==='shock'?1.18:1;sh(el(ex,ey,34*big,43*big),'#fff',8,()=>{const pr=eye==='shock'?11:21;X.fillStyle=INK;X.fill(el(ex+look[0]*13+turn*6,ey+look[1]*15+3,pr,pr*1.15));X.fillStyle='#fff';X.fill(el(ex+look[0]*13+turn*6+7,ey+look[1]*15-6,eye==='shock'?4:7));if(eye==='half'){X.fillStyle=skD;X.fillRect(ex-50,ey-60,100,54);ln(`M${ex-50} ${ey-6}H${ex+50}`,INK,8)}})}
      const by=ey-66-(eye==='shock'?22:0)-Math.max(0,-brow)*8,q=brow*11*(sx<0?1:-1);ln(`M${ex-30} ${by-q}L${ex+30} ${by+q}`,hair,14)}
    ln(`M${f*1.25-10} -546q${12+turn*8} 16 24 0`,skD,9);
    const mx=f*1.1,my=-502;
    if(mouth==='smile')ln(`M${mx-38} ${my-6}Q${mx} ${my+32} ${mx+38} ${my-6}`,INK,10);
    if(mouth==='sad')ln(`M${mx-34} ${my+16}Q${mx} ${my-20} ${mx+34} ${my+16}`,INK,10);
    if(mouth==='wob')ln(`M${mx-44} ${my+4}q11-18 22 0t22 0t22 0t22 0`,INK,10);
    if(mouth==='flat')ln(`M${mx-30} ${my+4}H${mx+30}`,INK,10);
    if(mouth==='grin')sh(`M${mx-54} ${my-18}H${mx+54}Q${mx+50} ${my+40} ${mx} ${my+40}T${mx-54} ${my-18}Z`,'#7a1f3d',9,()=>{X.fillStyle='#fff';X.fillRect(mx-60,my-22,120,20);X.fillStyle='#ff7d8c';X.fill(el(mx,my+40,34,20))});
    if(mouth==='open')sh(el(mx,my+4,30,36+Math.sin(t*22)*3),'#7a1f3d',9,()=>{X.fillStyle='#ff7d8c';X.fill(el(mx,my+34,24,18))});
    if(mouth==='pant')sh(`M${mx-42} ${my-14}Q${mx} ${my-26} ${mx+42} ${my-14}Q${mx+34} ${my+28} ${mx} ${my+28}T${mx-42} ${my-14}Z`,'#7a1f3d',9),sh(rr(mx-20,my+6,40,46+Math.sin(t*16)*7,20),'#ff7d8c',8);
    /* peluh di muka */
    if(sweat>.05)[[-128,-690],[122,-664],[-140,-560],[138,-540],[30,-712]].forEach(([a,c],i)=>{const p=(t*.55+i*.31)%1;if(i<sweat*5)drop(a,c+p*70,.72*Math.sin(Math.min(1,p*1.1)*3.1)+.01)});
    X.restore();
    if(hi(L))arm(L,-1,lb),inL&&at(L[0],L[1],1,0,inL);if(hi(R)&&!inR)arm(R,1,rb);
    if(inR){hose(98,-412,R[0],R[1],212,rb,40,sk,{c2:cl1,k2:.42});at(R[0],R[1],1,0,inR);sh(rr(R[0]-36,R[1]-30,72,60,28),sk,9);for(const q of[-12,12])ln(`M${R[0]-32} ${R[1]+q}H${R[0]-4}`,INK,6)}
    X.restore();
    if(sweat>.05)for(let i=0;i<sweat*14;i++){const p=(t*(1.2+hash(i)*.5)+hash(i+9))%1,sd=i%2?1:-1,v=.6+hash(i+4);drop(sd*(180+p*150*v),-690-Math.sin(p*3.1)*120*v+p*p*190,.85*Math.sin(Math.min(1,p*1.1)*3.1)+.01,sd*(.5+p),1)}
  })}

/* ===== KIPAS ===== */
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};
function digits(n,cx,cy,h,c='#eaf6ff'){n=String(Math.round(n));const w=h*.48,g=h*.24,W=n.length*w+(n.length-1)*g;[...n].forEach((ch,i)=>{const x=cx-W/2+i*(w+g),y=cy-h/2,L={a:[0,0,w,0],b:[w,0,w,h/2],c:[w,h/2,w,h],d:[0,h,w,h],e:[0,h/2,0,h],f:[0,0,0,h/2],g:[0,h/2,w,h/2]};for(const s of SEG[ch]){const[a,b,q,d]=L[s];ln(`M${x+a} ${y+b}L${x+q} ${y+d}`,c,h*.13)}})}
export const COL={k:['#48484f','#2a2a31','#a9a9d6'],w:['#f1eff2','#a7a7ad','#b9b5bf'],p:['#f7bdbb','#e2838a','#cf5f6b'],u:['#d3bff8','#a38ae6','#7f5fd0']};
/* pandangan 3/4, ikut gambar produk. asal di tengah pemegang */
export function fan(x,y,s,{n=100,t=0,sp=1,c='k',r=0,press=0,sq=1}={}){const[b,hd,lg]=COL[c];at(x,y,[s*(2-sq),s*sq],r,()=>{
  const bd=dark(b,.3),bl=mix(b,'#ffffff',.14);
  sh(rr(-20,-212,150,50,10),dark(hd,.35));
  sh('M10-180H128Q158-180 158-150V196Q158 222 130 226L10 236Z',b,9,()=>{X.fillStyle=bd;X.fillRect(128,-190,60,440)});
  sh('M-46-180H20V236H-46Q-76 236-76 206V-150Q-76-180-46-180Z',bl,9,()=>{X.fillStyle=mix(bl,'#ffffff',.25);X.fillRect(-64,-170,12,400)});
  X.save();X.translate(76,-118);X.rotate(Math.PI/2);X.fillStyle=lg;X.font='800 84px Baloo';X.textBaseline='middle';const w=X.measureText('GOOJODOQ').width;X.scale(320/w,1);X.fillText('GOOJODOQ',0,4);X.restore();
  txt('PORTABLE FAN',84,-152,15,lg);txt('SPECIALIST',84,-136,15,lg);
  sh(rr(-58,-150,58,124,29),'#eef0f5',7);[-119,-57].forEach((yy,i)=>{sh(el(-29,yy,22*(i||!press?1:1-press*.12)),i||!press?'#b9bfcc':mix('#b9bfcc','#ffe23d',press),6);ln(`M-38 ${yy}h18`,INK,6);if(!i)ln(`M-29 ${yy-9}v18`,INK,6)});
  /* kepala silinder */
  sh('M-28-418L150-408A92 116 0 0 1 150-178L-28-168Z',hd,9,()=>{X.fillStyle=mix(hd,'#ffffff',.32);X.fill(P('M-28-392L240-380V-352L-28-360Z'));X.fillStyle=dark(hd,.45);X.fill(P('M-28-222L260-226V-150H-28Z'))});
  sh(el(-28,-293,126),hd,9);sh(el(-28,-293,102),'#15131f',7);
  X.save();X.translate(-28,-293);X.save();X.rotate(t*19*sp);for(let i=0;i<7;i++){X.rotate(6.2832/7);sh('M0-44C26-56 44-74 40-94C16-104-10-98-14-90Z',mix(hd,'#c9cbe0',.45),0)}X.restore();if(sp>.02)al(.2,()=>{X.fillStyle='#dff3ff';X.fill(el(0,0,96))});for(let i=0;i<6;i++){X.rotate(6.2832/6);ln('M0-58V-98',hd,11)}X.restore();
  sh(el(-28,-293,56),'#0c0b14',8);digits(n,-28,-293,42)})}
/* pandangan sisi: muncung ke kiri (-x). asal di tempat genggam */
export function fanSide(s=1,{t=0,c='k'}={}){const[b,hd,lg]=COL[c];X.save();X.scale(s,s);
  sh(rr(-46,-128,112,250,20),b,9,()=>{X.fillStyle=dark(b,.3);X.fillRect(42,-140,40,280);X.fillStyle=mix(b,'#ffffff',.2);X.fillRect(-38,-120,9,240)});
  X.save();X.translate(6,-104);X.rotate(Math.PI/2);X.fillStyle=lg;X.font='800 58px Baloo';X.textBaseline='middle';X.scale(206/X.measureText('GOOJODOQ').width,1);X.fillText('GOOJODOQ',0,3);X.restore();
  sh(rr(-20,-150,70,34,8),dark(hd,.35),8);sh(rr(-92,-276,208,136,26),hd,9,()=>{X.fillStyle=mix(hd,'#ffffff',.32);X.fillRect(-92,-256,220,15);X.fillStyle=dark(hd,.45);X.fillRect(-92,-168,220,30)});sh(rr(-110,-286,34,156,16),hd,9);for(let i=0;i<4;i++)ln(`M${66+i*13} -238V-180`,dark(hd,.6),5);X.restore()}

/* ===== KESAN ===== */
/* angin kartun: garisan panjang dengan hujung bergulung */
export function wind(x,y,dir,len,spread,t,{n=6,k=1,w=11,c='#ffffff',sp=1.5,curl=1}={}){if(k<=.01)return;X.save();X.translate(x,y);X.rotate(dir);for(let i=0;i<n;i++){const q=n>1?i/(n-1)-.5:0,y0=q*spread*.45,y1=q*spread,L=len*(.7+hash(i+3)*.4),p=(t*sp*(.85+hash(i)*.35)+hash(i+11))%1,cr=curl&&i%2===0?34+hash(i)*20:0,sg=q<0?-1:1;
    const g=new Path2D();g.moveTo(0,y0);g.bezierCurveTo(L*.3,y0-24*sg,L*.6,y1+26*sg,L,y1);let tot=L*1.04;if(cr){g.arc(L,y1+cr*sg,cr,-Math.PI/2*sg,Math.PI*.95*sg,sg<0);tot+=cr*4.4}
    X.setLineDash([tot*.42,tot*3]);X.lineDashOffset=tot*.42-p*tot*1.42;X.globalAlpha=k*.95;ln(g,i%3===1?'#8fe0ff':c,w)}X.setLineDash([]);X.restore()}
export function heat(x,y,w,t,{n=5,k=1,h=190,c='#ff5a3c'}={}){for(let i=0;i<n;i++){const p=(t*.7+hash(i+2))%1,xx=x+(i/(n-1||1)-.5)*w,yy=y-p*h;al(k*Math.sin(p*3.14)*.9,()=>ln(`M${xx} ${yy}q-22-22 0-44t0-44t0-44`,c,13))}}
export function sun(x,y,s,t,mood='evil'){at(x,y,s,0,()=>{X.save();X.rotate(t*.35);for(let i=0;i<12;i++){X.rotate(6.2832/12);const k=1+Math.sin(t*5+i)*.05;sh(`M-34-168L0 ${-240*k}L34-168Z`,i%2?'#ff9d2e':'#ffc02e',8)}X.restore();sh(el(0,0,160),'#ffd93b',9,()=>{X.fillStyle='#ffb92e';X.globalAlpha=.7;X.fill(P('M70-200C150-60 120 90-20 170H200V-200Z'))});
  for(const q of[-1,1]){sh(el(q*56,-14,26,34),'#fff',7,()=>{X.fillStyle=INK;X.fill(el(q*56-4,0,14,17))});ln(`M${q*24} ${-52}L${q*96} ${-84}`,INK,14)}
  sh('M-74 46H74Q66 116 0 116T-74 46Z','#7a1f3d',8,()=>{X.fillStyle='#fff';X.fillRect(-80,40,160,24)})})}
export const cloud=(x,y,s,c='#ffffff')=>at(x,y,s,0,()=>{X.fillStyle=c;X.fill(P('M-130 40C-190 40-190-30-130-34C-124-90-40-104-14-58C16-100 96-84 98-28C160-34 166 40 110 40Z'))});
export function rays(c1,c2,t,cx=540,cy=700){X.fillStyle=c1;X.fillRect(-300,-300,1700,2600);X.save();X.translate(cx,cy);X.rotate(t*.16);X.fillStyle=c2;for(let i=0;i<14;i++){X.rotate(6.2832/14);X.beginPath();X.moveTo(0,0);X.lineTo(-330,-1900);X.lineTo(330,-1900);X.fill()}X.restore()}
export function speed(cx,cy,r,t,c='#ffffff',k=1){const f=Math.floor(t*14);X.save();X.translate(cx,cy);X.fillStyle=c;X.globalAlpha=k;for(let i=0;i<34;i++){const a=(i+hash(i+f*7))*6.2832/34,w=.012+hash(i+f*3)*.022,q=r*(1+hash(i*3+f)*.35);X.beginPath();X.moveTo(Math.cos(a)*q,Math.sin(a)*q);X.lineTo(Math.cos(a-w)*1700,Math.sin(a-w)*1700);X.lineTo(Math.cos(a+w)*1700,Math.sin(a+w)*1700);X.fill()}X.restore()}
export function confetti(x,y,t){if(t<0)return;const C=['#ffd21f','#ff4d5a','#12b8a4','#ffffff','#5b8cff'];for(let i=0;i<60;i++){const a=hash(i)*6.283,v=300+hash(i+4)*620;at(x+Math.cos(a)*v*eo(cl(t/.9)),y+Math.sin(a)*v*.8*eo(cl(t/.9))+t*t*360,1,t*7+i,()=>sh(rr(-15,-9,30,18*Math.abs(Math.cos(t*8+i))+2,3),C[i%5],0))}}
export const ring=(x,y,k,c='#fff')=>{if(k>0&&k<1)al(1-k,()=>ln(el(x,y,60+k*420),c,40*(1-k)+2))};

/* ===== LATAR ===== */
const SH=[['KEDAI KOPI','#ffd98a','#e2503f'],['DOBI','#a6dcea','#2f74bb'],['RUNCIT','#f9b4ab','#22936a'],['KEDAI MAKAN','#cde7a4','#ea842a'],['GUNTING','#d9c0f2','#7e46b5'],['ROTI CANAI','#ffc793','#b83a2f'],['FARMASI','#c3ead5','#128f90']];
function shop(x,y,[n,w,a]){at(x,y,1,0,()=>{const L=mix(INK,w,.35),k=6;sh(rr(-228,-760,456,760,6),w,k,()=>{X.fillStyle=dark(w,.1);X.fillRect(150,-760,90,760)},L);sh(rr(-242,-786,484,38,8),'#fff4df',k,0,L);
  for(const q of[-112,112])sh(rr(q-66,-690,132,170,10),'#fff8ea',k,0,L),sh(rr(q-48,-672,96,134,4),'#7cc4e4',k,()=>{X.fillStyle='#b5e4f6';X.fill(P(`M${q-48} -560L${q+20} -680H${q+58}L${q-20} -530Z`))},L),ln(`M${q} -672V-538`,'#fff8ea',9);
  sh(rr(-196,-262,392,262,6),dark(w,.62),k,0,L);sh(rr(-170,-236,150,236,4),'#e8c795',k,0,L);sh(rr(10,-222,160,140,4),'#ffe9a8',k,0,L);
  sh(rr(-206,-468,412,92,14),a,k,0,L);txt(n,0,-424,n.length>9?52:62,'#fff');
  const c=8,W=424;for(let i=0;i<c;i++){const X0=-W/2+i*W/c;sh(`M${X0} -350H${X0+W/c}V-268A${W/c/2} 26 0 0 1 ${X0} -268Z`,i%2?'#fff':a,k,0,L)}})}
export function street(t,{off=0,sky=['#45b8f5','#bfeaff'],gy=1330,clouds=1,px=0,shops=true,tint}={}){const g=X.createLinearGradient(0,0,0,gy);g.addColorStop(0,sky[0]);g.addColorStop(1,sky[1]);X.fillStyle=g;X.fillRect(-600,-400,2300,gy+500);
  if(clouds)for(let i=0;i<5;i++)cloud(((i*430+t*14-px*.15)%2100+2100)%2100-400,140+hash(i)*260,1+hash(i+2)*.5,clouds===1?'#ffffff':clouds);
  if(shops)for(let i=-3;i<5;i++)shop(540+i*474-px,gy,SH[(((i+off)%7)+7)%7]);else{X.fillStyle='#7fd06a';X.fill(P(`M-600 ${gy}V1130Q-100 960 420 1090T1500 1050V${gy}Z`));for(const[a,b]of[[60,1.1],[1010,1.25]])palm(a-px*.6,gy,b,t)}
  X.fillStyle='#f3e4cc';X.fillRect(-600,gy,2300,270);X.fillStyle='#dcc8aa';for(let i=-6;i<20;i++){X.save();X.translate(i*190-(px%190),gy);X.beginPath();X.moveTo(0,0);X.lineTo(5,0);X.lineTo(-55,270);X.lineTo(-63,270);X.fill();X.restore()}ln(`M-600 ${gy}H1700`,INK,8);
  sh(rr(-600,gy+262,2300,40,0),'#fff6e6',8);X.fillStyle='#565a72';X.fillRect(-600,gy+302,2300,700);X.fillStyle='#ffe58a';for(let i=-4;i<10;i++)X.fillRect(i*320-(px%320),gy+440,180,18);
  if(tint){X.fillStyle=tint;X.fillRect(-600,-400,2300,2800)}}
export function palm(x,y,s,t){at(x,y,s,0,()=>{sh('M-24 0Q-10-260 24-520L58-516Q40-250 34 0Z','#b98046',8);for(let i=0;i<7;i++){const a=-2.9+i*.45+Math.sin(t*1.6+i)*.04;at(40,-515,1,a,()=>sh('M0 0Q130-70 270 40Q130 10 0 26Z',i%2?'#2fae5c':'#219a4c',8))}})}
export function badge(k,x,y,s){if(s<=.01)return;at(x,y,s,0,()=>{sh(el(0,0,88),k==='x'?'#ff3b4a':'#1cc46d',12,0,'#ffffff');X.lineWidth=5;X.strokeStyle=INK;X.stroke(el(0,0,96));ln(k==='x'?'M-32-32L32 32M32-32L-32 32':'M-40 4L-10 34L44-30','#fff',24)})}
export function tag(s,x,y,size,bg,fg,k,r=-.05){if(k<=.01)return;at(x,y,k,r,()=>{X.font=`800 ${size}px Baloo`;const w=X.measureText(s).width+size*1.1,h=size*1.42;X.fillStyle=INK;X.fill(rr(-w/2-9,-h/2-1,w+18,h+20,h*.36));sh(rr(-w/2,-h/2,w,h,h*.32),bg,9);txt(s,0,size*.05,size,fg)})}
export function cat(x,y,s,{t=0,run=0,cling=0,flip=1}={}){at(x,y,[s*flip,s],cling?-.12+Math.sin(t*24)*.05:0,()=>{const o='#ff9f45';ln(cling?`M-88-70q-80 ${Math.sin(t*26)*22} -150 ${Math.sin(t*26+1)*26}`:`M-80-90q-60-20-50-90q${Math.sin(t*5)*16}-26 24-30`,INK,42);ln(cling?`M-88-70q-80 ${Math.sin(t*26)*22} -150 ${Math.sin(t*26+1)*26}`:`M-80-90q-60-20-50-90q${Math.sin(t*5)*16}-26 24-30`,o,25);
  for(const[a,p]of[[-62,0],[-34,2],[34,1],[62,3]]){const q=run?Math.sin(t*20+p*1.6)*26:0;const g=cling?(a>0?`M${a} -70L${168} ${-40-(p-1)*12}`:`M${a} -70L${a-96} ${-52+Math.sin(t*28+p)*14}`):`M${a} -46L${a+q} -8`;ln(g,INK,42);ln(g,o,25)}
  sh(rr(-98,-124,190,96,46),o,9,()=>{X.fillStyle='#e57f22';for(const q of[-50,-14,22])X.fillRect(q,-130,15,46)});sh('M40-178L46-240L84-206H112L150-240L156-178C172-120 140-92 98-92S24-120 40-178Z',o,9);for(const q of[70,126])sh(cling?el(q,-158,17):el(q,-158,10,13),cling?'#fff':INK,cling?6:0),cling&&sh(el(q,-158,6),INK,0);cling?sh(el(98,-122,13,16),'#7a1f3d',6):ln('M86-128q6 10 12 0q6 10 12 0',INK,7)})}
export function duck(x,y,s){at(x,y,s,0,()=>{sh('M-90-20C-110 60 100 70 96-16C90-50 60-40 40-56C70-130-30-170-60-110C-74-70-50-60-52-44C-70-50-84-44-90-20Z','#ffd93b',9,()=>{X.fillStyle='#f5b62a';X.fill(el(10,40,90,26))});sh('M-66-104Q-120-104-116-84Q-90-70-60-82Z','#ff8a2e',8);X.fillStyle=INK;X.fill(el(-28,-112,9,12));ln('M0-10Q40 16 64-16',INK,7)})}
export function standFan(x,y,s,r,t){at(x,y,s,r,()=>{sh(rr(-90,-24,180,34,17),'#eef2f7');sh(rr(-11,-420,22,400,8),'#dfe5ee');sh(rr(-20,-470,90,64,24),'#3a7bd5');sh(el(0,-440,140),'rgba(255,255,255,.35)');X.save();X.translate(0,-440);X.rotate(t*2);for(let i=0;i<3;i++){X.rotate(2.0944);sh('M0-14C60-30 76-90 34-122C-14-120-24-60 0-14Z','#63b7f0',7)}X.restore();for(let i=0;i<12;i++)at(0,-440,1,i*.5236,()=>ln('M0-34V-136','#8c97ab',4));ln(el(0,-440,90),'#8c97ab',4);sh(el(0,-440,32),'#3a7bd5');ln(el(0,-440,140),INK,9)})}
export function clock(x,y,r,h){at(x,y,r/200,0,()=>{sh(el(0,0,200),'#ff4d5a',10);sh(el(0,0,166),'#ffffff',9);for(let i=0;i<12;i++)at(0,0,1,i*.5236,()=>ln(`M0-150V${i%3?-138:-122}`,INK,i%3?7:12));at(0,0,1,h/12*6.2832,()=>ln('M0 12V-78',INK,20));at(0,0,1,h*6.2832,()=>ln('M0 14V-118',INK,13));sh(el(0,0,14),'#ff4d5a',7)})}
export function busStop(x,gy){at(x,gy,1,0,()=>{al(.45,()=>sh(rr(-330,-640,660,520,8),'#d6f3ff',0));for(const q of[-340,340])sh(rr(q-14,-780,28,790,6),'#e9edf5');sh(rr(-240,-190,480,38,10),'#ff9d3c');for(const q of[-190,170])sh(rr(q,-152,22,152,4),'#8c90a6');sh('M-420-800H420L396-868H-396Z','#2f74bb');sh(rr(-424,-806,848,36,10),'#ffd93b')})}
export function umbrella(s,t){X.save();X.scale(s,s);ln('M0 40V-420',INK,26);ln('M0 40V-420','#c9cede',10);sh('M-330-330C-320-560-120-640 0-640S320-560 330-330Q275-372 220-330Q165-372 110-330Q55-372 0-330Q-55-372-110-330Q-165-372-220-330Q-275-372-330-330Z','#ff4d5a',9,()=>{X.fillStyle='#fff';X.fill(P('M-220-300C-210-500-100-620 0-640C-60-560-110-440-110-300Z'));X.fill(P('M110-300C110-440 60-560 0-640C100-620 210-500 220-300Z'))});ln('M0-640V-672',INK,12);X.restore()}
export function handFan(r=0){X.save();X.rotate(r);ln('M0 30V-130',INK,30);ln('M0 30V-130','#b9793f',14);sh(el(0,-230,118,124),'#ecc97f',9,()=>{for(let i=-3;i<4;i++)ln(`M-130 ${-230+i*38}H130`,'#d3a957',6);ln('M-90-230H90','#ff5d5d',15);ln('M-76-192H76','#12b8a4',15);ln('M-76-268H76','#12b8a4',15)});X.restore()}
