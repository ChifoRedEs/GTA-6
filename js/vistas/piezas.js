/* Piezas que se repiten: listas, contadores, enlaces */
/* ---------- PIEZAS ---------- */
const link=(u,t='Ver guía')=>u?`<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`:'';
let enF=false;
const WN=u=>/3djuegos/.test(u)?'3DJuegos':/vidaextra/.test(u)?'Vidaextra':/vandal/.test(u)?'Vandal':'Web';
const orig=i=>{if(i.u)return i.u;const t=IDX[i.id]?.[1]||'',c=COMO.find(c=>t.startsWith(c[0]));return c&&c[1]?V+c[1]:''};
const lk=i=>{if(typeof IDX!=='object'||!IDX[i.id]||enF)return '';const u=orig(i);return `<span class="lk"><a href="#ficha-${i.id}">Ficha</a>${u?`<a class="web" href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(i.n)} en ${WN(u)}">${WN(u)}</a>`:''}${imgs(i).length?`<button class="im" data-img="${i.id}" aria-label="Imagen de ${esc(i.n)}">Imagen</button>`:''}</span>`};
/* foto de las misiones principales en la Ruta: solo cuando ya no hay nada que tapar */
const fmi=i=>enF||cur!=='ruta'||!/^m\d-/.test(i.id)||oculto(i.id)||!FOV[i.id]?'':mini(i.id,'fmi');
const li=(i,tag='')=>`<li class="${on(i.id)?'done':''}"><input type="checkbox" id="${i.id}" data-id="${i.id}" ${on(i.id)?'checked':''}><label for="${i.id}">${fmi(i)}<b>${esc(i.n)}</b>${i.miss?'<span class="tag">Se pierde</span>':''}${tag}${i.d?`<small>${tapaD(i)?'Detalle oculto: cuenta algo de la historia.':esc(i.d)}</small>`:''}${fk(i)}${enF?'':vso(i)}</label>${lk(i)}${typeof PAS==='object'&&PAS[i.id]&&!enF?`<details class="ps"><summary>Ver pasos${oculto(i.id)&&esMis(i.id)?' (con spoilers)':''}</summary><ol>${PAS[i.id].map(p=>`<li>${esc(p)}</li>`).join('')}</ol></details>`:''}</li>`;
const ck=(a,t)=>`<ul class="l">${a.map(i=>li(i,t)).join('')}</ul>`;
const cli=(i,goal)=>{const v=get(i.id);return `<li class="c ${v>=(goal||i.max)?'done':''}" data-goal="${goal||i.max}"><div class="x"><b>${esc(i.n)}</b><small>${goal&&goal!==i.max?`Te piden ${nf(goal)} de ${nf(i.max)}`:`${nf(i.max)} en total`}${i.d?'. '+esc(i.d):''}</small>${lk(i)}</div><div class="cnt"><button data-s="-${i.step||1}" aria-label="Restar en ${esc(i.n)}">−</button><input type="number" inputmode="numeric" min="0" max="${i.max}" id="${i.id}" data-id="${i.id}" value="${v}" aria-label="${esc(i.n)}"><button data-s="${i.step||1}" aria-label="Sumar en ${esc(i.n)}">+</button></div></li>`};
const cc=a=>`<ul class="l">${a.map(i=>cli(i)).join('')}</ul>`;
const bar=(d,t)=>`<div class="bar"><i style="width:${Math.min(d/t*100,100)}%"></i></div>`;
const live=[];
const det=(t,f,tot,body,intro='',u='')=>{live.push(f);return `<details><summary>${t}<span><i data-live="${live.length-1}" style="font-style:normal">${nf(f())}</i>/${nf(tot)}</span></summary>${intro?`<p>${intro}</p>`:''}${body}</details>`};
/* grupo desplegable sin progreso: título, dato de la derecha, contenido */
const gru=(t,n,body,intro='',id='')=>`<details${id?` id="${id}"`:''}><summary>${t}<span>${n}</span></summary>${intro?`<p>${intro}</p>`:''}${body}</details>`;
const tog=()=>`<div class="row"><button id="pend" aria-pressed="${document.body.classList.contains('pend')}">Solo pendientes</button></div>`;
const arrows=s=>[...s].map(c=>({U:'↑',D:'↓',L:'←',R:'→'})[c]).join('');
const words=s=>[...s].map(c=>({U:'arriba',D:'abajo',L:'izquierda',R:'derecha'})[c]).join(', ');
let cap=0,jump='';
const curCap=()=>{const i=CAPS.findIndex(c=>c.m.some(m=>!on(m.id)));return i<0?4:i};
