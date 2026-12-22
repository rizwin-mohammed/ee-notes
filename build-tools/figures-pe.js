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


// ================= Power electronics: devices and thyristors =================
const tl=(p,x,y,s,c='',a='middle')=>T(x,y,s,c,a);
exports.pe_swmodes=(()=>{let b=arr(40,150,440,150)+arr(240,260,240,14)+T(446,154,'v','','start')+T(246,16,'i','','start')
 +L(240,150,240,40,'class="red" stroke-width="4"')+T(250,70,'forward conduction:','tred','start')+T(250,88,'i > 0, v ≈ 0 (ON)','tred','start')
 +L(240,150,400,150,'class="acc" stroke-width="4"')+T(300,172,'forward blocking:','tacc','start')+T(300,190,'v > 0, i ≈ 0 (OFF)','tacc','start')
 +L(240,150,240,250,'stroke-width="4"')+T(100,225,'reverse conduction:','','start')+T(100,243,'i < 0, v ≈ 0','','start')
 +L(240,150,80,150,'stroke-width="4"')+T(50,128,'reverse blocking:','','start')+T(50,110,'v < 0, i ≈ 0','','start')
 +T(30,282,'A real switch spends its life on these four lines. Each device allows only some of them.','','start');
 return svg(640,296,b)})();
exports.pe_swloss=(()=>{const p=P(60,26,380,170,0,1,0,1.1);
 let b=p.axes('t','normalised')+p.curve(t=>1-t,'acc')+p.curve(t=>t,'red')+p.curve(t=>4*t*(1-t),'')
 +T(p.X(.02),p.Y(1.04),'v / V (falls)','tacc','start')+T(p.X(.98),p.Y(1.04),'i / I (rises)','tred','end')+T(p.X(.5),p.Y(1.1)+4,'p / (VI/4): peak at t_on / 2','','middle')
 +T(30,236,'Linear ramps: v = V(1 − t/t_on), i = I t/t_on, so p = VI (t/t_on)(1 − t/t_on).','','start')
 +T(30,256,'Energy = ∫p dt = VI t_on/6;  peak power = VI/4 at t = t_on/2.','tred','start');
 return svg(700,272,b)})();
exports.pe_diodestruct=(()=>{let b=rect(80,50,260,40,'p⁺  anode side (heavily doped)','',0)+rect(80,90,260,100,'n⁻  drift layer: lightly doped, thick','',0)+rect(80,190,260,40,'n⁺  cathode side (heavily doped)','',0)
 +T(80,40,'anode A','tacc','start')+T(80,250,'cathode K','tacc','start')+L(210,40,210,50)+L(210,230,210,242)
 +T(360,135,'blocks the reverse voltage:','tred','start')+T(360,153,'the thick, lightly doped layer','tred','start')+T(360,171,'spreads the depletion region','tred','start')
 +T(360,60,'forward: holes and electrons flood','','start')+T(360,78,'the drift layer (conductivity','','start')+T(360,96,'modulation), so its resistance falls','','start')
 +T(360,215,'vertical layout: large area, low R_on','','start');
 return svg(660,262,b)})();
exports.pe_trr=(()=>{const x0=60,y0=130;const pts=[[x0,y0-80],[x0+120,y0],[x0+170,y0+60],[x0+250,y0]];
 let b=arr(x0-10,y0,x0+330,y0)+arr(x0,y0+100,x0,y0-110)+T(x0+336,y0+4,'t','','start')+T(x0+8,y0-100,'diode current i','','start')
 +`<path d="M${x0+120} ${y0}L${x0+170} ${y0+60}L${x0+250} ${y0}Z" style="fill:currentColor;fill-opacity:.15" stroke="none"/>`
 +path(pts,'red')+T(x0+78,y0-70,'slope −di/dt','tred','start')
 +L(x0+170,y0+60,x0+170,y0,dash)+T(x0+176,y0+78,'−I_RM','tred','start')
 +L(x0+120,y0+110,x0+250,y0+110)+T(x0+185,y0+128,'t_rr = t_a + t_b','','middle')+L(x0+120,y0+104,x0+120,y0+116)+L(x0+250,y0+104,x0+250,y0+116)
 +T(x0+145,y0+22,'t_a','','middle')+T(x0+210,y0+22,'t_b','','middle')+T(x0+190,y0+44,'Q_rr','tred','start')
 +T(x0+300,y0-60,'softness S = t_b / t_a','','start')+T(x0+300,y0-42,'S ≪ 1: snappy, high dv/dt','','start')+T(x0+300,y0-24,'S ≈ 1: soft recovery','','start');
 return svg(640,300,b)})();
exports.pe_dioderlc=(()=>{const r=Math.PI/180;const sin=x=>Math.sin(x*r);let b='';
 const rows=[['supply  v_s = V_m sin ωt',x=>sin(x),'acc'],['R load:  i = (V_m/R) sin ωt, conducts for π',x=>Math.max(0,sin(x)),'red'],['L load:  i = (V_m/ωL)(1 − cos ωt), conducts for 2π',x=>(1-Math.cos(x*r))*.6,'red'],['C load:  i = ωC V_m cos ωt, conducts only for π/2 (then C holds V_m)',x=>x<90?Math.cos(x*r):0,'red']];
 rows.forEach((rw,i)=>{const y0=20+i*85;const p=P(60,y0+14,420,56,0,720,-1.2,1.3);b+=T(30,y0+8,rw[0],rw[2]=='acc'?'tacc':'tred','start')+p.axes('','')+L(p.X(0),p.Y(0),p.X(720),p.Y(0),'stroke-opacity=".35"')+p.curve(rw[1],rw[2],0,720)});
 b+=T(500,365,'ωt from 0 to 4π','','end');
 return svg(560,375,b)})();
exports.pe_bjtchar=(()=>{const p=P(60,20,400,210,0,10,0,10);
 let b=p.axes('v_CE','i_C')+`<rect x="${p.X(0)}" y="${p.Y(10)}" width="${p.X(1)-p.X(0)}" height="${p.Y(0)-p.Y(10)}" style="fill:currentColor;fill-opacity:.12" stroke="none"/>`;
 [[2,'I_B1'],[4,'I_B2'],[6,'I_B3'],[8,'I_B4']].forEach(([s,l],i)=>{b+=p.curve(v=>s*(1-Math.exp(-v*3))*1+0.04*v*s*.3,'',0,10)+T(p.X(10)+6,p.Y(s*1.0+.4),l,'','start')});
 b+=L(p.X(0),p.Y(0.1),p.X(10),p.Y(0.1),'class="red" stroke-width="3"')+T(p.X(8),p.Y(.1)-8,'cut-off: I_B = 0','tred','middle')
 +T(p.X(.1),p.Y(9.4),'sat.','tacc','start')+T(p.X(6),p.Y(9.2),'active (linear) region','tacc','middle')
 +T(60,262,'As a switch: ON means saturation (I_B > I_BS, low v_CE), OFF means cut-off (I_B = 0).','','start')+T(60,282,'The collector-base junction is reverse biased in cut-off and active, forward biased in saturation.','','start');
 return svg(960,296,b)})();
exports.pe_igbt=(()=>{let b=rect(70,40,220,26,'n⁺ emitter | p base | n⁺','',0)+rect(70,66,220,30,'p body (channel forms here)','',0)+rect(70,96,220,80,'n⁻ drift layer (thick, lightly doped)','',0)+rect(70,176,220,34,'p⁺ collector injector','',0)
 +T(60,22,'gate G (insulated by SiO₂)','tacc','start')+T(70,232,'collector C','tacc','start')+T(260,30,'emitter E','tacc','start')
 +T(320,60,'turn on: positive v_GE makes an n-channel,','','start')+T(320,78,'electrons enter the n⁻ layer','','start')
 +T(320,108,'the p⁺ layer injects holes in return:','','start')+T(320,126,'conductivity modulation lowers the drop','','start')
 +T(320,156,'equivalent: MOSFET driving a PNP BJT','tred','start')+T(320,176,'(or: SCR-like regenerative pair, latch-up risk)','','start')
 +T(320,206,'input like a MOSFET, output like a BJT','tred','start');
 return svg(780,250,b)})();
exports.pe_scr4=(()=>{const L4=[['p','J1'],['n','J2'],['p','J3'],['n','']];let b='';
 [['P',80],['N',150],['P',220],['N',290]].forEach(([t,x])=>{b+=rect(x-35,60,70,50,t=='P'?'p':'n','',0)});
 b+=T(115,128,'J1','tacc')+T(185,128,'J2','tacc')+T(255,128,'J3','tacc')+T(45,50,'anode A','','start')+T(300,50,'cathode K','','end')+L(255,110,255,160)+T(255,176,'gate G (to the p layer next to the cathode)','','middle')
 +T(30,200,'Reverse blocking:   J1 and J3 reverse biased, J2 forward. J1 holds the voltage.','tacc','start')
 +T(30,222,'Forward blocking:   J1 and J3 forward biased, J2 reverse. J2 holds the voltage.','tacc','start')
 +T(30,244,'Forward conduction: all three junctions forward biased (after triggering).','tred','start');
 return svg(640,262,b)})();
exports.pe_turnon=(()=>{const p=P(60,26,420,190,0,10,0,1.15);
 let b=p.axes('t','')+p.curve(t=>t<1?0.02+0.1*t:t<4?0.12+(t-1)/3*.78:t<8?0.9+(t-4)/4*.1:1,'red')+p.curve(t=>t<1?1:t<4?1-(t-1)/3*.88:t<8?.12-(t-4)/4*.08:.04,'acc')
 +[[1,'t_d'],[4,'t_r'],[8,'t_s']].map(([x,l])=>L(p.X(x),p.Y(0),p.X(x),p.Y(1.1),dash)).join('')
 +T(p.X(.5),p.Y(0)+16,'t_d','','middle')+T(p.X(2.5),p.Y(0)+16,'t_r','','middle')+T(p.X(6),p.Y(0)+16,'t_s','','middle')
 +T(p.X(1.2),p.Y(1.07),'v_AK (blue) falls','tacc','start')+T(p.X(4.5),p.Y(.55),'i_A (red) rises','tred','start')
 +T(60,262,'t_d: 0 → 10 % of i_A (small area conducts). t_r: 10 → 90 %, v falls 90 → 10 %, losses peak.','','start')
 +T(60,282,'t_s: conduction spreads over the whole junction, v settles at the on-state drop. t_ON = t_d + t_r + t_s.','','start');
 return svg(960,296,b)})();
exports.pe_turnoff=(()=>{const p=P(60,26,440,190,0,12,-1,1.1);
 const ia=t=>t<2?1-t*.5:t<2.6?0-(t-2)*1.4*0:0;
 let b=p.axes('t','')+path([[0,1],[3,1],[3,1],[4.5,0],[5.2,-.45],[6.4,-.2],[7.2,0],[12,0]].map(([x,y])=>[p.X(x),p.Y(y)]),'red')
  +path([[0,.05],[5.2,.05],[5.4,-.5],[6.6,-.8],[7.2,-.2],[8.2,.4],[9.5,.9],[12,.9]].map(([x,y])=>[p.X(x),p.Y(y)]),'acc')
  +L(p.X(0),p.Y(0),p.X(12),p.Y(0),'stroke-opacity=".35"')
  +L(p.X(4.5),p.Y(-.95),p.X(4.5),p.Y(1.1),dash)+L(p.X(7.2),p.Y(-.95),p.X(7.2),p.Y(1.1),dash)+L(p.X(9.5),p.Y(-.95),p.X(9.5),p.Y(1.1),dash)
  +T(p.X(5.8),p.Y(-.9),'t_rr','','middle')+T(p.X(8.3),p.Y(-.9),'t_gr','','middle')+L(p.X(4.5),p.Y(-.97),p.X(9.5),p.Y(-.97))+T(p.X(7),p.Y(-1.12)+4,'t_q = t_rr + t_gr','tred','middle')
  +T(p.X(1),p.Y(1.06),'i_A','tred','start')+T(p.X(10),p.Y(.8),'v_AK','tacc','start')
  +T(60,264,'t_rr: charge near J1 and J3 leaves; the SCR blocks reverse voltage again.','','start')+T(60,284,'t_gr: charge at J2 recombines; only then can forward voltage be reapplied. Circuit turn-off time t_c must exceed t_q.','','start');
 return svg(960,300,b)})();
exports.pe_gate=(()=>{const p=P(60,26,380,200,0,10,0,10);
 let b=p.axes('gate current I_g','gate voltage V_g')+p.curve(x=>9.2*x/(x+1.8)*1.05,'red',0,10)+p.curve(x=>2.6*x/(x+.9),'red',0,10)
 +p.curve(x=>12/x,'acc',1.2,10)+L(p.X(0),p.Y(8),p.X(6.2),p.Y(0),'class="" stroke-dasharray="2 3"')
 +dot(p.X(2.4),p.Y(4.76),'red')+L(p.X(0),p.Y(8),p.X(6.2),p.Y(0))
 +T(p.X(9.9),p.Y(7.9),'max curve','tred','end')+T(p.X(9.9),p.Y(1.9),'min curve','tred','end')+T(p.X(5.5),p.Y(3.2),'P_g(max) hyperbola','tacc','start')+T(p.X(.2),p.Y(8.4),'E_s','','start')+T(p.X(5.4),p.Y(.6),'E_s / R_s','','middle')+T(p.X(2.5),p.Y(5.3),'operating point','tred','start')
 +T(60,268,'Straight line (the load line):  V_g = E_s − I_g R_s,  so  R_s = (E_s − V_g)/I_g.','tacc','start')
 +T(60,288,'The operating point must lie between the minimum-trigger and maximum curves and below the power hyperbola.','','start');
 return svg(960,302,b)})();
exports.pe_thermal=(()=>{let b=T(30,25,'electrical analogy: heat flow P is like current,','tacc','start')+T(30,43,'temperature like voltage, θ like resistance','tacc','start');
 const nodes=[[60,'T_j','junction'],[170,'T_c','case'],[280,'T_s','sink'],[390,'T_a','ambient']];
 nodes.forEach(([x,t,n])=>{b+=dot(x,100)+T(x,84,t,'tred')+T(x,128,n,'','middle')});
 [[60,170,'θ_jc'],[170,280,'θ_cs'],[280,390,'θ_sa']].forEach(([a,c,l])=>{b+=L(a,100,a+30,100)+rect(a+30,88,50,24,l)+L(a+80,100,c,100)});
 b+=arr(30,90,56,118,'red')+T(24,86,'P','tred','middle')
 +T(30,190,'P = (T_j − T_a) / (θ_jc + θ_cs + θ_sa)','tred','start')+T(30,212,'T_c = T_j − Pθ_jc,   T_s = T_c − Pθ_cs,   T_a = T_s − Pθ_sa','','start');
 return svg(640,230,b)})();
exports.pe_snubber=(()=>{let b=T(30,22,'series L limits di/dt; R_s–C_s across the SCR limits dv/dt','tacc','start')
 +circ(50,110,14)+T(50,114,'v_s')+L(50,96,50,60)+L(50,60,110,60)+rect(110,48,60,24,'L')+L(170,60,230,60)+dot(230,60)
 +L(230,60,230,80)+`<path d="M222 80L238 80L230 100Z" fill="currentColor" stroke="none"/>`+L(222,100,238,100)+L(230,100,230,150)+T(206,92,'SCR','','end')+dot(230,150)
 +L(230,60,300,60)+L(300,60,300,80)+rect(300,80,44,34,'R_L')+L(300,114,300,150)
 +L(230,60,196,60)+L(196,60,196,92)+rect(176,90,40,28,'R_s')+L(196,118,196,128)+L(186,128,206,128)+L(186,134,206,134)+L(196,134,196,150)+T(172,126,'C_s','','end')+dot(196,150)
 +L(50,124,50,150)+L(50,150,300,150)
 +T(30,200,'turn-on:  C_s charges through the load, v_T = V_s(1 − e^(−t/R_L C_s)),  so  (dv/dt)max = V_s/(R_L C_s)','tred','start')
 +T(30,222,'critical damping of the L–R_s–C_s loop:  R_s = 2√(L/C_s)','tacc','start')+T(30,244,'turn-on discharge current of C_s through the SCR:  V_s/R_s  (limit it with R_s)','','start');
 return svg(960,260,b)})();
exports.pe_string=(()=>{let b=T(30,22,'n thyristors in series, each with a resistor R (static)','tacc','start')+T(30,40,'and an R_c–C branch (dynamic)','tacc','start');
 for(let i=0;i<3;i++){const x=70+i*140;b+=L(x,60,x+30,60)+`<path d="M${x+30} 50L${x+30} 70L${x+50} 60Z" fill="currentColor" stroke="none"/>`+L(x+50,50,x+50,70)+L(x+50,60,x+90,60)
  +L(x+30,60,x+30,90)+L(x+30,90,x+70,90)+rect(x+30,98,24,24,'R')+rect(x+66,98,24,24,'C')+L(x+30,90,x+30,98)+L(x+42,122,x+42,134)+L(x+78,122,x+78,134)+L(x+42,134,x+78,134)
  +L(x+90,60,x+90,98)}
 b+=T(60,175,'static: R = (n V_bm − V_s) / ((n − 1) ΔI_b)','tred','start')+T(60,197,'dynamic: C = (n − 1) ΔQ / (n V_bm − V_s)','tred','start')
 +T(60,219,'string efficiency = V_s / (n V_bm);  derating factor DRF = 1 − string efficiency','','start');
 return svg(640,236,b)})();
exports.pe_diactriac=(()=>{const p=P(40,26,240,190,-1,1,-1,1),q=P(340,26,240,190,-1,1,-1,1);
 const f=x=>{const a=Math.abs(x);return Math.sign(x)*(a<.5?a*.12:a<.55?(.06-(a-.5)*8):(a-.55)*1.6+.02)};
 let b=T(40,18,'DIAC','tacc','start')+arr(40,121,290,121)+arr(160,216,160,20)+path(Array.from({length:81},(_,i)=>{const x=-1+i*.025;return [p.X(x),p.Y(Math.max(-1,Math.min(1,f(x)*1.0)))]}),'red')
 +T(p.X(.5),p.Y(0)+16,'+V_BO','tacc')+T(p.X(-.5),p.Y(0)-8,'−V_BO','tacc')+T(160,232,'breakover either way, no gate','','middle')
 +T(340,18,'TRIAC','tacc','start')+arr(340,121,590,121)+arr(460,216,460,20)+path(Array.from({length:81},(_,i)=>{const x=-1+i*.025;return [q.X(x),q.Y(Math.max(-1,Math.min(1,f(x)*1.0)))]}),'red')
 +T(q.X(.9),q.Y(.6),'MT₂ +','tacc','start')+T(q.X(-.1),q.Y(-.6),'MT₂ −','tacc','end')+T(460,232,'like two SCRs in antiparallel','','middle')
 +T(40,262,'MT₂ positive with positive gate pulse: conducts in the forward direction. MT₂ negative with negative gate pulse: conducts in reverse.','','start');
 return svg(960,278,b)})();
exports.pe_gto=(()=>{const p=P(60,26,420,190,0,12,-.4,1.3);
 let b=p.axes('t','')+path([[0,1],[3,1],[4.6,.45],[5.2,.1],[6.4,.07],[8,0],[12,0]].map(([x,y])=>[p.X(x),p.Y(y)]),'red')
  +path([[0,.03],[3,.03],[4.5,.1],[5,1.15],[5.4,.85],[8,.8],[12,.8]].map(([x,y])=>[p.X(x),p.Y(y)]),'acc')
  +[[3,4.6,'t_s'],[4.6,5.4,'t_f'],[5.4,8,'t_t']].map(([a,c,l])=>L(p.X(a),p.Y(-.3),p.X(c),p.Y(-.3))+T(p.X((a+c)/2),p.Y(-.3)+16,l,'','middle')).join('')
  +L(p.X(3),p.Y(-.35),p.X(3),p.Y(1.25),dash)
  +T(p.X(.5),p.Y(1.1),'anode current','tred','start')+T(p.X(9),p.Y(.7),'anode voltage','tacc','start')
  +T(60,262,'t_off = t_s + t_f + t_t.  Storage: excess charge leaves the p layer, current and voltage unchanged.','','start')+T(60,282,'Fall: current drops, voltage rises with a spike. Tail: slow residual current.','','start');
 return svg(960,296,b)})();
exports.pe_rcfire=(()=>{const p=P(50,30,440,160,0,720,-1.3,1.3);const r=Math.PI/180;
 const vc=x=>.8*Math.sin((x-65)*r);
 let b=p.axes('ωt','')+p.curve(x=>Math.sin(x*r),'acc',0,720)+p.curve(vc,'red',0,720)+L(p.X(0),p.Y(0),p.X(720),p.Y(0),'stroke-opacity=".35"')
 +L(p.X(0),p.Y(.55),p.X(720),p.Y(.55),dash)+T(p.X(724),p.Y(.55)+4,'V_gt','','start')
 +dot(p.X(65+Math.asin(.55/.8)/r),p.Y(.55),'red')+T(p.X(65+Math.asin(.55/.8)/r)+6,p.Y(.55)-10,'fires at α','tred','start')
 +T(60,225,'Supply (blue) and capacitor voltage (red). The capacitor voltage lags the supply, so firing','','start')
 +T(60,245,'can be delayed to nearly 180° by raising R. With a resistor alone, α is limited to 90°.','','start');
 return svg(960,262,b)})();
exports.pe_ujt=(()=>{const p=P(60,26,250,180,0,10,0,10),q=P(380,26,260,180,0,10,0,10);
 let b=T(60,10,'emitter characteristic','tacc','start')+p.axes('I_E','V_E')+path([[0,8],[2,9],[3,6],[3.7,2.2],[5,1.6],[10,2.6]].map(([x,y])=>[p.X(x),p.Y(y)]),'red')
 +L(p.X(0),p.Y(8),p.X(3),p.Y(8),dash)+T(p.X(.1),p.Y(8.6),'V_P = ηV_BB','tred','start')+T(p.X(5.4),p.Y(1.0),'V_V','tred','start')+T(p.X(3.6),p.Y(5.5),'negative resistance','','start')
 +T(380,10,'relaxation oscillator','tacc','start')+q.axes('t','v_C')
 +path([[0,2],[2.5,8],[2.52,2],[5,8],[5.02,2],[7.5,8],[7.52,2],[10,6]].map(([x,y])=>[q.X(x),q.Y(y)]),'red').replace('class="red"','class="red"')
 +T(q.X(.1),q.Y(8.6),'V_P','tred','start')+T(q.X(.1),q.Y(1.5),'V_V','tred','start')+T(q.X(2.5),q.Y(9.5),'T','tacc','middle')
 +T(60,250,'η = R_B1/(R_B1 + R_B2),  V_P = ηV_BB + V_D ≈ ηV_BB','','start')+T(60,272,'charging through R towards V_BB:  T = R C ln(1/(1 − η)),  f = 1/T','tred','start');
 return svg(800,288,b)})();
exports.pe_ff=(()=>{const p=P(60,26,400,190,0,180,1,6);const r=Math.PI/180;
 const ff=th=>{const t=th*r;const irms=Math.sqrt((t/2-Math.sin(2*t)/4)/(2*Math.PI));const iav=(1-Math.cos(t))/(2*Math.PI);return irms/iav};
 let b=p.axes('conduction angle (deg)','form factor')+p.curve(ff,'red',20,180)+L(p.X(0),p.Y(1.571),p.X(180),p.Y(1.571),dash)+T(p.X(180)+8,p.Y(1.571)+4,'π/2','','start')
 +T(p.X(60),p.Y(5),'narrow pulses: large form factor','tred','start')+T(60,250,'Form factor FF = I_rms / I_av. The datasheet gives the rms rating; I_av(rating) = I_rms(rating) / FF.','','start')
 +T(60,270,'Longer conduction (or a more inductive load) makes the wave flatter, so FF falls and the average rating rises.','','start');
 return svg(960,286,b)})();

// ---- rectifier figures
const D=Math.PI/180;
const panel=(x0,y0,w,h,xa,xb,ya,yb,title)=>{const p=P(x0,y0,w,h,xa,xb,ya,yb);return {p,pre:T(x0,y0-8,title,'tacc','start')+p.axes('ωt','')+L(p.X(xa),p.Y(0),p.X(xb),p.Y(0),'stroke-opacity=".35"')}};
const ticks=(p,xs,y0)=>xs.map(([x,s])=>L(p.X(x),y0-4,p.X(x),y0+4)+T(p.X(x),y0+17,s,'','middle')).join('');
const sinf=x=>Math.sin(x*D);
exports.pe_rect1ph=(()=>{
 let b='';const al=60,phi=60,t=Math.tan(phi*D);
 // solve beta
 const g=B=>Math.sin((B-phi)*D)-Math.sin((al-phi)*D)*Math.exp(-(B-al)*D/t);let lo=180,hi=359;for(let k=0;k<60;k++){const m=(lo+hi)/2;if(g(lo)*g(m)<=0)hi=m;else lo=m}const be=(lo+hi)/2;
 const cur=x=>x<al||x>be?0:(sinf(x-phi)-Math.sin((al-phi)*D)*Math.exp(-(x-al)*D/t))/Math.sin(phi*D)*0.9;
 let a=panel(60,40,460,100,0,540,-1.1,1.15,'(a) R load, α = 60°'),p=a.p;
 b+=a.pre+p.curve(x=>sinf(x),'acc',0,540).replace('<path','<path stroke-opacity=".35"')+path(Array.from({length:201},(_,i)=>{const x=540*i/200;return[p.X(x),p.Y(((x%360)>=al&&(x%360)<=180)?sinf(x):0)]}),'red')+ticks(p,[[60,'α'],[180,'π'],[360,'2π'],[420,'2π+α']],p.Y(-1.1));
 b+=T(540,60,'v_o = v_s for α ≤ ωt ≤ π,','','start')+T(540,78,'zero otherwise','','start')+T(540,100,'V_o = V_m(1 + cos α) / 2π','tred','start');
 a=panel(60,200,460,110,0,540,-1.1,1.15,'(b) R–L load (φ = 60°), α = 60°: current continues past π until β'),p=a.p;
 b+=a.pre+p.curve(x=>sinf(x),'acc',0,540).replace('<path','<path stroke-opacity=".35"')+path(Array.from({length:201},(_,i)=>{const x=540*i/200;const y=x%360;return[p.X(x),p.Y((y>=al&&y<=be)?sinf(x):0)]}),'red')+path(Array.from({length:201},(_,i)=>{const x=540*i/200;return[p.X(x),p.Y(cur(x%360))]}),'acc')+ticks(p,[[60,'α'],[180,'π'],[be,'β'],[360,'2π']],p.Y(-1.1));
 b+=T(540,220,'red: v_o (goes negative from π to β)','tred','start')+T(540,238,'blue: i_o (starts at α, zero at β)','tacc','start')+T(540,262,'V_o = V_m(cos α − cos β) / 2π','tred','start')+T(540,282,'β > π; β from the transcendental equation','','start');
 a=panel(60,370,460,100,0,540,-1.1,1.15,'(c) R–L load with a freewheeling diode: v_o clamped to zero at π'),p=a.p;
 b+=a.pre+p.curve(x=>sinf(x),'acc',0,540).replace('<path','<path stroke-opacity=".35"')+path(Array.from({length:201},(_,i)=>{const x=540*i/200;const y=x%360;return[p.X(x),p.Y((y>=al&&y<=180)?sinf(x):0)]}),'red')+ticks(p,[[60,'α'],[180,'π'],[360,'2π']],p.Y(-1.1));
 b+=T(540,400,'V_o = V_m(1 + cos α) / 2π  (same as R load)','tred','start')+T(540,422,'the diode carries the load current from π to 2π + α','','start');
 return svg(900,510,b)})();
const wavefn=(f)=>(p,cls,xa,xb)=>path(Array.from({length:301},(_,i)=>{const x=xa+(xb-xa)*i/300;return[p.X(x),p.Y(f(x))]}),cls);
exports.pe_fullconv=(()=>{let b='';
 const pan=(y0,title,al,fo,notes)=>{const a=panel(60,y0,460,95,0,540,-1.15,1.2,title),p=a.p;
  b+=a.pre+p.curve(x=>sinf(x),'acc',0,540).replace('<path','<path stroke-opacity=".3"')+wavefn(fo)(p,'red',0,540)+ticks(p,[[al,'α'],[180,'π'],[360,'2π']],p.Y(-1.15));
  notes.forEach((s,i)=>b+=T(540,y0+16+i*20,s[0],s[1]||'','start'));};
 const cont=al=>x=>{const y=((x-al)%180+180)%180+al;const k=Math.floor((x-al)/180);return k<0?0:(k%2?-1:1)*sinf(x)*(1)};
 pan(40,'(a) Continuous current, α = 45° (rectifier): average voltage positive',45,cont(45),[['SCRs 1, 2 conduct from α to π + α;','' ],['then 3, 4 take over: v_o = −v_s','' ],['V_o = (2V_m/π) cos α','tred']]);
 pan(175,'(b) Continuous current, α = 120° (inverter): average voltage negative',120,cont(120),[['same shape, but now the part of the','' ],['wave below the axis is the larger','' ],['V_o = (2V_m/π) cos α < 0','tred']]);
 pan(310,'(c) Discontinuous (R load, α = 45°): v_o = 0 between π and π + α',45,x=>{const y=x%180,k=Math.floor(x/180);return (x>=45&&y>=45)?Math.abs(sinf(x)):0},[['current falls to zero at π','' ],['V_o = (V_m/π)(1 + cos α)','tred']]);
 return svg(900,440,b)})();
exports.pe_semiconv=(()=>{let b='';
 const al=60;
 let a=panel(60,40,460,95,0,540,-1.15,1.2,'(a) Full converter, L load, α = 60°'),p=a.p;
 b+=a.pre+p.curve(x=>sinf(x),'acc',0,540).replace('<path','<path stroke-opacity=".3"')+wavefn(x=>{const k=Math.floor((x-al)/180);return k<0?0:(k%2?-1:1)*sinf(x)})(p,'red',0,540)+ticks(p,[[al,'α'],[180,'π'],[360,'2π']],p.Y(-1.15))
  +T(540,60,'v_o negative from π to π + α:','','start')+T(540,80,'the load returns energy to the supply','','start')+T(540,104,'V_o = (2V_m/π) cos α','tred','start');
 a=panel(60,200,460,95,0,540,-1.15,1.2,'(b) Semi-converter (or SCRs + freewheeling diode), α = 60°'),p=a.p;
 b+=a.pre+p.curve(x=>sinf(x),'acc',0,540).replace('<path','<path stroke-opacity=".3"')+wavefn(x=>{return (x>=al&&(x%180)>=al)?Math.abs(sinf(x)):0})(p,'red',0,540)+ticks(p,[[al,'α'],[180,'π'],[360,'2π']],p.Y(-1.15))
  +T(540,220,'v_o never negative: the freewheel path','','start')+T(540,240,'(diode) clamps it to 0 from π to π + α','','start')+T(540,264,'V_o = (V_m/π)(1 + cos α)','tred','start')+T(540,284,'one-quadrant: α from 0 to π','','start');
 return svg(900,330,b)})();
exports.pe_3ph=(()=>{let b='';const v=(k,x)=>sinf(x-120*k);
 const half=al=>x=>{const k=((Math.floor((x-30-al)/120)%3)+3)%3;return x<30+al?v(0,x)*0:v(k,x)};
 const full=al=>x=>{const y=x-al;let mx=-9,mn=9;for(let k=0;k<3;k++){mx=Math.max(mx,v(k,y));mn=Math.min(mn,v(k,y))}return x<al+30?0:(mx-mn)/1.732*1.0};
 const pan=(y0,title,fo,al,lab,notes,amp)=>{const a=panel(60,y0,460,100,0,540,-1.25,1.25,title),p=a.p;
  b+=a.pre;for(let k=0;k<3;k++)b+=p.curve(x=>v(k,x),k?'acc':'acc',0,540).replace('<path','<path stroke-opacity=".28"');
  b+=wavefn(fo)(p,'red',0,540)+ticks(p,[[90,'90°'],[210,'210°'],[330,'330°']],p.Y(-1.25));notes.forEach((s,i)=>b+=T(540,y0+18+i*20,s[0],s[1]||'','start'))};
 pan(40,'(a) Three-phase half-wave, α = 30°: v_o follows the phase with the highest (delayed) voltage',half(30),30,'',[['phases a, b, c each conduct 120°','' ],['firing 30° after the natural point','' ],['V_o = (3√3 V_m / 2π) cos α','tred' ]]);
 pan(190,'(b) Three-phase full converter, α = 0 (diode bridge): 6 pulses of line voltage (plotted in units of √3 V_m)',x=>full(0)(x),0,'',[['six pulses per cycle','' ],['peak = line peak √3 V_m','' ],['V_o = (3√3 V_m / π) cos α','tred' ]]);
 pan(340,'(c) Three-phase full converter, α = 60°: still continuous (L load); boundary of continuous operation for R load',x=>{const y=x-60;let mx=-9,mn=9;for(let k=0;k<3;k++){mx=Math.max(mx,v(k,y));mn=Math.min(mn,v(k,y))}return x<90?0:(mx-mn)/1.732},60,'',[['pulse repeats every 60°','' ],['average falls to cos 60° = 0.5 of α = 0','' ],['α > 60°: v_o dips below zero','tred' ]]);
 return svg(900,500,b)})();
exports.pe_overlap=(()=>{let b='';const al=45,mu=22;
 let a=panel(60,40,460,105,0,360,-1.15,1.2,'(a) Output voltage with source inductance (α = 45°, μ = 22°)'),p=a.p;
 b+=a.pre+p.curve(x=>sinf(x),'acc',0,360).replace('<path','<path stroke-opacity=".3"')+wavefn(x=>{const y=x%180,k=Math.floor((x-al)/180);if(x<al)return 0;const yy=(x-al)%180;return yy<mu?0:(k%2?-1:1)*sinf(x)})(p,'red',0,360)+ticks(p,[[al,'α'],[al+mu,'α+μ'],[180,'π']],p.Y(-1.15))
  +T(540,66,'During the overlap μ all four SCRs conduct,','','start')+T(540,86,'so v_o = 0 (the lost area).','','start')+T(540,110,'ΔV = 2ωL_s I_o / π','tred','start');
 a=panel(60,200,460,105,0,360,-.1,1.35,'(b) Commutation of current from SCR pair 1–2 to pair 3–4'),p=a.p;
 const c=al*D,den=Math.cos(c)-Math.cos(c+mu*D);
 b+=a.pre+wavefn(x=>x<al?1:x>al+mu?0:1-(Math.cos(c)-Math.cos(x*D))/den)(p,'acc',0,200)+wavefn(x=>x<al?0:x>al+mu?1:(Math.cos(c)-Math.cos(x*D))/den)(p,'red',0,200)
  +ticks(p,[[al,'α'],[al+mu,'α+μ']],p.Y(-.1))+T(p.X(10),p.Y(1.12),'i_T1','tacc','start')+T(p.X(120),p.Y(1.12),'i_T3','tred','start')
  +T(540,230,'The current cannot change instantly through L_s,','','start')+T(540,250,'so it ramps over μ: i_c rises as (cos α − cos ωt).','','start')+T(540,276,'cos α − cos(α + μ) = 2ωL_s I_o / V_m','tred','start');
 return svg(900,350,b)})();
exports.pe_vo_alpha=(()=>{const p=P(60,30,340,200,0,180,-1.15,1.15);
 let b=p.axes('α (deg)','V_o / V_o(α=0)')+L(p.X(0),p.Y(0),p.X(180),p.Y(0),'stroke-opacity=".4"')
  +p.curve(x=>Math.cos(x*D),'acc',0,180)+p.curve(x=>(1+Math.cos(x*D))/2,'red',0,180)
  +ticks(p,[[0,'0'],[90,'90°'],[180,'180°']],p.Y(-1.15)).replace(/y1="[^"]*"/g,m=>m);
 b+=T(p.X(100),p.Y(-.75),'full converter: cos α','tacc','start')+T(p.X(60),p.Y(.85),'semi / half-wave: (1 + cos α)/2','tred','start')
  +T(430,70,'α < 90°: rectifier','','start')+T(430,92,'α > 90°: inverter (full converter only;','','start')+T(430,112,'needs a source in the load to push current','','start')+T(430,132,'against the average voltage)','','start')+T(430,170,'semi and half-wave never go negative','tred','start');
 return svg(760,285,b)})();
exports.pe_quadrant=(()=>{let b=L(40,150,520,150)+L(280,20,280,280)+T(526,155,'V_o','','start')+T(284,16,'I_o','','start');
 const q=(x,y,s1,s2,c)=>rect(x,y,200,100,'','',.0)+T(x+100,y+40,s1,c)+T(x+100,y+62,s2,'');
 b+=q(290,30,'Quadrant I','converter 1 rectifies','tacc')+q(290,160,'Quadrant IV','converter 2 inverts','tred')+q(70,30,'Quadrant II','converter 1 inverts','tred')+q(70,160,'Quadrant III','converter 2 rectifies','tacc');
 b+=T(20,304,'Converter 1 carries I_o > 0 (quadrants I, II). Converter 2 carries I_o < 0 (III, IV).','','start');
 return svg(600,320,b)})();

// ---- chopper figures
exports.pe_chopA=(()=>{let b='';const D_=.4,T_=100;
 let a=panel(60,40,460,95,0,300,-.15,1.25,'(a) Step-down chopper, R load: v_o is a chopped copy of V_s'),p=a.p;
 b+=a.pre+path(Array.from({length:301},(_,i)=>{const x=i;return[p.X(x),p.Y((x%T_)<D_*T_?1:0)]}),'red')+L(p.X(0),p.Y(D_),p.X(300),p.Y(D_),'')+ticks(p,[[40,'t_on'],[100,'T'],[140,''],[200,'2T']],p.Y(-.15))
  +T(540,60,'V_o = D V_s, D = t_on / T','tred','start')+T(540,82,'V_rms = √D V_s','tred','start')+T(540,104,'black line: V_o (average)','','start');
 a=panel(60,200,460,110,0,300,6,10,'(b) R–L–E load, continuous current: the inductor smooths i_o into a ripple between I_min and I_max'),p=a.p;
 const tau=60,Imin=7,Imax=9;
 const ion=(Imax-Imin)/(1);b+=a.pre;
 b+=path(Array.from({length:301},(_,i)=>{const x=i,ph=x%T_;let y;if(ph<D_*T_){y=Imin+(Imax-Imin)*(ph/(D_*T_))}else{y=Imax-(Imax-Imin)*((ph-D_*T_)/((1-D_)*T_))}return[p.X(x),p.Y(y)]}),'acc')
  +L(p.X(0),p.Y(Imax),p.X(300),p.Y(Imax),dash)+L(p.X(0),p.Y(Imin),p.X(300),p.Y(Imin),dash)+T(p.X(305),p.Y(Imax)+4,'I_max','','start')+T(p.X(305),p.Y(Imin)+4,'I_min','','start')
  +T(600,226,'on: i rises towards (V_s − E)/R','tacc','start')+T(600,248,'off: i decays through the diode','tacc','start')+T(600,276,'ripple ΔI = I_max − I_min','tred','start')+T(600,296,'≈ V_s D(1 − D) / (f L)','tred','start');
 return svg(900,350,b)})();
exports.pe_ind3=(()=>{let b='';const mk=(y0,title,fn,notes,ymax)=>{const a=panel(60,y0,400,90,0,300,-.1,ymax,title),p=a.p;
  b+=a.pre+path(Array.from({length:301},(_,i)=>[p.X(i),p.Y(fn(i))]),'acc')+notes.map((s,i)=>T(500,y0+20+i*20,s[0],s[1]||'','start')).join('')};
 const T_=100,D_=.5;
 mk(40,'(a) Continuous: inductor current never reaches zero',x=>{const ph=x%T_;return 1+(ph<D_*T_?ph/T_:(D_*T_-(ph-D_*T_))/T_)*1.0},[['i_L rises during t_on, falls during t_off','' ],['volt–second balance holds: V_on t_on = V_off t_off','tred']],1.7);
 mk(190,'(b) Boundary (critical) conduction: i_L just touches zero',x=>{const ph=x%T_;return ph<D_*T_?ph/T_*2:2*(1-(ph-D_*T_)/((1-D_)*T_))*D_},[['L = L_c : I_min = 0','tred'],['I_o = ΔI/2 at this boundary','']],1.2);
 mk(340,'(c) Discontinuous: the current is zero for part of the cycle',x=>{const ph=x%T_;return ph<30?ph/T_*2.4:Math.max(0,.72-(ph-30)/T_*1.6)},[['L < L_c: the output is no longer D V_s','' ],['the converter gain now depends on the load','tred']],1.7);
 return svg(900,470,b)})();
exports.pe_buckckt=(()=>{let b='<g transform="translate(24 0)">'+L(40,60,120,60)+`<path d="M120 52L136 60L120 68" fill="none"/>`+L(40,60,40,150)+L(40,150,300,150)
 +circ(40,105,14,'')+T(40,109,'V_s')+rect(120,46,34,28,'S')+L(154,60,200,60)+L(200,60,200,110)+`<path d="M192 110L208 110L200 126Z" fill="currentColor" stroke="none"/>`+L(192,126,208,126)+L(200,126,200,150)+T(218,124,'D','','start')
 +L(200,60,230,60)+rect(230,46,70,28,'L')+L(300,60,360,60)+L(360,60,360,80)+rect(344,80,32,30,'C')+L(360,110,360,150)+L(360,60,420,60)+L(420,60,420,80)+rect(404,80,32,30,'R')+L(420,110,420,150)+L(300,150,420,150)
 +T(250,24,'buck: S, diode D, inductor L, capacitor C','tacc')
 +T(480,70,'V_o = D V_s','tred','start')+T(480,92,'S on: L charges, i_L rises','','start')+T(480,112,'S off: D conducts, i_L falls','','start')+T(480,140,'C only smooths the voltage; ΔV_c = ΔI/(8fC)','','start')+'</g>';
 return svg(900,185,b)})();

// ---- inverter figures
exports.pe_inv1ph=(()=>{let b='';
 let a=panel(60,40,420,90,0,720,-1.3,1.3,'(a) Full-bridge inverter, square-wave: v_o = ±V_s'),p=a.p;
 const sq=x=>(x%360)<180?1:-1;
 b+=a.pre+path(Array.from({length:721},(_,i)=>[p.X(i),p.Y(sq(i))]),'red')+p.curve(x=>4/Math.PI*sinf(x),'acc',0,720).replace('<path','<path stroke-opacity=".6"')+ticks(p,[[180,'π'],[360,'2π'],[540,'3π']],p.Y(-1.3))
  +T(500,60,'v_o = Σ (4V_s / nπ) sin nωt, n = 1, 3, 5 …','tred','start')+T(500,84,'blue: the fundamental, peak 4V_s/π = 1.273 V_s','tacc','start')+T(500,108,'rms of v_o is V_s; of the fundamental 0.9 V_s','','start');
 const hb=y0=>{const q=P(60,y0,420,90,0,13,0,1.1);return q};
 const q=P(60,190,420,110,0,13,0,1.15);
 b+=T(60,180,'(b) Harmonic amplitudes relative to the fundamental: 1/n, odd only','tacc','start')+q.axes('n','');
 for(let n=1;n<=11;n+=2){b+=L(q.X(n),q.Y(0),q.X(n),q.Y(1/n),'stroke-width="6" class="acc"')+T(q.X(n),q.Y(0)+17,String(n))}
 b+=T(500,215,'Third harmonic is 33 %, fifth 20 %,','','start')+T(500,237,'seventh 14 %.','','start')+T(500,265,'THD of the square wave = 48.3 %','tred','start');
 return svg(900,340,b)})();
exports.pe_inv3ph=(()=>{let b='';const sq=(x,w)=>{const y=((x%360)+360)%360;return y<w?1:0};
 const pan=(y0,title,w,notes)=>{const a=panel(60,y0,420,150,0,360,-1.35,1.35,title),p=a.p;
  const ph=k=>x=>sq(x-120*k,w)*1;
  b+=a.pre;
  [0,1,2].forEach(k=>{const off=[0,0,0][k];b+=path(Array.from({length:361},(_,i)=>[p.X(i),p.Y(.15+ph(k)(i)*.25+(2-k)*.0)+(k-1)*-0+0]),'')});
  return {a,p}};
 // simpler: draw three gate-conduction bars + phase voltage
 const draw=(y0,title,w,notes)=>{const a=panel(60,y0,420,95,0,360,.3,1.3,title),p=a.p;b+=a.pre;
  [0,1,2].forEach(k=>{const base=1.15-.28*k;b+=path(Array.from({length:721},(_,i)=>{const x=i/2;return[p.X(x),p.Y(base-.2+(((x-120*k)%360+360)%360<w?.2:0))]}),k==0?'red':k==1?'acc':'')+T(p.X(364),p.Y(base-.1),'S'+(k*2+1),'','start')});
  // line voltage vab approx: top/bottom switch state
  const van=x=>{let t=0;[0,1,2].forEach(k=>{});return 0};
  notes.forEach((s,i)=>b+=T(560,y0+20+i*20,s[0],s[1]||'','start'));return p};
 draw(40,'(a) 180° conduction: each switch conducts for 180°, three switches on at any time',180,[['upper switches S1, S3, S5 shown;','' ],['lower ones are their complements','' ],['V_L(rms) = √(2/3) V_s = 0.816 V_s','tred'],['V_ph(rms) = √2 V_s / 3 = 0.471 V_s','tred']]);
 draw(170,'(b) 120° conduction: each switch conducts for 120°, two on at any time',120,[['a 60° gap between one switch turning','' ],['off and the next on prevents shoot-through','' ],['V_L(rms) = V_s / √2 = 0.707 V_s','tred'],['V_ph(rms) = V_s / √6 = 0.408 V_s','tred']]);
 return svg(900,310,b)})();
exports.pe_pwm=(()=>{let b='';
 const a=panel(60,40,420,130,0,360,-1.3,1.3,'(a) Sinusoidal PWM: compare a sine reference with a triangular carrier'),p=a.p;
 const tri=x=>{const t=((x/30)%1+1)%1;return t<.5?-1+4*t:3-4*t};
 const ref=x=>.8*sinf(x);
 b+=a.pre+path(Array.from({length:721},(_,i)=>[p.X(i/2),p.Y(tri(i/2))]),'').replace('<path','<path stroke-opacity=".5"')+p.curve(ref,'acc',0,360);
 const q=panel(60,230,420,70,0,360,-1.3,1.3,'(b) Output: +V_s when reference > carrier, −V_s otherwise');
 b+=q.pre+path(Array.from({length:1441},(_,i)=>{const x=i/4;return[q.p.X(x),q.p.Y(ref(x)>tri(x)?1:-1)]}),'red')
  +T(500,64,'M = A_r / A_c  (modulation index)','tred','start')+T(500,88,'fundamental peak = M V_s (M ≤ 1)','tred','start')+T(500,112,'carrier ratio N = f_c / f_o = 12 here','','start')+T(500,136,'harmonics move up to f_c and its multiples','','start')+T(500,160,'so a small filter removes them','','start');
 return svg(900,330,b)})();
