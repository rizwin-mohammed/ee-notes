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
