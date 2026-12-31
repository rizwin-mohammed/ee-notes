// analog electronics figures
const {svg,T,L,dash,arr,dot,circ,rect,path,P,D}=require('./figures-dc.js')._h;
const R=(x,y,n)=>rect(x,y-8,36,16,'',0)+(n?T(x+18,y-13,n,'','middle'):'');       // horizontal resistor
const RV=(x,y,n)=>rect(x-8,y,16,36,'',0)+(n?T(x+14,y+22,n,'','start'):'');      // vertical resistor
const DI=(x,y)=>path([[x,y-9],[x,y+9],[x+16,y],[x,y-9]],'')+L(x+16,y-9,x+16,y+9);  // diode ->|
const DV=(x,y)=>path([[x-9,y],[x+9,y],[x,y+16],[x-9,y]],'')+L(x-9,y+16,x+9,y+16);  // vertical diode, anode up
const CAP=(x,y)=>L(x,y-10,x,y+10)+L(x+7,y-10,x+7,y+10);
const GND=(x,y)=>L(x,y,x,y+8)+L(x-10,y+8,x+10,y+8)+L(x-6,y+13,x+6,y+13)+L(x-2,y+18,x+2,y+18);
const VS=(x,y,t)=>circ(x,y,13,'')+T(x,y+4,t||'~','','middle');

exports.an_clipper=(()=>{let b='';
 b+=T(130,18,'(a) Series positive clipper with bias VR','tacc','middle');
 b+=VS(40,100,'Vi')+L(40,87,40,70)+L(40,70,70,70)+DI(70,70)+L(86,70,200,70)+RV(170,70,'R').replace(/./,'')+'' ;
 b+=L(40,113,40,150)+L(40,150,200,150)+L(200,70,200,150)+dot(200,70)+T(212,74,'Vo','tred','start');
 b+=T(130,185,'diode conducts only while Vi > VR','','middle');
 const p=P(330,40,230,130,-10,10,-10,10);
 b+=T(445,22,'(b) transfer: Vo = Vi for Vi > VR, else VR','tacc','middle')+p.axes('Vi','Vo');
 b+=p.curve(x=>Math.max(x,2),'red',-10,10)+p.curve(x=>x,'',-10,10);
 b+=T(640,22,'(c) waveform','tacc','middle');
 const q=P(620,40,260,130,0,6.28,-6,6);b+=q.axes('wt','V')+q.curve(x=>5*Math.sin(x),'',0,6.28)+q.curve(x=>Math.max(5*Math.sin(x),2),'red',0,6.28)+L(620,40+130*(1-(2+6)/12),880,40+130*(1-(2+6)/12),dash);
 return svg(900,200,b)})();

exports.an_peak=(()=>{let b='';
 b+=T(150,18,'(a) Peak detector','tacc','middle');
 b+=VS(40,100,'Vi')+L(40,87,40,70)+L(40,70,80,70)+DI(80,70)+L(96,70,200,70)+L(200,70,200,90)+CAP(200,100).replace(/./,'')+'';
 b+=L(200,70,200,90)+L(193,90,207,90)+L(193,97,207,97)+L(200,97,200,150)+L(40,113,40,150)+L(40,150,230,150)+dot(200,70)+L(200,70,240,70)+T(250,74,'Vo','tred','start');
 b+=T(150,185,'C charges to Vpeak − Vγ and holds it','','middle');
 b+=T(540,18,'(b) Voltage doubler (Villard cell)','tacc','middle');
 b+=VS(440,100,'Vi')+L(440,87,440,70)+L(440,70,470,70)+L(470,63,470,77)+L(477,63,477,77)+L(477,70,520,70)+dot(520,70)+L(520,70,520,90)+DV(520,90)+L(520,106,520,150)+L(440,113,440,150)+L(440,150,520,150)
  +dot(520,70)+L(520,70,570,70)+DI(570,70)+L(586,70,660,70)+L(660,70,660,90)+L(653,90,667,90)+L(653,97,667,97)+L(660,97,660,150)+L(520,150,660,150)+dot(660,70)+L(660,70,700,70)+T(710,74,'Vo ≈ 2Vm','tred','start');
 b+=T(560,185,'C1 is clamped to Vm; the second stage peak-detects 2Vm','','middle');
 return svg(900,200,b)})();

exports.an_zener=(()=>{let b='';
 b+=T(170,18,'(a) Zener shunt regulator','tacc','middle');
 b+=VS(40,100,'Vin').replace('Vin','Vin')+L(40,87,40,70)+L(40,70,70,70)+R(70,70,'Rs')+L(106,70,220,70)+dot(150,70)+L(150,70,150,90)+DV(150,90).replace(/./,'')+'';
 b+=L(150,70,150,92)+path([[141,108],[159,108],[150,92],[141,108]],'')+L(141,92,159,92)+L(150,108,150,150)
  +dot(220,70)+L(220,70,220,90)+RV(220,90,'RL')+L(220,126,220,150)+L(220,70,260,70)+T(270,74,'Vo = Vz','tred','start')+L(40,113,40,150)+L(40,150,220,150);
 b+=T(170,185,'Is = IZ + IL','','middle');
 const p=P(380,40,230,130,-2,12,-4,12);
 b+=T(500,22,'(b) reverse characteristic','tacc','middle')+p.axes('V','I')+p.curve(x=>x<6?0.05*x:0.05*6+(x-6)*8,'red',0,10);
 b+=T(500,185,'regulates while IZmin < IZ < IZmax','','middle');
 b+=T(740,40,'Design rules','tacc','middle')+T(740,70,'Rs = (Vin,min − Vz)/(IZ,min + IL,max)','','middle')+T(740,100,'check Vin,max: IZ,max = (Vin,max − Vz)/Rs − IL,min','','middle')+T(740,130,'worst cases: Vin low with IL high, then Vin high with IL low','','middle');
 return svg(900,200,b)})();

exports.an_bjt=(()=>{let b='';
 const p=P(60,40,330,200,0,10,0,10);
 b+=T(225,22,'(a) CE output characteristics and regions','tacc','middle')+p.axes('VCE','IC');
 [1,2,3,4].forEach(k=>{b+=p.curve(x=>k*1.5*(1-Math.exp(-x*4))+0.04*k*x,'',0,10)});
 b+=p.curve(x=>x<0?0:Math.max(0,(9.2-x)*0.9),'red',0,9.2);
 b+=T(100,240,'saturation','tacc','middle')+T(250,60,'active','tacc','middle')+T(250,238,'cut-off (IB=0)','tacc','middle')+T(330,128,'load line','tred','start');
 b+=T(640,22,'(b) Where is the transistor?','tacc','middle');
 b+=T(640,60,'Cut-off: both junctions reverse, IC ≈ 0','','middle')+T(640,88,'Active: BE forward, BC reverse, IC = β IB','','middle')+T(640,116,'Saturation: both forward, VCE ≈ 0.2 V','','middle')
  +T(640,160,'Method: assume active, find IB, IC, then VCE.','tacc','middle')+T(640,184,'If VCE < 0.2 V the assumption failed: saturated.','tred','middle');
 return svg(900,270,b)})();

exports.an_hmodel=(()=>{let b='';
 b+=T(200,18,'(a) h-parameter model (any configuration)','tacc','middle');
 b+=rect(100,50,100,100,'acc',.05)+T(150,95,'hi','','middle')+L(60,60,100,60)+L(60,140,100,140)+L(200,60,260,60)+L(200,140,260,140)
  +T(46,64,'Ii','','end')+T(260,48,'Io','','middle')+T(150,125,'hr Vo','','middle')+T(150,75,'hf Ii, 1/ho','','middle');
 b+=T(200,185,'V1 = hi I1 + hr V2     I2 = hf I1 + ho V2','','middle');
 b+=T(640,18,'(b) Hybrid-π small-signal model','tacc','middle');
 b+=L(520,80,560,80)+T(514,84,'B','','end')+R(560,80,'rπ')+L(596,80,700,80)+dot(650,80)+L(650,80,650,100)+circ(650,120,16,'')+T(650,124,'gm vπ','','middle')+L(650,136,650,160)
  +L(700,80,780,80)+dot(740,80)+L(740,80,740,100)+RV(740,100,'ro').replace(/./,'')+'';
 b+=L(740,80,740,100)+rect(732,100,16,36,'',0)+T(758,122,'ro','','start')+L(740,136,740,160)+L(700,80,700,80)+L(780,80,800,80)+T(806,84,'C','','start')
  +L(520,160,800,160)+T(514,164,'E','','end');
 b+=T(640,195,'gm = IC/VT,   rπ = β/gm,   ro = VA/IC,   VT ≈ 25 mV','','middle');
 return svg(900,215,b)})();

exports.an_mosamp=(()=>{let b='';
 b+=T(180,18,'(a) Common-source amplifier','tacc','middle');
 b+=L(180,40,180,60)+T(190,46,'VDD','','start')+RV(180,60,'RD')+L(180,96,180,120)+dot(180,120)+L(180,120,280,120)+T(290,124,'Vo','tred','start')
  +L(180,120,180,140)+L(160,140,160,190)+L(150,145,150,185)+L(180,145,180,155)+L(180,175,180,185)+L(150,165,160,165)
  +L(180,155,180,175)+L(180,185,180,205)+GND(180,205)+L(150,165,100,165)+T(70,169,'Vi','','end')+L(100,165,100,165);
 b+=T(180,245,'Av = −gm (RD ∥ ro)','tred','middle');
 b+=T(620,18,'(b) Small-signal equivalent','tacc','middle');
 b+=L(500,120,560,120)+T(494,124,'G','','end')+dot(580,120)+L(560,120,580,120)+L(580,120,580,140)+circ(620,140,0.1,'')
  +circ(640,150,16,'')+T(640,154,'gm vgs','','middle')+L(640,134,640,100)+L(640,100,720,100)+L(640,166,640,190)+L(500,190,800,190)
  +L(720,100,720,110)+rect(712,110,16,36,'',0)+T(738,132,'RD','','start')+L(720,146,720,190)+L(720,100,800,100)+T(808,104,'D','','start')
  +L(580,120,580,190)+T(594,160,'vgs','','start');
 b+=T(620,225,'gm = 2ID/(VGS − Vt) = √(2 kn ID)','','middle');
 return svg(900,260,b)})();

exports.an_fb=(()=>{let b='';
 const topo=(x,y,t,mix,smp,r1,r2)=>{
  let s=T(x+110,y-10,t,'tacc','middle');
  s+=rect(x+60,y+20,100,50,'acc',.07)+T(x+110,y+50,'A','','middle')+rect(x+60,y+92,100,34,'',0)+T(x+110,y+114,'β','','middle')
   +circ(x+30,y+45,9,'')+T(x+30,y+49,'Σ','','middle')+L(x-10,y+45,x+21,y+45)+arr(x+39,y+45,x+60,y+45,'')
   +L(x+160,y+45,x+200,y+45)+dot(x+180,y+45)+L(x+180,y+45,x+180,y+109)+L(x+180,y+109,x+160,y+109)+L(x+60,y+109,x+30,y+109)+arr(x+30,y+109,x+30,y+54,'')
   +T(x+110,y+146,mix+' mixing, '+smp+' sampling','','middle')+T(x+110,y+166,'Rin '+r1+'   Rout '+r2,'tred','middle');
  return s};
 b+=topo(20,30,'Voltage amplifier','series','voltage','up','down')+topo(470,30,'Transconductance','series','current','up','up')
  +topo(20,250,'Transresistance','shunt','voltage','down','down')+topo(470,250,'Current amplifier','shunt','current','down','up');
 b+=T(450,490,'Af = A/(1 + Aβ).  Series mixing raises Rin; shunt lowers it. Voltage sampling lowers Rout; current sampling raises it.','','middle');
 return svg(900,505,b)})();

exports.an_opamp2=(()=>{let b='';
 b+=T(150,18,'(a) Integrator','tacc','middle');
 b+=L(30,80,60,80)+R(60,80,'R')+L(96,80,140,80)+dot(120,80)+L(120,80,120,40)+L(120,40,130,40)+L(130,33,130,47)+L(137,33,137,47)+L(137,40,210,40)+L(210,40,210,90)
  +path([[140,55],[140,115],[205,85],[140,55]],'')+T(148,76,'−','','start')+T(148,100,'+','','start')+L(140,95,120,95)+L(120,95,120,120)+GND(120,120)+L(205,85,260,85)+dot(210,85)+T(268,89,'Vo','tred','start');
 b+=T(150,175,'Vo = −(1/RC) ∫ Vi dt','tred','middle');
 b+=T(560,18,'(b) Schmitt trigger transfer characteristic','tacc','middle');
 const p=P(430,40,250,120,-6,6,-6,6);b+=p.axes('Vi','Vo');
 b+=L(430+250*0.5-60,40+120*0.2,430+250*0.5+60,40+120*0.2,'')+'' ;
 b+=path([[455,150],[560,150],[560,50],[655,50]],'red')+path([[655,50],[510,50],[510,150],[455,150]],'');
 b+=T(560,175,'two thresholds: hysteresis, so noise does not chatter the output','','middle');
 b+=T(560,195,'VUT = +β Vsat,   VLT = −β Vsat,   β = R2/(R1+R2)','tred','middle');
 return svg(900,215,b)})();

// ---- revised ----
exports.an_clipper=(()=>{let b='';
 b+=T(130,18,'(a) Series clipper with bias VR','tacc','middle');
 b+=VS(40,100,'Vi')+L(40,87,40,70)+L(40,70,70,70)+DI(70,70)+L(86,70,200,70)+dot(200,70)+L(200,70,200,84)+rect(192,84,16,36,'',0)+T(216,106,'R','','start')+L(200,120,200,150)+L(40,113,40,150)+L(40,150,200,150)+L(200,70,240,70)+T(250,74,'Vo','tred','start');
 b+=T(130,185,'diode conducts only while Vi > 0 (ideal)','','middle');
 const p=P(330,40,230,130,-10,10,-10,10);
 b+=T(445,22,'(b) transfer characteristic','tacc','middle')+p.axes('Vi','Vo')+p.curve(x=>Math.max(x,0),'red',-10,10);
 b+=T(700,22,'(c) waveforms','tacc','middle');
 const q=P(620,40,260,130,0,6.28,-6,6);b+=q.axes('θ','V')+q.curve(x=>5*Math.sin(x),'',0,6.28)+q.curve(x=>Math.max(5*Math.sin(x),0),'red',0,6.28);
 return svg(900,200,b)})();
exports.an_zener=(()=>{let b=exports.an_zener.toString();return null})&&exports.an_zener;
exports.an_zener=(()=>{let b='';
 b+=T(170,18,'(a) Zener shunt regulator','tacc','middle');
 b+=VS(40,100,'Vin')+L(40,87,40,70)+L(40,70,70,70)+R(70,70,'Rs')+L(106,70,220,70)+dot(150,70)+L(150,70,150,92)+path([[141,108],[159,108],[150,92],[141,108]],'')+L(141,92,159,92)+L(150,108,150,150)
  +dot(220,70)+L(220,70,220,84)+rect(212,84,16,36,'',0)+T(236,106,'RL','','start')+L(220,120,220,150)+L(220,70,260,70)+T(266,74,'Vo = Vz','tred','start')+L(40,113,40,150)+L(40,150,220,150);
 b+=T(170,185,'Is = IZ + IL','','middle');
 const p=P(390,40,200,130,0,12,0,12);
 b+=T(490,22,'(b) reverse characteristic','tacc','middle')+p.axes('V','I')+p.curve(x=>x<6?0.1*x:0.6+(x-6)*6,'red',0,8);
 b+=T(490,190,'flat at Vz while IZmin < IZ < IZmax','','middle');
 b+=T(745,40,'Design rules','tacc','middle')+T(745,72,'Rs = (Vin,min − Vz)','','middle')+T(745,92,'/ (IZ,min + IL,max)','','middle')+T(745,124,'then check Vin,max with IL,min:','','middle')+T(745,144,'IZ ≤ IZ,max','','middle');
 return svg(900,200,b)})();
exports.an_hmodel=(()=>{let b='';
 b+=T(230,18,'(a) h-parameter equivalent circuit','tacc','middle');
 b+=L(40,60,80,60)+T(34,64,'I1','','end')+R(80,60,'hi')+L(116,60,140,60)+circ(160,90,16,'')+T(160,94,'+','','middle')+T(160,122,'hr V2','','middle')+L(140,60,160,60)+L(160,60,160,74)+L(160,106,160,150)
  +L(160,60,260,60)+L(260,60,260,70)+circ(260,100,16,'')+T(260,104,'↑','','middle')+T(285,100,'hf I1','','start')+L(260,60,260,84)+L(260,116,260,150)
  +L(260,60,340,60)+dot(340,60)+L(340,60,340,84)+rect(332,84,16,36,'',0)+T(356,106,'1/ho','','start')+L(340,120,340,150)+L(340,60,400,60)+T(406,64,'I2','','start')+L(40,150,400,150)+L(40,60,40,150).slice(0,0);
 b+=T(40,110,'V1','','end')+T(400,110,'V2','','end');
 b+=T(230,185,'V1 = hi I1 + hr V2,    I2 = hf I1 + ho V2','','middle');
 b+=T(670,18,'(b) Hybrid-π small-signal model','tacc','middle');
 b+=L(520,80,560,80)+T(514,84,'B','','end')+R(560,80,'rπ')+L(596,80,720,80)+dot(630,80)+L(630,80,630,100)+circ(630,120,16,'')+T(630,124,'↑','','middle')+T(652,122,'gm vπ','','start')+L(630,136,630,160)
  +dot(760,80)+L(720,80,800,80)+L(760,80,760,100)+rect(752,100,16,36,'',0)+T(776,122,'ro','','start')+L(760,136,760,160)+T(806,84,'C','','start')
  +L(520,160,800,160)+T(514,164,'E','','end')+L(630,160,630,160);
 b+=T(670,195,'gm = IC/VT,   rπ = β/gm,   ro = VA/IC,   VT ≈ 25 mV','','middle');
 return svg(900,215,b)})();
exports.an_mosamp=(()=>{let b='';
 b+=T(180,18,'(a) Common-source amplifier','tacc','middle');
 b+=L(190,36,190,52)+T(200,44,'VDD','','start')+rect(182,52,16,36,'',0)+T(206,74,'RD','','start')+L(190,88,190,160)+dot(190,120)+L(190,120,290,120)+T(298,124,'Vo','tred','start')
  +L(172,150,172,190)+L(165,150,165,190)+L(172,155,190,155)+L(172,170,190,170)+L(172,185,190,185)+L(190,185,190,205)+GND(190,205)+L(190,155,190,155)+L(165,170,100,170)+T(94,174,'Vi','','end');
 b+=T(190,245,'Av = −gm (RD ∥ ro)','tred','middle');
 b+=T(650,18,'(b) Small-signal equivalent','tacc','middle');
 b+=L(500,120,580,120)+T(494,124,'G','','end')+dot(580,120)+L(580,120,580,190)+T(594,160,'vgs','','start')
  +L(640,120,640,134)+circ(640,150,16,'')+T(640,154,'↑','','middle')+T(660,152,'gm vgs','','start')+L(640,166,640,190)+L(640,120,800,120)+dot(640,120)
  +dot(760,120)+L(760,120,760,130)+rect(752,130,16,36,'',0)+T(776,152,'RD','','start')+L(760,166,760,190)+L(800,120,820,120)+T(826,124,'D','','start')+L(500,190,800,190)+T(494,194,'S','','end');
 b+=T(650,225,'gm = 2ID/(VGS − Vt) = √(2 kn ID)','','middle');
 return svg(900,260,b)})();
exports.an_opamp2=(()=>{let b='';
 b+=T(150,18,'(a) Integrator','tacc','middle');
 b+=L(30,80,60,80)+R(60,80,'R')+L(96,80,140,80)+dot(120,80)+L(120,80,120,40)+L(120,40,130,40)+L(130,33,130,47)+L(137,33,137,47)+L(137,40,210,40)+L(210,40,210,85)
  +path([[140,55],[140,115],[205,85],[140,55]],'')+T(148,76,'−','','start')+T(148,100,'+','','start')+L(140,100,120,100)+L(120,100,120,120)+GND(120,120)+L(205,85,260,85)+dot(210,85)+T(268,89,'Vo','tred','start')+L(120,80,140,80);
 b+=T(150,175,'Vo = −(1/RC) ∫ Vi dt','tred','middle');
 b+=T(580,18,'(b) Non-inverting Schmitt trigger: Vo against Vi','tacc','middle');
 const p=P(450,40,250,120,-6,6,-6,6);b+=p.axes('Vi','Vo');
 b+=path([[470,150],[610,150],[610,50],[690,50]],'red')+path([[690,50],[510,50],[510,150],[470,150]],'')+T(610,172,'+VT','tred','middle')+T(510,172,'−VT','','middle')+T(470,48,'+Vsat','','start')+T(560,143,'−Vsat','','start');
 b+=T(580,200,'noise smaller than the band 2VT cannot chatter the output','','middle')+T(580,220,'VT = β Vsat,   β = R1/R2 (non-inverting form)','tred','middle');
 return svg(900,235,b)})();
