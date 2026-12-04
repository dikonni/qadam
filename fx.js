window.fx=(()=>{const q=s=>document.querySelectorAll(s),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,
D={shape:'knot',c1:'#A78BFA',c2:'#D8B4FE',text:'#35245B'},
PRE=[['Лаванда','#A78BFA','#D8B4FE','#35245B'],['Орхидея','#C084FC','#F0ABFC','#4A1D6B'],['Индиго','#818CF8','#C4B5FD','#2E2A66'],['Раушан','#F0A5D8','#FBCFE8','#5B2146'],['Жалбыз','#6FCFB8','#BBF7D0','#1F4D45']];
let cfg=Object.assign({},D,JSON.parse(localStorage.getItem('qadam_theme')||'{}')),hid=0,braf;
const apply=()=>{document.documentElement.style.setProperty('--t',cfg.text);localStorage.setItem('qadam_theme',JSON.stringify(cfg))},
col=(c,k=0)=>new THREE.Color(c).lerp(new THREE.Color('#ffffff'),k),mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.25,metalness:.15}),
geo=s=>({knot:()=>new THREE.TorusKnotGeometry(1.1,.38,160,24),ico:()=>new THREE.IcosahedronGeometry(1.4,1),torus:()=>new THREE.TorusGeometry(1.2,.5,32,80),box:()=>new THREE.BoxGeometry(1.7,1.7,1.7),octa:()=>new THREE.OctahedronGeometry(1.5)})[s]();
apply();
const T3='.grid>.card,.qc';
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest(T3);if(!c||e.pointerType=='touch'||reduce)return;const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transform=`perspective(800px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateZ(8px)`;c.style.setProperty('--gx',(x+.5)*100+'%');c.style.setProperty('--gy',(y+.5)*100+'%')});
document.addEventListener('pointerleave',e=>{if(e.target.matches&&e.target.matches(T3))e.target.style.transform=''},true);
function hero(){const el=document.getElementById('hero3d');if(!el||!window.THREE)return;const id=++hid;el.innerHTML='';const t=THREE,r=new t.WebGLRenderer({alpha:true,antialias:true}),s=new t.Scene(),w=()=>el.clientWidth||300,h=()=>el.clientHeight||300,c=new t.PerspectiveCamera(45,w()/h(),.1,50);c.position.z=7.5;
r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(w(),h());el.append(r.domElement);
s.add(new t.AmbientLight(0xffffff,.8));const d=new t.DirectionalLight(0xffffff,.9);d.position.set(3,4,5);s.add(d);const pl=new t.PointLight(cfg.c1,1.5,20);pl.position.set(-4,-2,3);s.add(pl);
const g=new t.Group();s.add(g);const main=new t.Mesh(geo(cfg.shape),mat(cfg.c1));g.add(main);
const sat=[[new t.IcosahedronGeometry(.5),col(cfg.c2),2.3,.9],[new t.OctahedronGeometry(.55),col(cfg.c1,.4),-2.4,-.8],[new t.TorusGeometry(.4,.14,16,40),col('#ffffff'),1.3,-1.9],[new t.SphereGeometry(.3,32,32),col(cfg.c2,.5),-1.7,1.9],[new t.BoxGeometry(.6,.6,.6),col(cfg.c2),-2.9,.5]].map(([ge,co,x,y],i)=>{const m=new t.Mesh(ge,mat(co));m.position.set(x,y,0);m.userData={y,i};g.add(m);return m});
let mx=0,my=0;el.onpointermove=e=>{const b=el.getBoundingClientRect();mx=(e.clientX-b.left)/b.width-.5;my=(e.clientY-b.top)/b.height-.5};
new ResizeObserver(()=>{if(id!=hid)return;r.setSize(w(),h());c.aspect=w()/h();c.updateProjectionMatrix()}).observe(el);
const t0=performance.now();(function loop(){if(id!=hid||!document.body.contains(el)){r.dispose();return}if(!reduce)requestAnimationFrame(loop);const k=(performance.now()-t0)/1000;
main.rotation.x=k*.4;main.rotation.y=k*.6;sat.forEach(m=>{const u=m.userData;m.rotation.x=k*(.5+u.i*.2);m.rotation.y=k*.7;m.position.y=u.y+Math.sin(k*1.2+u.i)*.25});
g.rotation.y+=(mx*1.3-g.rotation.y)*.05;g.rotation.x+=(my*.9-g.rotation.x)*.05;r.render(s,c)})()}
function bg(on){const o=document.getElementById('bg3d');if(!on){if(o){cancelAnimationFrame(braf);o.remove();onresize=null;onpointermove=null}return}if(o||!window.THREE)return;
const t=THREE,r=new t.WebGLRenderer({alpha:true,antialias:true}),s=new t.Scene(),c=new t.PerspectiveCamera(50,innerWidth/innerHeight,.1,60);c.position.z=12;r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.setSize(innerWidth,innerHeight);r.domElement.id='bg3d';document.body.append(r.domElement);
s.add(new t.AmbientLight(0xffffff,.85));const d=new t.DirectionalLight(0xffffff,.8);d.position.set(4,6,8);s.add(d);
const G=[()=>new t.IcosahedronGeometry(.6),()=>new t.OctahedronGeometry(.65),()=>new t.TorusGeometry(.5,.18,16,40),()=>new t.BoxGeometry(.8,.8,.8)],cs=[col(cfg.c1),col(cfg.c2),col(cfg.c1,.5),col(cfg.c2,.5)],ms=[];
for(let i=0;i<26;i++){const m=new t.Mesh(G[i%4](),mat(cs[i%4]));m.position.set((Math.random()-.5)*26,(Math.random()-.5)*14,-Math.random()*10);m.scale.setScalar(.6+Math.random()*1.2);m.userData={y:m.position.y,p:Math.random()*6,v:.2+Math.random()*.5};s.add(m);ms.push(m)}
let mx=0,my=0;onpointermove=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};onresize=()=>{r.setSize(innerWidth,innerHeight);c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix()};
const t0=performance.now();(function loop(){if(!reduce)braf=requestAnimationFrame(loop);const k=(performance.now()-t0)/1000;ms.forEach(m=>{const u=m.userData;m.rotation.x=k*u.v;m.rotation.y=k*u.v*1.3;m.position.y=u.y+Math.sin(k*u.v+u.p)*.7});c.position.x+=(mx*3-c.position.x)*.04;c.position.y+=(-my*2-c.position.y)*.04;c.lookAt(0,0,0);r.render(s,c)})()}
return{PRE,hero,bg,get cfg(){return cfg},
set(k,v){cfg[k]=v;apply();document.getElementById('hero3d')&&hero()},
preset(i){const p=PRE[i];cfg=Object.assign(cfg,{c1:p[1],c2:p[2],text:p[3]});apply()},
reset(){cfg=Object.assign({},D);apply()},
post(){q('.grid').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--n',i)));q('.stats b').forEach(b=>{const n=+b.textContent,t0=performance.now();(function f(){const k=Math.min((performance.now()-t0)/900,1);b.textContent=Math.round(n*(1-Math.pow(1-k,3)));k<1&&requestAnimationFrame(f)})()})},
confetti(){const k=['#A78BFA','#C4B5FD','#D8B4FE','#35245B','#8B5CF6'];for(let i=0;i<60;i++){const d=document.createElement('i');d.className='cf';d.style.cssText=`left:${Math.random()*100}vw;background:${k[i%5]};animation-duration:${2+Math.random()*2}s;animation-delay:${Math.random()*.6}s`;document.body.append(d);setTimeout(()=>d.remove(),5000)}}}})();
