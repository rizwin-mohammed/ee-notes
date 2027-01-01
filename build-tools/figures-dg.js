// digital electronics figures
const {svg,T,L,dash,arr,dot,circ,rect,path,P,D}=require('./figures-dc.js')._h;
const bg='style="fill:var(--bg)"';
// gate shapes: 36 wide, 30 high at (x,y); inputs at y+8 and y+22, output at y+15
const G=(t,x,y)=>{let s='',xo=x+34,ins=2;
 const pth=d=>`<path d="${d}" ${bg}/>`;
 if(t==='and'||t==='nand'){s=pth(`M${x} ${y}h17a15 15 0 0 1 0 30h-17z`);xo=x+32}
 else if(t==='or'||t==='nor'){s=pth(`M${x} ${y}q16 0 33 15q-17 15-33 15q9-15 0-30z`);xo=x+33}
 else if(t==='xor'||t==='xnor'){s=pth(`M${x+6} ${y}q16 0 33 15q-17 15-33 15q9-15 0-30z`)+`<path d="M${x} ${y}q9 15 0 30"/>`;xo=x+39}
 else if(t==='not'){s=pth(`M${x} ${y}l0 30l26-15z`);xo=x+26;ins=1}
 else if(t==='buf'){s=pth(`M${x} ${y}l0 30l26-15z`);xo=x+26;ins=1}
 if(t==='nand'||t==='nor'||t==='xnor'||t==='not'){s+=circ(xo+4,y+15,4,'',bg);xo+=8}
 const a=[x-12,ins===1?y+15:y+8],b=[x-12,y+22];
 s+=L(x-12,a[1],x+(t.startsWith('x')?3:0),a[1]);
 if(ins===2)s+=L(x-12,b[1],x+(t.startsWith('x')?3:0),b[1]);
 s+=L(xo,y+15,xo+12,y+15);
 return{s,a,b,o:[xo+12,y+15]}};
const box=(x,y,w,h,txt,cls='')=>rect(x,y,w,h,cls,0)+T(x+w/2,y+h/2+5,txt,cls==='acc'?'tacc':'','middle');
const wire=(pts,cls='')=>path(pts,cls);

exports.dg_gates=(()=>{let b='';
 const names=[['and','AND','Y = A·B'],['or','OR','Y = A+B'],['not','NOT','Y = A\u0305'],['nand','NAND','Y = (A·B)\u0305'],['nor','NOR','Y = (A+B)\u0305'],['xor','XOR','Y = A⊕B']];
 names.forEach(([t,n,e],i)=>{const x=60+i*145,y=50;const g=G(t,x,y);b+=g.s+T(x+20,y-14,n,'tacc','middle')+T(x+22,y+58,e,'','middle');
  const tt={and:'0001',or:'0111',not:'10',nand:'1110',nor:'1000',xor:'0110'}[t];
  b+=T(x+22,y+80,t==='not'?'A=0,1 → '+tt.split('').join(','):'AB=00,01,10,11 →',  '','middle')+T(x+22,y+100,t==='not'?'':tt.split('').join(' '),'tred','middle')});
 b+=T(450,188,'NAND and NOR are universal: every other gate can be built from either alone.','','middle');
 return svg(900,185,b)})();

exports.dg_adders=(()=>{let b='';
 b+=T(190,22,'(a) Half adder','tacc','middle');
 let g1=G('xor',90,50),g2=G('and',90,110);
 b+=g1.s+g2.s+L(50,58,78,58)+L(50,72,50,132)+L(50,132,78,132)+L(50,72,78,72)+T(40,62,'A','','end')+T(40,76,'B','','end')
  +dot(50,72)+L(50,58,50,58)+T(g1.o[0]+8,g1.o[1]+5,'S = A⊕B','tred','start')+T(g2.o[0]+8,g2.o[1]+5,'C = A·B','tred','start')
  +L(60,58,60,118)+L(60,118,78,118)+dot(60,58);
 b+=T(650,22,'(b) Full adder = two half adders + OR','tacc','middle');
 const ha=(x,y,l)=>rect(x,y,70,70,'acc',.08)+T(x+35,y+30,'HA','tacc','middle')+T(x+35,y+50,l,'','middle');
 b+=ha(500,40,'1')+ha(620,95,'2')+L(450,60,500,60)+L(450,80,500,80)+T(440,64,'A','','end')+T(440,84,'B','','end')
  +L(570,60,600,60)+L(600,60,600,115)+L(600,115,620,115)+L(570,80,590,80)+T(575,76,'','','start')
  +T(575,78,'S1','','start')+L(450,150,620,150)+T(440,154,'Cin','','end')+L(570,100,600,100)+T(578,98,'C1','','start')
  +L(690,115,760,115)+T(768,119,'Sum','tred','start')
  +G('or',760,155).s+L(690,170,748,170)+L(600,100,600,100)+L(570,100,590,100)+L(590,100,590,168)+L(590,168,748,168)
  +L(690,155,720,155)+L(720,155,720,185)+L(720,185,748,185)+T(830,174,'Cout','tred','start')
  +T(650,230,'Sum = A⊕B⊕Cin,   Cout = AB + Cin(A⊕B)','','middle');
 return svg(900,250,b)})();

exports.dg_cla=(()=>{let b='';
 b+=T(300,22,'Ripple carry: the carry must pass through every stage','tacc','middle');
 for(let i=0;i<4;i++){const x=70+i*150;b+=rect(x,50,90,60,'acc',.08)+T(x+45,86,'FA'+(3-i),'tacc','middle')
  +T(x+45,40,'','','middle')+L(x+30,30,x+30,50)+L(x+60,30,x+60,50)+T(x+30,26,'A'+(3-i),'','middle')+T(x+60,26,'B'+(3-i),'','middle')+L(x+45,110,x+45,135)+T(x+45,150,'S'+(3-i),'tred','middle');
  if(i<3)b+=arr(x+90,80,x+150,80,'acc')+T(x+120,72,'C'+(3-i),'tacc','middle')}
 b+=arr(25,80,70,80,'acc')+T(20,72,'C0','tacc','end')+arr(610,80,650,80,'acc')+T(655,84,'C4','tacc','start');
 b+=T(300,175,'delay ≈ 2 gate delays per stage → 2n gate delays for n bits','','middle');
 b+=T(740,22,'Look-ahead','tacc','middle')+T(740,60,'Gi = Ai·Bi   (generate)','','middle')+T(740,84,'Pi = Ai⊕Bi   (propagate)','','middle')
  +T(740,114,'C1 = G0 + P0C0','tred','middle')+T(740,138,'C2 = G1 + P1G0 + P1P0C0','tred','middle')
  +T(740,162,'C3 = G2 + P2G1 + P2P1G0 + P2P1P0C0','tred','middle')+T(740,186,'all carries in 2 levels of logic','','middle');
 return svg(900,205,b)})();

exports.dg_mux=(()=>{let b='';
 b+=T(170,20,'(a) 4:1 multiplexer','tacc','middle');
 b+=path([[110,40],[230,60],[230,180],[110,200]],'')+L(110,40,110,200);
 [0,1,2,3].forEach(i=>{b+=L(70,65+i*35,110,65+i*35)+T(64,70+i*35,'I'+i,'','end')});
 b+=L(230,120,290,120)+T(298,124,'Y','tred','start')+L(150,190,150,225)+L(185,185,185,225)+T(150,240,'S1','','middle')+T(185,240,'S0','','middle');
 b+=T(170,262,'Y = S1\u0305S0\u0305 I0 + S1\u0305S0 I1 + S1S0\u0305 I2 + S1S0 I3','','middle');
 b+=T(600,20,'(b) 8:1 mux from two 4:1 and one 2:1','tacc','middle');
 b+=rect(470,45,80,70,'acc',.08)+T(510,85,'4:1','tacc','middle')+rect(470,135,80,70,'acc',.08)+T(510,175,'4:1','tacc','middle')
  +rect(640,95,70,70,'acc',.08)+T(675,135,'2:1','tacc','middle')
  +L(430,60,470,60)+T(425,64,'I0–I3','','end')+L(430,150,470,150)+T(425,154,'I4–I7','','end')
  +L(550,80,600,80)+L(600,80,600,115)+L(600,115,640,115)+L(550,170,600,170)+L(600,170,600,145)+L(600,145,640,145)+L(710,130,770,130)+T(778,134,'Y','tred','start')
  +L(490,115,490,225)+L(520,115,520,230)+L(490,135,490,135)+L(675,165,675,225)+T(490,240,'S0','','middle')+T(520,252,'S1','','middle')+T(675,240,'S2','','middle')
  +T(600,285,'S0,S1 feed both 4:1 muxes; S2 chooses between them','','middle');
 return svg(900,300,b)})();

exports.dg_latch=(()=>{let b='';
 b+=T(190,22,'(a) SR latch from NOR gates','tacc','middle');
 const g1=G('nor',120,50),g2=G('nor',120,130);
 b+=g1.s+g2.s+T(60,58,'R','','end')+T(60,152,'S','','end')+L(70,58,108,58)+L(70,152,108,152)
  +L(g1.o[0],g1.o[1],340,g1.o[1])+T(348,g1.o[1]+5,'Q','tred','start')+L(g2.o[0],g2.o[1],340,g2.o[1]+0)+T(348,g2.o[1]+5,'Q\u0305','tred','start')
  +L(300,65,300,145)+L(300,145,100,145)+L(100,145,100,72)+L(100,72,108,72)
  +L(260,145,260,80)+L(260,80,108,80)+L(108,80,108,80);
 b+=T(190,225,'S R:  0 0 hold   1 0 set   0 1 reset   1 1 not allowed','','middle');
 b+=T(640,22,'(b) Gated D latch and characteristic equations','tacc','middle');
 b+=rect(520,50,120,100,'acc',.08)+T(580,92,'D latch','tacc','middle')+T(580,115,'(transparent when E = 1)','','middle')
  +L(480,70,520,70)+T(474,74,'D','','end')+L(480,130,520,130)+T(474,134,'E','','end')+L(640,70,690,70)+T(698,74,'Q','tred','start');
 b+=T(640,185,'SR: Q⁺ = S + R\u0305 Q  (SR = 0)      D: Q⁺ = D','','middle')+T(640,207,'JK: Q⁺ = J Q\u0305 + K\u0305 Q      T: Q⁺ = T ⊕ Q','','middle');
 return svg(900,240,b)})();

exports.dg_ffwave=(()=>{let b='';
 const x0=90,w=700;const row=(y,n,pts,cls='')=>T(x0-10,y+5,n,'','end')+path(pts,cls);
 // clock 8 cycles
 const ck=[];let x=x0;ck.push([x,150]);for(let i=0;i<7;i++){ck.push([x,150],[x,110],[x+40,110],[x+40,150],[x+80,150]);x+=80}
 b+=row(130,'CLK',ck);
 // data: changes at 20 and 270
 b+=row(200,'D',[[x0,210],[x0+95,210],[x0+95,190],[x0+300,190],[x0+300,210],[x0+520,210],[x0+520,190],[x0+620,190]],'acc');
 // q: follows at clk edges 160,400?? edges at x0+80i rising at x0+80i
 const q=[[x0,260],[x0+100,260],[x0+100,240],[x0+320,240],[x0+320,260],[x0+560,260],[x0+560,240],[x0+660,240]];
 b+=row(250,'Q (edge)',q,'red');
 // annotations
 b+=T(x0+160,100,'rising edges sample D','','middle')
  +`<path d="M${x0+80} 270v12M${x0+80} 276h-0M${x0+60} 276h20" class=""/>`;
 b+=L(x0+60,172,x0+80,172,'class="acc"')+T(x0+70,168,'ts','tacc','middle')+L(x0+80,172,x0+100,172,'class="red"')+T(x0+90,168,'th','tred','middle');
 b+=T(x0+130,282,'tcq','','middle')+L(x0+80,270,x0+100,270);
 b+=T(450,310,'set-up time ts before the edge, hold time th after it, clock-to-Q delay tcq','','middle');
 return svg(900,325,b)})();

exports.dg_race=(()=>{let b='';
 const x0=90,pd=22;
 b+=T(x0-10,58,'CLK','','end')+path([[x0,90],[x0+60,90],[x0+60,40],[x0+300,40],[x0+300,90],[x0+400,90]],'');
 b+=T(x0+180,28,'level-triggered, J = K = 1, tp > tpd','tacc','middle');
 let y=170,pts=[[x0,y]],xx=x0+60+pd,lvl=0;pts.push([x0+60+pd,y]);
 while(xx<x0+300+pd){lvl^=1;pts.push([xx,y-(lvl?0:0)]);pts.splice(pts.length-1,1);pts.push([xx,lvl?y-40:y]);xx+=pd;}
 // rebuild properly
 pts=[[x0,170]];let cur=170;let tx=x0+60+pd;pts.push([tx,170]);
 for(let k=0;tx<x0+300+pd-1;k++){cur=cur===170?130:170;pts.push([tx,cur]);tx+=pd;pts.push([tx,cur])}
 pts.push([x0+400,cur]);
 b+=T(x0-10,158,'Q','','end')+path(pts,'red')+T(x0+180,205,'Q toggles every tpd while CLK = 1: the final state is unpredictable','tred','middle');
 b+=L(x0+60,225,x0+60+pd,225)+T(x0+60+pd/2,243,'tpd','','middle');
 b+=T(x0+500,28,'edge / master–slave: one toggle per clock','tacc','middle')+path([[x0+450,90],[x0+510,90],[x0+510,40],[x0+620,40],[x0+620,90],[x0+700,90]],'')
  +path([[x0+450,170],[x0+510,170],[x0+510,130],[x0+700,130]],'red');
 return svg(900,260,b)})();

exports.dg_ripple=(()=>{let b='';
 for(let i=0;i<3;i++){const x=70+i*140;b+=rect(x,40,90,70,'acc',.08)+T(x+45,70,'T FF','tacc','middle')+T(x+45,92,'T=1','','middle')
  +L(x-30,85,x,85)+L(x+90,60,x+115,60)+T(x+100,50,'Q'+i,'tred','middle');
  if(i<2)b+=L(x+90,60,x+140-30,60)+L(x+110,60,x+110,85)+L(x+110,85,x+140-30,85)+L(x+110,85,x+110,85);}
 b+=L(30,85,70,85)+T(26,89,'CLK','','end');
 // waveforms
 const x0=90,w=720;const row=(y,n,per)=>{let pts=[[x0,y]],lvl=0;for(let k=0;k<=8*2/per*1;k++){}return ''};
 const wave=(y,n,div)=>{const unit=720/16;let pts=[[x0,y+22]];let lvl=0;// starts low after falling edges
  for(let k=0;k<=16;k+=div){pts.push([x0+k*unit,lvl?y:y+22]);lvl^=1;pts.push([x0+k*unit,lvl?y:y+22])}
  pts.push([x0+720,lvl?y:y+22]);return T(x0-10,y+17,n,'','end')+path(pts,div==1?'':'acc')};
 // clk toggles every 1 unit (period = 2 units), Q0 every 2 units, Q1 every 4, Q2 every 8
 b+=wave(150,'CLK',1)+wave(190,'Q0',2)+wave(230,'Q1',4)+wave(270,'Q2',8);
 b+=T(450,315,'Count (Q2 Q1 Q0): 000, 001, 010, 011, 100, 101, 110, 111, 000 …  each stage halves the frequency','','middle');
 return svg(900,330,b)})();

exports.dg_sync=(()=>{let b='';
 b+=T(210,22,'(a) Design example: 0 → 2 → 3 → 1 → 0','tacc','middle');
 const st=[['00',100,80],['10',250,80],['11',250,170],['01',100,170]];
 st.forEach(([s,x,y])=>{b+=circ(x,y,26,'')+T(x,y+5,s,'','middle')});
 b+=arr(126,80,224,80,'acc')+arr(250,106,250,144,'acc')+arr(224,170,126,170,'acc')+arr(100,144,100,106,'acc');
 b+=T(210,118,'','','middle')+T(300,128,'','','start');
 b+=T(210,225,'D1 = Q0\u0305,   D0 = Q1','tred','middle');
 b+=T(640,22,'(b) 3-bit synchronous binary counter','tacc','middle');
 for(let i=0;i<3;i++){const x=520+i*120;b+=rect(x,60,70,70,'acc',.08)+T(x+35,92,'T FF','tacc','middle')+T(x+35,112,'Q'+i,'tred','middle')+L(x+70,80,x+95,80)}
 b+=L(480,160,880,160)+T(470,164,'CLK (all together)','','end');
 [0,1,2].forEach(i=>{const x=520+i*120;b+=L(x+35,130,x+35,160)});
 b+=T(560,50,'T0 = 1','','middle')+T(680,50,'T1 = Q0','','middle')+T(800,50,'T2 = Q0·Q1','','middle');
 b+=T(690,200,'every flip-flop sees the same clock: no ripple delay','','middle');
 return svg(900,240,b)})();

exports.dg_shift=(()=>{let b='';
 for(let i=0;i<4;i++){const x=100+i*110;b+=rect(x,40,70,60,'acc',.08)+T(x+35,76,'D FF','tacc','middle')+T(x+35,120,'Q'+i,'tred','middle')+L(x+70,70,x+110,70)+L(x+35,100,x+35,106)}
 b+=L(60,70,100,70)+T(56,74,'Din','','end')+L(60,160,540,160)+T(550,164,'CLK','','start')+[0,1,2,3].map(i=>L(135+i*110,160,135+i*110,100)).join('');
 b+=T(300,22,'4-bit serial-in shift register','tacc','middle');
 b+=T(300,200,'Load 1011 serially: 4 clock pulses. Output after k pulses holds the last k input bits.','','middle');
 b+=T(740,40,'Ring counter (Q3 → Din):','tacc','start')+T(740,64,'1000 → 0100 → 0010 → 0001','','start')+T(740,84,'MOD n for n flip-flops','','start')
  +T(740,120,'Johnson counter (Q3\u0305 → Din):','tacc','start')+T(740,144,'0000 → 1000 → 1100 → 1110','','start')+T(740,164,'1111 → 0111 → 0011 → 0001 → 0000','','start')+T(740,184,'MOD 2n for n flip-flops','','start');
 return svg(900,215,b)})();

exports.dg_dac=(()=>{let b='';
 b+=T(230,20,'R-2R ladder DAC (4 bits)','tacc','middle');
 const xs=[120,220,320,420];
 b+=L(60,110,480,110);
 xs.forEach((x,i)=>{b+=rect(x-35,80,70,20,'',0)+T(x,95,'R','','middle'); });
 b+=L(60,110,60,150);
 // simple depiction: three R in series horizontally and 2R legs down
 b+=T(60,175,'2R','','middle');
 [150,250,350,450].forEach((x,i)=>{b+=L(x,110,x,130)+rect(x-12,130,24,34,'',0)+T(x,152,'2R','','middle')+L(x,164,x,190)+circ(x,196,5,'')+T(x,214,'b'+(3-i),'','middle')});
 b+=T(230,240,'bits switch each 2R leg to Vref (1) or ground (0)','','middle');
 b+=L(480,110,560,110)+T(520,100,'','','middle')+path([[580,80],[580,140],[650,110],[580,80]],'')+T(591,104,'−','','middle')+T(591,128,'+','','middle')
  +L(560,98,580,98)+L(650,110,720,110)+T(728,114,'Vo','tred','start')+L(560,98,560,50)+L(560,50,700,50)+L(700,50,700,110)+T(630,44,'Rf = R','','middle')
  +L(580,122,560,122)+L(560,122,560,150);
 b+=T(650,190,'Vo = −Vref (b3/2 + b2/4 + b1/8 + b0/16)','tred','middle');
 return svg(900,260,b)})();

exports.dg_adc=(()=>{let b='';
 b+=T(200,20,'(a) Flash ADC: 2ⁿ−1 comparators','tacc','middle');
 for(let i=0;i<4;i++){const y=50+i*50;b+=L(90,y+6,150,y+6)+path([[150,y-8],[150,y+22],[190,y+7],[150,y-8]],'')+L(190,y+7,230,y+7)+T(70,y+10,'k'+(i+1)+'/8 Vref','','end')}
 b+=rect(230,40,50,180,'acc',.08)+T(255,135,'ENC','tacc','middle')+L(280,130,330,130)+T(336,134,'b','tred','start')
  +T(200,245,'fastest, but hardware grows as 2ⁿ','','middle');
 b+=T(600,20,'(b) Dual-slope ADC','tacc','middle');
 const p=P(480,40,230,150,0,3,0,1.2);
 b+=p.axes('time','Vint')+path([[p.X(0),p.Y(0)],[p.X(1),p.Y(1)],[p.X(2.2),p.Y(0)]],'red')+L(p.X(1),p.Y(1),p.X(1),p.Y(1))
  +T(p.X(.5),p.Y(.5)-14,'T1 fixed','tacc','middle')+T(p.X(1.6),p.Y(.55)-8,'T2 ∝ Vin','tred','middle')
  +T(600,235,'Vin·T1 = Vref·T2  →  T2 = T1·Vin/Vref','','middle');
 b+=T(820,60,'SAR','tacc','middle')+T(820,84,'n clocks for n bits','','middle')+T(820,104,'binary search','','middle');
 return svg(900,255,b)})();

exports.dg_cmos=(()=>{let b='';
 b+=T(160,20,'CMOS NAND, A and B','tacc','middle');
 b+=L(160,40,160,60)+T(160,34,'VDD','','middle')+L(110,60,210,60);
 b+=rect(100,62,36,34,'',0)+T(118,84,'P A','','middle')+rect(184,62,36,34,'',0)+T(202,84,'P B','','middle')
  +L(118,60,118,62)+L(202,60,202,62)+L(118,96,118,112)+L(202,96,202,112)+L(118,112,202,112)+L(160,112,160,130)+dot(160,112)
  +L(160,130,260,130)+T(268,134,'Y','tred','start')
  +rect(142,134,36,34,'',0)+T(160,156,'N A','','middle')+rect(142,172,36,34,'',0)+T(160,194,'N B','','middle')+L(160,206,160,225)+T(160,240,'GND','','middle');
 b+=T(520,40,'pull-up: PMOS in parallel','','start')+T(520,64,'pull-down: NMOS in series','','start')+T(520,100,'Y = 0 only when A = B = 1','tred','start')
  +T(520,140,'Static power ≈ 0 (no DC path).','','start')+T(520,164,'Dynamic power  P = α C V² f','tacc','start')+T(520,188,'Delay ∝ R·C of the series stack (NOR is slower: series PMOS).','','start');
 return svg(900,255,b)})();

// ---- revised versions (override earlier drafts) ----
exports.dg_gates=(()=>{let b='';
 const names=[['and','AND','Y = A·B','0001'],['or','OR','Y = A+B','0111'],['not','NOT','Y = A\u0305','10'],['nand','NAND','Y = (A·B)\u0305','1110'],['nor','NOR','Y = (A+B)\u0305','1000'],['xor','XOR','Y = A⊕B','0110']];
 names.forEach(([t,n,e,tt],i)=>{const x=60+i*145,y=50;const g=G(t,x,y);b+=g.s+T(x+20,y-14,n,'tacc','middle')+T(x+22,y+58,e,'','middle');
  b+=T(x+22,y+80,t==='not'?'A: 0 1':'AB: 00 01 10 11','','middle')+T(x+22,y+100,'Y:  '+tt.split('').join('   '),'tred','middle')});
 b+=T(450,188,'NAND and NOR are universal: every other gate can be built from either alone.','','middle');
 return svg(900,200,b)})();

exports.dg_adders=(()=>{let b='';
 b+=T(190,22,'(a) Half adder','tacc','middle');
 const g1=G('xor',120,50),g2=G('and',120,110);
 b+=g1.s+g2.s+T(40,62,'A','','end')+T(40,128,'B','','end')
  +L(46,58,108,58)+dot(70,58)+L(70,58,70,118)+L(70,118,108,118)
  +L(46,124,90,124)+L(90,124,90,72)+L(90,72,108,72)+dot(90,124)+L(90,124,108,132)
  +T(g1.o[0]+8,g1.o[1]+5,'S = A⊕B','tred','start')+T(g2.o[0]+8,g2.o[1]+5,'C = A·B','tred','start');
 b+=T(190,200,'two gates: XOR for the sum bit, AND for the carry','','middle');
 b+=T(640,22,'(b) Full adder = two half adders + OR','tacc','middle');
 const ha=(x,y,l)=>rect(x,y,70,70,'acc',.08)+T(x+35,y+30,'HA','tacc','middle')+T(x+35,y+50,l,'','middle');
 const og=G('or',760,150);
 b+=ha(500,40,'1')+ha(620,95,'2')
  +L(450,60,500,60)+L(450,80,500,80)+T(440,64,'A','','end')+T(440,84,'B','','end')
  +L(570,60,600,60)+L(600,60,600,115)+L(600,115,620,115)+T(580,54,'S1','','middle')
  +L(570,95,590,95)+L(590,95,590,166)+L(590,166,748,166)+T(580,112,'C1','','end')
  +L(450,140,620,140)+T(440,144,'Cin','','end')
  +L(690,115,800,115)+T(808,119,'Sum','tred','start')
  +L(690,150,720,150)+L(720,150,720,180)+L(720,180,748,180)
  +og.s+T(og.o[0]+8,og.o[1]+5,'Cout','tred','start');
 b+=T(650,235,'Sum = A⊕B⊕Cin,   Cout = AB + Cin(A⊕B)','','middle');
 return svg(900,250,b)})();

exports.dg_cla=(()=>{let b='';
 b+=T(290,16,'Ripple carry: the carry passes through every stage','tacc','middle');
 for(let i=0;i<4;i++){const x=50+i*130;b+=rect(x,64,80,56,'acc',.08)+T(x+40,97,'FA'+(3-i),'tacc','middle')
  +L(x+25,42,x+25,64)+L(x+55,42,x+55,64)+T(x+25,38,'A'+(3-i),'','middle')+T(x+55,38,'B'+(3-i),'','middle')+L(x+40,120,x+40,140)+T(x+40,156,'S'+(3-i),'tred','middle');
  if(i<3)b+=arr(x+80,92,x+130,92,'acc')+T(x+105,84,'C'+(3-i),'tacc','middle')}
 b+=arr(10,92,50,92,'acc')+T(30,84,'C0','tacc','middle')+arr(520,92,560,92,'acc')+T(560,84,'C4','tacc','start');
 b+=T(290,185,'delay ≈ 2 gate delays per stage, so 2n gate delays for n bits','','middle');
 b+=T(740,30,'Look-ahead','tacc','middle')+T(740,60,'Gi = Ai·Bi   (generate)','','middle')+T(740,84,'Pi = Ai⊕Bi   (propagate)','','middle')
  +T(740,114,'C1 = G0 + P0C0','tred','middle')+T(740,138,'C2 = G1 + P1G0 + P1P0C0','tred','middle')
  +T(740,162,'C3 = G2 + P2G1 + P2P1G0 + P2P1P0C0','tred','middle')+T(740,190,'all carries after 2 gate levels','','middle');
 return svg(900,205,b)})();

exports.dg_mux=(()=>{let b='';
 b+=T(170,20,'(a) 4:1 multiplexer','tacc','middle');
 b+=path([[110,40],[230,60],[230,180],[110,200],[110,40]],'');
 [0,1,2,3].forEach(i=>{b+=L(70,65+i*35,110,65+i*35)+T(64,70+i*35,'I'+i,'','end')});
 b+=L(230,120,290,120)+T(298,124,'Y','tred','start')+L(150,190,150,225)+L(185,185,185,225)+T(150,240,'S1','','middle')+T(185,240,'S0','','middle');
 b+=T(170,268,'Y = S1\u0305S0\u0305 I0 + S1\u0305S0 I1 + S1S0\u0305 I2 + S1S0 I3','','middle');
 b+=T(620,20,'(b) 8:1 mux from two 4:1 and one 2:1','tacc','middle');
 b+=rect(470,45,80,70,'acc',.08)+T(510,85,'4:1','tacc','middle')+rect(470,150,80,70,'acc',.08)+T(510,190,'4:1','tacc','middle')
  +rect(640,95,70,80,'acc',.08)+T(675,140,'2:1','tacc','middle')
  +L(430,70,470,70)+T(425,74,'I0–I3','','end')+L(430,175,470,175)+T(425,179,'I4–I7','','end')
  +L(550,80,600,80)+L(600,80,600,120)+L(600,120,640,120)+L(550,185,600,185)+L(600,185,600,150)+L(600,150,640,150)+L(710,135,770,135)+T(778,139,'Y','tred','start')
  +L(510,115,510,128)+T(510,142,'S1 S0','','middle')+L(510,220,510,233)+T(510,247,'S1 S0','','middle')+L(675,175,675,200)+T(675,215,'S2','','middle')
  +T(620,285,'S1, S0 feed both 4:1 muxes; S2 picks between them','','middle');
 return svg(900,300,b)})();

exports.dg_latch=(()=>{let b='';
 b+=T(200,22,'(a) SR latch from NOR gates','tacc','middle');
 const g1=G('nor',140,50),g2=G('nor',140,140);
 b+=g1.s+g2.s+T(60,62,'R','','end')+T(60,166,'S','','end')+L(66,58,128,58)+L(66,162,128,162)
  +L(g1.o[0],g1.o[1],330,g1.o[1])+T(338,g1.o[1]+5,'Q','tred','start')+L(g2.o[0],g2.o[1],330,g2.o[1])+T(338,g2.o[1]+5,'Q\u0305','tred','start')
  +dot(290,g1.o[1])+L(290,g1.o[1],290,128)+L(290,128,110,128)+L(110,128,110,150)+L(110,150,128,150)
  +dot(270,g2.o[1])+L(270,g2.o[1],270,86)+L(270,86,110,86)+L(110,86,110,72)+L(110,72,128,72);
 b+=T(200,230,'S R:  0 0 hold,   1 0 set,   0 1 reset,   1 1 not allowed','','middle');
 b+=T(640,22,'(b) Gated D latch and characteristic equations','tacc','middle');
 b+=rect(520,50,120,100,'acc',.08)+T(580,92,'D latch','tacc','middle')+T(580,115,'transparent when E = 1','','middle')
  +L(480,70,520,70)+T(474,74,'D','','end')+L(480,130,520,130)+T(474,134,'E','','end')+L(640,70,690,70)+T(698,74,'Q','tred','start');
 b+=T(640,185,'SR: Q⁺ = S + R\u0305 Q  (SR = 0)      D: Q⁺ = D','','middle')+T(640,207,'JK: Q⁺ = J Q\u0305 + K\u0305 Q      T: Q⁺ = T ⊕ Q','','middle');
 return svg(900,245,b)})();

exports.dg_ffwave=(()=>{let b='';
 const x0=90,u=80;
 const sq=(y,edges,init,h=36)=>{let pts=[[x0,y+(init?0:h)]],lv=init;edges.forEach(e=>{pts.push([x0+e,y+(lv?0:h)]);lv=1-lv;pts.push([x0+e,y+(lv?0:h)])});pts.push([x0+640,y+(lv?0:h)]);return pts};
 const ce=[];for(let i=0;i<8;i++){ce.push(i*u+0.001);ce.push(i*u+40)}
 b+=T(x0-10,75,'CLK','','end')+path(sq(50,ce.filter(e=>e<640),0),'');
 b+=T(x0-10,145,'D','','end')+path(sq(122,[95,300,520],0),'acc');
 b+=T(x0-10,215,'Q','','end')+path(sq(192,[168,328,568],0),'red');
 [160,320,560].forEach(e=>{b+=L(x0+e,40,x0+e,250,dash)});
 b+=L(x0+140,246,x0+160,246)+T(x0+150,262,'ts','tacc','middle')+L(x0+160,246,x0+176,246)+T(x0+170,278,'th','tred','middle')
  +L(x0+160,232,x0+168,232)+T(x0+190,230,'tcq','','start');
 b+=T(450,305,'D is sampled at each rising edge; Q changes tcq after it','','middle');
 return svg(900,320,b)})();

exports.dg_ripple=(()=>{let b='';
 for(let i=0;i<3;i++){const x=80+i*140;b+=rect(x,30,80,70,'acc',.08)+T(x+40,62,'T FF','tacc','middle')+T(x+40,84,'T = 1','','middle')
  +L(x-30,70,x,70)+L(x+80,50,x+100,50)+T(x+92,42,'Q'+i,'tred','middle')
  +(i<2?L(x+100,50,x+100,70)+L(x+100,70,x+110,70):'')}
 b+=L(30,70,80,70)+T(24,74,'CLK','','end');
 const x0=90,unit=720/16;
 const wave=(y,n,off,div,init)=>{let lv=init,pts=[[x0,y+(lv?0:22)]];for(let k=off;k<=16;k+=div){pts.push([x0+k*unit,y+(lv?0:22)]);lv=1-lv;pts.push([x0+k*unit,y+(lv?0:22)])}pts.push([x0+720,y+(lv?0:22)]);return T(x0-10,y+17,n,'','end')+path(pts,n==='CLK'?'':'acc')};
 b+=wave(140,'CLK',1,1,1)+wave(180,'Q0',1,2,0)+wave(220,'Q1',3,4,0)+wave(260,'Q2',7,8,0);
 for(let k=1;k<16;k+=2)b+=L(x0+k*unit,135,x0+k*unit,285,'class="grid" stroke-opacity=".25"');
 b+=T(450,315,'Count Q2Q1Q0: 000, 001, 010, 011, 100, 101, 110, 111, 000 ...  each stage halves the frequency','','middle');
 b+=T(x0+360,126,'each flip-flop toggles on the falling edge of the one before it','tacc','middle');
 return svg(900,330,b)})();

exports.dg_shift=(()=>{let b='';
 for(let i=0;i<4;i++){const x=100+i*110;b+=rect(x,40,70,60,'acc',.08)+T(x+35,76,'D FF','tacc','middle')+T(x+35,120,'Q'+i,'tred','middle')+L(x+70,70,x+110,70)+L(x+35,100,x+35,106)}
 b+=L(60,70,100,70)+T(56,74,'Din','','end')+L(60,160,540,160)+T(550,164,'CLK','','start')+[0,1,2,3].map(i=>L(135+i*110,160,135+i*110,106)).join('');
 b+=T(300,22,'4-bit serial-in shift register','tacc','middle');
 b+=T(300,195,'Load 1011 serially: 4 clock pulses. After k pulses the register holds the last k bits.','','middle');
 b+=T(40,235,'Ring counter (Q3 feeds Din):  1000 → 0100 → 0010 → 0001 → 1000 …  MOD n for n flip-flops','','start')
  +T(40,262,'Johnson counter (Q3\u0305 feeds Din):  0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000   MOD 2n','','start');
 return svg(900,280,b)})();

exports.dg_dac=(()=>{let b='';
 b+=T(260,20,'R-2R ladder DAC (4 bits)','tacc','middle');
 b+=L(60,110,550,110);
 [140,240,340,440].forEach((x,i)=>{b+=L(x,110,x,130)+rect(x-12,130,24,34,'',0)+T(x,152,'2R','','middle')+L(x,164,x,190)+circ(x,196,5,'')+T(x,214,'b'+i,'','middle')});
 [190,290,390].forEach(x=>{b+=rect(x-20,100,40,20,'',0)+T(x,115,'R','','middle')});
 b+=L(60,110,60,130)+rect(48,130,24,34,'',0)+T(60,152,'2R','','middle')+L(60,164,60,185)+L(46,185,74,185)+T(60,202,'GND','','middle');
 b+=T(440,76,'MSB','','middle')+T(140,76,'LSB','','middle');
 b+=L(550,110,570,110)+path([[600,78],[600,142],[670,110],[600,78]],'')+T(611,100,'−','','middle')+T(611,130,'+','','middle')
  +L(570,110,570,98)+L(570,98,600,98)+L(600,122,580,122)+L(580,122,580,160)+L(570,160,590,160)+L(670,110,740,110)+T(748,114,'Vo','tred','start')
  +L(570,98,570,50)+L(570,50,710,50)+L(710,50,710,110)+rect(620,42,50,16,'',0)+T(645,55,'Rf = R','','middle');
 b+=T(650,190,'Vo = −Vref (b3/2 + b2/4 + b1/8 + b0/16)','tred','middle');
 b+=T(300,245,'each 2R leg switches to Vref (bit = 1) or ground (bit = 0)','','middle');
 return svg(900,262,b)})();

exports.dg_place=(()=>{let b='';
 b+=T(450,20,'Place value: each digit is worth digit × base^position','tacc','middle');
 const row=(y,base,digs,name)=>{let s=T(40,y+18,name,'tacc','start');
  digs.forEach((d,i)=>{const x=200+i*95,pos=3-i-(i>=4?0:0);const e=(i<4)?3-i:3-i;
   s+=rect(x,y,80,30,'acc',.06)+T(x+40,y+21,d,'','middle')+T(x+40,y+46,base+'^'+e,'','middle')});
  return s};
 // binary 1011.101: exponents 3 2 1 0 . -1 -2 -3
 const dg=['1','0','1','1','1','0','1'];
 dg.forEach((d,i)=>{const x=60+i*110,e=3-i;b+=rect(x,50,80,34,'acc',.06)+T(x+40,73,d,'','middle')+T(x+40,104,'2^'+e,'','middle')+T(x+40,124,String(Math.pow(2,e)),'tred','middle')});
 b+=T(60+4*110-15,80,'.','tacc','middle');
 b+=T(450,165,'1011.101₂ = 8 + 0 + 2 + 1 + 0.5 + 0 + 0.125 = 11.625','tred','middle');
 b+=T(450,195,'Binary ↔ octal ↔ hex: group 3 bits (octal) or 4 bits (hex) from the point outward','','middle');
 return svg(900,215,b)})();
