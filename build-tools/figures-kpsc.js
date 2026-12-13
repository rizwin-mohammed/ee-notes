const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" fill="none" stroke="currentColor" stroke-width="1.6" role="img">${b.replace(/<text /g,'<text stroke="none" ')}</svg>`;
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const L=(a,b,c,d,x='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${x}/>`;
const path=(p,c='acc')=>`<path d="${p.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('')}" class="${c}"/>`;
const fn=(x0,w,y0,a,f)=>path(Array.from({length:201},(_,i)=>{const x=i/200;return[x0+w*x,y0-a*f(x)]}));
const coil=(x,y,n)=>`<path d="M${x} ${y}${'a9 9 0 0 1 18 0'.repeat(n)}"/>`;
exports.waveforms=(()=>{const s=x=>Math.sin(2*Math.PI*x),list=[['sine',s],['half-wave',x=>Math.max(0,s(x))],['full-wave',x=>Math.abs(s(x))],['square',x=>x<.5?1:-1],['triangle',x=>x<.25?4*x:x<.75?2-4*x:4*x-4]];
 return svg(600,110,list.map(([n,f],i)=>{const x=10+i*118;return L(x,50,x+105,50)+fn(x,100,50,32,f)+T(x+52,104,n)}).join(''))})();
exports.discharge=(()=>{const pts=[];for(let i=0;i<=200;i++){const q=i/200,v=2.1-.08*(1-Math.exp(-q*25))-.14*q-Math.exp((q-1)*18)*.35;pts.push([50+360*q,200-(v-1.5)*240])}
 return svg(540,240,L(50,200,430,200)+L(50,200,50,20)+T(440,205,'Ah taken out','','start')+T(58,18,'cell voltage','','start')+path(pts)+L(50,200-(1.75-1.5)*240,410,200-(1.75-1.5)*240,'stroke-dasharray="5 4"')+T(200,200-(1.75-1.5)*240-6,'end voltage: stop here'))})();
exports.stepper=(()=>{const c=[150,110];let b=`<circle cx="150" cy="110" r="90"/>`;['A','B','C','A′','B′','C′'].forEach((n,i)=>{const a=-Math.PI/2+i*Math.PI/3,x=c[0]+72*Math.cos(a),y=c[1]+72*Math.sin(a);b+=`<circle cx="${x}" cy="${y}" r="14" class="${n[0]==='A'?'acc':''}"/>`+T(x,y+5,n)});
 b+=L(150,62,150,158,'stroke-width="12" class="red"')+L(102,110,198,110,'stroke-width="12" class="red"')+T(285,80,'6 stator poles, 4 rotor teeth','','start')+T(285,110,'A on: a tooth sits under A','tacc','start')+T(285,140,'then B: rotor moves one step','','start')+T(285,170,'step = 360°/(3 × 4) = 30°','','start');return svg(520,220,b)})();
exports.duty=(()=>{const g=(x0,name,segs)=>{let t=0,th=0,pts=[[x0,150]],x=x0;segs.forEach(([d,on])=>{for(let i=0;i<d;i++){th+=((on?100:0)-th)*.04;x+=1.1;pts.push([x,150-th])}});return L(x0,150,x0+170,150)+L(x0,150,x0,30)+path(pts)+T(x0+85,172,name)};
 return svg(600,180,g(20,'S1 continuous',[[150,1]])+g(220,'S2 short time',[[40,1],[110,0]])+g(420,'S3 intermittent',[[25,1],[25,0],[25,1],[25,0],[25,1],[25,0]]))})();
exports.lvdt=(()=>svg(560,215,coil(190,60,6)+coil(60,140,5)+coil(360,140,5)+T(244,35,'primary (AC supply)')+T(105,175,'secondary 1')+T(405,175,'secondary 2')+`<rect x="150" y="90" width="190" height="24" class="red"/>`+T(245,107,'movable core','tred')+L(340,102,450,102)+T(455,107,'displacement','','start')+L(150,140,360,140)+T(255,200,'secondaries joined in opposition: e = e1 − e2')))();
