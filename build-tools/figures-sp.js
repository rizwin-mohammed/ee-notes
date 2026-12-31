const {svg,T,L,dash,arr,dot,circ,rect,path,P,D,cross,cdot,zig,coilv,mach}=require('./figures-dc.js')._h;
const ds=s=>s.replace('<path','<path stroke-dasharray="5 4"');

exports.sp_stepseq=(()=>{let b='';
 const x0=110,w=640,rows=[['A',0],['B',1],['C',2]];
 b+=T(x0,20,'Three-phase variable-reluctance stepper, excitation A, B, C, A ... (each step 15° for 8 rotor teeth)','tacc','start');
 rows.forEach(([n,k],i)=>{const y=60+i*50;let pts=[[x0,y+30]];
  for(let s=0;s<8;s++){const on=(s%3)===k;const xa=x0+s*80,xb=xa+80;pts.push([xa,y+(on?0:30)]);pts.push([xb,y+(on?0:30)])}
  b+=T(x0-30,y+20,'phase '+n,'','end')+path(pts,'acc')});
 const y=285;let pts=[[x0,y]];for(let s=0;s<8;s++){pts.push([x0+s*80,y-s*12]);pts.push([x0+s*80+80,y-s*12])}
 b+=path(pts,'red')+T(x0-30,y-30,'rotor','tred','end')+L(x0,y,x0+640,y,dash);
 for(let s=0;s<8;s++)b+=T(x0+s*80+40,y+22,'step '+(s+1),'','middle');
 b+=T(x0+650,y-70,'15° per pulse','tred','start');
 return svg(900,320,b)})();

exports.sp_steptq=(()=>{let b='';
 const p=P(60,40,380,170,-60,60,-1.2,1.2);
 b+=p.axes('θ (elec. deg)','torque (pu)')+L(p.X(-60),p.Y(0),p.X(60),p.Y(0))
  +p.curve(x=>-Math.sin(x*D*3),'acc',-60,60)+ds(p.curve(x=>-Math.sin((x-20)*D*3),'red',-60,60))
  +T(p.X(-52),p.Y(1.12),'phase A','tacc','start')+T(p.X(14),p.Y(1.12),'phase B','tred','start')
  +T(p.X(-45),p.Y(-1.1),'holding torque','','start')+T(p.X(-14),p.Y(.1)-6,'stable','','middle')
  +T(p.X(6),p.Y(-0.45)+0,'','','middle');
 const q=P(540,40,300,170,0,10,0,1.2);
 b+=q.axes('pulses/s','torque')+q.curve(x=>1.0/(1+(x/6)**2),'red',0,10)+q.curve(x=>0.85/(1+(x/2.5)**2),'acc',0,10)
  +T(q.X(5.5),q.Y(.52),'pull-out','tred','start')+T(q.X(1.8),q.Y(.3),'pull-in','tacc','start')
  +T(210,235,'torque against angle (one phase, step 20° here)','','middle')+T(700,235,'torque against pulse rate','','middle');
 return svg(900,250,b)})();

exports.sp_acservo=(()=>{let b='';
 const p=P(60,30,360,210,0,1.2,0,1.2);
 const vc=[1,.75,.5,.25];
 b+=p.axes('speed (pu)','torque (pu)');
 vc.forEach((v,i)=>{const n0=2*v/(1+v*v);b+=p.curve(x=>v-x*(1+v*v)/2,i?'acc':'red',0,n0)+T(p.X(n0)+4,p.Y(0)-6,'Vc='+v,i?'tacc':'tred','start')});
 b+=T(p.X(.2),p.Y(1.1),'high R2: torque falls linearly with speed','tred','start');
 const q=P(540,30,300,210,0,2,0,1.2);
 b+=q.axes('slip','torque (pu)')+q.curve(s=>2*0.2*s/(0.04+s*s),'acc',0,2)+q.curve(s=>2*1.5*s/(2.25+s*s)*0.9,'red',0,2)
  +T(q.X(.32),q.Y(1.03),'ordinary cage','tacc','start')+T(q.X(.9),q.Y(.52),'servo (s_m > 1)','tred','start')
  +T(210,262,'torque against speed for four control voltages','','middle')+T(700,262,'rotor resistance shifts s_m past 1','','middle');
 return svg(900,275,b)})();

exports.sp_bldc=(()=>{let b='';
 const x0=70,w=720,h=40,names=['e_a','e_b','e_c','H_a','H_b','H_c','i_a'];
 const trap=(ph)=>x=>{let a=(((x-ph)%360)+360)%360;if(a<60)return a/60;if(a<180)return 1;if(a<240)return 1-(a-180)/30*1;if(a<300)return -1;return -1+(a-300)/60;};
 // trapezoid: rises 0-60 (full), flat 60-180, falls 180-240 (-1), flat... define properly
 const E=(ph)=>x=>{let a=(((x-ph)%360)+360)%360;if(a<60)return -1+a/30;if(a<180)return 1;if(a<240)return 1-(a-180)/30;return -1};
 const rows=[['e_a',0],['e_b',-120],['e_c',-240]];
 rows.forEach(([n,ph],i)=>{const y=50+i*50;let pts=[];for(let k=0;k<=360;k+=3)pts.push([x0+k*w/360,y-E(ph)(k)*16]);b+=path(pts,['acc','red','']['012'.indexOf(i)])+T(x0-8,y+4,n,'','end')});
 const H=(ph)=>x=>E(ph)(x)>0?1:0;
 [['H_a',0],['H_b',-120],['H_c',-240]].forEach(([n,ph],i)=>{const y=215+i*28;let pts=[];for(let k=0;k<=360;k+=1){pts.push([x0+k*w/360,y-H(ph)(k)*14])}b+=path(pts,'')+T(x0-8,y+4,n,'','end')});
 for(let k=30;k<=330;k+=60)b+=L(x0+k*w/360,30,x0+k*w/360,300,dash);
 for(let s=0;s<5;s++)b+=T(x0+(s*60+60)*w/360,20,'step '+(s+1),'','middle');b+=T(x0+345*w/360,20,'6','','middle');
 b+=T(x0+360*w/360+8,60,'back-EMF','tacc','start')+T(x0+360*w/360+8,215,'Hall sensors','','start')
  +T(450,322,'rotor angle (electrical degrees); the six Hall states give six commutation steps, two phases conduct at a time','','middle');
 return svg(900,335,b)})();

exports.sp_univ=(()=>{let b='';
 const p=P(60,30,400,210,0,1.2,0,1.2);
 b+=p.axes('speed (pu)','torque (pu)')+p.curve(x=>0.22/(x*x+0.18),'red',0,1.2)+p.curve(x=>0.85*0.22/(x*x+0.18),'acc',0,1.2)
  +T(p.X(.28),p.Y(1.05),'DC supply','tred','start')+T(p.X(.4),p.Y(.55),'AC supply (same V)','tacc','start');
 const q=P(560,30,280,210,0,360,-.2,2.3);let pts=[];
 b+=q.axes('ωt (deg)','torque')+L(q.X(0),q.Y(0),q.X(360),q.Y(0))+q.curve(x=>1-Math.cos(2*x*D),'acc',0,360)+ds(q.curve(x=>1,'red',0,360))+T(q.X(180),q.Y(2.25),'T = K i²','tacc','middle')+T(q.X(180),q.Y(1)-8,'mean = K I²','tred','middle')
  +T(260,265,'DC and AC characteristics','','middle')+T(710,265,'AC torque pulsates at 2f','','middle');
 return svg(900,280,b)})();

exports.sp_heat=(()=>{let b='';
 const p=P(70,30,400,200,0,5,0,1.2);
 b+=p.axes('time (τh)','temperature rise θ (pu of θf)')+p.curve(x=>1-Math.exp(-x),'red',0,5)+ds(p.curve(x=>Math.exp(-x),'acc',0,5))
  +L(p.X(0),p.Y(1),p.X(5),p.Y(1),dash)+T(p.X(5)+4,p.Y(1)+4,'θf','','start')
  +L(p.X(0),p.Y(.632),p.X(1),p.Y(.632),dash)+L(p.X(1),p.Y(.632),p.X(1),p.Y(0),dash)+T(p.X(1),p.Y(0)+16,'τh','','middle')+T(p.X(1.1),p.Y(.57),'63.2 %','tred','start')
  +T(p.X(2.2),p.Y(.1)-2,'cooling','tacc','start')+T(p.X(1.6),p.Y(.95)-18,'heating','tred','start');
 const q=P(560,30,280,200,0,4,0,2.2);
 b+=q.axes('on-time','rating (pu)')+q.curve(t=>1/Math.sqrt(1-Math.exp(-t)),'red',.3,4)+L(q.X(0),q.Y(1),q.X(4),q.Y(1),dash)+T(q.X(3.3),q.Y(1)-6,'continuous rating','','middle')
  +T(270,258,'heating and cooling exponentials','','middle')+T(710,258,'a short-time rating exceeds the continuous one','','middle');
 return svg(900,270,b)})();
