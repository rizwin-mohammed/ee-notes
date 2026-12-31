// synchronous machine figures
const {svg,T,L,dash,arr,dot,circ,rect,path,P,D,cross,cdot,zig,coilv,mach}=require('./figures-dc.js')._h;
const vec=(ox,oy,len,ang,cls,lab,dx=6,dy=-6,la='start')=>{const x=ox+len*Math.cos(ang*D),y=oy-len*Math.sin(ang*D);return arr(ox,oy,x,y,cls)+(lab?T(x+dx,y+dy,lab,cls==='red'?'tred':cls==='acc'?'tacc':'',la):'')};
const ept=(ox,oy,len,ang)=>[ox+len*Math.cos(ang*D),oy-len*Math.sin(ang*D)];

exports.sy_arfig=(()=>{let b='';
 const pane=(cx,title,fa,lab1,lab2)=>{let s=T(cx,22,title,'tacc')+circ(cx,125,70,'','style="fill:var(--bg)"')+circ(cx,125,45,'','style="fill:currentColor;fill-opacity:.1"');
  s+=T(cx,95,'N','tred')+T(cx,163,'S','tacc')+L(cx-8,115,cx+8,115,'stroke-opacity=".0"');
  s+=vec(cx,125,62,90,'acc','F_f',8,2);
  s+=fa(cx);
  s+=T(cx,225,lab1,'','middle')+T(cx,244,lab2,'tred','middle');return s};
 b+=pane(150,'(a) unity pf',cx=>vec(cx,125,50,0,'red','F_a',8,4),'armature MMF 90° to the field axis','cross-magnetising');
 b+=pane(450,'(b) zero pf lagging',cx=>vec(cx,125,50,-90,'red','F_a',8,10),'armature MMF opposes the field','demagnetising: terminal voltage falls');
 b+=pane(750,'(c) zero pf leading',cx=>vec(cx+14,125,42,90,'red','F_a',8,2),'armature MMF aids the field','magnetising: terminal voltage rises');
 return svg(900,262,b)})();

exports.sy_occscc=(()=>{const p=P(60,30,420,210,0,10,0,1.6);const occ=x=>1.55*(1-Math.exp(-x/3.3)),ag=x=>.4*x;
 const x1=2.9,x2=2.1;
 let b=p.axes('field current I_f','V per phase, I_a (per unit)')+p.curve(occ,'red',0,10)+p.curve(ag,'',0,4).replace('<path','<path stroke-dasharray="5 4"')+p.curve(x=>.62*x*.99,'acc',0,2.4)
  +L(p.X(0),p.Y(1),p.X(5),p.Y(1),dash+' stroke-opacity=".45"')
  +L(p.X(2.9),p.Y(0),p.X(2.9),p.Y(1),dash)+T(p.X(2.9),p.Y(0)+16,'I_f1','tred','middle')
  +L(p.X(1.6),p.Y(0),p.X(1.6),p.Y(.99),dash)+T(p.X(1.6),p.Y(0)+16,'I_f2','tacc','middle')
  +dot(p.X(1.6),p.Y(occ(1.6)))+L(p.X(1.6),p.Y(occ(1.6)),p.X(1.6),p.Y(.99),'class="red"')
  +T(p.X(10)+6,p.Y(1.5),'OCC','tred','start')+T(p.X(4)+6,p.Y(1.6)-6,'air-gap line','','start')+T(p.X(2.4)+4,p.Y(1.5),'SCC (straight)','tacc','start')
  +T(p.X(1.6)+8,p.Y(occ(1.6))+4,'E_oc','tred','start')
  +T(560,70,'I_f1: field current for rated V on open circuit','tred','start')+T(560,94,'I_f2: field current for rated I on short circuit','tacc','start')
  +T(560,128,'At the same I_f2:','','start')+T(560,150,'Z_s = E_oc / I_sc  (per phase)','','start')+T(560,176,'Saturated value: use the rated-V point.','','start')+T(560,198,'Unsaturated value: use the air-gap line.','','start');
 return svg(900,262,b)})();

exports.sy_potier=(()=>{const p=P(60,30,420,220,0,8,0,1.5);const occ=x=>1.45*(1-Math.exp(-x/2.6));const a=1.4,bb=.32;const zpf=x=>x<a?0:occ(x-a)-bb;
 let b=p.axes('field current I_f','terminal voltage V (pu)')+p.curve(occ,'red',0,8)+p.curve(x=>Math.max(0,zpf(x)),'acc',a,8)
  +L(p.X(0),p.Y(1),p.X(8),p.Y(1),dash+' stroke-opacity=".5"');
 // triangle: ZPF at V=1
 let x1=0;for(let x=a;x<8;x+=.01){if(zpf(x)>=1){x1=x;break}}
 b+=dot(p.X(x1),p.Y(1))+L(p.X(x1),p.Y(1),p.X(x1-a),p.Y(1),'class="acc"')+L(p.X(x1-a),p.Y(1),p.X(x1-a),p.Y(1+bb),'class="acc"')+L(p.X(x1-a),p.Y(1+bb),p.X(x1),p.Y(1),'class="acc"')
  +T(p.X(x1-a/2),p.Y(1)+16,'a','tacc','middle')+T(p.X(x1-a)-6,p.Y(1+bb/2),'b','tacc','end')
  +T(p.X(8)+6,p.Y(occ(8)),'OCC','tred','start')+T(p.X(8)+6,p.Y(zpf(8)),'ZPF curve','tacc','start')
  +T(560,70,'Potier triangle (blue):','tacc','start')+T(560,94,'a = field current to overcome armature reaction','','start')+T(560,114,'b = I_a X_l (leakage-reactance drop)','','start')+T(560,148,'The ZPF curve is the OCC shifted','','start')+T(560,168,'right by a and down by b.','','start')+T(560,198,'X_l = b / I_a','tacc','start');
 return svg(900,275,b)})();

exports.sy_mmf=(()=>{let b='';
 const o=[110,200],f1=140,fa=95,ex=90-37;
 const a1=[o[0]+f1,o[1]],e=[a1[0]+fa*Math.cos(ex*D),a1[1]-fa*Math.sin(ex*D)];
 b+=T(210,22,'MMF method (generator, lagging load)','tacc')+arr(o[0],o[1],a1[0],a1[1],'acc')+T(o[0]+f1/2,o[1]+18,'F_1','tacc','middle')+T(o[0]+f1/2,o[1]+36,'(for V + I R_a on the OCC)','','middle')
  +arr(a1[0],a1[1],e[0],e[1],'red')+T(e[0]+8,(a1[1]+e[1])/2,'F_a','tred','start')+arr(o[0],o[1],e[0],e[1],'acc')+T((o[0]+e[0])/2-8,(o[1]+e[1])/2-8,'F_f','tacc','end')
  +`<path d="M${a1[0]-22} ${a1[1]}A22 22 0 0 0 ${a1[0]+22*Math.cos(ex*D)*-1} ${a1[1]-22*Math.sin(ex*D)}" class="red"/>`+T(a1[0]-30,a1[1]-26,'90°+φ','tred','end')
  +T(480,70,'F_1 from the OCC for V + I R_a.','','start')+T(480,96,'F_a: field MMF that gives rated armature','','start')+T(480,116,'current on short circuit (from the SCC).','','start')+T(480,148,'Vector sum F_f = F_1 + F_a, with the angle','tacc','start')+T(480,168,'between the sides F_1 and F_a equal to 90° + φ','tacc','start')+T(480,188,'(lagging), 90° − φ (leading).','tacc','start')+T(480,220,'Then read E_f from the OCC at F_f.','tred','start');
 return svg(900,245,b)})();

exports.sy_salient=(()=>{let b='';
 const o=[80,130],S=2.1;
 // V horizontal 1.0 ->200px ; I at 36.87 lagging
 const V=200,I=140,ph=-36.87,Iv=ept(o[0],o[1],I,ph);
 b+=arr(o[0],o[1],o[0]+V,o[1],'acc')+T(o[0]+V+4,o[1]+16,'V','tacc','start')+arr(o[0],o[1],Iv[0],Iv[1],'')+T(Iv[0]+4,Iv[1]+14,'I','','start');
 // E_q' = V + jXq I : jXqI is perpendicular to I (rotate +90 from current) length .6*I
 const jq=ept(o[0]+V,o[1],.6*I,ph+90);b+=arr(o[0]+V,o[1],jq[0],jq[1],'red')+T(jq[0]+4,jq[1],'jX_qI','tred','start');
 b+=arr(o[0],o[1],jq[0],jq[1],'red')+T((o[0]+jq[0])/2-30,(o[1]+jq[1])/2-14,'E_q′','tred','end');
 const ang=Math.atan2(o[1]-jq[1],jq[0]-o[0])/D; // angle delta
 const ext=ept(o[0],o[1],(Math.hypot(jq[0]-o[0],jq[1]-o[1]))+ .4*I*.832,ang);
 b+=L(jq[0],jq[1],ext[0],ext[1],'class="red"')+T(ext[0]+4,ext[1]-4,'E_f','tred','start');
 b+=L(o[0],o[1],ext[0]+30*Math.cos(ang*D),ext[1]-30*Math.sin(ang*D),dash+' stroke-opacity=".5"')+T(ext[0]+34,ext[1]-30,'q-axis','','start');
 b+=`<path d="M${o[0]+60} ${o[1]}A60 60 0 0 0 ${o[0]+60*Math.cos(ang*D)} ${o[1]-60*Math.sin(ang*D)}" class="red"/>`+T(o[0]+70,o[1]-18,'δ','tred','start');
 b+=T(500,60,'Salient-pole generator (lagging):','tacc','start')+T(500,86,'1. Draw V and I (angle φ).','','start')+T(500,106,'2. Add jX_q·I to V: this gives E_q′,','','start')+T(500,126,'    whose direction is the q-axis and sets δ.','','start')+T(500,148,'3. Split I into I_d (⊥ q-axis) and I_q.','','start')+T(500,168,'4. Extend the q-axis by (X_d − X_q)·I_d','','start')+T(500,188,'    to reach E_f.','','start');
 return svg(900,250,b)})();

exports.sy_motorphasor=(()=>{let b='';
 const pane=(ox,title,ang,lab)=>{const o=[ox,120],V=170;let s=T(ox+90,22,title,'tacc','middle')+arr(o[0],o[1],o[0]+V,o[1],'acc')+T(o[0]+V+4,o[1]+4,'V','tacc','start');
  const Iv=ept(o[0],o[1],85,ang);
  // E_f = V - jXI : vector from V tip going to...  draw jXI from E_f tip to V tip
  const j=[Iv[0]-o[0],Iv[1]-o[1]];// I vector in screen
  // jXI : rotate I by +90 (screen: (x,y)->(-y,x) in math); screen y inverted
  const jx=ept(0,0,1,ang+90);const X=50;const jv=[jx[0]*X,jx[1]*X];
  const Ef=[o[0]+V-jv[0],o[1]-(-jv[1])*0];
  const efx=o[0]+V-(jv[0]),efy=o[1]+(-jv[1])*0 - (-(jx[1])*X*-1)*0;
  // compute in math coords
  const Vm=[V,0],Im=[85*Math.cos(ang*D),85*Math.sin(ang*D)],jm=[-X/85*Im[1]*1.0,X/85*Im[0]*1.0];
  const E=[Vm[0]-jm[0],Vm[1]-jm[1]];const Es=[o[0]+E[0],o[1]-E[1]];
  s+=arr(o[0],o[1],o[0]+Im[0],o[1]-Im[1],'')+T(o[0]+Im[0]+4,o[1]-Im[1]+4,'I','','start')+arr(o[0],o[1],Es[0],Es[1],'red')+T(Es[0]+4,Es[1]+14,'E_f','tred','start')+arr(Es[0],Es[1],o[0]+V,o[1],'acc')+T((Es[0]+o[0]+V)/2+6,(Es[1]+o[1])/2,'jX_sI','tacc','start');
  s+=T(ox+90,238,lab,'','middle');return s};
 b+=pane(20,'(a) under-excited',-30,'lagging pf, E_f < V cosδ')+pane(320,'(b) normal',0,'unity pf')+pane(620,'(c) over-excited',30,'leading pf, E_f large');
 return svg(900,252,b)})();

exports.sy_cp=(()=>{let b='';
 const o=[80,130],V=210;
 b+=arr(o[0],o[1],o[0]+V,o[1],'acc')+T(o[0]+V+4,o[1]+4,'V','tacc','start');
 const Ia=70;
 for(const [y,cl] of[[-45,''],[0,'red'],[45,'']]){const t=[o[0]+Ia,o[1]-y];b+=arr(o[0],o[1],t[0],t[1],cl)+(y===0?T(t[0]+4,t[1]+14,'I (unity)','tred','start'):y>0?T(t[0]+6,t[1]-2,'I (lagging)','','start'):T(t[0]+6,t[1]+14,'I (leading)','','start'))}
 b+=L(o[0]+Ia,o[1]-90,o[0]+Ia,o[1]+90,dash+' stroke-opacity=".5"')+T(o[0]+Ia+6,o[1]-84,'I cosφ = const','','start');
 // Ef locus: horizontal line at y = o.y + X*Ia (below)
 const yef=o[1]+75;b+=L(o[0]+40,yef,o[0]+V+60,yef,dash+' stroke-opacity=".5"')+T(o[0]+V+64,yef+4,'E_f tip','tred','start');
 for(const dx of[-30,25,90]){b+=arr(o[0]+V,o[1],o[0]+V+dx,yef,'red')}
 b+=T(500,70,'Constant power, constant V:','tacc','start')+T(500,96,'the tip of I slides on a vertical line,','','start')+T(500,116,'the tip of E_f on a horizontal line.','','start')+T(500,150,'Larger E_f ⇒ leading current ⇒','','start')+T(500,170,'over-excited motor supplies vars.','','start')+T(500,200,'|I| is smallest at unity pf: V-curve minimum.','tred','start');
 return svg(900,250,b)})();

exports.sy_sc=(()=>{const p=P(60,30,440,210,0,1.5,0,8);
 const env=t=>1+(3.3-1)*Math.exp(-t/.8)+(6.7-3.3)*Math.exp(-t/.05);
 let b=p.axes('time (s)','envelope of the AC component (pu)')+p.curve(env,'red',0,1.5)+L(p.X(0),p.Y(1),p.X(1.5),p.Y(1),dash)+L(p.X(0),p.Y(3.3),p.X(.8),p.Y(3.3),dash)+L(p.X(0),p.Y(6.7),p.X(.12),p.Y(6.7),dash)
  +T(p.X(1.5)+6,p.Y(1)+4,'1/X_d (steady)','','start')+T(p.X(.82),p.Y(3.3)+4,'1/X_d′ (transient)','','start')+T(p.X(.14),p.Y(6.7)+4,'1/X_d″ (subtransient)','','start')
  +T(p.X(.05),p.Y(7.6),'T_d″ (≈ cycles)','tred','start')+T(p.X(.55),p.Y(2.2)-4,'T_d′ (≈ seconds)','tred','start')
  +T(600,80,'Three stages of the fault current:','tacc','start')+T(600,104,'sub-transient: damper + field both oppose','','start')+T(600,124,'transient: damper current has died','','start')+T(600,144,'steady: full armature reaction','','start')+T(600,176,'A DC offset of up to the peak of the','','start')+T(600,196,'sub-transient current is added, and decays','','start')+T(600,216,'with the armature time constant.','','start');
 return svg(900,262,b)})();

exports.sy_lamps=(()=>{let b='';
 b+=T(180,22,'Three-dark-lamp method','tacc','middle');
 const ys=[60,100,140],nm=['R','Y','B'];
 for(let i=0;i<3;i++){b+=L(40,ys[i],90,ys[i])+T(30,ys[i]+4,nm[i],'','end')+L(250,ys[i],300,ys[i])+T(310,ys[i]+4,nm[i]+'′','','start');
  b+=L(90,ys[i],140,ys[i])+circ(170,ys[i],14)+L(160,ys[i]-10,180,ys[i]+10)+L(160,ys[i]+10,180,ys[i]-10)+L(184,ys[i],250,ys[i])}
 b+=T(65,175,'running bus','','middle')+T(275,175,'incoming machine','','middle')
  +T(180,210,'All three dark together: voltage, frequency and phase equal.','','middle')
  +T(520,60,'Lamps across the open switch:','tacc','start')+T(520,86,'dark: in step (close at the middle of the dark).','','start')+T(520,106,'flicker: frequency differs by the flicker rate.','','start')+T(520,136,'Cross-connected ("two bright, one dark"):','tacc','start')+T(520,162,'gives the sequence: lamps light in rotation if the','','start')+T(520,182,'frequency is high, in reverse rotation if low.','','start')+T(520,212,'A synchroscope shows the same on a dial.','','start');
 return svg(900,235,b)})();

exports.sy_slip=(()=>{const p=P(60,30,500,200,0,10,-2,2);
 const w=x=>(1.1+.45*Math.cos(x*.9))*Math.sin(x*14);
 let pts=[];for(let i=0;i<=800;i++){const x=i/80;pts.push([p.X(x),p.Y(w(x))])}
 let b=p.axes('time','armature current (oscillogram, slip ≈ 1 %)')+path(pts,'acc').replace('class="acc"','class="acc" stroke-opacity=".55"')
  +p.curve(x=>1.1+.45*Math.cos(x*.9),'red',0,10)+p.curve(x=>-(1.1+.45*Math.cos(x*.9)),'red',0,10)
  +T(p.X(5.6),p.Y(1.55)+16,'I_max (q-axis: low X_q)','tred','start')+T(p.X(2.2),p.Y(-1.55)-14,'I_min (d-axis: high X_d)','tred','start')
  +T(620,80,'Slip test:','tacc','start')+T(620,104,'X_d = V_max / I_min','','start')+T(620,124,'X_q = V_min / I_max','','start')+T(620,156,'The terminal-voltage envelope varies','','start')+T(620,176,'opposite to the current envelope.','','start');
 return svg(900,262,b)})();

exports.sy_hunt=(()=>{const p=P(60,30,440,180,0,10,-1,1.4);
 let b=p.axes('time','load angle δ')+L(p.X(0),p.Y(.4),p.X(10),p.Y(.4),dash)+T(p.X(10)+6,p.Y(.4)+4,'δ₀','','start')+p.curve(x=>.4+.9*Math.exp(-x/3)*Math.cos(x*2.1),'red',0,10)+p.curve(x=>.4+.9*Math.exp(-x/30)*Math.cos(x*2.1),'',0,10)
  +T(p.X(6.2),p.Y(1.12),'no damper (almost undamped)','','start')+T(p.X(3.6),p.Y(-.45),'with damper bars (decays)','tred','start')
  +T(580,70,'A disturbance makes the rotor swing about δ₀','','start')+T(580,92,'at the natural frequency','','start')+T(580,124,'f_n = (1/2π) √( P_sy ω_s / (J ω_s²))','tacc','start')+T(580,150,'where P_sy = dP/dδ  (synchronising power)','','start')+T(580,182,'The damper bars (induction-motor action)','','start')+T(580,202,'produce a torque opposing the relative motion.','','start');
 return svg(900,245,b)})();

exports.sy_rotfield=(()=>{let b='';
 const inst=[0,60,120,180];
 inst.forEach((t,i)=>{const cx=110+i*220,cy=130;b+=T(cx,22,'ωt = '+t+'°','tacc','middle')+circ(cx,cy,3);
  const ang=[0,120,240];const mag=ang.map(a=>Math.cos((t-a)*D));
  const cl=['','',''];
  // component vectors laid head to tail
  let px=cx,py=cy;const sc=55;
  ang.forEach((a,k)=>{const m=mag[k]*sc;const e=[px+m*Math.cos(a*D),py-m*Math.sin(a*D)];b+=arr(px,py,e[0],e[1],cl[k]);px=e[0];py=e[1]});
  b+=arr(cx,cy,px,py,'red')+L(cx,cy,cx+85,cy,dash+' stroke-opacity=".3"')+T(cx,cy+95,'resultant 1.5 F_m at '+t+'°','','middle')});
 b+=T(450,252,'black: the three phase MMFs F_m cos(ωt − 120k)° on axes 0°, 120°, 240°, added head to tail. Red: their sum, constant at 1.5 F_m, rotating at ω.','','middle');
 return svg(900,268,b)})();

// winding factor against harmonic order: slot harmonics repeat the fundamental
exports.sy_slotharm=(()=>{let b='';
 const p=P(60,40,780,170,0,26,0,1.1);
 b+=p.axes('n','|k_w|');
 const ns=[1,5,7,11,13,17,19,23,25];
 const kw=n=>{const be=30*D,m=2;const kd=Math.sin(m*n*be/2)/(m*Math.sin(n*be/2));const kp=Math.cos(n*be/2);return Math.abs(kd*kp)};
 ns.forEach(n=>{const v=kw(n);const slot=(n%12===1||n%12===11);
  b+=rect(p.X(n)-9,p.Y(v),18,p.Y(0)-p.Y(v),slot?'red':'acc',.55)+T(p.X(n),p.Y(0)+16,String(n),'','middle')+T(p.X(n),p.Y(v)-5,v.toFixed(2),slot?'tred':'tacc','middle')});
 b+=T(p.X(3),p.Y(1.05),'belt harmonics 5, 7, 17, 19: strongly cut','tacc','start')+T(p.X(10),p.Y(1.05)+0,'','','start')+T(p.X(14.5),p.Y(1.05),'slot harmonics 11, 13, 23, 25: full size','tred','start');
 return svg(900,235,b)})();
