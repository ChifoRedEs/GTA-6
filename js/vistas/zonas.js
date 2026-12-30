/* Por zonas */
/* ---------- ZONAS: nombre|lugares que también cuentan (sin tildes, regex) ---------- */
const ZON=[['Condado de Mariana',`Cayo Lento|casa de jason|dolphin drive|rusty anchor|torre de badger|cayo lento
Cayo Corsario
Cayo Abismo
Cayo Lince
Cayo Ganso
Cayo Cimarrón
Cayos Pámpano
Cayos Riquezas|mile zero
Cayos Descalzos
Southwind
Belpoint
Capri
Watson Bay
Grassrivers|wetman|cottonmouth|valle del? pelican|motel manatee|parque de caravanas sunrise|cabanas de pesca|mill station|iaa
Mariana Norte|big pine|plantacion de hierba industrial
Bahía de Leónida`],
['Condado de Kelly',`Port Gellhorn|galeria rodgers
Gellhorn|motel starlet|bolera kingpin|motel la cascara|almacen june|brooks boatworks
Ambrosía|farm fix|hog stars|escondite de moteros|materiales de construccion irons
Frogswater|dino golf|thrillbilly
Pantano de Buckskin|buckskin
Cañón de Manifest|farmer scrumpy
Emerald Springs|camp moonflower
Punta Wild Hog|wild hog
Isla Draper
Bancos de arena
Kelly Norte
Kelly Sur`],
['Condado de Vice-Dale',`Centro|new quay plaza
Ocean Beach
Washington Beach|washington bay
Vice Beach|leaf links
Crosstown|jack of hearts
Bayside|vc heights
Little Cuba|saber shipping
La Perle|del rio boulevard|taller janjak
Salton
Balsero|leonida carrier
Tequesta
Southside|kamar devon
Bahía de Peacock|peacock
Rockridge
Stockyard|sound4sound
Decor District
Islas de Rialto|rialto|vespucci|casanova
Cayo Catalán|oceanario
Cayo Gloriana|estadio aqua
Isla Dalton
Isla Waxman|chatfield
Hamlet|nova auto|skeeter
Vice-Dale Sur
Vice-Dale Oeste
Isla Starfish|starfish
Isla Washington
Aeropuerto de Vice City|aivc
Puerto de Vice City`],
['Condado de Leonard',`Waning Sands
Belville
Isla Little Hardin|little hardin|sharktooth
Parque Richard Barebone|richard barebone
Leonard Norte|noroeste de leonard`],
['Condado de Lummox',`Grayson
Moreau
Millport
Monte Kalaga|kalaga|presa dawson
Tallaloko
Bonanza
Islas Featherstone|featherstone
Islas Frampton|frampton
Islas Saint Attaway|saint attaway
Lummox Suroeste`]];
const nz=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const ZS=ZON.flatMap(([c,t])=>L(t).map(([n,...a])=>({id:slug(n),n,c,re:new RegExp([n==='Centro'?'^centro([:,.]|$)':nz(n),...a].join('|'),'g'),i:[],k:[]})));
/* sitios que no se deducen del texto */
const FIJ={};L(`egg-coche-de-spider-man|Cayo Lento
egg-abduccion-alienigena|Gellhorn|Hamlet
egg-tony-montana|Ocean Beach|Isla Waxman
egg-bonnie-clyde|Bonanza|Moreau
egg-doom|Port Gellhorn
egg-saw|Moreau
egg-coches-de-fast-furious|Grayson|Capri|Islas de Rialto|Ambrosía
egg-terminator|Cayo Lento
egg-jurassic-park|Frogswater|Millport
egg-sombrero-de-arthur-morgan|Port Gellhorn
egg-super-mario-bros|Moreau
egg-mascaras-de-luchador|Hamlet
egg-hulk-rojo|Frogswater
egg-bunker-presidencial|Centro|Little Cuba|Isla Little Hardin|Grassrivers
arm-type-9-de-la-marabunta-grande|Tallaloko
arm-kz-59-de-la-polilla-negra|Watson Bay
arm-556-de-kolt-associates|Gellhorn
arm-1922-de-russo|Isla Little Hardin
arm-1922-lavacerebros|Grassrivers
arm-556-de-la-guerra-fria|Grassrivers
arm-1922-de-martha|Moreau
arm-h-l-38-de-lyle|Bonanza
arm-w-10-little-friend|Ocean Beach
arm-comshot-12-hellspawn|Port Gellhorn
arm-ff-50-del-furtivo-de-la-isla|Moreau
ran-ocelot-jugular|La Perle
ran-coquette-d10|Isla Waxman
ran-declasse-mamba-gt|Vice Beach
ran-truffade-thrax|Isla Dalton
uni-buccaneer-herbaceo|Tallaloko
uni-youga-circles-of-hell|Port Gellhorn
uni-coquette-telarana|Cayo Lento
uni-hustler-de-halifax|Ambrosía
uni-manana-cereza|Isla Waxman
uni-vamos-de-martha|Bonanza
uni-dubsta-de-freddie|Leonard Norte
uni-grotti-cheetah-de-1010|Salton
uni-dinka-ahol-blista|Salton
gar-diablo-roofing|Salton
gar-domestic-timbers|Balsero
lis-the-vault|Centro
ken-urca-de-cinco-torres|Cayo Lento
ken-nuestra-senora-lujuriosa|Cayo Lento
ken-urca-de-santa-sierra|Cayo Lento
ope-almacen-june|Gellhorn
ope-materiales-de-construccion-irons|Ambrosía
ope-laboratorio-de-ocean-beach|Ocean Beach
we-monumento-de-blanco|Islas de Rialto`).forEach(([i,...z])=>FIJ[i]=ZS.filter(x=>z.includes(x.n)));
const zonasDe=(n,d,id)=>{if(FIJ[id])return FIJ[id];const m=t=>{t=nz(t||'');const o=[];for(const z of ZS){const q=t.replace(z.re,' ');if(q!==t){o.push(z);t=q}}return o};
const f=(d||'').indexOf(':');let o=f>0?m(d.slice(0,f)):[];if(!o.length)o=m(d);if(!o.length)o=m(n);return o};
const TIP=['Cromos','WAiNK','Flamencos','Arte de Ahol','Canastas','Revistas y libros','Intercambios de libros','Submarinos','Meditaciones','Botellas','Tesoros','Relojes','Estilos de Jason','Estilos de Lucía','Tatuajes','Listas de reproducción','Murales de 1010','Armas únicas','Operaciones ilegales','Bancos','Préstamos rápidos','Empeños y joyerías','Tiendas','Laboratorios','Huevos de Pascua','Secretos','Encuentros','Animales','Coches especiales','Secundarias','Coches de Randy','Vehículos únicos','Garajes','Acrobacias','Drones','Billar','Minigolf','Tiro','Carreras','Desafíos de carreras'];
[...Object.entries(CS).map(([k,a])=>[a,'Cromos',CRO.find(c=>c.id===k).n]),[WK.flatMap(w=>w[2]),'WAiNK'],[FLA.flatMap(c=>SB[c.id]),'Flamencos'],[AHO.flatMap(c=>SB[c.id]),'Arte de Ahol'],[CAN.flatMap(c=>SB[c.id]),'Canastas'],[REV,'Revistas y libros'],[INT,'Intercambios de libros'],[SUB,'Submarinos'],[MJ,'Meditaciones','Jason'],[ML,'Meditaciones','Lucía'],[BOT.map(i=>({...i,z:'Cayos Descalzos'})),'Botellas'],[KEN,'Tesoros'],[REL,'Relojes'],[JAS,'Estilos de Jason'],[LUC,'Estilos de Lucía'],[TAT,'Tatuajes'],[LIS,'Listas de reproducción'],[MUR,'Murales de 1010'],[ARMAS,'Armas únicas'],[OPS,'Operaciones ilegales'],[BAN,'Bancos'],[BAG,'Bancos','Grande'],[BOV,'Bancos','Cámara acorazada'],[PRS,'Préstamos rápidos'],[EMP,'Empeños y joyerías'],[JOY,'Empeños y joyerías'],[TIE,'Tiendas'],[LAB,'Laboratorios'],...ACR.map(c=>[ACS[c.id],'Acrobacias',c.n.replace(/ en .*/,'')]),[EGG,'Huevos de Pascua'],[SCR,'Secretos'],[ENC,'Encuentros'],[STV,'Coches especiales'],[ANI,'Animales'],[SEC,'Secundarias'],[RAN,'Coches de Randy'],[UNI,'Vehículos únicos'],[GAR,'Garajes'],[DRO.map(i=>({...i,z:i.n})),'Drones'],[BIL,'Billar'],[GOL,'Minigolf'],[TIR,'Tiro'],[CAR,'Carreras'],[DCA,'Desafíos de carreras']]
.forEach(([a,t,x])=>a.forEach(i=>zonasDe(i.n,i.z||i.d,i.id).forEach(z=>z.i.push([i,t,x]))));
COD.forEach(c=>zonasDe('',c[0]).forEach(z=>z.k.push(c)));
const zn=z=>z.i.reduce((s,[i])=>s+(i.max?Math.min(get(i.id),i.max):+on(i.id)),0),zt=z=>z.i.reduce((s,[i])=>s+(i.max||1),0);
let zona=null;
VI.zonas=['Por zonas',()=>{if(!zona)return `<h2>Por zonas</h2><p>Elige dónde estás y verás todo lo que hay allí. Lo que marques aquí queda marcado en el resto de la guía.</p><p><a class="bt" href="#mapa">Abrir el mapa interactivo</a></p>${ZON.map(([c])=>`${(a=>gru(c,a.length,`<div class="lss">${a.map(z=>loseta('zona-'+z.id,esc(z.n),'zona-'+z.id,zn(z),zt(z))).join('')}</div>`))(ZS.filter(z=>z.c===c&&z.i.length))}`).join('')}
<section><p class="src">No sale aquí lo que no tiene un sitio concreto publicado o depende de una misión.</p></section>`;
const z=zona;return `<p><a href="#zonas">Todas las zonas</a></p><h2>${z.n}</h2>${foto({id:'zona-'+z.id,n:z.n})}${bar(zn(z),zt(z))}<p class="src"><a href="#mapa" data-mzo="${z.id}">Ver en el mapa</a>. ${z.c}. <span data-live="${live.push(()=>zn(z))-1}">${zn(z)}</span> de ${zt(z)} hechos.</p>${tog()}${z.k.length?`<div class="next"><h3>Códigos de la zona</h3>${z.k.map(([n,k])=>`<p>${esc(n)}: <b>${esc(k)}</b></p>`).join('')}</div>`:''}
${TIP.map(t=>{const a=z.i.filter(x=>x[1]===t);return a.length?`${det(t,()=>a.reduce((s,[i])=>s+(i.max?Math.min(get(i.id),i.max):+on(i.id)),0),a.reduce((s,[i])=>s+(i.max||1),0),`<ul class="l">${a.map(([i,,x])=>i.max?cli(i):li(i,x?`<span class="tag o">${esc(x)}</span>`:'')).join('')}</ul>`)}`:''}).join('')}${(s=>s.length?gru('Servicios',s.length,cons(s)):'')(SRV.flatMap(s=>s.a.filter(x=>x.s===z).map(x=>[x.n===x.z?s.t:x.n,(x.n===x.z?'':s.t+'. ')+x.d])))}`}];
