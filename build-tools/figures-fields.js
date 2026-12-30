// extra figures for the electromagnetics chapter
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" fill="none" stroke="currentColor" stroke-width="1.6" role="img">${b.replace(/<text /g,'<text stroke="none" ')}</svg>`;
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const L=(a,b,c,d,x='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${x}/>`;
const dash='stroke-dasharray="5 4"';
const arr=(a,b,c,d,cls='')=>L(a,b,c,d,`class="${cls}"`)+`<path d="M-8 -4.5L0 0L-8 4.5" transform="translate(${c} ${d}) rotate(${Math.atan2(d-b,c-a)*180/Math.PI})" class="${cls}"/>`;
const circ=(x,y,r,c='')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const path=(pts,c='')=>`<path d="${pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')}" class="${c}"/>`;
const rc=(x,y,w,h,c='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"/>`;
// potential and field of a uniformly charged sphere
exports.sphereE=(()=>{const a=1,N=200,pts=[];for(let i=0;i<=N;i++){const r=i/N*4;pts.push([50+r*100,170-(r<=a?r:1/(r*r))*110])}
 let b=arr(50,170,520,170)+arr(50,170,50,20)+T(525,175,'r','','start')+T(60,22,'E','','start')+path(pts,'acc')+L(150,170,150,60,dash)+T(150,188,'a')+T(160,48,'E = ρr/3ε inside','tacc','start')+T(260,100,'E = Q/4πεr² outside','tred','start');
 return svg(560,200,b)})();
// parallel plates for the capacitance recipe
exports.capplates=(()=>{let b=rc(120,40,300,10)+rc(120,130,300,10)+T(95,50,'+Q')+T(95,140,'−Q');for(let x=160;x<=380;x+=55)b+=arr(x,52,x,128,'acc');b+=T(280,35,'plate area A','','middle')+arr(440,52,440,128,'red')+T(480,95,'d','tred')+T(300,115,'E = σ/ε uniform','tacc');return svg(560,170,b)})();
// concentric spheres cross-section
exports.concsph=(()=>{let b=circ(280,100,80)+circ(280,100,35)+T(280,105,'+Q')+arr(280,100,280+80*.7,100-80*.7,'red')+T(350,58,'b','tred')+arr(280,100,280-35*.7,100+35*.7,'acc')+T(250,125,'a','tacc')+T(280,200,'field exists only in the shell a < r < b','',"middle");return svg(560,215,b)})();
// iron core with air gap
exports.magcore=(()=>{let b=rc(120,30,260,150)+rc(170,70,160,70)+rc(370,95,10,20,'')+T(250,105,'flux Φ','tacc')+path([[200,105],[200,50],[300,50],[300,160],[200,160],[200,105]],'acc')+T(430,100,'air gap l_g','tred','start')+T(60,100,'N turns')+T(250,200,'iron path l_i, area A, permeability μ','');return svg(560,215,b)})();
// capacitor charging: displacement current
exports.dispcur=(()=>{let b=L(60,60,220,60)+L(220,60,220,95)+L(220,125,220,160)+L(60,160,220,160)+L(60,60,60,160)+rc(190,95,60,0)+L(190,95,250,95)+L(190,125,250,125)+arr(100,50,160,50,'acc')+T(130,40,'I conduction','tacc')+arr(240,98,240,122,'red')+T(330,115,'∂D/∂t between the plates','tred','start')+T(330,70,'same current continues as','','start')+T(330,88,'displacement current','','start');return svg(560,190,b)})();
// plane wave: E and H orthogonal
exports.planewave=(()=>{let e=[],h=[];for(let i=0;i<=200;i++){const z=i/200*4*Math.PI;e.push([60+z*35,90-45*Math.sin(z)]);h.push([60+z*35,90+0*z+ -20*Math.sin(z)*0])}
 let b=arr(60,90,520,90)+T(525,95,'z','','start')+path(e,'acc')+T(100,35,'E (in the xz plane)','tacc','start')+L(60,90,140,130,'')+arr(60,90,140,130,'red')+T(150,138,'H (in the yz plane, ⊥ E)','tred','start')+T(300,190,'E × H points along +z, E/H = η = √(μ/ε)','');return svg(560,205,b)})();
// transmission line section
exports.linesec=(()=>{let b=L(40,60,120,60)+rc(120,45,60,30)+T(150,64,'RΔz')+L(180,60,260,60)+rc(260,45,60,30)+T(290,64,'LΔz')+L(320,60,400,60)+L(400,60,400,95)+rc(385,95,30,50)+T(450,125,'GΔz','','start')+L(340,60,340,95)+L(325,95,355,95)+L(325,103,355,103)+L(340,103,340,145)+T(375,100,'CΔz','','start')+L(40,145,400,145)+T(45,50,'V(z)','','start')+T(395,50,"V(z+Δz)",'','end')+T(220,190,'one section of length Δz: series R, L and shunt G, C','');return svg(560,205,b)})();
// drift of carriers in a conductor
exports.drift=(()=>{let b=`<rect x="80" y="50" width="380" height="80"/>`+arr(100,160,440,160,'acc')+T(270,185,'applied field E','tacc')+T(520,100,'J','tred');for(let i=0;i<7;i++){const x=120+i*50,y=70+(i%3)*20;b+=circ(x,y,5,'red')+arr(x,y,x-22,y,'red')}b+=arr(470,90,520,90,'red')+T(270,40,'electrons drift against E, with average speed v_d = μE','');return svg(560,200,b)})();
// driven earth pipe
exports.earthpipe=(()=>{let b=L(20,60,540,60)+rc(260,60,16,120)+T(300,130,'pipe, length l','','start')+T(300,150,'diameter d','','start')+`<path d="M200 60 Q268 220 336 60" class="acc" stroke-dasharray="5 4"/>`+T(100,95,'current spreads out','tacc')+T(100,115,'through the soil ρ_s','tacc')+arr(268,50,268,62,'red')+T(268,40,'I','tred')+T(540,52,'ground level','','end');return svg(560,215,b)})();
// communication figures
exports.amwave=(()=>{const N=500,c=[],u=[],l=[];for(let i=0;i<=N;i++){const t=i/N*2*Math.PI*2,x=40+i;c.push([x,100-(1+.6*Math.cos(t))*40*Math.cos(t*12)]);u.push([x,100-(1+.6*Math.cos(t))*40]);l.push([x,100+(1+.6*Math.cos(t))*40])}
 return svg(560,200,arr(40,100,545,100)+path(c,'acc')+path(u,'red')+path(l,'red')+T(300,190,'carrier with envelope A_c(1 + m cos ω_m t); here m = 0.6','')+T(540,92,'t','','end'))})();
exports.pcmstair=(()=>{const N=300,s=[],q=[];for(let i=0;i<=N;i++){const x=i/N,y=Math.sin(x*2*Math.PI);s.push([40+x*480,100-y*70]);q.push([40+x*480,100-Math.round(y*3.5)/3.5*70])}
 return svg(560,210,arr(40,100,545,100)+arr(40,190,40,10)+path(s,'acc')+path(q,'red')+T(300,205,'sampled and quantised: error lies within ±Δ/2, Δ = 2Vm/2ⁿ','')+T(300,18,'smooth signal (blue) and its n-bit quantised version (red)',''))})();
exports.noisechain=(()=>{let b='';const xs=[40,230,420];xs.forEach((x,i)=>{b+=rc(x,50,110,60)+T(x+55,75,`Stage ${i+1}`)+T(x+55,95,`G${i+1}, F${i+1}`,'tacc');if(i<2)b+=arr(x+110,80,xs[i+1],80,'acc')});
 b+=arr(10,80,40,80,'acc')+arr(530,80,560,80,'acc')+T(300,160,'F = F1 + (F2−1)/G1 + (F3−1)/(G1G2): later stages count less','');return svg(570,190,b)})();
// lap and wave coil connections to commutator segments
exports.lapwave_coil=(()=>{let b='';
 const seg=(x0,n,hi)=>{let r='';for(let i=0;i<n;i++){r+=rc(x0+i*34,150,34,26,hi.includes(i)?'acc':'')+T(x0+i*34+17,168,String(i+1))}return r};
 b+=T(140,18,'Lap: ends to adjacent segments','tacc')+T(420,18,'Wave: ends about 2 pole pitches apart','tred');
 // left coil
 b+=rc(40,40,22,60)+rc(190,40,22,60)+T(51,34,'top')+T(201,34,'bottom')+L(51,100,51,128)+L(201,100,201,128)+L(51,128,57,150)+L(201,128,91,150)+L(51,100,201,100,'class="acc"') ;
 b+=seg(40,6,[0,2]);
 b+=T(130,208,'y_c = +1 (one segment)','');
 // right coil
 b+=rc(330,40,22,60)+rc(470,40,22,60)+L(341,100,341,128)+L(481,100,481,128)+L(341,128,347,150)+L(481,128,499,150)+L(341,100,481,100,'class="red"');
 b+=seg(330,6,[0,5])+T(480,208,'y_c = (C ± 1)/(P/2)','')+T(300,208,'','');
 return svg(570,225,b)})();
// current paths: lap (A=P) and wave (A=2), 4-pole machine
exports.lapwave_paths=(()=>{let b='';
 const ring=(cx,cy,br,lab,col)=>{let r=circ(cx,cy,60);
  br.forEach(([ang,sg])=>{const x=cx+Math.cos(ang)*60,y=cy+Math.sin(ang)*60,x2=cx+Math.cos(ang)*84,y2=cy+Math.sin(ang)*84;r+=L(x,y,x2,y2,'class="'+col+'"')+T(cx+Math.cos(ang)*98,cy+Math.sin(ang)*98+4,sg,col==='red'?'tred':'tacc')});
  return r+T(cx,cy+4,lab)};
 const q=Math.PI/2;
 b+=ring(150,110,[[0,'+'],[q,'−'],[2*q,'+'],[3*q,'−']],'A = P = 4','acc');
 b+=ring(410,110,[[q/2+q*0,'+'],[q/2+2*q,'−']],'A = 2','red');
 b+=T(150,220,'Lap: 4 brushes, 4 paths in parallel','')+T(410,220,'Wave: 2 brushes, 2 paths in parallel','');
 return svg(570,235,b)})();
