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
