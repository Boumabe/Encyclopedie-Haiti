let X,L='fr',cat='all',op=null;
try{L=localStorage.getItem('l')||'fr'}catch(e){}
const $=id=>document.getElementById(id);
const TG={fr:{ca:'Canada',us:'États-Unis',court:'Tribunal (É.-U.)',audit:'Audit',cspj:'CSPJ',ulcc:'ULCC',justice:'Justice haïtienne',press:'Enquête de presse',un:'ONU',resp:'Réponse'},kr:{ca:'Kanada',us:'Etazini',court:'Tribinal (Etazini)',audit:'Odit',cspj:'CSPJ',ulcc:'ULCC',justice:'Jistis ayisyen',press:'Ankèt laprès',un:'ONU',resp:'Repons'}};
const chips=(a,u)=>a.map(k=>`<span class="chip k${k}">${u.st[k]}</span>`).join('');
function card(c,u){
 const ids=[];c.items.forEach(it=>it.s.forEach(s=>{if(!ids.includes(s))ids.push(s)}));
 const isOpen=op==c.id,items=c.items.slice().sort((a,b)=>a.d.k.localeCompare(b.d.k));
 let h=`<article class="c2${isOpen?' open':''}"><button class="ch" data-c="${c.id}" aria-expanded="${isOpen}"><b>${c.name[L]}</b><span class="rl">${c.role[L]}</span>${chips(c.st,u)}</button><div class="cb">`;
 h+=`<ul class="it">`+items.map(it=>`<li><span class="dtl">${it.d[L]}</span><span class="tag">${TG[L][it.cat]}</span><p>${it[L]}</p>${chips(it.st,u)} <sup>${it.s.map(s=>`<a href="#${c.id}-s${ids.indexOf(s)+1}">[${ids.indexOf(s)+1}]</a>`).join('')}</sup></li>`).join('')+`</ul>`;
 h+=`<h4>${u.unk}</h4><p class="note">${c.unk[L]}</p><h4>${u.src}</h4><ol class="sr">`+ids.map((s,i)=>{const o=X.src[s];return`<li id="${c.id}-s${i+1}"><a href="${o.u}" target="_blank" rel="noopener noreferrer">${o.t}</a>${o.l=='en'?` <span class="en">(${u.en})</span>`:''}</li>`}).join('')+`</ol>`;
 if(L=='kr')h+=`<p class="note">${u.trad}</p>`;
 return h+`</div></article>`}
function render(keep){
 const u=X.ui[L];document.documentElement.lang=L=='kr'?'ht':'fr';
 $('t').textContent=u.t;$('s').textContent=u.s;$('d').textContent=u.draft;
 $('bfr').setAttribute('aria-pressed',L=='fr');$('bkr').setAttribute('aria-pressed',L=='kr');
 const list=X.cases.filter(c=>cat=='all'||c.cats.includes(cat));
 let h=`<details class="how"><summary>${u.how}</summary><ul>${u.rules.map(r=>`<li>${r}</li>`).join('')}</ul><h4 style="margin-top:12px">${u.legend}</h4><div class="lg">${u.st.map((n,k)=>`<div><span class="chip k${k}">${n}</span> ${u.std[k]}</div>`).join('')}</div></details>`;
 h+=`<div class="fl" role="group">`+X.cats.map((k,i)=>`<button data-f="${k}" aria-pressed="${cat==k}">${u.f[i]}</button>`).join('')+`</div><p class="ct">${list.length} ${u.cnt}</p>`;
 h+=list.map(c=>card(c,u)).join('');
 $('app').innerHTML=h;
 if(!keep)window.scrollTo(0,0)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.f){cat=d.f;op=null;render(true)}
 else if(d.c){op=op==d.c?null:d.c;render(true);const o=document.querySelector('.c2.open');if(o)o.scrollIntoView({block:'start',behavior:'smooth'})}});
const setL=l=>{L=l;try{localStorage.setItem('l',L)}catch(e){}render(true)};
$('bfr').onclick=()=>setL('fr');$('bkr').onclick=()=>setL('kr');
fetch('dosye-data.json').then(r=>{if(!r.ok)throw new Error('data');return r.json()}).then(x=>{X=x;render()}).catch(e=>{$('app').textContent='Erreur de chargement : '+e.message});
