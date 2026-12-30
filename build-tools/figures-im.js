// induction machine figures
const {svg,T,L,dash,arr,dot,circ,rect,path,P,D,cross,cdot,zig,coilv,mach}=require('./figures-dc.js')._h;
const res=(x,y,w)=>zig(x,y,w,3,6);
const ind=(x,y,w,n=4)=>{let s=`<path d="M${x} ${y}`;const r=w/n/2;for(let i=0;i<n;i++)s+=`a${r} ${r} 0 0 1 ${2*r} 0`;return s+`" class=""/>`};

exports.im_construct=(()=>{let b='';
 b+=T(190,22,'(a) squirrel-cage rotor','tacc')+circ(190,125,85,'','style="fill:var(--bg)"')+circ(190,125,60,'','style="fill:currentColor;fill-opacity:.12"');
 for(let i=0;i<20;i++){const a=i*18*D,x=190+52*Math.cos(a),y=125-52*Math.sin(a);b+=circ(x,y,3.2,'','style="fill:currentColor;fill-opacity:.7"')}
 for(let i=0;i<24;i++){const a=i*15*D;b+=L(190+85*Math.cos(a),125-85*Math.sin(a),190+72*Math.cos(a),125-72*Math.sin(a))}
 b+=circ(190,125,14)+T(190,129,'shaft','','middle')+T(190,235,'bars short-circuited by end rings:','','middle')+T(190,252,'no slip rings, no brushes','','middle');
 b+=T(620,22,'(b) wound rotor with slip rings','tacc')+circ(620,125,85,'','style="fill:var(--bg)"')+circ(620,125,60,'','style="fill:currentColor;fill-opacity:.12"');
 for(let i=0;i<9;i++){const a=i*40*D,x=620+52*Math.cos(a),y=125-52*Math.sin(a);b+=circ(x,y,3.2,'','style="fill:currentColor;fill-opacity:.7"')}
 b+=circ(620,125,14)+L(634,125,700,125,'stroke-width="3"')+rect(700,105,22,40,'',.2)+L(722,115,760,115)+L(722,135,760,135)+res(760,115,60).replace('class=""','class="red"')+T(790,95,'R_ext','tred','middle')+L(820,115,820,135)+L(760,135,820,135)
 +T(620,235,'phase windings to slip rings: external','','middle')+T(620,252,'resistance for starting and speed control','','middle');
 return svg(900,268,b)})();

exports.im_thev=(()=>{let b='';
 b+=T(200,22,'(a) per-phase circuit','tacc')+circ(40,95,3)+L(40,95,70,95)+res(70,95,44)+ind(114,95,44,2)+T(92,76,'R1','','middle')+T(136,76,'X1','','middle')+L(158,95,260,95)+dot(200,95)+L(200,95,200,115)+res(200,115,0)+T(214,140,'Xm','','start')+L(260,95,320,95)+res(320,95,50)+ind(370,95,44,2)+T(345,76,"R2'/s",'','middle')+T(392,76,"X2'",'','middle')+L(414,95,430,95)+L(430,95,430,175)+L(40,175,430,175)+L(40,95,40,175)+T(28,140,'V1','','end')
 +L(200,115,200,175)+rect(190,125,20,35,'',.1)
 +T(660,22,'(b) Thevenin equivalent at the rotor branch','tacc')+circ(520,95,3)+L(520,95,550,95)+res(550,95,44)+ind(594,95,44,2)+T(572,76,'Rth','','middle')+T(616,76,'Xth','','middle')+L(638,95,680,95)+res(680,95,50)+ind(730,95,44,2)+T(705,76,"R2'/s",'','middle')+T(752,76,"X2'",'','middle')+L(774,95,790,95)+L(790,95,790,175)+L(520,175,790,175)+L(520,95,520,175)+T(508,140,'Vth','','end')
 +T(450,230,'Vth = V1·Xm/(X1+Xm),  Zth = jXm(R1+jX1)/(R1+j(X1+Xm))','','middle');
 return svg(900,250,b)})();

exports.im_regimes=(()=>{const p=P(60,25,500,230,-1,2,-2.2,2.2);
 const sm=.2;const T_=s=>2/(s/sm+sm/s);
 let b=L(p.X(0),p.Y(2.2),p.X(0),p.Y(-2.2))+L(p.X(-1),p.Y(0),p.X(2),p.Y(0))+T(p.X(2)+6,p.Y(0)+4,'slip s','','start')+T(p.X(0)+6,p.Y(2.1),'torque','','start')
  +p.curve(s=>Math.abs(s)<.003?0:T_(s)*1.0,'acc',.003,2)+p.curve(s=>Math.abs(s)<.003?0:T_(s),'acc',-1,-.003)
  +L(p.X(1),p.Y(-2.2),p.X(1),p.Y(2.2),dash+' stroke-opacity=".4"')+T(p.X(1),p.Y(-2.2)+14,'s = 1 (standstill)','','middle')
  +T(p.X(-.5),p.Y(1.3),'GENERATING','tred','middle')+T(p.X(.5),p.Y(1.6),'MOTORING','tred','middle')+T(p.X(1.5),p.Y(1.0),'PLUGGING','tred','middle')
  +T(p.X(-.5),p.Y(1.0),'s < 0, N > Ns','','middle')+T(p.X(.5),p.Y(1.3),'0 < s < 1','','middle')+T(p.X(1.5),p.Y(.7),'s > 1, N < 0','','middle')
  +T(600,70,'Three regimes of the same machine:','tacc','start')+T(600,98,'s < 0: above synchronous speed, the torque','','start')+T(600,118,'reverses, the machine is a generator.','','start')+T(600,148,'0 < s < 1: motoring.','','start')+T(600,176,'s > 1: rotor driven backwards, or the supply','','start')+T(600,196,'sequence reversed: plugging (braking).','','start');
 return svg(900,275,b)})();

exports.im_circle=(()=>{let b='';
 const o=[110,225],O1=[135,165],A=[300,85],cx=236.9,cy=165,r=101.9;
 const Pt=[cx+r*Math.cos(75*D),cy-r*Math.sin(75*D)];
 b+=circ(cx,cy,r,'','style="fill:none"')+arr(o[0],o[1],o[0],o[1]-190,'')+T(o[0]+4,o[1]-192,'V (reference)','','start')
  +L(o[0],cy,cx+r,cy,dash+' stroke-opacity=".5"')+T(cx+r+6,cy+4,'diameter','','start')
  +dot(...O1)+T(O1[0]-6,O1[1]+14,"O′ (no load)",'','end')+dot(...A)+T(A[0]+8,A[1]+4,'A (blocked rotor)','','start')+dot(...Pt)+T(Pt[0]+8,Pt[1]-4,'P (load)','tred','start')
  +arr(o[0],o[1],O1[0],O1[1],'acc')+arr(o[0],o[1],A[0],A[1],'acc')+arr(o[0],o[1],Pt[0],Pt[1],'red')
  +T(o[0]+8,o[1]+16,'O','','start')+L(O1[0],O1[1],A[0],A[1],dash)+T((O1[0]+A[0])/2,(O1[1]+A[1])/2+18,'output line O′A','','middle')
  +L(Pt[0],Pt[1],Pt[0],o[1],dash+' stroke-opacity=".5"')+T(Pt[0]+4,o[1]-6,'input power ∝ vertical height','','start')
  +T(560,50,'Circle diagram (per phase):','tacc','start')+T(560,78,'centre on the horizontal line through O′','','start')+T(560,98,'O O′ = no-load current (no-load test)','','start')+T(560,118,'O A = blocked-rotor current at rated V','','start')+T(560,138,'O′A = output (shaft power) line','','start')+T(560,168,'Vertical through P: input power.','','start')+T(560,188,'Segments of it between the lines give','','start')+T(560,208,'the output and the losses.','','start');
 return svg(900,285,b)})();

exports.im_starters=(()=>{let b='';
 const sup=(x,y)=>L(x,y,x+60,y)+L(x,y+20,x+60,y+20)+L(x,y+40,x+60,y+40);
 b+=T(130,22,'(a) autotransformer','tacc')+sup(20,50)+L(80,50,130,50)+L(80,70,130,70)+L(80,90,130,90)+rect(130,40,40,60,'',.12)+T(150,74,'auto','','middle')+L(170,50,210,50)+L(170,70,210,70)+L(170,90,210,90)+mach(235,70,'IM',22)+T(130,125,'tap x: motor V = xV, supply I = x²·I_sc','','middle');
 b+=T(450,22,'(b) star-delta','tacc')+sup(340,50)+L(400,50,440,50)+L(400,70,440,70)+L(400,90,440,90)+rect(440,45,40,50,'',.12)+T(460,74,'S/D','','middle')+mach(530,70,'IM',22)+T(450,125,'start: star (V/√3 per phase)','','middle')+T(450,143,'run: delta (full V)','','middle');
 b+=T(750,22,'(c) rotor resistance','tacc')+mach(700,70,'IM',22)+L(722,70,760,70)+res(760,70,50).replace('class=""','class="red"')+T(785,52,'R_ext','tred','middle')+L(810,70,830,70)+L(830,70,830,90)+L(760,90,830,90)+T(780,125,'wound rotor: R_ext cut out as the','','middle')+T(780,143,'speed rises (higher T_st, lower I_st)','','middle');
 b+=T(450,200,'In (a) and (b) the stator voltage is reduced at start; in (c) the rotor circuit is changed.','','middle');
 return svg(900,222,b)})();

exports.im_voltage=(()=>{const p=P(60,25,440,215,0,1,0,2.2);const sm=.25;const Tf=(s,v)=>v*v*2/(s/sm+sm/s);
 let b=p.axes('speed N / Ns','torque')+p.curve(x=>Tf(1-x,1),'acc',0,.995)+p.curve(x=>Tf(1-x,.8),'',0,.995)+p.curve(x=>Tf(1-x,.6),'',0,.995)+p.curve(x=>.3+1.5*x*x,'red',0,1)
  +T(p.X(.8),p.Y(Tf(.2,1))-8,'V rated','tacc','start')+T(p.X(.8),p.Y(Tf(.2,.8))-8,'0.8 V','','start')+T(p.X(.8),p.Y(Tf(.2,.6))-8,'0.6 V','','start')+T(p.X(.62),p.Y(1.35),'fan load','tred','start')
  +T(560,70,'Torque ∝ V² at each slip.','tacc','start')+T(560,96,'With a fan-type load the operating point','','start')+T(560,116,'moves only over a small speed range as V falls,','','start')+T(560,136,'and the rotor current rises (the slip power','','start')+T(560,156,'is lost in the rotor): poor efficiency.','','start');
 return svg(900,262,b)})();

exports.im_poles=(()=>{let b='';
 const pane=(ox,title,rev,lab)=>{let s=T(ox+150,22,title,'tacc','middle')+L(ox,100,ox+60,100)+T(ox-8,104,'line','','end');
  s+=`<rect x="${ox+60}" y="70" width="90" height="60" rx="8" style="fill:currentColor;fill-opacity:.08"/>`+T(ox+105,105,'half A','','middle')+`<rect x="${ox+170}" y="70" width="90" height="60" rx="8" style="fill:currentColor;fill-opacity:.08"/>`+T(ox+215,105,'half B','','middle')+L(ox+150,100,ox+170,100)+L(ox+260,100,ox+300,100)
  s+=arr(ox+75,60,ox+135,60,'red')+(rev?arr(ox+245,60,ox+185,60,'acc'):arr(ox+185,60,ox+245,60,'red'));
  s+=T(ox+150,155,lab,'','middle');return s};
 b+=pane(30,'(a) both halves in the same sense',0,'4 poles: N_s = 120f/4')+pane(480,'(b) one half reversed',1,'2 poles: N_s = 120f/2 (double speed)');
 b+=T(450,215,'Reversing the current in half the winding of every phase changes the number of poles (consequent-pole method).','','middle')+T(450,235,'Speed ratio 2:1. Torque or power is constant depending on the connection of the winding.','','middle');
 return svg(900,250,b)})();

exports.im_kramer=(()=>{let b='';
 b+=mach(120,110,'IM',30,'acc')+T(120,160,'wound-rotor induction motor','','middle')+L(150,100,230,100)+rect(230,80,70,40,'',.1)+T(265,105,'rectifier','','middle')+L(300,100,360,100)+rect(360,80,90,40,'',.1)+T(405,105,'DC link + L','','middle')+L(450,100,500,100)+mach(530,100,'DC M',26,'acc')
  +T(530,66,'(Kramer: DC motor on the shaft)','','middle')+L(450,100,450,170)+L(450,170,600,170)+rect(600,150,100,40,'',.1)+T(650,175,'inverter','','middle')+L(700,170,760,170)+T(770,174,'supply','','start')+T(560,208,'(static Kramer: inverter returns slip power to the supply)','','middle');
 b+=T(120,22,'Slip power P_s = sP_g from the rotor is not wasted.','tacc','start')+T(120,44,'It is rectified and returned, so the speed is controlled by the DC link voltage.','','start');
 return svg(900,230,b)})();

exports.im_selfexc=(()=>{const p=P(60,25,380,200,0,10,0,10);const f=x=>9*(1-Math.exp(-x/2))+.5*Math.min(1,x/.2);
 let xi=7;for(let x=3;x<10;x+=.01){if(f(x)<=1.15*x){xi=x;break}}
 let b=p.axes('magnetising current I_m','V (phase)')+p.curve(f,'red',0,10)+L(p.X(0),p.Y(0),p.X(1.15),p.Y(10),'class="acc"')+L(p.X(0),p.Y(0),p.X(10),p.Y(1.15*10),'').replace('<line','<line style="display:none"')
  +L(p.X(0),p.Y(0),p.X(8.7),p.Y(10),dash)+dot(p.X(xi),p.Y(1.15*xi))
  +T(p.X(1.15)+8,p.Y(9.6),'C too small: steeper than the curve, no build-up','tacc','start')+T(p.X(xi)+8,p.Y(1.15*xi)+22,'operating point (C adequate)','','start')+T(p.X(10)+6,p.Y(9),'magnetisation curve','tred','start')
  +T(580,70,'Self-excited induction generator:','tacc','start')+T(580,96,'residual flux gives a small voltage;','','start')+T(580,116,'the capacitor current I_m = V/X_C raises it.','','start')+T(580,146,'The voltage settles where the capacitor line','','start')+T(580,166,'(slope X_C) meets the magnetisation curve.','','start');
 return svg(900,252,b)})();

exports.im_deepbar=(()=>{const p=P(60,25,360,190,0,1,0,1.4);
 let b=p.axes('depth in the bar (0 = air-gap side)','current density')+p.curve(x=>.15+1.1*Math.exp(-4.5*(1-x)),'red',0,1)+p.curve(x=>.55+.1*x,'acc',0,1)
  +T(p.X(.45),p.Y(.25),'at start (s = 1)','tred','start')+T(p.X(.12),p.Y(.5),'at running slip','tacc','start')
  +T(520,70,'At start the rotor frequency is the supply frequency:','','start')+T(520,92,'skin effect crowds current to the top of','','start')+T(520,112,'the bar: higher resistance, lower reactance.','','start')+T(520,142,'At low slip (1–3 Hz) the current spreads','','start')+T(520,162,'over the whole bar: low resistance.','','start');
 return svg(900,245,b)})();

exports.im_crawl=(()=>{const p=P(60,25,480,200,0,1,-.6,1.8);
 const T1=x=>{const s=1-x,sm=.2;return 2/(s/sm+sm/s)};
 const h7=x=>.18/(1+((x-1/7)/.03)**2)*1.0 - .12/(1+((x-1/7)/.03)**2) * 0 ;
 let b=p.axes('speed N / Ns','torque')+L(p.X(0),p.Y(0),p.X(1),p.Y(0),'stroke-opacity=".4"')+p.curve(x=>T1(x)+.35*Math.sin(Math.PI*Math.min(1,x*7))*(x<1/7?-1:0)+.18/(1+((x-1/7)/.03)**2)-.2/(1+((x+1/5)/.03)**2),'red',0,.99)+p.curve(x=>T1(x)*0+.45,'','','').replace(/<path[^>]*\/>/,'')
  +p.curve(x=>.2+0*x,'',0,0)
  +L(p.X(1/7),p.Y(-.6),p.X(1/7),p.Y(1.8),dash+' stroke-opacity=".5"')+T(p.X(1/7)+4,p.Y(-.5),'Ns/7: crawling','tred','start')
  +T(p.X(.6),p.Y(1.0),'fundamental','','start')+T(600,70,'The 7th space harmonic rotates forward at Ns/7;','','start')+T(600,90,'its torque can add a dip in the torque-speed curve.','','start')+T(600,120,'If the load torque cuts the curve there the motor','','start')+T(600,140,'settles at about Ns/7 (crawling).','','start')+T(600,170,'The 5th harmonic is backward (Ns/5).','','start');
 return svg(900,252,b)})();

exports.im_phasor=(()=>{let b='';
 const o=[100,215],pv=(len,th)=>[o[0]+len*Math.sin(th*D),o[1]-len*Math.cos(th*D)];
 const I0=pv(70,78),I2=pv(125,35),I1=[I0[0]+I2[0]-o[0],I0[1]+I2[1]-o[1]];
 b+=arr(o[0],o[1],o[0],o[1]-185,'acc')+T(o[0]+4,o[1]-187,'V1','tacc','start')
  +arr(o[0],o[1],I0[0],I0[1],'')+T(I0[0]+6,I0[1]+4,'I0','','start')+arr(o[0],o[1],I2[0],I2[1],'red')+T(I2[0]+6,I2[1]+4,"I2′",'tred','start')
  +arr(o[0],o[1],I1[0],I1[1],'')+T(I1[0]+6,I1[1],'I1 = I0 + I2′','','start')+L(I0[0],I0[1],I1[0],I1[1],dash+' stroke-opacity=".5"')+L(I2[0],I2[1],I1[0],I1[1],dash+' stroke-opacity=".5"')
  +`<path d="M${o[0]} ${o[1]-45}A45 45 0 0 1 ${o[0]+45*Math.sin(50*D)} ${o[1]-45*Math.cos(50*D)}" class="acc"/>`+T(o[0]+18,o[1]-52,'φ','tacc','start')
  +T(420,60,'Phasor diagram (approximate circuit):','tacc','start')+T(420,86,"I2′ = V1 / [(R1 + R2′/s) + j(X1 + X2′)], lagging V1",'','start')+T(420,110,'I0 = V1 (1/R_c − j/X_m)  (no-load current)','','start')+T(420,134,'I1 = I0 + I2′, power factor cos φ','','start')+T(420,166,'At light load the pf is low (I0 dominates).','tred','start');
 return svg(900,235,b)})();
