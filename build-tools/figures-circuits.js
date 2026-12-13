// circuit chapter figures; curves and phasors are computed
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" fill="none" stroke="currentColor" stroke-width="1.6" role="img">${b.replace(/<text /g,'<text stroke="none" ')}</svg>`;
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const L=(a,b,c,d,x='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${x}/>`;
const W=(...p)=>`<polyline points="${p.join(' ')}"/>`;
const dash='stroke-dasharray="5 4"';
const arr=(a,b,c,d,cls='')=>L(a,b,c,d,`class="${cls}"`)+`<path d="M-8 -4.5L0 0L-8 4.5" transform="translate(${c} ${d}) rotate(${Math.atan2(d-b,c-a)*180/Math.PI})" class="${cls}"/>`;
const dot=(x,y,c='')=>`<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor" class="${c}"/>`;
const box=(x,y,w,h,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`+T(x+w/2,y+h/2+5,s);
const P=(x0,y0,w,h,xa,xb,ya,yb)=>{const X=x=>x0+(x-xa)/(xb-xa)*w,Y=y=>y0+h-(y-ya)/(yb-ya)*h;
 return{X,Y,axes:(xl,yl='')=>arr(x0,Y(Math.max(ya,0)),x0+w+8,Y(Math.max(ya,0)))+arr(x0,y0+h,x0,y0-8)+T(x0+w+14,Y(Math.max(ya,0))+5,xl,'','start')+T(x0+8,y0-6,yl,'','start'),
 curve:(f,c='acc',a=xa,b=xb)=>{let d='';for(let i=0;i<=300;i++){const x=a+(b-a)*i/300;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}return `<path d="${d}" class="${c}"/>`}}};

exports.compensation=(()=>{const net=(x,z,extra)=>box(x,40,70,90,'N')+W(`${x+70},55`,`${x+170},55`,`${x+170},65`)+box(x+145,65,50,40,z)+(extra?W(`${x+170},105`,`${x+170},112`)+`<circle cx="${x+170}" cy="125" r="13"/>`+T(x+170,130,'±')+W(`${x+170},138`,`${x+170},150`,`${x+70},150`,`${x+70},115`):W(`${x+170},105`,`${x+170},150`,`${x+70},150`,`${x+70},115`));
 return svg(620,180,net(20,'Z',false)+arr(100,47,140,47)+T(120,38,'I')+T(120,172,'before')+net(330,'Z+ΔZ',true)+arr(410,47,450,47,'red')+T(430,38,'I + ΔI')+T(520,130,'V = IΔZ','tred','start')+T(440,172,'after: branch changed'))})();

exports.graphtree=(()=>{const n=[[70,30],[30,150],[210,150],[120,100]];const e=[[0,1],[1,2],[2,0],[0,3],[1,3],[2,3]];
 const g=(dx,tw)=>e.map(([a,b],i)=>L(n[a][0]+dx,n[a][1],n[b][0]+dx,n[b][1],tw?(tw.includes(i)?'class="acc" stroke-width="3.5"':dash):'')).join('')+n.map(p=>dot(p[0]+dx,p[1])).join('');
 return svg(520,190,g(0)+T(120,180,'graph: n = 4, b = 6')+g(270,[3,4,5])+T(390,180,'tree (solid, 3) and links (dashed, 3)'))})();

exports.rcrl=(()=>{const p=P(50,25,360,200,0,5,0,1.15);return svg(560,260,p.axes('t / τ','')+L(p.X(0),p.Y(1),p.X(5),p.Y(1),dash)+p.curve(t=>1-Math.exp(-t),'acc')+p.curve(t=>Math.exp(-t),'red')+L(p.X(0),p.Y(0),p.X(1),p.Y(1),dash)+L(p.X(1),p.Y(0),p.X(1),p.Y(.632),dash)+T(p.X(1),p.Y(0)+18,'1')+T(p.X(5),p.Y(0)+18,'5')+T(p.X(1)+8,p.Y(.55),'63.2%','','start')+T(p.X(2.2),p.Y(.84),'rising','tacc','start')+T(p.X(2),p.Y(.22),'decaying (36.8% at τ)','tred','start'))})();

exports.acswitch=(()=>{const p=P(50,25,430,220,0,6*Math.PI,-1.3,2.1);const phi=Math.PI/4,th=-Math.PI/4,tau=1;
 const ss=w=>Math.sin(w+th-phi),dc=w=>-Math.sin(th-phi)*Math.exp(-w/(Math.tan(phi)*tau));
 return svg(620,270,p.axes('ωt','i / Im')+p.curve(ss,'')+p.curve(dc,'red')+p.curve(w=>ss(w)+dc(w),'acc')+T(500,60,'total current','tacc','start')+T(500,85,'DC offset','tred','start')+T(500,110,'steady state','','start'))})();

exports.twocap=(()=>{const c=(x,y)=>L(x-14,y,x+14,y)+L(x-14,y+9,x+14,y+9);
 return svg(360,170,c(60,70)+c(260,70)+W('60,70','60,30','130,30')+W('190,30','260,30','260,70')+L(130,30,180,8)+dot(130,30)+dot(190,30)+W('60,79','60,120','260,120','260,79')+T(60,145,'C1 charged to V1')+T(260,145,'C2 uncharged')+T(160,55,'S closes at t = 0'))})();

exports.rescurve=(()=>{const p=P(50,25,400,210,0,3,0,1.1);const f=Q=>x=>x<1e-6?0:1/Math.sqrt(1+Q*Q*(x-1/x)**2);
 return svg(600,265,p.axes('ω / ω0','I / Imax')+L(p.X(0),p.Y(.707),p.X(3),p.Y(.707),dash)+p.curve(f(1),'')+p.curve(f(3),'acc')+p.curve(f(10),'red')+L(p.X(1),p.Y(0),p.X(1),p.Y(1),dash)+T(p.X(1),p.Y(0)+18,'1')+T(p.X(2.5),p.Y(.707)-6,'0.707')+T(470,70,'Q = 1','','start')+T(470,95,'Q = 3','tacc','start')+T(470,120,'Q = 10','tred','start'))})();

exports.resphasor=(()=>svg(480,220,arr(120,110,220,110)+T(232,115,'I, V = VR','','start')+arr(120,110,120,25,'acc')+T(130,30,'VL = +jQV','tacc','start')+arr(120,110,120,195,'red')+T(130,200,'VC = −jQV','tred','start')+T(370,90,'at ω0: VL and VC cancel,','','middle')+T(370,115,'each is Q times the supply')))();

exports.coupled=(()=>{const coil=(x,y)=>{let d=`M${x} ${y}`;for(let i=0;i<4;i++)d+=`a10 10 0 0 1 0 20`;return `<path d="${d}"/>`};
 return svg(420,170,W('40,30','150,30','150,45')+coil(150,45)+W('150,125','150,140','40,140')+W('380,30','270,30','270,45')+`<path d="M270 45${'a10 10 0 0 0 0 20'.repeat(4)}"/>`+W('270,125','270,140','380,140')+dot(138,48)+dot(282,48)+arr(60,30,100,30,'acc')+arr(360,30,320,30,'acc')+T(80,20,'i1')+T(340,20,'i2')+T(110,90,'L1')+T(310,90,'L2')+T(210,90,'M')+T(210,165,'both currents enter dots: fluxes add, +M'))})();

exports.twoport=(()=>svg(460,150,box(160,30,140,90,'two-port')+L(60,45,160,45)+L(60,105,160,105)+L(300,45,400,45)+L(300,105,400,105)+arr(80,45,120,45,'acc')+arr(380,45,340,45,'acc')+T(100,35,'I1')+T(360,35,'I2')+T(55,80,'+ V1 −')+T(405,80,'+ V2 −')+T(230,142,'both currents are taken INTO the network')))();

exports.tpconnect=(()=>{let b='';const u=(x,t,f)=>{b+=box(x+30,20,70,40,'N1')+box(x+30,90,70,40,'N2')+f(x)+T(x+65,165,t)};
 u(0,'series: add Z',x=>L(x+5,30,x+30,30)+W(`${x+30},50`,`${x+15},50`,`${x+15},100`,`${x+30},100`)+L(x+5,120,x+30,120)+L(x+100,30,x+125,30)+W(`${x+100},50`,`${x+115},50`,`${x+115},100`,`${x+100},100`)+L(x+100,120,x+125,120));
 u(170,'parallel: add Y',x=>L(x+5,30,x+30,30)+L(x+5,50,x+30,50)+W(`${x+12},30`,`${x+12},100`,`${x+30},100`)+W(`${x+22},50`,`${x+22},120`,`${x+30},120`)+L(x+100,30,x+125,30)+L(x+100,50,x+125,50)+W(`${x+118},30`,`${x+118},100`,`${x+100},100`)+W(`${x+108},50`,`${x+108},120`,`${x+100},120`));
 b+=box(360,55,60,50,'N1')+box(450,55,60,50,'N2')+L(340,65,360,65)+L(340,95,360,95)+L(420,65,450,65)+L(420,95,450,95)+L(510,65,530,65)+L(510,95,530,95)+T(435,165,'cascade: multiply ABCD');return svg(540,175,b)})();

const ph=(o,m,deg)=>[o[0]+m*Math.cos(deg*Math.PI/180),o[1]-m*Math.sin(deg*Math.PI/180)];
exports.star3=(()=>{const O=[160,130];let b='';[['Va',90],['Vb',-30],['Vc',210]].forEach(([n,a])=>{const e=ph(O,80,a),t=ph(O,97,a);b+=arr(...O,...e,'acc')+T(t[0],t[1]+5,n,'tacc')});
 const ab=ph(O,80*Math.sqrt(3),120);b+=arr(...O,...ab,'red')+T(ab[0]-18,ab[1],'Vab','tred')+T(400,100,'positive sequence a-b-c')+T(400,130,'Vab = √3 Va, 30° ahead of Va');return svg(540,240,b)})();

exports.neutralshift=(()=>{const O=[170,150],E=110;const A=ph(O,E,90),B=ph(O,E,-30),C=ph(O,E,210),n=[O[0],O[1]-E/4];
 let b=L(...A,...B,dash)+L(...B,...C,dash)+L(...C,...A,dash)+[A,B,C].map(p=>L(...O,...p,dash)+arr(...n,...p,'acc')).join('')+dot(...O)+dot(...n,'red')+T(A[0],A[1]-8,'a')+T(B[0]+12,B[1]+5,'b')+T(C[0]-12,C[1]+5,'c')+T(O[0]+10,O[1]+14,'N','','start')+T(n[0]-12,n[1],'n','tred');
 b+=T(330,80,'load 10, 20, 20 Ω, no neutral','','start')+T(330,110,'n moves towards the heavy phase a','tred','start')+T(330,140,'Van = 172.5 V, Vbn = Vcn = 263.5 V','tacc','start')+T(330,170,'corners (line voltages) do not move','','start');return svg(640,240,b)})();

exports.wattmeters=(()=>{const p=P(50,25,360,200,0,90,-.6,1.1);const w1=f=>Math.cos((30+f)*Math.PI/180),w2=f=>Math.cos((30-f)*Math.PI/180);
 return svg(580,260,p.axes('φ (deg)','W / VL IL')+p.curve(w1,'acc')+p.curve(w2,'red')+L(p.X(60),p.Y(-.6),p.X(60),p.Y(1),dash)+T(p.X(60),p.Y(0)+18,'60')+T(p.X(90),p.Y(0)+18,'90')+T(440,70,'W1 = cos(30° + φ)','tacc','start')+T(440,100,'W2 = cos(30° − φ)','tred','start')+T(440,130,'W1 < 0 beyond 60°','','start'))})();
