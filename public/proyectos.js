// Muro de proyectos. Para sumar uno: agregar un objeto a PROYECTOS.
// tipo: web | tablero | ia | auto | app      ir: ancla de una demo de esta página      sitio: qué web abrir
{
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const cir=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,rec=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const arte={
 pares:rep(5,i=>rec(200,128+i*30,70,22,'#bff4ea',3)+(i===3?rec(312,140+i*30,70,22,'#ffb52e',3):rec(274,128+i*30,70,22,'#58c9bd',3))),
 radar:rep(5,i=>`<circle cx="300" cy="230" r="${30+i*34}" fill="none" stroke="#ff9d8a" stroke-width="9"/>`)+cir(232,170,13,'#fff')+cir(352,150,13,'#fff')+'<path d="M300 230 420 60A208 208 0 0 1 480 130z" fill="#ff9d8a88"/>',
 lift:rep(6,i=>rec(230,20+i*52,140,6,'#9db8ff'))+rec(268,0,64,330,'#ffffff22')+rec(272,132,56,70,'#ffd166',3)+'<path d="M300 0V132" stroke="#fff" stroke-width="3"/>',
 dias:rep(28,i=>rec(178+(i%7)*31,140+(i/7|0)*42,26,34,i>8&&i<14?'#b3123f':'#fff8',4)),
 pilas:[180,112,90,68].map((h,i)=>rec(196+i*50,330-h,42,h,i?'#d9a6f5':'#ff8fc4',3)).join(''),
 cubo:'<path d="M290 110 390 160 290 210 190 160z" fill="#d6fff4"/><path d="M190 160 290 210V330L190 280z" fill="#1c7d80"/><path d="M390 160 290 210V330L390 280z" fill="#28b7ff"/>',
 tilde:cir(290,220,96,'#0e5a60')+'<path d="M244 222 278 256 340 186" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>',
 erp:rep(9,i=>rec(200+(i%3)*62,130+(i/3|0)*62,54,54,['#ffcf4a','#ff7a59','#fff','#ff7a59','#fff','#ffcf4a','#fff','#ffcf4a','#ff7a59'][i],8)),
 saldo:rep(6,i=>rec(196+i*32,i%2?210:230-i*16,24,i%2?40+i*10:i*16,i%2?'#ff9d8a':'#fff',3))+'<path d="M186 210H400" stroke="#fff" stroke-width="3"/>',
 olas:rep(4,i=>`<path d="M0 ${190+i*36}q50-${48-i*8} 100 0t100 0 100 0 100 0V330H0z" fill="${['#5f8dff','#3f6cf0','#2a50cc','#17339a'][i]}"/>`),
 lineas:'<path d="M0 300 80 236 150 262 230 170 300 200 400 90V330H0z" fill="#ffffff22"/><path d="M0 300 80 236 150 262 230 170 300 200 400 90" fill="none" stroke="#ffd24a" stroke-width="8" stroke-linejoin="round"/>'+cir(300,200,12,'#fff'),
 pan:`<g transform="rotate(-20 280 230)"><ellipse cx="280" cy="236" rx="130" ry="68" fill="#7a3410"/><ellipse cx="280" cy="226" rx="130" ry="66" fill="#c46a22"/>${[-70,-20,30].map(x=>`<path d="M${268+x} 256q0-52 38-74 4 50-38 74z" fill="#ffe3a6"/>`).join('')}</g>`,
 monte:cir(312,120,38,'#ffc45c')+'<path d="M0 270 110 170 180 230 280 130 400 250V330H0z" fill="#7a3566"/><path d="M0 310 140 240 260 300 400 240V330H0z" fill="#4f1d2c"/>',
 pulso:'<path d="M0 230H120L150 140 200 310 244 90 280 260 300 230H400" fill="none" stroke="#1c0a3c" stroke-width="16" stroke-linejoin="round"/>',
 casa:rec(150,190,80,140,'#ff7a59')+rec(230,130,96,200,'#fff')+rec(326,214,74,116,'#0c2340')+'<path d="M230 130l48-34 48 34z" fill="#ffc93d"/>'+rep(6,i=>rec(244+(i%2)*40,148+(i/2|0)*54,26,34,i===3?'#ffc93d':'#8cc4f5')),
 barras:[60,96,82,130,116,168,150,206].map((h,i)=>rec(150+i*31,330-h,24,h,i===7?'#ffd24a':'#86a3ff',3)).join(''),
 charla:rec(150,140,180,54,'#ff9fd3',26)+rec(210,206,170,54,'#fff',26)+rec(150,272,120,46,'#ff9fd3',23),
 cinta:'<path d="M150 230c0-90 110-90 140 0s140 90 140 0-110-90-140 0-140 90-140 0z" fill="none" stroke="#ffcf4a" stroke-width="26"/>'+rep(4,i=>rec(168+i*62,[178,214,250,180][i],24,32,'#fff',3)),
 turno:rec(230,110,130,240,'#1b0a11',24)+rec(240,122,110,228,'#fff',16)+rep(9,i=>rec(250+(i%3)*32,146+(i/3|0)*38,26,28,i===4?'#b3123f':'#f5b9c6',5))
};
const PROYECTOS=[
 {n:'AscenSort',tipo:['app','ia'],e:'Cliente',a:'lift',b:'#17306b',big:1,p:'Hacía falta registrar, consultar y seguir incidencias de ascensores y escaleras mecánicas en un solo lugar.',q:'Registro, historial por equipo, gráficos y reportes, con un agente de IA que asiste las auditorías.',d:'Desarrollado para RB&LCA.'},
 {n:'Fermento',tipo:['web'],e:'Demo',a:'pan',b:'#ffd047',c:'#40180a',ir:'demo-webs',sitio:'pan'},
 {n:'Portal Comunidad',tipo:['app'],e:'Implementado',a:'dias',b:'#f5b9c6',c:'#06262a',img:'/projects/portal-comunidad.png',p:'Licencias, adelantos y pedidos a Sistemas circulaban por mail, sin un estado visible.',q:'Intranet con vacaciones, adelantos, comunicados, directorio, credencial de ART y mesa de ayuda.',d:'React y Tailwind CSS.'},
 {n:'Tablero de ventas',tipo:['tablero'],e:'Demo',a:'barras',b:'#1b3fae',ir:'demo-tablero',big:1},
 {n:'Agente que atiende',tipo:['ia'],e:'Demo',a:'charla',b:'#4a1a5e',big:1,ir:'demo-ia'},
 {n:'Cordillera',tipo:['web'],e:'Demo',a:'monte',b:'#b5426a',ir:'demo-webs',sitio:'via'},
 {n:'CUBO',tipo:['app','auto'],e:'Producto propio',a:'cubo',b:'#07343a',p:'El seguimiento de deudores y cobros queda repartido entre planillas y chats.',q:'Plataforma para varias empresas a la vez: antigüedad de deuda, alertas de cobro y consultas por Telegram.',d:'Python, FastAPI y MongoDB.'},
 {n:'Radar CoopMora',tipo:['ia','auto'],e:'En uso diario',a:'radar',b:'#7d1626',big:1,p:'Revisar boletines, noticias y registros de morosidad a mano era lento y fácil de saltear.',q:'Releva fuentes públicas y el BCRA todos los días, resume con IA y manda el informe por correo.',d:'Python y Streamlit.'},
 {n:'Pulso',tipo:['web'],e:'Demo',a:'pulso',b:'#ff5a1f',c:'#1c0a3c',ir:'demo-webs',sitio:'gym'},
 {n:'App de turnos',tipo:['app'],e:'Demo',a:'turno',b:'#c98395',c:'#1b0a11',ir:'demo-app'},
 {n:'Metanoia',tipo:['app','ia'],e:'Código público',a:'erp',b:'#8f3d12',p:'La gestión de una empresa suele quedar repartida en herramientas que no se hablan.',q:'Dos prototipos abiertos: un ERP modular para varias empresas y un panel con asistentes de IA.',d:'Next.js, TypeScript, PostgreSQL y Gemini.',l:[['Ver ERP','https://github.com/varelajm10/Metanoia.v1.0.1'],['Ver panel','https://github.com/varelajm10/metanoia-app']]},
 {n:'Norte',tipo:['web'],e:'Demo',a:'casa',b:'#bfe0ff',c:'#0c2340',ir:'demo-webs',sitio:'cas'},
 {n:'Finance Intelligence',tipo:['tablero'],e:'Proyecto demostrativo',a:'lineas',b:'#123a6b',big:1,p:'Ver de un vistazo cuánto se cobra, cuánto se atrasa y dónde.',q:'Tablero web de cuentas por cobrar, con datos sintéticos.',d:'Proyecto personal, sin cliente.'},
 {n:'CUBO INSPECTA',tipo:['app','ia'],e:'Producto propio',a:'tilde',b:'#dce8e5',c:'#06262a',p:'Inspecciones repartidas entre planillas, documentos y fotos sueltas.',q:'Ordena relevamientos, hallazgos y fotos para llegar más rápido al informe.',d:'La herramienta se muestra en una charla.'},
 {n:'Facturas que se cargan solas',tipo:['auto'],e:'Demo',a:'cinta',b:'#a92716',ir:'demo-auto'},
 {n:'CashFlow Risk',tipo:['tablero'],e:'Proyecto personal',a:'olas',b:'#0d1f5c',p:'¿Qué pasa con la caja si los clientes pagan más tarde?',q:'Simulador de riesgo de liquidez sobre las cuentas por cobrar.',d:'Parte de la línea CUBO.'},
 {n:'Agente de cobranzas',tipo:['ia','auto'],e:'Código público',a:'pilas',b:'#5b2470',p:'Cientos de vencidos por mañana y ninguna prioridad clara.',q:'Puntúa de 0 a 100, redacta el aviso con IA y controla importes y fechas con reglas fijas.',d:'Prototipo funcional en Python, con 16 tests.',l:[['Ver repositorio','https://github.com/varelajm10/agente-cobranzas-ia']]},
 {n:'Conciliación bancaria',tipo:['auto'],e:'Código público',a:'pares',b:'#0b4a4f',p:'Cruzar el extracto con las facturas a mano, en cada cierre.',q:'Cinco reglas en cascada y un Excel con semáforo. En un extracto de prueba concilió automáticamente el 97,2 % del importe.',d:'Python, con 11 tests.',l:[['Ver repositorio','https://github.com/varelajm10/conciliacion-bancaria']]},
 {n:'Saldos en Odoo',tipo:['ia','tablero'],e:'Cliente',a:'saldo',b:'#8a1f12',p:'Los saldos y vencimientos vivían en Odoo, sin una lectura rápida.',q:'Tablero de cobro sobre Odoo, con un modelo de lenguaje que asiste el análisis.',d:'Hecho para SECSA.'}
];
const T={todo:'Todo',web:'Webs',tablero:'Tableros',ia:'IA',auto:'Automatización',app:'Apps'};
const svg=a=>`<svg viewBox="0 0 400 330" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${arte[a]}</svg>`;
const tiles=$('#tiles'),filt=$('#filt'),dlg=$('#dlg');
filt.innerHTML=Object.entries(T).map(([k,v],i)=>`<button data-t="${k}" aria-pressed="${!i}">${v} (${k==='todo'?PROYECTOS.length:PROYECTOS.filter(p=>p.tipo.includes(k)).length})</button>`).join('');
const ver=k=>{tiles.innerHTML=PROYECTOS.map((p,i)=>k!=='todo'&&!p.tipo.includes(k)?'':`<button class="tile ${p.big&&k==='todo'?'big':''}" data-i="${i}" style="--b:${p.b};--c:${p.c||'#fff'}">${svg(p.a)}<h3>${p.n}</h3><span class="m"><span>${p.e}</span></span></button>`).join('')};
filt.onclick=e=>{const b=e.target.closest('button');if(b){press(filt,b);ver(b.dataset.t)}};
tiles.onclick=e=>{const b=e.target.closest('.tile');if(!b)return;const p=PROYECTOS[b.dataset.i];
 if(p.ir){if(p.sitio)verSitio(p.sitio);document.getElementById(p.ir).scrollIntoView();return}
 dlg.innerHTML=`<button class="close" aria-label="Cerrar">×</button><div class="art" style="background:${p.b}">${p.img?`<img src="${p.img}" alt="Pantalla de ${p.n}">`:svg(p.a)}</div><div class="c"><h3 id="dt">${p.n}</h3><dl><div><dt>El problema</dt><dd>${p.p}</dd></div><div><dt>Qué hace</dt><dd>${p.q}</dd></div><div><dt>${p.e}</dt><dd>${p.d}</dd></div></dl><div class="act"><a class="btn" href="#contacto" data-ref>Quiero algo así</a>${(p.l||[]).map(l=>`<a class="txt" href="${l[1]}">${l[0]}</a>`).join('')}</div></div>`;dlg.showModal()};
dlg.onclick=e=>{if(e.target.closest('[data-ref]'))window.referencia(dlg.querySelector('h3').textContent);if(e.target===dlg||e.target.closest('.close')||e.target.closest('a[href^="#"]'))dlg.close()};
ver('todo');
}
