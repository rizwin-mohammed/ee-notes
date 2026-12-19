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

// ---------- distribution ----------
const house=(x,y)=>`<path d="M${x-10} ${y}L${x} ${y-9}L${x+10} ${y}V${y+12}H${x-10}Z"/>`;
exports.dsfeeder=(()=>{let b=rect(10,50,90,56,'substation')+L(100,78,250,78,'stroke-width="4"')+T(175,66,'feeder','tacc')+T(175,102,'no tappings, same current','')+T(175,120,'sized by current (heating)','')
 +dot(250,78)+L(250,78,610,78,'stroke-width="2.5" class="red"')+T(430,44,'distributor: tapped all along,','tred')+T(430,62,'sized by voltage drop','tred');
 [300,380,460,540].forEach(x=>{b+=dot(x,78)+L(x,78,x,122)+house(x,138)});
 b+=T(420,175,'consumers, each joined by a service main','','middle');
 return svg(640,190,b)})();
exports.dsconc=(()=>{const x0=60,xs=[150,300,460],end=540;let b=bus(x0-6,60,6)+T(x0,40,'A','tacc')+L(x0,60,end,60,'stroke-width="3"');
 const ld=['I₁','I₂','I₃'];xs.forEach((x,i)=>b+=dot(x,60)+arr(x,64,x,104,'red')+T(x+12,98,ld[i],'tred','start')+T(x,124,'distance l'+'₁₂₃'[i]));
 b+=T((x0+xs[0])/2,50,'I₁+I₂+I₃','tacc')+T((xs[0]+xs[1])/2,50,'I₂+I₃','tacc')+T((xs[1]+xs[2])/2,50,'I₃','tacc');
 const sl=[6,3,1],xx=[x0,xs[0],xs[1],xs[2]];let v=0,vp=[[x0,170]];for(let i=0;i<3;i++){v+=sl[i]*(xx[i+1]-xx[i])*.06;vp.push([xx[i+1],170+v])}
 b+=arr(x0,160,x0,300)+arr(x0,300,end+10,300)+T(x0-8,170,'V_A','tacc','end')+path(vp,'acc')+T(end+16,304,'x','','start')+T(x0-8,230,'V','','end');
 vp.forEach(q=>b+=dot(q[0],q[1],'acc'));
 b+=T(120,vp[1][1]+30,'steep: carries I₁+I₂+I₃','tred','start')+T(260,vp[2][1]+30,'less steep','tred','start')+T(400,vp[3][1]+30,'gentle: carries I₃','tred','start')+T(end,vp[3][1]-14,'lowest voltage: far end','tacc','end');
 return svg(620,320,b)})();
exports.dsuni=(()=>{const x0=70,w=420;let b='';
 // a: uniform load
 b+=L(x0,40,x0+w,40,'stroke-width="3"')+T(x0-8,44,'A','tacc','end')+T(x0+w+8,44,'far end','','start')+T(x0+w/2,16,'(a) uniform load i amperes per metre, length L','tacc');
 for(let k=0;k<=14;k++){const x=x0+8+k*(w-16)/14;b+=arr(x,44,x,68,'red')}
 // b: current
 const p1=P(x0,100,w,70,0,1,0,1);b+=p1.axes('x','')+T(x0+w/2,92,'(b) current at x:  I(x) = i (L − x)','tacc')+path([[p1.X(0),p1.Y(1)],[p1.X(1),p1.Y(0)]],'acc')+T(p1.X(0)-6,p1.Y(1)+4,'I = iL','','end')+T(p1.X(.5)+8,p1.Y(.5)-8,'falls in a straight line to 0','','start');
 // c: voltage
 const p2=P(x0,215,w,100,0,1,0,1);b+=p2.axes('x','')+T(x0+w/2,206,'(c) voltage:  V(x) = V_A − i r (L x − x²/2)','tacc')+p2.curve(x=>1-0.5*(2*x-x*x))+T(p2.X(0)-6,p2.Y(1)+4,'V_A','','end')+L(p2.X(1),p2.Y(1),p2.X(1),p2.Y(.5),dash)+arr(p2.X(1)+14,p2.Y(1),p2.X(1)+14,p2.Y(.5),'red')+T(p2.X(1)+22,p2.Y(.72),'IR/2','tred','start')+T(p2.X(.62),p2.Y(.3),'slope zero at the far end (no current left)','','middle');
 return svg(600,345,b)})();
exports.dsboth=(()=>{const x0=60,xs=[140,260,380],end=480;let b=bus(x0-6,70,6)+bus(end,70,6)+L(x0,70,end,70,'stroke-width="3"')+T(x0,92,'A','tacc')+T(end,92,'B','tacc');
 b+=arr(x0,28,x0,64,'acc')+T(x0+10,32,'I_A','tacc','start')+arr(end,28,end,64,'acc')+T(end-10,32,'I_B','tacc','end');
 xs.forEach((x,i)=>b+=dot(x,70)+arr(x,74,x,112,'red')+T(x+10,110,'I'+'₁₂₃'[i],'tred','start')+T(x,134,'l'+'₁₂₃'[i]));
 b+=T(270,160,'like a loaded beam: I_A and I_B are the support reactions','','middle');
 const p=P(60,185,420,110,0,1,0,1);b+=p.axes('x','')+T(p.X(0)-6,p.Y(.9)+4,'V_A','','end');
 const vv=[[0,.92],[.17,.82],[.43,.64],[.72,.54],[1,.92]];
 b+=path(vv.map(([x,y])=>[p.X(x),p.Y(y)]),'acc')+vv.map(([x,y])=>dot(p.X(x),p.Y(y),'acc')).join('')
  +T(p.X(.72),p.Y(.54)+20,'minimum voltage: at the load fed','tred','middle')+T(p.X(.72),p.Y(.54)+36,'from both sides','tred','middle')+T(p.X(1)+8,p.Y(.92)+4,'V_B','','start');
 return svg(600,330,b)})();
exports.dsboth2=(()=>{const p=P(60,40,440,200,0,1,.6,1);let b=p.axes('x / L','V');
 const eq=x=>0.95-0.8*(x*(1-x)),ne=x=>0.98-0.8*(x*(1-x))-0.12*x;
 b+=p.curve(eq,'acc')+p.curve(ne,'red')+L(p.X(.5),p.Y(.6),p.X(.5),p.Y(eq(.5)),dash)+dot(p.X(.5),p.Y(eq(.5)),'acc')
  +T(p.X(.5),p.Y(.6)+16,'L/2','tacc')+T(p.X(.5)-8,p.Y(.66),'V_A = V_B: minimum at the middle,','tacc','end')+T(p.X(.5)-8,p.Y(.63),'drop IR/8','tacc','end')
  +T(p.X(1),p.Y(.75)+0,'V_A > V_B: minimum moves towards B','tred','end')+dot(p.X(.6),p.Y(ne(.6)),'red')+L(p.X(.6),p.Y(.6),p.X(.6),p.Y(ne(.6)),dash);
 return svg(600,285,b)})();
exports.dsring=(()=>{const A=[130,40],B=[430,40],C=[430,220],D=[130,220];let b='';
 const n=(p,s)=>circ(p[0],p[1],14,'')+T(p[0],p[1]+5,s);
 b+=L(A[0]+14,A[1],B[0]-14,B[1])+L(B[0],B[1]+14,C[0],C[1]-14)+L(D[0]+14,D[1],C[0]-14,C[1])+L(A[0],A[1]+14,D[0],D[1]-14)
  +n(A,'A')+n(B,'B')+n(C,'C')+n(D,'D')
  +T(280,28,'AB  0.1 Ω')+T(470,130,'BC  0.1 Ω','','start')+T(280,246,'DC  0.05 Ω')+T(92,130,'DA  0.05 Ω','','end')
  +arr(200,52,360,52,'acc')+T(280,70,'31.67 A','tacc')+arr(418,100,418,160,'acc')+T(404,134,'11.67 A','tacc','end')+arr(200,208,360,208,'acc')+T(280,196,'18.33 A  (D to C)','tacc')+arr(142,100,142,160,'acc')+T(158,134,'68.33 A','tacc','start')
  +arr(A[0]-34,A[1]-20,A[0]-8,A[1]-6,'acc')+T(A[0]-38,A[1]-24,'supply','tacc','end')
  +arr(B[0]+6,B[1]-6,B[0]+34,B[1]-26,'red')+T(B[0]+38,B[1]-28,'20 A','tred','start')+arr(C[0]+6,C[1]+6,C[0]+34,C[1]+26,'red')+T(C[0]+38,C[1]+34,'30 A','tred','start')+arr(D[0]-6,D[1]+6,D[0]-34,D[1]+26,'red')+T(D[0]-38,D[1]+34,'50 A','tred','end');
 return svg(560,285,b)})();
exports.dsac=(()=>{const O=[60,100],A=[300,100];const c=Math.cos(Math.PI/6),s=.5;
 const Ie=[O[0]+150*c,O[1]+150*s],B=[A[0]+80*c,A[1]+80*s],Cc=[B[0]+100*s,B[1]-100*c];
 let b=arr(O[0],O[1],A[0],A[1],'acc')+T(240,120,'V_R (reference)','tacc')+arr(O[0],O[1],Ie[0],Ie[1],'red')+T(Ie[0]+6,Ie[1]+14,'I','tred','start')
  +arr(A[0],A[1],B[0],B[1],'')+T(326,108,'I R','','start')+arr(B[0],B[1],Cc[0],Cc[1],'')+T(Cc[0]+10,(B[1]+Cc[1])/2,'I X','','start')
  +arr(O[0],O[1],Cc[0],Cc[1],'acc')+T(220,62,'V_S','tacc')
  +L(A[0],O[1]+28,B[0],O[1]+28)+T((A[0]+B[0])/2-6,O[1]+50,'I R cos φ')+L(B[0],O[1]+28,Cc[0],O[1]+28,'class="red"')+T((B[0]+Cc[0])/2+20,O[1]+64,'I X sin φ','tred')
  +L(A[0],O[1]-6,A[0],O[1]+34,dash)+L(B[0],O[1],B[0],O[1]+34,dash)+L(Cc[0],Cc[1],Cc[0],O[1]+34,dash)
  +`<path d="M${O[0]+40} ${O[1]} A40 40 0 0 1 ${O[0]+40*c} ${O[1]+40*s}" class="red"/>`+T(O[0]+58,O[1]+14,'φ','tred','start')
  +T(20,215,'approximate drop  V_S − V_R ≈ I R cos φ + I X sin φ  (lagging load)','tacc','start')+T(20,236,'the drop is the projection of the voltage triangle on V_R','','start');
 return svg(540,250,b)})();
exports.dsthree=(()=>{const y=[50,130,210];let b=L(30,y[0],545,y[0],'stroke-width="3" class="red"')+L(30,y[1],456,y[1],'stroke-width="2"')+L(30,y[2],545,y[2],'stroke-width="3" class="acc"')
  +T(545,y[0]-8,'+V (outer)','tred','end')+T(440,y[1]-6,'neutral','','end')+T(545,y[2]+20,'−V (outer)','tacc','end')
  +circ(50,90,18)+T(50,95,'V')+circ(50,170,18)+T(50,175,'V')+L(50,y[0],50,72)+L(50,108,50,152)+L(50,188,50,y[2])+dot(50,y[1])
  +rect(130,75,60,110,'')+T(160,104,'balancer','')+T(160,166,'set','')+L(160,y[0],160,75)+L(160,185,160,y[2])
  +rect(250,70,70,40,'lamps V')+L(285,y[0],285,70)+L(285,110,285,y[1])+rect(350,150,70,40,'lamps V')+L(385,y[1],385,150)+L(385,190,385,y[2])
  +circ(480,y[1],24)+T(480,y[1]-2,'M')+T(480,y[1]+14,'2V')+L(480,y[0],480,y[1]-24)+L(480,y[1]+24,480,y[2])
  +T(240,64,'I₁','tred','end')+T(340,168,'I₂','tacc','end')
  +arr(200,y[1]-14,240,y[1]-14,'acc')+T(220,y[1]-22,'I₁ − I₂','tacc')
  +T(30,250,'the neutral carries only the difference I₁ − I₂;','','start')+T(30,268,'the balancer set keeps the two halves at equal voltage','','start');
 return svg(560,280,b)})();
exports.dsbus=(()=>{const cb=(x,y)=>`<rect x="${x-6}" y="${y-6}" width="12" height="12" fill="currentColor" stroke="none"/>`,iso=(x,y)=>L(x,y-8,x+6,y+8);
 let b=T(105,16,'(a) single bus','tacc')+L(20,40,190,40,'stroke-width="4"');[50,105,160].forEach(x=>{b+=L(x,40,x,70)+iso(x,60)+cb(x,90)+L(x,96,x,150)+T(x,166,'feeder')});
 b+=T(105,190,'1 breaker per circuit');
 b+=T(335,16,'(b) double bus, single breaker','tacc')+L(250,34,430,34,'stroke-width="4"')+L(250,52,430,52,'stroke-width="4"')+T(244,38,'bus 1','','end')+T(244,56,'bus 2','','end');
 [290,350].forEach(x=>{b+=L(x-7,34,x-7,76)+dot(x-7,34)+L(x+7,52,x+7,76)+dot(x+7,52)+iso(x-7,66)+iso(x+7,66)+L(x-7,76,x+7,76)+L(x,76,x,95)+cb(x,104)+L(x,110,x,150)+T(x,166,'feeder')});
 b+=L(410,34,410,70)+dot(410,34)+dot(410,52)+cb(410,76)+L(410,82,410,94)+T(410,112,'bus coupler')+T(340,190,'1 breaker per circuit + 1 coupler');
 b+=T(620,16,'(c) one and a half breaker','tacc')+L(540,34,700,34,'stroke-width="4"')+L(540,180,700,180,'stroke-width="4"');
 [570,660].forEach(x=>{b+=L(x,34,x,180)+cb(x,64)+cb(x,107)+cb(x,150)});
 b+=L(570,86,535,86)+T(530,90,'circuit 1','','end')+L(660,128,695,128)+T(700,132,'circuit 2','','start')+T(620,202,'3 breakers serve 2 circuits');
 return svg(770,214,b)})();
exports.dsoltc=(()=>{const pan=(ox,t,top,bot,cap)=>{let b=T(ox+80,16,t,'tacc')+L(ox+30,30,ox+30,150,'stroke-width="3"')+dot(ox+30,50)+dot(ox+30,110)+T(ox+20,54,'tap n','','end')+T(ox+20,114,'tap n+1','','end')
 +(top?L(ox+30,50,ox+100,50):L(ox+30,50,ox+60,50)+L(ox+60,50,ox+72,36)+L(ox+80,50,ox+100,50))
 +(bot?L(ox+30,110,ox+100,110):L(ox+30,110,ox+60,110)+L(ox+60,110,ox+72,124)+L(ox+80,110,ox+100,110))
 +rect(ox+90,50,24,60,'')+T(ox+102,84,'X')+dot(ox+102,80)+L(ox+114,80,ox+160,80)+T(ox+166,84,'load','','start')+T(ox+90,172,cap,'','middle');
 return b};
 let b=pan(60,'a  on tap n',1,0,'full tap n voltage')+pan(250,'b  bridging',1,1,'mid-point = average of two taps')+pan(440,'c  on tap n+1',0,1,'full tap n+1 voltage')
  +arr(300,100,300,62,'red')+T(308,86,'I_c','tred','start')+T(330,204,'in (b) the reactor X limits the circulating current of the bridged turns','tred');
 return svg(660,216,b)})();

exports.dsvolt=(()=>{const p=P(60,30,380,200,1,4,0,1.1);let b=p.axes('n','area needed (relative)')+p.curve(n=>1/n,'acc')+p.curve(n=>1/(n*n),'red');
 [1,2,3,4].forEach(n=>b+=T(p.X(n),p.Y(0)+16,n));
 b+=T(p.X(2.2),p.Y(.62),'same current density: area ∝ 1/n','tacc','start')+T(p.X(1.6),p.Y(.14),'same % loss: area ∝ 1/n²','tred','start')+dot(p.X(3),p.Y(1/3),'acc')+dot(p.X(3),p.Y(1/9),'red')+T(p.X(3)+8,p.Y(1/9)+22,'n = 3: one ninth','tred','start');
 return svg(560,270,b)})();

// ---------- HVDC, FACTS, power quality, renewables ----------
const valve=(x,y,n)=>rect(x-13,y-13,26,26,n,'')+'';
const coilh=(x,y,n=3)=>`<path d="M${x} ${y}`+`a8 8 0 0 1 16 0`.repeat(n)+`"/>`;
exports.hvlink=(()=>{let b=bus(10,100,6)+T(13,86,'AC grid','','start')+L(16,100,50,100)+circ(58,100,8)+circ(70,100,8)+L(78,100,110,100)+T(64,128,'converter','')+T(64,142,'transformer','')
 +rect(110,76,70,48,'rectifier')+L(180,88,230,88,'stroke-width="3"')+coilh(200,88,2)+T(210,70,'smoothing','')+T(210,82,'reactor','')
 +L(232,88,420,88,'stroke-width="3"')+T(330,76,'DC line, resistance R_line','','middle')+arr(260,102,340,102,'acc')+T(300,118,'I_d','tacc')
 +L(180,112,420,112,'stroke-width="3"')+rect(420,76,70,48,'inverter')+L(490,100,520,100)+circ(528,100,8)+circ(540,100,8)+L(548,100,580,100)+bus(580,100,6)+T(583,86,'AC grid','','end')
 +T(145,150,'V_dr','tacc')+T(455,150,'V_di','tacc')+T(300,160,'I_d = (V_dr − V_di) / R_line','tacc','middle')
 +L(130,124,130,160)+rect(116,160,28,14,'')+T(130,188,'AC filters,','','middle')+T(130,202,'reactive supply','','middle');
 return svg(600,214,b)})();
exports.hvtypes=(()=>{const cv=(x,y,s='')=>rect(x,y,34,34,s);const g=(x,y)=>gnd(x,y);
 let b=T(150,14,'monopolar (earth or sea return)','tacc')+cv(20,30)+cv(240,30)+L(54,40,240,40,'stroke-width="3"')+L(37,64,37,84)+g(37,84)+L(257,64,257,84)+g(257,84)
  +T(480,14,'bipolar (± poles, neutral at earth)','tacc')+cv(350,30)+cv(570,30)+L(384,38,570,38,'stroke-width="3" class="red"')+L(384,56,570,56,'stroke-width="3" class="acc"')+T(477,32,'+','tred')+T(477,72,'−','tacc')+L(367,64,367,84)+g(367,84)+L(587,64,587,84)+g(587,84)
  +T(150,134,'homopolar (both poles same polarity)','tacc')+cv(20,150)+cv(240,150)+L(54,158,240,158,'stroke-width="3" class="red"')+L(54,176,240,176,'stroke-width="3" class="red"')+L(37,184,37,204)+g(37,204)+L(257,184,257,204)+g(257,204)
  +T(480,134,'back-to-back (no line)','tacc')+cv(400,150,'')+cv(470,150,'')+L(434,167,470,167,'stroke-width="3"')+T(417,198,'rectifier','','middle')+T(487,198,'inverter','','middle')+T(452,214,'joins two grids of different frequency','','middle');
 return svg(640,228,b)})();
exports.hvbridge=(()=>{let b='';const xs=[180,260,340],ty=70,by=170;
 b+=L(120,40,380,40,'stroke-width="3" class="red"')+L(120,200,380,200,'stroke-width="3" class="acc"')+T(125,32,'+','tred','end')+T(125,216,'−','tacc','end');
 xs.forEach((x,i)=>{const top=[1,3,5][i],bot=[4,6,2][i];b+=L(x,40,x,ty-13)+valve(x,ty,top)+L(x,ty+13,x,by-13)+valve(x,by,bot)+L(x,by+13,x,200)+dot(x,120)+L(x,120,x-120+0,120).replace(/x1="[^"]*"/,'')+''});
 // phase wires
 [['a',120+0,100],['b',120,120],['c',120,140]].forEach(([n,x,y],i)=>{const tx=xs[i];b+=T(30,y+4,n,'tacc','end')+L(36,y,60,y)+coilh(60,y,2)+L(92,y,tx,y)+(i<2?dot(tx,y):dot(tx,y))});
 b+=L(380,40,380,60)+rect(356,60,48,100,'')+T(380,106,'load','')+L(380,160,380,200)+T(220,242,'valves fire in the order 1 2 3 4 5 6, one every 60°','tacc','middle')+T(60,16,'X_c per phase','','middle');
 return svg(440,254,b)})();
exports.hvwave=(()=>{const f=(t,a)=>Math.cos((((t-a+30)%60)+60)%60*Math.PI/180-Math.PI/6);
 const pn=(oy,a)=>{const p=P(50,oy,420,110,0,360,-0.1,1.1);let b=p.axes('θ (deg)','');
  for(let k=0;k<6;k++)b+=`<path d="${Array.from({length:181},(_,i)=>{const t=i*2;return (i?'L':'M')+p.X(t).toFixed(1)+' '+p.Y(Math.max(-.1,Math.cos((t-60*k)*Math.PI/180))).toFixed(1)}).join('')}" class="acc" style="stroke-opacity:.35" stroke-width="1"/>`;
  b+=p.curve(t=>f(t,a),'red',0,360);const avg=Math.cos(a*Math.PI/180)*3/Math.PI;b+=L(p.X(0),p.Y(avg),p.X(360),p.Y(avg),dash)+T(p.X(360)+8,p.Y(avg)+4,'V_d = 0.955 V_m cos α','tred','start')+T(50,oy-4,'α = '+a+'°','tacc','start');return b};
 return svg(680,320,pn(14,0)+pn(180,45))})();
exports.hvovl=(()=>{const al=30,mu=22,p=P(50,20,480,150,0,100,-0.1,1.15);let b=p.axes('θ (deg)','current / I_d');const c=Math.PI/180;
 const iin=t=>t<al?0:t>al+mu?1:(Math.cos(al*c)-Math.cos(t*c))/(Math.cos(al*c)-Math.cos((al+mu)*c));
 b+=p.curve(t=>1-iin(t),'red',0,100)+p.curve(iin,'acc',0,100)+L(p.X(al),p.Y(1.1),p.X(al),p.Y(0),dash)+L(p.X(al+mu),p.Y(1.1),p.X(al+mu),p.Y(0),dash)+arr(p.X(al),p.Y(1.1),p.X(al+mu),p.Y(1.1))+arr(p.X(al+mu),p.Y(1.1),p.X(al),p.Y(1.1))
  +T(p.X(al),p.Y(0)+16,'α','tacc')+T(p.X(al+mu),p.Y(0)+16,'α + μ','tacc')+T(p.X(al+mu/2),p.Y(1.1)-6,'overlap μ','','middle')
  +T(p.X(8),p.Y(.5),'outgoing valve','tred','start')+T(p.X(62),p.Y(.5),'incoming valve','tacc','start')
  +T(50,206,'during overlap both valves conduct: the two phases are shorted through 2X_c, so the current moves over gradually','','start');
 return svg(600,220,b)})();
exports.hvvi=(()=>{const pn=(ox,t,dip)=>{const p=P(ox+40,30,200,170,0,1.3,0,1.2);let b=T(ox+140,16,t,'tacc')+p.axes('I_d','V_d')
  const cia=dip?(I=>.82-.12*I):(I=>1.10-.12*I),cea=I=>1.02-.08*I,Io=1.0,Ii=.9;
  b+=path([[p.X(0),p.Y(cia(0))],[p.X(Io),p.Y(cia(Io))],[p.X(Io),p.Y(0)]],'acc')+T(p.X(.05),p.Y(cia(0))-8,'rectifier','tacc','start')
   +path([[p.X(0),p.Y(cea(0))],[p.X(Ii),p.Y(cea(Ii))],[p.X(Ii),p.Y(0)]],'red')+T(p.X(.05),p.Y(cea(0))+(dip?-8:16),'inverter','tred','start')
   +L(p.X(Ii),p.Y(0),p.X(Ii),p.Y(0)+6)+L(p.X(Io),p.Y(0),p.X(Io),p.Y(0)+6)+T(p.X(Ii)-2,p.Y(0)+18,'I_ord−ΔI','','end')+T(p.X(Io)+2,p.Y(0)+18,'I_ord','','start');
  const op=dip?[Ii,.82-.12*Ii]:[Io,cea(Io)];return b+dot(p.X(op[0]),p.Y(op[1]),'')+T(p.X(op[0])+8,p.Y(op[1])-8,'operating point','','start')};
 return svg(620,250,pn(0,'normal: rectifier holds the current',false)+pn(320,'AC voltage dip at the rectifier',true))})();
exports.hvharm=(()=>{const p=P(50,20,480,170,0,26,0,.24);let b=p.axes('harmonic order h','I_h / I₁');
 const six=[5,7,11,13,17,19,23,25],tw=[11,13,23,25];
 six.forEach(h=>b+=`<rect x="${p.X(h)-10}" y="${p.Y(1/h)}" width="9" height="${p.Y(0)-p.Y(1/h)}" style="fill:var(--red);fill-opacity:.55" stroke="none"/>`+T(p.X(h)-6,p.Y(0)+14,h));
 tw.forEach(h=>b+=`<rect x="${p.X(h)}" y="${p.Y(1/h)}" width="9" height="${p.Y(0)-p.Y(1/h)}" style="fill:var(--acc);fill-opacity:.7" stroke="none"/>`);
 b+=T(p.X(8),p.Y(.2),'6-pulse: 5, 7, 11, 13, 17, 19 …  (h = 6k ± 1, size 1/h)','tred','start')+T(p.X(8),p.Y(.18),'','')+T(p.X(14),p.Y(.155),'12-pulse: only 11, 13, 23, 25 … (h = 12k ± 1)','tacc','start');
 return svg(600,230,b)})();
exports.hvcost=(()=>{const p=P(60,20,400,200,0,10,0,6);let b=p.axes('distance','cost')+p.curve(d=>.7+.45*d,'red')+p.curve(d=>2.2+.2*d,'acc')+L(p.X(6),p.Y(0),p.X(6),p.Y(3.4),dash)+dot(p.X(6),p.Y(3.4))
 +T(p.X(6),p.Y(0)+16,'break-even','tacc')+T(p.X(.3),p.Y(.7)-8,'AC: cheap terminals, costly line','tred','start')+T(p.X(.3),p.Y(2.2)-8,'DC: costly converters, cheap line','tacc','start')
 +T(p.X(6.2),p.Y(1.8),'500–800 km overhead','','start')+T(p.X(6.2),p.Y(1.4),'30–80 km cable','','start')+T(p.X(.3),p.Y(5.6),'DC wins to the right of the break-even distance','','start');
 return svg(560,250,b)})();
exports.hvtcr=(()=>{let b=T(70,16,'TCR','tacc')+L(20,40,20,60)+L(20,40,80,40)+arr(50,34,52,34,'')+`<path d="M50 28L50 52L66 40Z" fill="currentColor"/><path d="M66 28L66 52L50 40Z" fill="currentColor"/>`.replace(/<path d="M50 28L50 52L66 40Z" fill="currentColor"\/>/,'')+L(20,100,80,100)+L(80,40,80,60)+coilh(80,60,4).replace('M80 60','M80 60')+L(20,60,20,100)+T(110,50,'v','','start');
 b=T(70,16,'TCR','tacc')+L(20,30,20,150)+L(20,30,110,30)+rect(80,30,30,24,'')+T(95,46,'⇆','','middle')+L(95,54,95,70)+`<path d="M95 70a8 8 0 0 1 0 16a8 8 0 0 1 0 16a8 8 0 0 1 0 16a8 8 0 0 1 0 16" />`+L(95,118,95,150)+L(20,150,95,150)+T(36,95,'v','','start')+T(120,95,'L','','start')+T(120,45,'two antiparallel thyristors','','start').replace('x="120"','x="115"');
 const p=P(250,30,360,150,0,360,-1.1,1.3);b+=p.axes('θ (deg)','');const c=Math.PI/180;
 const ic=(t,a)=>{const th=((t%360)+360)%360;if(th>=a&&th<=360-a)return Math.cos(a*c)-Math.cos(th*c);if(th>=180+a)return -(Math.cos(a*c)+Math.cos(th*c));if(th<=a-180)return -(Math.cos(a*c)+Math.cos(th*c));return 0};
 b+=p.curve(t=>Math.sin(t*c),'',0,360).replace('class=""','stroke-opacity=".3"')+p.curve(t=>ic(t,90),'acc',0,360)+p.curve(t=>ic(t,120),'red',0,360)+p.curve(t=>ic(t,150),'',0,360)
  +T(256,22,'thin line: voltage v','','start')+T(p.X(360)+8,p.Y(1.0),'α = 90° (full)','tacc','start')+T(p.X(360)+8,p.Y(.5),'α = 120°','tred','start')+T(p.X(360)+8,p.Y(.15),'α = 150°','','start');
 return svg(740,230,b)})();
exports.hvsvc=(()=>{const p=P(60,20,360,200,0,1.2,0,1.3);let b=p.axes('V (pu)','Q (pu)')+p.curve(v=>v,'acc')+p.curve(v=>v*v,'red')+L(p.X(.5),p.Y(0),p.X(.5),p.Y(.5),dash)+dot(p.X(.5),p.Y(.5),'acc')+dot(p.X(.5),p.Y(.25),'red')
 +T(p.X(.5),p.Y(0)+16,'0.5')+T(p.X(.5)-6,p.Y(.5)+4,'0.5','tacc','end')+T(p.X(.5)-6,p.Y(.25)+4,'0.25','tred','end')+T(p.X(.74),p.Y(1.12),'STATCOM: Q = I_max V','tacc','start')+T(p.X(.32),p.Y(.82),'SVC at its limit: Q = B_max V²','tred','start')
 +T(p.X(.5),p.Y(.0)+34,'at half voltage the STATCOM gives twice the SVC output','','middle');
 return svg(520,265,b)})();
exports.hvpd=(()=>{const p=P(60,20,420,200,0,180,0,2.0);const c=Math.PI/180;let b=p.axes('δ (deg)','P (pu)')+p.curve(d=>Math.sin(d*c),'')+p.curve(d=>Math.sin(d*c)/(1-.4),'acc')+p.curve(d=>Math.sin((d+25)*c),'red')
 +L(p.X(0),p.Y(.8),p.X(180),p.Y(.8),dash)+T(p.X(180)+8,p.Y(.8)+4,'P₀','','start')+T(p.X(110),p.Y(1.05)-6,'original: V₁V₂/X','','start')+T(p.X(60),p.Y(1.78)-2,'40% series compensation: 1/(1−0.4) higher','tacc','start')+T(p.X(5),p.Y(1.2),'phase shifter: curve moved left by φ','tred','start')
 +dot(p.X(Math.asin(.8)/c),p.Y(.8),'')+dot(p.X(Math.asin(.8*.6)/c),p.Y(.8),'acc');
 return svg(600,250,b)})();
exports.hvbetz=(()=>{const p=P(60,20,330,200,0,.6,0,.7);let b=p.axes('a','C_p')+p.curve(a=>4*a*(1-a)*(1-a),'acc')+L(p.X(0),p.Y(16/27),p.X(1/3),p.Y(16/27),dash)+L(p.X(1/3),p.Y(0),p.X(1/3),p.Y(16/27),dash)+dot(p.X(1/3),p.Y(16/27),'acc')
 +T(p.X(1/3),p.Y(0)+16,'1/3')+T(p.X(0)-6,p.Y(16/27)+4,'0.593','','end')+T(p.X(.36),p.Y(.64),'Betz limit 16/27','tacc','start');
 b+=`<path d="M430 50 C470 50 480 40 500 30 L500 200 C480 190 470 180 430 180 Z" style="fill:currentColor;fill-opacity:.06"/>`+L(494,60,494,170,'stroke-width="4"')+arr(405,115,425,115,'')+T(415,100,'v','','middle')+arr(498,115,540,115,'')+T(560,119,'v(1−2a)','','middle')+T(494,24,'disc: v(1−a)','','middle');
 return svg(620,235,b)})();
exports.hvpv=(()=>{const Isc=5,Voc=21,k=1.7;const I=v=>Isc*(1-(Math.exp(v/k)-1)/(Math.exp(Voc/k)-1));let mp=0,vm=0;for(let v=0;v<Voc;v+=.01){if(v*I(v)>mp){mp=v*I(v);vm=v}}const Im=I(vm);
 const p=P(60,20,380,200,0,23,0,5.6),q=P(60,20,380,200,0,23,0,120);let b=p.axes('V (volt)','I (A)')+p.curve(v=>v<=Voc?I(v):0,'acc',0,Voc)+path(Array.from({length:231},(_,i)=>[q.X(i*.1),q.Y(Math.max(0,i*.1*I(i*.1)))]).filter(a=>1),'red')
 +L(p.X(vm),p.Y(0),p.X(vm),p.Y(Im),dash)+L(p.X(0),p.Y(Im),p.X(vm),p.Y(Im),dash)+dot(p.X(vm),p.Y(Im),'')+T(p.X(vm),p.Y(0)+16,'V_mp')+T(p.X(0)-6,p.Y(Im)+4,'I_mp','','end')+T(p.X(0)-6,p.Y(Isc)+4,'I_sc','tacc','end')+T(p.X(Voc),p.Y(0)+16,'V_oc','tacc')
 +T(p.X(2),p.Y(Isc)-10,'I–V curve','tacc','start')+T(p.X(3.5),p.Y(3.2),'P–V curve (red)','tred','start')+T(p.X(vm)+8,p.Y(Im)-8,'MPP: '+mp.toFixed(0)+' W','','start')+T(60,252,'fill factor = V_mp I_mp / (V_oc I_sc) = '+(mp/(Voc*Isc)).toFixed(2),'tacc','start');
 return svg(520,262,b)})();
exports.hvssr=(()=>{const x=f=>40+f*8.4;let b=L(40,100,540,100,'stroke-width="2"')+[0,10,20,30,40,50,60].map(f=>L(x(f),96,x(f),104)+T(x(f),120,f)).join('')+T(550,104,'Hz','','start')
 +dot(x(50),100,'')+T(x(50),84,'f₀ = 50 (synchronous)','','middle')+dot(x(30),100,'red')+T(x(30),84,'f_r = 30','tred')+dot(x(20),100,'acc')+T(x(20),84,'f₀ − f_r = 20','tacc')
 +arr(x(50),64,x(30)+2,64,'red')+T(x(40),56,'electrical resonance of the line','tred')+arr(x(30),42,x(0)+2,42,'acc')
 +T(x(18),152,'the rotor sees the armature currents at f₀ − f_r. If a shaft torsional mode is at this frequency,','','start')+T(x(18),170,'the torque pulsation builds up and can break the shaft.','','start').replace('x="'+x(18)+'"','x="40"');
 return svg(600,190,b.replace(T(x(18),152,'the rotor sees the armature currents at f₀ − f_r. If a shaft torsional mode is at this frequency,','','start'),T(40,152,'the rotor sees the armature currents at f₀ − f_r. If a shaft torsional mode is at that frequency,','','start')))})();
exports.hvpq=(()=>{const c=Math.PI/180;const pn=(oy,t,f)=>{const p=P(50,oy,480,70,0,10,-1.9,1.9);return T(50,oy-4,t,'tacc','start')+L(50,oy+35,530,oy+35,'stroke-opacity=".3"')+p.curve(x=>f(x)*Math.sin(x*2*Math.PI),'acc',0,10)};
 return svg(600,330,pn(24,'sag: 0.5 pu for 4 cycles',x=>x>3&&x<7?.5:1)+pn(124,'swell: 1.4 pu for 4 cycles',x=>x>3&&x<7?1.4:1)+pn(224,'interruption: below 0.1 pu',x=>x>3&&x<7?.05:1))})();
exports.hvfilter=(()=>{const p=P(60,20,400,200,1,9,0,12);const z=h=>Math.hypot(.3,h-25/h);let b=p.axes('harmonic order h','|Z|')+p.curve(z,'acc',1.3,9)+L(p.X(5),p.Y(0),p.X(5),p.Y(z(5)),dash)+dot(p.X(5),p.Y(z(5)),'acc')+T(p.X(5),p.Y(0)+16,'h = √(X_C/X_L) = 5','tacc')
 +T(p.X(5.3),p.Y(3),'near zero impedance: the filter','','start')+T(p.X(5.3),p.Y(2),'absorbs the 5th harmonic current','','start')+T(p.X(1.4),p.Y(11),'below h: capacitive','','start')+T(p.X(6.5),p.Y(7),'above h: inductive','','start');
 return svg(520,262,b)})();
exports.hvdfig=(()=>{let b=rect(10,60,90,50,'turbine and')+T(55,102,'gearbox')+arr(100,85,140,85,'')+circ(190,85,40)+T(190,90,'DFIG')+bus(10,170,6)+L(16,170,570,170,'stroke-width="3"')+T(560,160,'grid','','end')
 +L(190,45,190,20)+L(190,20,320,20)+L(190,125,190,170)+T(200,150,'stator','','start')+arr(190,140,190,168,'acc')+T(250,150,'P_s','tacc','start')
 +L(230,85,330,85)+rect(330,60,100,50,'converter')+T(380,128,'(about 30% of rating)','','middle')+L(430,85,470,85)+L(470,85,470,170)+arr(470,110,470,166,'red')+T(480,140,'P_r = −sP_s','tred','start')
 +T(300,40,'above synchronous speed (s < 0): the rotor also feeds the grid','','middle')+T(300,58,'below synchronous speed (s > 0): the rotor draws power from the grid','','middle');
 b=b.replace(L(190,45,190,20)+L(190,20,320,20),'');return svg(600,200,b)})();

// ---- layout fixes (override earlier definitions) ----
exports.hvlink=(()=>{let b=bus(10,100,6)+T(13,86,'AC grid','','start')+L(16,100,50,100)+circ(58,100,8)+circ(70,100,8)+L(78,100,110,100)+T(64,128,'converter','')+T(64,142,'transformer','')
 +rect(110,76,70,48,'rectifier')+L(180,88,230,88,'stroke-width="3"')+coilh(200,88,2)+T(205,60,'smoothing reactor','','middle')
 +L(232,88,420,88,'stroke-width="3"')+T(350,70,'DC line (resistance R_line)','','middle')+arr(260,102,340,102,'acc')+T(300,118,'I_d','tacc')
 +L(180,112,420,112,'stroke-width="3"')+rect(420,76,70,48,'inverter')+L(490,100,520,100)+circ(528,100,8)+circ(540,100,8)+L(548,100,580,100)+bus(580,100,6)+T(583,86,'AC grid','','end')
 +T(165,142,'V_dr','tacc','start')+T(440,142,'V_di','tacc','start')+T(300,170,'I_d = (V_dr − V_di) / R_line','tacc','middle')
 +L(130,124,130,150)+rect(116,150,28,14,'')+T(130,182,'AC filters,','','middle')+T(130,196,'reactive supply','','middle');
 return svg(600,206,b)})();
exports.hvbridge=(()=>{let b='';const xs=[180,260,340],ty=70,by=170;
 b+=L(120,40,380,40,'stroke-width="3" class="red"')+L(120,200,380,200,'stroke-width="3" class="acc"')+T(125,32,'+','tred','end')+T(125,216,'−','tacc','end');
 xs.forEach((x,i)=>{const top=[1,3,5][i],bot=[4,6,2][i];b+=L(x,40,x,ty-13)+valve(x,ty,top)+L(x,ty+13,x,by-13)+valve(x,by,bot)+L(x,by+13,x,200)});
 ['a','b','c'].forEach((n,i)=>{const y=100+20*i,tx=xs[i];b+=T(30,y+4,n,'tacc','end')+L(36,y,60,y)+coilh(60,y,2)+(i==0?T(76,y-12,'X_c per phase','tacc','middle'):'')+L(92,y,tx,y)+dot(tx,y)});
 b+=L(380,40,380,60)+rect(356,60,48,100,'')+T(380,106,'load','')+L(380,160,380,200)+T(220,242,'valves fire in the order 1 2 3 4 5 6, one every 60°','tacc','middle');
 return svg(440,254,b)})();
exports.hvwave=(()=>{const c=Math.PI/180;
 const pn=(oy,a)=>{const p=P(50,oy,440,110,0,360,0,1.1);let b=p.axes('θ (deg)','');
  b+=p.curve(t=>Math.cos((a+((((t-a+30)%60)+60)%60-30))*c),'red',0,360);
  const avg=Math.cos(a*c)*3/Math.PI;b+=L(p.X(0),p.Y(avg),p.X(360),p.Y(avg),dash)+T(p.X(360)+8,p.Y(avg)+4,'V_d = 0.955 V_m cos α','tred','start')+T(50,oy-8,'α = '+a+'°  (red: output voltage, dashed: its average)','tacc','start');return b};
 return svg(700,350,pn(30,0)+pn(200,45))})();
exports.hvvi=(()=>{const pn=(ox,t,dip)=>{const p=P(ox+40,36,200,160,0,1.3,0,1.2);let b=T(ox+140,16,t,'tacc')+p.axes('I_d','V_d')
  const cia=dip?(I=>.82-.12*I):(I=>1.10-.12*I),cea=I=>1.02-.08*I,Io=1.0,Ii=.9;
  b+=path([[p.X(0),p.Y(cia(0))],[p.X(Io),p.Y(cia(Io))],[p.X(Io),p.Y(0)]],'acc')+T(p.X(.4),p.Y(cia(.4))+(dip?16:-8),'rectifier','tacc','start')
   +path([[p.X(0),p.Y(cea(0))],[p.X(Ii),p.Y(cea(Ii))],[p.X(Ii),p.Y(0)]],'red')+T(p.X(.4),p.Y(cea(.4))+(dip?-8:16),'inverter','tred','start')
   +T(p.X(Ii)-2,p.Y(0)+18,'I_ord−ΔI','','end')+T(p.X(Io)+2,p.Y(0)+18,'I_ord','','start');
  const op=dip?[Ii,.82-.12*Ii]:[Io,cea(Io)];return b+dot(p.X(op[0]),p.Y(op[1]),'')+T(p.X(op[0])+10,p.Y(op[1])+16,'operating point','','start')};
 return svg(640,250,pn(0,'normal: rectifier holds the current',false)+pn(320,'AC dip at rectifier: roles swap',true))})();
exports.hvharm=(()=>{const p=P(50,70,480,140,0,26,0,.24);let b=p.axes('harmonic order h','I_h / I₁');
 const six=[5,7,11,13,17,19,23,25],tw=[11,13,23,25];
 six.forEach(h=>b+=`<rect x="${p.X(h)-10}" y="${p.Y(1/h)}" width="9" height="${p.Y(0)-p.Y(1/h)}" style="fill:var(--red);fill-opacity:.55" stroke="none"/>`+T(p.X(h)-6,p.Y(0)+14,h));
 tw.forEach(h=>b+=`<rect x="${p.X(h)}" y="${p.Y(1/h)}" width="9" height="${p.Y(0)-p.Y(1/h)}" style="fill:var(--acc);fill-opacity:.7" stroke="none"/>`);
 b+=T(70,24,'6-pulse (red): h = 6k ± 1 → 5, 7, 11, 13, 17, 19 …, size 1/h','tred','start')+T(70,42,'12-pulse (blue): only h = 12k ± 1 → 11, 13, 23, 25 …','tacc','start');
 return svg(700,240,b)})();
exports.hvcost=(()=>{const p=P(60,20,400,200,0,10,0,6);let b=p.axes('distance','cost')+p.curve(d=>.7+.45*d,'red')+p.curve(d=>2.2+.2*d,'acc')+L(p.X(6),p.Y(0),p.X(6),p.Y(3.4),dash)+dot(p.X(6),p.Y(3.4))
 +T(p.X(6),p.Y(0)+16,'break-even','tacc')+T(p.X(.3),p.Y(5.7),'DC wins to the right of the break-even distance','','start')+T(p.X(.3),p.Y(5.2),'AC: cheap terminals, costly line','tred','start')+T(p.X(.3),p.Y(4.7),'DC: costly converters, cheap line','tacc','start')
 +T(p.X(6.2),p.Y(1.8),'about 500–800 km overhead','','start')+T(p.X(6.2),p.Y(1.3),'or 30–80 km of cable','','start');
 return svg(600,250,b)})();
exports.hvtcr=(()=>{let b=T(60,16,'TCR','tacc')+L(20,30,20,170)+L(20,30,95,30)+rect(80,30,30,24,'')+T(95,47,'⇆','','middle')+L(95,54,95,70)+`<path d="M95 70a8 8 0 0 1 0 16a8 8 0 0 1 0 16a8 8 0 0 1 0 16a8 8 0 0 1 0 16"/>`+L(95,118,95,170)+L(20,170,95,170)+T(32,100,'v','','start')+T(110,100,'L','','start')+T(20,196,'two antiparallel','','start')+T(20,212,'thyristors in series','','start')+T(20,228,'with the reactor L','','start');
 const p=P(260,36,360,150,0,360,-1.2,1.2);b+=p.axes('θ (deg)','');const c=Math.PI/180;
 const ic=(t,a)=>{const th=((t%360)+360)%360;if(th>=a&&th<=360-a)return Math.cos(a*c)-Math.cos(th*c);if(th<=180-a)return -(Math.cos(a*c)+Math.cos(th*c));if(th>=180+a)return -(Math.cos(a*c)+Math.cos(th*c));return 0};
 b+=p.curve(t=>Math.sin(t*c),'',0,360).replace('class=""','stroke-opacity=".35"')+p.curve(t=>ic(t,90),'acc',0,360)+p.curve(t=>ic(t,120),'red',0,360)+p.curve(t=>ic(t,150),'',0,360)
  +T(262,24,'grey: voltage v;  colours: reactor current','','start')+T(p.X(360)+8,p.Y(1.0),'α = 90° (full)','tacc','start')+T(p.X(360)+8,p.Y(.45),'α = 120°','tred','start')+T(p.X(360)+8,p.Y(.12),'α = 150°','','start');
 return svg(740,240,b)})();
exports.hvsvc=(()=>{const p=P(60,20,360,200,0,1.2,0,1.3);let b=p.axes('V (pu)','Q (pu)')+p.curve(v=>v,'acc')+p.curve(v=>v*v,'red')+L(p.X(.5),p.Y(0),p.X(.5),p.Y(.5),dash)+dot(p.X(.5),p.Y(.5),'acc')+dot(p.X(.5),p.Y(.25),'red')
 +T(p.X(.5),p.Y(0)+16,'0.5')+T(p.X(.5)-8,p.Y(.5)+4,'0.5','tacc','end')+T(p.X(.5)-8,p.Y(.25)+4,'0.25','tred','end')+T(p.X(.05),p.Y(1.2),'STATCOM: Q = I_max V (a straight line)','tacc','start')+T(p.X(.6),p.Y(.22),'SVC at its limit: Q = B_max V²','tred','start')
 +T(p.X(.5),p.Y(0)+34,'at half voltage the STATCOM gives twice the SVC output','','middle');
 return svg(520,265,b)})();
exports.hvpd=(()=>{const p=P(60,50,420,200,0,180,0,2.1);const c=Math.PI/180;let b=p.axes('δ (deg)','P (pu)')+p.curve(d=>Math.sin(d*c),'')+p.curve(d=>Math.sin(d*c)/(1-.4),'acc')+p.curve(d=>Math.sin((d+25)*c),'red')
 +L(p.X(0),p.Y(.8),p.X(180),p.Y(.8),dash)+T(p.X(180)+8,p.Y(.8)+4,'P₀','','start')+T(p.X(95),p.Y(.35),'original V₁V₂/X','','start')+T(p.X(14),p.Y(2.05),'blue: 40% series compensation, peak 1/(1−0.4) times higher','tacc','start')+T(p.X(14),p.Y(1.9),'red: phase shifter, curve moved left by φ','tred','start')
 +dot(p.X(Math.asin(.8)/c),p.Y(.8),'')+dot(p.X(Math.asin(.8*.6)/c),p.Y(.8),'acc');
 return svg(620,290,b)})();
exports.hvbetz=(()=>{const p=P(60,20,330,200,0,.6,0,.7);let b=p.axes('a','C_p')+p.curve(a=>4*a*(1-a)*(1-a),'acc')+L(p.X(0),p.Y(16/27),p.X(1/3),p.Y(16/27),dash)+L(p.X(1/3),p.Y(0),p.X(1/3),p.Y(16/27),dash)+dot(p.X(1/3),p.Y(16/27),'acc')
 +T(p.X(1/3),p.Y(0)+16,'1/3')+T(p.X(0)-6,p.Y(16/27)+4,'0.593','','end')+T(p.X(.36),p.Y(.64),'Betz limit 16/27','tacc','start');
 b+=`<path d="M430 50 C470 50 480 40 500 30 L500 200 C480 190 470 180 430 180 Z" style="fill:currentColor;fill-opacity:.06"/>`+L(494,60,494,170,'stroke-width="4"')+arr(405,115,425,115,'')+T(415,100,'v','','middle')+arr(498,115,540,115,'')+T(545,100,'v(1−2a)','','start')+T(494,20,'disc: v(1−a)','','middle');
 return svg(660,235,b)})();
exports.hvssr=(()=>{const x=f=>40+f*8.4;let b=L(40,100,540,100,'stroke-width="2"')+[0,10,20,30,40,50,60].map(f=>L(x(f),96,x(f),104)+T(x(f),120,f)).join('')+T(550,104,'Hz','','start')
 +dot(x(50),100,'')+T(x(50),84,'f₀ = 50 (synchronous)','','middle')+dot(x(30),100,'red')+T(x(30),84,'f_r = 30','tred')+dot(x(20),100,'acc')+T(x(20),84,'f₀ − f_r = 20','tacc')
 +arr(x(50),62,x(30)+2,62,'red')+T(x(40),52,'electrical resonance of the line','tred')
 +T(40,152,'The rotor sees the armature currents at f₀ − f_r = 20 Hz.','','start')+T(40,170,'If a shaft torsional mode lies near 20 Hz, the torque pulsation','','start')+T(40,188,'builds up and can break the shaft.','','start');
 return svg(600,200,b)})();
exports.hvfilter=(()=>{const p=P(60,20,400,200,1,9,0,12);const z=h=>Math.hypot(.3,h-25/h);let b=p.axes('harmonic order h','|Z|')+p.curve(z,'acc',2.2,9)+L(p.X(5),p.Y(0),p.X(5),p.Y(z(5)),dash)+dot(p.X(5),p.Y(z(5)),'acc')+T(p.X(5),p.Y(0)+16,'h = √(X_C/X_L) = 5','tacc')
 +T(p.X(5.4),p.Y(11.2),'near zero impedance: the filter','','start')+T(p.X(5.4),p.Y(10.4),'absorbs the 5th harmonic current','','start')+T(p.X(1.2),p.Y(11.6),'below h: capacitive','','start')+T(p.X(6.5),p.Y(8.8),'above h: inductive','','start');
 return svg(580,262,b)})();
exports.hvdfig=(()=>{let b=rect(10,40,90,50,'turbine and')+T(55,82,'gearbox')+arr(100,65,140,65,'')+circ(190,65,40)+T(190,70,'DFIG')+L(10,170,570,170,'stroke-width="3"')+T(560,160,'grid','','end')
 +L(190,105,190,170)+arr(190,120,190,166,'acc')+T(200,140,'stator, P_s','tacc','start')
 +L(230,65,330,65)+rect(330,40,100,50,'converter')+T(380,108,'(about 30% of rating)','','middle')+L(430,65,470,65)+L(470,65,470,170)+arr(470,90,470,166,'red')+T(480,130,'P_r = −sP_s','tred','start')
 +T(10,200,'above synchronous speed (s < 0): the rotor also feeds the grid','','start')+T(10,218,'below synchronous speed (s > 0): the rotor draws power from the grid','','start');
 return svg(600,230,b)})();

// ---------- Operation and control ----------
exports.eccost=(()=>{const a=P(50,36,200,150,0,100,0,260),b=P(340,36,200,150,0,100,0,5);
 const C=p=>50+2*p+.01*p*p,ic=p=>2+.02*p;
 let s=T(150,18,'fuel cost C(P)  (₹/h)','tacc')+a.axes('P (MW)','')+a.curve(C,'acc')
  +L(a.X(30),a.Y(C(60)-3.2*30),a.X(90),a.Y(C(60)+3.2*30),'class="red"')+dot(a.X(60),a.Y(C(60)),'red')+L(a.X(60),a.Y(0),a.X(60),a.Y(C(60)),dash)
  +T(a.X(62),a.Y(C(60))+22,'slope = dC/dP','tred','start')+T(a.X(2),a.Y(50)-8,'a (no-load cost)','','start')
  +T(440,18,'incremental cost IC = dC/dP  (₹/MWh)','tacc')+b.axes('P (MW)','')+b.curve(ic,'acc')+L(b.X(60),b.Y(0),b.X(60),b.Y(ic(60)),dash)+L(b.X(0),b.Y(ic(60)),b.X(60),b.Y(ic(60)),dash)+dot(b.X(60),b.Y(ic(60)),'red')
  +T(b.X(0)-4,b.Y(ic(60))+4,'IC','tred','end')+T(b.X(2),b.Y(2)+16,'intercept b','','start')+T(b.X(60),b.Y(0)+16,'P','');
 return svg(620,230,s)})();
exports.edisp=(()=>{const p=P(60,30,440,200,0,300,15,55);const IC1=x=>20+.1*x,IC2=x=>25+.08*(300-x);const x0=161.11,l=36.11;
 let b=p.axes('P₁  (P₂ is measured from the right)','₹/MWh')+p.curve(IC1,'acc',0,300)+p.curve(IC2,'red',0,300)
  +L(p.X(x0),p.Y(15),p.X(x0),p.Y(l),dash)+L(p.X(0),p.Y(l),p.X(300),p.Y(l),dash)+dot(p.X(x0),p.Y(l),'')
  +T(p.X(300)+8,p.Y(l)+4,'λ = 36.1','','start')+T(p.X(x0)-4,p.Y(15)-6,'','')
  +arr(p.X(0),p.Y(15)+22,p.X(x0),p.Y(15)+22,'acc')+arr(p.X(300),p.Y(15)+22,p.X(x0),p.Y(15)+22,'red')
  +T(p.X(x0/2),p.Y(15)+38,'P₁ = 161.1 MW','tacc')+T(p.X((x0+300)/2),p.Y(15)+38,'P₂ = 138.9 MW','tred')
  +T(p.X(20),p.Y(22.5)-8,'IC₁ = 20 + 0.1P₁','tacc','start')+T(p.X(120),p.Y(48),'IC₂ = 25 + 0.08P₂','tred','start');
 return svg(640,290,b)})();
exports.elimit=(()=>{const p=P(60,30,440,190,0,300,15,55);const IC1=x=>20+.1*x,IC2=x=>25+.08*(300-x);
 let b=p.axes('P₁  (P₂ from the right)','₹/MWh')+p.curve(IC1,'acc',0,120)+p.curve(IC2,'red',0,300)+L(p.X(120),p.Y(15),p.X(120),p.Y(IC2(120)),dash)
  +dot(p.X(120),p.Y(IC1(120)),'')+dot(p.X(120),p.Y(IC2(120)),'')+arr(p.X(120)+14,p.Y(IC1(120)),p.X(120)+3,p.Y(IC1(120)),'acc')
  +T(p.X(120)+18,p.Y(IC1(120))+4,'unit 1 stops at P₁max = 120 MW, IC = 32','tacc','start')+T(p.X(120)+8,p.Y(IC2(120))-8,'unit 2 sets λ = 39.4 (P₂ = 180)','tred','start')
  +L(p.X(120),p.Y(IC1(120)),p.X(120),p.Y(IC2(120)),'class="red" stroke-width="3"')+T(p.X(120)-6,p.Y(36),'unit 1 is cheaper at the margin','','end')+T(p.X(120)-6,p.Y(34),'but cannot take more','','end');
 return svg(640,270,b)})();
exports.eloss=(()=>{let b=circ(60,50,20)+T(60,55,'G₁')+circ(60,190,20)+T(60,195,'G₂')+L(80,50,330,50)+L(80,190,330,190)+L(330,50,330,190)+bus(300,120,60)
 +rect(105,38,70,24,'R₁ (short)')+rect(150,178,90,24,'R₂ (long)')+arr(330,128,330,172,'red')+T(342,152,'load P_D','tred','start')+arr(120,30,190,30,'acc')+T(155,24,'P₁','tacc')+arr(120,215,190,215,'acc')+T(155,232,'P₂','tacc')
 +T(380,60,'near the load: small loss, so a','','start')+T(380,78,'little extra from G₁ costs little,','','start')+T(380,96,'penalty factor L₁ close to 1','','start')
 +T(380,175,'far from the load: more loss per MW,','','start')+T(380,193,'so L₂ is larger and G₂ is dispatched','','start')+T(380,211,'less than its fuel cost alone suggests','','start');
 return svg(640,245,b)})();
exports.ucload=(()=>{const p=P(60,30,460,200,0,24,0,600);const ld=h=>350-150*Math.cos((h-4)/24*2*Math.PI)*.9+30*Math.sin(h/24*6*Math.PI)*.4;
 let b=p.axes('hour of day','MW')+p.curve(ld,'red',0,24);
 [[200,'unit 1 only (200 MW, cheapest per MWh)'],[350,'units 1 + 2'],[450,'units 1 + 2 + 3'],[550,'all four units']].forEach(([c,t],i)=>b+=L(p.X(0),p.Y(c),p.X(24),p.Y(c),dash)+T(p.X(24)+8,p.Y(c)+4,t.replace(/ \(.*/,''),'','start'));
 b+=T(p.X(12),p.Y(40),'dashed lines: cumulative capacity as units are committed in priority order','tacc')+T(p.X(10),p.Y(ld(10))-10,'load curve','tred','end');
 return svg(700,270,b)})();
exports.govmech=(()=>{let b=L(70,20,70,200)+circ(70,200,4)+T(70,16,'shaft (speed)','','middle')
 +L(70,50,38,90)+L(70,50,102,90)+circ(38,90,8,'red')+circ(102,90,8,'red')+T(26,76,'flyballs','','end')+rect(58,104,24,10,'')+T(88,116,'sleeve (A)','','start')
 +L(70,118,70,128)+L(70,128,360,128,'stroke-width="3"')+dot(70,128)+T(70,144,'A','tacc')+dot(190,128)+T(190,116,'B','tacc')+dot(330,128)+T(330,116,'C','tacc')
 +L(190,128,190,170)+rect(150,170,80,42,'pilot valve')+L(230,181,300,181)+L(230,201,300,201)+rect(300,160,120,64,'main piston')
 +L(330,160,330,128)+L(400,160,400,60)+rect(350,24,100,36,'steam valve')
 +dot(250,128)+T(250,116,'D','tacc')+L(250,128,250,70)+rect(205,40,90,30,'speed changer')+T(205,86,'sets ΔP_ref','tacc','end')
 +T(480,100,'speed rises → balls fly out →','','start')+T(480,118,'A moves up, pilot valve (B) goes down','','start')+T(480,136,'→ oil flows to the piston, which','','start')+T(480,154,'closes the steam valve (lower Δf','','start')+T(480,172,'needs less power)','','start')
 +T(360,214,'oil','','start')+T(250,232,'feedback: the piston rod C','','middle')+T(250,248,'moves the lever and recentres B','','middle');
 return svg(720,260,b)})();
exports.lfresp=(()=>{const sim=(Ki,T0=40)=>{const dt=.005,Kp=100,Tp=20,R=2.4,Tg=.08,Tt=.3,D=.01;let f=0,Pv=0,Pm=0,Pr=0,out=[];for(let t=0;t<=T0;t+=dt){if(Math.abs(t*2-Math.round(t*2))<dt/2)out.push([t,f]);const df=(Kp*(Pm-D)-f)/Tp,dPv=(Pr-f/R-Pv)/Tg,dPm=(Pv-Pm)/Tt;f+=df*dt;Pv+=dPv*dt;Pm+=dPm*dt;Pr+=-Ki*f*dt}return out};
 const a=P(60,34,420,70,0,40,-2.2,0.1),b=P(60,150,420,100,0,40,-.035,.005);
 let s=T(60,24,'(a) no governor: Δf = −K_pΔP_D(1−e^{−t/T_p})','tacc','start')+a.axes('t (s)','Δf (Hz)')+a.curve(t=>-2*(1-Math.exp(-t/20)),'red',0,40)+T(a.X(25),a.Y(-1.2),'−2 Hz after minutes','tred','start');
 s+=T(60,142,'(b) with governor droop only, and (c) with integral control added','tacc','start')+b.axes('t (s)','Δf (Hz)');
 const dr=sim(0),ic=sim(.1);s+=path(dr.map(([t,f])=>[b.X(t),b.Y(f)]),'red')+path(ic.map(([t,f])=>[b.X(t),b.Y(f)]),'acc')
  +L(b.X(0),b.Y(-.0234),b.X(40),b.Y(-.0234),dash)+T(b.X(40)+8,b.Y(-.0234)+4,'−0.0234 Hz','tred','start')+T(b.X(14),b.Y(-.0234)+16,'(b) settles with a steady error','tred','start')+T(b.X(14),b.Y(-.007),'(c) integral control returns Δf to zero','tacc','start');
 return svg(660,280,s)})();
exports.lfinertia=(()=>{const p=P(60,30,400,190,0,5,-4,.2);let b=p.axes('t (s)','Δf (Hz)');
 [[2,'red'],[4,'acc'],[8,'']].forEach(([H,c])=>{const sl=-.1*50/(2*H);b+=L(p.X(0),p.Y(0),p.X(5),p.Y(sl*5),`class="${c}" stroke-width="2.2"`)+T(p.X(5)+6,p.Y(sl*5)+4,'H = '+H+' s ('+sl.toFixed(3)+' Hz/s)',c=='red'?'tred':c=='acc'?'tacc':'','start')});
 b+=T(p.X(.1),p.Y(-3.6),'loss of 0.1 pu of generation at t = 0, no governor yet:','','start')+T(p.X(.1),p.Y(-3.9)+8,'df/dt = − ΔP f₀ / (2H)  (rate of change of frequency)','tacc','start');
 return svg(700,260,b)})();
exports.lf2area=(()=>{let b=rect(20,40,150,110,'')+T(95,70,'Area 1','tacc')+T(95,92,'R₁, D₁, H₁','')+T(95,112,'β₁ = D₁ + 1/R₁','')+rect(390,40,150,110,'')+T(465,70,'Area 2','tacc')+T(465,92,'R₂, D₂, H₂','')+T(465,112,'β₂ = D₂ + 1/R₂','')
 +L(170,95,390,95,'stroke-width="3"')+T(280,84,'tie line, stiffness T₁₂','','middle')+arr(220,110,340,110,'red')+T(280,128,'ΔP₁₂ (area 1 → area 2)','tred','middle')
 +arr(95,10,95,38,'red')+T(105,22,'load step ΔP_L1','tred','start')+T(280,182,'ΔP₁₂ = (2πT₁₂/s)(Δf₁ − Δf₂)','tacc','middle')+T(280,202,'ACE_i = ΔP_tie,i + B_i Δf_i','tacc','middle');
 return svg(560,215,b)})();
exports.qvsys=(()=>{const p=P(60,30,380,190,0,1.2,.7,1.1);let b=p.axes('reactive load Q (pu)','bus voltage V (pu)')
 +p.curve(q=>1-.12*q,'red',0,1.2)+p.curve(q=>1-.12*(q-.4),'acc',0,1.2)+L(p.X(.8),p.Y(.7),p.X(.8),p.Y(1-.12*.8),dash)+L(p.X(.8),p.Y(1-.12*.8),p.X(.8),p.Y(1-.12*.4),'class="acc" stroke-width="3"')
 +dot(p.X(.8),p.Y(1-.12*.8),'red')+dot(p.X(.8),p.Y(1-.12*.4),'acc')+T(p.X(.8)+8,p.Y(.93)+4,'ΔV ≈ X ΔQ / V','tacc','start')
 +T(p.X(.05),p.Y(.8),'red: no compensation (V falls as Q grows)','tred','start')+T(p.X(.05),p.Y(.76),'blue: 0.4 pu capacitor connected','tacc','start');
 return svg(560,265,b)})();
exports.secstates=(()=>{const bx=(x,y,t,c)=>rect(x,y,110,42,'',c,0)+T(x+55,y+25,t);
 let b=bx(10,40,'Normal')+bx(160,40,'Alert')+bx(310,40,'Emergency')+bx(460,40,'In extremis')+bx(235,150,'Restorative')
  +arr(120,61,158,61,'red')+arr(270,61,308,61,'red')+arr(420,61,458,61,'red')+arr(515,82,345,150,'acc')+arr(235,171,65,84,'acc')
  +T(140,32,'disturbance','tred','middle')+T(290,32,'violation','tred','middle')+T(440,32,'cascade','tred','middle')+T(215,84,'preventive','tacc','end')+T(60,122,'resynchronise, restore load','tacc','start').replace('x="60"','x="22"')
  +T(300,106,'emergency','tacc','start')+T(300,122,'control, load shed','tacc','start')+arr(215,60,163,60,'').replace(/.*/,'');
 return svg(590,215,b)})();
exports.ptdf=(()=>{let b=circ(100,130,18)+T(100,135,'1')+circ(420,130,18)+T(420,135,'2')+circ(260,40,18)+T(260,45,'3')
 +L(118,130,402,130)+L(112,115,246,50)+L(274,50,408,115)
 +arr(100,200,100,150,'red')+T(112,198,'+1 pu injected','tred','start')+arr(420,150,420,200,'red')+T(408,198,'1 pu withdrawn','tred','end')
 +arr(220,150,300,150,'acc')+T(260,168,'2/3 (direct)','tacc')+arr(150,84,200,64,'acc')+T(120,70,'1/3','tacc','end')+arr(318,64,368,84,'acc')+T(398,70,'1/3 (via bus 3)','tacc','start')
 +T(260,224,'equal reactance on all three lines: the flow divides inversely to reactance','','middle');
 return svg(520,236,b)})();
exports.lmp=(()=>{let b=rect(30,40,120,60,'')+T(90,64,'Bus A','tacc')+T(90,84,'gen cost ₹20/MWh','')+rect(370,40,120,60,'')+T(430,64,'Bus B','tacc')+T(430,84,'gen cost ₹50/MWh','')
 +L(150,70,370,70,'stroke-width="4"')+arr(180,92,340,92,'red')+T(260,112,'line limit 100 MW (congested)','tred')+arr(430,100,430,150,'red')+T(442,142,'load 150 MW','tred','start')
 +T(90,150,'LMP_A = ₹20/MWh','tacc')+T(430,175,'LMP_B = ₹50/MWh','tacc')+T(260,150,'congestion rent = (50 − 20) × 100 = ₹3000 /h','','middle').replace('y="150"','y="200"');
 return svg(560,215,b)})();
exports.synclamp=(()=>{const col=(x,lbls,cross)=>{let b='';lbls.forEach((l,i)=>{const y=40+i*40;b+=T(x,y+4,l[0],'tacc','end')+L(x+6,y,x+80,y)+T(x+150,y+4,l[1],'tacc','start')+L(x+110,y,x+144,y);const y2=cross&&i>0?40+(3-i)*40:y;if(y2==y){b+=L(x+80,y,x+80,y)+circ(x+95,y,15)+T(x+95,y+4,'✱','')}else{b+=L(x+80,y,x+95,y2)+circ(x+95,y2,0)}});return b};
 let b=T(110,20,'dark-lamp method','tacc')+T(420,20,'bright–dark (two crossed)','tacc');
 [['R','R′'],['Y','Y′'],['B','B′']].forEach((l,i)=>{const y=50+i*40;b+=T(30,y+4,l[0],'tacc','end')+L(36,y,80,y)+circ(95,y,15)+T(95,y+4,'✱')+L(110,y,160,y)+T(166,y+4,l[1],'tacc','start')});
 [['R','R′',50,50],['Y','Y′',90,130],['B','B′',130,90]].forEach(([a,c,y,y2],i)=>{b+=T(340,50+i*40+4,a,'tacc','end')+L(346,50+i*40,370,50+i*40)+T(500,50+i*40+4,['R′','Y′','B′'][i],'tacc','start')+L(490,50+i*40,470,50+i*40)});
 b+=L(370,50,470,50)+circ(420,50,15)+T(420,54,'✱')+L(370,90,420,130)+L(370,130,420,90)+L(420,90,420,90)+L(420,130,420,130);
 b=b.replace(L(370,90,420,130)+L(370,130,420,90),L(370,90,395,110)+L(395,110,470,130)+L(370,130,395,110)+L(395,110,470,90)+circ(432,92,12)+T(432,96,'✱')+circ(432,128,12)+T(432,132,'✱'));
 b+=T(110,190,'all three lamps dark together at synchronism (and glow together if','','middle').replace('x="110"','x="20"').replace('text-anchor="middle"','text-anchor="start"')+T(20,208,'the phase sequence is right; sequence wrong → they flicker in turn)','','start')+T(300,190,'','')
  +T(340,190,'one lamp dark, two equally bright at synchronism;','','start')+T(340,208,'order of lighting shows fast or slow','','start');
 return svg(640,222,b)})();

// ---- operation figure fixes ----
exports.eccost=(()=>{const a=P(50,40,200,150,0,100,0,360),b=P(340,40,200,150,0,100,0,5);
 const C=p=>50+2*p+.01*p*p,ic=p=>2+.02*p;
 let s=T(150,18,'fuel cost C(P)  (₹/h)','tacc')+a.axes('P (MW)','')+a.curve(C,'acc')
  +L(a.X(30),a.Y(C(60)-3.2*30),a.X(90),a.Y(C(60)+3.2*30),'class="red"')+dot(a.X(60),a.Y(C(60)),'red')+L(a.X(60),a.Y(0),a.X(60),a.Y(C(60)),dash)
  +T(a.X(62),a.Y(C(60))+30,'slope = dC/dP = IC','tred','start')+T(a.X(3),a.Y(50)+16,'a = cost at no load','','start')
  +T(440,18,'incremental cost IC = dC/dP  (₹/MWh)','tacc')+b.axes('P (MW)','')+b.curve(ic,'acc')+L(b.X(60),b.Y(0),b.X(60),b.Y(ic(60)),dash)+L(b.X(0),b.Y(ic(60)),b.X(60),b.Y(ic(60)),dash)+dot(b.X(60),b.Y(ic(60)),'red')
  +T(b.X(0)-4,b.Y(ic(60))+4,'IC','tred','end')+T(b.X(2),b.Y(2)+16,'intercept b','','start')+T(b.X(60),b.Y(0)+16,'P','');
 return svg(620,235,s)})();
exports.edisp=(()=>{const p=P(60,30,440,200,0,300,15,55);const IC1=x=>20+.1*x,IC2=x=>25+.08*(300-x);const x0=161.11,l=36.11;
 let b=p.axes('P₁ (MW)','₹/MWh')+p.curve(IC1,'acc',0,300)+p.curve(IC2,'red',0,300)
  +L(p.X(x0),p.Y(15),p.X(x0),p.Y(l),dash)+L(p.X(0),p.Y(l),p.X(300),p.Y(l),dash)+dot(p.X(x0),p.Y(l),'')
  +T(p.X(300)+8,p.Y(l)+4,'λ = 36.1','','start')
  +arr(p.X(0),p.Y(15)+22,p.X(x0),p.Y(15)+22,'acc')+arr(p.X(300),p.Y(15)+22,p.X(x0),p.Y(15)+22,'red')
  +T(p.X(x0/2),p.Y(15)+40,'P₁ = 161.1 MW','tacc')+T(p.X((x0+300)/2),p.Y(15)+40,'P₂ = 138.9 MW (from the right)','tred')
  +T(p.X(20),p.Y(22.5)-8,'IC₁ = 20 + 0.1P₁','tacc','start')+T(p.X(120),p.Y(48),'IC₂ = 25 + 0.08P₂','tred','start');
 return svg(700,290,b)})();
exports.elimit=(()=>{const p=P(60,30,440,190,0,300,15,55);const IC1=x=>20+.1*x,IC2=x=>25+.08*(300-x);
 let b=p.axes('P₁ (MW)','₹/MWh')+p.curve(IC1,'acc',0,120)+p.curve(IC2,'red',0,300)+L(p.X(120),p.Y(15),p.X(120),p.Y(IC2(120)),dash)
  +dot(p.X(120),p.Y(IC1(120)),'')+dot(p.X(120),p.Y(IC2(120)),'')
  +L(p.X(120),p.Y(IC1(120)),p.X(120),p.Y(IC2(120)),'class="red" stroke-width="3"')+T(p.X(120)+10,p.Y(IC1(120))+16,'unit 1 stops at P₁max = 120 MW, IC = 32','tacc','start')+T(p.X(120)+10,p.Y(IC2(120))-10,'unit 2 sets λ = 39.4 (P₂ = 180)','tred','start')
  +T(p.X(150),p.Y(23),'unit 1 is cheaper at the margin','','start')+T(p.X(150),p.Y(20),'but cannot take more','','start');
 return svg(700,270,b)})();
exports.govmech=(()=>{let b=L(70,20,70,200)+circ(70,200,4)+T(70,14,'shaft (speed)','','middle')
 +L(70,50,38,90)+L(70,50,102,90)+circ(38,90,8,'red')+circ(102,90,8,'red')+T(22,70,'flyballs','','end')+rect(58,104,24,10,'')+T(92,112,'sleeve','','start')
 +L(70,118,70,128)+L(70,128,360,128,'stroke-width="3"')+dot(70,128)+T(54,148,'A','tacc')+dot(190,128)+T(190,116,'B','tacc')+dot(330,128)+T(330,116,'C','tacc')
 +L(190,128,190,170)+rect(150,170,80,42,'pilot valve')+L(230,181,300,181)+L(230,201,300,201)+rect(300,160,120,64,'main piston')+T(265,174,'oil','','middle')
 +L(330,160,330,128)+L(400,160,400,60)+rect(350,24,100,36,'steam valve')
 +dot(270,128)+T(270,148,'D','tacc')+L(270,128,270,74)+rect(210,44,120,30,'speed changer')+T(270,36,'sets ΔP_ref','tacc','middle')
 +T(500,100,'speed rises → balls fly out →','','start')+T(500,118,'A moves up, pilot valve (B) goes down','','start')+T(500,136,'→ oil flows to the piston, which','','start')+T(500,154,'closes the steam valve','','start')
 +T(250,244,'feedback: the piston rod C moves the lever and recentres B','','middle');
 return `<svg viewBox="-60 0 860 260" width="860" fill="none" stroke="currentColor" stroke-width="1.6" role="img">${b.replace(/<text /g,'<text stroke="none" ')}</svg>`})();
exports.lfresp=(()=>{const sim=(Ki,T0=40)=>{const dt=.005,Kp=100,Tp=20,R=2.4,Tg=.08,Tt=.3,D=.01;let f=0,Pv=0,Pm=0,Pr=0,out=[];for(let t=0;t<=T0;t+=dt){if(Math.abs(t*2-Math.round(t*2))<dt/2)out.push([t,f]);const df=(Kp*(Pm-D)-f)/Tp,dPv=(Pr-f/R-Pv)/Tg,dPm=(Pv-Pm)/Tt;f+=df*dt;Pv+=dPv*dt;Pm+=dPm*dt;Pr+=-Ki*f*dt}return out};
 const a=P(60,46,420,70,0,40,-2.2,0.1),b=P(60,176,420,100,0,40,-.035,.005);
 let s=T(60,18,'(a) no governor: Δf = −K_p ΔP_D (1 − e^(−t/T_p))','tacc','start')+a.axes('t (s)','Δf (Hz)')+a.curve(t=>-2*(1-Math.exp(-t/20)),'red',0,40)+T(a.X(25),a.Y(-1.2),'−2 Hz after minutes','tred','start');
 s+=T(60,148,'(b) governor droop only, (c) integral control added','tacc','start')+b.axes('t (s)','Δf (Hz)');
 const dr=sim(0),ic=sim(.1);s+=path(dr.map(([t,f])=>[b.X(t),b.Y(f)]),'red')+path(ic.map(([t,f])=>[b.X(t),b.Y(f)]),'acc')
  +L(b.X(0),b.Y(-.0234),b.X(40),b.Y(-.0234),dash)+T(b.X(40)+8,b.Y(-.0234)+4,'−0.0234 Hz','tred','start')+T(b.X(14),b.Y(-.0234)+16,'(b) settles with a steady error','tred','start')+T(b.X(14),b.Y(-.007),'(c) integral control returns Δf to zero','tacc','start');
 return svg(660,300,s)})();
exports.lfinertia=(()=>{const p=P(60,30,400,190,0,5,-6.5,.2);let b=p.axes('t (s)','Δf (Hz)');
 [[2,'red'],[4,'acc'],[8,'']].forEach(([H,c])=>{const sl=-.1*50/(2*H);b+=L(p.X(0),p.Y(0),p.X(5),p.Y(sl*5),`class="${c}" stroke-width="2.2"`)+T(p.X(5)+6,p.Y(sl*5)+4,'H = '+H+' s ('+sl.toFixed(3)+' Hz/s)',c=='red'?'tred':c=='acc'?'tacc':'','start')});
 b+=T(p.X(.1),p.Y(-5.6),'loss of 0.1 pu of generation at t = 0, no governor yet:','','start')+T(p.X(.1),p.Y(-6.1),'df/dt = − ΔP f₀ / (2H)  (rate of change of frequency)','tacc','start');
 return svg(700,260,b)})();
exports.qvsys=(()=>{const p=P(60,30,380,190,0,1.2,.7,1.1);let b=p.axes('reactive load Q (pu)','bus voltage V (pu)')
 +p.curve(q=>1-.12*q,'red',0,1.2)+p.curve(q=>1-.12*(q-.4),'acc',0,1.2)+L(p.X(.8),p.Y(.7),p.X(.8),p.Y(1-.12*.8),dash)+L(p.X(.8),p.Y(1-.12*.8),p.X(.8),p.Y(1-.12*.4),'class="acc" stroke-width="3"')
 +dot(p.X(.8),p.Y(1-.12*.8),'red')+dot(p.X(.8),p.Y(1-.12*.4),'acc')+T(p.X(.82),p.Y(1.03),'ΔV ≈ X ΔQ / V','tacc','start')
 +T(p.X(.02),p.Y(.78),'red: no capacitor','tred','start')+T(p.X(.02),p.Y(.74),'blue: 0.4 pu capacitor connected','tacc','start');
 return svg(560,265,b)})();
exports.secstates=(()=>{const bx=(x,y,t)=>rect(x,y,110,42,'')+T(x+55,y+25,t);
 let b=bx(10,40,'Normal')+bx(160,40,'Alert')+bx(310,40,'Emergency')+bx(460,40,'In extremis')+bx(235,150,'Restorative')
  +arr(120,61,158,61,'red')+arr(270,61,308,61,'red')+arr(420,61,458,61,'red')+arr(515,82,345,150,'acc')+arr(235,171,65,84,'acc')
  +T(140,32,'disturbance','tred')+T(290,32,'violation','tred')+T(440,32,'cascade','tred')
  +T(20,225,'Preventive control (re-dispatch, taps, reserves) returns Alert to Normal.','','start')+T(20,245,'Emergency control (protection, load shedding, islanding) stops the cascade.','','start')+T(20,265,'Restorative control resynchronises the islands and picks up the load.','','start');
 return svg(690,275,b)})();
exports.lmp=(()=>{let b=rect(30,30,140,70,'')+T(100,58,'Bus A','tacc')+T(100,82,'gen ₹20/MWh','')+rect(390,30,140,70,'')+T(460,58,'Bus B','tacc')+T(460,82,'gen ₹50/MWh','')
 +L(170,65,390,65,'stroke-width="4"')+arr(190,88,370,88,'red')+T(280,116,'line limit 100 MW (congested)','tred')+arr(460,100,460,140,'red')+T(472,134,'load 150 MW','tred','start')
 +T(100,125,'LMP_A = ₹20/MWh','tacc')+T(460,165,'LMP_B = ₹50/MWh','tacc')+T(280,200,'congestion rent = (50 − 20) × 100 = ₹3000 /h','','middle');
 return svg(640,215,b)})();
exports.synclamp=(()=>{let b=T(110,20,'dark-lamp method','tacc')+T(420,20,'bright–dark (two crossed)','tacc');
 [['R','R′'],['Y','Y′'],['B','B′']].forEach((l,i)=>{const y=50+i*40;b+=T(30,y+4,l[0],'tacc','end')+L(36,y,80,y)+circ(95,y,15)+T(95,y+4,'✱')+L(110,y,160,y)+T(166,y+4,l[1],'tacc','start')});
 [['R','R′'],['Y','Y′'],['B','B′']].forEach((l,i)=>{b+=T(340,50+i*40+4,l[0],'tacc','end')+L(346,50+i*40,370,50+i*40)+T(500,50+i*40+4,l[1],'tacc','start')+L(490,50+i*40,470,50+i*40)});
 b+=L(370,50,470,50)+circ(420,50,15)+T(420,54,'✱')+L(370,90,395,110)+L(395,110,470,130)+L(370,130,395,110)+L(395,110,470,90)+circ(432,92,12)+T(432,96,'✱')+circ(432,128,12)+T(432,132,'✱');
 b+=T(20,190,'all three lamps go dark together at','','start')+T(20,208,'synchronism if the sequence is right;','','start')+T(20,226,'wrong sequence: they flicker in turn','','start')
  +T(340,190,'one lamp dark, two equally bright','','start')+T(340,208,'at synchronism; the order in which','','start')+T(340,226,'they light shows fast or slow','','start');
 return svg(640,240,b)})();
exports.eccost=(()=>{const a=P(50,40,200,150,0,100,0,360),b=P(340,40,200,150,0,100,0,5);
 const C=p=>50+2*p+.01*p*p,ic=p=>2+.02*p;
 let s=T(150,18,'fuel cost C(P)  (₹/h)','tacc')+a.axes('P (MW)','')+a.curve(C,'acc')
  +L(a.X(30),a.Y(C(60)-3.2*30),a.X(90),a.Y(C(60)+3.2*30),'class="red"')+dot(a.X(60),a.Y(C(60)),'red')+L(a.X(60),a.Y(0),a.X(60),a.Y(C(60)),dash)
  +T(a.X(62),a.Y(C(60))+30,'slope = dC/dP = IC','tred','start')+T(a.X(3),a.Y(22),'a = cost at zero output','','start')
  +T(440,18,'incremental cost IC = dC/dP  (₹/MWh)','tacc')+b.axes('P (MW)','')+b.curve(ic,'acc')+L(b.X(60),b.Y(0),b.X(60),b.Y(ic(60)),dash)+L(b.X(0),b.Y(ic(60)),b.X(60),b.Y(ic(60)),dash)+dot(b.X(60),b.Y(ic(60)),'red')
  +T(b.X(0)-4,b.Y(ic(60))+4,'IC','tred','end')+T(b.X(2),b.Y(2)+16,'intercept b','','start')+T(b.X(60),b.Y(0)+16,'P','');
 return svg(620,235,s)})();
exports.elimit=(()=>{const p=P(60,30,440,190,0,300,15,55);const IC1=x=>20+.1*x,IC2=x=>25+.08*(300-x);
 let b=p.axes('P₁ (MW)','₹/MWh')+p.curve(IC1,'acc',0,120)+p.curve(IC2,'red',0,300)+L(p.X(120),p.Y(15),p.X(120),p.Y(IC2(120)),dash)
  +dot(p.X(120),p.Y(IC1(120)),'')+dot(p.X(120),p.Y(IC2(120)),'')
  +L(p.X(120),p.Y(IC1(120)),p.X(120),p.Y(IC2(120)),'class="red" stroke-width="3"')+T(p.X(116),p.Y(37.6),'unit 1 stops at 120 MW','tacc','end')+T(p.X(116),p.Y(35.4),'(IC = 32)','tacc','end')+T(p.X(120)+10,p.Y(IC2(120))-10,'unit 2 sets λ = 39.4 (P₂ = 180)','tred','start')
  +T(p.X(150),p.Y(23),'unit 1 is cheaper at the margin','','start')+T(p.X(150),p.Y(20),'but cannot take more','','start');
 return svg(700,270,b)})();
exports.lfinertia=(()=>{const p=P(60,30,400,190,0,5,-7.5,.2);let b=p.axes('t (s)','Δf (Hz)');
 [[2,'red'],[4,'acc'],[8,'']].forEach(([H,c])=>{const sl=-.1*50/(2*H);b+=L(p.X(0),p.Y(0),p.X(5),p.Y(sl*5),`class="${c}" stroke-width="2.2"`)+T(p.X(5)+6,p.Y(sl*5)+4,'H = '+H+' s ('+sl.toFixed(3)+' Hz/s)',c=='red'?'tred':c=='acc'?'tacc':'','start')});
 b+=T(60,252,'loss of 0.1 pu of generation at t = 0, no governor yet:','','start')+T(60,272,'df/dt = − ΔP f₀ / (2H)  (rate of change of frequency)','tacc','start');
 return svg(700,285,b)})();

// ---------- Protection and switchgear ----------
const cb=(x,y)=>rect(x-7,y-7,14,14,'','',0.0).replace('rx="5"','rx="1"')+`<rect x="${x-7}" y="${y-7}" width="14" height="14" fill="currentColor" stroke="none" style="fill-opacity:.85"/>`;
const gen=(x,y,s='G')=>circ(x,y,15)+T(x,y+5,s);
exports.pzones=(()=>{let b=L(30,110,640,110)+gen(55,110)+cb(95,110)+bus(130,110,0).replace('<rect','<rect').replace('width="0"','width="6"').replace(`y="${107}"`,'y="85"').replace('height="6"','height="50"')
 +cb(165,110)+circ(205,110,14)+circ(222,110,14)+cb(258,110)+`<rect x="287" y="85" width="6" height="50" fill="currentColor" stroke="none"/>`+cb(320,110)+L(320,110,520,110)+cb(520,110)+`<rect x="547" y="85" width="6" height="50" fill="currentColor" stroke="none"/>`+cb(580,110)+arr(610,110,640,110,'red');
 const z=(x1,x2,y1,y2,t,c)=>`<rect x="${x1}" y="${y1}" width="${x2-x1}" height="${y2-y1}" rx="12" class="${c}" ${dash} style="fill:none"/>`+T((x1+x2)/2,y2+14,t,c=='red'?'tred':'tacc');
 b+=z(35,110,50,150,'generator','')+z(118,182,62,138,'bus','red')+z(190,276,50,150,'transformer','')+z(282,336,62,138,'bus','red')+z(306,540,40,160,'line','')+z(532,596,62,138,'bus','red')
  +T(340,200,'Neighbouring zones overlap at every circuit breaker (square), so no part of the system is left unprotected.','','middle')+T(340,220,'Each zone is tripped by its own breakers only: the faulty part is isolated and the rest stays on.','','middle');
 return svg(680,232,b)})();
exports.ctsat=(()=>{const a=P(60,30,300,70,0,720,-1.4,1.4),b2=P(60,140,300,70,0,720,-6,6);const c=Math.PI/180;
 let s=T(60,20,'core flux (limited by saturation)','tacc','start')+a.axes('θ (deg)','')+a.curve(t=>Math.max(-1,Math.min(1,5*Math.sin(t*c))),'acc',0,720)+L(a.X(0),a.Y(1),a.X(720),a.Y(1),dash)+L(a.X(0),a.Y(-1),a.X(720),a.Y(-1),dash)+T(a.X(720)+8,a.Y(1)+4,'+φ_sat','','start')
 +T(60,130,'induced voltage across the open secondary','tred','start')+b2.axes('θ (deg)','')+b2.curve(t=>Math.abs(5*Math.sin(t*c))<1?5*Math.cos(t*c)*1.0:0,'red',0,720)
 +T(b2.X(360)+10,b2.Y(5.5),'tall narrow spikes (kV) at each flux zero','tred','start');
 return svg(560,235,s)})();
exports.ctphasor=(()=>{const o=[70,180],pt=(l,a)=>[o[0]+l*Math.cos(a*Math.PI/180),o[1]-l*Math.sin(a*Math.PI/180)];
 const A=pt(260,0),al=35,Ic=[18*Math.cos(al*Math.PI/180),-18*Math.sin(al*Math.PI/180)],Im=[50*Math.cos((al-90)*Math.PI/180),-50*Math.sin((al-90)*Math.PI/180)];
 const B=[A[0]+Ic[0],A[1]+Ic[1]],Cc=[B[0]+Im[0],B[1]+Im[1]];
 let s=arr(o[0],o[1],A[0],A[1],'acc')+T((o[0]+A[0])/2,o[1]+16,'K_n I_s','tacc')
  +arr(A[0],A[1],B[0],B[1],'red')+arr(B[0],B[1],Cc[0],Cc[1],'red')+arr(A[0],A[1],Cc[0],Cc[1],'')+arr(o[0],o[1],Cc[0],Cc[1],'')
  +T(Cc[0]+8,Cc[1]+14,'I_p','','start')+T((A[0]+Cc[0])/2+16,(A[1]+Cc[1])/2+8,'I_e','','start')+T(B[0]+10,B[1]-4,'I_c','tred','start')+T(Cc[0]+12,(B[1]+Cc[1])/2+22,'I_m','tred','start')
  +L(o[0],o[1],o[0]+150*Math.cos(al*Math.PI/180),o[1]-150*Math.sin(al*Math.PI/180),dash+' class="acc"')+T(o[0]+156*Math.cos(al*Math.PI/180),o[1]-156*Math.sin(al*Math.PI/180),'E (flux ⟂ below)','tacc','start')
  +T(o[0]+60,o[1]-14,'α','tacc')+T(300,45,'burden angle α: E leads I_s','tacc','start')+T(300,65,'I_c in phase with E, I_m lags E by 90°','tred','start')+T(300,85,'I_p = K_n I_s + I_e','','start')+T(300,105,'ratio error ≈ −(I_c cos α + I_m sin α) / I_p','','start')+T(300,125,'phase error ≈ (I_m cos α − I_c sin α) / I_p','','start');
 return svg(640,200,s)})();
exports.induction=(()=>{let b=L(40,170,300,170,'stroke-width="5"')+T(170,196,'aluminium disc (rotates)','','middle')
 +L(80,60,80,150)+L(80,60,220,60)+L(220,60,220,150)+L(80,150,110,150)+L(80,150,80,150)+L(190,150,220,150)
 +`<path d="M108 80a6 6 0 0 1 0 12a6 6 0 0 1 0 12a6 6 0 0 1 0 12" /><path d="M150 40" />`+rect(188,96,22,40,'')+T(199,92,'shading','','middle')+T(199,146,'ring','','middle')
 +arr(95,120,95,160,'acc')+T(70,122,'φ₁','tacc','end')+arr(205,120,205,160,'red')+T(232,122,'φ₂ (lags)','tred','start')+T(150,52,'electromagnet carrying the current coil','','middle')
 +arr(340,120,440,120,'acc')+T(450,124,'φ₁','tacc','start')+arr(340,120,408,166,'red')+T(414,176,'φ₂','tred','start')+`<path d="M385 120A45 45 0 0 1 380 140" />`+T(400,138,'θ','','start')
 +T(340,40,'torque  T ∝ φ₁ φ₂ sin θ','tacc','start')+T(340,62,'(largest at θ = 90°)','','start')+T(340,86,'eddy currents in the disc interact','','start')+T(340,104,'with the fluxes to give a driving torque','','start');
 return svg(620,210,b)})();
exports.idmt=(()=>{const p=P(60,26,420,200,1,20,0,10);
 const si=x=>.14/(Math.pow(x,.02)-1),vi=x=>13.5/(x-1),ei=x=>80/(x*x-1),lt=x=>120/(x-1);
 let b=p.axes('PSM','t (s) at TMS = 1')+p.curve(si,'acc',1.2,20)+p.curve(vi,'red',1.2,20)+p.curve(ei,'',1.2,20)+p.curve(lt,'acc',1.2,20).replace('class="acc"','class="acc" stroke-dasharray="3 4"')
 +T(p.X(20)+8,p.Y(si(20))+4,'standard inverse','tacc','start')+T(p.X(20)+8,p.Y(vi(20))+4,'very inverse','tred','start')+T(p.X(20)+8,p.Y(ei(20))+4,'extremely inverse','','start')+T(p.X(14),p.Y(7.5),'long-time inverse (dotted)','tacc','start');
 return svg(640,265,b)})();
exports.grading=(()=>{let b=L(30,50,600,50)+T(30,36,'source','','start');
 [[110,'A'],[270,'B'],[430,'C']].forEach(([x,n],i)=>{b+=cb(x,50)+T(x,34,n,'tacc')+L(x,57,x,170,dash)});
 b+=T(580,70,'load','','end')+arr(560,50,600,50,'red')+T(600,34,'fault','tred')+L(600,50,600,50);
 const base=205,h=[[110,1.1],[270,.7],[430,.3]];h.forEach(([x,t],i)=>{b+=`<rect x="${x-30}" y="${base-t*100}" width="60" height="${t*100}" rx="3" style="fill:currentColor;fill-opacity:.12"/>`+T(x,base-t*100-6,t.toFixed(1)+' s','tacc')});
 b+=L(60,base,500,base)+arr(215,base-30,215,base-70,'red')+T(222,base-48,'grading margin 0.4 s','tred','start')+T(540,base-70,'nearer the source:','','start')+T(540,base-52,'slower, because it','','start')+T(540,base-34,'is the back-up','','start')+T(300,base+22,'operating time of each relay for a fault just beyond C','','middle');
 return svg(660,235,b)})();
exports.rxall=(()=>{const o=[110,230],pt=(l,a)=>[o[0]+l*Math.cos(a*Math.PI/180),o[1]-l*Math.sin(a*Math.PI/180)];
 const zl=pt(170,75);let b=arr(o[0]-20,o[1],o[0]+330,o[1])+T(o[0]+336,o[1]+4,'R','','start')+arr(o[0],o[1]+10,o[0],20)+T(o[0]+6,16,'X','','start')
 +arr(o[0],o[1],zl[0],zl[1],'acc')+T(zl[0]+8,zl[1]+4,'line Z_L','tacc','start')
 +circ(o[0],o[1],100,'')+T(o[0]-104,o[1]-96,'impedance','','end')
 +(()=>{const c=pt(95,75);return circ(c[0],c[1],95,'red')+T(c[0]+100,c[1]-30,'mho','tred','start')})()
 +L(o[0]-60,o[1]-120,o[0]+260,o[1]-120,'class="acc" stroke-dasharray="6 4"')+T(o[0]+264,o[1]-116,'reactance','tacc','start')
 +`<ellipse cx="${o[0]+230}" cy="${o[1]-30}" rx="50" ry="26" style="fill:currentColor;fill-opacity:.12" stroke="none"/>`+T(o[0]+230,o[1]-27,'load','','middle')+T(o[0]+230,o[1]-14,'(low φ)','','middle')
 +T(40,265,'All three are circles or lines on the R–X plane. The mho circle passes through the origin and is directional.','','start');
 return svg(640,275,b)})();
exports.diffsch=(()=>{const pn=(x0,t,ext)=>{let b=T(x0+130,16,t,'tacc')+`<rect x="${x0+70}" y="60" width="120" height="70" rx="6" ${dash} style="fill:none"/>`+T(x0+130,98,'protected','','middle')+T(x0+130,114,'element','','middle')
  +L(x0,95,x0+70,95)+L(x0+190,95,x0+260,95)+circ(x0+55,95,9)+circ(x0+205,95,9)+T(x0+55,78,'CT₁','','middle')+T(x0+205,78,'CT₂','','middle')
  +L(x0+55,104,x0+55,170)+L(x0+205,104,x0+205,170)+L(x0+55,170,x0+205,170)+rect(x0+105,155,50,30,'OC')+T(x0+130,205,'operating coil','','middle')
  +arr(x0+8,85,x0+40,85,'red');
  if(ext){b+=arr(x0+215,85,x0+250,85,'red')+arr(x0+66,125,x0+66,150,'acc')+arr(x0+194,150,x0+194,125,'acc')+T(x0+130,235,'external fault: the secondary currents circulate','tacc','middle')+T(x0+130,252,'through the pilot loop, little or no current in OC','tacc','middle')}
  else b+=arr(x0+250,85,x0+218,85,'red')+arr(x0+66,125,x0+66,150,'acc')+arr(x0+194,125,x0+194,150,'acc')+T(x0+130,235,'internal fault: both sides feed the fault,','tred','middle')+T(x0+130,252,'the currents add in OC and the relay operates','tred','middle');
  return b};
 return svg(640,262,pn(10,'through (external) fault',true)+pn(340,'internal fault',false))})();
exports.diffbias=(()=>{const p=P(60,26,360,200,0,10,0,6);const K=.3,I0=.3;let b=p.axes('restraint current  |I₁+I₂|/2','operating current  |I₁−I₂|')
 +p.curve(x=>K*x+I0,'red',0,10)+L(p.X(0),p.Y(I0),p.X(10),p.Y(I0),dash)+T(p.X(.1),p.Y(I0)+14,'I₀ (minimum pick-up)','','start')
 +T(p.X(2),p.Y(5),'OPERATE','tred')+T(p.X(7),p.Y(1.1),'RESTRAIN','tacc')+T(p.X(5),p.Y(K*5+I0)-20,'slope K (bias)','tred','start')
 +T(p.X(.3),p.Y(5.6),'unequal CT saturation on a heavy through fault','','start')+T(p.X(.3),p.Y(5.2),'needs more spill current to trip','','start');
 return svg(520,265,b)})();
exports.tfdiff=(()=>{const tri=(x,y)=>`<path d="M${x} ${y-14}L${x+16} ${y+12}L${x-16} ${y+12}Z"/>`;
 let b=rect(150,40,130,70,'Δ – Y')+T(215,78,'transformer','','middle')+T(140,66,'Y','tacc','end')+T(290,66,'Δ','tacc','start')
  +L(60,60,150,60)+L(60,90,150,90)+T(30,76,'HV','','end')+L(280,60,370,60)+L(280,90,370,90)+T(400,76,'LV','','start')
  +circ(100,60,7)+circ(100,90,7)+circ(330,60,7)+circ(330,90,7)
  +L(100,67,100,150)+L(330,97,330,150)+tri(100,170)+T(100,206,'CTs connected in Δ','tacc','middle')+`<path d="M330 150L330 170M330 170L312 185M330 170L348 185"/>`+T(330,206,'CTs connected in Y','tacc','middle')
  +L(116,170,200,170)+L(200,170,200,150)+rect(200,140,110,36,'differential relay')
  +T(215,238,'Δ on the star side advances the currents by 30° and removes zero sequence;','','middle')+T(215,256,'Y on the delta side leaves them as they are: the secondary currents match.','','middle');
 return svg(440,268,b)})();
exports.inrush=(()=>{const a=P(60,26,440,80,0,25,-.2,3.2),b2=P(60,140,440,80,0,25,0,3);const dd=t=>1.6*Math.exp(-t/18);
 const fl=t=>-Math.cos(t)+dd(t);let s=T(60,20,'core flux: offset by residual flux and switching instant','tacc','start')+a.axes('t (rad)','').replace(/\(rad\)/,'')+a.curve(t=>fl(t)+1.0,'acc',0,25)+L(a.X(0),a.Y(2),a.X(25),a.Y(2),dash)+T(a.X(25)+8,a.Y(2)+4,'φ_sat','','start')
 +T(60,134,'magnetising current: pulses of one polarity only','tred','start')+b2.axes('t','')+b2.curve(t=>Math.max(0,(fl(t)+1.0-2)*3),'red',0,25)+T(b2.X(8),b2.Y(2.7),'peaks 5 to 10 times rated current,','','start')+T(b2.X(8),b2.Y(2.3),'rich in 2nd harmonic, decay in seconds','','start');
 return svg(620,235,s)})();
exports.buchholz=(()=>{let b=rect(40,110,200,100,'')+T(140,175,'transformer tank (oil)','','middle')+rect(80,125,60,45,'core','','0.15')+rect(200,35,110,40,'conservator')+L(260,75,260,95)+L(260,95,170,110)
 +`<rect x="195" y="88" width="46" height="22" rx="4" style="fill:var(--bg)"/>`+T(218,102,'relay','','middle')+L(170,110,195,100)+L(215,110,170,110).replace(/.*/,'')
 +T(330,100,'gas rises from the tank','','start')+T(330,118,'toward the conservator','','start')+arr(155,118,175,108,'red')
 +T(330,150,'slow gas: top float tips → alarm','tacc','start')+T(330,168,'oil surge (heavy fault): lower flap','tred','start')+T(330,186,'is pushed → trip','tred','start');
 return svg(560,225,b)})();
exports.genneutral=(()=>{let b=T(70,16,'stator winding','','middle')+L(70,24,70,180,'stroke-width="3"')+T(86,40,'line terminal','','start')+L(70,180,70,200)+rect(45,200,50,24,'R_n')+gnd(70,224)+T(120,212,'neutral resistor','','start')
 +dot(70,110,'red')+T(86,108,'fault at fraction p of the winding from the neutral','tred','start').replace('x="86"','x="84"').replace('y="108"','y="120"')+arr(70,110,70,110,'red')
 +`<path d="M70 110L130 110" stroke-dasharray="5 4" class="red"/>`+T(140,106,'','');
 const p=P(330,34,230,150,0,1,0,1.1);b+=p.axes('p','I_f / (V_ph/R_n)')+L(p.X(0),p.Y(0),p.X(1),p.Y(1),'class="red" stroke-width="2.5"')+L(p.X(0),p.Y(.3),p.X(1),p.Y(.3),dash)+L(p.X(.3),p.Y(0),p.X(.3),p.Y(.3),dash)
  +T(p.X(1)+6,p.Y(.3)+4,'pick-up','','start')+T(p.X(.3),p.Y(0)+16,'p_min','tred')+T(p.X(.05),p.Y(.7),'fault current falls linearly','','start')+T(p.X(.05),p.Y(.62),'towards the neutral','','start')+T(p.X(.05),p.Y(.14),'unprotected zone','tred','start');
 return svg(620,250,b)})();
exports.rrrvckt=(()=>{let b=circ(50,110,16)+T(50,114,'~')+L(50,94,50,60)+L(50,60,100,60)+`<path d="M100 60a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0"/>`+T(154,44,'L','','middle')+L(172,60,260,60)+dot(220,60)
 +L(220,60,220,100)+L(206,100,234,100)+L(206,108,234,108)+L(220,108,220,130)+gnd(220,130)+T(250,106,'C','','start')
 +L(260,60,320,60)+rect(300,48,40,24,'CB')+L(340,60,400,60)+L(400,60,400,130)+gnd(400,130)+L(50,126,50,150)+gnd(50,150)
 +T(400,48,'fault','tred','start')+T(150,170,'source voltage V_m sin ωt, system inductance L, capacitance C to earth on the source side','','start');
 return svg(560,185,b)})();
exports.rrrv=(()=>{const c=Math.PI/180;const a=P(60,26,420,80,0,720,-1.2,1.2);let s=T(60,18,'(a) source voltage and fault current (lags by almost 90°)','tacc','start')+a.axes('θ (deg)','')+a.curve(t=>Math.sin(t*c),'acc',0,720)+a.curve(t=>-Math.cos(t*c),'red',0,720)
 +dot(a.X(90),a.Y(0),'')+T(a.X(90),a.Y(0)+16,'current zero','','middle')+L(a.X(90),a.Y(0),a.X(90),a.Y(1),dash)+T(a.X(90)+6,a.Y(1)+4,'V_m','','start');
 const b=P(60,160,420,80,0,3,0,2.2);const wn=2*Math.PI;s+=T(60,152,'(b) after current zero, the voltage across the breaker (time axis expanded)','tred','start')+b.axes('t / T_n','')
  +b.curve(t=>1-Math.exp(-t/2.2)*Math.cos(wn*t),'red',0,3)+L(b.X(0),b.Y(1),b.X(3),b.Y(1),dash)+L(b.X(.5),b.Y(0),b.X(.5),b.Y(1.9),dash)+T(b.X(3)+8,b.Y(1)+4,'V_m','','start')+T(b.X(.5)+6,b.Y(2.05),'peak = 2V_m at t = π√(LC)','','start')+L(b.X(0),b.Y(0),b.X(.25),b.Y(1.0),'class="acc" stroke-width="1.4"')+T(b.X(.28),b.Y(.45),'maximum RRRV = V_m/√(LC)','tacc','start');
 return svg(660,260,s)})();
exports.slepian=(()=>{const p=P(60,26,360,190,0,10,0,2.4);let b=p.axes('time after current zero','voltage')+p.curve(t=>.15+.18*t,'',0,10)+p.curve(t=>1-Math.cos(t*.65),'red',0,4.8)+p.curve(t=>1-Math.cos(t*.4),'acc',0,7.8)+p.curve(t=>1-Math.cos(t*.65),'red',0,0.0)
 +T(p.X(4.8)+4,p.Y(1.9),'fast recovery: restrikes','tred','start')+T(p.X(7.8)+4,p.Y(1.9),'slow recovery: interrupts','tacc','start')+T(p.X(7),p.Y(1.5)+60,'dielectric strength of the gap','','start')+T(p.X(1.2),p.Y(2.3),'if the recovery voltage exceeds the strength at any instant, the arc restrikes','','start');
 return svg(640,245,b)})();
exports.chop=(()=>{const c=Math.PI/180;const a=P(60,26,420,70,0,100,-1.2,1.2),b2=P(60,140,420,70,0,100,-1.2,1.2);const ch=40;
 let s=T(60,18,'(a) small inductive current chopped before its natural zero','tacc','start')+a.axes('t','')+a.curve(t=>t<=ch?Math.sin(t*c*3.6):0,'acc',0,100)+L(a.X(ch),a.Y(Math.sin(ch*c*3.6)),a.X(ch),a.Y(0),'class="red" stroke-width="3"')+T(a.X(ch)+8,a.Y(Math.sin(ch*c*3.6))+4,'i_ch','tred','start')
 +T(60,132,'(b) trapped energy ½Li² is exchanged with C: v = i_ch √(L/C)','tred','start')+b2.axes('t','')+b2.curve(t=>t<ch?0:Math.exp(-(t-ch)/40)*Math.cos((t-ch)*.4),'red',0,100).replace('class="red"','class="red"')
 +T(b2.X(ch)+8,b2.Y(1.05),'peak i_ch√(L/C)','tred','start');
 return svg(600,225,s)})();
exports.sf6puffer=(()=>{let b=rect(40,60,220,70,'')+T(150,52,'cylinder (moves with the contact)','','middle')+L(260,95,330,95,'stroke-width="5"')+T(330,80,'moving contact','','start')
 +L(40,95,0,95)+L(100,60,100,130)+T(100,150,'fixed piston','','middle')+rect(200,82,40,26,'nozzle')+arr(150,78,198,90,'acc')+T(160,160,'gas compressed by the motion','tacc','middle')
 +circ(222,95,5,'red')+T(222,70,'arc','tred','middle')+arr(235,110,285,150,'red')+T(290,166,'gas blast cools the arc','tred','start')+L(300,95,340,95).replace(/.*/,'')
 +T(380,100,'SF₆ captures free electrons','','start')+T(380,118,'(electronegative), so the gap','','start')+T(380,136,'recovers strength very fast','','start');
 return svg(620,180,b)})();
exports.vacuum=(()=>{let b=rect(60,30,80,140,'')+T(100,22,'ceramic/glass envelope, about 10⁻⁶ torr','','middle')+L(100,10,100,70,'stroke-width="5"')+T(110,50,'fixed contact','','start').replace('x="110"','x="150"')
 +L(100,90,100,170,'stroke-width="5"')+T(150,140,'moving contact','','start')+`<path d="M82 170L118 170M82 176L118 176M82 182L118 182"/>`+T(150,182,'bellows','','start')+rect(70,70,60,24,'').replace(/<text.*/,'')
 +T(150,84,'arc in metal vapour,','','start').replace('x="150"','x="220"')+T(220,102,'condenses on the shield at','','start')+T(220,120,'current zero: very fast recovery','','start')+T(150,74,'','');
 return svg(520,195,b)})();
exports.inscoord=(()=>{const p=P(60,26,380,190,0,100,0,2.6);let b=p.axes('t (µs)','voltage (pu)')+p.curve(t=>3.4*(Math.exp(-t/60)-Math.exp(-t/1.2)),'red',0,100)
 +p.curve(t=>Math.min(1.2,3.4*(Math.exp(-t/60)-Math.exp(-t/1.2))),'acc',0,100)+L(p.X(0),p.Y(1.2),p.X(100),p.Y(1.2),dash)+L(p.X(0),p.Y(1.6),p.X(100),p.Y(1.6),dash)
 +T(p.X(100)+8,p.Y(1.2)+4,'arrester protective level','tacc','start')+T(p.X(100)+8,p.Y(1.6)+4,'equipment BIL','','start')+arr(p.X(80),p.Y(1.2)+2,p.X(80),p.Y(1.6)-2,'').replace(/.*/,'')
 +T(p.X(40),p.Y(2.3),'incoming surge (red)','tred','start')+T(p.X(40),p.Y(1.0)+6,'clipped by arrester (blue)','tacc','start')+T(p.X(2),p.Y(1.4),'margin','','start');
 return svg(660,250,b)})();

// ---- protection figure fixes ----
const Zp=(x0,y0,w,h,xa,xb,ya,yb)=>{const p=P(x0,y0,w,h,xa,xb,ya,yb);
 p.axes0=(xl,yl='')=>arr(x0,p.Y(0),x0+w+8,p.Y(0))+arr(x0,y0+h,x0,y0-8)+T(x0+w+12,p.Y(0)+5,xl,'','start')+T(x0+8,y0-6,yl,'','start');
 p.fine=(f,c,a=xa,b=xb,n=1200)=>path(Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return[p.X(x),p.Y(Math.max(ya,Math.min(yb,f(x))))]}),c);return p};
const genc=(x,y,s='G')=>`<circle cx="${x}" cy="${y}" r="15" style="fill:var(--bg)"/>`+T(x,y+5,s);
exports.pzones=(()=>{const barv=x=>`<rect x="${x}" y="85" width="6" height="50" fill="currentColor" stroke="none"/>`;
 let b=L(30,110,650,110)+genc(55,110)+cb(95,110)+barv(130)+cb(165,110)+circ(205,110,14)+circ(222,110,14)+cb(258,110)+barv(287)+cb(320,110)+cb(520,110)+barv(547)+cb(580,110)+arr(610,110,650,110,'red');
 const z=(x1,x2,y1,y2,t,c,above)=>`<rect x="${x1}" y="${y1}" width="${x2-x1}" height="${y2-y1}" rx="12" class="${c}" ${dash} style="fill:none"/>`+T((x1+x2)/2,above?y1-6:y2+14,t,c=='red'?'tred':'tacc');
 b+=z(35,110,50,150,'generator','')+z(118,182,62,138,'bus','red',true)+z(190,276,50,150,'transformer','')+z(282,336,62,138,'bus','red',true)+z(306,540,40,160,'line','')+z(532,596,62,138,'bus','red',true)
  +T(340,196,'Neighbouring zones overlap at every circuit breaker (square):','','middle')+T(340,214,'no part of the system is left unprotected.','','middle')+T(340,238,'Each zone trips only its own breakers, so the rest stays on.','','middle');
 return svg(690,250,b)})();
exports.ctsat=(()=>{const a=Zp(60,36,330,70,0,720,-1.4,1.4),b2=Zp(60,150,330,70,0,720,-6,6);const c=Math.PI/180;
 let s=T(60,22,'core flux (limited by saturation)','tacc','start')+a.axes0('θ (deg)','')+a.fine(t=>Math.max(-1,Math.min(1,5*Math.sin(t*c))),'acc',0,720,1440)+L(a.X(0),a.Y(1),a.X(720),a.Y(1),dash)+L(a.X(0),a.Y(-1),a.X(720),a.Y(-1),dash)+T(a.X(720)+8,a.Y(1)+4,'±φ_sat','','start')
 +T(60,136,'induced voltage across the open secondary: e = dφ/dt','tred','start')+b2.axes0('θ (deg)','')+b2.fine(t=>Math.abs(5*Math.sin(t*c))<1?5*Math.cos(t*c):0,'red',0,720,1440)
 +T(60,234,'tall narrow spikes (many kV) at every flux zero crossing','tred','start');
 return svg(620,246,s)})();
exports.ctphasor=(()=>{const o=[70,120],pt=(l,a)=>[o[0]+l*Math.cos(a*Math.PI/180),o[1]-l*Math.sin(a*Math.PI/180)];
 const A=pt(260,0),al=35,Ic=[18*Math.cos(al*Math.PI/180),-18*Math.sin(al*Math.PI/180)],Im=[50*Math.cos((al-90)*Math.PI/180),-50*Math.sin((al-90)*Math.PI/180)];
 const B=[A[0]+Ic[0],A[1]+Ic[1]],Cc=[B[0]+Im[0],B[1]+Im[1]];
 let s=arr(o[0],o[1],A[0],A[1],'acc')+T((o[0]+A[0])/2,o[1]-8,'K_n I_s','tacc')
  +arr(A[0],A[1],B[0],B[1],'red')+arr(B[0],B[1],Cc[0],Cc[1],'red')+arr(A[0],A[1],Cc[0],Cc[1],'')+arr(o[0],o[1],Cc[0],Cc[1],'')
  +T(Cc[0]-14,Cc[1]+22,'I_p','','end')+T(A[0]-8,A[1]+34,'I_e','','end')+T(B[0]+10,B[1]-4,'I_c','tred','start')+T(B[0]+22,B[1]+28,'I_m','tred','start')
  +L(o[0],o[1],o[0]+130*Math.cos(al*Math.PI/180),o[1]-130*Math.sin(al*Math.PI/180),'class="acc" stroke-dasharray="5 4"')+T(o[0]+138*Math.cos(al*Math.PI/180),o[1]-138*Math.sin(al*Math.PI/180),'E','tacc','start')
  +T(o[0]+72,o[1]-20,'α','tacc')+T(400,30,'burden angle α: E leads I_s','tacc','start')+T(400,52,'I_c in phase with E, I_m lags E by 90°','tred','start')+T(400,78,'I_p = K_n I_s + I_e','','start')+T(400,100,'ratio error ≈ −(I_c cos α + I_m sin α)/I_p','','start')+T(400,122,'phase error ≈ (I_m cos α − I_c sin α)/I_p','','start');
 return svg(700,190,s)})();
exports.induction=(()=>{let b=L(40,170,300,170,'stroke-width="5"')+T(170,196,'aluminium disc (rotates)','','middle')
 +L(80,60,80,150)+L(80,60,220,60)+L(220,60,220,150)+L(80,150,110,150)+L(190,150,220,150)
 +`<path d="M108 80a6 6 0 0 1 0 12a6 6 0 0 1 0 12a6 6 0 0 1 0 12" />`+rect(210,96,20,40,'')+T(240,112,'shading','','start')+T(240,128,'ring','','start')
 +arr(95,120,95,160,'acc')+T(88,128,'φ₁','tacc','end')+arr(195,120,195,160,'red')+T(188,128,'φ₂ (lags)','tred','end')+T(150,50,'electromagnet carrying the current coil','','middle')
 +arr(340,120,440,120,'acc')+T(450,124,'φ₁','tacc','start')+arr(340,120,408,166,'red')+T(414,176,'φ₂','tred','start')+`<path d="M385 120A45 45 0 0 1 380 140" />`+T(400,138,'θ','','start')
 +T(340,40,'torque  T ∝ φ₁ φ₂ sin θ','tacc','start')+T(340,62,'(largest at θ = 90°)','','start')+T(340,86,'eddy currents in the disc interact','','start')+T(340,104,'with the fluxes to give a driving torque','','start');
 return svg(620,210,b)})();
exports.idmt=(()=>{const p=P(60,26,420,200,1,20,0,10);
 const si=x=>.14/(Math.pow(x,.02)-1),vi=x=>13.5/(x-1),ei=x=>80/(x*x-1);
 let b=p.axes('PSM','')+T(60,16,'operating time t (s) at TMS = 1','','start')+p.curve(si,'acc',1.5,20)+p.curve(vi,'red',1.2,20)+p.curve(ei,'',1.2,20)
 +L(p.X(10),p.Y(9.2),p.X(11.2),p.Y(9.2),'class="acc" stroke-width="2.5"')+T(p.X(11.6),p.Y(9.2)+4,'standard inverse','tacc','start')+L(p.X(10),p.Y(8.4),p.X(11.2),p.Y(8.4),'class="red" stroke-width="2.5"')+T(p.X(11.6),p.Y(8.4)+4,'very inverse','tred','start')+L(p.X(10),p.Y(7.6),p.X(11.2),p.Y(7.6),'stroke-width="2.5"')+T(p.X(11.6),p.Y(7.6)+4,'extremely inverse','','start');
 return svg(640,265,b)})();
exports.grading=(()=>{let b=L(30,60,640,60)+T(30,44,'source','','start');
 const base=215,h=[[120,1.1,'A'],[290,.7,'B'],[460,.3,'C']];
 h.forEach(([x,t,n])=>{b+=cb(x,60)+T(x,44,'relay '+n,'tacc')+L(x,67,x,base-t*100-18,dash)+`<rect x="${x-30}" y="${base-t*100}" width="60" height="${t*100}" rx="3" style="fill:currentColor;fill-opacity:.12"/>`+T(x,base-t*100-6,t.toFixed(1)+' s','tacc')});
 b+=L(60,base,560,base)+arr(205,base-70,205,base-108,'red')+T(214,base-92,'margin 0.4 s','tred','start')+arr(600,90,600,64,'red')+T(600,106,'fault','tred')+T(600,122,'beyond C','tred')
 +T(60,base+24,'Operating time of each relay for the fault shown:','','start')+T(60,base+42,'the one nearer the source is slower because it is the back-up.','','start');
 return svg(700,262,b)})();
exports.rxall=(()=>{const o=[140,230],pt=(l,a)=>[o[0]+l*Math.cos(a*Math.PI/180),o[1]-l*Math.sin(a*Math.PI/180)];
 const zl=pt(170,75);let b=arr(o[0]-20,o[1],o[0]+330,o[1])+T(o[0]+336,o[1]+4,'R','','start')+arr(o[0],o[1]+4,o[0],20)+T(o[0]+6,16,'X','','start')
 +arr(o[0],o[1],zl[0],zl[1],'acc')+T(zl[0]+8,zl[1]+4,'line Z_L','tacc','start')
 +`<path d="M${o[0]-100} ${o[1]}A100 100 0 0 1 ${o[0]+100} ${o[1]}"/>`+T(o[0]-130,o[1]+20,'impedance circle','','start')
 +(()=>{const c=pt(95,75);return circ(c[0],c[1],95,'red')+T(c[0]+100,c[1]-46,'mho','tred','start')})()
 +L(o[0]-60,o[1]-130,o[0]+260,o[1]-130,'class="acc" stroke-dasharray="6 4"')+T(o[0]+264,o[1]-126,'reactance','tacc','start')
 +`<ellipse cx="${o[0]+230}" cy="${o[1]-30}" rx="50" ry="26" style="fill:currentColor;fill-opacity:.12" stroke="none"/>`+T(o[0]+230,o[1]-27,'load','','middle')+T(o[0]+230,o[1]-14,'(low φ)','','middle')
 +T(30,262,'Circles and a line on the R–X plane. The mho circle passes through','','start')+T(30,280,'the origin, so it is directional.','','start');
 return svg(640,292,b)})();
exports.diffsch=(()=>{const pn=(x0,t,ext)=>{let b=T(x0+130,16,t,'tacc')+`<rect x="${x0+70}" y="50" width="120" height="70" rx="6" ${dash} style="fill:none"/>`+T(x0+130,88,'protected','','middle')+T(x0+130,104,'element','','middle')
  +L(x0,95,x0+70,95)+L(x0+190,95,x0+260,95)+circ(x0+55,95,9)+circ(x0+205,95,9)+T(x0+55,72,'CT₁','','middle')+T(x0+205,72,'CT₂','','middle')
  +L(x0+55,104,x0+55,170)+L(x0+205,104,x0+205,170)+L(x0+55,170,x0+205,170)+rect(x0+105,155,50,30,'OC')+T(x0+130,205,'operating coil','','middle')
  +arr(x0+8,85,x0+40,85,'red');
  if(ext){b+=arr(x0+215,85,x0+250,85,'red')+arr(x0+66,125,x0+66,150,'acc')+arr(x0+194,150,x0+194,125,'acc')+T(x0+130,232,'external fault: secondary currents','tacc','middle')+T(x0+130,250,'circulate in the pilot loop;','tacc','middle')+T(x0+130,268,'almost nothing flows in OC','tacc','middle')}
  else b+=arr(x0+250,85,x0+218,85,'red')+arr(x0+66,125,x0+66,150,'acc')+arr(x0+194,125,x0+194,150,'acc')+T(x0+130,232,'internal fault: both ends feed it,','tred','middle')+T(x0+130,250,'the currents add in OC','tred','middle')+T(x0+130,268,'and the relay operates','tred','middle');
  return b};
 return svg(640,280,pn(10,'through (external) fault',true)+pn(340,'internal fault',false))})();
exports.diffbias=(()=>{const p=P(60,26,360,200,0,10,0,6);const K=.3,I0=.3;let b=p.axes('restraint','operating current |I₁−I₂|')
 +p.curve(x=>K*x+I0,'red',0,10)+L(p.X(0),p.Y(I0),p.X(10),p.Y(I0),dash)+T(p.X(6.2),p.Y(I0)-6,'I₀ (minimum pick-up)','','start')
 +T(p.X(2),p.Y(4.5),'OPERATE','tred')+T(p.X(7.6),p.Y(1.0),'RESTRAIN','tacc')+T(p.X(5.4),p.Y(K*5.4+I0)-22,'slope K (bias)','tred','start')
 +T(60,250,'restraint current = |I₁ + I₂| / 2. Unequal CT saturation on','','start')+T(60,268,'a heavy through fault creates spill current, so the pick-up','','start')+T(60,286,'is raised in proportion to the through current.','','start');
 return svg(600,298,b)})();
exports.tfdiff=(()=>{const tri=(x,y)=>`<path d="M${x} ${y-14}L${x+16} ${y+12}L${x-16} ${y+12}Z"/>`;
 let b=rect(150,40,130,70,'Y – Δ')+T(140,66,'Y','tacc','end')+T(290,66,'Δ','tacc','start')
  +L(60,60,150,60)+L(60,90,150,90)+T(30,76,'HV','','end')+L(280,60,370,60)+L(280,90,370,90)+T(400,76,'LV','','start')
  +circ(100,60,7)+circ(100,90,7)+circ(330,60,7)+circ(330,90,7)
  +L(100,97,100,150)+L(330,97,330,150)+tri(100,170)+T(100,206,'CTs connected in Δ','tacc','middle')+`<path d="M330 150L330 170M330 170L312 185M330 170L348 185"/>`+T(330,206,'CTs connected in Y','tacc','middle')
  +L(116,170,190,170)+L(270,158,270,170)+rect(190,152,130,36,'differential relay')
  +T(20,238,'Δ-connected CTs on the star side shift the currents by 30°','','start')+T(20,256,'and remove zero sequence; Y-connected CTs on the delta side','','start')+T(20,274,'leave them as they are, so the two secondary currents match','','start')+T(20,292,'for load and external faults.','','start');
 return svg(560,304,b)})();
exports.inrush=(()=>{const a=Zp(60,30,440,80,0,25,-.2,3.2),b2=Zp(60,150,440,80,0,25,0,3);const dd=t=>1.6*Math.exp(-t/18);
 const fl=t=>-Math.cos(t)+dd(t);let s=T(60,20,'core flux: offset by residual flux and the switching instant','tacc','start')+a.axes('t','')+a.fine(t=>fl(t)+1.0,'acc',0,25)+L(a.X(0),a.Y(2),a.X(25),a.Y(2),dash)+T(a.X(25)+8,a.Y(2)+4,'φ_sat','','start')
 +T(60,140,'magnetising current: pulses of one polarity only','tred','start')+b2.axes('t','')+b2.fine(t=>Math.max(0,(fl(t)+1.0-2)*3),'red',0,25)
 +T(60,252,'Peaks 5 to 10 times rated current, rich in 2nd harmonic,','','start')+T(60,270,'and they die away over seconds.','','start');
 return svg(620,282,s)})();
exports.buchholz=(()=>{let b=rect(40,120,200,100,'')+T(190,200,'tank (oil)','','middle')+rect(70,135,60,45,'core','','0.15')+rect(130,20,150,36,'conservator')
 +L(90,120,90,38)+L(90,38,130,38)+rect(70,70,40,28,'relay')+arr(60,112,60,90,'red')+T(52,104,'gas','tred','end')
 +T(300,90,'gas from an internal fault rises','','start')+T(300,108,'through the pipe to the conservator','','start')
 +T(300,140,'slow gas: top float tips → alarm','tacc','start')+T(300,158,'oil surge (heavy fault): lower flap','tred','start')+T(300,176,'is pushed → trip','tred','start');
 return svg(560,235,b)})();
exports.genneutral=(()=>{let b=T(70,16,'stator winding','','middle')+L(70,40,70,175,'stroke-width="3"')+T(86,50,'line terminal','','start')+L(70,175,70,200)+rect(45,200,50,24,'R_n')+gnd(70,224)+T(110,216,'neutral resistor','','start')
 +dot(70,125,'red')+T(86,129,'fault: fraction p of the winding','tred','start')+T(86,145,'measured from the neutral','tred','start');
 const p=P(380,34,230,150,0,1,0,1.1);b+=p.axes('p','I_f / (V_ph/R_n)')+L(p.X(0),p.Y(0),p.X(1),p.Y(1),'class="red" stroke-width="2.5"')+L(p.X(0),p.Y(.3),p.X(1),p.Y(.3),dash)+L(p.X(.3),p.Y(0),p.X(.3),p.Y(.3),dash)
  +T(p.X(1)+6,p.Y(.3)+4,'pick-up','','start')+T(p.X(.3),p.Y(0)+16,'p_min','tred')+T(p.X(.4),p.Y(.12),'I_f = p V_ph / R_n','','start')+T(p.X(0),p.Y(0)+36,'faults nearer the neutral than','tred','start')+T(p.X(0),p.Y(0)+54,'p_min are not seen','tred','start');
 return svg(680,275,b)})();
exports.rrrvckt=(()=>{let b=circ(50,110,16)+T(50,114,'~')+L(50,94,50,60)+L(50,60,100,60)+`<path d="M100 60a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0"/>`+T(154,44,'L','','middle')+L(172,60,260,60)+dot(220,60)
 +L(220,60,220,100)+L(206,100,234,100)+L(206,108,234,108)+L(220,108,220,130)+gnd(220,130)+T(250,106,'C','','start')
 +L(260,60,320,60)+rect(300,48,40,24,'CB')+L(340,60,400,60)+L(400,60,400,130)+gnd(400,130)+L(50,126,50,150)+gnd(50,150)
 +T(410,96,'fault','tred','start')+T(30,190,'Source voltage V_m sin ωt, system inductance L,','','start')+T(30,208,'capacitance C to earth on the source side of the breaker.','','start');
 return svg(560,220,b)})();
exports.rrrv=(()=>{const c=Math.PI/180;const a=Zp(60,36,420,80,0,720,-1.2,1.2);let s=T(60,20,'(a) source voltage (blue) and fault current (red, lags by almost 90°)','tacc','start')+a.axes0('θ (deg)','')+a.fine(t=>Math.sin(t*c),'acc',0,720,800)+a.fine(t=>-Math.cos(t*c),'red',0,720,800)
 +dot(a.X(90),a.Y(0),'')+T(a.X(90)+8,a.Y(0)+16,'current zero','','start')+L(a.X(90),a.Y(0),a.X(90),a.Y(1),dash)+T(a.X(90)+6,a.Y(1)-4,'V_m','','start');
 const b=Zp(60,180,420,90,0,3,0,2.4);const wn=2*Math.PI;s+=T(60,164,'(b) voltage across the breaker just after current zero (time expanded)','tred','start')+b.axes0('t / T_n','')
  +b.fine(t=>1-Math.exp(-t/2.2)*Math.cos(wn*t),'red',0,3)+L(b.X(0),b.Y(1),b.X(3),b.Y(1),dash)+L(b.X(.5),b.Y(0),b.X(.5),b.Y(1.95),dash)+T(b.X(3)+8,b.Y(1)+4,'V_m','','start')+T(b.X(.5)+8,b.Y(2.2),'peak 2V_m at t = π√(LC)','','start')+L(b.X(0),b.Y(0),b.X(.22),b.Y(1.0),'class="acc" stroke-width="1.6"')+T(b.X(1.1),b.Y(1.8),'steepest slope: maximum RRRV = V_m/√(LC)','tacc','start');
 return svg(660,290,s)})();
exports.slepian=(()=>{const p=P(60,26,420,190,0,10,0,2.4);let b=p.axes('time after current zero','voltage')+p.curve(t=>.15+.18*t,'',0,10)+p.curve(t=>1-Math.cos(t*.65),'red',0,4.8)+p.curve(t=>1-Math.cos(t*.4),'acc',0,7.8)
 +T(p.X(4.6),p.Y(2.18),'fast recovery: restrikes','tred','end')+T(p.X(8.2),p.Y(2.0),'slow recovery: interrupts','tacc','start')+T(p.X(6.4),p.Y(.8),'dielectric strength of the gap','','start')
 +T(60,246,'If the recovery voltage exceeds the gap strength at any instant, the arc restrikes.','','start');
 return svg(680,260,b)})();
exports.chop=(()=>{const c=Math.PI/180;const a=Zp(60,36,420,70,0,100,-1.2,1.2),b2=Zp(60,170,420,80,0,100,-1.5,1.5);const ch=40;
 let s=T(60,20,'(a) small inductive current chopped before its natural zero','tacc','start')+a.axes0('t','')+a.fine(t=>t<=ch?Math.sin(t*c*3.6):0,'acc',0,100)+L(a.X(ch),a.Y(Math.sin(ch*c*3.6)),a.X(ch),a.Y(0),'class="red" stroke-width="3"')+T(a.X(ch)+8,a.Y(Math.sin(ch*c*3.6))+4,'i_ch','tred','start')
 +T(60,152,'(b) trapped energy ½Li² moves into C: v = i_ch √(L/C)','tred','start')+b2.axes0('t','')+b2.fine(t=>t<ch?0:Math.exp(-(t-ch)/40)*Math.cos((t-ch)*.4),'red',0,100)
 +T(b2.X(ch)+10,b2.Y(1.3),'peak i_ch √(L/C)','tred','start');
 return svg(600,265,s)})();
exports.sf6puffer=(()=>{let b=L(20,95,150,95,'stroke-width="5"')+T(80,80,'fixed contact','','middle')
 +`<path d="M150 95l6-8l6 16l6-16l6 16l6-8"/>`+T(168,124,'arc','tred','middle')
 +rect(190,55,160,80,'')+rect(190,82,40,26,'nozzle')+L(350,95,430,95,'stroke-width="5"')+T(415,122,'moving contact rod','','middle')+T(270,45,'moving cylinder (moves right to open)','','middle')
 +L(310,55,310,135,'stroke-width="3"')+T(310,152,'fixed piston','','middle')+arr(300,70,238,88,'acc')
 +T(255,182,'gas squeezed between cylinder and piston','tacc','middle')+T(255,200,'blows through the nozzle across the arc','tacc','middle')
 +T(470,100,'SF₆ captures free electrons,','','start')+T(470,118,'so the gap recovers strength','','start')+T(470,136,'very fast after current zero','','start');
 return svg(700,215,b)})();
exports.vacuum=(()=>{let b=rect(100,30,100,150,'')+L(150,10,150,100,'stroke-width="5"')+L(150,110,150,195,'stroke-width="5"')+rect(125,92,50,20,'')+T(150,106,'arc','tred','middle')
 +`<path d="M130 195L170 195M130 201L170 201M130 207L170 207"/>`
 +T(230,40,'ceramic or glass envelope,','','start')+T(230,56,'pressure about 10⁻⁶ torr','','start')+T(230,100,'arc burns in metal vapour,','','start')+T(230,118,'which condenses on a shield','','start')+T(230,136,'at current zero: fast recovery','','start')
 +T(230,170,'fixed contact above, moving contact below','','start')+T(230,190,'with a bellows to keep the seal','','start');
 return svg(540,215,b)})();
exports.inscoord=(()=>{const p=P(60,26,380,190,0,100,0,2.6);const sg=t=>2.7*(Math.exp(-t/60)-Math.exp(-t/1.2));let b=p.axes('t (µs)','voltage (pu)')+p.curve(sg,'red',0,100)
 +p.curve(t=>Math.min(1.2,sg(t)),'acc',0,100)+L(p.X(0),p.Y(1.2),p.X(100),p.Y(1.2),dash)+L(p.X(0),p.Y(1.6),p.X(100),p.Y(1.6),dash)
 +T(p.X(100)+8,p.Y(1.2)+4,'arrester protective level','tacc','start')+T(p.X(100)+8,p.Y(1.6)+4,'equipment BIL','','start')+arr(p.X(86),p.Y(1.2),p.X(86),p.Y(1.6),'')+arr(p.X(86),p.Y(1.6),p.X(86),p.Y(1.2),'')+T(p.X(86)-8,p.Y(1.4)+4,'margin','','end')
 +T(p.X(30),p.Y(2.3),'incoming surge (red)','tred','start')+T(p.X(30),p.Y(.5),'clipped by the arrester (blue)','tacc','start');
 return svg(680,250,b)})();

// ---------- Stability ----------
exports.stabclass=(()=>{const x=t=>60+Math.log10(t/0.01)*100; // seconds on log axis from 0.01 to 1000
 let b=L(60,190,560,190,'stroke-width="2"');[0.01,0.1,1,10,100,1000].forEach(t=>{b+=L(x(t),186,x(t),194)+T(x(t),210,t>=1?(t>=60?(t/60).toFixed(t>=600?0:1)+' min':t+' s'):t+' s')});
 b=b.replace('16.7 min','17 min').replace('1.7 min','1.7 min');
 const bar=(a,c,y,l,cl)=>`<rect x="${x(a)}" y="${y}" width="${x(c)-x(a)}" height="26" rx="5" class="${cl}" style="fill:currentColor;fill-opacity:.12"/>`+T((x(a)+x(c))/2,y+17,l,cl=='red'?'tred':'tacc');
 b+=bar(.1,3,20,'transient rotor angle','')+bar(1,20,52,'small-signal (oscillation)','')+bar(.1,5,84,'short-term voltage','red')+bar(10,600,116,'long-term voltage','red')+bar(.5,600,148,'frequency','')
  +T(310,236,'time after the disturbance (log scale)','','middle');
 return svg(620,248,b)})();
exports.swingfig=(()=>{const o=[160,120];let b=circ(o[0],o[1],70)+L(o[0]-70,o[1],o[0]+70,o[1],dash)+T(o[0]+74,o[1]+4,'','')
 +arr(o[0],o[1],o[0]+110,o[1],'acc')+T(o[0]+116,o[1]+4,'reference axis rotating at ω_s','tacc','start')
 +arr(o[0],o[1],o[0]+100*Math.cos(-.55),o[1]+100*Math.sin(-.55),'red')+T(o[0]+104*Math.cos(-.55)+4,o[1]+104*Math.sin(-.55)-6,'rotor axis','tred','start')
 +`<path d="M${o[0]+50} ${o[1]}A50 50 0 0 0 ${o[0]+50*Math.cos(-.55)} ${o[1]+50*Math.sin(-.55)}"/>`+T(o[0]+60,o[1]-12,'δ','','start')
 +arr(o[0]-10,o[1]+85,o[0]-60,o[1]+85,'red')+T(o[0]-35,o[1]+102,'T_m (turbine)','tred')+arr(o[0]+60,o[1]+90,o[0]+10,o[1]+90,'acc')+T(o[0]+40,o[1]+108,'T_e (electrical)','tacc')
 +T(20,25,'θ_m = ω_sm t + δ_m','','start')+T(20,43,'δ is the angle of the rotor ahead of the','','start')+T(20,59,'synchronously rotating axis','','start');
 return svg(520,240,b)})();
exports.pdphasor=(()=>{const o=[60,170];const E=[60+170,170-60],V=[60+220,170];
 let b=T(30,22,'machine – reactance X – infinite bus','tacc','start')+circ(40,50,14)+T(40,54,'G')+L(54,50,110,50)+rect(110,38,60,24,'X')+L(170,50,230,50)+bus(230,50,0).replace('width="0"','width="6"').replace('y="47"','y="30"').replace('height="6"','height="40"')+T(60,76,'E∠δ','tacc','start')+T(212,76,'V∠0','tacc','end')
  +arr(o[0],o[1],o[0]+260,o[1],'acc')+T(o[0]+266,o[1]+4,'V','tacc','start')
  +arr(o[0],o[1],o[0]+200,o[1]-85,'red')+T(o[0]+206,o[1]-90,'E','tred','start')+arr(o[0]+260,o[1],o[0]+200,o[1]-85,'')+T(o[0]+250,o[1]-52,'jXI','','start')
  +`<path d="M${o[0]+60} ${o[1]}A60 60 0 0 0 ${o[0]+60*Math.cos(Math.atan2(85,200))} ${o[1]-60*Math.sin(Math.atan2(85,200))}"/>`+T(o[0]+76,o[1]-12,'δ','','start')
  +L(o[0]+200,o[1]-85,o[0]+200,o[1],dash)+T(o[0]+206,o[1]-38,'E sin δ = X I cos φ','','start')
  +T(30,230,'V I cos φ = P  and  X I cos φ = E sin δ,  so  P = E V sin δ / X','tacc','start');
 return svg(560,246,b)})();
exports.salpd=(()=>{const p=P(60,30,380,200,0,180,-.4,1.8);const c=Math.PI/180,E=1.2,V=1,Xd=1.0,Xq=.6;
 const f1=d=>E*V/Xd*Math.sin(d*c),f2=d=>V*V/2*(1/Xq-1/Xd)*Math.sin(2*d*c);
 let b=p.axes0?'':'';b=p.axes('δ (deg)','P (pu)')+p.curve(d=>f1(d)+f2(d),'red',0,180)+p.curve(f1,'acc',0,180)+p.curve(f2,'',0,180)
 +L(p.X(0),p.Y(0),p.X(180),p.Y(0),'stroke-opacity=".4"')
 +T(p.X(100),p.Y(1.7),'total','tred','start')+T(p.X(40),p.Y(1.0),'excitation term (E V/X_d) sin δ','tacc','start')+T(p.X(115),p.Y(-.15),'reluctance term, sin 2δ','','start');
 return svg(560,265,b)})();
exports.ssstab=(()=>{const p=P(60,30,380,200,0,180,0,1.5);const c=Math.PI/180;const Pm=.8;const d0=Math.asin(Pm/1.2)/c;
 let b=p.axes('δ (deg)','power (pu)')+p.curve(d=>1.2*Math.sin(d*c),'red',0,180)+L(p.X(0),p.Y(Pm),p.X(180),p.Y(Pm),dash)+T(p.X(180)+8,p.Y(Pm)+4,'P_m','','start')
 +dot(p.X(d0),p.Y(Pm),'')+dot(p.X(180-d0),p.Y(Pm),'red')+T(p.X(d0),p.Y(0)+16,'δ₀','tacc')+T(p.X(180-d0),p.Y(0)+16,'π − δ₀','tred')
 +L(p.X(d0)-30,p.Y(Pm)+30*Math.tan(Math.acos(.5)*0+Math.atan(1.2*Math.cos(d0*c)*(p.Y(0)-p.Y(1))/(p.X(180)-p.X(0))*57.3/1)),p.X(d0)+30,p.Y(Pm),'').replace(/.*/,'')
 +T(p.X(d0)-6,p.Y(Pm)-12,'stable: slope P_s > 0','tacc','end')+T(p.X(180-d0)+6,p.Y(Pm)-12,'unstable: slope < 0','tred','start')
 +T(p.X(90),p.Y(1.2)-8,'P_max','tred','middle');
 return svg(560,262,b)})();
exports.swingosc=(()=>{const p=P(60,30,400,190,0,3,-1.2,1.2);let b=p.axes('t (s)','Δδ');
 [[0,'red','undamped (ζ = 0)'],[.15,'acc','lightly damped'],[.7,'','well damped']].forEach(([z,c,t],i)=>{const wn=2*Math.PI*1.17,wd=wn*Math.sqrt(1-z*z);b+=p.curve(x=>Math.exp(-z*wn*x)*Math.cos(wd*x),c,0,3)+T(p.X(3)+8,p.Y(1)+22*i,t,c=='red'?'tred':c=='acc'?'tacc':'','start')});
 return svg(660,255,b)})();
exports.eacfull=(()=>{const p=P(60,26,440,210,0,180,0,2.0);const c=Math.PI/180;const P1=1.8333,P3=1.375,Pm=1.0;const d0=33.06,dc=54.08,dm=133.34;
 const area=(f,a,b2,col)=>`<path d="M${p.X(a)} ${p.Y(Pm)}`+Array.from({length:61},(_,i)=>{const x=a+(b2-a)*i/60;return `L${p.X(x).toFixed(1)} ${p.Y(f(x)).toFixed(1)}`}).join('')+`L${p.X(b2)} ${p.Y(Pm)}Z" style="fill:${col};fill-opacity:.25" stroke="none"/>`;
 let b=area(d=>0,d0,dc,'var(--red)')+area(d=>P3*Math.sin(d*c),dc,dm,'var(--acc)')+p.axes('δ (deg)','P (pu)')+p.curve(d=>P1*Math.sin(d*c),'',0,180)+L(p.X(0),p.Y(0),p.X(180),p.Y(0),'class="red" stroke-width="2.4"')+p.curve(d=>P3*Math.sin(d*c),'acc',0,180)
 +L(p.X(0),p.Y(Pm),p.X(180),p.Y(Pm),dash)+T(p.X(180)+8,p.Y(Pm)+4,'P_m','','start')
 +[[d0,'δ₀'],[dc,'δ_cr'],[dm,'δ_max']].map(([d,t])=>L(p.X(d),p.Y(0),p.X(d),p.Y(Pm),dash)+T(p.X(d),p.Y(0)+16,t,'tacc')).join('')
 +T(p.X(44),p.Y(.45),'A₁','tred')+T(p.X(95),p.Y(1.12),'A₂','tacc')+T(p.X(100),p.Y(1.7),'before fault: 1.833 sin δ','','start')+T(p.X(115),p.Y(1.28)-4,'after clearing: 1.375 sin δ','tacc','start')+T(p.X(70),p.Y(.12),'during fault: 0','tred','start');
 return svg(620,270,b)})();
exports.eacload=(()=>{const p=P(60,26,380,200,0,180,0,1.8);const c=Math.PI/180;const Pm0=.6,Pm1=1.2,Pmax=1.8;const d0=Math.asin(Pm0/Pmax),d1=Math.asin(Pm1/Pmax);
 // find d2 with Pm1*(d2-d0)=Pmax*(cos d0-cos d2)
 let d2=d1;for(let k=0;k<200;k++){const f=Pm1*(d2-d0)-Pmax*(Math.cos(d0)-Math.cos(d2)),fp=Pm1-Pmax*Math.sin(d2);d2-=f/fp}d2=Math.min(d2,Math.PI-d1)
 const a=x=>p.X(x/c);
 let b=p.axes('δ (deg)','P (pu)')+p.curve(d=>Pmax*Math.sin(d*c),'red',0,180)+L(p.X(0),p.Y(Pm0),p.X(180),p.Y(Pm0),dash)+L(p.X(0),p.Y(Pm1),p.X(180),p.Y(Pm1),dash)+T(p.X(180)+8,p.Y(Pm0)+4,'P₀','','start')+T(p.X(180)+8,p.Y(Pm1)+4,'P₁','','start')
 +[[d0,'δ₀'],[d1,'δ₁'],[d2,'δ₂']].map(([d,t])=>L(a(d),p.Y(0),a(d),p.Y(t=='δ₀'?Pm0:Pm1),dash)+T(a(d),p.Y(0)+16,t,'tacc')).join('')
 +T(p.X(60),p.Y(.9),'A₁','tred')+T(p.X(115),p.Y(1.38),'A₂','tacc')+T(p.X(5),p.Y(1.7),'swing stops at δ₂ where A₁ = A₂','tacc','start');
 return svg(580,262,b)})();
exports.swingtime=(()=>{const sim=tc=>{const Hh=5,ws=314.159,P1=1.8333,P3=1.375,Pm=1,dt=.002;let d=Math.asin(Pm/P1),w=0,out=[];for(let t=0;t<=1.5;t+=dt){if(Math.abs(t*50-Math.round(t*50))<dt*25)out.push([t,d*180/Math.PI]);const Pe=t<tc?0:P3*Math.sin(d);w+=ws/(2*Hh)*(Pm-Pe)*dt;d+=w*dt}return out};
 const p=P(60,26,420,200,0,1.5,0,240);let b=p.axes('t (s)','δ (deg)');
 [[.10,'acc','cleared at 0.10 s: stable'],[.15,'','cleared at 0.15 s (near critical)'],[.20,'red','cleared at 0.20 s: unstable']].forEach(([tc,c,t],i)=>{const o=sim(tc);b+=path(o.map(([x,y])=>[p.X(x),p.Y(Math.min(y,240))]),c)+T(p.X(1.5)+8,p.Y(i==0?60:i==1?110:215)+4,t,c=='red'?'tred':c=='acc'?'tacc':'','start')});
 b+=L(p.X(0),p.Y(133.3),p.X(1.5),p.Y(133.3),dash)+T(p.X(.02),p.Y(133.3)-6,'δ_max = 133.3°','','start');
 return svg(700,262,b)})();
exports.pbpfig=(()=>{const p=P(60,26,380,90,0,.4,0,1.2),q=P(60,150,380,90,0,.4,0,60);let s=T(60,18,'accelerating power P_a (steps at the middle of each interval)','tacc','start')+p.axes('t (s)','pu')+T(380+68,60,'','');
 const steps=[[0,.5],[.05,1],[.1,1],[.15,1],[.2,1]];
 steps.forEach(([t,v],i)=>{s+=`<rect x="${p.X(t)}" y="${p.Y(v)}" width="${p.X(.05)-p.X(0)}" height="${p.Y(0)-p.Y(v)}" style="fill:currentColor;fill-opacity:.12" stroke="none"/>`});
 s+=T(60,140,'angle δ(t) built by adding Δδ_n = Δδ_{n−1} + (Δt)² P_a/M','tred','start')+q.axes('t (s)','δ (deg)')+path([[0,33.06],[.05,35.31],[.1,42.06],[.15,53.31],[.2,69.06]].map(([x,y])=>[q.X(x),q.Y(y-0+0)]),'red')+[[0,33.06],[.05,35.31],[.1,42.06],[.15,53.31]].map(([x,y])=>dot(q.X(x),q.Y(y),'red')).join('');
 return svg(620,255,s)})();
exports.vstabckt=(()=>{let b=circ(40,70,14)+T(40,74,'E')+L(54,70,110,70)+rect(110,58,60,24,'jX')+L(170,70,250,70)+dot(250,70)+T(250,52,'V','tacc')
 +L(250,70,250,100)+rect(232,100,36,50,'P + jQ')+L(250,150,250,170)+gnd(250,170)+L(40,84,40,170)+L(40,170,250,170)+arr(130,50,180,50,'acc')+T(155,42,'I','tacc')
 +T(300,70,'E² = (V + QX/V)² + (PX/V)²','tacc','start')+T(300,92,'(components of E along V and across V)','','start')+T(300,130,'unity-power-factor load: P_max = E²/2X','','start')+T(300,150,'at V = E/√2','','start');
 return svg(560,195,b)})();
exports.pvfam=(()=>{const X=.5,E=1;const sol=(P,t)=>{const Q=P*t,b=E*E-2*Q*X,disc=b*b-4*X*X*(P*P+Q*Q);if(disc<0||b<0)return null;return[Math.sqrt((b+Math.sqrt(disc))/2),Math.sqrt((b-Math.sqrt(disc))/2)]};
 const p=P(60,26,380,200,0,1.8,0,1.1);let b=p.axes('P (pu)','V (pu)');
 [[.484,'red','lagging pf 0.9'],[0,'','unity pf'],[-.329,'acc','leading pf 0.95']].forEach(([t,c,lab],i)=>{const up=[],lo=[];for(let P=0;P<=1.8;P+=.005){const s=sol(P,t);if(s){up.push([p.X(P),p.Y(s[0])]);lo.push([p.X(P),p.Y(s[1])])}}
  b+=path(up,c)+path(lo.reverse(),c)+T(p.X(up.length*.005)+8,p.Y(0.55)+16*i-30,'','')});
 b+=T(p.X(1.8)+8,p.Y(.9),'leading pf: highest nose','tacc','start')+T(p.X(1.8)+8,p.Y(.6),'unity pf','','start')+T(p.X(1.8)+8,p.Y(.3),'lagging pf: lowest nose','tred','start')+T(p.X(.1),p.Y(.12),'upper branch: stable operation;  lower branch: unstable','','start');
 return svg(660,262,b)})();
exports.qvcurve=(()=>{const X=.5,E=1;const p=P(60,26,380,200,-.8,1.2,.4,1.1);let b=p.axes('Q at the load bus (pu)','V (pu)');
 [[.4,'acc','P = 0.4 pu'],[.8,'red','P = 0.8 pu']].forEach(([P0,c,t],i)=>{const pts=[];for(let V=.4;V<=1.1;V+=.005){const r=E*E-(P0*X/V)**2;if(r<0)continue;const Q=(V/X)*(Math.sqrt(r)-V);pts.push([p.X(Q),p.Y(V)])}b+=path(pts,c)+T(p.X(1.2)+8,p.Y(.9)+22*i,t,c=='red'?'tred':'tacc','start')});
 b+=L(p.X(0),p.Y(.4),p.X(0),p.Y(1.1),dash)+T(p.X(0)+6,p.Y(.45),'Q = 0','','start')+T(p.X(-.8)+4,p.Y(1.05),'left of the minimum: needs more Q','','start')+T(p.X(-.8)+4,p.Y(1.0)+6,'to raise V is the unstable side','','start');
 return svg(640,262,b)})();
exports.parkaxes=(()=>{const o=[200,130];const ax=(a,l,t,cl)=>{const x=o[0]+l*Math.cos(a*Math.PI/180),y=o[1]-l*Math.sin(a*Math.PI/180);return arr(o[0],o[1],x,y,cl)+T(x+8*Math.cos(a*Math.PI/180),y-8*Math.sin(a*Math.PI/180)+4,t,cl=='acc'?'tacc':cl=='red'?'tred':'','middle')};
 const th=40;let b=ax(0,150,'a (stator phase a)','')+ax(120,150,'b','')+ax(240,150,'c','')+ax(th,170,'d (rotor field axis)','red')+ax(th+90,150,'q','acc')
  +`<path d="M${o[0]+60} ${o[1]}A60 60 0 0 0 ${o[0]+60*Math.cos(th*Math.PI/180)} ${o[1]-60*Math.sin(th*Math.PI/180)}"/>`+T(o[0]+70,o[1]-18,'θ','','start')
  +`<path d="M${o[0]+190} ${o[1]-20}a30 30 0 0 0 0 -50" class="red"/>`.replace('a30 30 0 0 0 0 -50','a40 40 0 0 0 -30 -60')+T(o[0]+140,40,'rotor turns at ω','tred','start')
  +T(20,250,'Park: project the stator quantities on d (along the rotor field) and q (90° ahead).','','start')+T(20,270,'In steady state they become constants.','','start');
 return svg(560,285,b)})();
exports.torquecomp=(()=>{const o=[220,130];let b=arr(o[0]-160,o[1],o[0]+170,o[1])+T(o[0]+176,o[1]+4,'Δδ (synchronising torque axis)','','start')+arr(o[0],o[1]+100,o[0],o[1]-110)+T(o[0]+6,o[1]-114,'Δω (damping torque axis)','','start')
 +arr(o[0],o[1],o[0]+120,o[1]-80,'red')+T(o[0]+124,o[1]-84,'ΔT_e','tred','start')+L(o[0]+120,o[1]-80,o[0]+120,o[1],dash)+L(o[0]+120,o[1]-80,o[0],o[1]-80,dash)
 +T(o[0]+60,o[1]+16,'K_s Δδ','tred','middle')+T(o[0]-6,o[1]-84,'K_d Δω','tred','end')
 +arr(o[0],o[1],o[0]-20,o[1]+80,'acc')+T(o[0]-26,o[1]+96,'fast AVR: ΔT_e lags, K_d < 0','tacc','end')
 +T(40,250,'ΔT_e = K_s Δδ + K_d Δω. A PSS adds a component in phase with Δω so that K_d becomes positive.','','start');
 return svg(660,265,b)})();

// ---- stability fixes ----
exports.swingfig=(()=>{const o=[160,120];let b=circ(o[0],o[1],70)+L(o[0]-70,o[1],o[0],o[1],dash)
 +arr(o[0],o[1],o[0]+110,o[1],'acc')+T(o[0]+116,o[1]+4,'reference axis rotating at ω_s','tacc','start')
 +arr(o[0],o[1],o[0]+100*Math.cos(-.55),o[1]+100*Math.sin(-.55),'red')+T(o[0]+104*Math.cos(-.55)+4,o[1]+104*Math.sin(-.55)-6,'rotor axis','tred','start')
 +`<path d="M${o[0]+50} ${o[1]}A50 50 0 0 0 ${o[0]+50*Math.cos(-.55)} ${o[1]+50*Math.sin(-.55)}"/>`+T(o[0]+58,o[1]-14,'δ','','start')
 +arr(o[0]-10,o[1]+92,o[0]-60,o[1]+92,'red')+T(o[0]-20,o[1]+114,'T_m (turbine)','tred','end')+arr(o[0]+60,o[1]+92,o[0]+10,o[1]+92,'acc')+T(o[0]+20,o[1]+114,'T_e (electrical)','tacc','start')
 +T(330,30,'θ_m = ω_sm t + δ_m','','start')+T(330,50,'δ is the angle of the rotor ahead of the','','start')+T(330,68,'synchronously rotating axis','','start');
 return svg(560,250,b)})();
exports.pdphasor=(()=>{const o=[60,170];
 let b=T(30,22,'machine – reactance X – infinite bus','tacc','start')+circ(40,50,14)+T(40,54,'G')+L(54,50,110,50)+rect(110,38,60,24,'X')+L(170,50,230,50)+`<rect x="230" y="30" width="6" height="40" fill="currentColor" stroke="none"/>`+T(60,76,'E∠δ','tacc','start')+T(212,76,'V∠0','tacc','end')
  +arr(o[0],o[1],o[0]+260,o[1],'acc')+T(o[0]+266,o[1]+4,'V','tacc','start')
  +arr(o[0],o[1],o[0]+200,o[1]-85,'red')+T(o[0]+206,o[1]-90,'E','tred','start')+arr(o[0]+260,o[1],o[0]+200,o[1]-85,'')+T(o[0]+246,o[1]-56,'jXI','','start')
  +`<path d="M${o[0]+60} ${o[1]}A60 60 0 0 0 ${o[0]+60*Math.cos(Math.atan2(85,200))} ${o[1]-60*Math.sin(Math.atan2(85,200))}"/>`+T(o[0]+76,o[1]-12,'δ','','start')
  +L(o[0]+200,o[1]-85,o[0]+200,o[1],dash)+T(o[0]+192,o[1]-38,'E sin δ = X I cos φ','','end')
  +T(30,230,'V I cos φ = P  and  X I cos φ = E sin δ,  so  P = E V sin δ / X','tacc','start');
 return svg(560,246,b)})();
exports.salpd=(()=>{const p=P(60,30,380,200,0,180,-.4,1.8);const c=Math.PI/180,E=1.2,V=1,Xd=1.0,Xq=.6;
 const f1=d=>E*V/Xd*Math.sin(d*c),f2=d=>V*V/2*(1/Xq-1/Xd)*Math.sin(2*d*c);
 let b=p.axes('δ (deg)','P (pu)')+p.curve(d=>f1(d)+f2(d),'red',0,180)+p.curve(f1,'acc',0,180)+p.curve(f2,'',0,180)
 +L(p.X(0),p.Y(0),p.X(180),p.Y(0),'stroke-opacity=".4"')
 +T(p.X(105),p.Y(1.75),'red: total P_e','tred','start')+T(p.X(105),p.Y(1.58),'blue: (E V/X_d) sin δ','tacc','start')+T(p.X(105),p.Y(1.41),'black: reluctance term, ∝ sin 2δ','','start');
 return svg(560,265,b)})();
exports.ssstab=(()=>{const p=P(60,30,380,200,0,180,0,1.5);const c=Math.PI/180;const Pm=.8;const d0=Math.asin(Pm/1.2)/c;
 let b=p.axes('δ (deg)','power (pu)')+p.curve(d=>1.2*Math.sin(d*c),'red',0,180)+L(p.X(0),p.Y(Pm),p.X(180),p.Y(Pm),dash)+T(p.X(180)+8,p.Y(Pm)+4,'P_m','','start')
 +dot(p.X(d0),p.Y(Pm),'')+dot(p.X(180-d0),p.Y(Pm),'red')+T(p.X(d0),p.Y(0)+16,'δ₀','tacc')+T(p.X(180-d0),p.Y(0)+16,'π − δ₀','tred')
 +T(p.X(d0)+8,p.Y(Pm)+26,'stable: slope P_s > 0','tacc','start')+T(p.X(180-d0)-8,p.Y(Pm)+26,'unstable: slope < 0','tred','end')
 +T(p.X(90),p.Y(1.2)-8,'P_max','tred','middle');
 return svg(560,262,b)})();
const areaF=(p,Pm,f,a,b2,col)=>`<path d="M${p.X(a)} ${p.Y(Pm)}`+Array.from({length:61},(_,i)=>{const x=a+(b2-a)*i/60;return `L${p.X(x).toFixed(1)} ${p.Y(f(x)).toFixed(1)}`}).join('')+`L${p.X(b2)} ${p.Y(Pm)}Z" style="fill:${col};fill-opacity:.25" stroke="none"/>`;
exports.eacload=(()=>{const p=P(60,36,380,200,0,180,0,1.9);const c=Math.PI/180;const Pm0=.6,Pm1=1.2,Pmax=1.8;const d0=Math.asin(Pm0/Pmax),d1=Math.asin(Pm1/Pmax);
 const f=d=>Pm1*(d-d0)-Pmax*(Math.cos(d0)-Math.cos(d));let d2=d1;while(f(d2)>=0&&d2<Math.PI)d2+=.0005;
 const D=x=>x/c;
 let b=areaF(p,Pm1,d=>Pmax*Math.sin(d*c),D(d0),D(d1),'var(--red)')+areaF(p,Pm1,d=>Pmax*Math.sin(d*c),D(d1),D(d2),'var(--acc)')+p.axes('δ (deg)','P (pu)')+p.curve(d=>Pmax*Math.sin(d*c),'red',0,180)
 +L(p.X(0),p.Y(Pm0),p.X(180),p.Y(Pm0),dash)+L(p.X(0),p.Y(Pm1),p.X(180),p.Y(Pm1),dash)+T(p.X(180)+8,p.Y(Pm0)+4,'P₀','','start')+T(p.X(180)+8,p.Y(Pm1)+4,'P₁','','start')
 +[[d0,'δ₀',Pm0],[d1,'δ₁',Pm1],[d2,'δ₂',Pm1]].map(([d,t,y])=>L(p.X(D(d)),p.Y(0),p.X(D(d)),p.Y(y),dash)+T(p.X(D(d)),p.Y(0)+16,t,'tacc')).join('')
 +T(p.X(D((d0+d1)/2)),p.Y(Pm1)-10,'A₁','tred')+T(p.X(D((d1+d2)/2)),p.Y(Pm1)+22,'A₂','tacc')+T(60,22,'the swing stops at δ₂ where A₁ = A₂','tacc','start');
 return svg(580,270,b)})();
exports.pbpfig=(()=>{const p=P(60,40,380,80,0,.4,0,1.2),q=P(60,175,380,80,0,.4,30,80);let s=T(60,18,'accelerating power P_a (average over each interval)','tacc','start')+p.axes('t (s)','P_a (pu)');
 [[0,.5],[.05,1],[.1,1],[.15,1],[.2,1]].forEach(([t,v])=>{s+=`<rect x="${p.X(t)}" y="${p.Y(v)}" width="${p.X(.05)-p.X(0)}" height="${p.Y(0)-p.Y(v)}" style="fill:currentColor;fill-opacity:.12" stroke="none"/>`});
 s+=T(60,152,'angle built up step by step: Δδ_n = Δδ_{n−1} + (Δt)² P_a / M','tred','start')+q.axes('t (s)','δ (deg)')+path([[0,33.06],[.05,35.31],[.1,42.06],[.15,53.31],[.2,69.06]].map(([x,y])=>[q.X(x),q.Y(y)]),'red')+[[0,33.06],[.05,35.31],[.1,42.06],[.15,53.31]].map(([x,y])=>dot(q.X(x),q.Y(y),'red')).join('');
 return svg(620,285,s)})();
exports.vstabckt=(()=>{let b=circ(40,70,14)+T(40,74,'E')+L(54,70,110,70)+rect(110,58,60,24,'jX')+L(170,70,250,70)+dot(250,70)+T(250,52,'V','tacc')
 +L(250,70,250,100)+rect(232,100,36,50,'P + jQ')+L(250,150,250,170)+gnd(250,170)+L(40,84,40,170)+L(40,170,250,170)+arr(130,50,180,50,'acc')+T(155,42,'I','tacc')
 +T(310,70,'E² = (V + QX/V)² + (PX/V)²','tacc','start')+T(310,92,'(parts of E along V and across V)','','start')+T(310,130,'unity power factor:','','start')+T(310,150,'P_max = E²/2X at V = E/√2','','start');
 return svg(620,195,b)})();
exports.pvfam=(()=>{const X=.5,E=1;const sol=(P,t)=>{const Q=P*t,b=E*E-2*Q*X,disc=b*b-4*X*X*(P*P+Q*Q);if(disc<0||b<0)return null;return[Math.sqrt((b+Math.sqrt(disc))/2),Math.sqrt((b-Math.sqrt(disc))/2)]};
 const p=P(60,26,380,200,0,1.8,0,1.1);let b=p.axes('P (pu)','V (pu)');
 [[.484,'red'],[0,''],[-.329,'acc']].forEach(([t,c])=>{const up=[],lo=[];for(let P=0;P<=1.8;P+=.005){const s=sol(P,t);if(s){up.push([p.X(P),p.Y(s[0])]);lo.push([p.X(P),p.Y(s[1])])}}b+=path(up,c)+path(lo.reverse(),c)});
 b+=T(p.X(1.8)+8,p.Y(.9),'leading pf: highest nose','tacc','start')+T(p.X(1.8)+8,p.Y(.6),'unity pf','','start')+T(p.X(1.8)+8,p.Y(.3),'lagging pf: lowest nose','tred','start')+T(60,252,'upper branch of each curve: stable operation; lower branch: unstable','','start');
 return svg(660,268,b)})();
exports.qvcurve=(()=>{const X=.5,E=1;const p=P(60,26,380,200,-.8,1.2,.4,1.1);let b=p.axes('Q at the load bus (pu)','V (pu)');
 [[.4,'acc','P = 0.4 pu'],[.8,'red','P = 0.8 pu']].forEach(([P0,c,t],i)=>{const pts=[];for(let V=.4;V<=1.1;V+=.005){const r=E*E-(P0*X/V)**2;if(r<0)continue;const Q=(V/X)*(Math.sqrt(r)-V);pts.push([p.X(Q),p.Y(V)])}b+=path(pts,c)+T(p.X(1.2)+8,p.Y(.9)+22*i,t,c=='red'?'tred':'tacc','start')});
 b+=L(p.X(0),p.Y(.4),p.X(0),p.Y(1.1),dash)+T(p.X(0)+6,p.Y(.43),'Q = 0','','start')
 +T(60,252,'On the left of each minimum, adding Q lowers V: the unstable side.','','start')+T(60,270,'The distance from Q = 0 to the minimum is the reactive margin.','','start');
 return svg(660,285,b)})();
exports.parkaxes=(()=>{const o=[220,130];const ax=(a,l,t,cl)=>{const x=o[0]+l*Math.cos(a*Math.PI/180),y=o[1]-l*Math.sin(a*Math.PI/180);return arr(o[0],o[1],x,y,cl)+T(x+10*Math.cos(a*Math.PI/180),y-10*Math.sin(a*Math.PI/180)+4,t,cl=='acc'?'tacc':cl=='red'?'tred':'','middle')};
 const th=65;let b=ax(0,150,'a','')+ax(120,150,'b','')+ax(240,150,'c','')+ax(th,170,'d','red')+ax(th+90,150,'q','acc')
  +`<path d="M${o[0]+50} ${o[1]}A50 50 0 0 0 ${o[0]+50*Math.cos(th*Math.PI/180)} ${o[1]-50*Math.sin(th*Math.PI/180)}"/>`+T(o[0]+62,o[1]-18,'θ','','start')
  +T(20,236,'a, b, c: stator phase axes (fixed).  d: along the rotor field; q: 90° ahead of d.','','start')+T(20,256,'The d–q frame rotates with the rotor at ω, so θ = ωt + θ₀.','','start')+T(20,276,'In balanced steady state the stator quantities become constants on d and q.','','start');
 return svg(520,290,b)})();
exports.torquecomp=(()=>{const o=[240,130];let b=arr(o[0]-170,o[1],o[0]+170,o[1])+T(o[0]+176,o[1]+4,'Δδ','','start')+arr(o[0],o[1]+100,o[0],o[1]-110)+T(o[0]+6,o[1]-114,'Δω','','start')
 +arr(o[0],o[1],o[0]+120,o[1]-80,'red')+T(o[0]+124,o[1]-84,'ΔT_e','tred','start')+L(o[0]+120,o[1]-80,o[0]+120,o[1],dash)+L(o[0]+120,o[1]-80,o[0],o[1]-80,dash)
 +T(o[0]+60,o[1]+16,'K_s Δδ  (synchronising)','tred','middle')+T(o[0]-6,o[1]-84,'K_d Δω (damping)','tred','end')
 +arr(o[0],o[1],o[0]-20,o[1]+80,'acc')+T(o[0]+8,o[1]+96,'fast AVR, no PSS: ΔT_e lags, K_d < 0','tacc','start')
 +T(40,250,'ΔT_e = K_s Δδ + K_d Δω. A PSS adds a torque in phase with Δω,','','start')+T(40,268,'so that K_d becomes positive and the oscillation is damped.','','start');
 return svg(680,282,b)})();

// ---- stability fixes 2 ----
exports.ssstab=(()=>{const p=P(60,30,380,200,0,180,0,1.5);const c=Math.PI/180;const Pm=.8;const d0=Math.asin(Pm/1.2)/c;
 let b=p.axes('δ (deg)','power (pu)')+p.curve(d=>1.2*Math.sin(d*c),'red',0,180)+L(p.X(0),p.Y(Pm),p.X(180),p.Y(Pm),dash)+T(p.X(180)+8,p.Y(Pm)+4,'P_m','','start')
 +dot(p.X(d0),p.Y(Pm),'')+dot(p.X(180-d0),p.Y(Pm),'red')+T(p.X(d0),p.Y(0)+16,'δ₀','tacc')+T(p.X(180-d0),p.Y(0)+16,'π − δ₀','tred')
 +T(p.X(d0)-6,p.Y(Pm)+24,'stable: slope P_s > 0','tacc','end')+T(p.X(180-d0)+6,p.Y(Pm)+24,'unstable: slope < 0','tred','start')
 +T(p.X(90),p.Y(1.2)-8,'P_max','tred','middle');
 return svg(600,262,b)})();
exports.parkaxes=(()=>{const o=[260,175];const ax=(a,l,t,cl)=>{const x=o[0]+l*Math.cos(a*Math.PI/180),y=o[1]-l*Math.sin(a*Math.PI/180);return arr(o[0],o[1],x,y,cl)+T(x+12*Math.cos(a*Math.PI/180),y-12*Math.sin(a*Math.PI/180)+4,t,cl=='acc'?'tacc':cl=='red'?'tred':'','middle')};
 const th=65;let b=ax(0,150,'a','')+ax(120,130,'b','')+ax(240,130,'c','')+ax(th,160,'d','red')+ax(th+90,120,'q','acc')
  +`<path d="M${o[0]+50} ${o[1]}A50 50 0 0 0 ${o[0]+50*Math.cos(th*Math.PI/180)} ${o[1]-50*Math.sin(th*Math.PI/180)}"/>`+T(o[0]+62,o[1]-14,'θ','','start')
  +T(20,325,'a, b, c: stator phase axes (fixed).  d: along the rotor field;  q: 90° ahead of d.','','start')+T(20,345,'The d–q frame turns with the rotor at ω, so θ = ωt + θ₀.','','start')+T(20,365,'In balanced steady state the stator quantities are constants on d and q.','','start');
 return svg(640,380,b)})();
exports.torquecomp=(()=>{const o=[240,130];let b=arr(o[0]-170,o[1],o[0]+170,o[1])+T(o[0]+176,o[1]+4,'Δδ','','start')+arr(o[0],o[1]+100,o[0],o[1]-110)+T(o[0]+6,o[1]-114,'Δω','','start')
 +arr(o[0],o[1],o[0]+120,o[1]-80,'red')+T(o[0]+124,o[1]-84,'ΔT_e','tred','start')+L(o[0]+120,o[1]-80,o[0]+120,o[1],dash)+L(o[0]+120,o[1]-80,o[0],o[1]-80,dash)
 +T(o[0]+120,o[1]+18,'K_s Δδ (synchronising)','tred','middle')+T(o[0]-8,o[1]-84,'K_d Δω (damping)','tred','end')
 +arr(o[0],o[1],o[0]-20,o[1]+80,'acc')+T(o[0]+8,o[1]+96,'fast AVR, no PSS: K_d < 0','tacc','start')
 +T(40,250,'ΔT_e = K_s Δδ + K_d Δω. A PSS adds a torque in phase with Δω,','','start')+T(40,268,'so that K_d becomes positive and the oscillation is damped.','','start');
 return svg(680,282,b)})();
exports.ssstab=(()=>{const p=P(60,30,380,200,0,180,0,1.5);const c=Math.PI/180;const Pm=.8;const d0=Math.asin(Pm/1.2)/c;
 let b=p.axes('δ (deg)','power (pu)')+p.curve(d=>1.2*Math.sin(d*c),'red',0,180)+L(p.X(0),p.Y(Pm),p.X(180),p.Y(Pm),dash)+T(p.X(180)+8,p.Y(Pm)+4,'P_m','','start')
 +dot(p.X(d0),p.Y(Pm),'')+dot(p.X(180-d0),p.Y(Pm),'red')+T(p.X(d0),p.Y(0)+16,'δ₀','tacc')+T(p.X(180-d0),p.Y(0)+16,'π − δ₀','tred')
 +T(p.X(d0)+12,p.Y(Pm)+24,'left point: stable, slope P_s > 0','tacc','start')+T(p.X(180-d0)-12,p.Y(Pm)+46,'right point: unstable, slope < 0','tred','end')
 +T(p.X(90),p.Y(1.2)-8,'P_max','tred','middle');
 return svg(600,262,b)})();

// ---------- load-flow: figures for derivations ----------
exports.pstxfm=(()=>{let b=bus(30,70,0).replace('width="0"','width="6"')
 +T(20,40,'bus p','','middle')+L(36,70,80,70)+arr(46,56,72,56,'acc')+T(60,48,'I_p','tacc')
 +circ(92,70,12)+circ(108,70,12)+T(100,102,'ideal transformer, ratio t : 1','','middle')+T(100,118,'(t = a e^{jφ}: tap a and phase shift φ)','','middle')
 +L(120,70,190,70)+dot(132,70,'')+T(150,56,'V_x = V_p / t','tacc','start')+arr(140,84,175,84,'red')+T(158,98,'I_x','tred')
 +rect(190,58,64,24,'y')+L(254,70,320,70)+bus(320,70,0).replace('width="0"','width="6"')+T(325,40,'bus s','','middle')
 +arr(300,56,276,56,'acc')+T(288,48,'I_s','tacc')+T(60,50,'','')
 +T(30,160,'1. voltage across the line:  V_x − V_s = V_p/t − V_s','tacc','start')+T(30,182,'2. line current:  I_x = y (V_p/t − V_s),  and  I_s = − I_x','tacc','start')
 +T(30,204,'3. ideal transformer, no loss:  V_p I_p* = V_x I_x*  ⇒  I_p = I_x / t*','tred','start');
 return svg(560,222,b)})();
exports.lfneq=(()=>{const rows=[['slack','|V|, δ','P, Q','0','0'],['PV','P, |V|','Q, δ','1 (δ)','0'],['PQ','P, Q','|V|, δ','1 (δ)','1 (|V|)']];
 let b=T(30,22,'bus type','','start')+T(120,22,'given','','start')+T(230,22,'unknown','','start')+T(350,22,'angle unknown?','','start')+T(470,22,'|V| unknown?','','start')+L(20,30,590,30);
 rows.forEach((r,i)=>{const y=56+i*30;b+=T(30,y,r[0],'tacc','start')+T(120,y,r[1],'','start')+T(230,y,r[2],'','start')+T(350,y,r[3],'','start')+T(470,y,r[4],'','start')});
 b+=L(20,140,590,140)+T(30,166,'Count (N buses, M of them PQ):','','start')+T(30,188,'unknown angles: N − 1   +   unknown magnitudes: M   =   N + M − 1','tred','start')+T(30,210,'P equations: N − 1   +   Q equations: M   =   N + M − 1','tacc','start')+T(30,232,'equal numbers, so the set can be solved','','start');
 return svg(620,248,b)})();
exports.lfpqphasor=(()=>{const o=[80,170];const Vi=[o[0]+210,o[1]-30],Vk=[o[0]+150,o[1]+70];
 let b=arr(o[0],o[1],o[0]+260,o[1],'')+T(o[0]+268,o[1]+4,'reference','','start')
  +arr(o[0],o[1],Vi[0],Vi[1],'acc')+T(Vi[0]+6,Vi[1]-6,'V_i = |V_i|∠δ_i','tacc','start')
  +arr(o[0],o[1],Vk[0],Vk[1],'red')+T(Vk[0]+6,Vk[1]+14,'V_k = |V_k|∠δ_k','tred','start')
  +`<path d="M${o[0]+120} ${o[1]+Math.round((Vk[1]-o[1])*120/Math.hypot(150,70))}A120 120 0 0 0 ${o[0]+120*Math.cos(Math.atan2(30,210))} ${o[1]-120*Math.sin(Math.atan2(30,210))}"/>`
  +T(o[0]+128,o[1]+8,'δ_ik = δ_i − δ_k','','start')
  +T(330,60,'Y_ik = G_ik + j B_ik','tacc','start')+T(330,86,'S_i* = V_i* Σ_k Y_ik V_k','','start')+T(330,112,'V_i* V_k = |V_i||V_k| ∠(δ_k − δ_i)','','start')+T(330,138,'= |V_i||V_k| (cos δ_ik − j sin δ_ik)','','start')
  +T(330,170,'P_i = Σ |V_i||V_k| (G cos δ_ik + B sin δ_ik)','tred','start')+T(330,196,'Q_i = Σ |V_i||V_k| (G sin δ_ik − B cos δ_ik)','tred','start')
  +T(30,250,'only the angle DIFFERENCE δ_ik enters, so adding the same angle to every bus changes nothing.','','start')+T(30,270,'This is why one bus (the slack) must fix the angle reference.','','start');
 return svg(660,285,b)})();
exports.lfjacfig=(()=>{ // how P_i responds to δ_i and δ_k
 const p=P(60,30,340,170,-30,30,-1.2,1.2);const c=Math.PI/180;const G=.99,B=-9.9;
 let b=p.axes('δ_ik (deg)','relative P_ik')+p.curve(d=>(G*Math.cos(d*c)+B*Math.sin(d*c))/10,'red',-30,30)
 +L(p.X(5),p.Y((G*Math.cos(5*c)+B*Math.sin(5*c))/10)-10,p.X(5),p.Y(0)+0,dash)
 +T(p.X(-28),p.Y(1.05),'P_ik = |V_i||V_k|(G cos δ_ik + B sin δ_ik)','tred','start')
 +T(p.X(-28),p.Y(.8),'slope at the operating point = ∂P_ik/∂δ_i = − ∂P_ik/∂δ_k','tacc','start')
 +T(p.X(-28),p.Y(.55),'(moving δ_i up and δ_k up by the same amount changes nothing)','','start');
 return svg(520,255,b)})();
exports.lfdecfig=(()=>{const c=Math.PI/180,G=.99,B=-9.9,d=5*c;
 const v={'J1 ∂P/∂δ':Math.abs(G*Math.sin(d)-B*Math.cos(d)),'J2 ∂P/∂|V|':Math.abs(G*Math.cos(d)+B*Math.sin(d)),'J3 ∂Q/∂δ':Math.abs(G*Math.cos(d)+B*Math.sin(d)),'J4 ∂Q/∂|V|':Math.abs(G*Math.sin(d)-B*Math.cos(d))};
 let b=T(30,22,'size of each Jacobian block for one line, R/X = 0.1, δ = 5°','tacc','start');let i=0;
 for(const k in v){const h=v[k]*17,x=60+i*125;b+=`<rect x="${x}" y="${200-h}" width="70" height="${h}" class="${i==0||i==3?'':'red'}" style="fill:currentColor;fill-opacity:.2"/>`+T(x+35,196-h,v[k].toFixed(2),'','middle')+T(x+35,222,k,'','middle');i++}
 b+=L(40,200,580,200)+T(30,250,'J2 and J3 are about 1% of J1 and J4, so the P–δ and Q–|V| problems can be solved separately.','tred','start');
 return svg(620,265,b)})();

// ---- load-flow figure fixes ----
exports.pstxfm=(()=>{let b=bus(30,90,0).replace('width="0"','width="6"')
 +T(33,60,'bus p','','middle')+L(36,90,90,90)+arr(46,76,76,76,'acc')+T(61,68,'I_p','tacc')
 +circ(102,90,14)+circ(120,90,14)+T(111,128,'ideal transformer t : 1','','middle')
 +L(134,90,230,90)+dot(150,90,'')+T(180,64,'V_x = V_p / t','tacc','middle')+arr(158,108,210,108,'red')+T(184,124,'I_x','tred')
 +rect(230,78,64,24,'y')+L(294,90,380,90)+bus(380,90,0).replace('width="0"','width="6"')+T(383,60,'bus s','','middle')
 +arr(350,76,322,76,'acc')+T(336,68,'I_s','tacc')
 +T(30,170,'t = a e^{jφ}: a is the tap ratio, φ the phase shift (φ = 0 for a plain tap changer)','','start')
 +T(30,200,'1. voltage across the line:  V_x − V_s = V_p/t − V_s','tacc','start')+T(30,222,'2. line current:  I_x = y (V_p/t − V_s),  and  I_s = − I_x','tacc','start')
 +T(30,244,'3. ideal transformer, no loss:  V_p I_p* = V_x I_x*  ⇒  I_p = I_x / t*','tred','start');
 return svg(560,262,b)})();
exports.lfneq=(()=>{const rows=[['slack','|V|, δ','P, Q','0','0'],['PV','P, |V|','Q, δ','1','0'],['PQ','P, Q','|V|, δ','1','1']];
 let b=T(30,22,'bus type','','start')+T(120,22,'given','','start')+T(230,22,'unknown','','start')+T(340,22,'angle unknowns','','start')+T(470,22,'|V| unknowns','','start')+L(20,30,590,30);
 rows.forEach((r,i)=>{const y=56+i*30;b+=T(30,y,r[0],'tacc','start')+T(120,y,r[1],'','start')+T(230,y,r[2],'','start')+T(340,y,r[3],'','start')+T(470,y,r[4],'','start')});
 b+=L(20,140,590,140)+T(30,166,'Count (N buses, M of them PQ):','','start')+T(30,188,'unknown angles: N − 1   +   unknown magnitudes: M   =   N + M − 1','tred','start')+T(30,210,'P equations: N − 1   +   Q equations: M   =   N + M − 1','tacc','start')+T(30,232,'equal numbers, so the set can be solved','','start');
 return svg(620,248,b)})();
exports.lfpqphasor=(()=>{const o=[40,130];const Vi=[o[0]+170,o[1]-32],Vk=[o[0]+140,o[1]+62];
 const ai=Math.atan2(o[1]-Vi[1],Vi[0]-o[0]),ak=Math.atan2(o[1]-Vk[1],Vk[0]-o[0]);const r=100;
 let b=arr(o[0],o[1],o[0]+230,o[1],'')+T(o[0]+236,o[1]+4,'ref','','start')
  +arr(o[0],o[1],Vi[0],Vi[1],'acc')+T(Vi[0]+8,Vi[1]-2,'V_i','tacc','start')
  +arr(o[0],o[1],Vk[0],Vk[1],'red')+T(Vk[0]+8,Vk[1]+14,'V_k','tred','start')
  +`<path d="M${o[0]+r*Math.cos(ai)} ${o[1]-r*Math.sin(ai)}A${r} ${r} 0 0 1 ${o[0]+r*Math.cos(ak)} ${o[1]-r*Math.sin(ak)}"/>`+T(o[0]+r+6,o[1]+34,'δ_ik = δ_i − δ_k','','start')
  +T(330,50,'Y_ik = G_ik + j B_ik','tacc','start')+T(330,76,'S_i* = V_i* Σ_k Y_ik V_k','','start')+T(330,102,'V_i* V_k = |V_i||V_k| (cos δ_ik − j sin δ_ik)','','start')
  +T(330,140,'P_i = Σ_k |V_i||V_k| (G_ik cos δ_ik + B_ik sin δ_ik)','tred','start')+T(330,166,'Q_i = Σ_k |V_i||V_k| (G_ik sin δ_ik − B_ik cos δ_ik)','tred','start')
  +T(30,240,'Only the angle difference δ_ik appears. Adding the same angle to every bus changes nothing,','','start')+T(30,260,'so one bus (the slack) must fix the angle reference.','','start');
 return svg(720,275,b)})();
exports.lfjacfig=(()=>{const p=P(60,26,380,160,-30,30,-.6,.7);const c=Math.PI/180;const G=.99,B=-9.9;const f=d=>(G*Math.cos(d*c)+B*Math.sin(d*c))/10;
 let b=p.axes('δ_ik (deg)','P_ik / 10')+L(p.X(-30),p.Y(0),p.X(30),p.Y(0),'stroke-opacity=".4"')+p.curve(f,'red',-30,30)+dot(p.X(5),p.Y(f(5)),'red')+T(p.X(5)+8,p.Y(f(5))-8,'operating point','tred','start')
 +T(30,226,'P_ik = |V_i||V_k| (G cos δ_ik + B sin δ_ik) depends only on δ_i − δ_k.','tred','start')
 +T(30,246,'So ∂P_ik/∂δ_i = − ∂P_ik/∂δ_k : the slope of this curve, with opposite signs.','tacc','start')
 +T(30,266,'Raising both angles together moves along the δ_ik axis not at all: no change in P.','','start');
 return svg(560,280,b)})();
exports.lfdecfig=(()=>{const c=Math.PI/180,G=.99,B=-9.9,d=5*c;
 const v={'J1 ∂P/∂δ':Math.abs(G*Math.sin(d)-B*Math.cos(d)),'J2 ∂P/∂|V|':Math.abs(G*Math.cos(d)+B*Math.sin(d)),'J3 ∂Q/∂δ':Math.abs(G*Math.cos(d)+B*Math.sin(d)),'J4 ∂Q/∂|V|':Math.abs(G*Math.sin(d)-B*Math.cos(d))};
 let b=T(30,22,'size of each Jacobian block for one line (R/X = 0.1, δ_ik = 5°)','tacc','start');let i=0;
 for(const k in v){const h=v[k]*15,x=60+i*125;b+=`<rect x="${x}" y="${200-h}" width="70" height="${h}" style="fill:currentColor;fill-opacity:.2"/>`+T(x+35,194-h,v[k].toFixed(2),'','middle')+T(x+35,222,k,'','middle');i++}
 b+=L(40,200,580,200)+T(30,250,'J2 and J3 are about 1% of J1 and J4, so the P–δ and Q–|V| problems can be solved separately.','tred','start');
 return svg(620,265,b)})();
exports.pstxfm=(()=>{let b=bus(30,90,0).replace('width="0"','width="6"')
 +T(33,56,'bus p','','middle')+L(36,90,90,90)+arr(42,78,72,78,'acc')+T(57,70,'I_p','tacc')
 +circ(102,90,14)+circ(120,90,14)+T(111,130,'ideal transformer, t : 1','','middle')
 +L(134,90,230,90)+dot(150,90,'')+T(190,64,'V_x = V_p / t','tacc','middle')+arr(160,106,215,106,'red')+T(188,122,'I_x','tred')
 +rect(230,78,64,24,'y')+L(294,90,380,90)+bus(380,90,0).replace('width="0"','width="6"')+T(383,56,'bus s','','middle')
 +arr(350,78,322,78,'acc')+T(336,70,'I_s','tacc')
 +T(30,170,'t = a e^(jφ): a = tap ratio, φ = phase shift (φ = 0 for a plain tap changer)','','start')
 +T(30,200,'1. voltage across the line:  V_x − V_s = V_p/t − V_s','tacc','start')+T(30,222,'2. line current:  I_x = y (V_p/t − V_s),  and  I_s = − I_x','tacc','start')
 +T(30,244,'3. ideal transformer, no loss:  V_p I_p* = V_x I_x*  ⇒  I_p = I_x / t*','tred','start');
 return svg(620,262,b)})();
exports.lfjacfig=(()=>{const p=P(60,26,380,160,-30,30,-.6,.7);const c=Math.PI/180;const G=.99,B=-9.9;const f=d=>(G*Math.cos(d*c)+B*Math.sin(d*c))/10;
 let b=p.axes('δ_ik (deg)','P_ik / 10')+L(p.X(-30),p.Y(0),p.X(30),p.Y(0),'stroke-opacity=".4"')+p.curve(f,'red',-30,30)+dot(p.X(5),p.Y(f(5)),'red')+T(p.X(5)+8,p.Y(f(5))-8,'operating point','tred','start')
 +T(30,226,'P_ik = |V_i||V_k| (G cos δ_ik + B sin δ_ik) depends only on δ_i − δ_k.','tred','start')
 +T(30,246,'So ∂P_ik/∂δ_i = − ∂P_ik/∂δ_k: the slope of this curve, with opposite signs.','tacc','start')
 +T(30,266,'Raising both angles together leaves δ_ik, and so P, unchanged.','','start');
 return svg(620,280,b)})();

// ---------- book-gap figures (Power Systems chapter pass) ----------
exports.tjunction=(()=>{let b=L(30,90,200,90)+T(115,76,'line 1, Z₁','','middle')+dot(200,90)+T(200,112,'J','','middle')
 +L(200,90,330,50)+T(300,38,'line 2, Z₂','','middle')+L(200,90,330,130)+T(300,152,'line 3, Z₃','','middle')
 +arr(50,106,110,106,'acc')+T(80,122,'incident V','tacc')+arr(150,72,90,72,'red')+T(120,62,'reflected V′','tred')
 +arr(240,72,300,50,'acc')+T(262,100,'V″ into each','tacc','start')
 +T(30,200,'Seen from line 1 the two other lines are in parallel:  Z_L = Z₂ ∥ Z₃','tacc','start')
 +T(30,224,'Thevenin equivalent for the surge:  V_th = 2V,  Z_th = Z₁  (load Z_L)','tred','start')
 +rect(30,244,60,26,'2V')+L(90,257,130,257)+rect(130,244,60,26,'Z₁')+L(190,257,230,257)+rect(230,244,60,26,'Z₂∥Z₃')+L(290,257,320,257)+L(320,257,320,285)+L(30,285,320,285)+L(30,257,30,285);
 return svg(380,300,b)})();
exports.cable3c=(()=>{const c=[[110,80],[170,80],[140,132]];let b=circ(140,100,70,'')+c.map(p=>circ(p[0],p[1],14,'acc')).join('')
 +L(124,80,156,80,'class="red"')+L(116,93,134,119,'class="red"')+L(164,93,146,119,'class="red"')
 +T(140,70,'C_c','tred')+T(110,116,'C_c','tred','end')+T(170,116,'C_c','tred','start')
 +T(140,190,'each core also has C_s to the sheath','tacc')
 +T(260,40,'(a) all three cores tied to the sheath:','','start')+T(260,60,'C_x = 3 C_s','tacc','start')
 +T(260,98,'(b) two cores tied to the sheath, measure','','start')+T(260,116,'the third against them: C_y = 2C_c + C_s','tacc','start')
 +T(260,154,'(c) between two cores, third tied to sheath:','','start')+T(260,172,'C = 1.5 C_c + 0.5 C_s','tacc','start')
 +T(30,235,'From (a),(b):  C_s = C_x/3,   C_c = (C_y − C_x/3)/2','tred','start')+T(30,257,'Per-phase capacitance to neutral:  C_ph = 3C_c + C_s = 1.5 C_y − C_x/6','tred','start');
 return svg(640,275,b)})();
exports.sheathloop=(()=>{let b=circ(100,90,10,'red')+dot(100,90,'red')+T(100,125,'core current I','tred')+circ(100,90,44,'')+T(100,155,'sheath (a one-turn loop)','','middle')
 +T(200,60,'mutual inductance  M = 2×10⁻⁷ ln(d/r_m) H/m','','start')+T(200,82,'emf in sheath:  E_s = jωM I','tacc','start')+T(200,104,'sheath current:  I_s = ωM I / √(R_s² + ω²M²)','tacc','start')
 +T(200,134,'sheath loss:  I_s² R_s = I² R_s (ωM)² / (R_s² + (ωM)²)','tred','start');
 return svg(620,180,b)})();
exports.stringgrade=(()=>{let b='';const n=4;for(let i=0;i<n;i++){const y=30+i*50;const w=50+i*14;b+=rect(200-w/2,y,w,22,'C'+(i+1),'',1)+L(200,y+22,200,y+50)}
 b+=L(200,10,200,30)+T(215,22,'tower end','','start')+T(215,230,'line end','','start')
 +T(40,130,'unit capacitance grows','tacc','start')+T(40,148,'from tower to line:','tacc','start')+T(300,60,'C₂ = C₁ + kC','tred','start')+T(300,110,'C₃ = C₂ + 2kC','tred','start')+T(300,160,'C₄ = C₃ + 3kC','tred','start')
 +T(300,200,'kC: capacitance of each metal joint to the tower','','start')+T(300,218,'(joint n carries n discs\u2019 voltage, so needs n×kC extra)','','start');
 return svg(560,250,b)})();
exports.sctri=(()=>{const P=220,Q1=165,Q2=70;let b=arr(40,160,40+P,160,'')+T(40+P+6,164,'P₁ + P_sm','','start')
 +arr(40,160,40+P,160-Q1,'red')+T(40+P+6,160-Q1,'S₁','tred','start')+L(40+P,160,40+P,160-Q1,dash)+T(40+P+6,160-Q1/2,'Q₁ = P₁ tan φ₁','tred','start')
 +arr(40,160,40+P,160-Q2,'acc')+T(40+P+6,160-Q2-4,'S₂','tacc','start')+L(40+P,160-Q2,40+P,160-Q1,'class="acc"')
 +T(40+P+6,160-Q2/2,'Q₂ = (P₁+P_sm) tan φ₂','tacc','start')
 +T(40,210,'Q_sm = Q₁ − Q₂ = P₁ tan φ₁ − (P₁ + P_sm) tan φ₂','tred','start')+T(40,232,'P_sm: real power the condenser takes to cover its own losses','','start');
 return svg(560,248,b)})();
exports.kron=(()=>{let b=T(100,20,'star (node o has no injection)','tacc')+dot(100,100)+T(110,116,'o','','start')
 +L(100,100,100,40)+L(100,100,40,150)+L(100,100,160,150)+dot(100,40)+dot(40,150)+dot(160,150)
 +T(100,32,'1','','middle')+T(30,168,'2','','middle')+T(170,168,'3','','middle')+T(108,70,'y₁','','start')+T(60,134,'y₂','','end')+T(142,134,'y₃','','start')
 +T(320,20,'equivalent mesh (node o eliminated)','tred')+dot(320,40)+dot(260,150)+dot(380,150)+L(320,40,260,150)+L(320,40,380,150)+L(260,150,380,150)
 +T(324,30,'1','','middle')+T(250,168,'2','','middle')+T(390,168,'3','','middle')
 +T(270,92,'y₁₂','tred','end')+T(372,92,'y₁₃','tred','start')+T(320,170,'y₂₃','tred')
 +T(30,205,'y_ij = y_i y_j / (y₁ + y₂ + y₃)','tred','start')+T(30,228,'(zero injection at o: Σ y_k (V_k − V_o) = 0, so V_o = Σ y_k V_k / Σ y_k)','','start');
 return svg(470,245,b)})();
exports.openseq=(()=>{const box=(x,y,t)=>rect(x,y,64,34,t,'',1);
 let b=T(30,22,'one conductor open (a): sequence networks in PARALLEL','tacc','start')+box(30,40,'Z₁')+box(30,84,'Z₂')+box(30,128,'Z₀')
 +L(94,57,150,57)+L(94,101,150,101)+L(94,145,150,145)+L(150,57,150,145)+L(30,57,20,57)+L(20,57,20,145)+L(20,101,30,101)+L(20,145,30,145)
 +T(170,100,'I_a1 = E / (Z₁ + Z₂‖Z₀)','','start')+T(170,122,'across the break: V₁ = V₂ = V₀','','start')
 +T(30,200,'two conductors open (b, c): sequence networks in SERIES','tred','start')+box(30,215,'Z₁')+L(94,232,110,232)+box(110,215,'Z₂')+L(174,232,190,232)+box(190,215,'Z₀')
 +T(270,230,'I_a1 = I_a2 = I_a0 = E/(Z₁+Z₂+Z₀)','','start')
 +T(30,282,'Z₁, Z₂, Z₀ are the Thevenin sequence impedances seen across the break.','','start');
 return svg(560,300,b)})();
exports.midnet=(()=>{const row=(y,t,x1,x2,note)=>T(30,y,t,'tacc','start')+circ(60,y+26,10)+T(60,y+30,'E')+L(70,y+26,100,y+26)+rect(100,y+14,56,24,x1)+L(156,y+26,200,y+26)+(x2?rect(200,y+14,56,24,x2)+L(256,y+26,290,y+26):L(200,y+26,290,y+26))+bus(290,y+26,0).replace('width="0"','width="5"').replace('y="'+(y+23)+'"','y="'+(y+6)+'"').replace('height="6"','height="40"')+T(305,y+30,'V','','start')+T(330,y+30,note,'','start');
 return svg(620,260,row(10,'before fault','X_g','X/2','X = X_g + X/2 = 0.5')+row(90,'during fault','','','')+row(170,'after line 1 trips','X_g','X','X = X_g + X = 0.7'))})();
exports.midnet=(()=>{let b=circ(40,80,13)+T(40,84,'E')+L(53,80,90,80)+rect(90,68,50,24,'X_g')+L(140,80,180,80)+dot(180,80)+T(180,62,'S','','middle')
 +L(180,80,180,40)+L(180,40,300,40)+rect(215,28,0,0,'')+L(300,40,360,40)+rect(228,28,44,24,'X/2')+L(180,80,180,120)+L(180,120,360,120)+rect(250,108,50,24,'X')
 +L(360,40,360,120)+dot(360,80)+T(376,84,'V (infinite bus)','','start')
 +dot(300,40)+T(300,22,'F  (fault)','tred','middle')+L(300,40,300,0,'class="red"')
 +T(30,170,'before:   X₁ = X_g + X/2 = 0.5','tacc','start')+T(30,192,'during:   S is a star node of X_g, X and X/2 (to ground). Transfer reactance E–V:','tred','start')
 +T(30,212,'          X₂ = X_g + X + X_g·X/(X/2) = 3X_g + X = 1.3','tred','start')+T(30,234,'after (line 1 opened at both ends):   X₃ = X_g + X = 0.7','tacc','start');
 return svg(620,250,b)})();
exports.mid3curve=(()=>{const p=P(60,26,440,200,0,180,0,2.6);const c=Math.PI/180;const P1=2.4,P2=.923,P3=1.714,Pm=1;const d0=24.62,dc=100.38,dm=144.31;
 const area=(f,a,b2,col)=>`<path d="M${p.X(a)} ${p.Y(Pm)}`+Array.from({length:61},(_,i)=>{const x=a+(b2-a)*i/60;return `L${p.X(x).toFixed(1)} ${p.Y(f(x)).toFixed(1)}`}).join('')+`L${p.X(b2)} ${p.Y(Pm)}Z" style="fill:${col};fill-opacity:.25" stroke="none"/>`;
 let b=area(d=>P2*Math.sin(d*c),d0,dc,'var(--red)')+area(d=>P3*Math.sin(d*c),dc,dm,'var(--acc)')+p.axes('δ (deg)','P (pu)')
 +p.curve(d=>P1*Math.sin(d*c),'',0,180)+p.curve(d=>P2*Math.sin(d*c),'red',0,180)+p.curve(d=>P3*Math.sin(d*c),'acc',0,180)
 +L(p.X(0),p.Y(Pm),p.X(180),p.Y(Pm),dash)+T(p.X(180)+8,p.Y(Pm)+4,'P_m','','start')
 +[[d0,'δ₀'],[dc,'δ_cr'],[dm,'δ_max']].map(([d,t])=>L(p.X(d),p.Y(0),p.X(d),p.Y(Pm),dash)+T(p.X(d),p.Y(0)+16,t,'tacc')).join('')
 +T(p.X(60),p.Y(.55),'A₁','tred')+T(p.X(125),p.Y(1.12),'A₂','tacc')+T(p.X(95),p.Y(2.45),'before: 2.4 sin δ','','start')+T(p.X(100),p.Y(1.82),'after: 1.714 sin δ','tacc','start')+T(p.X(105),p.Y(.7),'during: 0.923 sin δ','tred','start');
 return svg(660,270,b)})();
exports.elec=(()=>{let b=T(30,20,'bipolar link, one pole out: the other pole returns its current through the earth','tacc','start')
 +rect(30,40,70,40,'rectifier','',1)+rect(360,40,70,40,'inverter','',1)+L(100,50,360,50)+T(230,42,'pole in service: +I','tacc')+L(100,70,360,70,'stroke-dasharray="5 4"')+T(230,64,'pole out','','middle')
 +L(65,80,65,130)+L(395,80,395,130)+rect(40,130,50,18,'electrode')+rect(370,130,50,18,'electrode')
 +path([[65,148],[65,170],[230,185],[395,170],[395,148]],'red')+T(230,205,'earth return current I (a path through soil or sea)','tred')
 +T(30,235,'Electrodes are buried (graphite or iron) in a wet pit, well away from the station, so that the','','start')+T(30,255,'step voltage stays safe and buried pipes and cables nearby are not corroded.','','start');
 return svg(470,270,b)})();

// ---- gap figure fixes ----
exports.tjunction=(()=>{let b=L(30,100,200,100)+T(100,124,'line 1, Z₁','','middle')+dot(200,100)+T(200,122,'J','','middle')
 +L(200,100,330,60)+T(300,46,'line 2, Z₂','','middle')+L(200,100,330,140)+T(300,164,'line 3, Z₃','','middle')
 +arr(50,84,110,84,'acc')+T(80,74,'incident V','tacc')+arr(150,116,90,116,'red')+T(120,140,'reflected V′','tred')
 +arr(240,92,290,74,'acc')+T(262,112,'V″ into each','tacc','start')
 +T(30,200,'Seen from line 1 the two other lines are in parallel:  Z_L = Z₂ ∥ Z₃','tacc','start')
 +T(30,224,'Thevenin equivalent of the surge:  V_th = 2V,  Z_th = Z₁,  load Z_L','tred','start')
 +rect(30,244,60,26,'2V')+L(90,257,130,257)+rect(130,244,60,26,'Z₁')+L(190,257,230,257)+rect(230,244,70,26,'Z₂∥Z₃')+L(300,257,330,257)+L(330,257,330,285)+L(30,285,330,285)+L(30,257,30,285);
 return svg(440,300,b)})();
exports.stringgrade=(()=>{let b='';const n=4;for(let i=0;i<n;i++){const y=30+i*50;const w=50+i*14;b+=rect(200-w/2,y,w,22,'C'+(i+1))+L(200,y+22,200,y+50)}
 b+=L(200,10,200,30)+T(215,22,'tower end','','start')+T(215,236,'line end','','start')
 +T(30,120,'unit capacitance grows','tacc','start')+T(30,138,'from tower to line','tacc','start')+T(320,60,'C₂ = C₁ + kC','tred','start')+T(320,110,'C₃ = C₂ + 2kC','tred','start')+T(320,160,'C₄ = C₃ + 3kC','tred','start')
 +T(30,270,'kC = capacitance of each metal joint to the tower; joint n carries n discs\u2019 voltage,','','start')+T(30,290,'so it needs n × kC more capacitance in the next disc.','','start');
 return svg(560,305,b)})();
exports.sctri=(()=>{const P=220,Q1=165,Q2=70;let b=arr(40,160,40+P,160,'')+T(40+P/2,184,'P₁ + P_sm','','middle')
 +arr(40,160,40+P,160-Q1,'red')+T(40+P/2-20,160-Q1/2-10,'S₁','tred','end')+L(40+P,160,40+P,160-Q1,dash)+T(40+P+8,160-Q1+30,'Q₁ = P₁ tan φ₁','tred','start')
 +arr(40,160,40+P,160-Q2,'acc')+T(40+P/2,160-Q2/2+22,'S₂','tacc','middle')
 +T(40+P+8,160-Q2+4,'Q₂ = (P₁+P_sm) tan φ₂','tacc','start')
 +T(40,214,'Q_sm = Q₁ − Q₂ = P₁ tan φ₁ − (P₁ + P_sm) tan φ₂','tred','start')+T(40,236,'P_sm: real power the condenser takes to cover its own losses','','start');
 return svg(620,252,b)})();
exports.kron=(()=>{let b=T(100,20,'star (node o has no injection)','tacc')
 +dot(100,100)+T(110,116,'o','','start')
 +L(100,100,100,40)+L(100,100,40,150)+L(100,100,160,150)+dot(100,40)+dot(40,150)+dot(160,150)
 +T(100,32,'1','','middle')+T(30,168,'2','','middle')+T(170,168,'3','','middle')+T(108,70,'y₁','','start')+T(60,134,'y₂','','end')+T(142,134,'y₃','','start')
 +T(370,20,'equivalent mesh (o eliminated)','tred')+dot(370,40)+dot(310,150)+dot(430,150)+L(370,40,310,150)+L(370,40,430,150)+L(310,150,430,150)
 +T(374,32,'1','','middle')+T(300,168,'2','','middle')+T(440,168,'3','','middle')
 +T(320,92,'y₁₂','tred','end')+T(422,92,'y₁₃','tred','start')+T(370,170,'y₂₃','tred')
 +T(30,205,'y_ij = y_i y_j / (y₁ + y₂ + y₃)','tred','start')+T(30,228,'Zero injection at o: Σ y_k (V_k − V_o) = 0,','','start')+T(30,248,'so V_o = Σ y_k V_k / Σ y_k.','','start');
 return svg(520,262,b)})();
exports.openseq=(()=>{const box=(x,y,t)=>rect(x,y,64,34,t);
 let b=T(30,22,'one conductor open (a): sequence networks in PARALLEL','tacc','start')+box(30,40,'Z₁')+box(30,84,'Z₂')+box(30,128,'Z₀')
 +L(94,57,150,57)+L(94,101,150,101)+L(94,145,150,145)+L(150,57,150,145)+L(30,57,20,57)+L(20,57,20,145)+L(20,101,30,101)+L(20,145,30,145)
 +T(170,100,'I_a1 = E / (Z₁ + Z₂‖Z₀)','','start')+T(170,122,'across the break: V₁ = V₂ = V₀','','start')
 +T(30,200,'two conductors open (b, c): sequence networks in SERIES','tred','start')+box(30,215,'Z₁')+L(94,232,110,232)+box(110,215,'Z₂')+L(174,232,190,232)+box(190,215,'Z₀')
 +T(270,236,'I_a1 = I_a2 = I_a0 = E/(Z₁+Z₂+Z₀)','','start')
 +T(30,282,'Z₁, Z₂, Z₀ are the Thevenin sequence impedances across the break.','','start');
 return svg(600,300,b)})();
exports.midnet=(()=>{let b=circ(40,80,13)+T(40,84,'E')+L(53,80,90,80)+rect(90,68,50,24,'X_g')+L(140,80,180,80)+dot(180,80)+T(168,62,'S','','middle')
 +L(180,80,180,40)+L(180,40,228,40)+rect(228,28,44,24,'X/2')+L(272,40,360,40)+L(180,80,180,120)+L(180,120,250,120)+rect(250,108,50,24,'X')+L(300,120,360,120)
 +L(360,40,360,120)+dot(360,80)+T(376,84,'V (infinite bus)','','start')
 +dot(300,40)+T(318,22,'F (fault)','tred','start')+L(300,40,300,6,'class="red"')
 +T(30,170,'before:  X₁ = X_g + X/2 = 0.5','tacc','start')+T(30,192,'during:  S is a star node of X_g, X and X/2 (to ground), so the transfer','tred','start')
 +T(30,212,'reactance E to V is  X₂ = X_g + X + X_g·X/(X/2) = 3X_g + X = 1.3','tred','start')+T(30,234,'after (line 1 opened at both ends):  X₃ = X_g + X = 0.7','tacc','start');
 return svg(620,250,b)})();
exports.mid3curve=(()=>{const p=P(60,26,440,200,0,180,0,2.6);const c=Math.PI/180;const P1=2.4,P2=.923,P3=1.714,Pm=1;const d0=24.62,dc=100.38,dm=144.31;
 const area=(f,a,b2,col)=>`<path d="M${p.X(a)} ${p.Y(Pm)}`+Array.from({length:61},(_,i)=>{const x=a+(b2-a)*i/60;return `L${p.X(x).toFixed(1)} ${p.Y(f(x)).toFixed(1)}`}).join('')+`L${p.X(b2)} ${p.Y(Pm)}Z" style="fill:${col};fill-opacity:.25" stroke="none"/>`;
 let b=area(d=>P2*Math.sin(d*c),d0,dc,'var(--red)')+area(d=>P3*Math.sin(d*c),dc,dm,'var(--acc)')+p.axes('δ (deg)','P (pu)')
 +p.curve(d=>P1*Math.sin(d*c),'',0,180)+p.curve(d=>P2*Math.sin(d*c),'red',0,180)+p.curve(d=>P3*Math.sin(d*c),'acc',0,180)
 +L(p.X(0),p.Y(Pm),p.X(180),p.Y(Pm),dash)+T(p.X(180)+8,p.Y(Pm)+4,'P_m','','start')
 +[[d0,'δ₀'],[dc,'δ_cr'],[dm,'δ_max']].map(([d,t])=>L(p.X(d),p.Y(0),p.X(d),p.Y(Pm),dash)+T(p.X(d),p.Y(0)+16,t,'tacc')).join('')
 +T(p.X(60),p.Y(.55),'A₁','tred')+T(p.X(125),p.Y(1.12),'A₂','tacc')+T(p.X(95),p.Y(2.45),'before: 2.4 sin δ','','start')+T(p.X(118),p.Y(1.9),'after: 1.714 sin δ','tacc','start')+T(p.X(70),p.Y(.3),'during: 0.923 sin δ','tred','start');
 return svg(660,270,b)})();
exports.elec=(()=>{let b=T(30,20,'bipolar link with one pole out: the other pole returns','tacc','start')+T(30,38,'its current through the earth','tacc','start')
 +rect(30,56,70,40,'rectifier')+rect(360,56,70,40,'inverter')+L(100,66,360,66)+T(230,58,'pole in service: +I','tacc')+L(100,86,360,86,'stroke-dasharray="5 4"')+T(230,104,'pole out','','middle')
 +L(65,96,65,140)+L(395,96,395,140)+rect(35,140,60,20,'electrode')+rect(365,140,60,20,'electrode')
 +path([[65,160],[65,180],[230,195],[395,180],[395,160]],'red')+T(230,218,'earth return current I (through soil or sea)','tred')
 +T(30,245,'Electrodes are buried (graphite or iron) in a wet pit, well away','','start')+T(30,265,'from the station, so that step voltage stays safe and buried','','start')+T(30,285,'pipes and cables nearby are not corroded.','','start');
 return svg(470,300,b)})();
exports.tjunction=(()=>{let b=L(30,100,200,100)+T(60,160,'line 1, Z₁','','start')+dot(200,100)+T(200,122,'J','','middle')
 +L(200,100,330,60)+T(300,46,'line 2, Z₂','','middle')+L(200,100,330,140)+T(300,164,'line 3, Z₃','','middle')
 +arr(50,84,110,84,'acc')+T(80,74,'incident V','tacc')+arr(150,118,90,118,'red')+T(120,138,'reflected V′','tred')
 +arr(240,92,290,74,'acc')+T(262,112,'V″ into each','tacc','start')
 +T(30,200,'Seen from line 1 the two other lines are in parallel:  Z_L = Z₂ ∥ Z₃','tacc','start')
 +T(30,224,'Thevenin equivalent of the surge:  V_th = 2V,  Z_th = Z₁,  load Z_L','tred','start')
 +rect(30,244,60,26,'2V')+L(90,257,130,257)+rect(130,244,60,26,'Z₁')+L(190,257,230,257)+rect(230,244,70,26,'Z₂∥Z₃')+L(300,257,330,257)+L(330,257,330,285)+L(30,285,330,285)+L(30,257,30,285);
 return svg(560,300,b)})();
exports.stringgrade=(()=>{let b='';const n=4;for(let i=0;i<n;i++){const y=30+i*50;const w=50+i*14;b+=rect(200-w/2,y,w,22,'C'+(i+1))+L(200,y+22,200,y+50)}
 b+=L(200,10,200,30)+T(215,22,'tower end','','start')+T(215,236,'line end','','start')
 +T(30,120,'unit capacitance grows','tacc','start')+T(30,138,'from tower to line','tacc','start')+T(320,60,'C₂ = C₁ + kC','tred','start')+T(320,110,'C₃ = C₂ + 2kC','tred','start')+T(320,160,'C₄ = C₃ + 3kC','tred','start')
 +T(30,270,'kC = capacitance of each metal joint to the tower.','','start')+T(30,290,'Joint n carries n discs\u2019 voltage, so it needs n × kC more','','start')+T(30,310,'capacitance in the next disc.','','start');
 return svg(560,325,b)})();
exports.kron=(()=>{let b=T(100,20,'star (o: no injection)','tacc')
 +dot(100,100)+T(110,116,'o','','start')
 +L(100,100,100,40)+L(100,100,40,150)+L(100,100,160,150)+dot(100,40)+dot(40,150)+dot(160,150)
 +T(100,32,'1','','middle')+T(30,168,'2','','middle')+T(170,168,'3','','middle')+T(108,70,'y₁','','start')+T(56,126,'y₂','','end')+T(142,134,'y₃','','start')
 +T(370,20,'equivalent mesh (o eliminated)','tred')+dot(370,40)+dot(310,150)+dot(430,150)+L(370,40,310,150)+L(370,40,430,150)+L(310,150,430,150)
 +T(374,32,'1','','middle')+T(300,168,'2','','middle')+T(440,168,'3','','middle')
 +T(320,92,'y₁₂','tred','end')+T(422,92,'y₁₃','tred','start')+T(370,170,'y₂₃','tred')
 +T(30,205,'y_ij = y_i y_j / (y₁ + y₂ + y₃)','tred','start')+T(30,228,'Zero injection at o: Σ y_k (V_k − V_o) = 0,','','start')+T(30,248,'so V_o = Σ y_k V_k / Σ y_k.','','start');
 return svg(520,262,b)})();
