// transformer and machine figures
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

const D=Math.PI/180,sinf=x=>Math.sin(x*D);
const panel=(x0,y0,w,h,xa,xb,ya,yb,title)=>{const p=P(x0,y0,w,h,xa,xb,ya,yb);return {p,pre:T(x0,y0-8,title,'tacc','start')+p.axes('','')+L(p.X(xa),p.Y(0),p.X(xb),p.Y(0),'stroke-opacity=".35"')}};
const pa=(cx,cy,len,ang,cls,lab,la='start',dx=6,dy=-6)=>{const x=cx+len*Math.cos(ang*D),y=cy-len*Math.sin(ang*D);return arr(cx,cy,x,y,cls)+(lab?T(x+dx,y+dy,lab,cls=='red'?'tred':cls=='acc'?'tacc':'',la):'')};
exports.tr_ideal=(()=>{let b=rect(180,40,200,170,'','',0)+rect(230,80,100,90,'','',0);
 // coils
 for(let i=0;i<6;i++){b+=L(170,60+i*22,190,60+i*22+10)+L(370,60+i*22,390,60+i*22+10)}
 b+=arr(280,60,330,60,'acc')+arr(330,190,280,190,'acc')+T(280,52,'common flux Φ','tacc','middle')
  +T(120,50,'N₁ turns','','middle')+T(440,50,'N₂ turns','','middle')+T(100,130,'V₁, E₁','tacc','middle')+T(460,130,'V₂, E₂','tacc','middle')
  +arr(120,170,160,170,'red')+T(115,190,'I₁','tred','end')+arr(400,170,440,170,'red')+T(445,190,'I₂','tred','start')
  +T(30,240,'E₁ = 4.44 f Φm N₁,  E₂ = 4.44 f Φm N₂','tred','start')+T(30,262,'E₁/E₂ = N₁/N₂ = a;  N₁I₁ = N₂I₂ (ideal, magnetising current neglected)','tred','start')
  +T(30,284,'Same flux links both coils, so volts per turn E/N is the same in each.','','start');
 return svg(560,300,b)})();
exports.tr_phasor=(()=>{const ox=60,oy=110;const pt=(x0,y0,len,ang)=>[x0+len*Math.cos(ang*D),y0-len*Math.sin(ang*D)];
 const phi=37;let b='';const V=[ox+200,oy];
 b+=arr(ox,oy,V[0],V[1],'acc')+T(V[0]-4,oy+18,'V₂′','tacc','end');
 const I=pt(ox,oy,85,-phi);b+=arr(ox,oy,I[0],I[1],'red')+T(I[0]+6,I[1]+12,'I₂′','tred','start');
 const R=pt(V[0],V[1],26,-phi);b+=arr(V[0],V[1],R[0],R[1],'red')+T(R[0]+8,R[1]+14,'I₂′R₂′','tred','start');
 const X=pt(R[0],R[1],50,90-phi);b+=arr(R[0],R[1],X[0],X[1],'red')+T(X[0]+8,X[1]+4,'I₂′X₂′','tred','start');
 b+=arr(ox,oy,X[0],X[1],'acc')+T(X[0]-6,X[1]-8,'E₁ = E₂′','tacc','end');
 const ea=Math.atan2(oy-X[1],X[0]-ox)/D;const F=pt(ox,oy,90,ea-90);b+=arr(ox,oy,F[0],F[1],'')+T(F[0]+6,F[1]+4,'Φ','','start');
 const I0=pt(ox,oy,55,ea-90+14);b+=arr(ox,oy,I0[0],I0[1],'red')+T(I0[0]-8,I0[1]+14,'I₀','tred','end');
 b+=T(440,24,'Lagging load, cos φ₂ lagging','tacc','start')+T(440,60,'E₁ = V₂′ + I₂′(R₂′ + jX₂′)','','start')+T(440,82,'Φ lags E₁ by 90°','','start')+T(440,104,'I₀ leads Φ slightly (core loss)','','start')+T(440,126,'I₁ = I₀ + I₂′','','start')+T(440,148,'V₁ = E₁ + I₁(R₁ + jX₁)','','start');
 return svg(760,250,b)})();
exports.tr_eff=(()=>{const Pi=1,Pc=1.5,S=100;let b='';
 let a=panel(60,40,260,150,0,1.6,0,3.8,'(a) Losses against loading factor x'),p=a.p;
 b+=a.pre+p.curve(x=>Pi+0*x,'acc',0,1.6)+p.curve(x=>Pc*x*x,'red',0,1.6)+p.curve(x=>Pi+Pc*x*x,'','0'==1?0:0,1.6).replace('<path','<path stroke-opacity=".5"')
  +L(p.X(.8165),p.Y(0),p.X(.8165),p.Y(1),dash)+dot(p.X(.8165),p.Y(1))+T(p.X(.8165),p.Y(0)+16,'x = √(Pᵢ/P_cu)','','middle')
  +T(p.X(1.62),p.Y(Pi),'Pᵢ (constant)','tacc','start')+T(p.X(1.0),p.Y(Pc)-8,'x²P_cu','tred','start');
 const q=panel(480,40,260,150,0,1.6,.9,1,'(b) Efficiency against x'),r=q.p;
 const eta=(x,pf)=>x*S*pf/(x*S*pf+Pi+Pc*x*x);
 b+=T(60,236,'Maximum efficiency when the variable (copper) loss equals the constant (iron) loss: x²P_cu = Pᵢ','tred','start');
 b+=q.pre+r.curve(x=>eta(x,1),'red',.02,1.6)+r.curve(x=>eta(x,.8),'acc',.02,1.6)+T(r.X(.1),r.Y(.985),'upf','tred','start')+T(r.X(.1),r.Y(.955),'0.8 pf','tacc','start')+L(r.X(.8165),r.Y(.9),r.X(.8165),r.Y(eta(.8165,1)),dash);
 b+=T(60,258,'Example: 100 kVA, Pᵢ = 1 kW, P_cu(fl) = 1.5 kW gives x = 0.816 and η_max (upf) = 97.6 %','','start');
 return svg(900,280,b)})();
exports.tr_auto=(()=>{let b;
 b='<g transform="translate(170 0)">'+L(100,50,100,210)+rect(80,50,40,160,'','',.04)+L(100,50,260,50)+L(100,210,260,210)+L(100,150,220,150)+dot(100,150)+dot(100,50)+dot(100,210)+dot(220,150)
 +arr(130,50,200,50,'red')+T(165,40,'I_H','tred','middle')+arr(230,150,300,150,'red')+T(300,140,'I_L','tred','start')+arr(140,170,140,190,'acc')
 +T(60,100,'series (N_H−N_L)','tacc','end')+T(60,185,'common N_L','tacc','end')+T(440,60,'V_H','','start')+T(300,200,'V_L','','start')
 +T(380,70,'I_common = I_L − I_H','','start')+T(380,98,'a = V_H / V_L = N_H / N_L','tred','start')+T(380,126,'I_L = a I_H','','start')+T(380,154,'S_auto = V_H I_H = V_L I_L','','start')
 +T(380,182,'conductive part: S/a   inductive: S(1 − 1/a)','tred','start')+'</g>';
 return svg(860,230,b)})();
exports.tr_clock=(()=>{const mk=(cx,cy,hv,lv,t)=>{let b=circ(cx,cy,70,'')+T(cx,cy-104,t,'tacc','middle');
 for(let h=1;h<=12;h++){const a=(90-30*h)*D;b+=L(cx+62*Math.cos(a),cy-62*Math.sin(a),cx+70*Math.cos(a),cy-70*Math.sin(a))+T(cx+82*Math.cos(a),cy-82*Math.sin(a)+4,String(h),'','middle')}
 const hand=(ang,len,cls)=>arr(cx,cy,cx+len*Math.cos((90-ang)*D),cy-len*Math.sin((90-ang)*D),cls);
 return b+hand(hv,56,'acc')+hand(lv,40,'red')};
 let b=mk(130,140,0,30,'Yd1: LV lags HV by 30°')+mk(430,140,0,-30,'Yd11: LV leads HV by 30°')+mk(730,140,0,180,'Yy6: 180°')
 +T(30,256,'blue (long hand): HV line voltage at 12;  red (short hand): LV line voltage.  Hour number = lag in units of 30°.','','start')
 +T(30,278,'Yd1, Dy1: LV lags (1 o’clock);  Yd11, Dy11: LV leads (11 o’clock);  Yy0, Dd0: same phase;  Yy6, Dd6: opposite.','','start');
 return svg(900,300,b)})();
exports.tr_scott=(()=>{const cx=200,cy=150;let b=arr(cx-100,cy,cx+100,cy,'acc')+T(cx+104,cy+4,'main: V_BC','tacc','start')+dot(cx,cy)+T(cx-10,cy+34,'D (midpoint of BC)','','middle')
 +arr(cx,cy,cx,cy-87,'red')+T(cx+14,cy-70,'teaser: V_AD = 0.866 V_BC','tred','start')
 +T(cx-100,cy+18,'B','','middle')+T(cx+100,cy+18,'C','','middle')+T(cx-12,cy-92,'A','','middle')
 +T(30,230,'D is the centre of BC, so V_AD (altitude of the equilateral triangle) = (√3/2) V_BC and is at 90° to V_BC.','','start')
 +T(30,252,'Teaser tapped at 0.866 N: equal 2-phase voltages in quadrature from a 3-phase supply.','','start');
 return svg(760,270,b)})();
exports.tr_inrush=(()=>{let b='';let a=panel(60,40,460,110,0,720,-1.2,2.2,'(a) Flux when switched on at voltage zero (α = 0)'),p=a.p;
 b+=a.pre+p.curve(x=>1-Math.cos(x*D),'acc',0,720)+L(p.X(0),p.Y(1),p.X(720),p.Y(1),dash)+L(p.X(0),p.Y(2),p.X(720),p.Y(2),dash)+T(p.X(724),p.Y(2)+4,'2Φm','','start')+T(p.X(724),p.Y(1)+4,'Φm','','start');
 const q=panel(60,200,460,100,0,720,-.1,1.2,'(b) Magnetising current: sharp peaks only where the core saturates'),r=q.p;
 b+=q.pre+r.curve(x=>{const f=1-Math.cos(x*D);return f>1.4?Math.min(1.15,Math.pow((f-1.4)/.6,2)*1.15):.02*f},'red',0,720)
  +T(560,70,'Flux must change by 2Φm in half a cycle,','','start')+T(560,92,'so a core run at Φm saturates and draws','','start')+T(560,114,'many times rated current for a few cycles.','','start')+T(560,150,'α = 90° (switch at voltage peak): no','tred','start')+T(560,172,'offset, no inrush.','tred','start');
 return svg(900,330,b)})();
exports.tr_third=(()=>{let b='';const a=panel(60,40,420,150,0,360,-1.2,1.2,'Sinusoidal flux needs a peaky magnetising current (saturation)'),p=a.p;
 b+=a.pre+p.curve(x=>sinf(x),'acc',0,360)+p.curve(x=>Math.sign(sinf(x))*Math.pow(Math.abs(sinf(x)),3)*1.0,'red',0,360)
  +T(500,70,'blue: flux Φ (sinusoidal, so E is sinusoidal)','tacc','start')+T(500,96,'red: magnetising current (peaky)','tred','start')+T(500,130,'peaky = fundamental + strong 3rd harmonic','','start')
  +T(500,156,'If the 3rd harmonic cannot flow (isolated star),','','start')+T(500,178,'flux becomes flat-topped and E peaky.','','start');
 return svg(900,230,b)})();
exports.tr_par=(()=>{let b=L(40,60,160,60)+L(40,160,160,160)+L(160,60,160,80)+rect(130,80,60,40,'Z_A')+L(160,120,160,160);
 b=L(40,50,260,50)+L(40,170,260,170)+L(110,50,110,70)+rect(90,70,40,40,'Z_A')+L(110,110,110,170)+L(190,50,190,70)+rect(170,70,40,40,'Z_B')+L(190,110,190,170)+L(260,50,260,80)+rect(240,80,40,50,'Load')+L(260,130,260,170)+dot(110,50)+dot(190,50)
 +arr(60,50,90,50,'red')+T(60,40,'I_L','tred','middle')+T(104,100,'I_A','tred','end')+T(184,100,'I_B','tred','end')
 +T(320,70,'I_A = I_L Z_B / (Z_A + Z_B)','tred','start')+T(320,96,'I_B = I_L Z_A / (Z_A + Z_B)','tred','start')+T(320,130,'Loading ∝ 1/Z (per-unit, own rating):','','start')+T(320,152,'the lowest-Z unit reaches full load first.','','start');
 return svg(660,200,b)})();

// ---- induction machine figures
exports.im_rotfield=(()=>{let b='';const th=[0,60,120,240];
 th.forEach((t,k)=>{const cx=90+k*220,cy=120;b+=circ(cx,cy,60,'')+T(cx,cy-76,'ωt = '+t+'°','tacc','middle');
  [[0,'a'],[120,'b'],[240,'c']].forEach(([a,n])=>{b+=L(cx,cy,cx+60*Math.cos(a*D),cy-60*Math.sin(a*D),'stroke-opacity=".35"')+T(cx+74*Math.cos(a*D),cy-74*Math.sin(a*D)+4,n,'','middle')});
  const R=52;b+=arr(cx,cy,cx+R*Math.cos(t*D),cy-R*Math.sin(t*D),'red')});
 b+=T(30,222,'ia = Im cos ωt, ib = Im cos(ωt − 120°), ic = Im cos(ωt − 240°). Add space vectors ia, ib, ic along axes a, b, c.','','start')
  +T(30,244,'The resultant has constant magnitude 3Im/2 and its angle equals ωt: a field rotating at ω.','tred','start');
 return svg(900,262,b)})();
exports.im_circuit=(()=>{let b=L(30,60,80,60)+rect(80,44,50,32,'R₁')+rect(140,44,50,32,'X₁')+L(130,60,140,60)+L(190,60,230,60)+dot(230,60)
 +L(230,60,230,80)+rect(212,80,36,36,'R_c')+L(230,116,230,170)+L(230,60,290,60)+L(290,60,290,80)+rect(272,80,36,36,'X_m')+L(290,116,290,170)+dot(290,60)
 +L(290,60,330,60)+rect(330,44,50,32,'X₂′')+L(380,60,420,60)+rect(420,44,56,32,'R₂′')+L(476,60,520,60)+rect(520,44,76,32,'R₂′(1−s)/s')+L(596,60,620,60)+L(620,60,620,170)
 +L(30,170,620,170)+L(30,60,30,170)+T(30,50,'V₁','tacc','start')
 +T(30,205,'R₂′/s = R₂′ + R₂′(1−s)/s: the first part is the rotor copper loss, the second stands for the mechanical load.','tacc','start')+T(30,228,'Mechanical power P_d = 3 I₂′² R₂′ (1−s)/s','tred','start');
 return svg(680,245,b)})();
exports.im_power=(()=>{const bx=(x,y,w,h,t,c)=>rect(x,y,w,h,'','',c||0)+T(x+w/2,y+h/2+5,t,'','middle');
 let b=bx(20,60,110,50,'P_in (stator)')+arr(130,85,170,85,'acc')+bx(170,60,110,50,'P_g (air gap)')+arr(280,85,320,85,'acc')+bx(320,60,110,50,'P_d = (1−s)P_g')+arr(430,85,470,85,'acc')+bx(470,60,110,50,'P_out (shaft)')
 +arr(75,110,75,160,'red')+T(75,176,'stator Cu + core','tred','middle')+arr(375,110,375,160,'red')+T(375,176,'rotor Cu = s P_g','tred','middle')+arr(525,110,525,160,'red')+T(525,176,'friction + windage','tred','middle')
 +T(30,214,'P_g : P_cu(rotor) : P_d = 1 : s : (1 − s)      T = P_g / ω_s = P_d / ω_m','tacc','start');
 return svg(620,240,b)})();
exports.im_torque=(()=>{const p=P(60,30,440,200,0,1,0,1.15);const Tm=1;
 const f=sm=>s=>2*Tm/(s/sm+sm/s);
 let b=p.axes('slip s  (1 = standstill, 0 = synchronous speed)','T / T_max')+p.curve(f(.2),'red',.001,1)+p.curve(f(.5),'acc',.001,1)+p.curve(f(1),'',.001,1)
  +T(p.X(.2),p.Y(1)-8,'R₂ small','tred','middle')+T(p.X(.5),p.Y(1)-8,'R₂ larger','tacc','middle')+T(p.X(.98),p.Y(f(1)(1))-8,'R₂′ = X₂′ : T_st = T_max','','end')
  +L(p.X(.2),p.Y(0),p.X(.2),p.Y(1),dash)+T(p.X(.2),p.Y(0)+18,'s_m = R₂′/X₂′','','middle')+T(p.X(.08),p.Y(.12),'stable','tacc','middle')+T(p.X(.62),p.Y(.12),'unstable (for a constant-torque load)','','middle')
  +T(520,70,'Maximum torque does not depend on R₂;','','start')+T(520,92,'the slip at which it occurs does.','','start')+T(520,128,'T = 2T_max / (s/s_m + s_m/s)','tred','start')+T(520,150,'T_max = 3V₁² / (2ω_s X₂′)','tred','start');
 return svg(900,275,b)})();
exports.im_vf=(()=>{const p=P(60,30,440,200,0,1.1,0,1.2);
 const T_=(fr)=>n=>{const s=(fr-n)/fr,sm=.12/fr;return (s<=0||s>1.6)?0:2/(s/sm+sm/s)};
 let b=p.axes('speed N / N_s(50 Hz)','T / T_max')+p.curve(T_(1),'red',0,1)+p.curve(T_(.75),'acc',0,.75)+p.curve(T_(.5),'',0,.5)+L(p.X(0),p.Y(1),p.X(1.1),p.Y(1),dash)
  +T(520,70,'Constant V/f (below base speed):','','start')+T(520,92,'flux constant, T_max constant,','','start')+T(520,114,'curve shifts left, parallel.','','start')
  +T(520,150,'Above base speed V cannot rise:','tred','start')+T(520,172,'flux falls, T_max ∝ 1/f²','tred','start');
 return svg(900,275,b)})();
exports.im_ddf=(()=>{const p=P(60,30,440,200,0,2,-1.1,1.1);const Tf=s=>2/(s/.3+.3/s);
 let b=p.axes('s','T')+L(p.X(0),p.Y(0),p.X(2),p.Y(0),'stroke-opacity=".4"')
  +p.curve(s=>s<=.002?0:Tf(s),'acc',.002,2)+p.curve(s=>(2-s)<=.002?0:-Tf(2-s),'',.002,2)+p.curve(s=>(s<.002||2-s<.002)?0:Tf(s)-Tf(2-s),'red',.002,1.998)
  +dot(p.X(1),p.Y(0))+T(p.X(1),p.Y(0)+18,'s = 1: T_f = T_b, net T = 0','','middle')
  +T(520,70,'blue: forward field torque T_f','tacc','start')+T(520,92,'black: backward field torque T_b','','start')+T(520,114,'red: net torque T = T_f − T_b','tred','start')+T(520,150,'zero at standstill: no self-start;','','start')+T(520,172,'given a push, it runs in either direction.','','start');
 return svg(900,275,b)})();
exports.im_capstart=(()=>{const cx=100,cy=130;let b=arr(cx,cy,cx+150,cy,'acc')+T(cx+154,cy+4,'V','tacc','start')
 +arr(cx,cy,cx+Math.cos(-50*D)*110,cy-Math.sin(-50*D)*110,'red')+T(cx+Math.cos(-50*D)*110+6,cy+Math.sin(50*D)*110+14,'I_m','tred','start')
 +arr(cx,cy,cx+Math.cos(40*D)*110,cy-Math.sin(40*D)*110,'red')+T(cx+Math.cos(40*D)*110+6,cy-Math.sin(40*D)*110-4,'I_a','tred','start')
 +T(400,60,'Torque ∝ I_m I_a sin(angle between them)','','start')+T(400,86,'Maximum when I_m ⟂ I_a (90° apart)','tred','start')+T(400,112,'capacitor start: starting torque 3–4.5 T_fl','','start')+T(400,138,'split-phase: angle only 30–45°, T_st ≈ 1.5 T_fl','','start');
 return svg(800,200,b)})();

// ---- synchronous machine figures
exports.sy_pitch=(()=>{let b='<g transform="translate(60 0)">'+circ(110,100,70,'')+L(110,30,110,170,'stroke-opacity=".3"')+L(40,100,180,100,'stroke-opacity=".3"');
 const a=150*D;b+=circ(110+70*Math.sin(0),100-70,5,'')+circ(110+70*Math.sin(a),100-70*Math.cos(a),5,'')+T(110,20,'coil side 1','','middle')+T(110+70*Math.sin(a)+10,100-70*Math.cos(a)+16,'coil side 2 (150°)','','start')+L(110,30,110+70*Math.sin(a),100-70*Math.cos(a),dash)+T(110,200,'coil span 150°: short by γ = 30°','tacc','middle');
 const cx=360,cy=110;b+=arr(cx,cy,cx+120,cy,'acc')+T(cx+60,cy-8,'E₁','tacc','middle')+arr(cx,cy,cx+120*Math.cos(-30*D),cy-120*Math.sin(-30*D),'red')+T(cx+130*Math.cos(-30*D),cy+68,'E₂','tred','start')
  +L(cx+120,cy,cx+120+120*Math.cos(-30*D),cy-120*Math.sin(-30*D),dash)+arr(cx,cy,cx+120+120*Math.cos(-30*D),cy-120*Math.sin(-30*D),'')+T(cx+120+120*Math.cos(-30*D)+6,cy+40,'E₁ + E₂','','start')
  +'</g>'+T(60,240,'E_coil = 2E cos(γ/2),   K_c = 2E cos(γ/2) / 2E = cos(γ/2)','tred','start');
 return svg(860,258,b)})();
exports.sy_dist=(()=>{const m=4,g=20;let b='';let x=60,y=150;const pts=[[x,y]];
 for(let k=0;k<m;k++){const a=(90-g*(k-(m-1)/2))*D*0;}
 const R=130;const cx=260,cy=190;b+=circ(cx,cy,R,'')+T(cx,cy+R+20,'sum = 2R sin(mγ/2);  each coil = 2R sin(γ/2)','tred','middle')+T(cx,cy+R+42,'K_d = sin(mγ/2) / (m sin(γ/2))','tred','middle');
 for(let k=0;k<m;k++){const a0=(90+g*m/2-g*k)*D,a1=(90+g*m/2-g*(k+1))*D;b+=arr(cx+R*Math.cos(a0),cy-R*Math.sin(a0),cx+R*Math.cos(a1),cy-R*Math.sin(a1),'acc')}
 const a0=(90+g*m/2)*D,a1=(90-g*m/2)*D;b+=arr(cx+R*Math.cos(a0),cy-R*Math.sin(a0),cx+R*Math.cos(a1),cy-R*Math.sin(a1),'red')+T(cx,cy-R*Math.sin(a0)+22,'phasor sum','tred','middle')+T(cx,cy-30,'m coils, each γ apart (blue)','tacc','middle');
 return svg(520,390,b)})();
exports.sy_phasor=(()=>{let b='';const pan=(ox,oy,phi,title,sgn)=>{const V=110,I=60;let s=T(ox+60,oy-110,title,'tacc','middle');
  s+=arr(ox,oy,ox+V,oy,'acc')+T(ox+V+4,oy+16,'V','tacc','start');
  const ia=-sgn*phi; const ix=ox+I*Math.cos(ia*D),iy=oy-I*Math.sin(ia*D);s+=arr(ox,oy,ix,iy,'red')+T(ix+6,iy+(sgn>0?14:-6),'I','tred','start');
  // Ef = V + jXs I  ; compute with Xs
  const Xs=.8*60/60*0+1.1; const vx=V,vy=0;const jx=-Math.sin(ia*D)*I*Xs*1.0,jy=Math.cos(ia*D)*I*Xs*1.0; // j*I rotates +90 : (-Iy, Ix) in math coords
  const ex=ox+vx+(-(Math.sin(ia*D)*I))*Xs*1.0*1.0+0,ey=oy-(Math.cos(ia*D)*I*Xs);
  s+=arr(ox+V,oy,ex,ey,'red')+T((ox+V+ex)/2+8,(oy+ey)/2,'jIXs','tred','start')+arr(ox,oy,ex,ey,'acc')+T(ex-6,ey-8,'E_f','tacc','end');
  return s};
 b+=pan(40,150,37,'lagging (over-excited)',1)+pan(300,150,0.0001,'unity pf',1)+pan(560,150,37,'leading (under-excited)',-1);
 b+=T(30,250,'Generator: E_f = V + I(R_a + jX_s).','','start')+T(30,272,'Lagging load needs E_f larger than V (positive regulation); leading load can give E_f < V.','','start');
 return svg(820,290,b)})();
exports.sy_power=(()=>{const p=P(60,30,420,200,0,180,-.9,1.7);const Xd=1,Xq=.6,Ef=1.5,V=1;
 const ex=x=>V*Ef/Xd*sinf(x),rel=x=>V*V/2*(1/Xq-1/Xd)*sinf(2*x);
 let b=p.axes('δ (deg)','P (pu)')+L(p.X(0),p.Y(0),p.X(180),p.Y(0),'stroke-opacity=".4"')+p.curve(ex,'acc',0,180)+p.curve(rel,'',0,180)+p.curve(x=>ex(x)+rel(x),'red',0,180)+p.curve(x=>V*Ef/Xd*sinf(x),'acc',0,0)
  +T(p.X(95),p.Y(1.58)-6,'salient: total','tred','start')+T(p.X(100),p.Y(1.05)+14,'excitation power','tacc','start')+T(p.X(120),p.Y(.6),'reluctance power','','start')
  +T(500,70,'P = (V E_f / X_d) sin δ + (V²/2)(1/X_q − 1/X_d) sin 2δ','tred','start')+T(500,96,'Round rotor: X_d = X_q → only the first term; P_max at 90°.','','start')+T(500,122,'Salient pole: maximum before 90°;','','start')+T(500,144,'the reluctance term exists even with E_f = 0.','','start')
  +T(500,176,'Stability: dP/dδ > 0 (synchronising power).','tacc','start');
 return svg(1040,265,b)})();
exports.sy_vcurve=(()=>{const p=P(60,30,400,200,0,10,0,10);
 let b=p.axes('field current I_f','armature current I_a')+p.curve(x=>3+.45*(x-5)**2,'red',1,9)+p.curve(x=>5+.5*(x-5.3)**2,'acc',1,9.5)+p.curve(x=>7+.4*(x-5.6)**2,'',1,9.5)
  +L(p.X(5),p.Y(10),p.X(5.9),p.Y(2.5),dash)+T(p.X(5.2),p.Y(10.5),'unity pf locus','','middle')+T(p.X(.3),p.Y(.8),'lagging (under-excited)','','start')+T(p.X(9.9),p.Y(.8),'leading (over-excited)','','end')
  +T(480,70,'Motor, constant load, varying excitation:','','start')+T(480,96,'minimum I_a at unity pf;','','start')+T(480,118,'under-excited: lagging pf, over-excited: leading pf.','','start')+T(480,150,'Three curves = three loads.','tacc','start');
 return svg(900,265,b)})();

// ---- DC machine figures
exports.dc_ar=(()=>{const p=P(60,30,440,210,0,360,-1.5,1.5);const sg=x=>Math.sign(sinf(x));
 const main=x=>sg(x)*Math.min(1,1.8*Math.abs(sinf(x))),tri=x=>.55*(2/Math.PI)*Math.asin(Math.sin((x-90)*D)),res=x=>Math.max(-1.2,Math.min(1.2,main(x)+tri(x)));
 let b=p.axes('position round the air gap (electrical degrees)','B')+L(p.X(0),p.Y(0),p.X(360),p.Y(0),'stroke-opacity=".4"')+p.curve(main,'acc',0,360)+p.curve(tri,'',0,360)+p.curve(res,'red',0,360)
  +T(p.X(15),p.Y(1.12),'N pole','','start')+T(p.X(195),p.Y(-1.12)+14,'S pole','','start')
  +T(520,70,'blue: main field only: flat-topped','tacc','start')+T(520,94,'black: armature MMF alone: triangular,','','start')+T(520,114,'zero under the pole centre','','start')+T(520,144,'red: resultant, distorted and clipped','tred','start')+T(520,166,'by saturation: pole tip flux added at one tip','tred','start')+T(520,188,'is less than that removed at the other','tred','start')+T(520,218,'net flux falls; the neutral axis shifts','','start');
 return svg(900,265,b)})();
exports.dc_chars=(()=>{let b='';
 let a=panel(60,40,260,150,0,1.2,0,2.4,'(a) Speed against armature current');let p=a.p;
 b+=a.pre+p.curve(x=>1-.08*x,'acc',0,1.2)+p.curve(x=>.3+.7/(Math.max(x,.35)),'red',.35,1.2)+p.curve(x=>1.02-.05*x+.05*x*x,'',0,1.2)+T(p.X(1.22),p.Y(.9)-6,'shunt','tacc','start')+T(p.X(.45),p.Y(2.2),'series','tred','start')+T(p.X(1.22),p.Y(1.1)+10,'compound','','start');
 a=panel(480,40,260,150,0,1.2,0,2,'(b) Torque against armature current');p=a.p;
 b+=a.pre+p.curve(x=>x,'acc',0,1.2)+p.curve(x=>x*x,'red',0,1.2)+p.curve(x=>x*(.7+.3*x),'',0,1.2)+T(p.X(1.22),p.Y(1.0),'shunt ∝ Iₐ','tacc','start')+T(p.X(.5),p.Y(1.55),'series ∝ Iₐ² (unsaturated)','tred','start')+T(p.X(1.22),p.Y(1.35),'compound','','start')
  +T(60,230,'Shunt: speed almost constant (flux fixed): constant-speed drives.','','start')+T(60,250,'Series: speed ∝ 1/Iₐ, high starting torque: traction; never run unloaded.','','start')+T(60,270,'Compound: between the two; cumulative gives high starting torque with a limited no-load speed.','','start');
 return svg(900,290,b)})();
exports.dc_comm=(()=>{const p=P(60,30,440,200,0,1,-1.2,1.2);
 let b=p.axes('t / t_c','coil current / (I_a/A)')+L(p.X(0),p.Y(0),p.X(1),p.Y(0),'stroke-opacity=".4"')
  +p.curve(x=>1-2*x,'acc',0,1)+p.curve(x=>x<.5?1-2*x*1.2*(1-.5*x):-1+(1-x)*.9,'red',0,1).replace('<path','<path stroke-opacity="0"')
  +p.curve(x=>1-2*x+.5*Math.sin(Math.PI*x),'red',0,1)+p.curve(x=>1-2*x-.5*Math.sin(Math.PI*x),'',0,1)
  +T(520,70,'blue: linear commutation (ideal: no sparking)','tacc','start')+T(520,94,'red: under-commutation (reactance voltage','tred','start')+T(520,114,'delays the reversal: spark at the trailing edge)','tred','start')+T(520,144,'black: over-commutation (too strong an','','start')+T(520,164,'interpole: spark at the leading edge)','','start');
 return svg(900,265,b)})();
exports.dc_buildup=(()=>{const p=P(60,30,420,200,0,10,0,10);const f=x=>9*(1-Math.exp(-x/2))+.5*Math.min(1,x/.2);
 const ln=(m)=>L(p.X(0),p.Y(0),p.X(Math.min(10,10/m)),p.Y(Math.min(10,10*m)),'');
 let b=p.axes('field current I_f','E_a (V)')+p.curve(f,'red',0,10)+ln(1.5)+L(p.X(0),p.Y(0),p.X(10/4.5),p.Y(10),dash)+ln(6.5)
  +dot(p.X(5.6),p.Y(8.4))+T(p.X(5.8),p.Y(8.4)+22,'stable point','tred','start')+T(p.X(2.45),p.Y(9.6),'critical R_f','','start')+T(p.X(.65),p.Y(4.2),'R_f too high','','end')+T(p.X(10.1),p.Y(10*1.5/1.5*0+10*.15)+4,'R_f low: builds up','','start')
  +T(p.X(.4),p.Y(.4)-4,'residual EMF','tacc','start')
  +T(560,70,'Conditions for build-up:','tacc','start')+T(560,94,'1. residual magnetism present','','start')+T(560,114,'2. field MMF aids the residual flux','','start')+T(560,134,'3. R_f below the critical value','','start')+T(560,154,'4. speed above the critical speed','','start');
 return svg(900,265,b)})();

// ---- unsymmetrical fault figures
exports.flt_circuits=(()=>{let b='';
 const base=(x0,title,cond)=>{let s=rect(x0,45,36,140,'G')+T(x0+60,56,'a','tacc')+T(x0+60,111,'b','tacc')+T(x0+60,166,'c','tacc');
  [60,115,170].forEach(y=>s+=L(x0+36,y,x0+190,y));return s+T(x0+130,20,title,'tacc','middle')+T(x0+10,215,cond[0],'tred','start')+T(x0+10,235,cond[1],'','start')};
 const gz=(x,y0)=>L(x,y0,x,y0+30)+rect(x-14,y0+30,28,26,'Zf')+L(x,y0+56,x,y0+75)+gnd(x,y0+75);
 // LG
 let x0=20;b+=base(x0,'(a) Line to ground, phase a',['Ib = Ic = 0','Va = Zf Ia'])+L(x0+190,60,x0+235,60)+dot(x0+190,60)+gz(x0+235,60);
 x0=320;b+=base(x0,'(b) Line to line, phases b–c',['Ia = 0,  Ib = −Ic','Vb − Vc = Zf Ib'])+L(x0+190,115,x0+235,115)+L(x0+190,170,x0+235,170)+L(x0+235,115,x0+235,127)+rect(x0+221,127,28,30,'Zf')+L(x0+235,157,x0+235,170)+dot(x0+190,115)+dot(x0+190,170);
 x0=620;b+=base(x0,'(c) Double line to ground, b–c–g',['Ia = 0,  Vb = Vc','Vb = Zf (Ib + Ic)'])+L(x0+190,115,x0+215,115)+L(x0+190,170,x0+215,170)+L(x0+215,115,x0+215,170)+L(x0+215,142,x0+250,142)+L(x0+250,142,x0+250,150)+rect(x0+236,150,28,26,'Zf')+L(x0+250,176,x0+250,190)+gnd(x0+250,190)+dot(x0+190,115)+dot(x0+190,170);
 return svg(920,250,b)})();
exports.flt_nets=(()=>{let b='';
 const loop=(x0,title,els,form)=>{let s=T(x0+130,20,title,'tacc','middle');
  s+=L(x0+20,60,x0+285,60)+L(x0+20,160,x0+285,160)+L(x0+285,60,x0+285,160)+L(x0+20,60,x0+20,96)+circ(x0+20,110,14,'')+T(x0+20,115,'E')+L(x0+20,124,x0+20,160);
  els.forEach((e,i)=>s+=rect(x0+44+i*78,44,i==2&&e.length>4?96:66,32,e));
  return s+T(x0+10,200,form[0],'tred','start')+T(x0+10,222,form[1],'','start')};
 b+=loop(20,'(a) LG: series connection',['Z₁','Z₂','Z₀+3Z_f'],['I₁ = I₂ = I₀ = I_a/3','I₁ = E / (Z₁+Z₂+Z₀+3Z_f)']);
 b+=loop(320,'(b) LL: positive and negative back to back',['Z₁','Z₂','Z_f'],['I₂ = −I₁,  I₀ = 0','I₁ = E / (Z₁+Z₂+Z_f)']);
 let x0=620;b+=T(x0+130,20,'(c) LLG: all three in parallel','tacc','middle')+L(x0+20,60,x0+250,60)+L(x0+20,170,x0+250,170);
 [[40,'Z₁'],[130,'Z₂'],[225,'Z₀+3Z_f']].forEach(([x,t],i)=>{const w=i==2?84:48;b+=L(x0+x,60,x0+x,78)+rect(x0+x-w/2,78,w,30,t)+(i==0?L(x0+x,108,x0+x,128)+circ(x0+x,140,12,'')+L(x0+x,152,x0+x,170):L(x0+x,108,x0+x,170))+dot(x0+x,60)+dot(x0+x,170)});
 b+=T(x0+40,145,'E')+T(x0+10,200,'V₁ = V₂ = V₀′ (common voltage)','tred','start')+T(x0+10,222,'I₁ + I₂ + I₀ = 0','','start');
 return svg(920,245,b)})();
exports.flt_phasors=(()=>{let b='';const S=95;
 const pan=(cx,cy,title,v,leg,nm=['a','b','c'])=>{let s=T(cx,cy-120,title,'tacc','middle')+circ(cx,cy,S,'')+L(cx-S-8,cy,cx+S+8,cy,'stroke-opacity=".25"');
  [[0,nm[0],'acc'],[1,nm[1],'red'],[2,nm[2],'']].forEach(([k,n,c])=>{const [m,ph]=v[k];if(m>0.01){const x=cx+S*m*Math.cos(ph*D),y=cy-S*m*Math.sin(ph*D);s+=arr(cx,cy,x,y,c)+T(x+(Math.cos(ph*D)>=0?6:-6),y+(Math.sin(ph*D)>0?-6:14),'V'+n,c=='red'?'tred':c=='acc'?'tacc':'',Math.cos(ph*D)>=0?'start':'end')}});
  return s+T(cx,cy+S+22,leg,'','middle')};
 b+=pan(150,140,'LG on phase a',[[0,0],[.815,-110],[.815,110]],'V_a = 0; V_b, V_c rise (0.81 pu here)');
 b+=pan(450,140,'LL between b and c',[[.857,0],[.4286,180],[0,0]],'V_b = V_c = −V_a/2',['a','b = V_c','']);
 b+=pan(750,140,'LLG on b, c',[[.621,0],[0,0],[0,0]],'V_b = V_c = 0; V_a = 3V₁');
 return svg(900,290,b)})();
