{
/* ---------- La figura: 600 planillas que se reordenan. WebGL2 directo, sin librerías. ---------- */
const cv=document.querySelector('#fig');
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cv.style.display='none'});
const gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true});
const calm=matchMedia('(prefers-reduced-motion:reduce)');
if(gl){
const N=600, TAU=Math.PI*2, F=14;
// azar fijo, para que la figura sea siempre la misma
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const R=Array.from({length:N},()=>[rnd(),rnd(),rnd(),rnd(),rnd(),rnd()]);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mix=(a,b,t)=>a+(b-a)*t, ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
// o = [x,y,z, rx,ry,rz, escala, color(0 papel, 1 marca)]
const forms=[
 // 0 papeles sueltos en remolino
 (i,t,o)=>{const r=R[i],y=(r[1]-.5)*5.6,k=.4+.75*(y+2.8)/5.6,d=(.35+2.7*Math.sqrt(r[0]))*k,a=r[2]*TAU+t*.5/(d+.7);
  o[0]=Math.cos(a)*d;o[1]=y+Math.sin(t*.5+r[3]*9)*.12;o[2]=Math.sin(a)*d;o[3]=r[3]*TAU+t*.22;o[4]=-a;o[5]=r[4]*TAU+t*.13;o[6]=1+r[5]*.5;o[7]=0},
 // 1 una página web: barra, portada y tres tarjetas
 (i,t,o)=>{const c=i%25,f=(i/25)|0,g=c<8?0:c<9?-1:c<17?1:c<18?-1:2;o[0]=(c-12)*.21;o[1]=(11.5-f)*.172;o[2]=f*.004+Math.sin(t*.9+c*.22+f*.15)*.05;o[3]=o[4]=o[5]=0;o[6]=.88;o[7]=0;
  if(f<2){o[7]=1}else if(f>3&&f<13&&c>12&&c<24){o[7]=2;o[2]+=.42+Math.sin(t*.8)*.08}else if(f>14&&f<23&&g>=0){o[7]=g===1?1:2;o[2]+=.2+.16*Math.sin(t*1.1+g*1.4)}},
 // 2 ciudad de barras que respiran
 (i,t,o)=>{const p=(i/20)|0,l=i%20,c=p%6,f=(p/6)|0,h=.35+2.5*(.5+.5*Math.sin(t*.7+c*.9+f*1.7+R[p][0]*3))*(.45+R[p][1]*.55);o[0]=(c-2.5)*.8;o[1]=-1.35+l/19*h;o[2]=(f-2)*.84;o[3]=-Math.PI/2;o[4]=o[5]=0;o[6]=2.25;o[7]=ss(1.25,1.9,h)},
 // 3 mente: esfera con pulsos
 (i,t,o)=>{const y=1-2*(i+.5)/N,q=Math.sqrt(1-y*y),a=i*2.39996,x=Math.cos(a)*q,z=Math.sin(a)*q,d=Math.acos(clamp(x*.5+y*.6+z*.62,-1,1)),w=(t*.55)%1.5*2.6,k=Math.exp(-((d-w)**2)*14),e=2.02+k*.42+Math.sin(a*3+t)*.035;o[0]=x*e;o[1]=y*e;o[2]=z*e;o[3]=-Math.asin(y);o[4]=Math.atan2(x,z);o[5]=0;o[6]=1.02+k*.35;o[7]=k},
 // 4 cinta infinita: entra papel, sale resuelto
 (i,t,o)=>{const n=i%4,u=(((i>>2)+.5*(n&1))/150+t*.018)%1*TAU,x=2.75*Math.sin(u),dx=2.75*Math.cos(u),dy=2.5*Math.cos(2*u),p=Math.atan2(dy,dx);o[0]=x;o[1]=1.25*Math.sin(2*u);o[2]=.75*Math.cos(u)+(n-1.5)*.27;o[3]=Math.atan2(-Math.cos(p),-Math.sin(p));o[4]=Math.PI/2;o[5]=0;o[6]=1.06;o[7]=ss(-.25,.25,x)},
 // 5 agenda; cinco días seguidos marcados
 (i,t,o)=>{const d=i%35,l=(i/35)|0,c=d%7,f=(d/7)|0,on=f===2&&c<5;
  o[0]=(c-3)*.72;o[1]=(2-f)*.92;o[2]=l*.017+Math.sin(t*.8+c*.55+f*.4)*.06+(on?.42:0);o[3]=o[4]=0;o[5]=0;o[6]=2.45;o[7]=on?1:0},
 // 6 cubo
 (i,t,o)=>{const f=(i/100)|0,q=i%100,u=(q%10-4.5)*.3,v=((q/10|0)-4.5)*.3,h=1.52+Math.max(0,Math.sin(t*.6+f*1.05+R[i][0]*.6))**6*.1;o[3]=o[4]=o[5]=0;o[6]=1.12;o[7]=0;
  if(f<4){const a=f*Math.PI/2;o[0]=Math.cos(a)*u+Math.sin(a)*h;o[2]=-Math.sin(a)*u+Math.cos(a)*h;o[1]=v;o[4]=a}else{const s=f===4?1:-1;o[0]=u;o[1]=s*h;o[2]=v;o[3]=-s*Math.PI/2}},
 // 7 la resma: todo en su lugar
 (i,t,o)=>{const r=R[i];o[0]=(r[0]-.5)*.03;o[1]=-1.35+i*.0045;o[2]=(r[1]-.5)*.03;o[3]=-Math.PI/2;o[4]=0;o[5]=(r[2]-.5)*.03;o[6]=7;o[7]=0},
 // 8 registros que se emparejan; los dudosos quedan aparte
 (i,t,o)=>{const p=i>>1,s=i&1,c=p%20,f=(p/20)|0,out=p%37===11,r=R[i];
  o[0]=(c-9.5)*.27+(s-.5)*.05;o[1]=(7-f)*.35-(s-.5)*.05;o[2]=s*.07;o[3]=o[4]=o[5]=0;o[6]=1;o[7]=0;
  if(out){o[2]+=1+r[0]*.9+s*.25;o[0]+=(s-.5)*.45;o[3]=Math.sin(t*.7+r[1]*6)*.4;o[4]=(s-.5)*.9;o[5]=Math.sin(t*.5+r[2]*6)*.4;o[6]=1.5;o[7]=1}}
];
// inclinación, giro base, giro continuo y vaivén de cada figura
const pose=[[.12,0,.05,0],[.1,-.42,0,.16],[.52,.6,.05,0],[.1,.3,.12,0],[.5,-.08,0,.16],[.08,.45,0,.12],[.5,.6,.16,0],[.48,.65,0,.25],[.08,-.42,0,.14]];
// luces: principal, contraluz
const lights=[['#bff4ea','#ff6f91'],['#fff6dc','#ff9d2e'],['#e3ecff','#4f7bff'],['#ffe3f6','#a05cff'],['#ffe6d6','#ff5a3c'],['#fff0ee','#ff6f91'],['#d6fff4','#28b7ff'],['#f2fff8','#35d0c0'],['#d3e2da','#0f7f69']];
const fit=[.86,.86,.86,1,.84,.84,.86,.9,.84];
const deep=['#06262a','#b98313','#1b3fae','#4a1a5e','#8a1f12','#c9788c','#07343a','#0b4a4f','#2f8271'];
const marks=['#ffffff','#c9301c','#ffd24a','#ff7ac0','#ffcf4a','#b3123f','#ffffff','#ffffff','#ff8a1f'];
const marks2=['#ffffff','#0e5a60','#ffffff','#ffffff','#ffffff','#ffffff','#ffffff','#ffffff','#ffffff'];
const rgb=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)/255);
const L=lights.map(p=>p.map(rgb)),D=deep.map(rgb),M=marks.map(rgb),M2=marks2.map(rgb);

const vs=`#version 300 es
in vec2 p;in vec3 ip;in vec4 iq;in vec3 im;
uniform mat3 G;uniform vec3 O;uniform float S,A,W;
out vec3 vn,vp;out vec2 uv;flat out vec2 k;
vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){float c=im.z*W;vec3 l=vec3(p.x*.24,p.y*.32,c*(p.y*p.y-.08)*.32+c*.25*p.x*p.y*.3);
vec3 n=normalize(vec3(-c*.3*p.y,-2.*c*p.y,1.));
vec3 w=G*(ip+rot(iq,l*im.x))*S+O;vn=G*rot(iq,n);vp=w;uv=p+.5;k=im.yz;
float z=9.-w.z;gl_Position=vec4(w.x*3.1716/A,w.y*3.1716,(z*1.0513-1.0256),z);}`;
const fs=`#version 300 es
precision highp float;in vec3 vn,vp;in vec2 uv;flat in vec2 k;uniform vec3 la,lb,bg,mk,m2;out vec4 o;
float h(float x){return fract(sin(x*91.7)*437.5);}
void main(){vec3 n=normalize(vn);vec3 v=normalize(vec3(0,0,9)-vp);if(dot(n,v)<0.)n=-n;
vec3 b=k.x<=1.?mix(vec3(.93,.95,.92),mk,k.x):mix(mk,m2,k.x-1.);
float r=uv.y*11.,f=fract(r),id=floor(r),aa=fwidth(r)+1e-4;
float ln=smoothstep(.34-aa,.34+aa,f)*(1.-smoothstep(.62-aa,.62+aa,f));
float cx=uv.x*3.,ci=floor(cx),cf=fract(cx);
float cell=step(.12,cf)*step(cf,.4+.45*h(id*3.1+ci+k.y*50.))*step(.5,id)*step(id,9.5);
float vis=1.-smoothstep(.25,.7,aa);b*=1.-ln*cell*.42*vis-.13*(1.-vis);
float a=max(dot(n,normalize(vec3(-.45,.75,.6))),0.),c=max(dot(n,normalize(vec3(.9,-.25,.15))),0.);
float rim=pow(1.-max(dot(n,v),0.),3.);
vec3 x=mix(b*(bg*.75+.09+la*a*.95+lb*c*.75)+lb*rim*.35,b*(.6+.5*a+.15*c),min(k.x,1.));
float fog=smoothstep(1.2,-3.4,vp.z);x=mix(x,bg*.9,fog*.72);o=vec4(x,1);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
const U={};for(const n of['G','O','S','A','W','la','lb','bg','mk','m2'])U[n]=gl.getUniformLocation(pr,n);
const strip=[];for(let j=0;j<=8;j++)strip.push(-.5,j/8-.5,.5,j/8-.5);
const at=(n,s,st,of,dv)=>{const l=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,st,of);gl.vertexAttribDivisor(l,dv)};
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(strip),gl.STATIC_DRAW);at('p',2,0,0,0);
const data=new Float32Array(N*10),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);
at('ip',3,40,0,1);at('iq',4,40,12,1);at('im',3,40,28,1);
gl.enable(gl.DEPTH_TEST);

let vw,vh,dpr;const size=()=>{vw=innerWidth;vh=innerHeight;dpr=Math.min(devicePixelRatio||1,1.75);cv.width=vw*dpr;cv.height=vh*dpr;gl.viewport(0,0,cv.width,cv.height)};
addEventListener('resize',()=>{size();kick()});size();
const stops=[...document.querySelectorAll('[data-x]')].map(el=>({el,f:+el.dataset.f,x:+el.dataset.x,a:+(el.dataset.a??1)}));
const quat=(x,y,z,q)=>{const a=Math.cos(x/2),b=Math.sin(x/2),c=Math.cos(y/2),d=Math.sin(y/2),e=Math.cos(z/2),f=Math.sin(z/2);// Y·X·Z
 q[0]=b*c*e+a*d*f;q[1]=a*d*e-b*c*f;q[2]=a*c*f-b*d*e;q[3]=a*c*e+b*d*f};
const A=new Float64Array(8),B=new Float64Array(8),qa=[0,0,0,1],qb=[0,0,0,1],m3=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
let mx=0,my=0,px=0,py=0,cur=null,raf=0,last=0,T=0;
addEventListener('pointermove',e=>{mx=e.clientX/vw-.5;my=e.clientY/vh-.5},{passive:true});

// posición del scroll como número continuo: 2.4 = 40 % del camino entre la parada 2 y la 3
function where(){const mid=vh/2;let i=0,r=stops.map(s=>s.el.getBoundingClientRect());
 // cada parada se sostiene dentro de su sección y cambia cerca del borde
 for(i=0;i<r.length-1;i++){const e=r[i].bottom;if(mid<e+vh*.3)return i+ss(-vh*.3,vh*.3,mid-e)}
 return r.length-1}
// En la portada la figura se puede cambiar: window.figura.forma(n)
const H={de:0,a:0,t:1,sig:null};
window.figura={forma(f){if(H.t<1){H.sig=f;return}if(f===H.a)return;H.de=H.a;H.a=f;H.t=0;kick()}};
let dt=0;
function draw(){
 const goal=where();cur=cur===null||calm.matches||Math.abs(goal-cur)>2.5?goal:cur+(goal-cur)*.14;if(Math.abs(goal-cur)<.0005)cur=goal;
 const i0=Math.min(Math.floor(cur),stops.length-1),i1=Math.min(i0+1,stops.length-1);let t=cur-i0,a=stops[i0],b=stops[i1];const hero=i0===0;
 if(hero){if(calm.matches)H.t=1;if(t<.002&&H.t<1){H.t=Math.min(1,H.t+dt/1.7);a={...stops[0],f:H.de};b={...stops[0],f:H.a};t=ss(0,1,H.t);if(H.t===1&&H.sig!==null){const f=H.sig;H.sig=null;window.figura.forma(f)}}else{H.t=1;a={...stops[0],f:H.a}}}
 const fondo=(s)=>hero&&s.el===stops[0].el?0:s.f;
 const al=mix(a.a,b.a,t);let op=ss(.15,.95,al);if(vw<=760){const e=stops[Math.round(cur)].el.querySelector('h1,h2');if(e)op*=mix(.14,1,ss(.14,.4,e.getBoundingClientRect().top/vh))}cv.style.opacity=op;if(al<.15)return goal!==cur;
 px+=(mx-px)*.06;py+=(my-py)*.06;
 const same=a.f===b.f,fa=forms[a.f],fb=forms[b.f];
 for(let i=0;i<N;i++){fa(i,T,A);quat(A[3],A[4],A[5],qa);let e=0;
  if(t>0&&!same){fb(i,T,B);quat(B[3],B[4],B[5],qb);e=ss(0,1,t*1.7-R[i][5]*.7)}
  const o=i*10,r=R[i],w=e?Math.sin(e*Math.PI):0;
  if(e){const s=qa[0]*qb[0]+qa[1]*qb[1]+qa[2]*qb[2]+qa[3]*qb[3]<0?-1:1;let l=0;for(let k=0;k<4;k++){qa[k]=mix(qa[k],qb[k]*s,e);qa[k]+=(r[k]-.5)*w*.9;l+=qa[k]*qa[k]}l=1/Math.sqrt(l||1);for(let k=0;k<4;k++)qa[k]*=l;for(const k of[0,1,2,6,7])A[k]=mix(A[k],B[k],e)}
  data[o]=A[0]+(r[0]-.5)*w*2.2;data[o+1]=A[1]+(r[1]-.5)*w*1.8;data[o+2]=A[2]+(r[2]-.5)*w*2.2;
  data[o+3]=qa[0];data[o+4]=qa[1];data[o+5]=qa[2];data[o+6]=qa[3];data[o+7]=A[6];data[o+8]=A[7];data[o+9]=(r[3]-.5)*2}
 gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferSubData(gl.ARRAY_BUFFER,0,data);
 const pa=pose[a.f],pb=pose[b.f],ang=p=>p[1]+(p[2]*T)%TAU+Math.sin(T*.35)*p[3];
 const rx=mix(pa[0],pb[0],t)+py*.22,ry=mix(ang(pa),ang(pb),t)+px*.4;
 const cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry);
 gl.uniformMatrix3fv(U.G,false,[cy,sx*sy,-cx*sy,0,cx,sx,sy,-sx*cy,cx*cy]);
 const asp=vw/vh,phone=vw<=760,hh=2.838,hw=hh*asp;
 const S=phone?Math.min(.5,hw/2.9):Math.min(.92,hw/5.2);
 gl.uniform3f(U.O,phone?0:mix(a.x,b.x,t)*hw,phone?hh*.44:0,0);gl.uniform1f(U.S,S*mix(fit[a.f],fit[b.f],t)*(phone?mix(a.f?1:.8,b.f?1:.8,t):hero?mix(.9,b.el===stops[0].el?.9:1,t):1));gl.uniform1f(U.A,asp);
 const loose=f=>f===0?1:f===7||f===2?0:.12;gl.uniform1f(U.W,mix(loose(a.f),loose(b.f),t)+(same?0:Math.sin(t*Math.PI)*.6));
 gl.uniform3fv(U.la,m3(L[a.f][0],L[b.f][0],t));gl.uniform3fv(U.lb,m3(L[a.f][1],L[b.f][1],t));gl.uniform3fv(U.bg,m3(D[fondo(a)],D[fondo(b)],t));gl.uniform3fv(U.m2,m3(M2[a.f],M2[b.f],t));gl.uniform3fv(U.mk,m3(M[a.f],M[b.f],t));
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,18,N);return true}
function loop(n){raf=0;const d=Math.min(.05,(n-last)/1000);last=n;dt=d;if(!calm.matches)T+=d;const go=draw();if(go&&!calm.matches&&!document.hidden&&!window.__hold)kick()}
function kick(){if(!raf&&!window.__hold)raf=requestAnimationFrame(loop)}
for(const e of['scroll','visibilitychange'])addEventListener(e,kick,{passive:true});document.addEventListener('toggle',kick,true);
window.__shot=t=>{T=t;cur=null;draw()};
T=F;kick();
}
}
