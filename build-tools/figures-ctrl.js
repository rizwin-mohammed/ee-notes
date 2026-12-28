// control-systems detail figures
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" fill="none" stroke="currentColor" stroke-width="1.6" role="img">${b.replace(/<text /g,'<text stroke="none" ')}</svg>`;
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const L=(a,b,c,d,x='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${x}/>`;
const dash='stroke-dasharray="5 4"';
const arr=(a,b,c,d,cls='')=>L(a,b,c,d,`class="${cls}"`)+`<path d="M-8 -4.5L0 0L-8 4.5" transform="translate(${c} ${d}) rotate(${Math.atan2(d-b,c-a)*180/Math.PI})" class="${cls}"/>`;
const dot=(x,y,c='')=>`<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor" class="${c}"/>`;
const circ=(x,y,r,c='')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const rect=(x,y,w,h,s='',cls='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="${cls}" style="fill:var(--bg)"/>`+(s?T(x+w/2,y+h/2+5,s):'');
const path=(pts,c='',x='')=>`<path d="${pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')}" class="${c}" ${x}/>`;
const P=(x0,y0,w,h,xa,xb,ya,yb)=>{const X=x=>x0+(x-xa)/(xb-xa)*w,Y=y=>y0+h-(y-ya)/(yb-ya)*h;
 return{X,Y,axes:(xl,yl='')=>arr(x0,y0+h,x0+w+8,y0+h)+arr(x0,y0+h,x0,y0-8)+T(x0+w+12,y0+h+5,xl,'','start')+T(x0+8,y0-6,yl,'','start'),
 curve:(f,c='acc',a=xa,b=xb,n=240)=>path(Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return[X(x),Y(Math.max(ya,Math.min(yb,f(x))))]}),c)}};
const D=Math.PI/180;
const step2=(z,t)=>{ if(z===0)return 1-Math.cos(t);
 if(z<1){const wd=Math.sqrt(1-z*z);return 1-Math.exp(-z*t)/wd*Math.sin(wd*t+Math.acos(z))}
 if(z===1)return 1-Math.exp(-t)*(1+t);
 const a=Math.sqrt(z*z-1),p1=z-a,p2=z+a;return 1-(p2*Math.exp(-p1*t)-p1*Math.exp(-p2*t))/(p2-p1)};

exports.cd_step2=(()=>{const z=0.4,wd=Math.sqrt(1-z*z);const p=P(60,30,520,220,0,14,0,1.5);let b=p.axes('t (s)','c(t)');
 b+=p.curve(t=>step2(z,t),'acc',0,14,400);
 b+=L(p.X(0),p.Y(1),p.X(14),p.Y(1),dash)+L(p.X(0),p.Y(1.02),p.X(14),p.Y(1.02),'stroke-opacity=".3"')+L(p.X(0),p.Y(.98),p.X(14),p.Y(.98),'stroke-opacity=".3"');
 const tp=Math.PI/wd,Mp=Math.exp(-Math.PI*z/wd);
 b+=dot(p.X(tp),p.Y(1+Mp),'red')+L(p.X(tp),p.Y(1+Mp),p.X(tp),p.Y(0),dash)+T(p.X(tp)+6,p.Y(1+Mp)-8,'peak: tₚ = π/ω_d, Mₚ','tred','start');
 const tr=(Math.PI-Math.acos(z))/wd;b+=L(p.X(tr),p.Y(1),p.X(tr),p.Y(0),dash)+T(p.X(tr),p.Y(0)+16,'t_r','','middle');
 b+=T(p.X(0)-6,p.Y(1)+4,'1','','end')+T(p.X(14)-4,p.Y(1.02)-6,'±2 % band','','end');
 b+=T(p.X(tp),p.Y(0)+16,'tₚ','','middle');
 b+=T(330,285,'ζ = 0.4, ω_n = 1 rad/s: M_p = 25.4 %, t_p = 3.43 s, t_r = 2.16 s, t_s ≈ 4/(ζω_n) = 10 s','tacc','middle');
 return svg(660,300,b)})();

exports.cd_splane=(()=>{const cx=300,cy=150,R=120,th=Math.acos(0.6);let b=arr(40,cy,560,cy)+arr(cx,260,cx,10)+T(566,cy+5,'σ','','start')+T(cx+8,14,'jω','','start');
 b+=`<path d="M ${cx} ${cy-R} A ${R} ${R} 0 0 0 ${cx} ${cy+R}" class="" ${dash} stroke-opacity=".5"/>`;
 const px=cx-R*Math.cos(th),py=cy-R*Math.sin(th);
 b+=dot(px,py,'red')+dot(px,2*cy-py,'red')+arr(cx,cy,px,py,'acc')+T((cx+px)/2-6,(cy+py)/2-4,'ω_n','tacc','end')
  +L(px,py,px,cy,dash)+L(px,py,cx,py,dash)+T(px/1-4,cy+16,'−σ = −ζω_n','','middle')+T(cx+6,py+4,'jω_d','','start')
  +`<path d="M ${cx-34} ${cy} A 34 34 0 0 0 ${cx-34*Math.cos(th)} ${cy-34*Math.sin(th)}" class="red"/>`+T(cx-46,cy-14,'θ','tred','end')
  +L(px,2*cy-py,px,py,'stroke-opacity=".3"');
 b+=T(430,60,'poles s = −ζω_n ± jω_d','tacc','start')+T(430,82,'|s| = ω_n','','start')+T(430,104,'cos θ = ζ','','start')+T(430,126,'ω_d = ω_n√(1−ζ²)','','start')
  +T(430,160,'constant ζ: radial line','','start')+T(430,182,'constant ω_n: circle','','start')+T(430,204,'constant σ (t_s): vertical line','','start')+T(430,226,'constant ω_d: horizontal line','','start');
 return svg(660,270,b)})();

exports.cd_zetas=(()=>{const p=P(60,30,540,220,0,14,0,2);let b=p.axes('t (s)','c(t)');
 const zs=[[0,'ζ = 0'],[0.3,'0.3'],[0.7,'0.7'],[1,'1'],[2,'2']];
 zs.forEach(([z,l],i)=>{b+=p.curve(t=>step2(z,t),i==1?'acc':i==3?'red':'',0,14,400)+T(p.X(14)+4,p.Y(step2(z,14))-(z===0?0:0)+(i*0),'','','start')});
 b+=L(p.X(0),p.Y(1),p.X(14),p.Y(1),dash);
 b+=T(p.X(1.2),p.Y(1.95),'ζ = 0 (undamped, 2×)','','start')+T(p.X(2.3),p.Y(1.45),'0.3','tacc','start')+T(p.X(4.5),p.Y(1.12),'0.7','','start')+T(p.X(5.5),p.Y(0.92),'1','tred','start')+T(p.X(8),p.Y(.8),'2 (slow)','','start');
 b+=T(330,285,'Same ω_n = 1: less damping gives a faster first rise but more overshoot and ringing','tacc');
 return svg(660,300,b)})();

exports.cd_mimo=(()=>{let b='';
 b+=rect(250,70,160,100,'MIMO system')+arr(60,95,250,95)+arr(60,145,250,145)+arr(410,95,600,95)+arr(410,145,600,145);
 b+=T(40,100,'R₁','tacc','end')+T(40,150,'R₂','tacc','end')+T(615,100,'C₁','tacc','start')+T(615,150,'C₂','tacc','start');
 b+=T(330,215,'C₁ = H₁₁R₁ + H₁₂R₂ (superposition)','tacc')+T(330,238,'H₁₁ = C₁/R₁ with R₂ = 0,   H₁₂ = C₁/R₂ with R₁ = 0','');
 b+=T(330,262,'A "transfer function" exists only between one input and one output, other inputs set to zero','');
 return svg(660,275,b)})();

exports.cd_mason=(()=>{const xs=[50,160,270,380,490,600],y=110;let b='';
 const nm=['R','x₁','x₂','x₃','x₄','C'];xs.forEach((x,i)=>{b+=dot(x,y)+T(x,y+22,nm[i],'','middle')});
 for(let i=0;i<5;i++)b+=arr(xs[i]+4,y,xs[i+1]-6,y,'acc');
 const g=['G₁','G₂','G₃','G₄','G₅'];g.forEach((s,i)=>b+=T((xs[i]+xs[i+1])/2,y-8,s,'tacc','middle'));
 b+=`<path d="M ${xs[3]} ${y-4} Q ${(xs[3]+xs[2])/2+0} ${y-70} ${xs[2]} ${y-4}" class="red"/>`+T((xs[2]+xs[3])/2,y-62,'−H₁ (loop L₁)','tred','middle');
 b+=`<path d="M ${xs[4]} ${y-4} Q ${(xs[4]+xs[2])/2} ${y-100} ${xs[2]} ${y-4}" class="red"/>`+T(xs[3],y-98,'−H₂ (loop L₂)','tred','middle');
 b+=`<path d="M ${xs[5]} ${y+4} Q ${(xs[5]+xs[1])/2} ${y+90} ${xs[1]} ${y+4}" class="red"/>`+T((xs[5]+xs[1])/2,y+84,'−H₃ (loop L₃, touches L₁ and L₂)','tred','middle');
 b+=T(330,222,'T = C/R = ΣPₖΔₖ / Δ','tacc')+T(330,244,'Δ = 1 − ΣLᵢ + Σ(two non-touching loops) − Σ(three non-touching) + …','')+T(330,264,'Δₖ = Δ with every loop touching forward path k removed','');
 return svg(660,275,b)})();

// root locus K/(s(s+2)(s+4))
const roots3=(a2,a1,a0)=>{let r=[[0,0],[-1,1],[-2,-1]].map(([x,y])=>({x:x-1,y}));// durand-kerner for s^3+a2 s^2+a1 s+a0
 const mul=(a,b)=>({x:a.x*b.x-a.y*b.y,y:a.x*b.y+a.y*b.x}),sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y}),div=(a,b)=>{const d=b.x*b.x+b.y*b.y;return{x:(a.x*b.x+a.y*b.y)/d,y:(a.y*b.x-a.x*b.y)/d}};
 r=[{x:.4,y:.9},{x:-.7,y:.5},{x:-1.1,y:-.8}];
 for(let k=0;k<200;k++){r=r.map((z,i)=>{const z2=mul(z,z),z3=mul(z2,z);const f={x:z3.x+a2*z2.x+a1*z.x+a0,y:z3.y+a2*z2.y+a1*z.y+a0};let den={x:1,y:0};r.forEach((w,j)=>{if(j!==i)den=mul(den,sub(z,w))});const d=div(f,den);return{x:z.x-d.x,y:z.y-d.y}})}
 return r};
exports.cd_rl_asym=(()=>{const x0=60,y0=20,w=540,h=250;const p=P(x0,y0,w,h,-6,3,-5,5);let b=arr(x0,p.Y(0),x0+w+8,p.Y(0))+arr(p.X(0),y0+h,p.X(0),y0-8)+T(x0+w+12,p.Y(0)+5,'σ','','start')+T(p.X(0)+8,y0-4,'jω','','start');
 // locus: s^3+6s^2+8s+K
 const br=[[],[],[]];
 for(let K=0;K<=120;K+=0.5){const r=roots3(6,8,K).sort((a,b)=>a.x-b.x||a.y-b.y);r.forEach((z,i)=>br[i].push([p.X(z.x),p.Y(z.y)]))}
 // simpler: plot all root points as dots path per sorted conj
 const pts=[];for(let K=0;K<=120;K+=0.4){roots3(6,8,K).forEach(z=>pts.push([z.x,z.y]))}
 pts.forEach(([x,y])=>{if(x>-6&&x<3&&Math.abs(y)<5)b+=`<circle cx="${p.X(x).toFixed(1)}" cy="${p.Y(y).toFixed(1)}" r="1.3" fill="currentColor" class="acc" stroke="none"/>`});
 [[0],[-2],[-4]].forEach(([x])=>{const X=p.X(x),Y=p.Y(0);b+=L(X-5,Y-5,X+5,Y+5,'class="red"')+L(X-5,Y+5,X+5,Y-5,'class="red"')});
 const cxn=p.X(-2);b+=dot(cxn,p.Y(0),'');
 [60,-60].forEach(a=>b+=L(cxn,p.Y(0),cxn+160*Math.cos(a*D),p.Y(0)-160*Math.sin(a*D)*(h/10)/(w/9),dash));
 b+=T(cxn+4,p.Y(0)+16,'centroid −2','','start')+T(p.X(-0.85)+0,p.Y(0)-10,'break-away −0.85','tred','middle');
 b+=dot(p.X(0),p.Y(2.83),'red')+dot(p.X(0),p.Y(-2.83),'red')+T(p.X(0)+8,p.Y(2.83)+4,'±j2.83 at K = 48','tred','start');
 b+=T(300,288,'G(s)H(s) = K / [s(s+2)(s+4)]: three branches, asymptotes at ±60°, 180°; unstable for K > 48','tacc');
 return svg(660,300,b)})();

exports.cd_rl_break=(()=>{const p=P(70,30,480,200,-4.5,.5,0,12);let b=p.axes('σ','K = −σ(σ+2)(σ+4)');
 b+=p.curve(s=>-s*(s+2)*(s+4),'acc',-4,0,300);
 const sb=-0.845,Kb=-sb*(sb+2)*(sb+4);b+=dot(p.X(sb),p.Y(Kb),'red')+L(p.X(sb),p.Y(Kb),p.X(sb),p.Y(0),dash)+T(p.X(sb)-4,p.Y(Kb)-10,'max K = 3.08 at σ = −0.845: break-away','tred','middle');
 b+=L(p.X(-4),p.Y(0),p.X(0),p.Y(0),'');b+=T(p.X(-2),p.Y(0)+18,'dK/ds = 0 gives the break point; K is real and positive between the real poles','','middle');
 b+=T(p.X(-3.15),p.Y(3.08*0+1.3),'','');
 b+=T(330,262,'On a real-axis segment K(σ) rises from 0 at one pole to a maximum, then falls to 0 at the next pole','tacc');
 return svg(660,275,b)})();

exports.cd_bode1=(()=>{const p=P(70,30,480,210,-1,2,-40,10);let b=p.axes('log₁₀(ω/ω_c)','dB');
 b+=path([[p.X(-1),p.Y(0)],[p.X(0),p.Y(0)],[p.X(1),p.Y(-20)],[p.X(2),p.Y(-40)]],'red');
 b+=p.curve(x=>-10*Math.log10(1+Math.pow(10,2*x)),'acc',-1,2);
 b+=dot(p.X(0),p.Y(-3.01),'red')+T(p.X(0)+8,p.Y(-3.01)+16,'−3 dB at ω = ω_c','tred','start');
 b+=T(p.X(-0.2),p.Y(8),'asymptotes: 0 dB then −20 dB/decade','tred','middle')+T(p.X(-0.6),p.Y(-14),'exact','tacc','middle');
 b+=T(330,262,'G = 1/(1 + jω/ω_c): the largest error between exact and straight lines is 3 dB, at the corner','tacc');
 return svg(660,275,b)})();

exports.cd_bode2=(()=>{const p=P(70,30,480,220,-1,1,-40,20);let b=p.axes('log₁₀(ω/ω_n)','dB');
 const zs=[0.1,0.3,0.707,1];zs.forEach((z,i)=>{b+=p.curve(x=>{const u=Math.pow(10,x);return -10*Math.log10(Math.pow(1-u*u,2)+Math.pow(2*z*u,2))},i===0?'red':i===1?'acc':'',-1,1,400)});
 b+=L(p.X(0),p.Y(-40),p.X(0),p.Y(20),dash)+T(p.X(0),p.Y(-40)+14,'ω_n','','middle');
 b+=T(p.X(0.12),p.Y(15),'ζ = 0.1','tred','start')+T(p.X(0.08),p.Y(6),'0.3','tacc','start')+T(p.X(.35),p.Y(-2),'0.707','','start')+T(p.X(-.55),p.Y(-6),'1','','start');
 b+=T(330,282,'Peak (resonance) exists only for ζ &lt; 0.707; M_r = 1/(2ζ√(1−ζ²)) at ω_r = ω_n√(1−2ζ²); beyond ω_n the slope is −40 dB/decade','tacc');
 return svg(660,298,b)})();

exports.cd_nyqcont=(()=>{const cx=240,cy=150,R=110;let b=arr(40,cy,440,cy)+arr(cx,270,cx,10)+T(446,cy+5,'σ','','start')+T(cx+8,12,'jω','','start');
 b+=`<path d="M ${cx} ${cy-R} A ${R} ${R} 0 0 1 ${cx} ${cy+R}" class="acc"/>`+L(cx,cy-R,cx,cy+R,'class="acc"')+T(cx+R+6,cy,'R → ∞','tacc','start');
 b+=arr(cx,cy+R-30,cx,cy+R-34,'acc');
 b+=arr(cx+R*Math.cos(45*D),cy-R*Math.sin(45*D)-2,cx+R*Math.cos(30*D),cy-R*Math.sin(30*D),'acc');
 b+=T(cx-6,cy-R+30,'I: s = jω, 0⁺ → ∞','tacc','end')+T(cx+R-10,cy-R+40,'II: s = Re^{jθ}, +90° → −90°','tacc','end')+T(cx-6,cy+R-22,'III: s = jω, −∞ → 0⁻','tacc','end');
 b+=`<path d="M ${cx} ${cy-14} A 14 14 0 0 1 ${cx} ${cy+14}" class="red"/>`+T(cx+20,cy-18,'IV: s = εe^{jθ}','tred','start')+T(cx+20,cy-3,'(−90° → +90°)','tred','start');
 b+=T(cx-70,cy-60,'LHP','','middle')+T(cx+60,cy-60,'RHP: enclosed','tacc','middle');
 b+=T(480,60,'The contour is clockwise and encloses','','start')+T(480,82,'the whole right half-plane.','','start')+T(480,116,'A pole or zero on the jω axis is','','start')+T(480,138,'bypassed by a small semicircle','','start')+T(480,160,'(segment IV for a pole at the origin).','','start');
 return svg(760,285,b)})();

exports.cd_gmpm=(()=>{const x0=70,y0=20,w=520,h=250;const K=1.5;const G=w_=>{const re=-K*(1+0.5*0)/1;// G=K/(jw(1+jw)(1+0.5jw))
 const d={x:-w_*w_*1.5,y:w_*(1-0.5*w_*w_)}; // (jw)(1+jw)(1+0.5jw)= jw*(1+1.5jw-0.5w^2)= j w(1-0.5w^2) - 1.5w^2
 const m=d.x*d.x+d.y*d.y;return{x:K*d.x/m,y:-K*d.y/m}};
 const p=P(x0,y0,w,h,-2.2,1,-3,1);let b=arr(p.X(-2.2),p.Y(0),p.X(1)+8,p.Y(0))+arr(p.X(0),p.Y(1)+0,p.X(0),y0+h+0)+'';
 b=arr(p.X(-2.2),p.Y(0),p.X(1)+8,p.Y(0))+arr(p.X(0),y0+h,p.X(0),y0-8)+T(p.X(1)+12,p.Y(0)+5,'Re','','start')+T(p.X(0)+8,y0-4,'Im','','start');
 const pts=[];for(let k=-1;k<=3.5;k+=0.01){const w_=Math.pow(10,k);const g=G(w_);if(g.x>-2.2&&Math.abs(g.y)<3)pts.push([p.X(g.x),p.Y(g.y)])}
 b+=path(pts,'acc');
 b+=`<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="${p.X(1)-p.X(0)}" ${dash} stroke-opacity=".5"/>`+dot(p.X(-1),p.Y(0),'red')+T(p.X(-1),p.Y(0)+16,'−1','tred','middle');
 // phase crossover at w=sqrt2: G = -K*? compute
 const gx=G(Math.SQRT2).x;b+=dot(p.X(gx),p.Y(0),'')+T(p.X(gx),p.Y(0)-10,'−1/GM','','middle');
 // gain crossover: |G|=1
 let wg=0.1;for(let w_=0.1;w_<3;w_+=0.0005){const g=G(w_);if(Math.hypot(g.x,g.y)<=1){wg=w_;break}}const g=G(wg);
 b+=dot(p.X(g.x),p.Y(g.y),'red')+L(p.X(0),p.Y(0),p.X(g.x),p.Y(g.y),'class="red"')+T(p.X(g.x)+6,p.Y(g.y)+14,'ω_gc','tred','start');
 b+=T(400,50,'Gain margin: GM = 1/|G(jω_pc)|','tacc','start')+T(400,72,'ω_pc where ∠G = −180°','','start')+T(400,104,'Phase margin: PM = 180° + ∠G(jω_gc)','tacc','start')+T(400,126,'ω_gc where |G| = 1','','start')+T(400,160,'Example K/[s(1+s)(1+0.5s)], K = 1.5:','','start')+T(400,182,'ω_pc = √2, G = −0.5, GM = 2 (6 dB)','','start');
 return svg(660,285,b)})();

exports.cd_ss=(()=>{let b='';
 b+=arr(30,100,90,100)+T(24,95,'u','tacc','end')+rect(90,80,50,40,'B')+arr(140,100,190,100)+circ(205,100,14)+T(205,104,'+','','middle')+arr(219,100,250,100)
  +rect(250,80,60,40,'∫')+dot(335,100)+arr(310,100,335,100)+arr(335,100,420,100)+rect(420,80,50,40,'C')+arr(470,100,520,100)+circ(535,100,14)+T(535,104,'+','','middle')+arr(549,100,600,100)+T(606,95,'y','tacc','start');
 b+=L(335,100,335,170)+L(335,170,165,170)+arr(165,170,165,155)+rect(140,150,50,0,'');
 b=b.replace(rect(140,150,50,0,''),'');
 b+=rect(210,145,60,40,'A')+L(335,165,270,165)+L(210,165,205,165)+arr(205,165,205,114);
 b+=L(335,100,335,60)+L(335,60,535,60)+rect(430,40,50,40,'D').replace('var(--bg)','var(--bg)');
 b+=T(335,30,'x(t)','tacc','middle');
 b+=T(330,215,'ẋ = Ax + Bu,   y = Cx + Du','tacc')+T(330,238,'one integrator per state variable; x is the integrator output','');
 return svg(660,250,b)})();

exports.cd_lead=(()=>{const a=0.1,T0=1;const p=P(70,30,480,200,-2,2,0,60);let b=p.axes('log₁₀ ωT','φ (°)');
 b+=p.curve(x=>{const w=Math.pow(10,x);return (Math.atan(w*T0)-Math.atan(a*w*T0))/D},'acc',-2,2,300);
 const wm=1/Math.sqrt(a),phm=Math.asin((1-a)/(1+a))/D;
 b+=dot(p.X(Math.log10(wm)),p.Y(phm),'red')+L(p.X(Math.log10(wm)),p.Y(phm),p.X(Math.log10(wm)),p.Y(0),dash)+T(p.X(Math.log10(wm)),p.Y(phm)-10,'φ_max = sin⁻¹[(1−α)/(1+α)] = 54.9° (α = 0.1)','tred','middle')+T(p.X(Math.log10(wm)),p.Y(0)+16,'ω_m = 1/(T√α)','','middle');
 b+=T(330,262,'Lead network (1 + sT)/(1 + αsT): zero at 1/T, pole at 1/(αT); the maximum lead is at the geometric mean','tacc');
 return svg(660,275,b)})();

exports.cd_routhshift=(()=>{const cx=300,cy=130;let b=arr(60,cy,560,cy)+arr(cx,250,cx,10)+T(566,cy+5,'σ','','start')+T(cx+8,12,'jω','','start');
 b+=L(cx-80,10,cx-80,250,dash)+T(cx-80,262,'σ = −1','tred','middle')+T(cx-75,28,'z = s + 1','tred','start');
 [[-40,50],[-40,-50],[-140,30],[-140,-30],[-200,0],[40,0]].forEach(([x,y],i)=>b+=dot(cx+x,cy-y,i==5?'red':''));
 b+=T(cx-40,cy-64,'(between)','','middle')+T(cx-200,cy+18,'beyond −1','','middle')+T(cx+40,cy+18,'RHP root','tred','middle');
 b+=T(480,60,'Put s = z − 1 and apply Routh to D(z):','','start')+T(480,82,'sign changes in column 1 = roots with σ > −1.','','start')+T(480,104,'Zero changes ⇒ every root has σ &lt; −1','','start')+T(480,126,'(relative stability, minimum decay rate).','','start');
 return svg(760,275,b)})();

exports.cd_nonunity=(()=>{let b='';
 b+=arr(30,70,80,70)+T(24,66,'R','tacc','end')+circ(95,70,14)+T(88,60,'+','','end')+T(100,96,'−','','middle')+T(95,74,'','');
 b+=arr(109,70,150,70)+T(125,60,'e₁','tred','middle')+rect(150,50,80,40,'G(s)')+arr(230,70,300,70)+dot(270,70)+arr(300,70,380,70)+T(388,66,'C','tacc','start');
 b+=L(270,70,270,150)+L(270,150,230,150)+rect(150,130,80,40,'H(s)')+L(150,150,95,150)+arr(95,150,95,84);
 b+=T(190,196,'b = HC','','middle');
 b+=T(400,120,'e₁ = R − B  (shown on the diagram)','tred','start')+T(400,142,'e₂ = R − C  (true "system" error)','tacc','start')+T(400,164,'e₃ = R_f − C  (reference minus output,','','start')+T(400,184,'R_f = the output that makes e₁ = 0)','','start');
 return svg(660,205,b)})();

exports.cd_dist=(()=>{let b='';
 b+=arr(20,70,70,70)+T(14,66,'R','tacc','end')+circ(85,70,14)+T(78,60,'+','','end')+T(90,96,'−','','middle')+arr(99,70,140,70)+rect(140,50,70,40,'G₁')+arr(210,70,260,70)+circ(275,70,14)+T(268,60,'+','','end')
  +arr(289,70,330,70)+rect(330,50,70,40,'G₂')+dot(430,70)+arr(400,70,430,70)+arr(430,70,520,70)+T(528,66,'C','tacc','start')
  +arr(275,20,275,56,'red')+T(275,14,'D (disturbance)','tred','middle');
 b+=L(430,70,430,140)+L(430,140,370,140)+rect(300,120,70,40,'H')+L(300,140,85,140)+arr(85,140,85,84);
 b+=T(330,196,'C = G₁G₂R/(1+G₁G₂H) + G₂D/(1+G₁G₂H):  a high G₁ rejects D, a high G₂ amplifies it','tacc','middle');
 return svg(660,210,b)})();

exports.cd_analogy=(()=>{let b='';
 b+=rect(40,70,70,60,'M')+L(110,100,170,100)+L(170,85,170,115)+T(170,76,'','')+rect(185,75,50,10,'','')+rect(185,105,50,10,'','')+L(170,85,185,80)+L(170,115,185,110)+L(235,80,260,80)+L(235,110,260,110)+L(260,80,260,110)+T(210,70,'B','','middle')
  +`<path d="M 260 95 l 10 -8 l 10 16 l 10 -16 l 10 16 l 10 -8" class="acc"/>`+L(260,95,260,95)+T(295,70,'K','','middle')+arr(0,100,38,100,'red')+T(0,92,'F','tred','start')+T(100,160,'M ẍ + B ẋ + K x = F','tacc','middle');
 b+=T(330,60,'↔','','middle')+T(330,100,'Force–voltage analogy','tacc','middle')+T(330,124,'F↔V, M↔L, B↔R, K↔1/C, x↔q, v↔i','','middle')+T(330,150,'Force–current analogy','tacc','middle')+T(330,174,'F↔I, M↔C, B↔1/R, K↔1/L, x↔flux, v↔voltage','','middle');
 b+=L(440,100,470,100)+rect(470,85,40,30,'L')+L(510,100,540,100)+rect(540,85,40,30,'R')+L(580,100,610,100)+L(610,100,610,150)+L(610,150,440,150)+L(440,150,440,100)+L(600,125,620,125)+L(600,130,620,130)+T(640,130,'C','','start')+T(520,190,'L q̈ + R q̇ + q/C = V','tacc','middle');
 return svg(700,215,b)})();

exports.cd_nyqclose=(()=>{const x0=60,y0=20,w=540,h=230;const p=P(x0,y0,w,h,-3,2,-3,3);let b=arr(p.X(-3),p.Y(0),p.X(2)+8,p.Y(0))+arr(p.X(0),y0+h,p.X(0),y0-8)+T(p.X(2)+12,p.Y(0)+5,'Re','','start');
 const G=w_=>{const d={x:-w_*w_*1.0,y:w_};const m=d.x*d.x+d.y*d.y;return{x:2*d.x/m,y:-2*d.y/m}};// 2/(jw(1+jw)): type 1
 const pts=[];for(let k=-1.2;k<=3;k+=0.02){const g=G(Math.pow(10,k));if(g.x>-3&&Math.abs(g.y)<3)pts.push([p.X(g.x),p.Y(g.y)])}
 b+=path(pts,'acc');
 const pm=[];for(let k=-1.2;k<=3;k+=0.02){const g=G(Math.pow(10,k));if(g.x>-3&&Math.abs(g.y)<3)pm.push([p.X(g.x),p.Y(-g.y)])}b+=path(pm,'acc',dash);
 b+=dot(p.X(-1),p.Y(0),'red')+T(p.X(-1),p.Y(0)+16,'−1','tred','middle');
 b+=`<path d="M ${p.X(-2)} ${p.Y(2.7)} A 120 120 0 0 1 ${p.X(-2)} ${p.Y(-2.7)}" class="red" ${dash}/>`+T(p.X(-2)-8,p.Y(0)-20,'ω = 0: infinite arc, n = 1 pole at the origin ⇒ one clockwise half-turn × (1)','tred','end');
 b+=T(330,278,'G = 2/[s(1+s)]: solid ω = 0⁺→∞, dashed ω = −∞→0⁻ (mirror image); the small indentation at the origin closes through a large clockwise arc','tacc');
 return svg(660,295,b)})();

exports.cd_dom=(()=>{const p=P(60,30,520,220,0,10,0,1.2);let b=p.axes('t (s)','c(t)');
 b+=p.curve(t=>1-Math.exp(-t),'acc',0,10);
 b+=p.curve(t=>1-(5*Math.exp(-t)-Math.exp(-5*t))/4,'red',0,10);
 b+=L(p.X(0),p.Y(1),p.X(10),p.Y(1),dash);
 b+=T(p.X(4.5),p.Y(.88),'1/(s+1): one pole','tacc','start')+T(p.X(4.5),p.Y(0.7),'5/[(s+1)(s+5)]: far pole at −5 only adds a small lag','tred','start');
 b+=T(330,282,'A pole five or more times farther left than the dominant pair hardly changes the response','tacc');
 return svg(660,298,b)})();

// ---- revised figures (override earlier drafts) ----
exports.cd_analogy=(()=>{let b='';
 b+=T(170,22,'Mechanical','tacc')+T(520,22,'Electrical (series RLC)','tacc');
 b+=rect(60,60,80,60,'M')+arr(14,90,58,90,'red')+T(14,80,'F','tred','start')+L(140,75,200,75)+L(140,105,200,105)
  +rect(200,63,70,24,'B')+`<path d="M 200 105 l 10 -10 l 10 20 l 10 -20 l 10 20 l 10 -20 l 10 20 l 10 -10" class="acc"/>`+L(270,75,300,75)+L(270,105,300,105)+L(300,60,300,120)+T(235,140,'damper B  and  spring K','','middle')
  +T(170,170,'M ẍ + B ẋ + K x = F','tacc','middle');
 b+=circ(440,90,14)+T(440,94,'V','','middle')+L(440,76,440,50)+L(440,50,500,50)+rect(500,38,50,24,'L')+L(550,50,590,50)+rect(590,38,50,24,'R')+L(640,50,680,50)+L(680,50,680,84)+L(670,84,690,84)+L(670,92,690,92)+L(680,92,680,130)+L(680,130,440,130)+L(440,130,440,104)
  +T(705,92,'C','','start')+T(560,170,'L q̈ + R q̇ + q/C = V','tacc','middle');
 b+=T(350,215,'Force–voltage: F↔V, M↔L, B↔R, K↔1/C, x↔q (charge), v↔i','','middle')+T(350,238,'Force–current: F↔I, M↔C, B↔1/R, K↔1/L, x↔flux linkage, v↔voltage','','middle');
 return svg(740,250,b)})();

exports.cd_bode1=(()=>{const p=P(70,30,480,210,-1,2,-40,10);let b=p.axes('log₁₀(ω/ω_c)','dB');
 b+=path([[p.X(-1),p.Y(0)],[p.X(0),p.Y(0)],[p.X(1),p.Y(-20)],[p.X(2),p.Y(-40)]],'red');
 b+=p.curve(x=>-10*Math.log10(1+Math.pow(10,2*x)),'acc',-1,2);
 b+=dot(p.X(0),p.Y(-3.01),'red')+T(p.X(0)-10,p.Y(-3.01)+26,'−3 dB at ω = ω_c','tred','end');
 b+=T(p.X(-0.9),p.Y(5),'straight-line asymptotes: 0 dB, then −20 dB/decade','tred','start')+T(p.X(0.9),p.Y(-8),'exact curve','tacc','start');
 b+=T(330,266,'G = 1/(1 + jω/ω_c): the largest error between exact and straight lines is 3 dB, at the corner','tacc');
 return svg(660,280,b)})();

exports.cd_bode2=(()=>{const p=P(70,30,480,220,-1,1,-40,20);let b=p.axes('log₁₀(ω/ω_n)','dB');
 const zs=[0.1,0.3,0.707,1];zs.forEach((z,i)=>{b+=p.curve(x=>{const u=Math.pow(10,x);return -10*Math.log10(Math.pow(1-u*u,2)+Math.pow(2*z*u,2))},i===0?'red':i===1?'acc':'',-1,1,400)});
 b+=L(p.X(0),p.Y(-40),p.X(0),p.Y(20),dash)+T(p.X(0),p.Y(-40)+14,'ω_n','','middle');
 b+=T(p.X(0.12),p.Y(15),'ζ = 0.1','tred','start')+T(p.X(0.08),p.Y(6),'0.3','tacc','start')+T(p.X(.35),p.Y(-2),'0.707','','start')+T(p.X(-.55),p.Y(-6),'1','','start');
 b+=T(330,292,'A peak exists only for ζ &lt; 0.707: M_r = 1/(2ζ√(1−ζ²)) at ω_r = ω_n√(1−2ζ²)','tacc')+T(330,311,'Beyond ω_n the slope is −40 dB/decade','');
 return svg(660,322,b)})();

exports.cd_mason=(()=>{const xs=[50,160,270,380,490,600],y=165;let b='';
 const nm=['R','x₁','x₂','x₃','x₄','C'];xs.forEach((x,i)=>{b+=dot(x,y)+T(x,y+22,nm[i],'','middle')});
 for(let i=0;i<5;i++)b+=arr(xs[i]+4,y,xs[i+1]-6,y,'acc');
 ['G₁','G₂','G₃','G₄','G₅'].forEach((s,i)=>b+=T((xs[i]+xs[i+1])/2,y-8,s,'tacc','middle'));
 b+=`<path d="M ${xs[3]} ${y-4} Q ${(xs[3]+xs[2])/2} ${y-72} ${xs[2]} ${y-4}" class="red"/>`+T((xs[2]+xs[3])/2,y+24,'−H₁ (loop L₁)','tred','middle');
 b+=`<path d="M ${xs[4]} ${y-4} Q ${(xs[4]+xs[2])/2} ${y-160} ${xs[2]} ${y-4}" class="red"/>`+T(xs[3],y-92,'−H₂  (loop L₂)','tred','middle');
 b+=`<path d="M ${xs[5]} ${y+4} Q ${(xs[5]+xs[1])/2} ${y+100} ${xs[1]} ${y+4}" class="red"/>`+T((xs[5]+xs[1])/2,y+66,'−H₃ (loop L₃; touches L₁ and L₂)','tred','middle');
 b+=T(330,262,'T = C/R = ΣPₖΔₖ / Δ','tacc')+T(330,284,'Δ = 1 − ΣLᵢ + Σ(two non-touching loops) − Σ(three non-touching) + …','')+T(330,304,'Δₖ = Δ with every loop that touches forward path k removed','');
 return svg(660,318,b)})();

const cont=(f,K,N,ds)=>{ // continuation of roots of s^3+6s^2+8s+K
 let r=[{x:0,y:0},{x:-2,y:0},{x:-4,y:0}];const br=[[],[],[]];
 for(let k=0;k<=N;k++){const Kv=K*k/N;
  r=r.map(z=>{let s={x:z.x+(k?1e-4:0),y:z.y+(k?1e-4:0)};for(let it=0;it<30;it++){
    const s2={x:s.x*s.x-s.y*s.y,y:2*s.x*s.y},s3={x:s2.x*s.x-s2.y*s.y,y:s2.x*s.y+s2.y*s.x};
    const fv={x:s3.x+6*s2.x+8*s.x+Kv,y:s3.y+6*s2.y+8*s.y};
    const dv={x:3*s2.x+12*s.x+8,y:3*s2.y+12*s.y};const m=dv.x*dv.x+dv.y*dv.y;if(m<1e-12)break;
    const q={x:(fv.x*dv.x+fv.y*dv.y)/m,y:(fv.y*dv.x-fv.x*dv.y)/m};s={x:s.x-q.x,y:s.y-q.y};if(Math.hypot(q.x,q.y)<1e-12)break}return s});
  r.forEach((z,i)=>br[i].push(z))}
 return br};
exports.cd_rl_asym=(()=>{const x0=60,y0=20,w=540,h=270;const p=P(x0,y0,w,h,-6,3,-4.5,4.5);let b=arr(x0,p.Y(0),x0+w+8,p.Y(0))+arr(p.X(0),y0+h,p.X(0),y0-8)+T(x0+w+12,p.Y(0)+5,'σ','','start')+T(p.X(0)+8,y0-4,'jω','','start');
 // K from 0 to 3.08 real; continue to complex: use fine steps, then plot all three branches (conjugate pairs)
 const br=cont(null,150,3000);
 const up=[];br.slice(0,2).forEach(B=>B.forEach(z=>{if(z.y>1e-3)up.push(z)}));up.sort((u,v)=>u.y-v.y);
 const U=up.map(z=>[p.X(z.x),p.Y(z.y)]).filter(q=>q[1]>y0-5),Lw=up.map(z=>[p.X(z.x),p.Y(-z.y)]).filter(q=>q[1]<y0+h+5);
 b+=path([[p.X(-2),p.Y(0)],[p.X(0),p.Y(0)]],'acc')+path([[x0,p.Y(0)],[p.X(-4),p.Y(0)]],'acc')+path([[p.X(-0.845),p.Y(0)]].concat(U),'acc')+path([[p.X(-0.845),p.Y(0)]].concat(Lw),'acc');
 const cx=p.X(-2),cy=p.Y(0);
 [60,-60].forEach(a=>b+=L(cx,cy,cx+230*Math.cos(a*D),cy-230*Math.sin(a*D),dash+' stroke-opacity=".6"'));
 [0,-2,-4].forEach(x=>{const X=p.X(x);b+=L(X-5,cy-5,X+5,cy+5,'class="red"')+L(X-5,cy+5,X+5,cy-5,'class="red"')});
 b+=dot(cx,cy,'')+T(cx+10,cy+30,'centroid −2','','start')+T(p.X(-0.85),cy-34,'break-away −0.85','tred','middle');
 b+=dot(p.X(0),p.Y(2.83),'red')+dot(p.X(0),p.Y(-2.83),'red')+T(p.X(0)+8,p.Y(2.83)-8,'±j2.83 (K = 48)','tred','start');
 b+=T(330,308,'G(s)H(s) = K/[s(s+2)(s+4)]: three branches, asymptotes at ±60° and 180°, unstable for K &gt; 48','tacc');
 return svg(660,322,b)})();

exports.cd_rl_break=(()=>{const p=P(70,30,480,190,-2.4,.4,0,4);let b=p.axes('σ','K = −σ(σ+2)(σ+4)');
 b+=p.curve(s=>-s*(s+2)*(s+4),'acc',-2,0,300);
 const sb=-0.845,Kb=-sb*(sb+2)*(sb+4);b+=dot(p.X(sb),p.Y(Kb),'red')+L(p.X(sb),p.Y(Kb),p.X(sb),p.Y(0),dash)+T(p.X(sb),p.Y(Kb)-12,'K = 3.08 at σ = −0.845: break-away','tred','middle');
 b+=T(p.X(-2),p.Y(0)+16,'pole −2','','middle')+T(p.X(0),p.Y(0)+16,'pole 0','','middle')+T(p.X(sb),p.Y(0)+16,'−0.845','','middle');
 b+=T(330,252,'dK/ds = 0 gives the break point. Between the poles at −2 and 0,','tacc')+T(330,272,'K rises from 0 to a maximum and falls back to 0 (K must be real and positive).','tacc');
 return svg(660,285,b)})();

exports.cd_routhshift=(()=>{const cx=300,cy=130;let b=arr(60,cy,620,cy)+arr(cx,250,cx,10)+T(626,cy+5,'σ','','start')+T(cx+8,12,'jω','','start');
 b+=L(cx-80,10,cx-80,250,dash)+T(cx-80,262,'σ = −1','tred','middle')+T(cx-74,28,'z-plane origin','tred','start');
 [[-40,50],[-40,-50],[-140,30],[-140,-30],[-200,0],[40,0]].forEach(([x,y],i)=>b+=dot(cx+x,cy-y,i==5?'red':''));
 b+=T(cx-40,cy-64,'σ &gt; −1','','middle')+T(cx-170,cy+54,'σ &lt; −1','','middle')+T(cx+40,cy+18,'RHP root','tred','middle');
 b+=T(650,60,'Put s = z − 1 and apply Routh to D(z):','','start')+T(650,82,'each sign change in column 1','','start')+T(650,104,'= one root with σ &gt; −1.','','start')+T(650,138,'No sign change ⇒ every root','','start')+T(650,160,'has σ &lt; −1 (minimum decay rate).','','start');
 return svg(900,275,b)})();

exports.cd_splane=(()=>{const cx=300,cy=150,R=120,th=Math.acos(0.6);let b=arr(40,cy,560,cy)+arr(cx,262,cx,10)+T(566,cy+5,'σ','','start')+T(cx+8,14,'jω','','start');
 b+=`<path d="M ${cx} ${cy-R} A ${R} ${R} 0 0 0 ${cx} ${cy+R}" ${dash} stroke-opacity=".5"/>`;
 const px=cx-R*Math.cos(th),py=cy-R*Math.sin(th);
 b+=dot(px,py,'red')+dot(px,2*cy-py,'red')+arr(cx,cy,px,py,'acc')+T((cx+px)/2+4,(cy+py)/2-10,'ω_n','tacc','end')
  +L(px,py,px,cy,dash)+L(px,py,cx,py,dash)+T(px,cy+16,'−σ = −ζω_n','','middle')+T(cx+6,py+4,'jω_d','','start')
  +`<path d="M ${cx-34} ${cy} A 34 34 0 0 0 ${cx-34*Math.cos(th)} ${cy-34*Math.sin(th)}" class="red"/>`+T(cx-46,cy-14,'θ','tred','end')
  +L(px,2*cy-py,px,py,'stroke-opacity=".3"');
 b+=T(700,40,'poles s = −ζω_n ± jω_d','tacc','start')+T(700,62,'|s| = ω_n','','start')+T(700,84,'cos θ = ζ','','start')+T(700,106,'ω_d = ω_n√(1−ζ²)','','start')
  +T(700,146,'constant ζ: radial line','','start')+T(700,168,'constant ω_n: circle','','start')+T(700,190,'constant σ (t_s): vertical line','','start')+T(700,212,'constant ω_d: horizontal line','','start');
 return svg(920,275,b)})();

exports.cd_nyqcont=(()=>{const cx=240,cy=150,R=110;let b=arr(40,cy,440,cy)+arr(cx,270,cx,10)+T(446,cy+5,'σ','','start')+T(cx+8,12,'jω','','start');
 b+=`<path d="M ${cx} ${cy-R} A ${R} ${R} 0 0 1 ${cx} ${cy+R}" class="acc"/>`+L(cx,cy-R,cx,cy-14,'class="acc"')+L(cx,cy+14,cx,cy+R,'class="acc"');
 b+=arr(cx,cy-60,cx,cy-64,'acc')+arr(cx,cy+64,cx,cy+60,'acc').replace('rotate','rotate');
 b+=arr(cx+R*Math.cos(40*D)-1,cy-R*Math.sin(40*D)+1,cx+R*Math.cos(30*D),cy-R*Math.sin(30*D),'acc');
 b+=T(cx-8,cy-R+20,'I: s = jω, 0⁺ → +∞','tacc','end')+T(cx+R*0.72+14,cy-R*0.72-8,'II: s = Re^{jθ}, +90° → −90°','tacc','start')+T(cx-8,cy+R-12,'III: s = jω, −∞ → 0⁻','tacc','end');
 b+=`<path d="M ${cx} ${cy-14} A 14 14 0 0 1 ${cx} ${cy+14}" class="red"/>`+T(cx-20,cy-22,'IV: s = εe^{jθ}','tred','end')+T(cx-20,cy-6,'(−90° → +90°)','tred','end');
 b+=T(cx-70,cy+50,'LHP','','middle')+T(cx+60,cy+50,'RHP: enclosed','tacc','middle');
 b+=T(560,60,'The contour is clockwise and encloses','','start')+T(560,82,'the whole right half-plane.','','start')+T(560,116,'A pole or zero on the jω axis is','','start')+T(560,138,'bypassed by a small semicircle','','start')+T(560,160,'(segment IV for a pole at the origin).','','start');
 return svg(820,285,b)})();

exports.cd_gmpm=(()=>{const x0=40,y0=20,w=420,h=260;const K=1.5;const G=w_=>{const d={x:-w_*w_*1.5,y:w_*(1-0.5*w_*w_)};const m=d.x*d.x+d.y*d.y;return{x:K*d.x/m,y:-K*d.y/m}};
 const p=P(x0,y0,w,h,-2.4,1,-3,1.2);let b=arr(p.X(-2.4),p.Y(0),p.X(1)+8,p.Y(0))+arr(p.X(0),y0+h,p.X(0),y0-8)+T(p.X(1)+12,p.Y(0)+5,'Re','','start')+T(p.X(0)+8,y0-4,'Im','','start');
 const pts=[];for(let k=-1.3;k<=3.5;k+=0.01){const g=G(Math.pow(10,k));if(g.x>-2.4&&g.y>-3)pts.push([p.X(g.x),p.Y(g.y)])}
 b+=path(pts,'acc');
 b+=`<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="${p.X(1)-p.X(0)}" ${dash} stroke-opacity=".5"/>`+dot(p.X(-1),p.Y(0),'red')+T(p.X(-1),p.Y(0)-10,'−1','tred','middle');
 const gx=G(Math.SQRT2).x;b+=dot(p.X(gx),p.Y(0),'')+T(p.X(gx)+8,p.Y(0)-12,'−1/GM = −0.5','','middle');
 let wg=0.1;for(let w_=0.1;w_<3;w_+=0.0005){const g=G(w_);if(Math.hypot(g.x,g.y)<=1){wg=w_;break}}const g=G(wg);
 b+=dot(p.X(g.x),p.Y(g.y),'red')+L(p.X(0),p.Y(0),p.X(g.x),p.Y(g.y),'class="red"')+T(p.X(g.x)-6,p.Y(g.y)+16,'ω_gc','tred','end');
 b+=T(500,50,'Gain margin: GM = 1/|G(jω_pc)|','tacc','start')+T(500,72,'ω_pc: where ∠G = −180°','','start')+T(500,106,'Phase margin: PM = 180° + ∠G(jω_gc)','tacc','start')+T(500,128,'ω_gc: where |G| = 1','','start')+T(500,166,'Example G = K/[s(1+s)(1+0.5s)], K = 1.5:','','start')+T(500,188,'ω_pc = √2, G = −0.5, GM = 2 (6 dB)','','start');
 return svg(800,290,b)})();

exports.cd_nyqclose=(()=>{const x0=60,y0=20,w=480,h=250;const p=P(x0,y0,w,h,-3,2.4,-3,3);let b=arr(p.X(-3),p.Y(0),p.X(2.4)+8,p.Y(0))+arr(p.X(0),y0+h,p.X(0),y0-8)+T(p.X(2.4)+12,p.Y(0)+5,'Re','','start');
 const G=w_=>{const d={x:-w_*w_,y:w_};const m=d.x*d.x+d.y*d.y;return{x:2*d.x/m,y:-2*d.y/m}};
 const pts=[],pm=[];for(let k=-1.2;k<=3;k+=0.02){const g=G(Math.pow(10,k));if(g.x>-3&&Math.abs(g.y)<3){pts.push([p.X(g.x),p.Y(g.y)]);pm.push([p.X(g.x),p.Y(-g.y)])}}
 b+=path(pts,'acc')+path(pm,'acc',dash);
 b+=dot(p.X(-1),p.Y(0),'red')+T(p.X(-1),p.Y(0)-10,'−1','tred','middle');
 b+=`<path d="M ${p.X(-2)} ${p.Y(2.9)} A 379 121 0 0 1 ${p.X(-2)} ${p.Y(-2.9)}" class="red" ${dash}/>`+arr(p.X(-2)+379,p.Y(0.4),p.X(-2)+379,p.Y(-0.1),'red');
 b+=T(p.X(0.2),p.Y(1.9),'infinite arc, clockwise,','tred','start')+T(p.X(0.2),p.Y(1.6),'through the right half','tred','start');
 b+=T(330,284,'G = 2/[s(1+s)]: solid ω = 0⁺ → ∞, dashed ω = −∞ → 0⁻ (mirror image).','tacc')+T(330,304,'The pole at the origin is bypassed; the plot closes with a large clockwise arc.','');
 return svg(660,318,b)})();

exports.cd_ss=(()=>{let b='';
 b+=arr(20,100,90,100)+T(14,92,'u','tacc','end')+dot(60,100)+rect(90,80,50,40,'B')+arr(140,100,196,100)+circ(210,100,14)+T(210,104,'+','','middle')+arr(224,100,260,100)
  +rect(260,80,60,40,'∫')+L(320,100,360,100)+dot(360,100)+T(366,88,'x','tacc','start')+arr(360,100,420,100)+rect(420,80,50,40,'C')+arr(470,100,516,100)+circ(530,100,14)+T(530,104,'+','','middle')+arr(544,100,610,100)+T(616,95,'y','tacc','start');
 b+=L(360,100,360,170)+L(360,170,330,170)+rect(270,150,60,40,'A')+L(270,170,210,170)+arr(210,170,210,114);
 b+=L(60,100,60,40)+L(60,40,270,40)+rect(270,20,50,40,'D')+L(320,40,530,40)+arr(530,40,530,86);
 b+=T(330,222,'ẋ = Ax + Bu,   y = Cx + Du','tacc')+T(330,244,'one integrator for each state variable; the state x is the integrator output','');
 return svg(660,255,b)})();

// ---- additional figures ----
exports.cd_first=(()=>{const p=P(60,30,400,200,0,6,0,1.2);let b=p.axes('t / T','c(t)');
 b+=p.curve(t=>1-Math.exp(-t),'acc',0,6)+L(p.X(0),p.Y(1),p.X(6),p.Y(1),dash)+L(p.X(0),p.Y(0),p.X(1),p.Y(1),'class="red" stroke-dasharray="4 3"');
 b+=dot(p.X(1),p.Y(1-Math.exp(-1)),'red')+dot(p.X(.693),p.Y(.5),'red');
 b+=T(500,60,'initial slope = 1/T','tred','start')+T(500,86,'63.2 % at t = T','tred','start')+T(500,112,'50 % at 0.693 T (delay time)','','start')+T(500,138,'rise time 10 → 90 % = 2.2 T','','start')+T(500,164,'98 % at 4 T (2 % settling)','tacc','start')+T(500,190,'95 % at 3 T (5 % settling)','tacc','start');
 b+=T(330,262,'G = 1/(Ts + 1), unit step: c(t) = 1 − e^{−t/T}; the tangent at t = 0 meets the final value at t = T','tacc');
 return svg(760,275,b)})();

exports.cd_loop=(()=>{let b='';
 b+=arr(20,70,70,70)+T(14,66,'R','tacc','end')+circ(85,70,14)+T(78,60,'+','','end')+T(90,96,'−','','middle')+arr(99,70,160,70)+rect(160,50,80,40,'G')+arr(240,70,300,70)+dot(270,70)+arr(300,70,380,70)+T(388,66,'C','tacc','start')
  +L(270,70,270,140)+L(270,140,240,140)+rect(160,120,80,40,'H')+L(160,140,85,140)+arr(85,140,85,84);
 b+=T(480,70,'T = G / (1 + GH)','tacc','start')+T(480,96,'S = (dT/T)/(dG/G) = 1/(1 + GH)','','start')+T(480,122,'S → 0 when |GH| is large','','start');
 return svg(700,175,b)})();

exports.cd_stabpoles=(()=>{const cx=300,cy=130;let b=arr(60,cy,560,cy)+arr(cx,250,cx,10)+T(566,cy+5,'σ','','start')+T(cx+8,12,'jω','','start');
 b+=L(cx+0,10,cx+0,250,dash)+T(cx-120,40,'LEFT half-plane: decaying modes e^{−at}','tacc','middle')+T(cx+130,40,'RIGHT: growing modes → unstable','tred','middle')+T(cx+8,cy-16,'on jω axis: sustained (marginal)','','start');
 [[-90,0],[-70,50],[-70,-50]].forEach(([x,y])=>b+=dot(cx+x,cy-y,''));
 [[60,0],[50,60],[50,-60]].forEach(([x,y])=>b+=dot(cx+x,cy-y,'red'));
 [[0,40],[0,-40]].forEach(([x,y])=>b+=dot(cx+x,cy-y,''));
 b+=T(cx-90,cy+18,'stable','tacc','middle')+T(cx+60,cy+18,'unstable','tred','middle');
 return svg(600,265,b)})();

exports.cd_departure=(()=>{const cx=250,cy=150,u=34;const X=x=>cx+x*u,Y=y=>cy-y*u;let b=arr(30,cy,480,cy)+arr(cx,280,cx,12);
 [[0,0],[-4,0],[-2,4],[-2,-4]].forEach(([x,y])=>b+=L(X(x)-5,Y(y)-5,X(x)+5,Y(y)+5,'class="red"')+L(X(x)-5,Y(y)+5,X(x)+5,Y(y)-5,'class="red"'));
 const q=[X(-2),Y(4)];
 b+=L(X(0),Y(0),q[0],q[1],dash)+L(X(-4),Y(0),q[0],q[1],dash)+L(X(-2),Y(-4),q[0],q[1],dash);
 b+=T(X(0)+6,Y(0)+16,'θ₁ = 116.6°','','start')+T(X(-4)-4,Y(0)+16,'θ₂ = 63.4°','','end')+T(X(-2)-8,Y(0)-40,'θ₃ = 90°','','end');
 b+=arr(q[0],q[1],q[0]+6,q[1]+44,'red')+T(q[0]+14,q[1]+50,'φ_d = 180° − 270° = −90°','tred','start');
 b+=T(330,295,'G(s)H(s) = K/[s(s+4)(s²+4s+20)]: at the pole −2+j4 the locus leaves straight down (−90°)','tacc');
 return svg(660,308,b)})();

exports.cd_rlcircle=(()=>{const cx=300,cy=130,u=40;const X=x=>cx+x*u,Y=y=>cy-y*u;let b=arr(40,cy,560,cy)+arr(X(0),250,X(0),10)+T(566,cy+5,'σ','','start')+T(X(0)+8,14,'jω','','start');
 b+=`<circle cx="${X(-3)}" cy="${cy}" r="${Math.sqrt(3)*u}" class="acc"/>`;
 [[0,'pole'],[-2,'pole']].forEach(([x])=>b+=L(X(x)-5,cy-5,X(x)+5,cy+5,'class="red"')+L(X(x)-5,cy+5,X(x)+5,cy-5,'class="red"'));
 b+=circ(X(-3),cy,5,'red').replace('<circle','<circle')+L(X(-3),cy-4,X(-3),cy+4,'');
 b+=dot(X(-3+Math.sqrt(3)),cy,'red')+dot(X(-3-Math.sqrt(3)),cy,'red')+T(X(-1.27),cy-14,'−1.27','tred','middle')+T(X(-4.73),cy-14,'−4.73','tred','middle')+T(X(-3),cy+18,'centre −3','','middle');
 b+=T(470,40,'G(s)H(s) = K(s+3)/[s(s+2)]','tacc','start')+T(470,66,'zero at −3, poles at 0, −2','','start')+T(470,92,'complex part of the locus','','start')+T(470,114,'is a circle: centre at the zero,','','start')+T(470,136,'radius √(b² − ab) = √3','','start');
 return svg(760,270,b)})();

exports.cd_argprin=(()=>{let b='';
 b+=T(120,22,'s-plane','tacc','middle')+arr(20,130,230,130)+arr(120,220,120,40)+`<circle cx="130" cy="120" r="70" class="acc"/>`+arr(130+70*Math.cos(-10*D),120+70*Math.sin(-10*D)*(-1)*(-1),130+70*Math.cos(-20*D),120+70*Math.sin(-20*D)*(-1)*(-1),'acc');
 b+=dot(130,110,'red')+T(142,106,'zero','tred','start')+dot(40,150,'')+T(46,166,'pole outside','','start')+T(130,206,'contour C (clockwise)','tacc','middle');
 b+=T(470,22,'Q(s)-plane','tacc','middle')+arr(360,130,580,130)+arr(470,220,470,40)+`<path d="M 520 130 C 520 60 430 60 430 120 C 430 190 520 190 520 130" class="acc"/>`+dot(470,130,'')+T(476,146,'origin','','start')+arr(520,128,520,118,'acc');
 b+=T(470,206,'Q(s) encircles the origin','tacc','middle')+T(470,224,'once, clockwise (N = Z_C − P_C)','tacc','middle');
 return svg(620,240,b)})();

exports.cd_rcstate=(()=>{let b='';
 b+=circ(60,100,14)+T(60,104,'u','','middle')+L(60,86,60,50)+L(60,50,120,50)+rect(120,38,60,24,'R')+L(180,50,240,50)+L(240,50,240,86)+L(228,86,252,86)+L(228,94,252,94)+L(240,94,240,150)+L(240,150,60,150)+L(60,150,60,114)+T(262,92,'C','','start')+T(250,72,'+','','start')+T(250,118,'−','','start');
 b+=arr(240,70,300,70,'red').replace('<line','<line')+T(305,66,'x = v_C','tred','start');
 b+=T(330,110,'RC ẋ + x = u  ⇒  ẋ = −x/(RC) + u/(RC)','tacc','start')+T(330,134,'A = [−1/RC],  B = [1/RC],  C = [1],  D = [0]','','start')+T(330,158,'state variable = quantity across a memory element','','start');
 return svg(660,175,b)})();

exports.cd_gilbert=(()=>{let b='';
 b+=T(30,30,'Mode 1: ẋ₁ = −p₁x₁ + b₁u  (input reaches it)','tacc','start')+arr(30,60,100,60)+T(24,56,'u','','end')+circ(115,60,12)+T(115,64,'+','','middle')+arr(127,60,170,60)+rect(170,42,50,36,'∫')+arr(220,60,300,60)+T(306,64,'x₁','','start');
 b+=T(30,120,'Mode 2: ẋ₂ = −p₂x₂ + 0·u  (input cannot reach it: uncontrollable)','tred','start')+circ(115,150,12)+T(115,154,'+','','middle')+arr(127,150,170,150)+rect(170,132,50,36,'∫')+arr(220,150,300,150)+T(306,154,'x₂','','start')
  +L(60,60,60,90)+T(60,100,'b₂ = 0','tred','middle');
 b+=T(430,60,'Gilbert test (diagonal A):','tacc','start')+T(430,84,'controllable ⇔ no row of B is zero','','start')+T(430,108,'observable ⇔ no column of C is zero','','start');
 return svg(780,190,b)})();

exports.cd_leadnet=(()=>{let b='';
 b+=T(40,40,'v_i','tacc','end')+L(50,40,80,40)+L(80,40,80,32)+rect(80,28,60,24,'R₁')+L(80,40,80,40)+L(80,40,80,70)+L(140,40,190,40)+L(80,40,80,40);
 b+=L(80,70,140,70)+L(80,70,80,92)+rect(110,60,0,0,'')+L(140,70,140,40)+T(110,86,'C₁','','middle')+L(100,74,100,90)+L(120,74,120,90)+L(80,82,100,82)+L(120,82,140,82);
 b+=L(190,40,190,60)+rect(180,60,20,44,'')+T(220,86,'R₂','','start')+L(190,104,190,130)+L(50,130,260,130)+T(250,36,'v_o','tacc','start')+L(190,40,240,40)+dot(190,40,'');
 b+=T(330,50,'R₁ ∥ C₁ in series with R₂','tacc','start')+T(330,76,'T = R₁C₁,   α = R₂/(R₁+R₂) &lt; 1','','start')+T(330,102,'V_o/V_i = α (1 + sT)/(1 + sαT)','tacc','start')+T(330,128,'zero at −1/T, pole at −1/(αT): lead network','','start');
 return svg(640,150,b)})();

exports.cd_lagphase=(()=>{const bt=10,T0=1;const p=P(70,30,480,200,-2,2,-60,0);let b=p.axes('log₁₀ ωT','φ (°)');
 b+=p.curve(x=>{const w=Math.pow(10,x);return (Math.atan(w*T0)-Math.atan(bt*w*T0))/D},'acc',-2,2,300);
 const wm=1/Math.sqrt(bt),ph=-Math.asin((bt-1)/(bt+1))/D;
 b+=dot(p.X(Math.log10(wm)),p.Y(ph),'red')+L(p.X(Math.log10(wm)),p.Y(ph),p.X(Math.log10(wm)),p.Y(0),dash)+T(p.X(Math.log10(wm))+14,p.Y(ph)-12,'φ_max = −sin⁻¹[(β−1)/(β+1)] = −54.9° (β = 10)','tred','start');
 b+=T(330,262,'Lag network (1 + sT)/(1 + βsT), β &gt; 1: a pole at 1/(βT), a zero at 1/T; used for accuracy, not for speed','tacc');
 return svg(660,275,b)})();

exports.cd_pid=(()=>{let b='';
 b+=arr(20,100,70,100)+T(14,96,'e','tacc','end')+dot(70,100)+rect(100,30,110,36,'K_p')+rect(100,82,110,36,'K_i / s')+rect(100,134,110,36,'K_d s')+L(70,100,70,48)+L(70,48,100,48)+L(70,100,100,100)+L(70,100,70,152)+L(70,152,100,152);
 b+=L(210,48,270,48)+L(210,100,270,100)+L(210,152,270,152)+L(270,48,270,152)+circ(300,100,14)+T(300,104,'Σ','','middle')+L(270,100,286,100)+arr(314,100,380,100)+T(388,96,'u','tacc','start');
 b+=T(430,50,'u = K_p e + K_i∫e dt + K_d de/dt','tacc','start')+T(430,76,'P: speed, steady error ↓ (not zero)','','start')+T(430,98,'I: type +1, zero error, slower, less stable','','start')+T(430,120,'D: damping ↑, anticipates, amplifies noise','','start');
 return svg(760,185,b)})();

exports.cd_polar1=(()=>{const x0=60,y0=20,w=300,h=210;const p=P(x0,y0,w,h,-0.2,1.3,-0.7,0.7);let b=arr(p.X(-0.2),p.Y(0),p.X(1.3)+8,p.Y(0))+arr(p.X(0),y0+h,p.X(0),y0-8)+T(p.X(1.3)+12,p.Y(0)+5,'Re','','start')+T(p.X(0)+8,y0-4,'Im','','start');
 const pts=[];for(let k=-2;k<=2.5;k+=0.02){const w_=Math.pow(10,k);pts.push([p.X(1/(1+w_*w_)),p.Y(-w_/(1+w_*w_))])}b+=path(pts,'acc');
 const pm=pts.map(q=>[q[0],2*p.Y(0)-q[1]]);b+=path(pm,'acc',dash);
 b+=dot(p.X(1),p.Y(0),'')+T(p.X(1)+6,p.Y(0)-10,'ω = 0: 1∠0°','','start')+dot(p.X(.5),p.Y(-.5),'red')+T(p.X(.5),p.Y(-.5)+20,'ω = 1/T: 0.707∠−45°','tred','middle')+dot(p.X(0),p.Y(0),'')+T(p.X(0)+6,p.Y(0)-10,'ω → ∞: 0∠−90°','','start');
 b+=T(400,80,'G = 1/(1 + jωT)','tacc','start')+T(400,104,'polar plot: a semicircle,','','start')+T(400,126,'diameter 1, centre 0.5','','start')+T(400,150,'dashed half: ω &lt; 0 (mirror)','','start');
 return svg(660,250,b)})();

exports.cd_nyqrhp=(()=>{const x0=60,y0=20,w=520,h=230;const p=P(x0,y0,w,h,-4.4,1,-1.6,1.6);let b=arr(p.X(-4.4),p.Y(0),p.X(1)+8,p.Y(0))+arr(p.X(0),y0+h,p.X(0),y0-8)+T(p.X(1)+12,p.Y(0)+5,'Re','','start')+T(p.X(0)+8,y0-4,'Im','','start');
 const circle=(K,c)=>{const r=K/2;const pts=[];for(let a=0;a<=360;a+=3)pts.push([p.X(-r+r*Math.cos(a*D)),p.Y(r*Math.sin(a*D))]);return path(pts,c)};
 b+=circle(2,'acc')+circle(0.5,'red')+dot(p.X(-1),p.Y(0),'')+T(p.X(-1),p.Y(0)+16,'−1','','middle');
 b+=T(p.X(-2.05),p.Y(1.1),'K = 2: circle encloses −1','tacc','middle')+T(p.X(-0.25),p.Y(-0.7),'K = 0.5','tred','start')+T(p.X(-2),p.Y(0)-8,'−2','','middle');
 b+=T(330,276,'G = K/(s − 1): one RHP pole, P = 1. K = 2 encircles −1 once counter-clockwise: Z = P + N = 1 − 1 = 0 (stable).','tacc')+T(330,296,'K = 0.5 does not encircle −1: Z = 1 + 0 = 1 (unstable, closed-loop pole at +0.5).','tred');
 return svg(660,310,b)})();

// ---- signal-flow graph builder for the Mason examples ----
const sfg=(names,fw,arcs,selfs,notes,o={})=>{
 const w=o.w||660,n=names.length,x0=70,dx=(w-140)/(n-1),y=o.y||150,ny=o.ny||238,xs=names.map((_,i)=>x0+i*dx);let b='';
 xs.forEach((x,i)=>{b+=dot(x,y)+T(x,y+22,names[i],'','middle')});
 fw.forEach((g,i)=>{if(g!=null){b+=arr(xs[i]+4,y,xs[i+1]-6,y,'acc')+T((xs[i]+xs[i+1])/2,y-9,g,'tacc','middle')}});
 arcs.forEach(a=>{const x1=xs[a.f],x2=xs[a.t],h=a.h||60,s=a.up===false?1:-1,cx=(x1+x2)/2,cy=y+s*h*2,ex=x2,ey=y+s*4;
  b+=`<path d="M ${x1} ${y+s*4} Q ${cx} ${cy} ${ex} ${ey}" class="${a.c||'red'}" fill="none"/>`;
  const ang=Math.atan2(ey-cy,ex-cx)*180/Math.PI;
  b+=`<path d="M-8 -4.5L0 0L-8 4.5" transform="translate(${ex} ${ey}) rotate(${ang})" class="${a.c||'red'}"/>`;
  b+=T(cx,y+s*h-(s<0?4:-12),a.l,a.c==='acc'?'tacc':'tred','middle')});
 selfs.forEach(s=>{const x=xs[s.n];b+=`<path d="M ${x-12} ${y-4} C ${x-30} ${y-50} ${x+30} ${y-50} ${x+12} ${y-4}" class="red" fill="none"/>`+`<path d="M-8 -4.5L0 0L-8 4.5" transform="translate(${x+12} ${y-4}) rotate(110)" class="red"/>`+T(x,y-52,s.l,'tred','middle')});
 notes.forEach((t,i)=>b+=T(w/2,ny+i*20,t,i?'':'tacc','middle'));
 return svg(w,ny+notes.length*20+8,b)};
exports.cd_mas1=sfg(['R','x₁','x₂','C'],['1','G','1'],[{f:2,t:1,l:'−H',h:55}],[],['One loop, L = −GH. One forward path P = G, and the loop touches it, so Δ₁ = 1.','T = G / (1 + GH): the ordinary feedback formula is Mason with one loop.'],{y:120,ny:190});
exports.cd_mas2=sfg(['R','x₁','x₂','x₃','x₄','C'],['1','G₁','G₂','G₃','1'],[{f:2,t:1,l:'−H₁ (loop L₁)',h:50},{f:4,t:3,l:'−H₂ (loop L₂)',h:50}],[],['L₁ = −G₁H₁ uses nodes x₁,x₂. L₂ = −G₃H₂ uses nodes x₃,x₄. They share no node: non-touching.','Δ = 1 − (L₁ + L₂) + L₁L₂ = (1 − L₁)(1 − L₂).'],{y:120,ny:190});
exports.cd_mas3=sfg(['R','x₁','x₂','x₃','C'],['1','G₁','G₂','G₃'],[{f:2,t:1,l:'−H₁ (loop L₁)',h:50,up:false},{f:1,t:3,l:'G₄ (second forward path)',h:85,up:true,c:'acc'}],[{n:2,l:'−0.5 (L₂)'}],['P₁ = G₁G₂G₃ passes x₁,x₂,x₃ (touches both loops). P₂ = G₄G₃ passes x₁,x₃ only.','L₂ (self-loop at x₂) does not touch P₂, so Δ₂ = 1 − L₂; L₁ touches P₂ at x₁.'],{y:170,ny:262});
exports.cd_mas4=sfg(['R','x₁','x₂','x₃','x₄','C'],['1','G₁','G₂','G₃','G₄'],[{f:2,t:1,l:'−H₁ (L₁)',h:48},{f:3,t:2,l:'−H₂ (L₂)',h:55,up:false},{f:4,t:3,l:'−H₃ (L₃)',h:48}],[],['L₁ (x₁,x₂), L₂ (x₂,x₃), L₃ (x₃,x₄). L₁ and L₃ share no node; L₂ touches both.','Δ = 1 − (L₁ + L₂ + L₃) + L₁L₃, and the path touches every loop, so Δ₁ = 1.'],{y:130,ny:240});
