// DC machine figures (armature reaction, commutation, connections, characteristics, speed control, braking)
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" fill="none" stroke="currentColor" stroke-width="1.6" role="img">${b.replace(/<text /g,'<text stroke="none" ')}</svg>`;
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const L=(a,b,c,d,x='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${x}/>`;
const dash='stroke-dasharray="5 4"';
const arr=(a,b,c,d,cls='')=>L(a,b,c,d,`class="${cls}"`)+`<path d="M-8 -4.5L0 0L-8 4.5" transform="translate(${c} ${d}) rotate(${Math.atan2(d-b,c-a)*180/Math.PI})" class="${cls}"/>`;
const dot=(x,y,c='')=>`<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor" class="${c}"/>`;
const circ=(x,y,r,c='',st='')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}" ${st}/>`;
const rect=(x,y,w,h,cls='',fo=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${cls}" ${fo?`style="fill:currentColor;fill-opacity:${fo}"`:'style="fill:var(--bg)"'}/>`;
const path=(pts,c='')=>`<path d="${pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')}" class="${c}"/>`;
const P=(x0,y0,w,h,xa,xb,ya,yb)=>{const X=x=>x0+(x-xa)/(xb-xa)*w,Y=y=>y0+h-(y-ya)/(yb-ya)*h;
 return{X,Y,axes:(xl,yl='')=>arr(x0,y0+h,x0+w+8,y0+h)+arr(x0,y0+h,x0,y0-8)+T(x0+w+12,y0+h+5,xl,'','start')+T(x0+8,y0-6,yl,'','start'),
 curve:(f,c='acc',a=xa,b=xb)=>path(Array.from({length:201},(_,i)=>{const x=a+(b-a)*i/200;return[X(x),Y(Math.max(ya,Math.min(yb,f(x))))]}),c)}};
const D=Math.PI/180;
const cross=(x,y,r=5)=>L(x-r,y-r,x+r,y+r)+L(x-r,y+r,x+r,y-r);
const cdot=(x,y,r=5)=>circ(x,y,r)+dot(x,y);
// wedge in screen coordinates, angles in math sense (0 = +x, 90 = up)
const wedge=(cx,cy,r,a1,a2,cls='',fo=.3)=>{const p=a=>[cx+r*Math.cos(a*D),cy-r*Math.sin(a*D)];const [x1,y1]=p(a1),[x2,y2]=p(a2);return `<path d="M${cx} ${cy}L${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)}Z" class="${cls}" style="fill:currentColor;fill-opacity:${fo}" stroke="none"/>`};
const zig=(x,y,w,n=4,h=7)=>{let pts=[[x,y]];const s=w/(2*n+2);pts.push([x+s,y]);for(let i=0;i<2*n;i++)pts.push([x+s*(i+1.5),y+(i%2?h:-h)]);pts.push([x+w-s,y]);pts.push([x+w,y]);return path(pts)};
const coilv=(x,y,h,n=4,w=7)=>{let pts=[[x,y]];const s=h/(2*n+2);pts.push([x,y+s]);for(let i=0;i<2*n;i++)pts.push([x+(i%2?w:-w),y+s*(i+1.5)]);pts.push([x,y+h-s]);pts.push([x,y+h]);return path(pts)};
const mach=(x,y,s,r=20,c='')=>circ(x,y,r,c,'style="fill:var(--bg)"')+T(x,y+5,s,c==='acc'?'tacc':'');
exports._h={svg,T,L,dash,arr,dot,circ,rect,path,P,D,cross,cdot,wedge,zig,coilv,mach};

// ---------- ARMATURE REACTION ----------
exports.dc_arfields=(()=>{let b='';
 const pane=(cx,title,k)=>{let s=T(cx,22,title,'tacc')+rect(cx-122,70,34,110,'',.18)+rect(cx+88,70,34,110,'',.18)+T(cx-105,125,'N','tred')+T(cx+105,125,'S','tacc')+circ(cx,125,56,'','style="fill:var(--bg)"');
  // GNA/brush axis
  s+=L(cx,50,cx,200,dash+' stroke-opacity=".5"')+rect(cx-8,62,16,10,'',.5)+rect(cx-8,178,16,10,'',.5)+T(cx+12,60,'brush','','start')+T(cx+12,205,'GNA','','start');
  return s};
 // (a) main field only
 let cx=150;b+=pane(cx,'(a) Main field alone',0);
 for(const dy of[-30,-12,12,30])b+=arr(cx-88,125+dy,cx+88,125+dy,'acc');
 b+=T(cx,235,'MNA = GNA: brushes at the neutral axis','','middle')+T(cx,252,'(current reverses where coil sides are','','middle')+T(cx,268,'midway between the poles)','','middle');
 // (b) armature alone
 cx=450;b+=pane(cx,'(b) Armature field alone',1);
 for(const dx of[-22,0,22])b+=arr(cx+dx,95,cx+dx,155,'red');
 for(let i=0;i<10;i++){const a=(i*36+18)*D,x=cx+47*Math.cos(a),y=125-47*Math.sin(a);b+=x<cx?cross(x,y,3.5):cdot(x,y,3.5)}
 b+=`<path d="M${cx-30} 181Q${cx-90} 215 ${cx-98} 150" class="red" stroke-dasharray="4 3"/>`+`<path d="M${cx+30} 181Q${cx+90} 215 ${cx+98} 150" class="red" stroke-dasharray="4 3"/>`
  +T(cx,235,'Armature MMF acts along the brush axis,','','middle')+T(cx,252,'90° (electrical) to the main field:','','middle')+T(cx,268,'cross-magnetising','tred','middle');
 // (c) resultant
 cx=750;b+=pane(cx,'(c) Resultant',2);
 b+=arr(cx-88,95,cx+88,110,'acc')+arr(cx-88,125,cx+88,150,'acc')+arr(cx-88,155,cx+88,170,'acc');
 b+=L(cx-31,125+52,cx+31,125-52,'class="red"')+`<path d="M${cx} 105A20 20 0 0 1 ${cx+12} 108" class="red"/>`+T(cx+26,100,'α','tred','start')+T(cx+36,70,'MNA','tred','start');
 b+=T(cx-100,60,'weak tip','','middle')+T(cx-100,194,'','','middle')+T(cx,235,'Flux crowds at one pole tip, thins at the other;','','middle')+T(cx,252,'the magnetic neutral axis (MNA) tilts by α,','','middle')+T(cx,268,'in the direction of rotation (generator)','tred','middle');
 return svg(900,285,b)})();

exports.dc_brushshift=(()=>{let b='';
 const cx=190,cy=135,r=80;
 b+=circ(cx,cy,r,'','style="fill:var(--bg)"')+wedge(cx,cy,r,60,90,'red',.35)+wedge(cx,cy,r,240,270,'red',.35)+wedge(cx,cy,r,90,240,'acc',.18)+wedge(cx,cy,r,-120,60,'acc',.18);
 b+=L(cx,cy-r-18,cx,cy+r+18,dash)+T(cx+6,cy-r-22,'GNA','','start');
 const a=60*D;b+=L(cx+(r+18)*Math.cos(a),cy-(r+18)*Math.sin(a),cx-(r+18)*Math.cos(a),cy+(r+18)*Math.sin(a),'class="red"')+T(cx+(r+22)*Math.cos(a)+4,cy-(r+22)*Math.sin(a)-2,'brush axis','tred','start');
 b+=`<path d="M${cx} ${cy-30}A30 30 0 0 1 ${cx+30*Math.cos(60*D)} ${cy-30*Math.sin(60*D)}" class="red"/>`+T(cx+22,cy-38,'θ','tred','start');
 b+=T(cx-40,cy+8,'cross-','tacc')+T(cx-40,cy+24,'magnetising','tacc')+T(cx+22,cy-58,'demag.','tred','start');
 b+=T(cx,cy+r+50,'Brushes moved forward by θ from the GNA','','middle');
 // right: bookkeeping
 let x=420;
 b+=T(x,50,'Armature ampere-turns per pole (Ic = Ia/A)','tacc','start')
  +T(x,86,'Total:  Z·Ic / 2P','','start')
  +T(x,114,'Belt of 2θ (shaded red) opposes the main field:','','start')
  +T(x,140,'Demagnetising:  Z·Ic·θm / 360','tred','start')
  +T(x,168,'Rest (blue) lies across the field:','','start')
  +T(x,194,'Cross-magnetising:  Z·Ic·( 1/2P − θm/360 )','tacc','start')
  +T(x,232,'θm = mechanical angle of the brush shift,  θe = (P/2)·θm','','start');
 return svg(900,285,b)})();

exports.dc_armmf=(()=>{const p=P(60,30,520,200,0,360,-1.4,1.4);const tri=s=>x=>{let u=((x-s)%360+360)%360;let v=u<180?(u<90?u/90:(180-u)/90):(u<270?-(u-180)/90:-(360-u)/90);return -.7*(v)};
 const main=x=>Math.sign(Math.sin(x*D))*Math.min(1,1.8*Math.abs(Math.sin(x*D)));
 let b=p.axes('electrical degrees','')+L(p.X(0),p.Y(0),p.X(360),p.Y(0),'stroke-opacity=".4"')+p.curve(main,'acc',0,360)+p.curve(tri(0),'',0,360)+p.curve(tri(35),'red',0,360)
  +L(p.X(90),p.Y(-1.2),p.X(90),p.Y(1.2),dash+' stroke-opacity=".4"')+L(p.X(270),p.Y(-1.2),p.X(270),p.Y(1.2),dash+' stroke-opacity=".4"')
  +T(p.X(90),p.Y(1.3),'pole centre (N)','','middle')+T(p.X(270),p.Y(-1.2)+14,'pole centre (S)','','middle')+T(p.X(0),p.Y(0)+16,'GNA','','middle')+T(p.X(180),p.Y(0)+16,'GNA','','middle')
  +T(620,60,'blue: main-field flux density','tacc','start')+T(620,86,'black: armature MMF, brushes on the GNA:','','start')+T(620,106,'zero under the pole centre, so purely','','start')+T(620,126,'cross-magnetising','','start')
  +T(620,158,'red: brushes shifted by θ: the wave slides,','tred','start')+T(620,178,'is no longer zero at the pole centre:','tred','start')+T(620,198,'that residue opposes the main flux','tred','start')+T(620,218,'(demagnetising)','tred','start');
 return svg(900,265,b)})();

exports.dc_compw=(()=>{let b='';
 // developed view: poles on top, armature below, moving right
 b+=rect(60,40,150,50,'',.2)+T(135,70,'N main pole','tred')+rect(250,40,60,60,'',.35)+T(280,28,'interpole (polarity S: generator)','','middle')+rect(350,40,150,50,'',.2)+T(425,70,'S main pole','tacc');
 // compensating slots in the pole shoes
 for(let i=0;i<4;i++){b+=rect(75+i*34,92,16,10,'')+cdot(83+i*34,97,3.5);b+=rect(365+i*34,92,16,10,'')+cross(373+i*34,97,3.5)}
 b+=rect(40,125,500,80,'',.08)+T(300,225,'armature core','','middle');
 for(let i=0;i<14;i++){const x=60+i*34;if(x<245)b+=cross(x,145,4);else b+=cdot(x,145,4)}
 b+=arr(60,185,140,185,'acc')+T(150,189,'motion of armature','tacc','start');
 b+=T(570,60,'armature conductors under N:   ×','','start')+T(570,84,'compensating conductors under N: •','tred','start')+T(570,108,'(opposite: cancel the armature MMF','tred','start')+T(570,128,'under the pole face)','tred','start')
  +T(570,160,'interpole carries armature current,','tacc','start')+T(570,180,'in series; its flux generates the','tacc','start')+T(570,200,'commutating EMF in the short-circuited coil','tacc','start');
 return svg(900,235,b)})();

// ---------- COMMUTATION ----------
exports.dc_commcoil=(()=>{let b='';
 const col=(cx,title,bx,lab,cur,dirR,tt)=>{let s=T(cx,22,title,'tacc');
  const seg=[[cx-95,'a'],[cx-30,'b'],[cx+35,'c']];
  for(const [x,n] of seg){s+=rect(x,95,60,28,'',.25)+T(x+30,114,n,'')}
  s+=rect(bx,52,60,26,'',.55)+T(bx+30,69,'brush','','middle')+L(bx+30,52,bx+30,34);
  s+=`<path d="M${cx-65} 123V160H${cx-0}V123" class="acc"/>`+T(cx-32,178,'coil','tacc','middle');
  s+=dirR===0?arr(cx-52,152,cx-12,152,'red')+T(cx-32,145,lab,'tred','middle'):dirR===1?`<path d="M${cx-52} 152H${cx-12}" class="red" stroke-dasharray="3 3"/>`+T(cx-32,145,lab,'tred','middle'):arr(cx-12,152,cx-52,152,'red')+T(cx-32,145,lab,'tred','middle');
  s+=T(cx,205,tt,'','middle');return s};
 b+=col(150,'(1) before: coil under segment a',50,'+Ic',0,0,'brush touches only a: coil carries +Ic');
 b+=col(450,'(2) short-circuited by the brush',410,'i',0,1,'brush bridges a and b: coil current reverses');
 b+=col(750,'(3) after: brush on segment b',715,'−Ic',0,2,'brush touches only b: coil carries −Ic');
 b+=T(450,235,'Ic = Ia/A is the current of one parallel path; the reversal 2Ic takes the commutation time Tc','','middle');
 return svg(900,250,b)})();

// ---------- CONNECTIONS ----------
const conn=(x0,y0,type,title)=>{let s=T(x0+125,y0-24,title,'tacc','middle');
 const ax=x0+40,top=y0+10,bot=y0+110,tx=x0+250;
 s+=mach(ax,y0+60,'A',22)+L(ax,y0+38,ax,top)+L(ax,y0+82,ax,bot)+L(ax,bot,tx,bot)+circ(tx,top,4)+circ(tx,bot,4)+T(tx+10,top+4,'+','','start')+T(tx+10,bot+4,'−','','start');
 const sh=(x)=>L(x,top,x,y0+38)+coilv(x,y0+38,44)+L(x,y0+82,x,bot)+dot(x,top)+dot(x,bot)+T(x+14,y0+64,'Sh','tacc','start');
 const se=(x,w)=>zig(x,top,w,3,6)+T(x+w/2,top-12,'Se','tred','middle');
 if(type==='sh')s+=L(ax,top,tx,top)+sh(x0+150);
 if(type==='se')s+=L(ax,top,x0+90,top)+se(x0+90,80)+L(x0+170,top,tx,top);
 if(type==='ls')s+=L(ax,top,x0+70,top)+se(x0+70,70)+L(x0+140,top,tx,top)+sh(x0+175);
 if(type==='ss')s+=L(ax,top,x0+110,top)+sh(x0+80)+se(x0+110,70)+L(x0+180,top,tx,top);
 return s};
exports.dc_conn=(()=>{let b=conn(20,50,'sh','(a) shunt')+conn(470,50,'se','(b) series')+conn(20,205,'ls','(c) long-shunt compound')+conn(470,205,'ss','(d) short-shunt compound');
 b+=T(450,362,'Shunt field Sh: many thin turns, across the voltage. Series field Se: few thick turns, in the current path.','','middle');
 return svg(900,375,b)})();

exports.dc_diffcomp=(()=>{let b='';
 const pole=(x,title,diff)=>{let s=T(x+70,22,title,'tacc','middle')+rect(x+20,40,100,28,'',.2)+rect(x+55,68,30,130,'',.2)+T(x+70,58,'yoke','','middle');
  // shunt coil upper, series coil lower
  for(let i=0;i<5;i++)s+=L(x+38,78+i*8,x+102,86+i*8,'');
  for(let i=0;i<3;i++)s+=L(x+36,150+i*14,x+104,158+i*14,'class="red" stroke-width="3"');
  s+=T(x+112,100,'shunt','tacc','start')+T(x+112,112,'(many thin turns)','','start')+T(x+112,170,'series','tred','start')+T(x+112,182,'(few thick turns)','','start');
  s+=arr(x-2,100,x-2,128,'acc')+T(x-6,150,'MMF','tacc','end');
  s+=diff?arr(x-2,190,x-2,162,'red'):arr(x-2,162,x-2,190,'red');
  s+=T(x-8,176,'','','end');
  s+=T(x+70,222,diff?'series coil connected the other way round:':'both MMFs add:','','middle')+T(x+70,240,diff?'its MMF opposes the shunt MMF':'Φ = Φsh + Φse','','middle');return s};
 b+=pole(70,'(a) cumulative',0)+pole(370,'(b) differential',1);
 const p=P(660,45,200,95,0,1,0,2);b+=T(760,22,'(c) flux per pole','tacc','middle')+p.axes('Ia','')+p.curve(x=>1,'',0,1)+p.curve(x=>1+.45*x,'acc',0,1)+p.curve(x=>1-.45*x,'red',0,1)+T(p.X(1)+6,p.Y(1.45),'cum.','tacc','start')+T(p.X(1)+6,p.Y(1),'shunt','','start')+T(p.X(1)+6,p.Y(.55)+8,'diff.','tred','start');
 const q=P(660,175,200,95,0,1,0,2);b+=T(760,160,'(d) speed','tacc','middle')+q.axes('Ia','')+q.curve(x=>1.05-.1*x/(1+.45*x),'acc',0,1)+q.curve(x=>(1-.1*x)/(1-.45*x)*.95,'red',0,1)+T(q.X(1)+6,q.Y(.9),'cum.','tacc','start')+T(q.X(1)+6,q.Y(1.85),'diff.','tred','start');
 return svg(900,290,b)})();

// ---------- GENERATOR / MOTOR CHARACTERISTICS ----------
exports.dc_genchars=(()=>{const p=P(60,30,440,220,0,1.3,0,1.4);
 let b=p.axes('load current I_L','terminal voltage V')
  +p.curve(x=>1-.07*x,'acc',0,1.3)+p.curve(x=>x<.85?1-.1*x:Math.max(0,1-.085-(x-.85)*1.6*(1+(x-.85)*3)),'',0,1.3)
  +p.curve(x=>x<.5?1.5*x+0.0:Math.max(.3,.75+.35*(x-.5)-.9*(x-.5)**2),'red',0,1.3)
  +p.curve(x=>1+.02*x+.1*x*(1-x/1.5)*0+0.12*x,'',0,1.3)+p.curve(x=>1,'',0,1.3).replace('<path','<path stroke-dasharray="2 4"')
  +p.curve(x=>1-.17*x,'',0,1.3)+p.curve(x=>1-.55*x-.1*x*x,'red',0,1.3)
  +T(p.X(1.3)+6,p.Y(.91),'separately excited','tacc','start')+T(p.X(1.3)+6,p.Y(1.18),'over-compound (cum.)','','start')+T(p.X(1.3)+6,p.Y(1.0)-6,'flat compound','','start')+T(p.X(1.3)+6,p.Y(.8)+4,'under-compound','','start')+T(p.X(1.3)+6,p.Y(.11),'differential','tred','start')
  +T(p.X(.55),p.Y(.34)-8,'series','tred','middle')+T(p.X(.96),p.Y(.05),'shunt (folds back)','','start')
  +T(700,60,'All curves are drawn for constant speed.','','start')+T(700,84,'Separately excited: falls by IaRa and the','','start')+T(700,104,'armature-reaction effect.','','start')+T(700,132,'Shunt: field current also falls, so the','','start')+T(700,152,'curve bends back to a short-circuit current.','','start')+T(700,180,'Series: rises along the OCC, then falls.','tred','start');
 return svg(900,275,b)})();

exports.dc_nt=(()=>{const p=P(60,30,440,220,0,1.3,0,2.6);
 let b=p.axes('torque T / T_rated','speed N / N_base')+p.curve(x=>1-.08*x,'acc',0,1.3)+p.curve(x=>.35+.65/Math.sqrt(Math.max(x,.06)),'red',.06,1.3)+p.curve(x=>1.08-.2*x/(1+.3*x),'',0,1.3)+p.curve(x=>.95+.35*x*(1+.2*x),'',0,1.3).replace('<path','<path stroke-dasharray="6 3"')
  +T(p.X(1.3)+6,p.Y(.9),'shunt','tacc','start')+T(p.X(.22),p.Y(1.9),'series','tred','start')+T(p.X(1.3)+6,p.Y(.82)+14,'cumulative','','start')+T(p.X(1.3)+6,p.Y(1.45),'differential','','start')
  +T(640,60,'Shunt: droops only by IaRa.','tacc','start')+T(640,84,'Series: N ∝ 1/√T until saturation,','tred','start')+T(640,104,'then like a shunt line; runaway as T → 0.','tred','start')+T(640,132,'Cumulative compound: droops more,','','start')+T(640,152,'high starting torque.','','start')+T(640,180,'Differential: speed rises with load,','','start')+T(640,200,'unstable; hardly used.','','start');
 return svg(900,275,b)})();

exports.dc_series=(()=>{let b='';
 let p=P(50,40,230,150,0,2,0,1.2);b+=T(165,22,'(a) flux against Ia','tacc')+p.axes('Ia','Φ')+p.curve(x=>Math.min(x*.8,.8+.12*(x-1)),'acc',0,2)+T(p.X(.45),p.Y(.62),'linear','','end')+T(p.X(1.5),p.Y(.98)-6,'saturated','','middle');
 p=P(340,40,230,150,0,2,0,3.2);b+=T(455,22,'(b) torque against Ia','tacc')+p.axes('Ia','T')+p.curve(x=>x*Math.min(x*.8,.8+.12*(x-1)),'red',0,2)+T(p.X(.5),p.Y(.8)-4,'∝ Ia²','tred','start')+T(p.X(1.55),p.Y(1.6)-18,'∝ Ia','tred','start');
 p=P(630,40,230,150,0,2,0,4);b+=T(745,22,'(c) speed against Ia','tacc')+p.axes('Ia','N')+p.curve(x=>(1-.08*x)/Math.max(.25,Math.min(x*.8,.8+.12*(x-1)))*.55,'',.14,2)+T(p.X(.18),p.Y(3.9)+6,'runaway at no load','tred','start');
 b+=T(450,235,'Ia = I_L = I_se. Speed N ∝ (V − Ia(Ra+Rse))/Φ: hyperbola at light load because Φ ∝ Ia.','','middle');
 return svg(900,255,b)})();

// ---------- SPEED CONTROL ----------
exports.dc_ntfam=(()=>{let b='';
 const pn=(x,t)=>{const p=P(x,45,230,150,0,1.2,0,2);return [p,T(x+115,24,t,'tacc')+p.axes('T','N')]};
 let [p,s]=pn(40,'(a) armature resistance');b+=s;for(const r of[0,.25,.5,.9])b+=p.curve(x=>1.1-(.12+r)*x*1.0,r==0?'acc':'',0,1.1);
 b+=T(p.X(1.1)+4,p.Y(.98),'Rext = 0','tacc','start')+T(p.X(1.1)+4,p.Y(.2)+8,'larger Rext','','start');
 [p,s]=pn(330,'(b) field weakening');b+=s;for(const f of[1,.8,.6])b+=p.curve(x=>1.1/f-.12/(f*f)*x,f==1?'acc':'',0,1.2);
 b+=T(p.X(1.2)+4,p.Y(.95),'Φ rated','tacc','start')+T(p.X(.3),p.Y(1.95),'weaker Φ: higher N0, steeper','','start');
 [p,s]=pn(620,'(c) armature voltage');b+=s;for(const v of[1,.75,.5,.25])b+=p.curve(x=>v*1.1-.12*x,v==1?'acc':'',0,1.2);
 b+=T(p.X(1.2)+4,p.Y(.98),'V rated','tacc','start')+T(p.X(.25),p.Y(.22)-6,'lower V: parallel lines','','start');
 b+=T(450,235,'Resistance and voltage control act below base speed; field weakening gives speeds above it.','','middle');
 return svg(900,252,b)})();

exports.dc_regions=(()=>{const p=P(60,30,440,200,0,2.2,0,1.5);
 let b=p.axes('speed ω / ω_base','torque, power (per unit)')+L(p.X(1),p.Y(0),p.X(1),p.Y(1.4),dash)+T(p.X(1),p.Y(0)+16,'base','','middle')
  +p.curve(x=>x<=1?1:1/x,'acc',0,2.2)+p.curve(x=>x<=1?x:1,'red',0,2.2)
  +T(p.X(.45),p.Y(1.0)-8,'torque (constant)','tacc','middle')+T(p.X(1.7),p.Y(.6)-8,'torque ∝ 1/ω','tacc','middle')+T(p.X(.55),p.Y(.5)-6,'power ∝ ω','tred','start')+T(p.X(1.7),p.Y(1)+16,'power (constant)','tred','middle')
  +T(560,70,'Below base speed (armature voltage control):','','start')+T(560,92,'flux full, Ia rated: constant torque,','','start')+T(560,112,'power rises with speed.','','start')+T(560,144,'Above base speed (field weakening):','','start')+T(560,166,'E ≈ V fixed, Ia rated: constant power,','','start')+T(560,186,'torque falls as 1/ω.','','start');
 return svg(900,255,b)})();

exports.dc_wardleonard=(()=>{let b='';
 b+=mach(80,130,'3φ IM',32)+L(112,130,170,130)+mach(200,130,'G',30,'acc')+mach(200,215,'Ex',20)+L(200,195,200,160)
  +L(230,118,330,118)+L(230,142,330,142)+mach(360,130,'M',30,'acc')+L(390,130,470,130)+rect(470,112,80,36,'',.1)+T(510,134,'load','','middle')
  +T(200,72,'DC generator, constant speed','tacc','middle')+T(360,72,'DC motor, fixed field','tacc','middle')
  +L(200,100,200,100)+T(80,95,'AC supply','','middle')
  +rect(560,40,300,150,'',0)+T(570,62,'Armature voltage of M = EMF of G','','start')+T(570,82,'EG ∝ ΦG  (G\'s field current)','','start')+T(570,110,'Vary G\'s field current: voltage 0 → rated,','tacc','start')+T(570,130,'reverse it: voltage and speed reverse.','tacc','start')+T(570,158,'Regeneration: if M overhauls, current','','start')+T(570,176,'reverses and G acts as a motor.','','start')
  +rect(60,205,70,22,'',.1)+T(95,221,'rheostat','','middle')+L(130,216,180,216)+T(235,222,'exciter (fixed DC)','','start');
 return svg(900,250,b)})();

exports.dc_chopper=(()=>{let b='';
 b+=L(40,50,100,50)+T(30,55,'Vs','','end')+`<path d="M100 50L125 38" /><circle cx="100" cy="50" r="2.5"/><circle cx="130" cy="50" r="2.5"/>`+L(130,50,220,50)+L(220,50,220,64)+`<path d="M210 64h20l-10 16z" class="acc"/>`+L(210,80,230,80)+L(220,80,220,110)+L(220,50,300,50)+T(235,76,'D','tacc','start')+mach(300,95,'M',22)+L(300,50,300,73)+L(300,117,300,150)+L(40,150,300,150)+L(40,50,40,150)+L(220,110,220,150)+T(110,34,'chopper','','middle')+T(255,100,'','','start')
  +T(170,185,'Ra + La in the armature, freewheeling diode D','','middle');
 const p=P(430,40,380,70,0,3,0,1.2);b+=p.axes('t','')+T(630,30,'(a) output voltage vo','tacc','middle');
 let pts=[];for(let k=0;k<3;k++){pts.push([p.X(k),p.Y(0)],[p.X(k),p.Y(1)],[p.X(k+.4),p.Y(1)],[p.X(k+.4),p.Y(0)])}pts.push([p.X(3),p.Y(0)]);b+=path(pts,'acc')+T(p.X(.2),p.Y(1)-6,'Ton','tacc','middle')+L(p.X(0),p.Y(.4),p.X(3),p.Y(.4),dash)+T(p.X(3)+6,p.Y(.4)+4,'Vo = D·Vs','tred','start')+T(p.X(.7),p.Y(1)-6,'T','','middle');
 const q=P(430,160,380,70,0,3,0,1.2);b+=q.axes('t','')+T(630,152,'(b) armature current ia','tacc','middle');pts=[];let i0=.45;for(let k=0;k<3;k++){pts.push([q.X(k),q.Y(.5)],[q.X(k+.4),q.Y(.95)],[q.X(k+1),q.Y(.5)])}b+=path(pts,'red')+L(q.X(0),q.Y(.72),q.X(3),q.Y(.72),dash)+T(q.X(3)+6,q.Y(.72)+4,'average Ia','tred','start');
 return svg(900,255,b)})();

// ---------- STARTING AND BRAKING ----------
exports.dc_starter=(()=>{let b='';
 b+=T(190,22,'(a) starter in the armature circuit','tacc','middle');
 b+=circ(40,60,3.5)+circ(40,200,3.5)+T(28,64,'+','','end')+T(28,204,'−','','end')+L(40,60,90,60)+zig(90,60,50,2,6)+zig(150,60,50,2,6)+zig(210,60,50,2,6)+T(115,44,'R1','tred')+T(175,44,'R2','tred')+T(235,44,'R3','tred')+L(140,60,150,60)+L(200,60,210,60)+L(260,60,320,60)+L(320,60,320,102)
  +mach(320,125,'A',22)+L(320,147,320,200)+L(40,200,320,200)
  +L(65,60,65,92)+coilv(65,92,56)+L(65,148,65,200)+dot(65,60)+dot(65,200)+T(80,125,'Sh','tacc','start')
  +T(190,230,'resistance cut out step by step as the speed rises','','middle');
 b+=T(640,22,'(b) armature current while the steps are cut out','tacc','middle');
 const p=P(500,45,260,130,0,1,0,1.3);b+=p.axes('speed','Ia');let pts=[];const imin=.55,imax=1;for(let k=0;k<4;k++){const x0=k*.25,x1=(k+1)*.25-.02;pts.push([p.X(x0),p.Y(imax)],[p.X(x1),p.Y(imin)])}
 b+=path(pts,'red')+L(p.X(0),p.Y(1),p.X(1),p.Y(1),dash)+L(p.X(0),p.Y(.55),p.X(1),p.Y(.55),dash)+T(p.X(1)+6,p.Y(1)+4,'I1 (max)','tred','start')+T(p.X(1)+6,p.Y(.55)+4,'I2 (min)','tred','start');
 b+=T(640,230,'Each step is cut out when Ia has fallen to I2: the current jumps back to I1.','','middle');
 return svg(900,245,b)})();

exports.dc_brake=(()=>{let b='';
 const base=(x,t)=>T(x+100,24,t,'tacc')+mach(x+60,100,'M',24)+L(x+60,76,x+60,46)+L(x+60,124,x+60,150);
 // regenerative
 b+=base(10,'(a) regenerative')+L(70,46,200,46)+L(70,150,200,150)+T(205,50,'supply','','start')+arr(120,56,160,56,'red')+T(140,72,'Ia into supply','tred','middle')+T(100,185,'Ea > V','','middle')+T(100,203,'energy returned to supply','','middle');
 // dynamic
 b+=base(310,'(b) dynamic (rheostatic)')+L(370,46,430,46)+rect(430,32,50,28,'',.1)+T(455,51,'Rb','','middle')+L(480,46,500,46)+L(500,46,500,150)+L(370,150,500,150)+T(400,185,'armature off the supply,','','middle')+T(400,203,'field kept excited:','','middle')+T(400,221,'energy dissipated in Rb','','middle')+arr(430,72,390,72,'red');
 // plugging
 b+=base(610,'(c) plugging')+L(670,46,720,46)+rect(720,32,50,28,'',.1)+T(745,51,'Rb','','middle')+L(770,46,830,46)+T(850,50,'supply','','middle')+L(670,150,830,150)+T(700,185,'supply connections reversed:','','middle')+T(700,203,'I = (V + Ea)/(Ra + Rb)','','middle')+T(700,221,'cut out at zero speed','','middle');
 return svg(900,235,b)})();

exports.dc_quadrants=(()=>{const p=P(60,25,420,240,-1.2,1.2,-1.2,1.2);
 let b=L(p.X(0),p.Y(1.2),p.X(0),p.Y(-1.2))+L(p.X(-1.2),p.Y(0),p.X(1.2),p.Y(0))+T(p.X(1.2)+4,p.Y(0)+4,'T','','start')+T(p.X(0)+6,p.Y(1.2)+10,'N','','start')
  +p.curve(x=>1.05-.2*x,'acc',-.6,1.0)+p.curve(x=>-1.05-.2*x,'acc',-1.0,.6)+p.curve(x=>-.2*x,'red',-1,1)
  +T(p.X(.55),p.Y(.5),'I: motoring','tacc','middle')+T(p.X(-.55),p.Y(.5),'II: regenerative','tacc','middle')+T(p.X(-.55),p.Y(-.55),'III: reverse motoring','tacc','middle')+T(p.X(.55),p.Y(-.5),'IV: plugging / regen. reverse','tacc','middle')
  +T(p.X(.78),p.Y(-.18)+16,'dynamic braking','tred','start')
  +T(520,70,'Motoring in the first quadrant:','tacc','start')+T(520,92,'N > 0, T > 0.','','start')+T(520,122,'Braking: torque opposes speed.','','start')+T(520,150,'Regenerative: Ea > V, the line crosses','','start')+T(520,170,'into quadrant II (reduced V or overhauling).','','start')+T(520,198,'Dynamic: line passes through the origin.','tred','start')+T(520,218,'Plugging: line in quadrant IV.','','start');
 return svg(900,285,b)})();

// ---------- LOSSES, TESTS, PARALLEL OPERATION ----------
exports.dc_effcurve=(()=>{const p=P(60,30,420,200,0,2,0,1.05);const pk=.04,ra=.04;const eta=x=>x/(x+pk+ra*x*x);const xm=Math.sqrt(pk/ra);
 let b=p.axes('load current / rated','efficiency')+p.curve(eta,'acc',.02,2)+p.curve(x=>pk/Math.max(x,.001)*0+ra*x*x*5,'red',0,2)+p.curve(x=>pk*5,'',0,2)
  +L(p.X(xm),p.Y(0),p.X(xm),p.Y(eta(xm)),dash)+dot(p.X(xm),p.Y(eta(xm)))+T(p.X(xm),p.Y(0)+16,'I² Ra = Pk','tred','middle')
  +T(p.X(1.55),p.Y(.97),'η','tacc','start')+T(p.X(1.2),p.Y(.55),'variable loss','tred','start')+T(p.X(1.4),p.Y(.2)-6,'constant loss','','start')
  +T(560,70,'η is maximum where the variable loss','','start')+T(560,92,'equals the constant loss:','','start')+T(560,120,'I = √(Pk / Ra)','tred','start')+T(560,150,'(loss curves drawn ×5 for clarity)','','start');
 return svg(900,260,b)})();

exports.dc_hopkinson=(()=>{let b='';
 b+=mach(200,130,'G',28,'acc')+mach(380,130,'M',28,'acc')+L(228,130,352,130,'stroke-width="4"')+T(290,120,'coupled','','middle')
  +L(200,102,200,60)+L(380,102,380,60)+L(200,60,540,60)+L(200,158,200,200)+L(380,158,380,200)+L(200,200,540,200)
  +circ(540,130,26)+T(540,134,'supply','','middle')+L(540,60,540,104)+L(540,156,540,200)
  +mach(110,130,'B',16)+L(126,130,172,130,'stroke-dasharray="2 3"')+T(110,100,'booster','','middle')
  +T(610,70,'M and G are identical, coupled.','','start')+T(610,92,'The supply provides only the losses of both.','','start')+T(610,122,'Booster B in the G circuit raises its voltage','','start')+T(610,142,'so that G drives current into M (circulating).','','start')+T(610,172,'Efficiency of each machine follows from','tacc','start')+T(610,192,'the readings and the field-circuit losses.','tacc','start');
 return svg(900,235,b)})();

exports.dc_parallel=(()=>{const p=P(60,30,420,200,0,2,0,1.3);
 let b=p.axes('load current','terminal voltage')+p.curve(x=>1.1-.18*x,'acc',0,2)+p.curve(x=>1.0-.1*x,'red',0,2)
  +L(p.X(0),p.Y(.84),p.X(2),p.Y(.84),dash)+T(p.X(2)+6,p.Y(.84)+4,'common V','','start')
  +T(p.X(2)+6,p.Y(.74),'G1: droops more','tacc','start')+T(p.X(2)+6,p.Y(.8)+36,'G2: droops less','tred','start')
  +T(560,70,'Both generators operate at one terminal voltage,','','start')+T(560,92,'so the shallower droop supplies more current.','','start')+T(560,122,'Raise a machine\'s field: its curve moves up,','','start')+T(560,142,'and it takes a larger share.','','start');
 return svg(900,260,b)})();
