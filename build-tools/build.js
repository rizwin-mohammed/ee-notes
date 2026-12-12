const fs=require('fs'),path=require('path'),katex=require('katex'),MD=require('markdown-it');
const root=path.join(__dirname,'..'), src=path.join(root,'src');
const md=MD({html:true,typographer:true});
const figs=require('./figures.js');
const groups={
 'Power systems':[['ps-basics','Basics and per unit'],['ps-transmission-lines','Transmission lines'],['ps-cables-corona','Corona, insulators, cables, distribution'],['ps-load-flow','Load flow'],['ps-faults','Faults'],['ps-stability','Stability'],['ps-protection','Protection and switchgear'],['ps-generation','Generation'],['ps-operation','Economic operation and control'],['ps-hvdc-facts','HVDC, FACTS, power quality']],
 'Electrical machines':[['em-energy','Energy conversion'],['em-transformers','Transformers'],['em-dc','DC machines'],['em-induction','Induction machines'],['em-synchronous','Synchronous machines']],
 'Electronics':[['el-power','Power electronics'],['el-analog','Analog electronics'],['el-digital','Digital electronics'],['el-microprocessor','Microprocessors'],['el-communication','Communication']],
 'Circuits and systems':[['cs-network','Network theory'],['cs-control','Control systems'],['cs-signals','Signals and DSP'],['cs-measurements','Measurements'],['cs-emf','Electromagnetics'],['cs-materials','Electrical materials']],
 'Mathematics':[['maths','Maths formula sheet']]};
const has=id=>fs.existsSync(path.join(src,id+'.md'));
const pages=[['index','Home'],...Object.values(groups).flat().filter(p=>has(p[0]))];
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
   else if(k==='derive'||k==='why'){out.push(`<details class="box ${k}"><summary>${k==='why'?'Why':'Derivation'}${t?': '+t.replace(/^(Derivation|Why)$/,''):''}</summary>`.replace(': </summary>','</summary>'));stack.push('details')}
   else{out.push(`<div class="box ${k}">${t?`<p class="boxtitle">${t}</p>`:''}`);stack.push('div')}}
  else if(l.trim()===':::'){flush();out.push(`</${stack.pop()}>`)}
  else buf.push(l);}
 flush();if(stack.length)throw Error('unclosed box');
 return back(out.join('\n'));}
for(const [id,title] of pages){
 let body=render(fs.readFileSync(path.join(src,id+'.md'),'utf8'));
 const toc=[];let n=0;
 body=body.replace(/<h2>([\s\S]*?)<\/h2>/g,(_,t)=>{const a='s'+(++n);toc.push(`<a class="sub" href="#${a}">${t}</a>`);return `<h2 id="${a}">${t}</h2>`});
 body=body.replace(/<table>/g,'<div class="scroll"><table>').replace(/<\/table>/g,'</table></div>');
 let nav=`<a class="${id==='index'?'here':''}" href="index.html">Home</a>`;
 for(const [g,l] of Object.entries(groups)){const open=l.some(p=>p[0]===id)||(id==='index'&&g==='Power systems');
  nav+=`<details${open?' open':''}><summary>${g}</summary>`+l.map(([p,t])=>has(p)?`<a class="${p===id?'here':''}" href="${p}.html">${t}</a>${p===id?toc.join(''):''}`:`<span class="soon">${t} (coming)</span>`).join('')+'</details>'}
 fs.writeFileSync(path.join(root,id+'.html'),`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · EE Notes</title><link rel="stylesheet" href="assets/katex.min.css"><link rel="stylesheet" href="assets/style.css"></head>
<body><header><button id="menu" aria-label="Menu">☰</button><a href="index.html">EE Notes</a><span>${title}</span><button id="open">Open all</button><button id="theme">Light / dark</button></header>
<div class="wrap"><nav>${nav}</nav><main>${body}</main></div><script src="assets/app.js"></script></body></html>`);
 console.log(id,'ok');}
