const R=document.documentElement;let t;try{t=localStorage.theme}catch(e){}
if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))R.classList.add('dark');
theme.onclick=()=>{R.classList.toggle('dark');try{localStorage.theme=R.classList.contains('dark')?'dark':'light'}catch(e){}};
document.getElementById('open').onclick=()=>{const d=[...document.querySelectorAll('details.answer')],o=d.some(x=>!x.open);d.forEach(x=>x.open=o)};
menu.onclick=()=>document.body.classList.toggle('menu');
document.querySelector('nav').onclick=e=>{if(e.target.tagName==='A')document.body.classList.remove('menu')};
addEventListener('beforeprint',()=>document.querySelectorAll('details.answer').forEach(x=>x.open=true));
