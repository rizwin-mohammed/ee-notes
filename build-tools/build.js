const fs=require('fs'),path=require('path'),katex=require('katex'),MD=require('markdown-it');
const root=path.join(__dirname,'..'), src=path.join(root,'src');
const md=MD({html:true,typographer:true});
const figs=require('./figures.js');
const pages=[
 ['index','Home','index.md'],
 ['ps-transmission-lines','Transmission lines','ps-transmission-lines.md'],
 ['maths','Maths formula sheet','maths.md']];
const todo={'Power systems':['Generation and economics','Distribution, cables, insulators','Load flow','Faults and symmetrical components','Stability','Protection and switchgear','HVDC, FACTS, power quality'],
 'Electrical machines':['Transformers','DC machines','Induction machines','Synchronous machines'],
 'Electronics':['Power electronics','Analog electronics','Digital electronics'],
 'Circuits and systems':['Network theory','Control systems','Signals and DSP','Measurements','Electromagnetics']};
function math(s){const store=[];
 const keep=(t,d)=>{store.push(katex.renderToString(t.trim(),{displayMode:d,throwOnError:true,strict:false}));return `@@M${store.length-1}@@`};
 s=s.replace(/\$\$([\s\S]+?)\$\$/g,(_,t)=>keep(t,true)).replace(/\$([^$\n]+?)\$/g,(_,t)=>keep(t,false));
 return [s,h=>h.replace(/@@M(\d+)@@/g,(_,i)=>store[i])];}
function render(text){
 text=text.replace(/\{\{fig:(\w+)\|([^}]*)\}\}/g,(_,n,c)=>{if(!figs[n])throw Error('fig '+n);return `<figure>${figs[n]}<figcaption>${c}</figcaption></figure>`});
 const [s,back]=math(text);
 // :::kind Title ... :::  (answer/derive boxes collapse)
 const out=[],lines=s.split('\n'),stack=[];let buf=[];
 const flush=()=>{if(buf.length){out.push(md.render(buf.join('\n')));buf=[]}};
 for(const l of lines){const m=l.match(/^:::\s*(\w+)\s*(.*)$/);
  if(m){flush();const [,k,t]=m;
   if(k==='answer'){out.push(`<details class="answer"><summary>${t||'Show answer'}</summary>`);stack.push('details')}
   else{out.push(`<div class="box ${k}">${t?`<p class="boxtitle">${t}</p>`:''}`);stack.push('div')}}
  else if(l.trim()===':::'){flush();out.push(`</${stack.pop()}>`)}
  else buf.push(l);}
 flush();if(stack.length)throw Error('unclosed box');
 return back(out.join('\n'));}
for(const [id,title,file] of pages){
 let body=render(fs.readFileSync(path.join(src,file),'utf8'));
 const toc=[];let n=0;
 body=body.replace(/<h2>([\s\S]*?)<\/h2>/g,(_,t)=>{const a='s'+(++n);toc.push(`<a class="sub" href="#${a}">${t}</a>`);return `<h2 id="${a}">${t}</h2>`});
 body=body.replace(/<table>/g,'<div class="scroll"><table>').replace(/<\/table>/g,'</table></div>');
 let nav=pages.map(p=>`<a class="${p[0]===id?'here':''}" href="${p[0]}.html">${p[1]}</a>${p[0]===id?toc.join(''):''}`).join('');
 nav+=Object.entries(todo).map(([g,l])=>`<details><summary>${g} <span>coming</span></summary>${l.map(x=>`<span class="soon">${x}</span>`).join('')}</details>`).join('');
 fs.writeFileSync(path.join(root,id+'.html'),`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · EE Notes</title><link rel="stylesheet" href="assets/katex.min.css"><link rel="stylesheet" href="assets/style.css"></head>
<body><header><button id="menu" aria-label="Menu">☰</button><a href="index.html">EE Notes</a><span>${title}</span><button id="open">Open all answers</button><button id="theme">Light / dark</button></header>
<div class="wrap"><nav>${nav}</nav><main>${body}</main></div><script src="assets/app.js"></script></body></html>`);
 console.log(id,'ok');}
