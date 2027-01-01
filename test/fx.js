// Effektlar sinovi (namunaviy javoblar bilan, haqiqiy serverga chiqmaydi): node test/fx.js
// Kutiladi: errs=[], hidden=[0,0], examFx=0; "mobil" da lenis yuklanmaydi.
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..'),OUT=require('os').tmpdir();
const srv=http.createServer((q,r)=>{let f=path.join(R,q.url==='/'?'index.html':q.url.split('?')[0]);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':'text/html; charset=utf-8'});r.end(fs.readFileSync(f))}).listen(8123);
const qs=[1,2,3,4,5,6,7,8,9,10].map(i=>({q:'Savol '+i,o:['A','B','C']}));
const topics=[...Array(15)].map((_,i)=>({n:i+1,name:'Namuna mavzu '+(i+1),open:i<4,ready:i<4,date:'2027-02-01',done:i<2?{lec:10,test:30,w0:15,w1:15}:{}}));
const rank=[{name:'Talaba A',ball:420},{name:'Talaba B',ball:356,me:true},{name:'Talaba C',ball:310},{name:'Talaba D',ball:205}];
const res={state:{me:{i:'Talaba',g:'NAMUNA-1'},total:356,xp:128,streak:5,mist:2,exam:true,rank,week:[],diag:{},topics},exam:{open:true,n:10,min:20},examStart:{left:1200,qs},bonus:{pts:[5,10],q:null},get:{qs:qs.slice(0,3),max:30,done:false},submit:{ball:30,max:30,info:[{ok:true},{ok:true}]}};
(async()=>{const b=await chromium.launch();
async function run(name,ctx,blockG){const c=await b.newContext(ctx),p=await c.newPage(),errs=[],loaded=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('request',r=>{if(/vendor/.test(r.url()))loaded.push(path.basename(r.url()))});
 if(blockG)await p.route('**/gsap.min.js',r=>r.abort());
 await p.route('**/functions/v1/api',r=>{const a=JSON.parse(r.request().postData()).act;return r.fulfill({json:a in res?{res:res[a]}:{error:'mock '+a}})});
 await p.addInitScript(()=>{localStorage.setItem('ml2','x');window.S=[];const f=()=>{const b=document.querySelector('.stats b'),c=document.querySelector('#app .topic');if(b&&S.length<400)S.push([b.textContent,c?(+getComputedStyle(c).opacity).toFixed(2):'']);requestAnimationFrame(f)};requestAnimationFrame(f)});
 await p.goto('http://localhost:8123/');await p.waitForSelector('.stats');
 await p.waitForTimeout(1800);const mid=await p.evaluate(()=>S.filter((x,i)=>i%8===0).slice(0,12).map(x=>x.join('/')).join(' '));
 const fin=await p.$$eval('.stats b',x=>x.map(e=>e.textContent).join());
 const hid=()=>p.evaluate(()=>[...document.querySelectorAll('#app *')].filter(e=>!e.closest('svg')&&!e.closest('.hero')&&getComputedStyle(e).opacity<.4&&!e.disabled).length);
 const h1=await hid();await p.screenshot({path:`${OUT}/${name}-home.png`});
 // wheel, keyin oyna almashsa tepaga qaytishi
 let sc='';if(!ctx.isMobile){await p.mouse.move(300,400);await p.mouse.wheel(0,1200);await p.waitForTimeout(120);const a=await p.evaluate(()=>scrollY);await p.evaluate(()=>document.getElementById('nRank').click());await p.waitForTimeout(700);sc=a+'->'+await p.evaluate(()=>scrollY)}
 else await p.click('#nRank');
 await p.waitForTimeout(1800);const rk=await p.$$eval('td:last-child',x=>x.map(e=>e.textContent).join());await p.screenshot({path:`${OUT}/${name}-rank.png`});
 await p.click('#nHome');await p.waitForSelector('.topic');await p.evaluate(()=>topic(3,'lec'));await p.waitForTimeout(1500);const lec=(await p.textContent('#app')).slice(0,60),h2=await hid();await p.screenshot({path:`${OUT}/${name}-lec.png`});
 const r=await p.evaluate(async()=>{const c=result({ball:30,max:30,info:[]});app.appendChild(c);await new Promise(r=>setTimeout(r,1500));return c.querySelectorAll('h3')[1].textContent});
 const bon=await p.evaluate(async()=>{const d=document.createElement('div');app.appendChild(d);bonusCard(d,3);const o=[];for(let i=0;i<8;i++){await new Promise(r=>setTimeout(r,180));o.push(getComputedStyle(d.querySelector('.card')).outlineColor)}await new Promise(r=>setTimeout(r,3600));return {o:[...new Set(o)].length,end:d.querySelector('.card').style.outline,btn:d.querySelectorAll('button').length}});
 await p.evaluate(()=>examRun());await p.waitForSelector('.clock');const inl=await p.$$eval('#app [style*="opacity"]',x=>x.length);
 console.log(name,JSON.stringify({bon,mid,fin,sc,rk,lec,hidden:[h1,h2],r,examFx:inl,loaded,errs}));await c.close()}
await Promise.all([run('mobil',{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}),
run('komp',{viewport:{width:1100,height:760}}),
run('kamharakat',{viewport:{width:1100,height:760},reducedMotion:'reduce'}),
run('gsapsiz',{viewport:{width:1100,height:760}},true),
]);
await b.close();srv.close()})();
