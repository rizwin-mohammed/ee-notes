const R=document.documentElement;let t;try{t=localStorage.theme}catch(e){}
if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))R.classList.add('dark');
theme.onclick=()=>{R.classList.toggle('dark');try{localStorage.theme=R.classList.contains('dark')?'dark':'light'}catch(e){}};
document.getElementById('open').onclick=()=>{const d=[...document.querySelectorAll('main details')],o=d.some(x=>!x.open);d.forEach(x=>x.open=o)};
menu.onclick=()=>document.body.classList.toggle('menu');
document.querySelector('nav').onclick=e=>{if(e.target.tagName==='A')document.body.classList.remove('menu')};
addEventListener('beforeprint',()=>document.querySelectorAll('main details').forEach(x=>x.open=true));

(()=>{const K='eeback',b=document.getElementById('back');
const get=()=>{try{return JSON.parse(sessionStorage.getItem(K))||[]}catch(e){return window._bk||[]}};
const set=v=>{window._bk=v;try{sessionStorage.setItem(K,JSON.stringify(v))}catch(e){}};
const show=()=>b.hidden=!get().length;
const reveal=()=>{const t=location.hash&&document.getElementById(location.hash.slice(1));if(t){for(let p=t.closest('details');p;p=p.parentElement.closest('details'))p.open=true;t.scrollIntoView()}};
const restore=s=>{const d=[...document.querySelectorAll('main details')];s.open.forEach(i=>d[i]&&(d[i].open=true));scrollTo({top:s.y,behavior:'instant'})};
document.addEventListener('click',e=>{const a=e.target.closest('a.xref');if(!a)return;const v=get();
 v.push({path:location.pathname,y:scrollY,open:[...document.querySelectorAll('main details')].map((x,i)=>x.open?i:-1).filter(i=>i>=0)});set(v);show()});
b.onclick=()=>{const v=get(),s=v.pop();if(!s)return;set(v);show();
 if(s.path===location.pathname){history.replaceState(null,'',s.path);restore(s)}else{try{sessionStorage.setItem(K+'r',JSON.stringify(s))}catch(e){}location.href=s.path}};
addEventListener('load',()=>{let s;try{s=JSON.parse(sessionStorage.getItem(K+'r'));sessionStorage.removeItem(K+'r')}catch(e){}
 if(s&&s.path===location.pathname)setTimeout(()=>restore(s),50);else reveal();show()});
addEventListener('hashchange',reveal);})();

// remember the reading position, offer it on the home page
(()=>{const K='eelast';
const load=()=>{try{return JSON.parse(localStorage.getItem(K))||[]}catch(e){return[]}};
const box=document.getElementById('resume');
if(box){const v=load();if(!v.length)return;
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const link=(s,i,c)=>`<a class="${c}" data-i="${i}" href="${esc(s.path)}"><b>${esc(s.title)}</b>${s.head?`<span>${esc(s.head)}</span>`:''}</a>`;
 box.innerHTML='<p>Continue where you left off</p>'+link(v[0],0,'first')+(v.length>1?'<p>Recently read</p><div>'+v.slice(1,5).map((s,i)=>link(s,i+1,'')).join('')+'</div>':'');
 box.hidden=false;
 box.addEventListener('click',e=>{const a=e.target.closest('a');if(a)try{sessionStorage.setItem('eebackr',JSON.stringify(v[a.dataset.i]))}catch(x){}});
 return}
const heads=[...document.querySelectorAll('main h2,main h3')],side=[...document.querySelectorAll('.toc a')];
const current=()=>{let h=null;for(const x of heads){if(x.getBoundingClientRect().top<120)h=x;else break}return h};
const save=()=>{const h=current(),name=h?[...h.childNodes].filter(n=>!(n.classList&&n.classList.contains('tag'))).map(n=>n.textContent).join('').trim():'';
 const s={path:location.pathname,title:document.title.replace(/ · EE Notes$/,''),head:name,y:Math.round(scrollY),
  open:[...document.querySelectorAll('main details')].map((x,i)=>x.open?i:-1).filter(i=>i>=0)};
 try{localStorage.setItem(K,JSON.stringify([s,...load().filter(x=>x.path!==s.path)].slice(0,5)))}catch(e){}};
const mark=()=>{const h=current();side.forEach(a=>a.classList.toggle('here',!!h&&a.hash==='#'+h.id));
 const on=side.find(a=>a.classList.contains('here'));if(on){const t=on.parentElement;if(on.offsetTop<t.scrollTop||on.offsetTop>t.scrollTop+t.clientHeight-40)t.scrollTop=on.offsetTop-t.clientHeight/2}};
let w,touched=false;
addEventListener('scroll',()=>{touched=true;clearTimeout(w);w=setTimeout(()=>{save();mark()},200)},{passive:true});
addEventListener('pagehide',()=>{if(touched)save()});
addEventListener('load',mark);})();
