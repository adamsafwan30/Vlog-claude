// node src/render.mjs stills "1,2,3" | node src/render.mjs video
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';import {spawn} from 'child_process';import {fileURLToPath} from 'url';
const {chromium}=createRequire(import.meta.url)('playwright');const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const mt={'.html':'text/html','.js':'text/javascript','.json':'application/json','.jpg':'image/jpeg','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const f=path.join(root,q.url==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}r.setHeader('content-type',mt[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r)});
await new Promise(r=>srv.listen(0,r));fs.mkdirSync(root+'/out',{recursive:true});
const brs=[];const launch=()=>chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
async function pg(){const br=await launch();brs.push(br);const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error'||/THREE/.test(m.text()))console.log(m.text().slice(0,300))});await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForFunction('window.ready',null,{timeout:60000});return p}
const shot=async(p,t,q=95)=>{await p.evaluate(t=>window.frame(t),t);return p.screenshot({type:'jpeg',quality:q})};
const [,,mode,arg]=process.argv;const N=+process.env.N||4;
if(mode==='stills'){const ts=arg.split(',').map(Number);await Promise.all([...Array(N)].map(async(_,k)=>{const p=await pg();for(let i=k;i<ts.length;i+=N)fs.writeFileSync(`${root}/out/s_${String(i).padStart(2,'0')}.jpg`,await shot(p,ts[i],85))}))}
else{const tm=JSON.parse(fs.readFileSync(root+'/src/timing.json'));const F=Math.round(tm.total*30),F0=+process.env.FROM||0,t0=Date.now();let done=0;
 await Promise.all([...Array(N)].map(async(_,k)=>{const a=F0+Math.floor((F-F0)*k/N),b=F0+Math.floor((F-F0)*(k+1)/N);const p=await pg();const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p','-threads','1',`${root}/out/p${k}.mp4`],{stdio:['pipe','inherit','inherit']});for(let i=a;i<b;i++){const j=await shot(p,i/30);if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r));if(++done%100===0)console.log(done,'/',F,((Date.now()-t0)/1000).toFixed(0)+'s')}ff.stdin.end();await new Promise(r=>ff.on('close',r))}));
 fs.writeFileSync(root+'/out/list.txt',[...Array(N)].map((_,k)=>`file 'p${k}.mp4'`).join('\n'))}
await Promise.all(brs.map(b=>b.close()));srv.close();
