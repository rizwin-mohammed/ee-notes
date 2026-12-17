// power-system page figures (load flow etc.)
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" fill="none" stroke="currentColor" stroke-width="1.6" role="img">${b.replace(/<text /g,'<text stroke="none" ')}</svg>`;
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const L=(a,b,c,d,x='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${x}/>`;
const dash='stroke-dasharray="5 4"';
const arr=(a,b,c,d,cls='')=>L(a,b,c,d,`class="${cls}"`)+`<path d="M-8 -4.5L0 0L-8 4.5" transform="translate(${c} ${d}) rotate(${Math.atan2(d-b,c-a)*180/Math.PI})" class="${cls}"/>`;
const dot=(x,y,c='')=>`<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor" class="${c}"/>`;
const circ=(x,y,r,c='')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const rect=(x,y,w,h,s='',cls='',fo=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="${cls}" ${fo?`style="fill:currentColor;fill-opacity:${fo}"`:'style="fill:var(--bg)"'}/>`+(s?T(x+w/2,y+h/2+5,s):'');
const bus=(x,y,w)=>`<rect x="${x}" y="${y-3}" width="${w}" height="6" fill="currentColor" stroke="none"/>`;
const gnd=(x,y)=>L(x,y,x,y+8)+L(x-10,y+8,x+10,y+8)+L(x-6,y+13,x+6,y+13)+L(x-2,y+18,x+2,y+18);
const path=(pts,c='')=>`<path d="${pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')}" class="${c}"/>`;
const P=(x0,y0,w,h,xa,xb,ya,yb)=>{const X=x=>x0+(x-xa)/(xb-xa)*w,Y=y=>y0+h-(y-ya)/(yb-ya)*h;
 return{X,Y,axes:(xl,yl='')=>arr(x0,y0+h,x0+w+8,y0+h)+arr(x0,y0+h,x0,y0-8)+T(x0+w+12,y0+h+5,xl,'','start')+T(x0+8,y0-6,yl,'','start'),
 curve:(f,c='acc',a=xa,b=xb)=>path(Array.from({length:201},(_,i)=>{const x=a+(b-a)*i/200;return[X(x),Y(Math.max(ya,Math.min(yb,f(x))))]}),c)}};

// 1. three-bus system with bus types
exports.lfsys=(()=>{let b=bus(40,90,100)+bus(380,90,100)+bus(210,230,100);
 b+=circ(90,40,16)+T(90,45,'G')+L(90,56,90,87)+circ(430,40,16)+T(430,45,'G')+L(430,56,430,87)
  +L(140,90,380,90)+L(110,93,225,227)+L(410,93,295,227)
  +T(260,80,'line 1–2')+T(150,160,'line 1–3','','end')+T(372,160,'line 2–3','','start')
  +arr(260,236,260,270,'red')+T(272,262,'load  P + jQ','tred','start')
  +T(28,95,'1','tacc','end')+T(492,95,'2','tacc','start')+T(200,235,'3','tacc','end')
  +T(20,298,'bus 1  SLACK:  |V| and δ are given; P and Q are found at the end','tacc','start')
  +T(20,318,'bus 2  PV (generator):  P and |V| are given; Q and δ are found','tacc','start')
  +T(20,338,'bus 3  PQ (load):  P and Q are given; |V| and δ are found','tacc','start');
 return svg(540,350,b)})();
// 2. one bus with branches: building Ybus
exports.lfbus=(()=>{let b=L(40,130,150,130)+arr(50,118,120,118,'red')+T(80,108,'I_i  (injected)','tred','middle')+`<rect x="150" y="20" width="6" height="150" fill="currentColor" stroke="none"/>`;
 [[70,'1','y_i1'],[130,'2','y_i2'],[190,'3','y_i3']].forEach(([Y,n,yy])=>{b+=L(156,Y,300,Y)+`<rect x="300" y="${Y-3}" width="6" height="6" fill="currentColor" stroke="none"/>`+rect(206,Y-10,50,20,yy)+T(316,Y+5,'bus '+n+',  V'+'₁₂₃'[n-1],'','start')+arr(166,Y-14,196,Y-14,'acc')+T(181,Y-19,'I_i'+n,'tacc')});
 b+=L(153,170,153,205)+rect(133,205,40,20,'y_i0')+gnd(153,225)+T(200,235,'shunt to ground (line charging, capacitor)','','start')+T(160,14,'bus i,  voltage V_i','','start')
  +T(20,285,'KCL at bus i:','','start')+T(20,305,'I_i = y_i0 V_i + y_i1 (V_i − V₁) + y_i2 (V_i − V₂) + y_i3 (V_i − V₃)','tacc','start');
 return svg(640,320,b)})();
// 3. Gauss-Seidel flowchart
exports.lfgs=(()=>{const bx=(x,y,w,h,s)=>rect(x,y,w,h)+s.split('/').map((t,i,a)=>T(x+w/2,y+h/2+4+(i-(a.length-1)/2)*16,t)).join('');
 const dm=(x,y,w,h,s)=>`<path d="M${x} ${y-h/2}L${x+w/2} ${y}L${x} ${y+h/2}L${x-w/2} ${y}Z"/>`+T(x,y+4,s);
 let b=bx(105,8,280,46,'Form Ybus, flat start V = 1∠0°/read P, Q and V for every bus')+arr(245,54,245,76)
  +bx(105,76,280,32,'next bus i = 2, 3 … n  (skip the slack)')+arr(245,108,245,128)
  +dm(245,160,130,64,'PV bus?')+T(318,152,'yes','tacc','start')+arr(310,160,375,160)+bx(375,136,200,48,'compute Q_i; if it breaks its/limit, treat the bus as PQ')+L(475,184,475,226)+L(475,226,245,226)
  +T(252,205,'no','tacc','start')+arr(245,192,245,212)+bx(105,212,280,40,'V_i ← new value from the formula/(use the newest V of the other buses)')+arr(245,252,245,274)
  +dm(245,306,150,64,'more buses?')+T(165,298,'yes','tacc','end')+L(170,306,60,306)+L(60,306,60,92)+arr(60,92,103,92)+T(252,346,'no','tacc','start')
  +arr(245,338,245,358)+dm(245,390,190,64,'max |ΔV| < ε ?')+T(345,382,'no: next iteration','tacc','start')+L(340,390,620,390)+L(620,390,620,92)+arr(620,92,387,92)+T(252,430,'yes','tacc','start')+arr(245,422,245,446)
  +bx(105,446,280,40,'slack P, Q; line flows; losses');
 return svg(660,498,b)})();
// 4. Newton's method in one variable
exports.lfnr=(()=>{const p=P(50,20,420,230,0,3.2,-2.6,8),f=x=>x*x-2;const x0=3,x1=x0-f(x0)/(2*x0),x2=x1-f(x1)/(2*x1);
 const tan=(x,c)=>{const m=2*x,y0=f(x);return L(p.X(x),p.Y(y0),p.X(x-y0/m),p.Y(0),`class="${c}" stroke-width="2"`)};
 let b=p.axes('x','f(x)')+p.curve(f)+L(p.X(x0),p.Y(0),p.X(x0),p.Y(f(x0)),dash)+tan(x0,'red')+L(p.X(x1),p.Y(0),p.X(x1),p.Y(f(x1)),dash)+tan(x1,'red')
  +dot(p.X(x0),p.Y(f(x0)))+dot(p.X(x1),p.Y(f(x1)))+dot(p.X(Math.SQRT2),p.Y(0),'acc')
  +T(p.X(x0),p.Y(0)+18,'x₀ = 3')+T(p.X(x1),p.Y(0)+18,'x₁ = '+x1.toFixed(2))+T(p.X(Math.SQRT2)-4,p.Y(0)-10,'root','tacc','end')
  +T(p.X(2.0),p.Y(5.6),'tangent at x₀','tred','start')+T(p.X(.15),p.Y(6.2),'f(x) = x² − 2','tacc','start')
  +T(490,60,'1  tangent at the guess:','','start')+T(490,80,'    f(x₀) + f′(x₀)Δx = 0','','start')+T(490,105,'2  Δx = − f(x₀) / f′(x₀)','','start')+T(490,130,'3  new guess x₁ = x₀ + Δx','','start')+T(490,155,'4  repeat from x₁','','start')
  +T(490,195,'x₂ = '+x2.toFixed(4),'tacc','start')+T(490,215,'√2 = 1.4142','tacc','start');
 return svg(760,285,b)})();
// 5. Jacobian blocks
exports.lfjac=(()=>{let b=T(60,22,'ΔP','tacc')+T(60,36,'(n−1)','','middle')+T(60,150,'ΔQ','tacc')+T(60,164,'(n−1−m)','','middle');
 const x0=120,y0=40,w1=190,w2=130,h1=110,h2=80;
 b+=rect(x0,y0,w1,h1,'','',.12)+rect(x0+w1,y0,w2,h1,'','red',.04)+rect(x0,y0+h1,w1,h2,'','red',.04)+rect(x0+w1,y0+h1,w2,h2,'','',.12)
  +T(x0+w1/2,y0+h1/2-6,'J₁ = ∂P/∂δ')+T(x0+w1/2,y0+h1/2+14,'large','tacc')
  +T(x0+w1+w2/2,y0+h1/2-6,'J₂ = ∂P/∂|V|')+T(x0+w1+w2/2,y0+h1/2+14,'small','tred')
  +T(x0+w1/2,y0+h1+h2/2-6,'J₃ = ∂Q/∂δ')+T(x0+w1/2,y0+h1+h2/2+14,'small','tred')
  +T(x0+w1+w2/2,y0+h1+h2/2-6,'J₄ = ∂Q/∂|V|')+T(x0+w1+w2/2,y0+h1+h2/2+14,'large','tacc')
  +T(x0+w1/2,y0-8,'Δδ  (n−1)','tacc')+T(x0+w1+w2/2,y0-8,'Δ|V|  (n−1−m)','tacc')
  +T(x0+(w1+w2)/2,y0+h1+h2+24,'n buses, 1 slack, m PV buses: total (2n − 2 − m) × (2n − 2 − m)','','middle')
  +T(x0+(w1+w2)/2,y0+h1+h2+44,'transmission lines (X ≫ R): J₂, J₃ ≈ 0, so P–δ and Q–|V| decouple','tred','middle');
 return svg(560,290,b)})();

// 6. convergence
exports.lfconv=(()=>{const gs=[0.5,0.058,0.00623,0.000795,8.76e-05,1.12e-05,1.23e-06,1.58e-07],nr=[0.5,0.032,0.000321,3.27e-08,7.22e-16];
 const p=P(60,30,400,220,0,7,-16,1);const lg=v=>Math.max(-16,Math.log10(v));
 let b=p.axes('iteration','log₁₀ mismatch')+path(gs.map((v,i)=>[p.X(i),p.Y(lg(v))]),'red')+path(nr.map((v,i)=>[p.X(i),p.Y(lg(v))]),'acc');
 gs.forEach((v,i)=>b+=dot(p.X(i),p.Y(lg(v)),'red'));nr.forEach((v,i)=>b+=dot(p.X(i),p.Y(lg(v)),'acc'));
 for(let k=0;k<=7;k++)b+=T(p.X(k),p.Y(-16)+16,k);
 [0,-4,-8,-12].forEach(v=>b+=L(p.X(0)-4,p.Y(v),p.X(0),p.Y(v))+T(p.X(0)-8,p.Y(v)+4,v,'','end'));
 b+=T(p.X(3.4),p.Y(-1.5),'Gauss–Seidel: about one','tred','start')+T(p.X(3.4),p.Y(-2.9),'digit gained per step','tred','start')+T(p.X(0.5),p.Y(-12.5),'Newton–Raphson: correct','tacc','start')+T(p.X(0.5),p.Y(-13.9),'digits double each step','tacc','start');
 return svg(640,285,b)})();

// 7. DC load flow example
exports.lfdc=(()=>{let b=bus(40,90,80)+bus(380,90,80)+bus(210,230,80);
 b+=L(120,90,380,90)+L(80,93,230,227)+L(420,93,290,227)
  +T(250,76,'X = 0.1')+T(145,172,'X = 0.2','','end')+T(375,172,'X = 0.25','','start')
  +arr(190,104,320,104,'acc')+T(255,122,'0.836','tacc')+arr(122,130,160,164,'acc')+T(178,148,'0.464','tacc','start')+arr(382,130,348,160,'acc')+T(332,148,'0.036','tacc','end')
  +T(80,56,'bus 1 (slack)')+T(80,72,'δ₁ = 0','tacc')+T(420,56,'bus 2')+T(420,72,'δ₂ = −0.0836 rad','tacc')
  +arr(450,100,450,134,'red')+T(460,124,'0.8 pu load','tred','start')
  +arr(260,238,260,270,'red')+T(272,266,'0.5 pu load','tred','start')+T(200,252,'bus 3: δ₃ = −0.0927 rad','tacc','end');
 return svg(560,290,b)})();

// 8. Zbus building (4 operations)
exports.lfzbus=(()=>{const net=(x,y)=>rect(x,y,110,60,'','',.06)+T(x+55,y+26,'existing')+T(x+55,y+44,'network');
 const ref=(x,y)=>L(x,y,x,y+6)+L(x-9,y+6,x+9,y+6)+L(x-5,y+11,x+5,y+11);
 let b=T(145,16,'1  new bus p to reference','tacc')+net(20,36)+dot(180,57)+T(178,48,'p','','end')+L(180,57,190,57)+rect(190,46,50,22,'z_b','red')+L(240,57,262,57)+L(262,57,262,90)+ref(262,90)
  +T(445,16,'2  new bus p from old bus k','tacc')+net(320,36)+dot(430,57)+T(424,48,'k','','end')+L(430,57,460,57)+rect(460,46,50,22,'z_b','red')+L(510,57,530,57)+dot(530,57)+T(540,52,'p','','start')
  +T(145,150,'3  old bus k to reference','tacc')+net(20,196)+dot(130,226)+T(124,217,'k','','end')+L(130,226,190,226)+rect(190,215,50,22,'z_b','red')+L(240,226,262,226)+L(262,226,262,250)+ref(262,250)
  +T(445,150,'4  element z_b between old buses j and k','tacc')+net(320,196)+dot(350,196)+dot(400,196)+T(344,186,'j','','end')+T(406,186,'k')+L(350,196,350,172)+L(350,172,358,172)+rect(358,160,34,24,'z_b','red')+L(392,172,400,172)+L(400,172,400,196)
  +T(300,286,'the added element is drawn in red','tred');
 return svg(600,300,b)})();

// 9. network graph: tree, twigs, links
exports.lfgraph=(()=>{const N=[[80,130,'0'],[260,40,'1'],[260,220,'2'],[440,130,'3']];
 const E=[[0,1,1,1,.5],[0,2,2,1,.5],[1,3,3,1,.5],[2,3,4,0,.5],[1,2,5,0,.22],[0,3,6,0,.28]];
 let b='';E.forEach(([a,c,n,tw,f])=>{const[ax,ay]=N[a],[cx,cy]=N[c];
  b+=L(ax,ay,cx,cy,tw?'class="acc" stroke-width="3.5"':`class="red" ${dash}`)+circ(ax+(cx-ax)*f,ay+(cy-ay)*f,10,'')+T(ax+(cx-ax)*f,ay+(cy-ay)*f+4,n)});
 N.forEach(([x,y,s2])=>b+=circ(x,y,17,'')+T(x,y+5,s2));
 b+=T(80,168,'reference','','middle')+T(10,262,'n = 4 nodes, e = 6 edges (numbered in the small circles)','','start')+T(10,282,'tree (blue): 3 twigs = n − 1','tacc','start')+T(270,282,'links (red dashed): e − n + 1 = 3','tred','start');
 return svg(520,295,b)})();

// 10. state estimation: weighted average and J(x)
exports.lfse=(()=>{const J=x=>Math.pow((1.02-x)/.01,2)+Math.pow((0.98-x)/.02,2);
 const p=P(60,30,400,200,0.97,1.03,0,40);let b=p.axes('x (pu)','J(x)')+p.curve(J);
 b+=L(p.X(1.012),p.Y(0),p.X(1.012),p.Y(J(1.012)),dash)+dot(p.X(1.012),p.Y(J(1.012)),'acc')+T(p.X(1.012),p.Y(0)+18,'x̂ = 1.012','tacc')
  +dot(p.X(1.02),p.Y(0),'red')+T(p.X(1.02),p.Y(0)+34,'z₁ = 1.02 (σ 0.01)','tred')+dot(p.X(0.98),p.Y(0),'red')+T(p.X(0.98)+10,p.Y(0)+34,'z₂ = 0.98 (σ 0.02)','tred')
  +T(p.X(1.0)-60,p.Y(19),'J(x) = Σ (zᵢ − x)² / σᵢ²','tacc','start')+T(p.X(1.012)-12,p.Y(J(1.012))-34,'minimum J = 3.2','tacc','end');
 return svg(560,300,b)})();

// 11. backward / forward sweep
exports.lfbfs=(()=>{let b=bus(40,80,6)+bus(220,80,6)+bus(400,80,6);
 b+=L(46,80,100,80)+rect(100,68,60,24,'Z₀₁','')+L(160,80,220,80)+L(226,80,280,80)+rect(280,68,60,24,'Z₁₂','')+L(340,80,400,80)
  +T(43,56,'source','tacc')+T(43,40,'V₀ = 1∠0°')+T(223,60,'bus 1')+T(403,60,'bus 2')
  +arr(223,86,223,125,'red')+T(233,120,'S₁','tred','start')+arr(403,86,403,125,'red')+T(413,120,'S₂','tred','start')
  +arr(330,160,60,160,'red')+T(195,152,'BACKWARD: currents','tred')+T(195,182,'I₁₂ = (S₂ / V₂)*','')+T(195,200,'I₀₁ = I₁₂ + (S₁ / V₁)*','')
  +arr(60,240,330,240,'acc')+T(195,232,'FORWARD: voltages','tacc')+T(195,260,'V₁ = V₀ − Z₀₁ I₀₁','')+T(195,278,'V₂ = V₁ − Z₁₂ I₁₂','');
 return svg(500,292,b)})();
