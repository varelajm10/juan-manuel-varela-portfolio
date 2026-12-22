// Ordenar planillas: lee CSV o Excel en el navegador, unifica, limpia y resume.
// No envía nada: todo el cálculo ocurre en la máquina de quien la usa.
{
const EN=document.documentElement.lang==='en',t=(es,en)=>EN?en:es,L=EN?'en-US':'es-AR';
const q=s=>document.querySelector(s),el=(n,txt,c)=>{const e=document.createElement(n);if(txt!=null)e.textContent=txt;if(c)e.className=c;return e};
const fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s_.-]+/g,' ').trim();
const num=(v,d=0)=>v.toLocaleString(L,{maximumFractionDigits:d});
const MAXB=8e6,MAXR=60000;

// ----- lectura -----
function csv(s){
 s=s.replace(/^\uFEFF/,'');const head=s.split(/\r?\n/,5).join('\n'),sep=[';','\t','|',','].map(c=>[c,head.split(c).length]).sort((a,b)=>b[1]-a[1])[0][0];
 const R=[];let r=[],c='',k=false;
 for(let i=0;i<s.length;i++){const x=s[i];if(k){if(x==='"'){if(s[i+1]==='"'){c+='"';i++}else k=false}else c+=x}else if(x==='"'&&!c.trim()){k=true;c=''}else if(x===sep){r.push(c);c=''}else if(x==='\n'){r.push(c);R.push(r);r=[];c=''}else if(x!=='\r')c+=x}
 if(c||r.length){r.push(c);R.push(r)}return R}
const texto=async f=>{const b=await f.arrayBuffer();try{return new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{return new TextDecoder('windows-1252').decode(b)}};
let lib;const excel=()=>lib||(lib=new Promise((ok,no)=>{const s=el('script');s.src='/vendor/read-excel-file.min.js';s.onload=()=>ok(window.readXlsxFile);s.onerror=()=>{lib=null;no(Error('lib'))};document.head.append(s)}));
const iso=d=>d.toISOString().slice(0,10);
async function leer(f){if(f.size>MAXB)throw Error('peso');
 if(/\.xlsx$/i.test(f.name)){const rx=await excel(),R=await rx(f);return R.map(r=>r.map(c=>c==null?'':c instanceof Date?iso(c):typeof c==='number'?{n:c}:String(c)))}
 if(/\.(csv|tsv|txt)$/i.test(f.name))return csv(await texto(f));throw Error('tipo')}

// ----- limpieza -----
const NUMRE=/^\(?-?\s*(?:US|AR|U)?[$€£]?\s*-?\d[\d.,\s]*\)?$/i;
function aNum(v){if(v&&typeof v==='object')return v.n;let s=String(v).trim();if(!NUMRE.test(s))return null;const neg=/^\(|-/.test(s);s=s.replace(/[^\d.,]/g,'');
 const p=s.lastIndexOf('.'),c=s.lastIndexOf(',');let dec='';
 if(p>=0&&c>=0)dec=p>c?'.':',';else{const x=p>=0?'.':c>=0?',':'';if(x){const n=s.split(x).length-1,tail=s.length-s.lastIndexOf(x)-1;if(n===1&&(tail!==3||x===(EN?'.':',')))dec=x}}
 if(dec){const i=s.lastIndexOf(dec);s=s.slice(0,i).replace(/[.,]/g,'')+'.'+s.slice(i+1)}else s=s.replace(/[.,]/g,'');const n=parseFloat(s);return isFinite(n)?(neg?-n:n):null}
function aFecha(v){if(typeof v==='object')return null;const s=String(v).trim();let m=s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[T ].*)?$/),y,a,b;
 if(m)[,y,a,b]=m.map(Number);else{m=s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4}|\d{2})(?:\s.*)?$/);if(!m)return null;let[,d,e,z]=m.map(Number);y=z<100?2000+z:z;[a,b]=EN?[d,e]:[e,d];if(a>12)[a,b]=[b,a]}
 if(a<1||a>12||b<1||b>new Date(y,a,0).getDate())return null;return `${y}-${String(a).padStart(2,'0')}-${String(b).padStart(2,'0')}`}
const ALIAS={fecha:['fecha','date','fecha venta','dia','day','sale date'],sucursal:['sucursal','local','tienda','branch','store','shop'],producto:['producto','articulo','item','product'],importe:['importe','monto','total','amount','precio final','sale total']};
const canon=h=>{const f=fold(h);for(const k in ALIAS)if(ALIAS[k].includes(f))return k;return f};
const IDRE=/\b(id|cod|codigo|code|cuit|cuil|dni|tel|telefono|phone|cel|zip|postal|nro|numero|number|factura|invoice|orden|order|pedido|sku|legajo|cuenta|account)\b/;

function ordenar(tablas,quitar){
 const cols=[],idx=new Map(),filas=[];let leidas=0,vacias=0,arreglos=0;const varias=tablas.length>1;
 for(const T of tablas){let h=T.findIndex(r=>r.filter(c=>c!==''&&c!=null&&String(c.n??c).trim()).length>1);if(h<0)continue;
  const usados=new Set(),mapa=T[h].map((c,j)=>{const nom=String(c&&c.n!=null?c.n:c||'').trim()||t('Columna ','Column ')+(j+1);let k=varias?canon(nom):fold(nom);while(usados.has(k))k+=' 2';usados.add(k);if(!idx.has(k)){idx.set(k,cols.length);cols.push({nom:nom.replace(/[_\s]+/g,' ').replace(/^./,x=>x.toUpperCase()),k})}return idx.get(k)});
  for(const r of T.slice(h+1)){leidas++;if(leidas>MAXR)throw Error('filas');if(!r.some(c=>c&&(c.n!=null||String(c).trim()))){vacias++;continue}const o=[];r.forEach((c,j)=>{if(mapa[j]!=null)o[mapa[j]]=c});filas.push(o)}}
 if(!filas.length)throw Error('vacio');
 let huecos=0;cols.forEach((c,j)=>{const vs=filas.map(f=>f[j]).filter(v=>v!=null&&v!==''&&(typeof v==='object'||v.trim()));c.n=vs.length;huecos+=filas.length-vs.length;
  const id=IDRE.test(fold(c.nom))||vs.some(v=>typeof v==='string'&&/^0\d+$/.test(v.trim()));
  const nf=vs.filter(v=>aFecha(v)).length,nn=id?0:vs.filter(v=>aNum(v)!=null).length;c.tipo=vs.length&&nf/vs.length>=.8?'fecha':vs.length&&nn/vs.length>=.8?'num':'txt';
  if(c.tipo==='txt'){const g=new Map();for(const v of vs){const s=String(v.n??v).replace(/\s+/g,' ').trim(),k=fold(s);if(!g.has(k))g.set(k,new Map());const m=g.get(k);m.set(s,(m.get(s)||0)+1)}
   c.voz=new Map([...g].map(([k,m])=>[k,[...m].sort((a,b)=>puntaje(b[0])-puntaje(a[0])||b[1]-a[1])[0][0]]));if(id)c.voz=null}});
 const vistos=new Set(),out=[];let rep=0;
 for(const f of filas){const r=cols.map((c,j)=>{const v=f[j];if(v==null||v==='')return '';if(c.tipo==='num'){const n=aNum(v);if(n==null)return String(v).trim();if(typeof v==='string'&&v.trim()!==String(n))arreglos++;return n}
   if(c.tipo==='fecha'){const d=aFecha(v);if(d&&d!==String(v).trim())arreglos++;return d||String(v.n??v).trim()}
   const s=String(v.n??v).replace(/\s+/g,' ').trim(),z=c.voz?c.voz.get(fold(s))??s:s;if(z!==String(v.n??v))arreglos++;return z});
  const k=JSON.stringify(r);if(vistos.has(k)){rep++;if(quitar)continue}vistos.add(k);out.push(r)}
 return{cols,out,leidas,vacias,rep,arreglos,huecos}}
const puntaje=s=>(/[áéíóúñ]/i.test(s)?2:0)+(/^\p{Lu}/u.test(s)&&(s!==s.toUpperCase()||s.length<5)?1:0);

// ----- ejemplo: cinco archivos con formatos distintos -----
const S=EN?['North','Center','South','Online']:['Córdoba','Rosario','Neuquén','Online'],P=EN?['Chair','Desk','Lamp','Shelf']:['Silla','Escritorio','Lámpara','Estante'],PR=[48500,132000,27900,64300];
const base=Array.from({length:44},(_,i)=>({d:[2026,10+(i*7%2),1+(i*11)%28],s:S[(i*3+(i>>2))%4],p:P[(i*5+(i>>3))%4],m:PR[(i*5+(i>>3))%4]*(1+i%3)/(EN?100:1)}));
const p2=n=>String(n).padStart(2,'0'),bare=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const dm=(d,s)=>EN?[p2(d[1]),p2(d[2])].join(s):[p2(d[2]),p2(d[1])].join(s);
const fmt=(n,m)=>EN?n.toLocaleString('en-US',{minimumFractionDigits:2}):m?n.toLocaleString('es-AR',{minimumFractionDigits:2}):String(n);
const parte=k=>base.filter((_,i)=>i%5===k);
const EJ=[
 [t('ventas_norte.csv','sales_north.csv'),[t('Fecha;Sucursal;Producto;Importe','Date;Branch;Product;Amount'),...parte(0).map(r=>[dm(r.d,'/')+'/'+r.d[0],r.s,r.p,fmt(r.m,1)].join(';'))]],
 [t('Ventas SUR (2).csv','Sales SOUTH (2).csv'),[t('dia,local,articulo,monto','day,store,item,total'),...parte(1).map((r,i)=>[r.d[0]+'-'+p2(r.d[1])+'-'+p2(r.d[2]),bare(r.s).toUpperCase(),r.p.toLowerCase(),r.m].join(',')+(i===3?'\n,,,':''))]],
 [t('sucursal centro.csv','downtown store.csv'),[t('FECHA|TIENDA|ITEM|TOTAL','DATE|SHOP|ITEM|TOTAL'),...[...parte(2),...parte(0).slice(0,3)].map(r=>[dm(r.d,'-')+'-'+String(r.d[0]).slice(2),'  '+bare(r.s).toLowerCase()+' ',r.p,'$ '+fmt(r.m,1)].join('|'))]],
 [t('exportado_online.csv','online_export.csv'),['date;store;product;amount',...parte(3).map(r=>[r.d[0]+'-'+p2(r.d[1])+'-'+p2(r.d[2]),r.s,bare(r.p).toUpperCase(),r.m].join(';'))]],
 [t('noviembre FINAL final.csv','november FINAL final.csv'),[t('Fecha;Sucursal;Producto;Importe','Date;Branch;Product;Amount'),...[...parte(4),...parte(3).slice(2,6)].map((r,i)=>[dm(r.d,'/')+'/'+r.d[0],r.s+(i%2?' ':''),i%3?r.p:bare(r.p).toLowerCase(),fmt(r.m,1)].join(';'))]]
].map(([n,l])=>({n,txt:l.join('\n')}));

// ----- pantalla -----
let archivos=EJ.map(e=>({n:e.n,txt:e.txt,R:csv(e.txt)})),sel=0,ult=null;
const lista=q('#df'),crudo=q('#draw'),sal=q('#dout'),est=q('#dst'),btn=q('#dgo'),chk=q('#ddup'),inp=q('#dfile');
const celda=c=>c==null?'':c.n!=null?String(c.n):String(c);
function entrada(){lista.replaceChildren(...archivos.map((a,i)=>{const b=el('button',a.n);b.type='button';b.setAttribute('aria-pressed',i===sel);b.onclick=()=>{sel=i;entrada();lista.children[i].focus()};return b}));
 const a=archivos[sel];crudo.textContent=(a.txt??a.R.slice(0,40).map(r=>r.map(celda).join('  |  ')).join('\n')).split('\n').slice(0,40).join('\n')}
function vacio(){sal.replaceChildren(el('p',t('Acá va a aparecer una sola planilla, limpia y con su resumen.','A single clean sheet with its summary will show up here.'),'dvac'))}
const MSG={peso:t('Ese archivo pesa más de 8 MB. Probá con uno más chico.','That file is over 8 MB. Try a smaller one.'),tipo:t('Puedo leer CSV y Excel (.xlsx). Guardalo en uno de esos formatos y probá de nuevo.','I can read CSV and Excel (.xlsx). Save it in one of those formats and try again.'),filas:t('Son más de 60.000 filas. Para ese tamaño conviene otra herramienta: escribime.','That is over 60,000 rows. A file that size needs another tool: write to me.'),vacio:t('No encontré filas con datos. Fijate que la primera hoja tenga una tabla.','I found no rows with data. Check that the first sheet has a table.')};
function correr(){try{ult=ordenar(archivos.map(a=>a.R),chk.checked);pinta(ult)}catch(e){vacio();est.textContent=MSG[e.message]||t('No pude leer ese archivo. Probá guardarlo como CSV.','I could not read that file. Try saving it as CSV.')}}
function pinta(r){
 const K=[[r.leidas,t('filas leídas','rows read')],[r.rep,t('filas repetidas','repeated rows')],[r.arreglos,t('datos corregidos','values fixed')],[r.out.length,t('filas limpias','clean rows')]];
 const kp=el('div',null,'dk');K.forEach(([n,x])=>{const d=el('div');d.append(el('b',num(n)),el('span',x));kp.append(d)});sal.replaceChildren(kp);
 const nums=r.cols.map((c,j)=>({...c,j})).filter(c=>c.tipo==='num'),pref=/total|importe|monto|venta|amount|sale|precio|price|cobr|saldo/;const cn=nums.find(c=>pref.test(fold(c.nom)))||nums[0];
 const cats=r.cols.map((c,j)=>({...c,j,u:c.tipo==='txt'?new Set(r.out.map(f=>f[j]).filter(Boolean)).size:0})).filter(c=>c.u>1&&c.u<=Math.max(12,r.out.length*.3)).sort((a,b)=>(a.u>12)-(b.u>12)||a.j-b.j);const cc=cats[0];
 if(cc){const m=new Map();r.out.forEach(f=>{const k=f[cc.j]||t('(vacío)','(empty)');m.set(k,(m.get(k)||0)+(cn?(typeof f[cn.j]==='number'?f[cn.j]:0):1))});const B=[...m].sort((a,b)=>b[1]-a[1]).slice(0,6),mx=Math.max(...B.map(b=>Math.abs(b[1])),1);
  sal.append(el('h3',cn?`${cn.nom} ${t('por','by')} ${cc.nom.toLowerCase()}`:`${t('Filas por','Rows by')} ${cc.nom.toLowerCase()}`));const bb=el('div',null,'db');B.forEach(([k,v])=>{const d=el('div'),b=el('span'),i=el('i');i.style.width=Math.max(0,v)/mx*100+'%';b.append(i);d.append(el('span',k),b,el('b',num(v,2)));bb.append(d)});sal.append(bb)}
 const w=el('div',null,'dt'),T=el('table'),h=el('tr');w.tabIndex=0;w.setAttribute('role','region');w.setAttribute('aria-label',t('Planilla limpia','Clean sheet'));r.cols.slice(0,12).forEach(c=>h.append(el('th',c.nom)));T.append(h);r.out.slice(0,30).forEach(f=>{const tr=el('tr');f.slice(0,12).forEach((v,j)=>tr.append(el('td',typeof v==='number'?num(v,2):v,typeof v==='number'?'n':'')));T.append(tr)});w.append(T);sal.append(w);
 const a=el('button',t('Descargar planilla limpia','Download clean sheet'),'btn');a.type='button';a.onclick=baja;sal.append(a);
 est.textContent=t(`Listo. ${archivos.length>1?archivos.length+' archivos quedaron en una sola planilla':'Tu planilla quedó ordenada'}${r.vacias?`. Dejé afuera ${num(r.vacias)} ${r.vacias>1?'filas vacías':'fila vacía'}`:''}${r.huecos?`. Hay ${num(r.huecos)} celdas vacías: no las inventé, quedaron vacías`:''}.`,`Done. ${archivos.length>1?archivos.length+' files became a single sheet':'Your sheet is in order'}${r.vacias?`. I left out ${num(r.vacias)} empty ${r.vacias>1?'rows':'row'}`:''}${r.huecos?`. There are ${num(r.huecos)} empty cells: I left them empty instead of guessing`:''}.`)}
function baja(){const s=EN?',':';',esc=v=>{v=typeof v==='number'?(EN?String(v):String(v).replace('.',',')):String(v);return /["\n\r]/.test(v)||v.includes(s)?'"'+v.replace(/"/g,'""')+'"':v};
 const x='\uFEFF'+[ult.cols.map(c=>c.nom),...ult.out].map(r=>r.map(esc).join(s)).join('\r\n'),a=el('a');a.href=URL.createObjectURL(new Blob([x],{type:'text/csv;charset=utf-8'}));a.download=t('planilla-limpia.csv','clean-sheet.csv');document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
async function traer(fs){fs=[...fs].slice(0,12);if(!fs.length)return;est.textContent=t('Leyendo…','Reading…');try{const n=[];for(const f of fs)n.push({n:f.name,R:await leer(f)});archivos=n;sel=0;entrada();correr();q('#dback').hidden=false}catch(e){est.textContent=MSG[e.message]||t('No pude leer ese archivo. Probá guardarlo como CSV.','I could not read that file. Try saving it as CSV.')}}
btn.onclick=correr;chk.onchange=()=>ult&&correr();inp.onchange=()=>{traer(inp.files);inp.value=''};
const zona=q('#dzone');for(const e of['dragover','dragleave','drop'])zona.addEventListener(e,x=>{x.preventDefault();zona.classList.toggle('over',e==='dragover');if(e==='drop')traer(x.dataTransfer.files)});
q('#dback').onclick=()=>{archivos=EJ.map(e=>({n:e.n,txt:e.txt,R:csv(e.txt)}));sel=0;ult=null;est.textContent='';q('#dback').hidden=true;entrada();vacio()};
entrada();vacio();
}
