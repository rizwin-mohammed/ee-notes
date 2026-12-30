// additional transformer figures
const {svg,T,L,dash,arr,dot,circ,rect,path,P,D,cross,cdot,zig,coilv,mach}=require('./figures-dc.js')._h;
const res=(x,y,w)=>zig(x,y,w,3,6);
const meter=(x,y,s)=>circ(x,y,13,'','style="fill:var(--bg)"')+T(x,y+5,s,'','middle');
const tcore=(x,y,w,h)=>rect(x,y,w,h,'',.12);
const wind=(x,y,h,n=5)=>coilv(x,y,h,n,7);

exports.tr_noload=(()=>{let b='';
 const o=[220,215];
 b+=arr(o[0],o[1],o[0],o[1]-170,'acc')+T(o[0]+6,o[1]-165,'V1 (leads the flux by 90°)','tacc','start')
  +arr(o[0],o[1],o[0]+150,o[1],'red')+T(o[0]+154,o[1]+4,'Φ (reference)','tred','start')
  +arr(o[0],o[1],o[0]-95,o[1]-120,'red')+T(o[0]-100,o[1]-124,'E1 = −V1 (opposes)','tred','end')
  +arr(o[0],o[1],o[0]+95,o[1],'')+T(o[0]+95,o[1]+18,'Im (in phase with Φ)','','middle')
  +arr(o[0],o[1],o[0],o[1]-50,'')+T(o[0]-6,o[1]-30,'Ic','','end')
  +arr(o[0],o[1],o[0]+95,o[1]-50,'acc')+T(o[0]+100,o[1]-50,'I0','tacc','start')
  +L(o[0]+95,o[1],o[0]+95,o[1]-50,dash)+L(o[0],o[1]-50,o[0]+95,o[1]-50,dash)
  +`<path d="M${o[0]} ${o[1]-70}A70 70 0 0 1 ${o[0]+70*Math.sin(62*D)} ${o[1]-70*Math.cos(62*D)}" class="acc"/>`+T(o[0]+28,o[1]-76,'φ0','tacc','start')
  +T(560,70,'No-load phasor diagram:','tacc','start')+T(560,96,'Ic is in phase with V1: it supplies the core loss.','','start')+T(560,116,'Im is in phase with the flux: it sets up the flux.','','start')+T(560,146,'I0 = Ic + Im (a few percent of full-load current).','','start')+T(560,166,'Core loss  P0 = V1 I0 cosφ0.','','start')+T(560,196,'cosφ0 is small (0.1 to 0.2): Im is much larger than Ic.','tred','start');
 return svg(900,248,b)})();

exports.tr_tests=(()=>{let b='';
 b+=T(210,22,'(a) open-circuit test (LV side supplied)','tacc','middle')+L(30,60,90,60)+L(30,180,90,180)+meter(60,120,'~')+L(90,60,140,60)+meter(120,60,'W')+L(150,60,200,60)+meter(180,60,'A')+L(210,60,260,60)+L(90,180,260,180)
  +L(260,60,260,95)+coilv(260,95,50,3,7)+L(260,145,260,180)+meter(100,125,'V')+L(100,60,100,112)+L(100,138,100,180)
  +L(330,95,330,145)+coilv(330,95,50,3,7)+T(380,125,'HV open','','start')+rect(250,90,100,60,'',.05)
  +T(210,215,'Reads P_oc, I_0, V_oc: core loss and shunt branch','','middle');
 b+=T(690,22,'(b) short-circuit test (HV side supplied)','tacc','middle')+L(520,60,580,60)+L(520,180,580,180)+meter(550,120,'~')+L(580,60,630,60)+meter(610,60,'W')+L(640,60,690,60)+meter(670,60,'A')+L(700,60,750,60)+L(580,180,750,180)
  +L(750,60,750,95)+coilv(750,95,50,3,7)+L(750,145,750,180)+meter(590,125,'V')+L(590,60,590,112)+L(590,138,590,180)
  +L(820,95,820,145)+coilv(820,95,50,3,7)+L(820,95,850,95)+L(820,145,850,145)+L(850,95,850,145)+T(790,172,'LV shorted','','middle')+rect(740,90,100,60,'',.05)
  +T(690,215,'Reads P_sc, I_sc, V_sc: copper loss and series branch','','middle');
 return svg(900,235,b)})();

exports.tr_sumpner=(()=>{let b='';
 b+=L(40,70,120,70)+L(40,190,120,190)+meter(80,130,'~')+L(120,70,150,70)+meter(165,70,'W1')+L(180,70,230,70)+L(230,70,230,100)+L(120,190,230,190)
  +rect(230,90,70,70,'',.1)+T(265,130,'T1','','middle')+L(230,100,230,70)+L(230,70,330,70)+L(230,190,330,190)+L(230,160,230,190)+rect(330,90,70,70,'',.1)+T(365,130,'T2','','middle')+L(330,100,330,70)+L(330,160,330,190)
  +L(300,110,330,110,'class="red"')+L(300,140,330,140,'class="red"')
  +L(400,110,470,110)+L(470,110,470,80)+meter(500,80,'W2')+L(513,80,560,80)+meter(585,80,'A')+L(598,80,640,80)+L(400,150,640,150)+L(640,80,640,150)
  +circ(700,115,22)+T(700,120,'V_s','','middle')+L(640,95,678,105)+L(640,135,678,125)
  +T(160,225,'primaries in parallel: W1 = 2 P_i','tacc','middle')+T(560,185,'secondaries in opposition, low voltage V_s circulates full-load current: W2 = 2 P_cu','tred','middle');
 return svg(900,250,b)})();

exports.tr_pol=(()=>{let b='';
 const tr=(x,add)=>{let s=rect(x,60,60,110,'',.12)+T(x+30,115,'1 2 | 3 4','','middle');
  s+=L(x-30,70,x,70)+L(x-30,160,x,160)+meter(x-60,115,'~')+L(x-60,70,x-60,102)+L(x-60,128,x-60,160)+L(x-60,70,x-30,70)+L(x-60,160,x-30,160)
  s+=circ(x+60,70,3)+circ(x+60,160,3)+T(x+72,74,add?'3':'3','','start')+T(x+72,164,'4','','start');
  return s};
 b+=T(200,22,'(a) V3 = V1 − V2: subtractive polarity','tacc','middle')+tr(120,0)+L(180,70,230,70)+L(230,70,230,115)+meter(230,128,'V')+L(230,141,230,175)+L(230,175,180,175)
  +T(200,215,'terminals 1 and 3 joined: V reads V1 − V2','','middle')
  +T(650,22,'(b) V3 = V1 + V2: additive polarity','tacc','middle')+tr(570,1)+L(630,70,680,70)+L(680,70,680,115)+meter(680,128,'V')+L(680,141,680,175)+L(680,175,630,175)
  +T(650,215,'terminals 1 and 4 joined: V reads V1 + V2','','middle');
 return svg(900,235,b)})();

exports.tr_dy11=(()=>{let b='';
 b+=T(190,22,'Dy11 winding connections','tacc','middle');
 for(let i=0;i<3;i++){const x=70+i*90;b+=rect(x-8,60,16,150,'',.15)+wind(x-20,90,50,4)+T(x-34,115,'AB BC CA'.split(' ')[i],'tacc','end')+wind(x+20,140,50,4)+T(x+34,170,['a','b','c'][i],'tred','start')}
 b+=T(190,235,'HV: delta (coils AB, BC, CA)   LV: star (a, b, c to neutral n)','','middle');
 // phasors
 const o=[640,175];
 const vecA=(len,ang,cls,lab,dx,dy)=>{const x=o[0]+len*Math.cos(ang*D),y=o[1]-len*Math.sin(ang*D);return arr(o[0],o[1],x,y,cls)+T(x+dx,y+dy,lab,cls==='red'?'tred':cls==='acc'?'tacc':'','middle')};
 b+=T(640,22,'Phasors: V_an is in phase with V_AB','tacc','middle')
  +vecA(95,90,'acc','V_AN',0,-8)+vecA(95,-30,'acc','V_BN',22,6)+vecA(95,210,'acc','V_CN',-22,6)
  +vecA(140,120,'','V_AB',-10,-6)+vecA(110,120,'red','V_an',-24,-2)
  +`<path d="M${o[0]} ${o[1]-34}A34 34 0 0 0 ${o[0]-34*Math.sin(30*D)} ${o[1]-34*Math.cos(30*D)}" class="red"/>`+T(o[0]-40,o[1]-26,'30°','tred','end')
  +T(640,262,'LV leads HV by 30°: the 11 o\'clock position','','middle');
 return svg(900,275,b)})();

exports.tr_tap=(()=>{let b='';
 b+=rect(70,40,40,170,'',.1)+T(90,225,'tapped winding','','middle');
 for(let i=0;i<5;i++){b+=L(110,55+i*35,170,55+i*35)+circ(170,55+i*35,3.5)}
 b+=T(60,60,'tap 1','','end')
  +L(170,55,230,55)+L(170,125,230,125)
  +rect(230,40,60,30,'',.1)+T(260,60,'selector A','','middle')+rect(230,110,60,30,'',.1)+T(260,130,'selector B','','middle')
  +L(290,55,350,55)+L(290,125,350,125)+L(350,55,350,70)
  +rect(340,70,20,30,'',.1)+T(380,88,'R1','tred','start')+rect(340,105,20,30,'',.1)+T(380,122,'R2','tred','start')
  +L(350,100,350,105)+L(350,135,350,160)+L(350,160,470,160)+T(480,164,'to load terminal','','start')
  +T(450,40,'Diverter switch with transition resistors R1, R2:','tacc','start')+T(450,62,'tap change without opening the circuit,','','start')+T(450,82,'each step carries the load through a resistor','','start')+T(450,102,'for a moment (limits the circulating current).','','start')
  +T(450,200,'Selector switches work on the tap not carrying current.','','start');
 return svg(900,250,b)})();

exports.tr_core=(()=>{let b='';
 b+=T(190,22,'(a) core type','tacc','middle')+rect(80,50,220,150,'',0)+rect(120,80,140,90,'',0)+rect(80,50,40,150,'',.15)+rect(260,50,40,150,'',.15)
  +wind(70,70,110,5)+wind(310,70,110,5)+T(40,130,'HV/LV','','end')+T(340,130,'','','start')+T(190,225,'coils on two limbs, one magnetic path','','middle');
 b+=T(640,22,'(b) shell type','tacc','middle')+rect(530,50,220,150,'',0)+rect(570,80,60,90,'',0)+rect(650,80,60,90,'',0)+rect(530,50,40,150,'',.15)+rect(710,50,40,150,'',.15)+rect(630,50,20,150,'',.15)
  +wind(618,70,110,5)+wind(662,70,110,5)+T(640,225,'both coils on the central limb, which carries 2Φ','','middle');
 return svg(900,245,b)})();
