/* Ver una foto en grande: ventana que ocupa casi toda la pantalla, con zoom, arrastre y giro */
{const d=$('fot'),st=$('fote'),im=$('foti');let z=1,x=0,y=0,r=0,mv=0,d0=0,ult=0;const T=new Map;
const enc=()=>{const W=st.clientWidth,H=st.clientHeight,w=im.naturalWidth||1,h=im.naturalHeight||1,[a,b]=r?[h,w]:[w,h];return {W,H,a,b,s:Math.min(W/a,H/b)}};
const pon=()=>{const {W,H,a,b,s}=enc(),k=s*z,mx=Math.max(0,(a*k-W)/2),my=Math.max(0,(b*k-H)/2);x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y));im.style.transform=`translate(-50%,-50%) translate(${x}px,${y}px) rotate(${r}deg) scale(${k})`;d.querySelector('[data-f="-"]').disabled=z<=1;d.querySelector('[data-f="+"]').disabled=z>=8};
const zoom=(f,p={x:0,y:0})=>{const n=Math.max(1,Math.min(8,z*f)),q=n/z;x=p.x-(p.x-x)*q;y=p.y-(p.y-y)*q;z=n;pon()};
const pos=e=>{const b=st.getBoundingClientRect();return {x:e.clientX-b.left-b.width/2,y:e.clientY-b.top-b.height/2}};
const abrir=async(id,n)=>{z=1;x=y=r=0;$('fotn').textContent=n;im.alt=n;im.style.visibility='hidden';im.removeAttribute('src');if(!d.open){d.showModal();history.pushState({fot:1},'')}try{im.src=await grande(id);await im.decode();im.style.visibility='';pon()}catch{$('fotn').textContent='No se ha podido cargar la foto'}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-fg]');if(b)abrir(b.dataset.fg,b.dataset.fn)});
d.addEventListener('click',e=>{if(e.target===d)return d.close();const f=e.target.closest('button')?.dataset.f;if(f==='x')d.close();else if(f==='+')zoom(1.6);else if(f==='-')zoom(1/1.6);else if(f==='g'){r=r?0:90;z=1;x=y=0;pon()}});
d.addEventListener('close',()=>{T.clear();if(history.state?.fot)history.back()});addEventListener('popstate',()=>{if(d.open)d.close()});
st.onpointerdown=e=>{try{st.setPointerCapture(e.pointerId)}catch{}T.set(e.pointerId,pos(e));if(T.size===1)mv=0;else{mv=99;const [a,b]=[...T.values()];d0=Math.hypot(a.x-b.x,a.y-b.y)}};
st.onpointermove=e=>{const a=T.get(e.pointerId);if(!a)return;const q=pos(e);if(T.size===1){mv+=Math.hypot(q.x-a.x,q.y-a.y);x+=q.x-a.x;y+=q.y-a.y;pon()}T.set(e.pointerId,q);if(T.size===2){const [m,n]=[...T.values()],k=Math.hypot(m.x-n.x,m.y-n.y);if(d0)zoom(k/d0,{x:(m.x+n.x)/2,y:(m.y+n.y)/2});d0=k}};
st.onpointerup=st.onpointercancel=e=>{const q=T.get(e.pointerId);T.delete(e.pointerId);if(e.type!=='pointerup'||!q||T.size||mv>8)return;/* dos toques seguidos: acercar o volver */const t=Date.now();if(t-ult<350){ult=0;z>1.05?zoom(1/z):zoom(3,q)}else ult=t};
st.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.2:1/1.2,pos(e))};
d.addEventListener('keydown',e=>{if(e.key==='+')zoom(1.6);if(e.key==='-')zoom(1/1.6)});
new ResizeObserver(()=>{if(d.open&&im.naturalWidth)pon()}).observe(st)}
