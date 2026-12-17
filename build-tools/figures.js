const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" fill="none" stroke="currentColor" stroke-width="1.6" role="img">${b.replace(/<text /g,'<text stroke="none" ')}</svg>`;
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const L=(a,b,c,d,x='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${x}/>`;
const C=(x,y,r,x2='')=>`<circle cx="${x}" cy="${y}" r="${r}" ${x2}/>`;
const dash='stroke-dasharray="5 4"';
const head=(x,y,ang,cls='')=>`<path d="M-9 -5L0 0L-9 5" transform="translate(${x} ${y}) rotate(${ang})" class="${cls}"/>`;
const arr=(a,b,c,d,cls='')=>L(a,b,c,d,`class="${cls}"`)+head(c,d,Math.atan2(d-b,c-a)*180/Math.PI,cls);
const coil=(x,y,n=4)=>`<path d="M${x} ${y}`+`a9 9 0 0 1 18 0`.repeat(n)+`"/>`;
const res=(x,y)=>`<path d="M${x} ${y}l6 -9l10 18l10 -18l10 18l10 -18l10 18l6 -9"/>`;
const cap=(x,y1,y2)=>{const m=(y1+y2)/2;return L(x,y1,x,m-6)+L(x-16,m-6,x+16,m-6)+L(x-16,m+6,x+16,m+6)+L(x,m+6,x,y2)};
const dot=(x,y)=>C(x,y,3,'fill="currentColor"');

exports.internal=svg(520,250,
 C(130,125,95)+C(130,125,55,`class="acc" ${dash}`)+C(130,125,70,`class="acc" ${dash}`)+dot(130,125)+
 arr(130,125,169,86,'acc')+T(143,100,'y','tacc')+arr(130,125,35,125)+T(70,117,'r')+
 T(130,245,'current I spread uniformly')+
 T(290,60,'Shell between y and y + dy','tacc','start')+
 T(290,95,'encloses current  I (y/r)²','','start')+T(290,125,'its flux dφ links only the','','start')+T(290,150,'fraction (y/r)² of the conductor','','start')+
 arr(280,75,192,100,'acc'));

exports.external=svg(560,240,
 C(90,130,22)+dot(90,130)+T(90,232,'conductor, radius r')+
 C(90,130,70,`${dash} class="acc"`)+C(90,130,84,`${dash} class="acc"`)+
 arr(90,130,148,91,'acc')+T(135,120,'y','tacc')+
 L(90,30,430,30,dash)+L(90,30,90,108,dash)+L(430,30,430,112,dash)+arr(250,30,429,30)+arr(250,30,91,30)+T(260,22,'D')+
 C(430,130,16,'fill="none"')+T(430,135,'P')+T(430,175,'flux counted up to P')+
 T(285,110,'whole current I is enclosed','tacc'));

const strand=(x,y)=>C(x,y,16)+dot(x,y);
exports.bundle=svg(560,190,
 strand(40,80)+strand(110,80)+L(40,110,110,110)+T(75,128,'d')+T(75,165,'2 sub-conductors')+
 strand(220,110)+strand(290,110)+strand(255,50)+L(220,138,290,138)+T(255,155,'d')+T(255,182,'3')+
 [400,470].map(x=>strand(x,45)+strand(x,115)).join('')+L(400,143,470,143)+T(435,160,'d')+L(400,45,470,115,dash)+T(462,85,'√2 d')+T(435,182,'4'));

const ph=['a','b','c'];
exports.transpose=(()=>{let b='';const y=[40,90,140];
 const order=[['a','b','c'],['c','a','b'],['b','c','a']];const col={a:'',b:'acc',c:'red'};
 order.forEach((o,s)=>{const x0=60+s*160,x1=x0+130;o.forEach((p,i)=>{b+=L(x0,y[i],x1,y[i],`class="${col[p]}" stroke-width="2.5"`);
   if(s<2){const ni=order[s+1].indexOf(p);b+=L(x1,y[i],x1+30,y[ni],`class="${col[p]}" stroke-width="2.5"`)}
   b+=T(x0+65,y[i]-8,p)});b+=T(x0+65,175,'section '+(s+1))});
 [1,2,3].forEach((n,i)=>b+=T(30,y[i]+5,'pos '+n));return svg(540,185,b)})();

exports.images=svg(520,300,
 L(20,150,500,150,'stroke-width="2.5"')+[...Array(24)].map((_,i)=>L(30+i*20,150,20+i*20,162)).join('')+T(470,140,'earth (V = 0)')+
 [[120,60,'a'],[260,60,'b'],[400,60,'c']].map(([x,y,p])=>C(x,y,9,'class="acc"')+T(x,y-18,'+q'+'<tspan font-size="11" dy="3">'+p+'</tspan>')+C(x,240,9,`class="red" ${dash}`)+T(x,268,'−q'+'<tspan font-size="11" dy="3">'+p+'</tspan>')).join('')+
 arr(120,105,120,70)+arr(120,105,120,149)+T(108,110,'h')+L(130,66,255,233,dash)+T(215,135,'H₁₂')+L(120,70,120,230,dash)+T(105,200,'H₁')+
 T(260,294,'image conductors (mathematical, same depth below ground)','tred'));

const ports=(x1,x2)=>[[x1,40],[x2,40],[x1,150],[x2,150]].map(p=>C(...p,4)).join('');
exports.pimodel=svg(520,185,
 ports(30,490)+L(34,40,150,40)+res(150,40)+L(212,40,250,40)+coil(250,40)+L(322,40,486,40)+L(34,150,486,150)+
 [110,390].map(x=>dot(x,40)+dot(x,150)+cap(x,40,150)).join('')+T(181,24,'R')+T(286,24,'X')+T(80,100,'Y/2')+T(422,100,'Y/2')+
 T(30,100,'Vₛ')+T(495,100,'Vᵣ')+arr(40,28,80,28)+T(60,20,'Iₛ')+arr(435,28,475,28)+T(455,20,'Iᵣ')+T(260,180,'Nominal π: half the shunt admittance at each end'));
exports.tmodel=svg(520,185,
 ports(30,490)+L(34,40,80,40)+res(80,40)+L(142,40,155,40)+coil(155,40,3)+L(209,40,310,40)+res(310,40)+L(372,40,385,40)+coil(385,40,3)+L(439,40,486,40)+L(34,150,486,150)+
 dot(260,40)+dot(260,150)+cap(260,40,150)+T(145,20,'Z/2')+T(375,20,'Z/2')+T(235,100,'Y')+T(30,100,'Vₛ')+T(495,100,'Vᵣ')+T(260,180,'Nominal T: all shunt admittance at the middle'));

exports.element=svg(540,210,
 ports(40,500)+L(44,40,190,40)+res(190,40)+L(252,40,270,40)+coil(270,40)+L(342,40,496,40)+L(44,150,496,150)+
 dot(150,40)+dot(150,150)+cap(150,40,150)+T(251,18,'z dx  (series)')+T(195,100,'y dx')+
 arr(405,28,455,28)+T(430,19,'I')+arr(70,28,120,28)+T(95,19,'I + dI')+T(62,100,'V + dV')+T(480,100,'V')+
 L(135,172,380,172)+head(135,172,180)+head(380,172,0)+T(258,190,'dx')+T(40,205,'sending end','','start')+T(500,205,'receiving end (x = 0)','','end'));

exports.ferranti=svg(520,190,
 arr(60,130,380,130)+T(390,135,'Vᵣ (reference)','','start')+
 arr(60,130,60,40,'acc')+T(75,45,'I_c leads Vᵣ by 90°','tacc','start')+
 arr(380,155,310,155,'red')+T(345,178,'jX · I_c  (points against Vᵣ)','tred')+
 arr(60,155,308,155)+T(185,178,'Vₛ = Vᵣ + jX·I_c')+L(380,135,380,160,dash)+L(310,135,310,150,dash));

exports.profile=(()=>{const X=s=>70+s*380;let b=L(70,20,70,200)+L(70,200,460,200)+T(70,218,'sending')+T(450,218,'receiving')+T(30,30,'|V|');
 b+=L(70,110,450,110,'class="acc" stroke-width="2.5"')+T(465,114,'P = SIL','tacc','start');
 b+=`<path d="M70 110Q250 70 450 40" class="red" stroke-width="2.5"/>`+T(465,44,'no load','tred','start');
 b+=`<path d="M70 110Q260 130 450 180" ${dash} stroke-width="2.5"/>`+T(465,184,'P > SIL','','start');
 return svg(560,225,b+T(260,20,'uncompensated line, fixed sending-end voltage'))})();

const box=(x,y,w,h,s,c='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="${c}"/>`+T(x+w/2,y+h/2+5,s);
exports.ptriangle=svg(420,190,arr(40,160,300,160)+T(170,180,'P = VI cos φ  (W)')+arr(300,160,300,40,'acc')+T(310,105,'Q (var)','tacc','start')+arr(40,160,299,41,'red')+T(140,85,'S = VI (VA)','tred')+T(92,152,'φ'));
exports.reflect=svg(520,150,L(30,60,360,60)+L(30,110,360,110)+res(360,60)+L(422,60,460,60)+L(460,60,460,110)+L(460,110,360,110)+T(391,40,'Z_L')+arr(90,35,190,35,'acc')+T(140,22,'incident V⁺','tacc')+arr(300,135,200,135,'red')+T(250,148,'reflected V⁻','tred')+T(60,90,'surge impedance Z_c','','start'));
exports.insulator=(()=>{let b=L(60,20,60,220,'stroke-width="3"')+L(60,30,200,30,'stroke-width="3"');
 [0,1,2].forEach(i=>{const y=50+i*50;b+=`<ellipse cx="200" cy="${y+12}" rx="34" ry="11"/>`+L(200,y+23,200,y+38)+dot(200,y+38);if(i<2)b+=L(62,y+38,100,y+38,dash)+cap(0,0,0).replace(/.*/,'')+L(100,y+31,100,y+45)+L(108,y+31,108,y+45)+L(108,y+38,197,y+38,dash)+T(104,y+25,'KC');b+=T(250,y+17,'disc C,  V'+['₁','₂','₃'][i],'','start')});
 return svg(420,240,b+L(200,30,200,50)+T(200,225,'line conductor','tacc'))})();
exports.sag=svg(520,190,L(60,30,60,170,'stroke-width="3"')+L(460,30,460,170,'stroke-width="3"')+'<path d="M60 40Q260 180 460 40" class="acc" stroke-width="2.5"/>'+L(60,40,460,40,dash)+arr(260,75,260,42)+arr(260,75,260,108)+T(275,80,'S (sag)','','start')+arr(200,175,61,175)+arr(320,175,459,175)+T(260,180,'span L')+T(150,125,'weight w per metre'));
exports.cable=(()=>{const cx=150,cy=130;let b=C(cx,cy,110,'stroke-width="3"')+C(cx,cy,36,'stroke-width="2"')+C(cx,cy,70,`class="acc" ${dash}`)+dot(cx,cy)
 +arr(cx,cy,cx-35,cy)+T(cx-18,cy-8,'r')+arr(cx,cy,cx+49,cy-49,'acc')+T(cx+60,cy-56,'x','tacc')+arr(cx,cy,cx,cy+109)+T(cx+8,cy+84,'R','','start')
 +T(cx-8,cy+26,'+q','','end')+T(cx,12,'earthed sheath, radius R, charge −q','','middle');
 [0,120,240].forEach(d=>{const a=d*Math.PI/180,c=Math.cos(a),s2=Math.sin(a);b+=arr(cx+40*c,cy+40*s2,cx+64*c,cy+64*s2,'red')});
 b+=T(cx+86,cy+8,'E','tred','start')+T(8,252,'dashed ring: Gauss cylinder of radius x and length 1 m','tacc','start');
 const X0=350,Y0=200;b+=L(X0,40,X0,Y0)+L(X0,Y0,X0+230,Y0)+T(X0+120,Y0+40,'x  (distance from the axis)','','middle')+T(X0-8,48,'g','','end')
 +L(X0+72,Y0,X0+72,Y0+6)+T(X0+72,Y0+20,'r')+L(X0+220,Y0,X0+220,Y0+6)+T(X0+220,Y0+20,'R');
 const pts=[];for(let x=36;x<=110;x+=2)pts.push((X0+x*2)+' '+(Y0-5400/x).toFixed(1));
 b+=`<path d="M${pts.join('L')}" class="acc" stroke-width="3"/>`+dot(X0+72,Y0-150)+dot(X0+220,Y0-49)
 +T(X0+82,Y0-156,'g_max = V / (r ln R/r)','tacc','start')+T(X0+215,Y0-26,'g_min = V / (R ln R/r)','tacc','end')+T(X0+120,22,'stress g falls as 1/x','','middle');
 return svg(590,262,b)})();
exports.pdelta=(()=>{const X=d=>60+d*2.2,Y=p=>210-p*150;const c=(k,cls,extra='')=>`<path d="M`+[...Array(91)].map((_,i)=>`${X(i*2)} ${Y(k*Math.sin(i*2*Math.PI/180))}`).join('L')+`" class="${cls}" stroke-width="2.2" ${extra}/>`;
 const d0=30,dc=75,dm=180-Math.asin(.6/.9)*180/Math.PI,pm=.6;
 let a1=`M${X(d0)} ${Y(pm)}L${X(dc)} ${Y(pm)}`+[...Array(10)].map((_,i)=>{const d=dc-i*5;return `L${X(d)} ${Y(.3*Math.sin(d*Math.PI/180))}`}).join('')+'Z';
 const clear=dc; let a2=`M${X(clear)} ${Y(pm)}`+[...Array(21)].map((_,i)=>{const d=clear+(dm-clear)*i/20;return `L${X(d)} ${Y(.9*Math.sin(d*Math.PI/180))}`}).join('')+'Z';
 return svg(520,240,`<path d="${a1}" fill="var(--wsoft)"/><path d="${a2}" fill="var(--osoft)"/>`+L(60,210,470,210)+L(60,30,60,210)+c(1.2,'')+c(.9,'acc')+c(.3,'red',dash)+L(60,Y(pm),460,Y(pm),dash)+T(52,Y(pm)+5,'Pm','','end')+
 T(X(58),Y(.42),'A1')+T(X(112),Y(.72),'A2')+T(X(90),Y(1.2)-8,'pre-fault')+T(X(40),Y(.9)+0,'post-fault','tacc','end')+T(X(150),Y(.1),'during fault','tred')+T(X(d0),228,'δ₀')+T(X(dc),228,'δc')+T(X(dm),228,'δmax')+T(480,215,'δ'))})();
exports.seqlg=svg(460,260,['positive  Z₁ (with Ea)','negative  Z₂','zero  Z₀'].map((s,i)=>box(120,20+i*80,200,50,s,'acc')).join('')+L(220,70,220,100)+L(220,150,220,180)+L(220,230,220,245)+L(220,245,380,245)+L(380,245,380,5)+L(380,5,220,5)+L(220,5,220,20)+res(380,125).replace('M380 125','M380 125')+T(395,160,'3Z_f','','start')+T(232,88,'same I in all three: series','','start'));
exports.seqll=svg(460,190,box(40,70,150,50,'Z₁ (with Ea)','acc')+box(270,70,150,50,'Z₂','acc')+L(115,70,115,30)+L(115,30,345,30)+L(345,30,345,70)+L(115,120,115,160)+L(115,160,345,160)+L(345,120,345,160)+T(230,22,'Z_f')+T(230,183,'parallel: Ia1 = −Ia2, no zero sequence'));
exports.zones=svg(560,150,L(30,70,530,70,'stroke-width="3"')+[30,200,370,530].map((x,i)=>L(x,50,x,90,'stroke-width="3"')+T(x,108,'ABCD'[i])).join('')+box(45,54,22,32,'','')+T(56,45,'relay')+arr(60,25,166,25,'acc')+T(120,18,'Z1: 80% of AB','tacc')+arr(60,135,285,135)+T(200,128,'Z2: AB + 50% of BC')+arr(60,148,455,148,'red')+T(440,128,'Z3: AB + BC + reach beyond','tred'));
exports.rx=svg(540,230,[['impedance',90],['mho',270],['reactance',450]].map(([n,x])=>L(x-70,130,x+70,130)+L(x,20,x,190)+T(x+72,145,'R')+T(x+10,28,'X')+T(x,215,n)).join('')+C(90,130,55,'class="acc"')+C(289,92,42,'class="acc"')+L(380,75,520,75,'class="acc"'));
exports.hvdcvi=svg(520,250,L(60,210,470,210)+L(60,30,60,210)+T(480,215,'I_d')+T(45,30,'V_d')+L(70,60,300,80,'class="acc" stroke-width="2.5"')+L(300,80,300,200,'class="acc" stroke-width="2.5"')+L(110,105,410,135,'class="red" stroke-width="2.5"')+L(260,120,260,200,'class="red" stroke-width="2.5"')+T(120,52,'rectifier (CIA)','tacc')+T(345,190,'rectifier CC at I_order','tacc','start')+T(420,135,'inverter CEA','tred','start')+T(250,190,'inverter CC','tred','end')+dot(300,124)+T(315,110,'operating point','','start')+arr(262,228,298,228)+arr(298,228,262,228)+T(280,246,'current margin ΔI'));
exports.pvcurve=svg(480,230,L(60,200,430,200)+L(60,20,60,200)+T(440,205,'P')+T(45,28,'V')+'<path d="M60 45C250 55 390 80 400 115C390 150 240 180 60 196" class="acc" stroke-width="2.5"/>'+dot(400,115)+L(400,115,400,200,dash)+T(400,218,'P max')+T(180,50,'stable (upper) branch')+T(190,160,'unstable branch')+T(405,100,'nose','tred','start'));
exports.droop=svg(480,220,L(60,190,440,190)+L(60,20,60,190)+T(450,195,'P')+T(45,28,'f')+L(60,50,420,160,'class="acc" stroke-width="2.5"')+L(60,88,390,88,dash)+L(60,121,390,121,dash)+L(177,88,177,190,dash)+L(285,121,285,190,dash)+T(50,93,'f₁','','end')+T(50,126,'f₂','','end')+T(177,208,'P₁')+T(285,208,'P₂')+T(330,115,'slope = −R','tacc'));

const vcoil=(x,y)=>`<path d="M${x} ${y}`+`a9 9 0 0 1 0 18`.repeat(4)+`"/>`;
exports.xfmr=(()=>{const branch=(x)=>dot(x,40)+dot(x,150);
 return svg(540,185,ports(30,500)+L(34,40,60,40)+res(60,40)+coil(122,40,3)+L(176,40,280,40)+res(280,40)+coil(342,40,3)+L(396,40,496,40)+L(34,150,496,150)+
 branch(220)+L(220,40,220,60)+L(195,60,245,60)+L(195,60,195,80)+`<rect x="188" y="80" width="14" height="40"/>`+L(195,120,195,135)+L(245,60,245,60)+L(245,60,245,64)+vcoil(245,64)+L(245,136,245,135)+L(195,135,245,135)+L(220,135,220,150)+
 T(175,105,'Rc')+T(272,105,'Xm')+T(95,22,'R₁')+T(150,22,'X₁')+T(315,22,"R₂'")+T(370,22,"X₂'")+T(30,100,'V₁')+T(505,100,"V₂'")+T(270,178,'exact equivalent circuit referred to side 1'))})();
exports.imeq=svg(540,185,ports(30,500).replace(/<circle cx="500"[^>]*\/>/g,'')+L(34,40,60,40)+res(60,40)+coil(122,40,3)+L(176,40,270,40)+coil(270,40,3)+L(324,40,460,40)+L(460,40,460,65)+`<rect x="450" y="65" width="20" height="60"/>`+L(460,125,460,150)+L(34,150,460,150)+dot(220,40)+dot(220,150)+L(220,40,220,60)+vcoil(220,60)+L(220,132,220,150)+T(95,22,'R₁')+T(150,22,'X₁')+T(297,22,"X₂'")+T(245,100,'Xm')+T(478,100,"R₂'/s",'','start')+T(30,100,'V₁')+T(270,178,'per-phase equivalent circuit of an induction motor'));
exports.tslip=(()=>{const f=s=>{const sm=.2;return 2/(s/sm+sm/s)};const X=s=>60+(1-s)*360,Y=t=>180-t*140;
 return svg(500,220,L(60,180,460,180)+L(60,20,60,180)+`<path d="M`+[...Array(100)].map((_,i)=>{const s=1-i/100;return `${X(s)} ${Y(f(s))}`}).join('L')+`L${X(0)} ${Y(0)}" class="acc" stroke-width="2.5"/>`+dot(X(.2),Y(1))+L(X(.2),Y(1),X(.2),180,dash)+T(X(.2)-20,198,'s at T max')+T(X(1),198,'s = 1')+T(X(0)+14,198,'s = 0')+T(X(.2),Y(1)-10,'T max')+T(X(1)+8,Y(f(1))-8,'T start','','start')+T(30,30,'T')+T(470,185,'ω'))})();
exports.dcchar=svg(520,210,[[60,'speed vs armature current'],[320,'torque vs armature current']].map(([x,t])=>L(x,170,x+170,170)+L(x,20,x,170)+T(x+85,195,t)+T(x+175,174,'Ia')).join('')+'<path d="M60 60L220 75" class="acc"/><path d="M80 30Q95 120 225 135" class="red"/><path d="M320 170L470 60" class="acc"/><path d="M320 170Q400 160 450 30" class="red"/>'+T(200,62,'shunt','tacc')+T(190,155,'series','tred')+T(470,52,'shunt','tacc')+T(420,35,'series','tred'));
exports.vcurve=svg(480,220,L(60,190,430,190)+L(60,20,60,190)+T(445,195,'If')+T(45,28,'Ia')+[['P = 0',0],['half load',30],['full load',60]].map(([t,d],i)=>`<path d="M${110+i*10} ${60-d*.6}Q${200+i*22} ${320-d*2.6} ${350+i*10} ${60-d*.6}" class="${['','acc','red'][i]}" stroke-width="2"/>`+T(365+i*10,62-d*.6,t,['','tacc','tred'][i],'start')).join('')+T(120,210,'under-excited (lagging)')+T(350,210,'over-excited (leading)'));

const gnd=(x,y)=>L(x-12,y,x+12,y)+L(x-7,y+5,x+7,y+5)+L(x-3,y+10,x+3,y+10);
const opamp=(x,y)=>`<path d="M${x} ${y-40}L${x+70} ${y}L${x} ${y+40}Z"/>`+T(x+12,y-14,'−')+T(x+12,y+24,'+');
exports.opamps=svg(540,190,['inverting','non-inverting'].map((n,i)=>{const x=i*270;return opamp(x+110,90)+L(x+180,90,x+230,90)+T(x+238,95,'Vo')+dot(x+200,90)+L(x+200,90,x+200,30)+L(x+200,30,x+172,30)+res(x+110,30)+L(x+110,30,x+80,30)+L(x+80,30,x+80,70)+dot(x+80,70)+L(x+80,70,x+110,70)+T(x+141,15,'Rf')+res(x+18,70)+T(x+49,55,'R₁')+(i===0?L(x+18,70,x+10,70)+T(x+10,60,'Vin')+L(x+110,110,x+90,110)+L(x+90,110,x+90,130)+gnd(x+90,130):L(x+18,70,x+18,105)+gnd(x+18,105)+L(x+110,110,x+40,110)+T(x+40,130,'Vin'))+T(x+120,180,n)}).join(''));
exports.converters=svg(540,150,[['buck: switch, diode, L',0],['boost: L, switch, diode',1],['buck-boost: switch, L, diode',2]].map(([t,i])=>{const x=i*180+10;const sw=(a)=>box(a,30,34,20,'S');const d=(a)=>`<path d="M${a} 30v20l18 -10z"/>`+L(a+18,30,a+18,50);const sh=(el,a)=>L(a,40,a,58)+el+L(a,96,a,115);
 let b=L(x,115,x+160,115)+T(x+4,80,'Vs','','start')+T(x+155,80,'Vo');
 if(i===0)b+=L(x,40,x+20,40)+sw(x+20)+L(x+54,40,x+85,40)+coil(x+85,40,3)+L(x+139,40,x+160,40)+sh(`<path d="M${x+60} 78h20l-10 -18z"/>`+L(x+60,60,x+80,60)+L(x+70,58,x+70,60)+L(x+70,78,x+70,96),x+70);
 if(i===1)b+=L(x,40,x+15,40)+coil(x+15,40,3)+L(x+69,40,x+110,40)+d(x+110)+L(x+128,40,x+160,40)+sh(box(x+73,66,34,22,'S'),x+90);
 if(i===2)b+=L(x,40,x+20,40)+sw(x+20)+L(x+54,40,x+100,40)+`<path d="M${x+118} 30v20l-18 -10z"/>`+L(x+100,30,x+100,50)+L(x+118,40,x+160,40)+sh(vcoil(x+77,58).replace(/^/,''),x+77).replace('v','v');
 return b+dot(x+(i===0?70:i===1?90:77),40)+T(x+80,140,t)}).join(''));
exports.bjtbias=svg(300,230,T(150,15,'+Vcc')+L(150,20,150,30)+L(80,30,220,30)+L(80,30,80,50)+`<rect x="72" y="50" width="16" height="44"/>`+L(80,94,80,135)+`<rect x="72" y="135" width="16" height="44"/>`+L(80,179,80,200)+L(220,30,220,50)+`<rect x="212" y="50" width="16" height="44"/>`+L(220,94,220,100)+L(220,100,180,116)+L(180,100,180,140)+L(80,120,180,120)+dot(80,120)+L(180,124,220,142)+head(212,139,24)+L(220,142,220,150)+`<rect x="212" y="150" width="16" height="35"/>`+L(220,185,220,200)+L(80,200,220,200)+gnd(150,200)+T(55,78,'R₁')+T(55,163,'R₂')+T(250,78,'Rc')+T(250,172,'Re'));

exports.converters=(()=>{let b='';const sw=(x)=>box(x,26,36,28,'S');
 const vert=(x,el)=>dot(x,40)+L(x,40,x,62)+el+L(x,100,x,125)+dot(x,125);
 const dup=x=>`<path d="M${x-11} 92h22l-11 -20z"/>`+L(x-11,72,x+11,72)+L(x,62,x,72)+L(x,92,x,100);
 const ind=x=>`<path d="M${x} 62`+`a6.33 6.33 0 0 1 0 12.67`.repeat(3)+`"/>`;
 const vsw=x=>box(x-18,67,36,28,'S')+L(x,62,x,67)+L(x,95,x,100);
 ['Buck','Boost','Buck-boost'].forEach((n,i)=>{const x=i*230+25;b+=L(x,125,x+180,125)+T(x,88,'Vs')+T(x+180,88,'Vo')+T(x+90,160,n);
  if(i===0)b+=L(x,40,x+20,40)+sw(x+20)+L(x+56,40,x+95,40)+coil(x+95,40,3)+L(x+149,40,x+180,40)+vert(x+75,dup(x+75));
  if(i===1)b+=L(x,40,x+20,40)+coil(x+20,40,3)+L(x+74,40,x+115,40)+`<path d="M${x+115} 30v20l18 -10z"/>`+L(x+133,30,x+133,50)+L(x+133,40,x+180,40)+vert(x+95,vsw(x+95));
  if(i===2)b+=L(x,40,x+20,40)+sw(x+20)+L(x+56,40,x+110,40)+`<path d="M${x+128} 30v20l-18 -10z"/>`+L(x+110,30,x+110,50)+L(x+128,40,x+180,40)+vert(x+80,ind(x+80));});
 return svg(690,170,b)})();

exports.thevenin=svg(520,170,box(20,40,130,80,'linear network')+L(150,60,190,60)+L(150,100,190,100)+C(194,60,4)+C(194,100,4)+T(240,85,'≡')+C(310,80,20)+T(310,85,'Vth')+L(310,60,310,40)+L(310,40,340,40)+res(340,40)+L(402,40,450,40)+L(310,100,310,130)+L(310,130,450,130)+C(454,40,4)+C(454,130,4)+T(371,22,'Zth')+T(470,90,'load','','start'));
exports.blockfb=svg(520,170,C(110,60,14)+T(110,65,'Σ')+arr(30,60,95,60)+T(40,50,'R(s)')+arr(124,60,200,60)+box(200,38,100,44,'G(s)','acc')+arr(300,60,460,60)+T(455,50,'C(s)')+dot(380,60)+L(380,60,380,130)+L(380,130,300,130)+box(200,108,100,44,'H(s)','acc')+L(200,130,110,130)+arr(110,130,110,75)+T(98,92,'−'));
exports.step2=(()=>{const z=.3,wd=Math.sqrt(1-z*z);const y=t=>1-Math.exp(-z*t)*(Math.cos(wd*t)+z/wd*Math.sin(wd*t));const X=t=>60+t*26,Y=v=>180-v*100;const tp=Math.PI/wd;
 return svg(520,220,L(60,180,480,180)+L(60,20,60,180)+L(60,Y(1),470,Y(1),dash)+`<path d="M`+[...Array(161)].map((_,i)=>{const t=i/10;return `${X(t)} ${Y(y(t))}`}).join('L')+`" class="acc" stroke-width="2.5"/>`+L(X(tp),Y(y(tp)),X(tp),180,dash)+T(X(tp),198,'tp')+arr(X(tp)+30,Y(1),X(tp)+30,Y(y(tp)),'red')+T(X(tp)+38,Y(1.2),'Mp','tred','start')+T(48,Y(1)+5,'1')+T(485,195,'t'))})();
exports.bridge=svg(360,220,[[180,30,100,110],[180,30,260,110],[100,110,180,190],[260,110,180,190]].map(([a,b,c,d])=>L(a,b,c,d)).join('')+[['Z₁',140,70],['Z₂',220,70],['Z₃',140,150],['Z₄',220,150]].map(([n,x,y])=>box(x-18,y-13,36,26,'','')+`<rect x="${x-18}" y="${y-13}" width="36" height="26" fill="var(--bg)"/>`+T(x,y+5,n)).join('')+L(100,110,160,110)+C(180,110,20)+T(180,115,'D')+L(200,110,260,110)+L(180,30,330,30)+L(330,30,330,190)+L(330,190,180,190)+`<circle cx="330" cy="110" r="18" fill="var(--bg)"/>`+T(330,115,'~'));

/* block chains and signal sketches */
const chain=(rows,note='')=>{let b='',y=10;rows.forEach(r=>{const w=Math.floor((560-24*(r.length-1))/r.length);r.forEach((t,i)=>{const x=i*(w+24);const p=t.split('|');
 b+=`<rect x="${x+1}" y="${y}" width="${w-2}" height="44" rx="6"/>`;p.forEach((s,k)=>b+=T(x+w/2,y+(p.length>1?19:27)+k*16,s));
 if(i<r.length-1)b+=arr(x+w,y+22,x+w+23,y+22,'acc')});y+=66});if(note)b+=T(280,y+4,note,'tacc');return svg(562,y+16,b)};
exports.hydro=chain([['Reservoir|and dam','Penstock,|surge tank','Turbine','Draft tube,|tail race'],['Generator|(on turbine shaft)','Step-up|transformer','Grid']],'top row: water path; bottom row: power path');
exports.thermal=chain([['Coal mill','Boiler|furnace','Superheater','HP, IP, LP|turbines'],['Turbine|exhaust','Condenser','Feed pump,|heaters','Economiser,|to boiler']],'top row: fuel and steam; bottom row: water returning');
exports.gasturbine=chain([['Air inlet','Compressor','Combustion|chamber','Gas turbine +|generator']],'compressor is driven by the turbine shaft');
exports.nuclear=chain([['Reactor|core','Heat|exchanger','Steam|turbine','Generator'],['Turbine|exhaust','Condenser','Feed pump','Back to heat|exchanger']],'a coolant pump circulates coolant between core and exchanger');
exports.signals=(()=>{let b='';const ax=(x,y,name)=>{b+=arr(x-10,y,x+100,y)+arr(x+30,y+15,x+30,y-65)+T(x+55,y+35,name)};
 ax(20,90,'u(t) step');b+=L(50,50,110,50,'class="acc" stroke-width="2.5"');
 ax(160,90,'r(t) ramp');b+=L(190,90,250,35,'class="acc" stroke-width="2.5"');
 ax(300,90,'δ(t) impulse');b+=arr(330,90,330,35,'acc')+T(345,45,'(1)');
 ax(440,90,'rect(t/T)');b+=`<path class="acc" stroke-width="2.5" d="M450 90V50H490V90"/>`;return svg(560,135,b)})();
exports.filters=(()=>{let b='';const p=['M0 20H60C75 20 80 40 90 70H110','M0 70H20C30 40 35 20 50 20H110','M0 70H25C40 70 45 20 55 20S70 70 85 70H110','M0 20H25C40 20 45 70 55 70S70 20 85 20H110'];
 ['low pass','high pass','band pass','band stop'].forEach((n,i)=>{const x=15+i*140;b+=`<g transform="translate(${x} 0)">`+arr(0,80,118,80)+arr(0,80,0,5)+`<path class="acc" stroke-width="2.5" d="${p[i]}"/>`+T(55,100,n)+'</g>'});return svg(575,108,b)})();
const box2=(x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`+T(x+w/2,y+h/2+5,t);
exports.pfcflow=svg(560,190,
 T(130,18,'without capacitor')+box2(10,45,70,44,'Source')+arr(80,58,180,58,'acc')+T(130,50,'P')+arr(80,76,180,76,'red')+T(130,94,'Q','tred')+box2(180,45,70,44,'Load')+
 T(435,18,'with capacitor at the load')+box2(310,45,70,44,'Source')+arr(380,58,480,58,'acc')+T(430,50,'P only')+box2(480,45,70,44,'Load')+box2(400,135,70,36,'C')+
 `<path class="red" d="M435 135V76H479"/>`+head(479,76,0,'red')+T(448,112,'Q','tred','start')+T(130,135,'line carries √(P² + Q²)')+T(130,157,'heating and drop in every element'));
exports.pfcphasor=svg(440,220,
 arr(30,60,400,60)+T(400,50,'V')+arr(30,60,214,198,'red')+T(225,210,'I₁ (load)','tred')+arr(214,198,214,122,'acc')+T(224,165,'I_C','tacc','start')+arr(30,60,214,122,'acc')+T(245,118,'I₂ = I₁ + I_C','tacc','start')+L(214,60,214,120,dash)+T(130,52,'I cos φ (unchanged)')+T(150,84,'φ₂')+T(70,120,'φ₁'));
exports.chord=(()=>{let b=T(130,18,'full pitch: the two sides add fully')+arr(30,70,130,70,'acc')+arr(130,70,230,70,'acc')+T(130,95,'E + E = 2E');
 b+=T(420,18,'short pitch by α: they meet at an angle')+arr(310,100,410,100,'acc')+arr(410,100,496.6,50,'acc')+arr(310,100,496.6,50,'red')+L(410,100,470,100,dash)+T(448,93,'α')+T(420,135,'resultant 2E cos(α/2); for harmonic n use nα');return svg(580,145,b)})();
const zb=(x,y,w,t)=>`<rect x="${x}" y="${y}" width="${w}" height="30" rx="4"/>`+T(x+w/2,y+20,t);
const dot2=(x,y)=>`<circle cx="${x}" cy="${y}" r="4"/>`;
exports.threew=svg(560,230,
 T(130,18,'three windings')+[[90,70,'P'],[170,70,'S'],[130,140,'T']].map(([x,y,n])=>`<circle cx="${x}" cy="${y}" r="48" fill="none"/>`+T(x,y+5,n,'tacc')).join('')+
 T(420,18,'per-unit star equivalent')+L(290,90,310,90)+zb(310,75,62,'Z_p')+L(372,90,410,90)+dot2(410,90)+zb(440,45,62,'Z_s')+L(410,90,410,60)+L(410,60,440,60)+L(502,60,540,60)+zb(440,120,62,'Z_t')+L(410,90,410,135)+L(410,135,440,135)+L(502,135,540,135)+T(292,80,'P')+T(548,55,'S')+T(548,130,'T')+T(410,190,'the star point is fictitious (no real terminal)'));
exports.offtap=svg(560,250,
 T(140,18,'model: ideal tap a : 1, then y')+dot2(20,60)+T(20,48,'p')+L(20,60,80,60)+`<circle cx="100" cy="60" r="20" fill="none"/><circle cx="124" cy="60" r="20" fill="none"/>`+T(112,100,'a : 1')+L(144,60,170,60)+zb(170,45,60,'y')+L(230,60,270,60)+dot2(270,60)+T(270,48,'q')+
 T(420,128,'equivalent π')+dot2(300,160)+T(300,148,'p')+L(300,160,370,160)+zb(370,145,90,'y / a')+L(460,160,540,160)+dot2(540,160)+T(540,148,'q')+
 L(330,160,330,175)+`<rect x="314" y="175" width="32" height="40" rx="4"/>`+L(330,215,330,230)+L(314,230,346,230)+L(510,160,510,175)+`<rect x="494" y="175" width="32" height="40" rx="4"/>`+L(510,215,510,230)+L(494,230,526,230)+T(330,246,'y(1−a)/a²')+T(505,246,'y(a−1)/a'));
exports.threewatt=(()=>{let b=T(280,16,'three wattmeters: one in each line, common point o');[['a',50],['b',110],['c',170]].forEach(([n,y],i)=>{b+=T(18,y+5,n)+L(35,y,110,y)+`<circle cx="130" cy="${y}" r="20" fill="none"/>`+T(130,y+5,'W'+(i+1))+arr(150,y,430,y,'acc')+L(130,y+20,130,y+32)+L(130,y+32,230+i*30,y+32)+L(230+i*30,y+32,230+i*30,215)});b+=L(230,215,330,215)+T(345,220,'o','tacc','start')+`<rect x="430" y="35" width="90" height="150" rx="8"/>`+T(475,115,'load');return svg(560,235,b)})();
exports.circlebuild=(()=>{const k=.39,X=p=>250+p*k,Y=q=>110-q*k,cx=X(-125.2),cy=Y(-442.4),R=484*k;
let b=arr(15,110,470,110)+T(468,100,'P (MW)')+arr(250,500,250,12)+T(262,20,'Q (MVAr)','','start')+
`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none"/>`+dot2(cx,cy)+T(cx-4,cy+22,'centre (−125, −442)','tacc','end')+
L(250,110,cx,cy,dash)+T(160,215,'460 ∠74°','','end')+L(cx,cy,cx+R,cy,dash)+
arr(cx,cy,X(250),Y(-136.7),'acc')+T(268,214,'R = 484','tacc','end')+
`<path d="M${cx+44} ${cy}A44 44 0 0 0 ${cx+34.1} ${cy-27.8}" fill="none"/>`+T(cx+52,cy-10,'θ_B − δ','','start')+
dot2(X(0.1),Y(25))+T(243,93,'δ = 0','','end')+dot2(X(217),Y(-100))+T(X(217)-8,Y(-100)-6,'30°','','end')+
dot2(X(250),Y(-136.7))+T(X(250)+10,Y(-136.7)+8,'δ = 35.8°','','start')+
dot2(cx+R,cy)+T(cx+R+8,cy+5,'δ = 75°','tred','start')+T(cx+R+8,cy+23,'P max','tred','start')+
arr(250,110,X(250),Y(187.5),'')+dot2(X(250),Y(187.5))+T(X(250)+10,Y(187.5),'load','','start')+
L(X(250),Y(187.5),X(250),Y(-136.7),dash)+T(X(250)+8,80,'324 MVAr','tred','start');
return svg(500,510,b)})();
exports.stclair=(()=>{const X=k=>60+k*0.5,Y=m=>260-m*70;let b=arr(60,260,560,260)+arr(60,260,60,20)+T(70,20,'load / SIL','','start')+T(540,295,'km');
 [0,200,400,600,800].forEach(k=>b+=L(X(k),260,X(k),265)+T(X(k),280,k));[1,2,3].forEach(m=>b+=L(55,Y(m),60,Y(m))+T(42,Y(m)+5,m));
 b+=`<path class="acc" d="M${X(80)} ${Y(3)}C${X(150)} ${Y(2.2)} ${X(250)} ${Y(1.5)} ${X(320)} ${Y(1.3)}S${X(600)} ${Y(1.0)} ${X(900)} ${Y(.85)}" fill="none"/>`+L(X(0),Y(3),X(80),Y(3),'acc')+L(X(80),260,X(80),Y(3),dash)+L(X(320),260,X(320),Y(1.3),dash)+L(60,Y(1),X(900),Y(1),dash)+T(X(190),Y(3.05),'thermal','tred')+T(X(200),Y(2.4),'voltage drop','tred','start')+T(X(500),Y(1.5),'stability','tred');return svg(580,305,b)})();
exports.bewley=(()=>{let b=L(90,40,90,330)+L(430,40,430,330)+T(90,20,'source  Γ = −1/3')+T(430,20,'load  Γ = +1/2');
 [['+66.7',90,40,430,90],['+33.3',430,90,90,140],['−11.1',90,140,430,190],['−5.6',430,190,90,240],['+1.9',90,240,430,290]].forEach(([t,x1,y1,x2,y2])=>{b+=arr(x1,y1,x2,y2,'acc')+T((x1+x2)/2,(y1+y2)/2-9,t,'tacc')});
 [['0',40],['2T',140],['4T',240]].forEach(([t,y])=>b+=T(60,y+5,t));[['T : 100',90],['3T : 83.3',190],['5T : 86.1',290]].forEach(([t,y])=>b+=T(445,y+5,t,'','start'));return svg(540,345,b+T(260,335,'time runs downwards; final value 85.7 V'))})();
exports.endc=svg(440,170,dot2(20,40)+T(20,28,'V_s')+L(20,40,100,40)+zb(100,25,90,'Z')+L(190,40,390,40)+dot2(390,40)+T(390,28,'V_r')+L(300,40,300,65)+zb(270,65,60,'Y')+L(300,95,300,130)+L(20,130,390,130)+dot2(20,130)+dot2(390,130)+T(220,160,'all shunt admittance lumped at the receiving end'));
exports.strcircuit=(()=>{const ys=[30,100,170,240,310];let b=L(60,20,60,320,'stroke-width="3"')+L(60,30,300,30,'stroke-width="3"')+T(24,12,'tower and cross-arm, 0 V','','start')+L(300,310,300,330,'class="red" stroke-width="3"')+T(312,326,'line conductor, V','tred','start');
 for(let k=1;k<=4;k++){const y1=ys[k-1],y2=ys[k];b+=cap(300,y1,y2)+T(272,(y1+y2)/2+4,'I'+'₁₂₃₄'[k-1],'','end')+T(330,(y1+y2)/2+4,'disc '+k+': C, V'+'₁₂₃₄'[k-1],k==4?'tred':'','start');}
 for(let k=1;k<=3;k++){const y=ys[k];b+=dot(300,y)+L(300,y,208,y)+L(208,y-16,208,y+16)+L(196,y-16,196,y+16)+L(196,y,60,y)+T(202,y-24,'KC')+arr(236,y+14,236,y+36,'acc')+T(246,y+30,'i'+'₁₂₃'[k-1],'tacc','start')+T(312,y-6,'node '+k,'','start');}
 b+=T(70,352,'leak at node k:  i_k = ωKC (V₁+…+V_k)','tacc','start');
 return svg(520,360,b)})();
exports.strbars=(()=>{const K=0.1,n=5;const V=[1],S=[1];for(let i=1;i<n;i++){V.push(V[i-1]+K*S[i-1]);S.push(S[i-1]+V[i])}
 const tot=S[n-1],sc=300/V[n-1];let b=T(250,16,'K = 0.1, five discs, equal share would be 20% each');
 const x0=110;b+=L(x0,26,x0,26+n*40+4)+L(x0+tot/n*sc,26,x0+tot/n*sc,26+n*40+4,dash)+T(x0+tot/n*sc,26+n*40+20,'equal share');
 V.forEach((v,i)=>{const y=30+i*40,w=v*sc,last=i==n-1;b+=`<rect x="${x0}" y="${y}" width="${w}" height="28" stroke="none" style="fill:var(${last?'--red':'--acc'});fill-opacity:.28"/>`+L(x0,y,x0+w,y,last?'class="red"':'class="acc"')+L(x0,y+28,x0+w,y+28,last?'class="red"':'class="acc"')+T(x0-8,y+19,'V'+'₁₂₃₄₅'[i]+(i==0?' (by tower)':last?' (by line)':''),'','end')+T(x0+w+8,y+19,(v/tot*100).toFixed(1)+'%  ('+v.toFixed(3)+' V₁)','','start')});
 return svg(560,26+n*40+34,b.replace('x0-8','x0-8'))})();
exports.guardring=(()=>{const ys=[30,100,170,240,310];let b=L(60,20,60,320,'stroke-width="3"')+L(60,30,300,30,'stroke-width="3"')+T(24,12,'tower, 0 V','','start')+L(300,310,470,310,'class="red" stroke-width="3"')+L(470,100,470,310,'class="red" stroke-width="3"')+T(484,190,'guard ring,','tred','start')+T(484,206,'at line V','tred','start')+T(312,326,'line conductor, V','tred','start');
 for(let k=1;k<=4;k++){const y1=ys[k-1],y2=ys[k];b+=cap(300,y1,y2)+T(272,(y1+y2)/2+4,'I','','end')+T(330,(y1+y2)/2+4,'V/n','','start');}
 for(let k=1;k<=3;k++){const y=ys[k];b+=dot(300,y)+L(300,y,208,y)+L(208,y-16,208,y+16)+L(196,y-16,196,y+16)+L(196,y,60,y)+T(202,y-24,'KC')+arr(170,y+9,120,y+9,'acc')+T(145,y+24,'i_e','tacc')
  +L(300,y,380,y)+L(380,y-16,380,y+16)+L(392,y-16,392,y+16)+L(392,y,470,y)+T(386,y-24,'C'+'₁₂₃'[k-1],'tred')+arr(450,y+9,410,y+9,'red')+T(430,y+24,'i_r','tred')+T(312,y-8,'link '+k,'','start');}
 b+=T(70,344,'earth leak  i_e = ωKC·pV/n   (arrow: node to tower)','tacc','start')+T(70,360,'ring supply  i_r = ωC_p·(n−p)V/n   (arrow: ring to node)','tred','start');
 return svg(580,372,b)})();
const par=(x0,y0,k,a,c,cls,ex='')=>{const pts=[];for(let X=a;X<=c;X+=5)pts.push((X)+' '+(y0-k*(X-x0)*(X-x0)).toFixed(1));pts.push(c+' '+(y0-k*(c-x0)*(c-x0)).toFixed(1));return `<path d="M${pts.join('L')}" class="${cls}" stroke-width="2.5" ${ex}/>`};
exports.sagxy=(()=>{const k=110/44100,yv=160,X=x=>280+x,Y=x=>yv-k*x*x;
 let b=L(70,40,70,270,'stroke-width="3"')+L(490,40,490,270,'stroke-width="3"')+L(70,50,525,50,dash)+par(280,yv,k,70,490,'')+par(280,yv,k,280,380,'acc','')
 +dot(280,yv)+T(280,206,'O  lowest point','','middle')+L(280,yv,380,yv,dash)+L(380,Y(100),380,yv,dash)+dot(380,Y(100))+T(392,152,'P (x, y)','','start')
 +arr(330,170,281,170)+arr(330,170,379,170)+T(330,186,'x')
 +arr(364,148,364,137)+arr(364,148,364,159)+T(356,152,'y','','end')
 +arr(280,yv,226,yv,'acc')+T(246,176,'T','tacc')+arr(380,Y(100),428,Y(100)-24,'acc')+T(436,Y(100)-26,'T_P','tacc','start')
 +arr(330,86,330,Y(50)-4,'red')+T(330,78,'weight  w·x  (acts at x/2)','tred');
 [-160,-110,-60].forEach(x=>b+=arr(X(x),Y(x)-38,X(x),Y(x)-8,'red'));b+=T(170,84,'w per metre','tred');
 b+=arr(515,105,515,51)+arr(515,105,515,159)+T(525,109,'S','','start')
 +arr(280,252,71,252)+arr(280,252,489,252)+T(280,246,'span L')+T(70,34,'support')+T(490,34,'support');
 return svg(540,280,b)})();
exports.sagunequal=(()=>{const k=70/50400,xo=220,yA=120,yv=yA+k*150*150,yB=50;const Y=X=>yv-k*(X-xo)*(X-xo);
 let b=L(70,yA,70,270,'stroke-width="3"')+L(490,yB,490,270,'stroke-width="3"')+L(70,yA,520,yA,dash)+L(70,yB,520,yB,dash)+par(xo,yv,k,70,490,'')
 +dot(70,yA)+dot(490,yB)+T(70,yA-12,'A  (lower support)','','start')+T(490,yB-12,'B  (higher support)','','end')
 +dot(xo,yv)+T(xo+8,yv+20,'lowest point O','','start')+L(xo,yv,xo,225,dash)
 +arr(100,136,100,yA+1)+arr(100,136,100,yv)+T(92,142,'S₁','','end')
 +arr(445,100,445,yB+1)+arr(445,100,445,yv)+T(437,104,'S₂','','end')
 +arr(515,85,515,yB+1)+arr(515,85,515,yA-1)+T(525,89,'h','','start')
 +arr(145,222,71,222)+arr(145,222,xo-1,222)+T(145,216,'x₁')+arr(355,222,xo+1,222)+arr(355,222,489,222)+T(355,216,'x₂')
 +arr(280,256,71,256)+arr(280,256,489,256)+T(280,250,'span L = x₁ + x₂')+T(xo-30,yv+16,'T','tacc')+arr(xo,yv,xo-50,yv,'acc');
 return svg(560,276,b)})();
exports.sagoutside=(()=>{const k=150/226800,xo=10,yB=50,yA=200;const yv=yA+k*60*60;
 let b=L(70,yA,70,270,'stroke-width="3"')+L(490,yB,490,270,'stroke-width="3"')+L(10,yv,520,yv,dash)+L(70,yB,520,yB,dash)+par(xo,yv,k,10,70,'',dash)+par(xo,yv,k,70,490,'')
 +dot(70,yA)+dot(490,yB)+T(80,226,'A (lower support) is the lowest actual point','','start')+T(490,yB-12,'B','','end')
 +dot(xo,yv)+T(xo+4,yv-34,'virtual lowest point','','start')+T(xo+4,yv-18,'(x₁ is negative)','','start')+L(xo,yv,xo,262,dash)
 +arr(515,125,515,yB+1)+arr(515,125,515,yA-1)+T(525,129,'h','','start')
 +arr(250,258,11,258)+arr(250,258,489,258)+T(250,252,'x₂ = L + |x₁|  (from the virtual point)')
 +arr(280,284,71,284)+arr(280,284,489,284)+T(280,278,'span L');
 return svg(560,296,b)})();

exports.volsys=(()=>{const P=(ox,oy,title,w,note,earth)=>{let r=`<rect x="${ox}" y="${oy}" width="200" height="150" fill="none" stroke="currentColor" stroke-opacity=".25" rx="6"/>`+T(ox+100,oy+18,title,'','middle');
  w.forEach(q=>{r+=L(ox+24,oy+q.y,ox+116,oy+q.y,q.e?'class="acc" stroke-width="3"':'stroke-width="3"')+T(ox+124,oy+q.y+4,q.t,q.e?'tacc':'','start')});
  if(earth==='mid'){r+=L(ox+24,oy+w[0].y,ox+24,oy+w[1].y)+dot(ox+24,oy+(w[0].y+w[1].y)/2)+L(ox+24,oy+(w[0].y+w[1].y)/2,ox+10,oy+(w[0].y+w[1].y)/2)+L(ox+10,oy+(w[0].y+w[1].y)/2-6,ox+10,oy+(w[0].y+w[1].y)/2+6)+L(ox+6,oy+(w[0].y+w[1].y)/2-3,ox+6,oy+(w[0].y+w[1].y)/2+3)}
  else if(earth){const y=oy+earth;r+=L(ox+40,y,ox+40,y+8)+L(ox+32,y+8,ox+48,y+8)+L(ox+35,y+12,ox+45,y+12)+L(ox+38,y+16,ox+42,y+16)}
  return r+T(ox+100,oy+140,note,'tacc','middle')};
 let b=P(0,0,'DC, one wire earthed',[{y:50,t:'+V_m'},{y:90,t:'0',e:1}],'between wires: V_m',90)
 +P(204,0,'DC, mid-point earthed',[{y:50,t:'+V_m'},{y:90,t:'−V_m'}],'between wires: 2V_m','mid')
 +P(408,0,'1-φ AC, one wire earthed',[{y:50,t:'V_m'},{y:90,t:'0',e:1}],'between wires: V_m',90)
 +P(0,160,'1-φ AC, mid-point earthed',[{y:50,t:'V_m'},{y:90,t:'V_m'}],'between wires: 2V_m','mid')
 +P(204,160,'3-φ AC, 3-wire',[{y:44,t:'V_m'},{y:70,t:'V_m'},{y:96,t:'V_m'}],'between wires: √3 V_m')
 +P(408,160,'3-φ AC, 4-wire',[{y:40,t:'V_m'},{y:62,t:'V_m'},{y:84,t:'V_m'},{y:106,t:'0',e:1}],'neutral: half-area wire',106);
 return svg(612,342,b+T(306,334,'V_m = peak voltage of a live wire to earth. For AC the rms value is V_m/√2.','','middle'))})();
