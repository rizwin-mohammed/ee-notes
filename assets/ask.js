/* Ask Claude: select text on any page, click "Ask Claude", chat in a side panel.
   With your own API key (stored only in this browser) answers appear here.
   Without a key, the button opens claude.ai with the question and page context filled in. */
(()=>{
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return window['_'+k]=v===undefined?window['_'+k]||'':v}};
const MODEL_DEFAULT='claude-sonnet-5-5';
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let hist=[],ctx={text:'',where:''},busy=false,katexReady=null;

/* floating button on selection */
const fab=el('button','ask-fab','Ask Claude');fab.hidden=true;fab.type='button';
document.body.appendChild(fab);
/* permanent tab */
const tab=el('button','ask-tab','Ask Claude');tab.type='button';document.body.appendChild(tab);

/* panel */
const P=el('aside','ask-panel');P.hidden=true;
P.innerHTML=`<div class="ask-head"><b>Ask Claude</b><span class="ask-sp"></span><button type="button" class="ask-ico" data-a="set" title="Settings">⚙</button><button type="button" class="ask-ico" data-a="clr" title="New conversation">↺</button><button type="button" class="ask-ico" data-a="x" title="Close">✕</button></div>
<div class="ask-set" hidden><label>Anthropic API key <input type="password" class="ask-key" placeholder="sk-ant-…" autocomplete="off"></label><label>Model <input class="ask-model"></label><p>The key is kept only in this browser (localStorage) and is sent only to api.anthropic.com. Without a key, Send opens claude.ai instead. Use a key with a spending limit, and do not use it on a shared computer.</p><button type="button" data-a="save">Save</button> <button type="button" data-a="forget">Remove key</button></div>
<div class="ask-ctx" hidden><div class="ask-ctxh"><span>Selected text</span><button type="button" class="ask-ico" data-a="noctx" title="Remove">✕</button></div><div class="ask-ctxt"></div></div>
<div class="ask-log"></div>
<div class="ask-in"><textarea rows="3" placeholder="Ask about the selected text or this page… (Ctrl+Enter to send)"></textarea><div class="ask-row"><button type="button" data-a="send">Send</button><button type="button" data-a="cl" title="Open in claude.ai with this question">Open in claude.ai</button></div></div>`;
document.body.appendChild(P);
const $=s=>P.querySelector(s),log=$('.ask-log'),ta=$('textarea');

function pageInfo(){const h=document.querySelector('main h1');return (h?h.textContent:document.title).trim()}
function nearestHeading(node){let n=node.nodeType===1?node:node.parentElement;while(n&&n!==document.body){let p=n;while(p=p.previousElementSibling){if(/^H[1-4]$/.test(p.tagName))return p.textContent.trim()}n=n.parentElement}return ''}
function selText(sel){const frag=sel.getRangeAt(0).cloneContents();frag.querySelectorAll('.katex').forEach(k=>{const a=k.querySelector('annotation[encoding="application/x-tex"]');k.replaceWith(document.createTextNode(a?' $'+a.textContent+'$ ':k.textContent))});const d=el('div');d.appendChild(frag);return (d.textContent||'').replace(/\s+\n/g,'\n').replace(/[ \t]+/g,' ').trim()}
function setCtx(text,where){ctx={text:text.slice(0,4000),where};const c=$('.ask-ctx');c.hidden=!ctx.text;$('.ask-ctxt').textContent=ctx.text.length>400?ctx.text.slice(0,400)+'…':ctx.text}

let pending=null;
document.addEventListener('selectionchange',()=>{
 const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount){if(!fab.matches(':hover'))fab.hidden=true;return}
 const r=s.getRangeAt(0),a=r.commonAncestorContainer,n=a.nodeType===1?a:a.parentElement;
 if(!n||!n.closest('main')){fab.hidden=true;return}
 const rc=r.getBoundingClientRect();if(!rc.width&&!rc.height){fab.hidden=true;return}
 pending={text:selText(s),where:nearestHeading(a)};
 fab.style.top=Math.max(8,rc.top-40)+'px';fab.style.left=Math.min(innerWidth-120,Math.max(8,rc.left))+'px';fab.hidden=false});
fab.onmousedown=e=>e.preventDefault();
fab.onclick=()=>{if(pending)setCtx(pending.text,pending.where);fab.hidden=true;openP();ta.focus()};
tab.onclick=()=>P.hidden?openP():closeP();
function openP(){P.hidden=false;document.body.classList.add('ask-open');tab.hidden=true;if(!LS('ask_key'))showHint()}
function closeP(){P.hidden=true;document.body.classList.remove('ask-open');tab.hidden=false}
function showHint(){if(log.children.length)return;add('a','Select any text or equation on the page and click <b>Ask Claude</b>, then type your question. To get answers right here, add your API key under ⚙. Without a key, <b>Send</b> opens claude.ai with your question and the page context ready.',true)}

function loadKatex(){if(katexReady)return katexReady;katexReady=new Promise(res=>{const base='https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js';const s=el('script');s.src='https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js';s.onload=()=>{const t=el('script');t.src=base;t.onload=()=>res(true);t.onerror=()=>res(false);document.head.appendChild(t)};s.onerror=()=>res(false);document.head.appendChild(s)});return katexReady}
function md(t){let h=esc(t);h=h.replace(/```([\s\S]*?)```/g,(m,c)=>'<pre>'+c.replace(/^\w*\n/,'')+'</pre>').replace(/`([^`\n]+)`/g,'<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/^#{1,4} (.*)$/gm,'<b>$1</b>').replace(/^\s*[-*] (.*)$/gm,'• $1').replace(/\n/g,'<br>');return h}
function add(role,text,raw){const m=el('div','ask-m '+role);m.innerHTML=raw?text:md(text);log.appendChild(m);log.scrollTop=log.scrollHeight;if(!raw)typeset(m);return m}
function typeset(m){loadKatex().then(ok=>{if(ok&&window.renderMathInElement)try{renderMathInElement(m,{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false},{left:'$',right:'$',display:false}],throwOnError:false})}catch(e){}})}

function system(){return 'You are a patient electrical-engineering tutor helping a student who is preparing for a PhD interview and for GATE EE, Kerala PSC and KSEB exams. Explain with the reason behind each step, derive formulas line by line, define every symbol with units, and use LaTeX with $...$ for maths. If something in the notes looks wrong, say so plainly. Keep answers focused. The student is reading the page titled "'+pageInfo()+'"'+(ctx.where?', section "'+ctx.where+'"':'')+' of their own revision notes.'}
function userMsg(q){return (ctx.text?'Selected text from the page:\n"""\n'+ctx.text+'\n"""\n\n':'')+q}

async function send(){
 const q=ta.value.trim();if(!q||busy)return;const key=LS('ask_key');
 if(!key){copyOnly(q);return}
 busy=true;ta.value='';add('u',q);const content=userMsg(q);hist.push({role:'user',content});
 setCtx('',''); /* context is sent with the first message only */
 const w=add('a','Thinking…',true);
 try{
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:LS('ask_model')||MODEL_DEFAULT,max_tokens:2500,system:system(),messages:hist})});
  const j=await r.json();
  if(!r.ok)throw new Error((j.error&&j.error.message)||('HTTP '+r.status));
  const out=(j.content||[]).filter(b=>b.type==='text').map(b=>b.text).join('\n');
  hist.push({role:'assistant',content:out});w.innerHTML=md(out);typeset(w);
 }catch(e){hist.pop();w.className='ask-m err';w.textContent='Could not get an answer: '+e.message+'. Check the key and model name under ⚙.'}
 busy=false;log.scrollTop=log.scrollHeight}
function prompt(q){return 'I am studying electrical engineering from my own revision notes (page: "'+pageInfo()+'"'+(ctx.where?', section: "'+ctx.where+'"':'')+').\n\n'+(ctx.text?'Selected text:\n"""\n'+ctx.text+'\n"""\n\n':'')+'My question: '+q+'\n\nPlease explain step by step, derive any formulas line by line, and define each symbol.'}
function copyOnly(q){const p=prompt(q);try{navigator.clipboard.writeText(p).catch(()=>{})}catch(e){}
 add('u',q);ta.value='';setCtx('','');
 add('a','No API key is saved, so I cannot show the answer here: a web page cannot read your claude.ai chats. The question and page context are <b>copied</b>. Paste it into your one open Claude chat, or click <b>Open in claude.ai</b>. To get answers inside this panel (no new chats), add an API key under ⚙.',true)}
function openClaude(q){q=q||ta.value.trim();if(!q){ta.focus();return}const p=prompt(q);try{navigator.clipboard.writeText(p).catch(()=>{})}catch(e){}
 const u='https://claude.ai/new?q='+encodeURIComponent(p);open(u.length<7500?u:'https://claude.ai/new','ask-claude-tab');
 add('a','Opened claude.ai in a new tab. The question and page context were also copied to your clipboard, in case the tab opens empty: paste it there.',true)}

P.onclick=e=>{const a=e.target.dataset&&e.target.dataset.a;if(!a)return;
 if(a==='x')closeP();
 else if(a==='clr'){hist=[];log.innerHTML='';setCtx('','');showHint()}
 else if(a==='noctx')setCtx('','');
 else if(a==='send')send();
 else if(a==='cl')openClaude();
 else if(a==='set'){const s=$('.ask-set');s.hidden=!s.hidden;$('.ask-key').value=LS('ask_key');$('.ask-model').value=LS('ask_model')||MODEL_DEFAULT}
 else if(a==='save'){LS('ask_key',$('.ask-key').value.trim()||null);LS('ask_model',$('.ask-model').value.trim()||null);$('.ask-set').hidden=true;add('a','Saved. Answers will now appear here.',true)}
 else if(a==='forget'){LS('ask_key',null);$('.ask-key').value='';add('a','Key removed from this browser.',true)}};
ta.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();send()}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!P.hidden)closeP()});
})();
