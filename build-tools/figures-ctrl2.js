// control-systems proof figures (one per proof box on src/cs-control.md)
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" fill="none" stroke="currentColor" stroke-width="1.6" role="img">${b.replace(/<text /g,'<text stroke="none" ')}</svg>`;
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const L=(a,b,c,d,x='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${x}/>`;
const dash='stroke-dasharray="5 4"';
const arr=(a,b,c,d,cls='')=>L(a,b,c,d,`class="${cls}"`)+`<path d="M-8 -4.5L0 0L-8 4.5" transform="translate(${c} ${d}) rotate(${Math.atan2(d-b,c-a)*180/Math.PI})" class="${cls}"/>`;
const dot=(x,y,c='')=>`<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor" class="${c}"/>`;
const circ=(x,y,r,c='')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const box=(x,y,w,h,s,cls='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="${cls}" style="fill:var(--bg)"/>`+T(x+w/2,y+h/2+5,s);
const sum=(x,y,sg='')=>circ(x,y,13)+L(x-9,y-9,x+9,y+9)+L(x-9,y+9,x+9,y-9)+(sg?T(x-20,y+22,sg,'tred','middle'):'');
const path=(pts,c='',x='')=>`<path d="${pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')}" class="${c}" ${x}/>`;
const P=(x0,y0,w,h,xa,xb,ya,yb)=>{const X=x=>x0+(x-xa)/(xb-xa)*w,Y=y=>y0+h-(y-ya)/(yb-ya)*h;
 return{X,Y,axes:(xl,yl='')=>arr(x0,y0+h,x0+w+8,y0+h)+arr(x0,y0+h,x0,y0-8)+T(x0+w+12,y0+h+5,xl,'','start')+T(x0+8,y0-6,yl,'','start'),
 curve:(f,c='acc',a=xa,b=xb,n=240)=>path(Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return[X(x),Y(Math.max(ya,Math.min(yb,f(x))))]}),c)}};
const D=Math.PI/180;
const arrow=arr;

// ramp response of a type-1 system: constant error e_ss = 1/Kv
exports.pf_ramp=(()=>{const p=P(60,25,520,210,0,10,0,10);let b=p.axes('t (s)','r, c');
 b+=L(p.X(0),p.Y(0),p.X(10),p.Y(10),'class="acc"');
 b+=p.curve(t=>t-1+Math.exp(-t),'red',0,10,200);
 b+=L(p.X(8),p.Y(8),p.X(8),p.Y(7),'');b+=dot(p.X(8),p.Y(8))+dot(p.X(8),p.Y(7));
 b+=T(p.X(8)+10,p.Y(7.5)+4,'e_ss = 1/K_v','tred','start')+T(p.X(5),p.Y(5.6),'r(t) = t','tacc','end')+T(p.X(5.5),p.Y(3.3),'c(t)','tred','start');
 b+=T(330,282,'G = K/(s(s+a)) with K = a = 1: K_v = 1, so the output trails the ramp by 1 unit for ever','tacc');
 return svg(660,296,b)})();

// symmetric roots for a zero row in the Routh array
exports.pf_symroots=(()=>{const cx=330,cy=140;let b=arr(60,cy,600,cy)+arr(cx,250,cx,15)+T(606,cy+5,'σ','','start')+T(cx+8,18,'jω','','start');
 const pts=[[-90,0],[90,0],[0,60],[0,-60],[-90,70],[90,-70]];
 pts.forEach((q,i)=>{b+=dot(cx+q[0],cy-q[1],i<4?'':'red')});
 b+=T(cx-90,cy+18,'−a','','middle')+T(cx+90,cy+18,'+a','','middle');
 b+=T(cx+6,cy-66,'+jb','','start')+T(cx+6,cy+72,'−jb','','start');
 b+=L(cx-90,cy,cx+90,cy,dash);
 b+=T(330,278,'Roots of an even polynomial A(s) occur in pairs s, −s: they are symmetric about the origin','tacc');
 b+=T(330,298,'(red points: a second symmetric set, ±a ∓ jc; both sets are mirror images through the origin)','');
 return svg(660,312,b)})();

// real-axis rule: test point with poles and zeros either side
exports.pf_realaxis=(()=>{const x0=60,w=540,cy=100;const X=v=>x0+(v+6)/8*w;let b=arr(x0,cy,x0+w+10,cy)+T(x0+w+14,cy+5,'σ','','start');
 [[-5,'p','−5'],[-3,'z','−3'],[-1,'p','−1'],[0,'p','0']].forEach(([v,k,l])=>{b+=k==='p'?`<path d="M${X(v)-6} ${cy-6}L${X(v)+6} ${cy+6}M${X(v)-6} ${cy+6}L${X(v)+6} ${cy-6}"/>`:circ(X(v),cy,5);b+=T(X(v),cy+24,l,'','middle')});
 b+=L(X(-1),cy,X(0),cy,'stroke-width="5" class="acc"')+L(X(-5),cy,X(-3),cy,'stroke-width="5" class="acc"');
 b+=dot(X(-0.5),cy-34,'red')+T(X(-0.5),cy-44,'s₁','tred','middle')+dot(X(-2),cy-34,'red')+T(X(-2),cy-44,'s₂','tred','middle')+dot(X(-4),cy-34,'red')+T(X(-4),cy-44,'s₃','tred','middle');
 b+=T(330,170,'s₁ (between −1 and 0): 1 pole to the right → odd → on the locus','tacc');
 b+=T(330,192,'s₂ (between −3 and −1): 2 poles to the right → even → not on the locus','');
 b+=T(330,214,'s₃ (between −5 and −3): 2 poles + 1 zero = 3 to the right → odd → on the locus','tacc');
 b+=T(330,242,'Thick green: the real-axis part of the locus for K(s+3)/[s(s+1)(s+5)]','');
 return svg(660,256,b)})();

// Ziegler-Nichols ultimate-gain experiment
exports.pf_zn=(()=>{const p=P(60,25,520,190,0,12,-1.6,1.6);let b=p.axes('t (s)','c(t)');
 b+=p.curve(t=>Math.sin(2*Math.PI*t/4)*1.0,'acc',0,12,300);
 b+=L(p.X(1),p.Y(-1.35),p.X(5),p.Y(-1.35),'')+T(p.X(3),p.Y(-1.35)+16,'T_u','tred','middle');
 b+=dot(p.X(1),p.Y(1),'red')+dot(p.X(5),p.Y(1),'red')+L(p.X(1),p.Y(1),p.X(5),p.Y(1),dash);
 b+=T(330,262,'Raise K until the loop just oscillates steadily: that gain is K_u, the period of the oscillation is T_u','tacc');
 b+=T(330,284,'P: K = 0.5K_u · PI: K = 0.45K_u, T_i = T_u/1.2 · PID: K = 0.6K_u, T_i = T_u/2, T_d = T_u/8','');
 return svg(660,298,b)})();

// controllable canonical form: chain of integrators
exports.pf_canon=(()=>{let b='';const y=120;
 b+=T(30,y-8,'r','','middle')+arr(36,y,70,y)+sum(83,y)+arr(96,y,130,y);
 const xs=[130,260,390];
 xs.forEach((x,i)=>{b+=box(x,y-20,50,40,'1/s')+arr(x+50,y,x+130,y);b+=T(x+90,y-8,['x₃','x₂','x₁'][i],'tacc','middle');b+=dot(x+90,y)});
 // feedback gains: x3 -> -a2, x2 -> -a1, x1 -> -a0 (bus below)
 [['−a₂',0],['−a₁',1],['−a₀',2]].forEach(([g,i])=>{const xt=xs[i]+90;b+=L(xt,y,xt,y+30,'')+box(xt-22,y+30,44,26,g)+L(xt,y+56,xt,y+96,'')});
 b+=L(100,y+96,xs[2]+90,y+96,'')+arr(100,y+96,100,y+14,'');
 // output gains: b2 on x3, b1 on x2, b0 on x1 (bus above)
 [['b₂',0],['b₁',1],['b₀',2]].forEach(([g,i])=>{const xt=xs[i]+90;b+=L(xt,y,xt,y-36,'')+box(xt-16,y-62,32,26,g)+L(xt,y-62,xt,y-92,'')});
 b+=L(xs[0]+90,y-92,xs[2]+90+60,y-92,'')+arr(xs[2]+90+60,y-92,xs[2]+90+110,y-92,'')+T(xs[2]+90+122,y-88,'y','','start');
 b+=T(330,y+130,'ẋ₃ = −a₂x₃ − a₁x₂ − a₀x₁ + r, with x₁ = x, x₂ = ẋ, x₃ = ẍ; y = b₀x₁ + b₁x₂ + b₂x₃','tacc');
 return svg(660,y+148,b)})();

// observable canonical form
exports.pf_obs=(()=>{let b='';const y=120;
 const xs=[110,250,390];
 xs.forEach((x,i)=>{b+=sum(x-30,y)+arr(x-17,y,x,y)+box(x,y-20,50,40,'1/s')+arr(x+50,y,x+120,y)+dot(x+90,y)+T(x+90,y-8,'x'+(i+1),'tacc','middle')});
 b+=T(40,y-12,'','');
 // u bus on top with b gains
 b+=T(30,y-112,'u','','middle')+L(40,y-108,xs[2]-30,y-108,'');
 [['b₀',0],['b₁',1],['b₂',2]].forEach(([g,i])=>{const xt=xs[i]-30;b+=L(xt,y-108,xt,y-84,'')+box(xt-16,y-84,32,26,g)+arrow(xt,y-58,xt,y-14)});
 // feedback from x3 (output y) along bottom
 b+=L(xs[2]+90,y,xs[2]+90,y+90,'')+L(xs[2]+90,y+90,xs[0]-30,y+90,'');
 [['−a₀',0],['−a₁',1],['−a₂',2]].forEach(([g,i])=>{const xt=xs[i]-30;b+=box(xt+18,y+76,44,26,g)+arrow(xt,y+90,xt,y+14)});
 b+=arr(xs[2]+90,y,xs[2]+160,y)+T(xs[2]+172,y+4,'y = x₃','','start');
 b+=T(330,y+138,'ẋ₁ = −a₀x₃ + b₀u,  ẋ₂ = x₁ − a₁x₃ + b₁u,  ẋ₃ = x₂ − a₂x₃ + b₂u,  y = x₃','tacc');
 return svg(660,y+156,b)})();

// diagonal form: three parallel first-order branches
exports.pf_diag=(()=>{let b='';
 [0,1,2].forEach(i=>{const y=40+i*70;b+=arr(40,y,110,y)+box(110,y-18,90,36,'k'+(i+1)+'/(s − p'+(i+1)+')')+arr(200,y,300,y)});
 b+=L(40,40,40,180,'')+T(26,115,'u','','middle')+L(300,40,300,180,'')+arr(300,110,380,110)+T(396,114,'y','','start');
 b+=T(330,236,'Distinct poles: G = Σ kᵢ/(s − pᵢ). Each branch is one state ẋᵢ = pᵢxᵢ + u, and y = Σ kᵢxᵢ.','tacc');
 return svg(660,252,b)})();

// state transition: composition of two intervals
exports.pf_stm=(()=>{let b=arr(50,100,610,100)+T(616,104,'t','','start');
 [[100,'0'],[300,'t₁'],[520,'t₁ + t₂']].forEach(([x,l])=>{b+=dot(x,100)+T(x,126,l,'','middle')});
 b+=arr(100,70,296,70,'acc')+T(200,56,'Φ(t₁)','tacc','middle')+arr(304,70,516,70,'red')+T(410,56,'Φ(t₂)','tred','middle');
 b+=`<path d="M100 150 Q310 200 520 150" class="" fill="none"/>`+T(310,196,'Φ(t₁ + t₂) = Φ(t₂) Φ(t₁): the state at 0 moves to t₁, then on to t₁ + t₂','tacc','middle');
 b+=T(330,240,'x(t₁) = Φ(t₁)x(0)   then   x(t₁+t₂) = Φ(t₂)x(t₁) = Φ(t₂)Φ(t₁)x(0)','');
 return svg(660,256,b)})();

// state feedback loop
exports.pf_pplace=(()=>{let b='';const y=90;
 b+=T(24,y+4,'r','','middle')+arr(34,y,70,y)+sum(83,y,'−')+arr(96,y,150,y)+box(150,y-22,110,44,'B')+arr(260,y,300,y)+sum(313,y)+arr(326,y,370,y)+box(370,y-22,70,44,'1/s')+arr(440,y,520,y)+dot(480,y)+box(520,y-22,50,44,'C')+arr(570,y,630,y)+T(640,y+4,'y','','start');
 b+=L(480,y,480,y+70,'')+L(480,y+70,313,y+70,'')+arr(313,y+70,313,y+14,'')+box(380,y+52,70,36,'A');
 b+=L(480,y,480,y+120,'')+L(480,y+120,83,y+120,'')+arr(83,y+120,83,y+14,'red')+box(250,y+104,60,32,'K','red');
 b+=T(330,y+170,'u = r − Kx, so ẋ = Ax + B(r − Kx) = (A − BK)x + Br: the poles are the roots of |sI − A + BK|','tacc');
 return svg(660,y+188,b)})();

// zero-order hold
exports.pf_zoh=(()=>{const p=P(60,25,520,190,0,6,-0.2,1.6);let b=p.axes('t / T','');
 [0,1,2,3,4,5].forEach(k=>{b+=L(p.X(k),p.Y(0),p.X(k),p.Y(1.0+0.1*k),'class="red"')+dot(p.X(k),p.Y(1.0+0.1*k),'red')});
 [0,1,2,3,4,5].forEach(k=>{b+=L(p.X(k),p.Y(1.0+0.1*k),p.X(k+1),p.Y(1.0+0.1*k),'class="acc"');if(k<5)b+=L(p.X(k+1),p.Y(1.0+0.1*k),p.X(k+1),p.Y(1.0+0.1*(k+1)),'class="acc"')});
 b+=T(p.X(2.5),p.Y(1.45),'ZOH output: each sample held for T','tacc','middle')+T(p.X(0.1),p.Y(1.3),'samples (red)','tred','start');
 b+=T(330,262,'One impulse in gives a rectangle of height 1 and width T out: h(t) = u(t) − u(t − T)','tacc');
 return svg(660,278,b)})();

// gear train
exports.pf_gear=(()=>{let b='';
 b+=circ(150,110,60,'acc')+circ(150,110,6)+circ(310,110,100,'red')+circ(310,110,6);
 b+=T(150,196,'N₁, r₁, θ₁, ω₁, T₁','tacc','middle')+T(310,236,'N₂, r₂, θ₂, ω₂, T₂','tred','middle');
 b+=T(440,60,'Rim speeds equal:','','start')+T(440,82,'r₁ω₁ = r₂ω₂','tacc','start')+T(440,112,'Power in = power out:','','start')+T(440,134,'T₁ω₁ = T₂ω₂','tacc','start')+T(440,164,'Teeth ∝ radius:','','start')+T(440,186,'N₁/N₂ = r₁/r₂','tacc','start');
 return svg(660,252,b)})();

// block-diagram moves
exports.pf_moves=(()=>{let b='';
 // top: summing point moved past G
 b+=T(10,22,'(a) Summing point moved after G','tacc','start');
 b+=arr(20,60,60,60)+T(18,50,'R','','start')+sum(73,60)+arr(86,60,120,60)+box(120,40,50,40,'G')+arr(170,60,230,60)+T(238,64,'C = G(R ± X)','','start');
 b+=arr(73,100,73,74)+T(73,114,'X','','middle');
 b+=T(350,64,'⇒','','middle');
 b+=arr(380,60,420,60)+T(378,50,'R','','start')+box(420,40,50,40,'G')+arr(470,60,505,60)+sum(518,60)+arr(531,60,570,60)+T(578,64,'C = GR ± GX','','start');
 b+=arr(518,106,518,74)+box(493,106,50,30,'G')+T(518,152,'X','','middle');
 // bottom: take-off moved past G
 b+=T(10,184,'(b) Take-off point moved after G','tacc','start');
 b+=arr(20,226,60,226)+dot(70,226)+arr(70,226,110,226)+box(110,206,50,40,'G')+arr(160,226,240,226)+T(248,230,'C','','start');
 b+=L(70,226,70,286,'')+arr(70,286,130,286)+T(138,290,'R tapped','','start');
 b+=T(360,230,'⇒','','middle');
 b+=arr(390,226,430,226)+box(430,206,50,40,'G')+arr(480,226,520,226)+dot(530,226)+arr(530,226,580,226)+T(588,230,'C','','start');
 b+=L(530,226,530,286,'')+arr(530,286,470,286)+box(410,270,60,32,'1/G')+arr(410,286,360,286)+T(352,290,'R','','end');
 return svg(720,316,b)})();

// M and N circles
exports.pf_mn=(()=>{const x0=430,y0=140,s=62;const X=v=>x0+v*s,Y=v=>y0-v*s;let b=arr(40,y0,640,y0)+arr(x0,262,x0,12)+T(646,y0+5,'Re G','','start')+T(x0+8,16,'Im G','','start');
 b+=dot(X(-1),Y(0),'red')+T(X(-1)+4,Y(0)+16,'−1','tred','start');
 [[0.6,-18],[1.5,-26],[2.5,-30]].forEach(([M,dy])=>{const c=M*M/(1-M*M),r=Math.abs(M/(1-M*M));b+=circ(X(c),Y(0),r*s,'acc');b+=T(X(c),Y(0)+dy+(c<0?-r*s-6:-r*s)*0+dy*0,'','');b+=T(X(c-r*(c>0?-1:1)*0)+0,Y(0)+r*s+14,'M = '+M,'tacc','middle')});
 b+=L(X(-0.5),Y(-1.6),X(-0.5),Y(1.6),dash)+T(X(-0.5)-4,Y(1.6)+10,'M = 1','','end');
 [1,-1].forEach(N=>{const cy=1/(2*N),r=Math.sqrt(0.25+1/(4*N*N));b+=circ(X(-0.5),Y(cy),r*s,'red')});
 b+=T(330,290,'Green: M circles (closed-loop magnitude constant).','tacc')+T(330,310,'Red: N circles (closed-loop phase constant), all through 0 and −1.','tred');
 return svg(660,322,b)})();

// dynamic error coefficients
exports.pf_dyn=(()=>{let b='';const y=70;
 b+=T(24,y+4,'r','','middle')+arr(34,y,70,y)+sum(83,y,'−')+arr(96,y,150,y)+dot(120,y)+T(122,y-16,'e','','middle')+box(150,y-22,70,44,'G')+arr(220,y,290,y)+dot(260,y)+T(296,y+4,'c','','start');
 b+=L(260,y,260,y+60,'')+L(260,y+60,83,y+60,'')+arr(83,y+60,83,y+14,'');
 b+=T(330,y+100,'E/R = 1/(1 + G) = k₀ + k₁s + k₂s²/2! + …  (Taylor series about s = 0)','tacc');
 b+=T(330,y+124,'s multiplies by d/dt, so e(t) = k₀r + k₁ṙ + (k₂/2!) r̈ + …','');
 return svg(660,y+142,b)})();

// scaling: time axis scaling by wn
exports.pf_scale=(()=>{const p=P(60,25,520,190,0,12,0,1.6);let b=p.axes('t (s)','c(t)');
 const st=(w,t)=>{const z=0.4,wd=Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)/wd*Math.sin(wd*w*t+Math.acos(z))};
 b+=p.curve(t=>st(1,t),'acc',0,12,300)+p.curve(t=>st(2,t),'red',0,12,300);
 b+=T(p.X(7),p.Y(1.45),'ω_n = 1','tacc','start')+T(p.X(2.3),p.Y(1.52),'ω_n = 2','tred','start');
 b+=T(330,262,'Doubling ω_n at fixed ζ replaces t by 2t: every time is halved, the overshoot is unchanged','tacc');
 return svg(660,278,b)})();

// transport delay phase
exports.pf_delay=(()=>{const p=P(60,25,520,190,0,4,-4,0.4);let b=p.axes('ωT','phase (rad)');
 b+=p.curve(w=>-w,'acc',0,4,100)+p.curve(w=>-2*Math.atan(w/2),'red',0,4,200);
 b+=T(p.X(2.4),p.Y(-2.6),'e^{−sT}: −ωT','tacc','start')+T(p.X(2.9),p.Y(-1.7),'Padé (1st order)','tred','start');
 b+=T(330,262,'Delay: |G| = 1, phase −ωT (straight line). Padé: −2tan⁻¹(ωT/2), close only for small ωT','tacc');
 return svg(660,278,b)})();

// PM against zeta
exports.pf_pmz=(()=>{const p=P(60,25,520,200,0,1,0,90);let b=p.axes('ζ','PM (°)');
 b+=p.curve(z=>Math.atan(2*z/Math.sqrt(Math.sqrt(4*z**4+1)-2*z*z))/D,'acc',0,1,200)+L(p.X(0),p.Y(0),p.X(.9),p.Y(90),dash);
 b+=T(p.X(.55),p.Y(30),'exact: tan⁻¹[2ζ/√(√(1+4ζ⁴) − 2ζ²)]','tacc','start')+T(p.X(.15),p.Y(70),'100ζ line','','start');
 b+=T(330,268,'The straight line PM ≈ 100ζ is a good fit below about ζ = 0.6','tacc');
 return svg(660,282,b)})();

// rate feedback
exports.pf_rate=(()=>{let b='';const y=70;
 b+=T(24,y+4,'r','','middle')+arr(34,y,70,y)+sum(83,y,'−')+arr(96,y,150,y)+sum(163,y,'−')+arr(176,y,240,y)+box(240,y-22,130,44,'K/(s(s+a))')+arr(370,y,560,y)+dot(450,y)+T(570,y+4,'c','','start');
 b+=L(450,y,450,y+50,'')+box(380,y+36,70,28,'s d')+L(380,y+50,163,y+50,'')+arr(163,y+50,163,y+14,'red')+T(300,y+44,'rate feedback','tred','middle');
 b+=L(450,y,450,y+96,'')+L(450,y+96,83,y+96,'')+arr(83,y+96,83,y+14,'');
 b+=T(330,y+134,'Inner loop gives K/(s(s + a + Kd)); the outer unity loop then gives K/(s² + (a + Kd)s + K)','tacc');
 return svg(660,y+152,b)})();

// open-loop to closed-loop magnitude relation for resonance
exports.pf_mr=(()=>{const p=P(60,25,520,190,0,2.5,0,3.2);let b=p.axes('ω/ωₙ','|T|');
 [[0.2,'acc'],[0.4,'red'],[0.707,'']].forEach(([z,c])=>b+=p.curve(u=>1/Math.sqrt((1-u*u)**2+4*z*z*u*u),c,0,2.5,300));
 b+=T(p.X(1.1),p.Y(2.7),'ζ = 0.2','tacc','start')+T(p.X(1.15),p.Y(1.4),'ζ = 0.4','tred','start')+T(p.X(1.6),p.Y(0.35),'ζ = 0.707','','start');
 b+=T(330,262,'The peak sits at u = √(1 − 2ζ²) and vanishes at ζ = 0.707','tacc');
 return svg(660,278,b)})();

// stability region of s^3 + a2 s^2 + a1 s + a0 (a2 = 3)
exports.pf_cubic=(()=>{const p=P(60,25,520,200,0,4,0,12);let b=p.axes('a₁','a₀');
 b+=L(p.X(0),p.Y(0),p.X(4),p.Y(12),'class="red"');
 b+=`<path d="M${p.X(0)} ${p.Y(0)} L${p.X(4)} ${p.Y(12)} L${p.X(4)} ${p.Y(0)} Z" fill="currentColor" fill-opacity=".08" stroke="none"/>`;
 b+=T(p.X(3.2),p.Y(3),'stable: a₀ &lt; a₂a₁','tacc','middle')+T(p.X(1),p.Y(9),'unstable: a₀ &gt; a₂a₁','tred','middle');
 b+=dot(p.X(2),p.Y(6),'red')+T(p.X(2)+8,p.Y(6)-6,'s³+3s²+2s+K: K = 6 on the line','tred','start');
 b+=T(330,262,'For a₂ = 3 the boundary is the straight line a₀ = 3a₁ (positive coefficients assumed)','tacc');
 return svg(660,278,b)})();

// Routh array scheme
exports.pf_routh=(()=>{let b='';const rows=[['s³','a₀','a₂'],['s²','a₁','a₃'],['s¹','b₁','0'],['s⁰','c₁','']];
 rows.forEach((r,i)=>{const y=40+i*50;b+=T(70,y+5,r[0],'','middle')+L(95,y-20,95,y+22,'')+box(120,y-16,90,32,r[1])+(r[2]!==''?box(240,y-16,90,32,r[2]):'')});
 b+=T(470,50,'b₁ = (a₁a₂ − a₀a₃)/a₁','tacc','start')+T(470,100,'one new row at a time:','','start')+T(470,122,'−(1/pivot) × det of the','','start')+T(470,142,'two rows above','','start');
 b+=T(330,250,'Each row is formed from the two rows above it; the sign changes down the first column count the unstable roots','tacc');
 return svg(660,266,b)})();

// controllable vs uncontrollable: reachable directions
exports.pf_kalman=(()=>{let b='';
 b+=T(170,24,'controllable: B, AB independent','tacc','middle')+T(490,24,'uncontrollable: AB parallel to B','tred','middle');
 const panel=(cx,cy,v1,v2,c)=>{let s=arr(cx-100,cy,cx+110,cy)+arr(cx,cy+90,cx,cy-100)+arr(cx,cy,cx+v1[0],cy-v1[1],'acc')+arr(cx,cy,cx+v2[0],cy-v2[1],'red');return s};
 b+=panel(170,140,[70,0],[30,70])+T(250,150,'B','tacc','start')+T(210,60,'AB','tred','start')+T(170,236,'span{B, AB} = whole plane','','middle');
 b+=panel(490,140,[70,0],[110,0])+T(560,134,'B','tacc','start')+T(590,160,'AB','tred','start')+T(490,236,'span = one line: states off it cannot be reached','','middle');
 return svg(660,252,b)})();

// PI lag and PD lead phase
exports.pf_pipd=(()=>{const p=P(70,25,520,200,-2,2,-90,90);let b=p.axes('log₁₀ ωT','phase (°)');
 b+=L(p.X(-2),p.Y(0),p.X(2),p.Y(0),dash);
 b+=p.curve(k=>-Math.atan(1/Math.pow(10,k))/D,'red',-2,2,200)+p.curve(k=>Math.atan(Math.pow(10,k))/D,'acc',-2,2,200);
 b+=T(p.X(-1.8),p.Y(60),'PD: +tan⁻¹ωT_d','tacc','start')+T(p.X(0.2),p.Y(-60),'PI: −tan⁻¹(1/ωT_i)','tred','start');
 b+=T(330,262,'PI lags at every frequency (largest at low ω); PD leads at every frequency','tacc');
 return svg(660,278,b)})();

// ---------- computed plots for the worked-example part (root locus, Nyquist, Bode) ----------
const cmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const cdiv=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]};
const pval=(c,s)=>{let r=[0,0];for(const k of c)r=cmul(r,s),r=[r[0]+k,r[1]];return r};
function proots(c){c=c.slice();while(c.length>1&&Math.abs(c[0])<1e-12)c.shift();const n=c.length-1;if(n<1)return[];const a=c.map(x=>x/c[0]);
 const R=1+Math.max(...a.slice(1).map(Math.abs));let r=Array.from({length:n},(_,k)=>{const t=2*Math.PI*k/n+0.4;return[R*0.5*Math.cos(t),R*0.5*Math.sin(t)]});
 for(let it=0;it<400;it++){for(let i=0;i<n;i++){let den=[1,0];for(let j=0;j<n;j++)if(j!==i)den=cmul(den,[r[i][0]-r[j][0],r[i][1]-r[j][1]]);const d=cdiv(pval(a,r[i]),den);r[i]=[r[i][0]-d[0],r[i][1]-d[1]]}}return r}
const padl=(c,n)=>Array(n-c.length).fill(0).concat(c);
const gfun=(num,den,K=1)=>w=>{const s=[0,w];return cdiv(pval(num,s).map(x=>x*K),pval(den,s))};
const frame=(x0,y0,w,h,xr,yr,xl,yl)=>{const X=x=>x0+(x-xr[0])/(xr[1]-xr[0])*w,Y=y=>y0+h-(y-yr[0])/(yr[1]-yr[0])*h;
 let b=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" stroke-width=".8" opacity=".5"/>`;
 for(let x=Math.ceil(xr[0]);x<=xr[1];x++){b+=L(X(x),y0,X(x),y0+h,'stroke-width=".4" opacity=".25"')+T(X(x),y0+h+14,x,'','middle')}
 for(let y=Math.ceil(yr[0]);y<=yr[1];y++){b+=L(x0,Y(y),x0+w,Y(y),'stroke-width=".4" opacity=".25"')+T(x0-6,Y(y)+4,y,'','end')}
 if(xr[0]<0&&xr[1]>0)b+=L(X(0),y0,X(0),y0+h,'stroke-width="1"');if(yr[0]<0&&yr[1]>0)b+=L(x0,Y(0),x0+w,Y(0),'stroke-width="1"');
 return{X,Y,b}};
const clip=(pts,x0,y0,w,h)=>pts.filter(p=>p[0]>=x0&&p[0]<=x0+w&&p[1]>=y0&&p[1]<=y0+h);
const xmark=(x,y,c='')=>`<path d="M${x-5} ${y-5}L${x+5} ${y+5}M${x-5} ${y+5}L${x+5} ${y-5}" class="${c}"/>`;

// root locus: G = K num/den, K from 0 to Kmax; marks: [{K,label}]
exports.rlcalc=(num,den,Kmax,xr,yr,marks=[],cap='')=>{const n=Math.max(num.length,den.length);const N=padl(num,n),D=padl(den,n);
 {const hh=(xr[1]-xr[0])*230/540/2,cy=(yr[0]+yr[1])/2;yr=[cy-hh,cy+hh]}
 const f=frame(60,18,540,230,xr,yr);let b=f.b+T(612,f.Y(0)+4,'σ','','start')+T(f.X(0)+6,14,'jω','','start');
 let prev=proots(D);const tr=prev.map(()=>[]);const poles=prev.map(r=>r.slice());
 const steps=1500;for(let i=1;i<=steps;i++){const K=Kmax*Math.pow(i/steps,3);const rr=proots(D.map((d,k)=>d+K*N[k]));
  const used=new Set();const nxt=prev.map(p=>{let bi=-1,bd=1e18;rr.forEach((r,j)=>{if(used.has(j))return;const d=(r[0]-p[0])**2+(r[1]-p[1])**2;if(d<bd){bd=d;bi=j}});used.add(bi);return rr[bi]});
  nxt.forEach((r,k)=>tr[k].push(r));prev=nxt}
 tr.forEach((t,k)=>{const pts=[poles[k]].concat(t).map(r=>[f.X(r[0]),f.Y(r[1])]);
  b+=`<path d="${pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')}" class="acc" stroke-width="1.8" fill="none" clip-path="url(#cl)"/>`});
 b=`<defs><clipPath id="cl"><rect x="60" y="18" width="540" height="230"/></clipPath></defs>`+b;
 poles.forEach(p=>b+=xmark(f.X(p[0]),f.Y(p[1])));
 proots(N).forEach(z=>b+=circ(f.X(z[0]),f.Y(z[1]),5));
 marks.forEach(m=>{proots(D.map((d,k)=>d+m.K*N[k])).forEach(r=>{b+=dot(f.X(r[0]),f.Y(r[1]),'red')});b+=T(f.X(m.x),f.Y(m.y),m.label,'tred','start')});
 b+=T(330,274,cap,'tacc');return svg(660,290,b)};

// Nyquist plot of K*num/den for each K in Ks (w from 0+ to inf, plus mirror image)
exports.nyqcalc=(num,den,Ks,xr,yr,wmin,cap='')=>{const f=frame(60,18,540,230,xr,yr);let b=f.b+T(612,f.Y(0)+4,'Re','','start')+T(f.X(0)+6,14,'Im','','start');
 b=`<defs><clipPath id="cn"><rect x="60" y="18" width="540" height="230"/></clipPath></defs>`+b;
 b+=dot(f.X(-1),f.Y(0),'red')+T(f.X(-1),f.Y(0)+16,'−1','tred','middle');
 const cols=['acc','red',''];
 Ks.forEach((K,i)=>{const g=gfun(num,den,K);const A=[],B=[];for(let j=0;j<=1600;j++){const w=wmin*Math.pow(1e5/wmin*1,j/1600);const v=g(w);A.push([f.X(v[0]),f.Y(v[1])]);B.push([f.X(v[0]),f.Y(-v[1])])}
  const pd=p=>`<path d="${p.map((q,k)=>(k?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('')}" class="${cols[i%3]}" stroke-width="1.8" fill="none" clip-path="url(#cn)"/>`;
  b+=pd(A)+pd(B).replace('fill="none"','fill="none" stroke-dasharray="5 4"')});
 b+=T(330,274,cap,'tacc');return svg(660,290,b)};

// Bode of K*num/den: magnitude and phase panels
exports.bodecalc=(num,den,K,wr,cap='')=>{const lw0=Math.log10(wr[0]),lw1=Math.log10(wr[1]);const g=gfun(num,den,K);
 const zs=proots(num),ps=proots(den);const ang=(r,w)=>Math.atan2(w-r[1],-r[0])*180/Math.PI;
 const ph=w=>(K<0?-180:0)+zs.reduce((a,z)=>a+ang(z,w),0)-ps.reduce((a,p)=>a+ang(p,w),0);
 const N=500,ws=Array.from({length:N+1},(_,i)=>Math.pow(10,lw0+(lw1-lw0)*i/N));
 const mdb=ws.map(w=>{const v=g(w);return 20*Math.log10(Math.hypot(v[0],v[1]))}),pp=ws.map(ph);
 const mn=Math.floor(Math.min(...mdb)/20)*20,mx=Math.ceil(Math.max(...mdb)/20)*20;
 const x0=60,w=540,X=l=>x0+(l-lw0)/(lw1-lw0)*w;
 const yA=18,hA=150,yB=205,hB=150;const YA=v=>yA+hA-(v-mn)/(mx-mn)*hA;
 const pmin=Math.floor(Math.min(...pp,-180)/45)*45,pmax=Math.ceil(Math.max(...pp,0)/45)*45;const YB=v=>yB+hB-(v-pmin)/(pmax-pmin)*hB;
 let b=`<rect x="${x0}" y="${yA}" width="${w}" height="${hA}" stroke-width=".8" opacity=".5"/><rect x="${x0}" y="${yB}" width="${w}" height="${hB}" stroke-width=".8" opacity=".5"/>`;
 for(let l=Math.ceil(lw0);l<=lw1;l++){b+=L(X(l),yA,X(l),yB+hB,'stroke-width=".4" opacity=".25"')+T(X(l),yB+hB+14,Math.pow(10,l),'','middle')}
 for(let v=mn;v<=mx;v+=20){b+=L(x0,YA(v),x0+w,YA(v),'stroke-width=".4" opacity=".25"')+T(x0-6,YA(v)+4,v,'','end')}
 for(let v=pmin;v<=pmax;v+=45){b+=L(x0,YB(v),x0+w,YB(v),'stroke-width=".4" opacity=".25"')+T(x0-6,YB(v)+4,v,'','end')}
 b+=L(x0,YA(0),x0+w,YA(0),'stroke-width="1.2"')+L(x0,YB(-180),x0+w,YB(-180),'stroke-width="1.2"');
 const pth=(arr,Y,c)=>`<path d="${arr.map((v,i)=>(i?'L':'M')+X(Math.log10(ws[i])).toFixed(1)+' '+Y(v).toFixed(1)).join('')}" class="${c}" stroke-width="1.8" fill="none"/>`;
 b+=pth(mdb,YA,'acc')+pth(pp,YB,'red')+T(x0-40,yA+hA/2,'dB','','middle')+T(x0-40,yB+hB/2,'deg','','middle')+T(x0+w+6,yB+hB+14,'ω (rad/s)','','start');
 // crossovers
 for(let i=1;i<=N;i++){if((mdb[i-1]>0)!==(mdb[i]>0)){const x=X(Math.log10(ws[i]));b+=L(x,yA,x,yB+hB,'stroke-dasharray="4 4" stroke-width=".9"')+dot(x,YA(0))+dot(x,YB(pp[i]),'red')+T(x+5,yA+14,'ω_gc='+ws[i].toFixed(2),'tacc','start')}
  if((pp[i-1]>-180)!==(pp[i]>-180)){const x=X(Math.log10(ws[i]));b+=L(x,yA,x,yB+hB,'stroke-dasharray="4 4" stroke-width=".9"')+dot(x,YB(-180),'red')+dot(x,YA(mdb[i]))+T(x+5,yB+hB-6,'ω_pc='+ws[i].toFixed(2),'tred','start')}}
 b+=T(330,yB+hB+36,cap,'tacc');return svg(660,yB+hB+48,b)};

const ex=exports;
ex.ex_rl1=ex.rlcalc([1],[1,6,8,0],80,[-10,6],[0,0],[{K:3.08,x:-0.8,y:0.5,label:'break-away'},{K:48,x:0.3,y:2.6,label:'K = 48'}],'K/(s(s+2)(s+4)): break-away at −0.845; crosses the imaginary axis at ±j2.83 when K = 48');
ex.ex_rl2=ex.rlcalc([1],[1,4,13,0],100,[-11,7],[0,0],[{K:52,x:0.3,y:3.9,label:'K = 52'}],'K/(s(s²+4s+13)): leaves −2+j3 at −33.7°, crosses at ±j3.61 when K = 52');
ex.ex_rl3=ex.rlcalc([1,3],[1,2,0],40,[-9,3],[0,0],[{K:0.536,x:-1.4,y:0.5,label:'break-away'},{K:7.46,x:-5.2,y:0.5,label:'break-in'}],'K(s+3)/(s(s+2)): a circle centred on the zero −3, radius √3');
ex.ex_rl5=ex.rlcalc([1],[1,2,-3],20,[-6,4],[0,0],[{K:4,x:-0.8,y:1.4,label:'K = 4'}],'K/((s−1)(s+3)): one pole starts in the right half plane; stable for K > 3');
ex.ex_nq1=ex.nyqcalc([1],[1,6,11,6],[20,60,100],[-2,1.5],[-1.5,1.5],0.01,'K/((s+1)(s+2)(s+3)): K = 20 (green), 60 (red, through −1), 100 (black)');
ex.ex_nq2=ex.nyqcalc([1],[1,3,2,0],[3,6,9],[-5,1],[-4,4],0.12,'K/(s(s+1)(s+2)): K = 3, 6 (through −1), 9; dashed = mirror image');
ex.ex_nq3=ex.nyqcalc([1],[1,-1],[0.5,2],[-3,1],[-1.5,1.5],0.001,'K/(s−1): a circle through −K (K = 0.5 and 2); P = 1, so one counter-clockwise turn round −1 is needed');
ex.ex_bd1=ex.bodecalc([1],[0.001,0.11,1,0],10,[0.1,1000],'G = 10/(s(1+0.1s)(1+0.01s)): ω_gc = 7.84, PM = 47.4°, ω_pc = 31.6, GM = 20.8 dB');
ex.ex_bd2=ex.bodecalc([1],[1,3,2,0],2,[0.1,10],'G = 2/(s(s+1)(s+2)): ω_gc = 0.749, PM = 32.6°, ω_pc = 1.414, GM = 9.54 dB');
