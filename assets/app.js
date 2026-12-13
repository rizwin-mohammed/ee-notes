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
const restore=s=>{const d=[...document.querySelectorAll('main details')];s.open.forEach(i=>d[i]&&(d[i].open=true));scrollTo(0,s.y)};
document.addEventListener('click',e=>{const a=e.target.closest('a.xref');if(!a)return;const v=get();
 v.push({path:location.pathname,y:scrollY,open:[...document.querySelectorAll('main details')].map((x,i)=>x.open?i:-1).filter(i=>i>=0)});set(v);show()});
b.onclick=()=>{const v=get(),s=v.pop();if(!s)return;set(v);show();
 if(s.path===location.pathname){history.replaceState(null,'',s.path);restore(s)}else{try{sessionStorage.setItem(K+'r',JSON.stringify(s))}catch(e){}location.href=s.path}};
addEventListener('load',()=>{let s;try{s=JSON.parse(sessionStorage.getItem(K+'r'));sessionStorage.removeItem(K+'r')}catch(e){}
 if(s&&s.path===location.pathname)setTimeout(()=>restore(s),50);else reveal();show()});
addEventListener('hashchange',reveal);})();
