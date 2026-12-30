/* Rutas, botones y arranque */
/* #pantalla--elemento abre la pantalla en ese elemento */
/* direcciones de versiones anteriores */
const VIEJA={armas:'grupo-armas-unicas',enciclopedia:'coleccion--registro',mapas:'mapa--imagenes'};
const go=first=>{const vj=VIEJA[location.hash.slice(1)];if(vj)history.replaceState(history.state,'','#'+vj);const [he,al]=location.hash.slice(1).split('--'),[h,ap='']=he.split('/'),fi=h.startsWith('ficha-')&&Object.hasOwn(IDX,h.slice(6))&&IDX[h.slice(6)],fp=h.startsWith('punto-'),vu=pos&&pos.h===he?pos:null;punto=fp?h.slice(6):'';
if((fi||fp)&&!/^(ficha|punto)-/.test(ant))pos={h:ant,y:scrollY,q:$('q').value,o:[...$v.querySelectorAll('details')].map(d=>d.open)};else if(!fi&&!fp)pos=null;ant=he;ficha=fi||null;const m=h.match(/^capitulo-([1-5])$/),zz=ZS.find(z=>'zona-'+z.id===h),gg=GRP.find(g=>'grupo-'+g[0]===h),cb=h.match(/^cambio(?:-([1-5]))?$/),n=fi?'ficha':fp?'punto':m?'ruta':gg?'grupo':cb?'cambio':zz?'zonas':Object.hasOwn(VI,h)&&h!=='ficha'&&h!=='punto'?h:'inicio',was=here()+(zona?.id||'')+(cur==='grupo'?gsel[0]:'')+apa;zona=zz||null;apa=ap;pide=al||'';
if(m)cap=m[1]-1;else if(n==='ruta')cap=curCap();if(gg)gsel=gg;if(cb){camb=+cb[1]||curCap()+1;cbl=0}cur=n;open=-1;$('q').value='';MV.q='';$('mre').hidden=true;$('res').hidden=true;$('res').innerHTML='';$v.hidden=false;draw();
const ir=al&&$('ir-'+al);if(ir){for(let d=ir.closest('details');d;d=d.parentElement.closest('details'))d.open=true;ir.classList.add('here');ir.scrollIntoView({block:'center'});return}
const tg=jump&&n==='ruta'&&$(jump);jump='';if(tg){const b=tg.closest('li')||tg;b.classList.add('here');b.scrollIntoView({block:'start'})}else if(first!==true&&was!==here()+(zona?.id||'')+(cur==='grupo'?gsel[0]:'')+apa)n==='inicio'?scrollTo(0,0):subir();else if(fi||fp)subir();
if(vu){$v.querySelectorAll('details').forEach((d,i)=>d.open=!!vu.o[i]);if(vu.q.trim().length>1&&n!=='mapa'){$('q').value=vu.q;search(vu.q)}scrollTo(0,vu.y)}};
$('nav').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('mre').hidden=true;const k=+b.dataset.m;if(typeof MENU[k][2]==='string'){const u='#'+MENU[k][2];open=-1;if(location.hash===u||!location.hash&&!k)go(),scrollTo(0,0);else location.hash=u;return}open=open===k?-1:k;menu();$('nav').children[k].focus()});
$('mn').addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hash===location.hash){e.preventDefault();go();subir()}});
document.addEventListener('click',e=>{if(open>=0&&!e.composedPath().some(n=>n.tagName==='NAV')){open=-1;menu()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open>=0){const k=open;open=-1;menu();$('nav').children[k].focus()}});
$('res').addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();go()}});
$('q').addEventListener('input',e=>{if(open>=0){open=-1;menu()}if(cur==='mapa'){MV.q=e.target.value;mbus()}else search(e.target.value)});
$('q').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()});
const lives=()=>document.querySelectorAll('[data-live]').forEach(e=>e.textContent=nf(live[e.dataset.live]()));
/* una misma casilla puede salir dos veces en la página: se marcan las dos */
const mark=e=>{document.querySelectorAll(`[data-id="${e.dataset.id}"]`).forEach(x=>{if(x===e)return;if(x.type==='checkbox'){x.checked=e.checked;x.closest('li')?.classList.toggle('done',e.checked)}else x.value=e.value});const L=e.closest('li');if(L)L.classList.toggle('done',e.type==='checkbox'?e.checked:+e.value>=+L.dataset.goal);lives();sub()};
const num=(e,x)=>{const n=Math.max(0,Math.min(+e.max,Math.round(x)||0));e.value=n;set(e.dataset.id,n);mark(e)};
$m.addEventListener('change',e=>{const d=e.target;if(d.type==='checkbox'){set(d.dataset.id,d.checked?1:0);mark(d)}else if(d.type==='number')num(d,+d.value)});
$m.addEventListener('click',e=>{const j=e.target.closest('[data-jump]');if(j)jump=j.dataset.jump;const b=e.target.closest('button');if(!b)return;
if(b.id==='volver'){if(pos)location.hash=pos.h||'inicio';else location.hash='inicio'}
if(b.dataset.s){const i=b.parentNode.querySelector('input');num(i,+i.value+ +b.dataset.s)}
if(b.dataset.cap)location.hash='capitulo-'+(+b.dataset.cap+1);
if(b.id==='pend')b.setAttribute('aria-pressed',document.body.classList.toggle('pend'));
const msg=t=>$('impm').textContent=t;
if(b.id==='rsi'){restaurar(cop.p);const n=cop.n;cop=null;draw();msg('Copia restaurada: '+nf(n)+' marcas.')}
if(b.id==='rsn'){cop=null;draw()}
if(b.id==='rst'){if(b.dataset.ok){restaurar({});MV.ruta=null;MV.ri=0;gruta();apart.clear();sub();b.textContent='Progreso borrado';delete b.dataset.ok}else{b.dataset.ok=1;b.textContent='Pulsa otra vez para confirmar'}}});
/* cargar copia: se lee el archivo y se pregunta antes de sustituir nada */
let cop=null;
$m.addEventListener('change',async e=>{const u=e.target;if(u.id!=='up'||!u.files[0])return;const x=await u.files[0].text();u.value='';cop=copia(x);const r=$('rsc');if(!r)return;$('impm').textContent=cop?'':'Ese archivo no es una copia de la guía.';r.hidden=!cop;if(!cop)return;
const d=new Date(cop.f),f=cop.f&&!isNaN(d)?' del '+d.toLocaleDateString('es-ES'):'';r.className='pdt';r.innerHTML=`<p><b>Copia${f}, con ${nf(cop.n)} marcas.</b> Sustituirá tu progreso actual, que tiene ${nf(nmar())}.</p><div class="row"><button id="rsi">Restaurar</button><button id="rsn">Cancelar</button></div>`;$('rsi').focus()});
const verRed=()=>document.body.classList.toggle('off',navigator.onLine===false);addEventListener('online',verRed);addEventListener('offline',verRed);verRed();
/* otra ventana de la guía ha guardado algo */
addEventListener('storage',e=>{if(e.key!==KEY||!juntar())return;const f=document.activeElement;if(!(f&&/INPUT|TEXTAREA/.test(f.tagName)&&f.type!=='checkbox'))redraw()});
addEventListener('hashchange',go);go(true);
addEventListener('claude:export',e=>{try{e.detail.setRows('#v',[...ALL.map(([i,t])=>({Sección:t,Nombre:i.n,Detalle:[i.d,...(i.k||[])].filter(Boolean).join('. '),Hecho:on(i.id)?'Sí':'No',Enlace:i.u||''})),...CNT.map(([i,t])=>({Sección:t,Nombre:i.n,Detalle:i.d||'',Hecho:get(i.id)+'/'+i.max,Enlace:i.u||''}))])}catch{}});
