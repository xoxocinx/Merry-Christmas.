const $=s=>document.querySelector(s),S=[...document.querySelectorAll('.s')],bgm=$('#bgm');
let lite=()=>{},cur=0,fx=true,ac,draw3=()=>{},burst=()=>{};
let calm=matchMedia('(prefers-reduced-motion:reduce)').matches,low=calm||(navigator.hardwareConcurrency||4)<=4;
const save=v=>{try{localStorage.g=v}catch(e){}},saved=()=>{try{return +localStorage.g||0}catch(e){return 0}};
const sfx={};['snow','sparkle','envelope','tap'].forEach(k=>{sfx[k]=new Audio(`assets/sfx/${k}.wav`)});sfx.snow.loop=true;sfx.snow.volume=.25;
function chime(f){if(!fx)return;const a=sfx[f==520?'envelope':f==660?'sparkle':'tap'];a.currentTime=0;a.volume=.4;a.play().catch(()=>{})}
function go(n){cur=n;S.forEach((s,i)=>s.classList.toggle('on',i==n));$('nav').style.display=n?'flex':'none';$('#teddy').style.display=n>1&&n<5?'block':'none';
document.querySelectorAll('.dot').forEach((d,i)=>d.classList.toggle('on',i+1==n));if(n)save(n);draw3(n)}
['Tree','Present','Lilies','Memory','Letter','Ending'].forEach((t,i)=>{const b=document.createElement('button');b.className='dot';b.title=t;b.ariaLabel=t;b.onclick=()=>go(i+1);$('#dots').append(b,' ')});
$('#open').onclick=()=>{if(cur)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)()}catch(e){}bgm.volume=$('#vol').value;bgm.play().catch(()=>{});if(fx)sfx.snow.play().catch(()=>{});go(saved()||1)};
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{chime();go(+b.dataset.go)});
$('#unwrap').onclick=e=>{e.target.disabled=true;burst();chime(660);setTimeout(()=>{e.target.disabled=false;if(cur==2)go(3)},2200)};
$('#play').onclick=()=>bgm.paused?bgm.play().catch(()=>{}):bgm.pause();bgm.onplay=()=>$('#play').textContent='Pause';bgm.onpause=()=>$('#play').textContent='Play ♪';
$('#mute').onclick=e=>{bgm.muted=!bgm.muted;e.target.textContent=bgm.muted?'Unmute':'Mute'};$('#vol').oninput=e=>bgm.volume=e.target.value;
$('#fx').onclick=e=>{fx=!fx;fx?sfx.snow.play().catch(()=>{}):sfx.snow.pause();e.target.textContent=fx?'Sounds on':'Sounds off'};
const img=$('#strip img'),z=$('#zoom');
[80,674,1268,1862].forEach((y,i)=>{const b=document.createElement('button');b.style.top=y/25.76+'%';b.ariaLabel='Enlarge photo '+(i+1);
b.onclick=()=>{const c=z.firstChild,k=img.naturalWidth/951;c.width=841*k;c.height=563*k;c.getContext('2d').drawImage(img,44*k,y*k,c.width,c.height,0,0,c.width,c.height);z.style.display='grid';c.animate([{transform:'scale(.6)',opacity:0},{}],350);chime()};$('#strip').append(b)});
z.onclick=e=>{if(e.target.tagName!='CANVAS')z.style.display='none'};
$('#seal').onclick=()=>{$('#env').classList.add('open');chime(520);setTimeout(()=>{$('#env').style.display='none';$('#paper').style.display='block'},900)};
new IntersectionObserver(e=>e[0].isIntersecting&&$('.sig').classList.add('w')).observe($('.sig'));
$('#teddy').onclick=e=>{const t=$('#teddy');t.classList.remove('wave');void t.offsetWidth;t.classList.add('wave');$('#msg').style.opacity=1;chime(990);setTimeout(()=>$('#msg').style.opacity=0,4000)};
$('#again').onclick=()=>{bgm.pause();bgm.currentTime=0;sfx.snow.pause();$('#env').className='';$('#env').style.display='';$('#paper').style.display='none';$('.sig').classList.remove('w');$("#letter").scrollTop=0;save(1);go(0)};

try{
const T=THREE,R=new T.WebGLRenderer({canvas:$('#c'),antialias:!low});R.setPixelRatio(Math.min(devicePixelRatio,low?1:2));
const sc=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,100);
sc.add(new T.HemisphereLight(0xffe6f2,0x301040,.85));const L=new T.DirectionalLight(0xffd6ea,.6);L.position.set(3,4,5);sc.add(L);
const size=()=>{R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
const dc=document.createElement('canvas');dc.width=dc.height=32;let x=dc.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(1,'transparent');x.fillStyle=g;x.fillRect(0,0,32,32);const dot=new T.CanvasTexture(dc);
const r=(a=1)=>(Math.random()-.5)*2*a;
function pts(n,f,s){const p=[],c=[];for(let i=0;i<n;i++){const[v,col]=f(i);p.push(...v);const k=new T.Color(col);c.push(k.r,k.g,k.b)}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('color',new T.Float32BufferAttribute(c,3));return new T.Points(G,new T.PointsMaterial({size:s,map:dot,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))}
const pick=a=>a[Math.random()*a.length|0];
const tree=new T.Group();tree.add(
pts(low?3500:8000,()=>{const h=Math.random(),tier=1-(h*6%1)*.35,a=r(Math.PI),d=(1-h)*1.35*tier*Math.sqrt(.3+Math.random()*.7);return[[Math.cos(a)*d,h*3-1.5,Math.sin(a)*d],pick(['#1f6b4a','#2d8a5c','#185038'])]},.055),
pts(220,i=>{const h=i/220,a=h*38,d=(1-h)*1.3;return[[Math.cos(a)*d,h*3-1.5,Math.sin(a)*d],pick(['#ffd98a','#fff','#ff8cc6'])]},.13),
pts(70,()=>{const h=Math.random()*.9,a=r(Math.PI),d=(1-h)*1.2;return[[Math.cos(a)*d,h*3-1.5,Math.sin(a)*d],pick(['#ff4f9a','#d91e3c'])]},.22),
pts(90,i=>[[r(.07),1.55+r(.07),r(.07)],'#ffe6a0'],.3));sc.add(tree);
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:.6,...o});
const pc=document.createElement('canvas');pc.width=128;pc.height=256;x=pc.getContext('2d');g=x.createLinearGradient(0,256,0,0);g.addColorStop(0,'#f4f8d8');g.addColorStop(.3,'#ffe3ee');g.addColorStop(.65,'#f488b8');g.addColorStop(1,'#f9bfd9');x.fillStyle=g;x.fillRect(0,0,128,256);
x.strokeStyle='#d9488a66';for(let i=-3;i<4;i++){x.beginPath();x.moveTo(64,256);x.quadraticCurveTo(64+i*30,130,64+i*7,8);x.stroke()}x.fillStyle='#a8235e88';for(let i=0;i<60;i++)x.fillRect(64+r(30),170+r(55),2,3);
const pm=M('#fff',{map:new T.CanvasTexture(pc),emissive:'#3a1022'});
function lily(){const f=new T.Group(),P=[];for(let i=0;i<6;i++){const G=new T.PlaneGeometry(1,1,8,14),p=G.attributes.position,w=i%2?.5:.36;for(let j=0;j<p.count;j++){const u=p.getX(j),v=p.getY(j)+.5,X=u*w*Math.pow(Math.sin(Math.PI*Math.min(.98,v*.93+.03)),.8);p.setXYZ(j,X,v*1.15,Math.abs(u)*.16*Math.sin(Math.PI*v)-.35*v*v*v)}G.computeVertexNormals();const h=new T.Group(),m=new T.Mesh(G,pm);h.rotation.y=i*Math.PI/3;h.add(m);f.add(h);P.push(m)}
for(let i=0;i<6;i++){const a=i*1.05+.5,end=new T.Vector3(Math.cos(a)*.28,.72,Math.sin(a)*.28),c=new T.QuadraticBezierCurve3(new T.Vector3(),new T.Vector3(0,.5,0),end);f.add(new T.Mesh(new T.TubeGeometry(c,8,.008,4),M('#f3d9d0')));const an=new T.Mesh(new T.SphereGeometry(.035,8,6),M('#7a3310'));an.scale.x=2.4;an.position.copy(end);an.rotation.y=a+1.5;f.add(an)}
const st=new T.Mesh(new T.CylinderGeometry(.035,.045,1.8,8),M('#6f9a4a'));st.position.y=-.9;f.add(st);
const lf=new T.Mesh(new T.SphereGeometry(.5,12,8),M('#4f8a48'));lf.scale.set(.24,1,.05);lf.position.set(.25,-1,0);lf.rotation.z=-.6;f.add(lf);f.P=P;return f}
const bq=new T.Group(),L3=[[0,.3,.2,0],[-.8,0,-.1,.5],[.8,0,-.1,-.5]].map(([a,b,c,d])=>{const f=lily();f.position.set(a,b,c);f.rotation.set(.75,0,d);bq.add(f);return f});
const bow=new T.Group();[-1,1].forEach(s=>{const t=new T.Mesh(new T.TorusGeometry(.17,.045,8,24),M('#c2185b'));t.position.x=s*.17;t.scale.y=.6;bow.add(t)});bow.position.set(0,-1.1,.35);bq.add(bow);sc.add(bq);
const gift=new T.Group(),box=(w,h,d,c,y,p=gift)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),M(c,{metalness:.25}));m.position.y=y;p.add(m);return m};
box(1.5,1.2,1.5,'#4b1d63',-.4);box(.22,1.22,1.52,'#ff72b6',-.4);box(1.52,1.22,.22,'#ff72b6',-.4);
const lid=new T.Group();box(1.65,.3,1.65,'#642780',0,lid);box(.24,.32,1.67,'#ff72b6',0,lid);[-1,1].forEach(s=>{const t=new T.Mesh(new T.TorusGeometry(.25,.07,8,24),M('#ff72b6'));t.position.set(s*.23,.32,0);t.rotation.z=-s*.5;lid.add(t)});lid.position.y=.35;gift.add(lid);sc.add(gift);
const snow=pts(low?250:600,()=>[[r(6),r(4),r(3)],pick(['#fff','#ff9fd0','#a66bd4'])],.06),spark=pts(400,()=>[[r(),r(),r()],pick(['#ff9fd0','#ffd98a'])],.09),fall=pts(14,()=>[[r(1),r(2),r(.5)],'#f488b8'],.14);sc.add(snow,spark,fall);
let n=0,t0=0,bt=-9;const now=()=>performance.now()/1000;
draw3=v=>{n=v;t0=now();bt=-9};burst=()=>{bt=now()};
addEventListener('pointerdown',e=>{if((n==3||n==6)&&e.target.tagName!='BUTTON')bt=now()});
const cloud=g=>{const p=g.geometry.attributes.position,to=p.array.slice(),from=to.map(()=>r(5));return{g,p,to,from}};
const morph=(c,k)=>{for(let i=0;i<c.to.length;i++)c.p.array[i]=c.from[i]+(c.to[i]-c.from[i])*k;c.p.needsUpdate=true};
const TC=tree.children.map(cloud),V=new T.Vector3(),lp=[];bq.updateMatrixWorld(true);
L3[0].traverse(o=>{if(o.isMesh){const p=o.geometry.attributes.position;for(let i=0;i<p.count;i+=2){V.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);lp.push(V.x,V.y,V.z)}}});
const lc=pts(lp.length/3,i=>[lp.slice(i*3,i*3+3),'#ff8cc6'],.05);bq.add(lc);const LC=cloud(lc);
const bokeh=pts(40,()=>[[r(8),r(5),-5-Math.random()*4],pick(['#7a2a66','#452a7a'])],.7);sc.add(bokeh);
const petals=[...Array(9)].map(()=>{const p=new T.Mesh(L3[0].P[0].geometry,pm);p.scale.setScalar(.14);p.userData=[r(.6),Math.random()*3,Math.random()*6];sc.add(p);return p});
function extra(t,m){const d=t-t0,k=calm?1:1-(1-Math.min(1,d/4))**3;
if(tree.visible)TC.forEach(c=>morph(c,k));
tree.children[1].material.opacity=n==6?Math.max(.35,1-d/18):.75+.25*Math.sin(m*3);
lc.visible=bq.visible&&!calm&&d<4;if(lc.visible){morph(LC,k);lc.material.opacity=Math.min(1,4-d)}
const grow=calm?1:Math.min(1,Math.max(.001,(d-2)/2));L3.forEach(f=>f.scale.setScalar(grow));
bow.visible=n!=4&&grow==1;
if(n==4){const h=Math.tan(Math.PI/8)*cam.position.z;bq.visible=true;bq.scale.setScalar(.28);bq.position.set(-h*cam.aspect*.86+.3,-h*.55,0);L3[1].visible=L3[2].visible=false}
fall.visible=false;petals.forEach(p=>{const[x,y,z]=p.userData;p.visible=n==6&&d>5;p.position.set(.9+x+Math.sin(m+z)*.15,1-((d*.25+y)%3),1.3);p.rotation.set(m*.7+z,m*.4,z)});
bokeh.rotation.z=Math.sin(m*.05)*.1}
(function loop(){requestAnimationFrame(loop);const t=now(),a=calm?1:Math.min(1,(t-t0)/4),e=1-(1-a)**3,m=calm?0:t,narrow=cam.aspect<.8;
cam.position.set(Math.sin(m*.15)*.3,.2,(narrow?8:6.5)+(1-e)*2);cam.lookAt(0,0,0);
tree.visible=n==1||n==6;tree.rotation.y=m*.2;tree.scale.setScalar(1);tree.position.set(n==6?-.4:0,-.1,0);
gift.visible=n==2;gift.rotation.set(.25,m*.35+.6,0);const o=bt>0?Math.min(1,(t-bt)/1.5):0;lid.position.y=.35+o*1.6;lid.rotation.z=o*.8;
bq.visible=n==3||n==4||n==6;const s=n==3?1:n==4?.35:.45;bq.scale.setScalar(s);
bq.position.set(n==4?cam.aspect*2:n==6?.9:0,n==3?0:n==4?.5:-.9,n==6?1.2:0);bq.rotation.y=Math.sin(m*.4)*.3;
const open=calm?1:Math.min(1,Math.max(0,(t-t0-.5)/5));L3.forEach((f,i)=>{f.visible=n!=6||!i;f.P.forEach((p,j)=>p.rotation.x=.04+open*(j%2?.95:.8)+Math.sin(m*1.3+j)*.025)});
const q=t-bt;spark.visible=bt>0&&q<2.5;spark.scale.setScalar(.2+q*1.4);spark.material.opacity=1-q/2.5;
snow.position.y=-(m*.25%2);snow.material.opacity=n==6?Math.max(.25,1-(t-t0)/20):.8;
fall.visible=n==6;fall.position.set(.9,-(m*.2%2),1.2);extra(t,m);R.render(sc,cam)})();
lite=on=>{R.setPixelRatio(on?1:Math.min(devicePixelRatio,2));size();[tree.children[0],snow].forEach(p=>p.geometry.setDrawRange(0,on?p.geometry.attributes.position.count/2:Infinity));bokeh.visible=!on};
}catch(e){console.warn('3D unavailable',e);document.body.classList.add('no3d')}

const jobs=[new Promise(r=>img.complete?r():img.onload=img.onerror=r),document.fonts?document.fonts.ready:0,new Promise(r=>{bgm.oncanplay=bgm.onerror=r;setTimeout(r,6000)})];
let done=0;jobs.forEach(j=>Promise.resolve(j).then(()=>$('#bar i').style.width=++done/jobs.length*100+'%'));
let ready=false;const start=()=>{if(ready)return;ready=true;$('#load').classList.remove('on');go(0)};Promise.all(jobs).then(start);setTimeout(start,8000);

let light=low;const setLite=v=>{light=v;calm=v||matchMedia('(prefers-reduced-motion:reduce)').matches;lite(v);$('#lite').textContent=v?'Full effects':'Lighter effects'};
$('#lite').onclick=()=>setLite(!light);setLite(light);
setInterval(()=>{if(!cur||cur==5||calm||document.hidden)return;const h=document.createElement('span');h.className='fh';h.textContent='♥';h.style.left=Math.random()*95+'%';document.body.append(h);setTimeout(()=>h.remove(),9000)},2500);
const petal=(a,c)=>`<path d="M40 45Q22 28 40 2Q58 28 40 45Z" fill="${c}" transform="rotate(${a} 40 45)"/>`;
const svg=`<svg class="el" viewBox="0 0 80 90">${[0,120,240].map(a=>petal(a,'#f28ab9')).join('')+[60,180,300].map(a=>petal(a,'#ffc4dd')).join('')}<path d="M40 45l-9-18M40 45l2-22M40 45l13-14" stroke="#8a3a1c" stroke-width="2" stroke-dasharray="1 0"/></svg>`;
$('#env').insertAdjacentHTML('beforeend',svg+svg);$('#env').lastChild.style.right='-8px';$('#env').lastChild.previousSibling.style.left='-8px';
const base=go;go=n=>{base(n);document.body.classList.toggle('blur',n==5);
if(n==6&&window.gsap&&!calm){const q=S[6].querySelectorAll('h1,h2,#again');gsap.killTweensOf(q);gsap.fromTo(q,{opacity:0,y:18},{opacity:1,y:0,duration:2.5,delay:3,stagger:2.5})}};
z.addEventListener('click',()=>document.body.classList.toggle('blur',z.style.display=='grid'));
$('#strip').addEventListener('click',()=>document.body.classList.add('blur'));
img.onerror=()=>img.alt='The photo could not load. Check assets/strip.jpg.';if(img.complete&&!img.naturalWidth)img.onerror();
bgm.addEventListener('error',()=>$('#play').textContent='No music file');if(bgm.error)$('#play').textContent='No music file';
