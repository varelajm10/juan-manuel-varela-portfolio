// Navegación, demos y contacto
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const press=(box,b)=>box.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
const pesos=n=>'$ '+Math.round(n).toLocaleString('es-AR');
{ // encabezado y menú
const bar=$('.top'),menu=$('#menu'),bg=$('#burger'),secs=$$('main>section');let ly=0;
const tone=()=>{const s=secs.find(s=>{const r=s.getBoundingClientRect();return r.top<=50&&r.bottom>50});bar.classList.toggle('dark',!menu.classList.contains('on')&&!!s&&s.classList.contains('light'));bar.style.background=scrollY>120&&s&&!menu.classList.contains('on')?getComputedStyle(s).backgroundColor:'none'};
const toggle=o=>{menu.classList.toggle('on',o);bg.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';tone()};
bg.onclick=()=>toggle(!menu.classList.contains('on'));menu.onclick=e=>e.target.closest('a')&&toggle(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on')){toggle(false);bg.focus()}});
addEventListener('scroll',()=>{tone();const y=scrollY;if(Math.abs(y-ly)>6){bar.classList.toggle('away',y>ly&&y>120&&!menu.classList.contains('on'));ly=y}},{passive:true});
bar.addEventListener('focusin',()=>bar.classList.remove('away'));tone();
}

// ---------- 1. Webs ----------
const sitios={
pan:{url:'fermento.example',html:()=>`<nav><b>Fermento</b><span class="x">Panes</span><span class="x">Talleres</span><span class="cart" aria-live="polite">Tu pedido: <span id="cart">0</span></span></nav>
<div class="in"><div class="h"><div><h3>Pan con calle y corteza.</h3><p style="font-size:19px;max-width:22em">Masa madre de la casa, horno a las cinco de la mañana. Pedí hoy y pasás mañana.</p></div>
<svg viewBox="0 0 400 400" aria-hidden="true"><g class="rays" fill="#f7912b">${Array.from({length:18},(_,i)=>`<path d="M200 200 190 4h20z" transform="rotate(${i*20} 200 200)"/>`).join('')}</g><circle cx="200" cy="200" r="138" fill="#d8401f"/><g transform="rotate(-24 200 200)"><ellipse cx="200" cy="208" rx="158" ry="82" fill="#7a3410"/><ellipse cx="200" cy="196" rx="158" ry="80" fill="#c46a22"/><ellipse cx="196" cy="182" rx="136" ry="58" fill="#dd8b38"/>${[-88,-34,20,74].map(x=>`<path d="M${200+x-18} 232q-2-66 46-92 4 60-46 92z" fill="#ffe3a6"/>`).join('')}</g></svg></div>
<div class="p">${[['Hogaza de campo',6500,'Miga abierta, 1 kilo'],['Ciabatta',3200,'Para el sándwich perfecto'],['Rollo de canela',2800,'Los sábados vuelan']].map(p=>`<div><b>${p[0]}</b><span>${p[2]}</span><span>${pesos(p[1])}</span><button data-p="${p[1]}">Agregar</button></div>`).join('')}</div></div>`,
 on(el){let n=0,t=0;el.onclick=e=>{const b=e.target.closest('[data-p]');if(b){n++;t+=+b.dataset.p;el.querySelector('#cart').textContent=n+' por '+pesos(t);b.textContent='Agregado';setTimeout(()=>b.textContent='Agregar otro',900)}}}},
via:{url:'cordillera.example',html:()=>`<svg class="sky" viewBox="0 0 1200 680" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="1200" height="680" fill="var(--s1)"/><circle class="sun" cx="860" cy="210" r="74" fill="var(--sun)"/><path d="M0 420 150 300 270 380 430 210 560 340 720 180 880 350 1010 260 1200 400V680H0z" fill="var(--s2)"/><path d="M430 210 480 260 452 250 430 276 408 250 386 262zM720 180 776 239 742 230 718 262 696 230 664 236z" fill="var(--nv)"/><path d="M0 500 200 400 380 490 600 380 820 500 1000 410 1200 490V680H0z" fill="var(--s3)"/><path d="M0 600Q300 540 620 590T1200 560V680H0z" fill="var(--s4)"/></svg>
<nav><b>Cordillera</b><span class="x">Destinos</span><span class="x">Guías</span><span>Reservar</span></nav>
<div class="in"><h3>El sur cambia. Vos también.</h3><p>Viajes chicos, con guías que nacieron ahí. Elegí la estación.</p><div class="chips"><button data-e="0" aria-pressed="false">Verano</button><button data-e="1" aria-pressed="true">Otoño</button><button data-e="2" aria-pressed="false">Invierno</button></div><div class="trips"></div></div>`,
 on(el){const E=[[['#2f8fd0','#4c7fa8','#2f7a5a','#17503f','#fff2b0','#fff'],[['Siete lagos en kayak','6 días'],['Bosque de arrayanes','3 días'],['Noche en refugio','2 días']]],[['#b5426a','#7a3566','#a8431f','#4f1d2c','#ffc45c','#ffe3d0'],[['Lengas en rojo','5 días'],['Ruta de los glaciares','7 días'],['Cabalgata al filo','3 días']]],[['#1d3a66','#6f8fb8','#a9c0da','#e4eef8','#f4f8ff','#fff'],[['Raquetas y fogón','4 días'],['Travesía en trineo','3 días'],['Cielo austral','2 noches']]]];
 const set=i=>{['s1','s2','s3','s4','sun','nv'].forEach((k,j)=>el.style.setProperty('--'+k,E[i][0][j]));el.querySelector('.trips').innerHTML=E[i][1].map(t=>`<div><b>${t[0]}</b>${t[1]}</div>`).join('');el.querySelector('.trips').style.color=i===2?'#10233d':'#fff'};
 set(1);el.onclick=e=>{const b=e.target.closest('[data-e]');if(b){press(b.parentNode,b);set(+b.dataset.e)}}}},
gym:{url:'pulso.example',html:()=>`<nav><b>Pulso</b><span class="x">Clases</span><span class="x">Sedes</span><span>Primera clase gratis</span></nav><div class="mq" aria-hidden="true"><div>Movete ya. Movete ya. Movete ya. Movete ya. </div></div><div class="in"><h3>Reservá tu lugar</h3><div class="chips"><button data-g="0" aria-pressed="true">Lunes</button><button data-g="1" aria-pressed="false">Miércoles</button><button data-g="2" aria-pressed="false">Sábado</button></div><ul style="margin-top:14px"></ul></div>`,
 on(el){const C=[[['7:00','Fuerza'],['18:30','Boxeo'],['20:00','Movilidad']],[['8:00','Funcional'],['19:00','Remo'],['20:30','Yoga']],[['10:00','Boxeo en la plaza'],['11:30','Fuerza en equipo'],['13:00','Estiramiento']]],set=i=>el.querySelector('ul').innerHTML=C[i].map(c=>`<li><b>${c[0]}</b>${c[1]}<button data-r aria-pressed="false">Reservar</button></li>`).join('');set(0);
 el.onclick=e=>{const b=e.target.closest('[data-g]'),r=e.target.closest('[data-r]');if(b){press(b.parentNode,b);set(+b.dataset.g)}if(r){const o=r.getAttribute('aria-pressed')!=='true';r.setAttribute('aria-pressed',o);r.textContent=o?'Reservada':'Reservar'}}}},
cas:{url:'norte.example',html:()=>`<nav><b>norte</b><span class="x">Comprar</span><span class="x">Alquilar</span><span>Tasar mi casa</span></nav><div class="h"><div><h3>Hay una ventana con tu nombre.</h3><p style="font-size:19px">Departamentos con luz, contados sin vueltas.</p></div>
<svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="600" height="420" fill="#8cc4f5"/><circle cx="470" cy="90" r="46" fill="#fff"/><path d="M60 420V170h150v250z" fill="#ff7a59"/><path d="M210 420V90h170v330z" fill="#fff"/><path d="M380 420V220h160v200z" fill="#0c2340"/><path d="M210 90l85-50 85 50z" fill="#ffc93d"/>${[0,1,2,3].map(r=>[0,1].map(c=>`<rect x="${232+c*72}" y="${112+r*74}" width="52" height="50" fill="${r===1&&c===1?'#ffc93d':'#bfe0ff'}"/>`).join('')).join('')}${[0,1,2].map(r=>[0,1].map(c=>`<path d="M${82+c*62} ${238+r*62}v-24a21 21 0 0 1 42 0v24z" fill="#7a2413"/>`).join('')).join('')}${[0,1].map(r=>[0,1,2].map(c=>`<rect x="${400+c*44}" y="${246+r*62}" width="30" height="40" fill="${(r+c)%3===1?'#ffc93d':'#355a86'}"/>`).join('')).join('')}</svg></div>
<div class="in"><div class="chips"><button data-a="0" aria-pressed="true">Todos</button><button data-a="1" aria-pressed="false">1 ambiente</button><button data-a="2" aria-pressed="false">2 ambientes</button><button data-a="3" aria-pressed="false">3 ambientes</button></div><div class="p"></div></div>`,
 on(el){const H=[[1,'Estudio con balcón','#ff7a59'],[2,'Frente a la plaza','#ffc93d'],[3,'Último piso con parrilla','#0c2340'],[2,'Contrafrente silencioso','#8cc4f5'],[3,'PH con patio','#2f7a5a'],[1,'A metros del subte','#c9b3ff']],set=a=>el.querySelector('.p').innerHTML=H.filter(h=>!a||h[0]===a).map((h,i)=>`<div><svg viewBox="0 0 300 190" aria-hidden="true"><rect width="300" height="190" fill="${h[2]}"/><path d="M${40+i*6} 190V60h${90+h[0]*36}v130z" fill="#fff"/>${Array.from({length:h[0]*2},(_,k)=>`<rect x="${60+i*6+(k%h[0])*42}" y="${80+(k/h[0]|0)*54}" width="26" height="36" fill="${h[2]}"/>`).join('')}</svg><b>${h[1]}</b>${h[0]} ambiente${h[0]>1?'s':''}</div>`).join('');set(0);
 el.onclick=e=>{const b=e.target.closest('[data-a]');if(b){press(b.parentNode,b);set(+b.dataset.a)}}}}
};
function verSitio(k){const s=sitios[k],el=$('#site');el.removeAttribute('style');el.className='site '+k;el.innerHTML=s.html();el.scrollTop=0;$('#url').textContent=s.url;s.on(el);press($('#sites'),$(`#sites [data-s=${k}]`))}
$('#sites').onclick=e=>{const b=e.target.closest('button');if(b)verSitio(b.dataset.s)};
$('#device').onclick=e=>{const b=e.target.closest('button');if(b){press($('#device'),b);$('#browser').classList.toggle('cel',!!b.dataset.d)}};
verSitio('pan');

// ---------- 2. Tablero ----------
{
const Z=['CABA','GBA','Interior'],K=['Bebidas','Almacén','Limpieza','Frescos'],M=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
const kb=[9.2,7.4,3.6,5.1],zb=[1,1.35,.8],pul=[3.1,2.6,1.9,2.3];
const val=(y,z,k,m)=>kb[k]*zb[z]*(1+.22*Math.sin((m+[9,2,5,7][k])/12*6.283))*(1+.07*Math.sin(m*2.3+z*1.7+k+y*4))*(y?1+[.16,.09,.27][z]+[.04,.0,-.12,.1][k]+m*.006:1);
let z=-1,k=-1,n=12;const zs=()=>z<0?[0,1,2]:[z],ks=()=>k<0?[0,1,2,3]:[k];
const sum=(y,m,kk=ks())=>zs().reduce((a,i)=>a+kk.reduce((b,j)=>b+val(y,i,j,m),0),0);
const f1=v=>v.toLocaleString('es-AR',{minimumFractionDigits:1,maximumFractionDigits:1});
$('#zonas').innerHTML=['Todas',...Z].map((x,i)=>`<button data-z="${i-1}" aria-pressed="${!i}">${x}</button>`).join('');
let pts=[];
function pinta(){
 const ms=M.map((_,i)=>i).slice(12-n),A=ms.map(m=>sum(1,m)),B=ms.map(m=>sum(0,m)),ta=A.reduce((a,b)=>a+b),tb=B.reduce((a,b)=>a+b),d=(ta/tb-1)*100;
 const ped=ms.reduce((s,m)=>s+zs().reduce((a,i)=>a+ks().reduce((b,j)=>b+val(1,i,j,m)*pul[j]*2.4,0),0),0),mj=ms[A.indexOf(Math.max(...A))];
 $('#kpi').innerHTML=[[`$ ${f1(ta)} M`,'Ventas del período'],[`${d>=0?'+':''}${f1(d)} %`,'Contra el año anterior'],[Math.round(ped).toLocaleString('es-AR'),'Pedidos'],[M[mj],'Mejor mes']].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');
 const s=$('#line'),W=s.clientWidth||600,H=s.clientHeight||300,L=34,Bt=28,mx=Math.max(...A,...B),st=mx>60?20:mx>30?10:mx>12?5:mx>5?2:1,top=Math.ceil(mx/st)*st,x=i=>L+(W-L-12)*i/(ms.length-1),y=v=>10+(H-Bt-10)*(1-v/top);
 const ln=a=>a.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join('');let g='';for(let v=0;v<=top;v+=st)g+=`<path d="M${L} ${y(v)}H${W}" stroke="#d5dcef"/><text x="0" y="${y(v)+5}">${v}</text>`;
 s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=g+`<path d="${ln(A)}L${x(ms.length-1)} ${y(0)}L${x(0)} ${y(0)}Z" fill="#1b3fae" opacity=".1"/><path d="${ln(B)}" fill="none" stroke="#9aa6c4" stroke-width="2"/><path d="${ln(A)}" fill="none" stroke="#1b3fae" stroke-width="3" stroke-linejoin="round"/>`+ms.map((m,i)=>W/ms.length<38&&i%2?'':`<text x="${x(i)}" y="${H-6}" text-anchor="${i===ms.length-1?'end':i?'middle':'start'}">${M[m]}</text>`).join('')+`<g id="cur" opacity="0"><path d="M0 10V${H-Bt}" stroke="#14201f"/><circle r="6" fill="#1b3fae" stroke="#f6f8ff" stroke-width="2"/></g>`;
 pts=ms.map((m,i)=>({x:x(i),y:y(A[i]),m,a:A[i],b:B[i]}));
 const kt=K.map((_,j)=>ms.reduce((a,m)=>a+sum(1,m,[j]),0)),km=Math.max(...kt);
 if(!$('#hb').children.length)$('#hb').innerHTML=K.map((x,j)=>`<button data-k="${j}"><span>${x}</span><span><i></i></span><b></b></button>`).join('');
 $$('#hb button').forEach((b,j)=>{b.querySelector('i').style.width=kt[j]/km*100+'%';b.querySelector('b').textContent=f1(kt[j])+' M';b.classList.toggle('off',k>=0&&k!==j);b.setAttribute('aria-pressed',k===j)});
 $('#tab').innerHTML='<tr><th>Mes</th><th>Este año</th><th>Año anterior</th></tr>'+pts.map(p=>`<tr><td>${M[p.m]}</td><td>${f1(p.a)}</td><td>${f1(p.b)}</td></tr>`).join('');$('#tip').style.opacity=0}
$('#zonas').onclick=e=>{const b=e.target.closest('button');if(b){z=+b.dataset.z;press($('#zonas'),b);pinta()}};
$('#meses').onclick=e=>{const b=e.target.closest('button');if(b){n=+b.dataset.m;press($('#meses'),b);pinta()}};
$('#hb').onclick=e=>{const b=e.target.closest('button');if(b){const j=+b.dataset.k;k=k===j?-1:j;pinta()}};
const s=$('#line');s.onpointermove=e=>{const r=s.getBoundingClientRect(),px=e.clientX-r.left,p=pts.reduce((a,b)=>Math.abs(b.x-px)<Math.abs(a.x-px)?b:a),c=$('#cur'),t=$('#tip');c.setAttribute('opacity',1);c.setAttribute('transform',`translate(${p.x} 0)`);c.querySelector('circle').setAttribute('cy',p.y);t.innerHTML=`<b>${M[p.m]}</b><br>Este año ${f1(p.a)} M<br>Anterior ${f1(p.b)} M`;t.style.left=Math.min(Math.max(p.x,80),r.width-80)+'px';t.style.top=Math.max(p.y,72)+'px';t.style.opacity=1};
s.onpointerleave=()=>{$('#tip').style.opacity=0;$('#cur')?.setAttribute('opacity',0)};
const ro=new ResizeObserver(pinta);ro.observe(s);
}

// ---------- 3. Agente ----------
{
const I=[
 {re:/taladro|stock|ten[eé]s|hay |precio|cu[aá]nto|vend/,q:'¿Tenés taladros percutores?',a:['Sí, nos quedan 4 del percutor de 13 mm, a $ 118.000. También hay uno a batería por $ 164.000.','¿Te separo uno para retirar hoy?'],s:[['Entendió la intención','Consulta de stock y precio'],['Buscó en el inventario','“taladro percutor”, 2 resultados'],['Revisó sus reglas','Puede ofrecer reserva sin seña por 24 horas'],['Respondió','Con precio, stock y un próximo paso']]},
 {re:/pedido|env[ií]o|lleg|d[oó]nde/,q:'¿Dónde está mi pedido 2041?',a:['Tu pedido 2041 salió esta mañana y llega hoy entre las 15 y las 18.','Si no vas a estar, decime y lo paso para mañana.'],s:[['Entendió la intención','Seguimiento de un pedido'],['Consultó el sistema de envíos','Pedido 2041, en camino'],['Respondió','Con franja horaria y una alternativa']]},
 {re:/hora|abr|cierr|direcci|s[aá]bado/,q:'¿Abren los sábados?',a:['Sí, los sábados de 9 a 13. De lunes a viernes, de 8 a 18.'],s:[['Entendió la intención','Horario de atención'],['Leyó la ficha del comercio','Sin necesidad de consultar sistemas'],['Respondió','Corto, porque la pregunta era corta']]},
 {re:/reclam|roto|fall|devol|enoj|persona|humano|queja/,q:'Me vino una amoladora rota',a:['Uh, qué garrón. Ya le pasé tu caso a Laura con el detalle, y te escribe en un rato.','¿Me mandás una foto para adelantar el cambio?'],s:[['Entendió la intención','Reclamo, tono molesto'],['Revisó sus reglas','Los reclamos los resuelve una persona'],['Derivó la charla','Le dejó a Laura un resumen del caso'],['Respondió','Sin prometer lo que no puede decidir']]},
 {re:/separ|reserv|dale|s[ií]\b|quiero/,q:null,a:['Listo, te lo separé por 24 horas. Pasá cuando quieras con tu nombre.'],s:[['Tomó el contexto','Venían hablando de un producto'],['Creó la reserva','Vence en 24 horas'],['Avisó al mostrador','Mensaje interno enviado']]},
 {re:/hola|buen/,q:null,a:['¡Hola! Preguntame por stock, precios, pedidos u horarios.'],s:[['Entendió la intención','Saludo'],['Respondió','Contando en qué puede ayudar']]}];
const no={a:['Eso no lo sé con certeza y prefiero no inventarte. Te paso con alguien del local.'],s:[['No encontró una respuesta segura','Confianza baja'],['Revisó sus reglas','Ante la duda, no inventa'],['Derivó la charla','A una persona del equipo']]};
const box=$('#msgs'),br=$('#brain');let turno=0;const wait=ms=>new Promise(r=>setTimeout(r,calmo?0:ms));
const add=(t,c='')=>{const p=document.createElement('p');p.className=c;p.textContent=t;box.append(p);box.scrollTop=box.scrollHeight;return p};
async function decir(t){const id=++turno,m=I.find(i=>i.re.test(t.toLowerCase()))||no;box.querySelectorAll('.dots').forEach(x=>x.remove());add(t,'me');br.innerHTML='';const d=add('','dots');
 for(const [a,b] of m.s){await wait(520);if(id!==turno)return;const li=document.createElement('li');li.innerHTML=`<b>${a}</b>${b}`;br.append(li)}
 d.remove();for(const a of m.a){add(a);await wait(450);if(id!==turno)return}}
add('¡Hola! Soy el asistente de la ferretería. ¿Qué andás buscando?');
$('#sug').innerHTML=I.filter(i=>i.q).map(i=>`<button>${i.q}</button>`).join('');
$('#sug').onclick=e=>{const b=e.target.closest('button');if(b)decir(b.textContent)};
$('#say').onsubmit=e=>{e.preventDefault();const q=$('#q'),t=q.value.trim();if(t){q.value='';decir(t)}};
}

// ---------- 4. Automatización ----------
{
const F=[['Papelera Sur',184200],['Transporte Lito',92750],['Imprenta Ocho',61300,'Revisar: falta el CUIT'],['Insumos Delta',248900],['Limpieza Brisa',57480],['Energía Clara',133600],['Envases Roma',310250,'Revisar: monto repetido'],['Café Oficina',28900]];
const P=['Llega','Se lee','Se valida','Se carga'],rows=$('#rows'),run=$('#run');
const base=()=>rows.innerHTML=`<div class="ar th"><span>Proveedor</span>${P.map(p=>`<span>${p}</span>`).join('')}<span class="res">Estado</span></div>`+F.map(f=>`<div class="ar"><span>${f[0]}<small>${pesos(f[1])}</small></span>${P.map(()=>'<span class="st"><i></i></span>').join('')}<span class="res">En espera</span></div>`).join('');base();
const wait=ms=>new Promise(r=>setTimeout(r,calmo?0:ms));
run.onclick=async()=>{run.disabled=true;base();$('#sum').textContent='Trabajando…';const R=[...rows.children].slice(1);
 await Promise.all(F.map(async(f,i)=>{await wait(i*380);const st=R[i].querySelectorAll('.st'),res=R[i].querySelector('.res');for(let k=0;k<(f[2]?3:4);k++){res.textContent=['Bajando','Leyendo','Validando','Cargando'][k];if(f[2]&&k===2)R[i].classList.add('warn');st[k].classList.add('ok');await wait(430)}res.textContent=f[2]||'Cargada'}));
 const ok=F.filter(f=>!f[2]);$('#sum').textContent=`Listo: ${ok.length} facturas cargadas por ${pesos(ok.reduce((a,f)=>a+f[1],0))}, y ${F.length-ok.length} apartadas para que las mire una persona.`;run.disabled=false;run.textContent='Correr de nuevo'};
}

// ---------- 5. Turnos ----------
{
const H=['10:00','10:45','11:30','14:00','14:45','15:30','16:15','17:00','17:45'],N=['Tomás','Ramiro','Santi','Lucas','Joaco','Nico','Fede'];
const D=[];for(let d=new Date(Date.now()+864e5);D.length<5;d.setDate(d.getDate()+1))if(d.getDay())D.push(new Date(d));
const occ=D.map((_,i)=>H.map((h,j)=>(i*5+j*3)%7<3?{n:N[(i*2+j)%7]}:null));let d=0,h=-1;
const nom=(x,o)=>x.toLocaleDateString('es-AR',o);
function ver(nuevo=-1){$('#days').innerHTML=D.map((x,i)=>`<button data-i="${i}" aria-pressed="${i===d}">${nom(x,{weekday:'short'}).replace('.','')}<b>${x.getDate()}</b></button>`).join('');
 $('#hrs').innerHTML=H.map((t,j)=>`<button data-j="${j}" aria-pressed="${j===h}" ${occ[d][j]?'disabled':''}>${t}</button>`).join('');
 const b=$('#book');b.disabled=h<0;b.textContent=h<0?(nuevo<0?'Elegí una hora':'Turno confirmado'):'Reservar a las '+H[h];
 $('#agt').textContent='Agenda del '+nom(D[d],{weekday:'long',day:'numeric'});
 $('#ag').innerHTML=H.map((t,j)=>occ[d][j]?`<li class="${j===nuevo?'new':''}"><b>${t}</b><span>${occ[d][j].n}</span><span>${occ[d][j].yo?'Recién reservado':'Confirmado'}</span></li>`:'').join('')}
$('#days').onclick=e=>{const b=e.target.closest('button');if(b){d=+b.dataset.i;h=-1;ver();$(`#days [data-i="${d}"]`).focus()}};
$('#hrs').onclick=e=>{const b=e.target.closest('button');if(b){h=+b.dataset.j;ver();$(`#hrs [data-j="${h}"]`).focus()}};
$('#book').onclick=()=>{occ[d][h]={n:'Vos',yo:1};const j=h;h=-1;ver(j)};ver();
}

// ---------- Portada: la figura arma lo que el visitante elige ----------
{
const box=$('#elige'),ir=$('#heroir'),bs=[...box.children];let vuelta=0,reloj=0;
const parar=()=>{clearInterval(reloj);bs.forEach(b=>b.classList.remove('on'))};
box.onclick=e=>{const b=e.target.closest('button');if(!b)return;parar();const o=b.getAttribute('aria-pressed')!=='true';press(box,o?b:null);window.figura?.forma(o?+b.dataset.f:0);ir.href=o?'#'+b.dataset.ir:'#webs';ir.textContent=o?'Ver la demo':'Probar las demos'};
// una sola ronda de muestra, y se queda quieta
if(!calmo)reloj=setInterval(()=>{if(document.hidden||scrollY>innerHeight*.4)return;const b=bs[vuelta++];bs.forEach(x=>x.classList.toggle('on',x===b));window.figura?.forma(b?+b.dataset.f:0);if(!b)parar()},4200);
}

// ---------- Contacto ----------
{
const f=$('#cf'),t=$('#idea'),st=$('#cst'),ctx=$('#ctx'),KEY='jmv-idea',desde=Date.now();let ref='';try{t.value=sessionStorage.getItem(KEY)||''}catch{}
const temas=()=>$$('#need [aria-pressed=true]').map(b=>b.textContent[0].toLowerCase()+b.textContent.slice(1)).join(', ');
const arma=()=>{const q=temas();let m='Hola Juan Manuel, vi tu página.';if(ref)m+=' Quiero algo como '+ref+'.';if(q)m+=' Me interesa: '+q+'.';if(t.value.trim())m+=' '+t.value.trim();$('#wa').href='https://wa.me/5491130691984?text='+encodeURIComponent(m)};
window.referencia=r=>{ref=r;ctx.hidden=!r;ctx.firstElementChild.textContent=r?'Algo como '+r:'';arma()};
ctx.lastElementChild.onclick=()=>{window.referencia('');t.focus()};
$('#need').onclick=e=>{const b=e.target.closest('button');if(b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');arma()}};
$$('#need button').forEach(b=>b.type='button');
t.oninput=()=>{try{sessionStorage.setItem(KEY,t.value)}catch{}arma()};arma();
f.addEventListener('input',e=>e.target.removeAttribute('aria-invalid'));
f.onsubmit=async e=>{e.preventDefault();const n=$('#cn'),m=$('#ce'),mal=[];
 if(t.value.trim().length<10)mal.push([t,'Contame un poco más qué necesitás.']);if(!n.value.trim())mal.push([n,'Falta tu nombre.']);if(!/^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(m.value.trim()))mal.push([m,'Revisá el mail, así te puedo responder.']);
 [t,n,m].forEach(x=>x.removeAttribute('aria-invalid'));if(mal.length){mal.forEach(x=>x[0].setAttribute('aria-invalid',true));st.textContent=mal[0][1];mal[0][0].focus();return}
 const b=$('#cs');b.disabled=true;st.textContent='Enviando…';
 try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:n.value,email:m.value,subject:[ref&&'Algo como '+ref,temas()].filter(Boolean).join('. '),message:t.value,company_website:f.elements.company_website.value,form_started:desde})});const d=await r.json().catch(()=>({}));if(!r.ok||!d.ok)throw 0;
  st.textContent='Mensaje enviado. Te respondo a '+m.value.trim()+'.';f.reset();window.referencia('');$$('#need button').forEach(x=>x.setAttribute('aria-pressed',false));try{sessionStorage.removeItem(KEY)}catch{}arma()}
 catch{st.textContent='No se pudo enviar. Tu texto sigue acá: mandalo por WhatsApp con el botón de al lado.'}
 b.disabled=false};
}
// ---------- Video ----------
{
const v=$('#vdlg'),m=v.querySelector('video');$('#vid').onclick=()=>{v.showModal();m.play().catch(()=>{})};
v.onclick=e=>{if(e.target===v||e.target.closest('.close'))v.close()};v.addEventListener('close',()=>m.pause());
}

// ---------- Idioma: conserva la sección al cambiar ----------
$$('.lang a').forEach(a=>a.addEventListener('click',()=>{const s=$$('main>section[id]').filter(s=>s.getBoundingClientRect().top<innerHeight/2).pop();if(s&&s.id!=='inicio')a.href=a.getAttribute('href').split('#')[0]+'#'+s.id}));
