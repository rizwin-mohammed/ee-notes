const fs=require('fs'),path=require('path'),katex=require('katex'),MD=require('markdown-it');
const root=path.join(__dirname,'..'), src=path.join(root,'src');
const md=MD({html:true,typographer:true});
const figs=Object.assign({},require('./figures.js'),require('./figures-math.js'),require('./figures-circuits.js'),require('./figures-rest.js'),require('./figures-kpsc.js'),require('./figures-ps.js'),require('./figures-pe.js'),require('./figures-em.js'),require('./figures-ctrl.js'),require('./figures-ctrl2.js'));
const groups={
 'Power systems':[['ps-basics','Basics and per unit'],['ps-transmission-lines','Transmission lines'],['ps-cables-corona','Line design, corona, cables, distribution'],['ps-distribution','Distribution and substations'],['ps-load-flow','Load flow'],['ps-faults','Faults'],['ps-stability','Stability'],['ps-protection','Protection and switchgear'],['ps-generation','Generation'],['ps-operation','Economic operation and control'],['ps-hvdc-facts','HVDC, FACTS, power quality']],
 'Utilisation and safety':[['el-batteries','Batteries and storage'],['el-utilization','Lighting, heating, traction, earthing, rules']],
 'Electrical machines':[['em-energy','Energy conversion'],['em-transformers','Transformers'],['em-transformers-detail','Transformers: textbook detail'],['em-dc','DC machines'],['em-dc-detail','DC machines: textbook detail'],['em-induction','Induction machines'],['em-induction-detail','Induction machines: textbook detail'],['em-special','Special motors and duty classes'],['em-synchronous','Synchronous machines'],['em-synchronous-detail','Synchronous machines: textbook detail']],
 'Electronics':[['el-power','Power electronics'],['el-power-devices','Power electronics: devices and thyristors'],['el-power-rectifiers','Power electronics: controlled rectifiers'],['el-power-choppers','Power electronics: DC choppers'],['el-power-inverters','Power electronics: inverters'],['el-analog','Analog electronics'],['el-digital','Digital electronics'],['el-microprocessor','Microprocessors'],['el-communication','Communication']],
 'Circuits and systems':[['cs-network','Circuit laws and theorems'],['cs-ac','AC fundamentals'],['cs-transients','Transients'],['cs-resonance','Resonance, coupling and filters'],['cs-twoport','Two-port networks'],['cs-threephase','Three-phase circuits'],['cs-control','Control systems'],['cs-control-detail','Control systems: textbook detail'],['cs-signals','Signals and DSP'],['cs-measurements','Measurements'],['cs-transducers','Transducers and sensors'],['cs-emf','Electromagnetics'],['cs-materials','Electrical materials']],
 'Mathematics':[['ma-linear-algebra','Linear algebra'],['ma-calculus','Calculus and vector calculus'],['ma-differential','Differential equations'],['ma-complex','Complex variables'],['ma-probability','Probability and statistics'],['ma-numerical','Numerical methods'],['maths','Formula sheet (last day)']]};
// version stamp so browsers never pair a new page with an old saved style or script
const ver=f=>require('crypto').createHash('md5').update(fs.readFileSync(path.join(root,f))).digest('hex').slice(0,8);
const cssV=ver('assets/style.css'),jsV=ver('assets/app.js'),askV=ver('assets/ask.js');
const has=id=>fs.existsSync(path.join(src,id+'.md'));
const slug=t=>t.replace(/@@M\d+@@|<[^>]+>|&\w+;/g,' ').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const terms=require('./terms.js');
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
 return back(link(out.join('\n')));}
// link the first use of a key term in each section to where it is explained
let page='';const linked=new Set();
function link(html){let sec='',skip=0,done=new Set();
 return html.split(/(<[^>]+>)/).map(x=>{
  if(/^<h2[\s>]/.test(x))done=new Set();
  if(x[0]==='<'){if(/^<(a|h[1-6]|summary|figure|svg|code)[\s>]/.test(x))skip++;else if(/^<\/(a|h[1-6]|summary|figure|svg|code)>/.test(x))skip--;
   return x}
  if(skip){const last=x;if(skip===1&&last.trim()){sec=slug(last)}return x}
  const hits=[];
  for(const [re,pg,anchor] of terms){const key=pg+'#'+anchor;
   if(done.has(key)||(pg===page&&sec===anchor))continue;
   const m=x.match(re);if(!m)continue;
   const a=m.index,b=a+m[0].length;if(hits.some(q=>a<q.b&&b>q.a))continue;
   done.add(key);hits.push({a,b,h:`<a class="xref" href="${pg}.html#${anchor}">${m[0]}</a>`})}
  hits.sort((p,q)=>q.a-p.a).forEach(q=>x=x.slice(0,q.a)+q.h+x.slice(q.b));
  return x}).join('');}
for(const [id,title] of pages){
 page=id;let body=render(fs.readFileSync(path.join(src,id+'.md'),'utf8'));
 const toc=[],side=[],seen={};
 body=body.replace(/<(h[23])>([\s\S]*?)<\/\1>/g,(_,h,t)=>{let a=slug(t.replace(/<span class="tag">[^<]*<\/span>/g,' ').replace(/<span class="katex[\s\S]*<\/span>/g,' '))||'s';if(seen[a])a+='-'+(++seen[a]);else seen[a]=1;if(h==='h2')toc.push(`<a class="sub" href="#${a}">${t}</a>`);side.push(`<a class="${h}" href="#${a}">${t.replace(/<span class="tag">[^<]*<\/span>/g,'')}</a>`);return `<${h} id="${a}">${t}</${h}>`});
 if(id==='index')body=body.replace('</h1>','</h1>\n<div id="resume" hidden></div>');
 const aside=id==='index'||!side.length?'':`<aside class="toc"><p>On this page</p>${side.join('')}</aside>`;
 body=body.replace(/<table>/g,'<div class="scroll"><table>').replace(/<\/table>/g,'</table></div>');
 let nav=`<a class="${id==='index'?'here':''}" href="index.html">Home</a>`;
 for(const [g,l] of Object.entries(groups)){const open=l.some(p=>p[0]===id)||(id==='index'&&g==='Power systems');
  nav+=`<details${open?' open':''}><summary>${g}</summary>`+l.map(([p,t])=>has(p)?`<a class="${p===id?'here':''}" href="${p}.html">${t}</a>${p===id?toc.join(''):''}`:`<span class="soon">${t} (coming)</span>`).join('')+'</details>'}
 fs.writeFileSync(path.join(root,id+'.html'),`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · EE Notes</title><link rel="stylesheet" href="assets/katex.min.css"><link rel="stylesheet" href="assets/style.css?v=${cssV}"></head>
<body><header><button id="menu" aria-label="Menu">☰</button><a href="index.html">EE Notes</a><span>${title}</span><button id="open">Open all</button><button id="theme">Light / dark</button></header>
<div class="wrap"><nav>${nav}</nav><main>${body}</main>${aside}</div><button id="back" hidden>← Back to where I was</button><script src="assets/app.js?v=${jsV}"></script><script src="assets/ask.js?v=${askV}"></script></body></html>`);
 console.log(id,'ok');}
