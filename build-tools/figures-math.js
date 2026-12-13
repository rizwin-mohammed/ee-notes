// figures for the mathematics chapters; curves are computed, not sketched
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" fill="none" stroke="currentColor" stroke-width="1.6" role="img">${b.replace(/<text /g,'<text stroke="none" ')}</svg>`;
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const L=(a,b,c,d,x='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${x}/>`;
const dash='stroke-dasharray="5 4"';
const head=(x,y,ang,cls)=>`<path d="M-8 -4.5L0 0L-8 4.5" transform="translate(${x} ${y}) rotate(${ang})" class="${cls}"/>`;
const arr=(a,b,c,d,cls='')=>L(a,b,c,d,`class="${cls}"`)+head(c,d,Math.atan2(d-b,c-a)*180/Math.PI,cls);
const dot=(x,y,c='')=>`<circle cx="${x}" cy="${y}" r="4" fill="currentColor" class="${c}"/>`;
// plot box: data range -> pixels
const P=(x0,y0,w,h,xa,xb,ya,yb)=>{const X=x=>x0+(x-xa)/(xb-xa)*w,Y=y=>y0+h-(y-ya)/(yb-ya)*h;
 return{X,Y,axes:(xl='x',yl='')=>arr(x0,Y(Math.max(ya,0)),x0+w+8,Y(Math.max(ya,0)))+arr(X(Math.max(xa,0)),y0+h,X(Math.max(xa,0)),y0-8)+T(x0+w+14,Y(Math.max(ya,0))+5,xl)+T(X(Math.max(xa,0))+8,y0-6,yl,'','start'),
 curve:(f,c='acc',a=xa,b=xb)=>{let d='';for(let i=0;i<=160;i++){const x=a+(b-a)*i/160;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}return `<path d="${d}" class="${c}"/>`}}};

exports.systems=(()=>{let b='';const panel=(x0,l1,l2,title)=>{const p=P(x0,30,140,130,0,4,0,4);return p.axes('x','y')+p.curve(l1,'acc')+p.curve(l2,'red')+T(x0+70,190,title)};
 b+=panel(20,x=>3-.5*x,x=>.5+.75*x,'one solution')+panel(210,x=>3-.5*x,x=>2-.5*x,'no solution')+panel(400,x=>3-.5*x,x=>3-.5*x,'infinitely many');return svg(580,200,b)})();

exports.eigen=(()=>{const p=P(40,20,220,220,-1,4,-1,4),O=[p.X(0),p.Y(0)],v=(x,y,c)=>arr(O[0],O[1],p.X(x),p.Y(y),c);
 let b=p.axes('x','y')+v(1,1,'acc')+v(3,3,'acc')+T(p.X(3)+28,p.Y(3),'Av = 3v','tacc')+T(p.X(1)+16,p.Y(1)+6,'v','tacc')+v(1,0,'red')+v(2,1,'red')+T(p.X(1),p.Y(0)+20,'u','tred')+T(p.X(2)+22,p.Y(1)+4,'Au','tred');
 b+=T(330,80,'A = [2 1; 1 2]','','start')+T(330,120,'v = (1,1): only stretched, λ = 3','tacc','start')+T(330,150,'u = (1,0): turned, not an eigenvector','tred','start');return svg(620,260,b)})();

exports.mvt=(()=>{const f=x=>.25*x*x+.5,p=P(50,20,300,200,0,4.5,0,5.5),a=.5,c=2.25,bb=4;
 let b=p.axes('x','y')+p.curve(f,'acc')+L(p.X(a),p.Y(f(a)),p.X(bb),p.Y(f(bb)),'class="red"')+p.curve(x=>f(c)+.5*c*(x-c),'',.9,3.9)+dot(p.X(a),p.Y(f(a)))+dot(p.X(bb),p.Y(f(bb)))+dot(p.X(c),p.Y(f(c)),'acc')+L(p.X(c),p.Y(f(c)),p.X(c),p.Y(0),dash)+T(p.X(a),p.Y(0)+18,'a')+T(p.X(c),p.Y(0)+18,'c')+T(p.X(bb),p.Y(0)+18,'b');
 b+=T(375,80,'chord: average slope','tred','start')+T(375,110,'tangent at c: same slope','','start')+T(375,140,'curve y = f(x)','tacc','start');return svg(580,250,b)})();

exports.divcurl=(()=>{let b='';const c1=[120,100],c2=[390,100];
 for(let k=0;k<8;k++){const a=k*Math.PI/4,u=Math.cos(a),v=Math.sin(a);b+=arr(c1[0]+25*u,c1[1]+25*v,c1[0]+75*u,c1[1]+75*v,'acc');
  const x=c2[0]+55*u,y=c2[1]+55*v;b+=arr(x-18*v,y+18*u,x+18*v,y-18*u,'red')}
 b+=dot(...c1)+dot(...c2)+T(120,200,'divergence > 0, curl = 0')+T(390,200,'curl ≠ 0, divergence = 0')+T(120,220,'F = x i + y j','tacc')+T(390,220,'F = −y i + x j','tred');return svg(520,230,b)})();

exports.stationary=(()=>{let b='';const el=(cx,cy,rx,ry)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="acc"/>`;
 [20,40,60].forEach(r=>b+=el(100,90,r*1.2,r));b+=dot(100,90)+T(100,185,'minimum or maximum')+T(100,205,'rt − s² > 0: closed contours');
 const p=P(260,20,200,140,-2,2,-2,2);[[.5,1],[1.2,1],[-.5,1],[-1.2,1]].forEach(([k])=>{if(k>0){const g=x=>Math.sqrt(x*x+k*k*.6);b+=p.curve(x=>g(x),'red',-1.7,1.7)+p.curve(x=>-g(x),'red',-1.7,1.7)}else{const q=-k*-1;const s=Math.abs(k);[1,-1].forEach(sg=>{let d='';for(let i=0;i<=60;i++){const y=-1.7+3.4*i/60,x=sg*Math.sqrt(y*y+s*s*.6);d+=(i?'L':'M')+p.X(Math.max(-2,Math.min(2,x))).toFixed(1)+' '+p.Y(y).toFixed(1)}b+=`<path d="${d}" class="acc"/>`})}});
 b+=L(p.X(-1.7),p.Y(-1.7),p.X(1.7),p.Y(1.7),dash)+L(p.X(-1.7),p.Y(1.7),p.X(1.7),p.Y(-1.7),dash)+dot(p.X(0),p.Y(0))+T(360,185,'saddle')+T(360,205,'rt − s² < 0: crossing contours');return svg(500,215,b)})();

exports.damping=(()=>{const p=P(50,25,420,220,0,10,0,1.8),w=1.5;
 const u=z=>t=>{const wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z/Math.sqrt(1-z*z)*Math.sin(wd*t))};
 const crit=t=>1-Math.exp(-w*t)*(1+w*t);const z=2,r1=-w*(z-Math.sqrt(z*z-1)),r2=-w*(z+Math.sqrt(z*z-1));const over=t=>1+(r2*Math.exp(r1*t)-r1*Math.exp(r2*t))/(r1-r2);
 let b=p.axes('t','y')+L(p.X(0),p.Y(1),p.X(10),p.Y(1),dash)+p.curve(u(.2),'acc')+p.curve(crit,'')+p.curve(over,'red')+T(p.X(2.4),p.Y(1.62),'under damped, ζ = 0.2','tacc','start')+T(p.X(3.6),p.Y(1.12),'critical, ζ = 1','','start')+T(p.X(4.2),p.Y(.62),'over damped, ζ = 2','tred','start');return svg(500,265,b)})();

exports.slopefield=(()=>{const p=P(50,20,380,220,0,3,0,2.2);let b=p.axes('x','y');
 for(let i=0;i<=11;i++)for(let j=0;j<=8;j++){const x=.15+i*.25,y=.15+j*.25,m=1-y,dx=.07,n=Math.hypot(1,m*(220/2.2)/(380/3));b+=L(p.X(x-dx/n),p.Y(y-m*dx/n),p.X(x+dx/n),p.Y(y+m*dx/n))}
 b+=p.curve(x=>1-Math.exp(-x),'acc')+p.curve(x=>1+Math.exp(-x),'red')+T(470,60,"y' = 1 − y",'','start')+T(470,90,'y(0) = 0','tacc','start')+T(470,120,'y(0) = 2','tred','start');return svg(560,260,b)})();

exports.contour=(()=>{const p=P(60,20,260,220,-3,3,-2.5,2.5);let b=p.axes('Re','Im');
 b+=`<ellipse cx="${p.X(0)}" cy="${p.Y(0)}" rx="${p.X(1.8)-p.X(0)}" ry="${p.Y(0)-p.Y(1.8)}" class="acc"/>`+head(p.X(0),p.Y(1.8),180,'acc');
 const x=(a,c)=>L(p.X(a)-6,p.Y(c)-6,p.X(a)+6,p.Y(c)+6,'class="red"')+L(p.X(a)-6,p.Y(c)+6,p.X(a)+6,p.Y(c)-6,'class="red"');
 b+=x(1,.5)+x(-.8,-.7)+x(2.5,1)+T(360,80,'contour C (anticlockwise)','tacc','start')+T(360,110,'× inside: residue counts','tred','start')+T(360,140,'× outside: ignored','tred','start');return svg(580,260,b)})();

exports.laurent=(()=>{const c=[150,120];let b=`<circle cx="150" cy="120" r="95" class="acc"/><circle cx="150" cy="120" r="45" class="acc"/>`+arr(150,120,150,75,'')+T(163,100,'r')+arr(150,120,217,187,'')+T(196,150,'R')+dot(...c)+T(132,125,'a');
 b+=T(290,80,'Laurent series holds in the ring r < |z − a| < R','','start')+T(290,115,'negative powers: fixed by singularities inside r','','start')+T(290,150,'positive powers: fixed by singularities outside R','','start');return svg(660,230,b)})();

exports.normal=(()=>{const f=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),p=P(40,20,460,180,-4,4,0,.44);let b=p.axes('z','')+p.curve(f);
 [-3,-2,-1,1,2,3].forEach(k=>b+=L(p.X(k),p.Y(0),p.X(k),p.Y(f(k)),dash)+T(p.X(k),p.Y(0)+18,k));
 [[1,.16,'68.3%'],[2,.09,'95.4%'],[3,.035,'99.7%']].forEach(([k,y,s])=>b+=arr(p.X(0),p.Y(y),p.X(k),p.Y(y),'red')+arr(p.X(0),p.Y(y),p.X(-k),p.Y(y),'red')+T(p.X(0),p.Y(y)-6,s,'tred'));return svg(540,225,b)})();

exports.scatter=(()=>{let b='';const pan=(x0,pts,t)=>{const p=P(x0,20,140,120,0,10,0,10);let s=p.axes('x','y');pts.forEach(([x,y])=>s+=dot(p.X(x),p.Y(y),'acc'));return s+T(x0+70,165,t)};
 b+=pan(20,[[1,1.5],[2,2],[3,3.4],[4,3.8],[5,5.3],[6,5.8],[7,7.2],[8,7.7],[9,9]],'r near +1')+pan(210,[[1,9],[2,7.6],[3,7.4],[4,6],[5,5.2],[6,4.3],[7,2.8],[8,2.4],[9,1]],'r near −1')+pan(400,[[1,5],[2,8],[3,2],[4,6],[5,3],[6,8],[7,4],[8,7],[9,3]],'r near 0');return svg(580,175,b)})();

exports.newton=(()=>{const f=x=>x*x-2,p=P(50,20,380,230,0,2.6,-2.2,4.5);let b=p.axes('x','f(x)')+p.curve(f,'acc');let x=2.4;
 for(let i=0;i<2;i++){const n=x-f(x)/(2*x);b+=L(p.X(x),p.Y(0),p.X(x),p.Y(f(x)),dash)+L(p.X(x),p.Y(f(x)),p.X(n),p.Y(0),'class="red"')+dot(p.X(x),p.Y(f(x)))+T(p.X(x),p.Y(0)+18,'x'+i);x=n}
 b+=T(p.X(x)-6,p.Y(0)-8,'x2')+T(460,80,'follow the tangent','tred','start')+T(460,105,'down to the axis','tred','start')+T(460,140,'f(x) = x² − 2','tacc','start');return svg(590,265,b)})();

exports.quadrature=(()=>{const f=x=>1+2*Math.sin(x*.9),g=(x0,simp,t)=>{const p=P(x0,20,220,150,0,3.4,0,3.4);let s=p.axes('x','y')+p.curve(f,'acc',0,3);
 if(!simp){for(let i=0;i<=3;i++)s+=L(p.X(i),p.Y(0),p.X(i),p.Y(f(i)),dash);for(let i=0;i<3;i++)s+=L(p.X(i),p.Y(f(i)),p.X(i+1),p.Y(f(i+1)),'class="red"')}
 else{const xs=[0,1.5,3];xs.forEach(v=>s+=L(p.X(v),p.Y(0),p.X(v),p.Y(f(v)),dash));const q=x=>xs.reduce((acc,xi,i)=>acc+f(xi)*xs.reduce((m,xj,j)=>j===i?m:m*(x-xj)/(xi-xj),1),0);s+=p.curve(q,'red',0,3)}
 return s+T(x0+110,195,t)};return svg(540,205,g(30,false,'trapezoidal: straight chords')+g(300,true,'Simpson: a parabola per 2 strips'))})();
