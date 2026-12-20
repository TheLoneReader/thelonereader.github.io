/* Parametric trefoil, Fibonacci-like shell and travelling waves.
   Each point keeps its identity as the surface changes. */
(()=>{
const canvas=document.getElementById('scene'),c=canvas.getContext('2d'),controls=document.querySelectorAll('[data-form]'),motion=document.getElementById('motion');
if(!c)return;
const {sin,cos,sqrt,PI}=Math, tau=2*PI;
let seed=259;
function rng(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let active=!reduce.matches, visible=true, form=0, time=0, last=0, raf=0, dx=0,dy=0,ax=0,ay=0, drag, size, width, height, dpr, light;
const forms=[1,0,0],star=[],pts=[],lines=[],clusters=innerWidth<750?52:70, count=innerWidth<750?215:286;
const glow=document.createElement('canvas'),g=glow.getContext('2d');
function knot(t){return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.47*sin(3*t)]}
function sample(u,v,r,noise,lum){
 const t=u*tau, a=v*tau+3*t+.65*sin(t*3),p=knot(t),p2=knot(t+.0001);
 let x=p2[0]-p[0],y=p2[1]-p[1],z=p2[2]-p[2],m=Math.hypot(x,y,z),n=Math.hypot(x,y);
 x/=m;y/=m;z/=m;n/=m;
 const R=r*(.69+.085*sin(t*6+1.5)),A=R*cos(a),B=R*sin(a);
 const phi=v*tau+t*.12, h=2*u-1,s=sqrt(1-h*h),sr=2.65*(1+.035*sin(7*phi+8*h)+noise*.38);
 return [p[0]-A*y/n-B*x*z/n,p[1]+A*x/n-B*y*z/n,p[2]+B*n,
 sr*s*cos(phi),sr*h,sr*s*sin(phi),
 (u-.5)*7.1,(v-.5)*4,noise,t,lum,rng()];
}
// Surface filaments, with short, irregular gaps between the strands.
for(let j=0;j<clusters;j++){
 const v=(j+rng()*.4)/clusters,r=.89+.12*sin(v*tau*8)+.07*rng(),level=.44+rng()*.56;
 const line=[];
 for(let i=0;i<count;i++){
  const u=(i+rng()*.72)/count,noise=(rng()-.5)*.065;
  const p=sample(u,v+noise*.08,r+noise,noise,level*(.42+.58*rng()));
  pts.push(p);if(!(i%3))line.push(p)
 }
 if(j%2===0)lines.push(line)
}
for(let i=0;i<(innerWidth<750?3600:6400);i++){
 const r=rng(),noise=(rng()-.42)*r*r*2.5;
 pts.push(sample(rng(),rng(),1+noise,noise,(.34+.7*rng())/(1+Math.abs(noise)*2.8)))
}
for(let i=0;i<370;i++)star.push([rng(),rng(),rng(),rng()*tau]);
const colors=['#3440c9','#425ff2','#447bff','#589afa','#83b7ff','#a2caff','#ccedff','#efffff',
'#145db5','#1f87ed','#28a8ff','#40c4fc','#65d6ff','#8cf0ff','#c6faff','#edffff',
'#3a2fbc','#4e44de','#625bfd','#897fff','#9c98ff','#b4b5ff','#dad4ff','#f2efff'];
const lightColors=colors.map((_,i)=>['#2651ce','#0162a7','#5131cc'][Math.floor(i/8)]);
function resize(){
 const b=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,1.65);
 width=b.width;height=b.height;canvas.width=width*dpr;canvas.height=height*dpr;
 glow.width=width*.4;glow.height=height*.4;
 size=Math.min(width/9.05,height/9.35);request()
}
function render(){
 light=document.documentElement.dataset.theme==='light';
 const fill=light?lightColors:colors;
 c.setTransform(dpr,0,0,dpr,0,0); c.clearRect(0,0,width,height);
 for(const [a,b,k,q] of star){
  c.fillStyle=light?'#2269ca':'#9abfff';c.globalAlpha=(.17+.26*sin(q+time*.4)**2)*k;
  c.fillRect(width*a,height*b,1.8*k,1.8*k)
 }
 const cx=width*.50,cy=height*.482;
 c.translate(cx,cy);
 const [K,S,W]=forms;
 const X=ax+.21*sin(time*.29)-.19,Y=ay+.24*sin(time*.2+.1)+.16,Z=.29+time*.058;
 const xx=cos(X),sx=sin(X),yy=cos(Y),sy=sin(Y),zz=cos(Z),sz=sin(Z);
 const scale=Math.min(1.16,Math.max(.65,size/69));
 const bins=Array.from({length:72},()=>[]);
 for(let i=0;i<pts.length;i++){
  const p=pts[i],xz=p[0]*K+p[3]*S, yz=p[1]*K+p[4]*S, z=p[2]*K+p[5]*S;
  const x=xz*zz-yz*sz,y=xz*sz+yz*zz;
  let tx=x*yy+z*sy,tz=z*yy-x*sy,ty=y*xx-tz*sx;tz=tz*xx+y*sx;
  if(W>0){
   let a=p[6],b=p[7],l=1.27*sin(1.25*a+.92*b+time*.61)+.44*cos(a*.83-1.4*b+time*.38)+p[8];
   let u=a*yy+b*sy,v=b*yy-a*sy;
   tx+=W*u;ty+=W*(l*xx+v*(.55+sx*.6)-.24*u);tz+=W*(v*xx-l*sx)
  }
  const persp=12.8/(12.8-tz*.67);
  p[12]=tx*size*persp; p[13]=ty*size*persp;
  const bright=.5+.5*cos(p[9]*6+time*1.14+p[10]*.25);
  let depth=Math.max(0,Math.min(.999,.52+tz*.158));
  let l=Math.min(.999,(.14+.63*depth+.23*bright)*p[10]+(p[11]>.965?.23:0));
  let band=tx+.52*ty+.85*cos(p[9]*3+time*.28);
  let hue=band<-.42?1:band>1.42?2:0;
  p[14]=Math.floor(l*7.95)+hue*8;
  p[15]=scale*(.58+1.36*l)*(p[11]>.982?1.88:1);
  bins[Math.floor(depth*3)*24+p[14]].push(p)
 }
 c.globalCompositeOperation=light?'source-over':'lighter'; c.lineJoin='round';
 for(let j=0;j<lines.length;j++){
  const line=lines[j];c.beginPath();let prev;
  for(let i=0;i<line.length;i++){
   const p=line[i];
   if(!prev||Math.abs(p[12]-prev[12])>size*.86||Math.abs(p[13]-prev[13])>size*.86)c.moveTo(p[12],p[13]);
   else c.lineTo(p[12],p[13]);prev=p
  }
  c.strokeStyle=light?'#295cdd':j%3?'#488aff':'#66eaff';c.lineWidth=.65;c.globalAlpha=light?.13:.36;c.stroke()
 }
 for(let k=0;k<72;k++){
  const bin=bins[k],lv=k%8;
  c.fillStyle=fill[k%24];c.globalAlpha=Math.min(1,(light?.24:.32)+.066*lv+.096*Math.floor(k/24));
  for(let i=0;i<bin.length;i++){
    const p=bin[i],sz=p[15];c.fillRect(p[12],p[13],sz,sz)
  }
 }
 c.globalAlpha=1;c.setTransform(dpr,0,0,dpr,0,0);
 if(!light){
   g.clearRect(0,0,glow.width,glow.height);g.drawImage(canvas,0,0,glow.width,glow.height);
   c.filter='blur(6px)';c.globalAlpha=.79;c.drawImage(glow,0,0,width,height);c.filter='none'
 }
 c.globalCompositeOperation='source-over';c.globalAlpha=1
}
function request(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(tick)}
function tick(now){
 raf=0;if(!visible||document.hidden)return;
 const gap=now-last;
 if(gap<31&&active){request();return}
 last=now;
 const dt=Math.min(64,gap)/1000;
 if(active)time+=dt;
 let more=false;
 forms.forEach((f,i)=>{let target=i===form?1:0,d=target-f;forms[i]=reduce.matches||Math.abs(d)<.001?target:f+d*(1-Math.exp(-6*dt));if(target!==forms[i])more=true});
 ax+=(dx-ax)*.25;ay+=(dy-ay)*.25;
 render();if(active||more||Math.abs(dx-ax)+Math.abs(dy-ay)>.001)request()
}
function setMotion(on){active=on;motion.setAttribute('aria-label',on?'Pause animation':'Play animation');motion.title=motion.getAttribute('aria-label');motion.querySelector('use').setAttribute('href',on?'#pause':'#play');request()}
motion.onclick=()=>setMotion(!active);
controls.forEach((b,i)=>b.onclick=()=>{form=i;dx=dy=0;controls.forEach(a=>a.setAttribute('aria-pressed',a===b));request()});
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,dx,dy];canvas.classList.add('grab')};
canvas.onpointermove=e=>{if(drag){dy=drag[3]+(e.clientX-drag[0])*.009;dx=drag[2]-(e.clientY-drag[1])*.009;request()}};
canvas.onlostpointercapture=()=>{drag=null;canvas.classList.remove('grab')};
new IntersectionObserver(([e])=>{visible=e.isIntersecting;request()}).observe(canvas);
new ResizeObserver(resize).observe(canvas);
new MutationObserver(request).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
document.addEventListener('visibilitychange',request);reduce.addEventListener('change',()=>setMotion(!reduce.matches));
resize();setMotion(active)
})();
