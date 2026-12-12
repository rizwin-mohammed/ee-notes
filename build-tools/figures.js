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
