// signals figures
const {svg,T,L,dash,arr,dot,circ,rect,path,P,D}=require('./figures-dc.js')._h;
const stem=(x0,y0,vals,dx,sc,cls)=>vals.map((v,i)=>L(x0+i*dx,y0,x0+i*dx,y0-v*sc,cls?'class="'+cls+'"':'')+dot(x0+i*dx,y0-v*sc)).join('');
exports.sg_flip=(()=>{let b='';
 b+=T(450,18,'Flip and slide: y[n] = Σ x[k] h[n−k]   with x = {1,2,3}, h = {1,1}','tacc','middle');
 const row=(y,lab,vals,off,cls)=>T(20,y-10,lab,'','start')+L(60,y,330,y)+vals.map((v,i)=>L(80+(off+i)*40,y,80+(off+i)*40,y-v*14)+dot(80+(off+i)*40,y-v*14)+T(80+(off+i)*40,y+14,String(off+i),'','middle')).join('');
 b+=row(80,'x[k]',[1,2,3],0)+row(160,'h[k]',[1,1],0)+row(240,'h[−k]',[1,1],-1);
 b+=T(600,60,'Step 1  flip h about k = 0','','start')+T(600,85,'Step 2  shift by n','','start')+T(600,110,'Step 3  multiply and add the overlap','','start')
  +T(600,150,'n = 0:  1·1 = 1','','start')+T(600,172,'n = 1:  2·1 + 1·1 = 3','','start')+T(600,194,'n = 2:  3·1 + 2·1 = 5','','start')+T(600,216,'n = 3:  3·1 = 3','tred','start')+T(600,250,'y = {1, 3, 5, 3}   length 3 + 2 − 1 = 4','tred','start');
 return svg(900,275,b)})();
exports.sg_fs=(()=>{let b='';
 const p=P(40,40,400,150,0,6.28,-1.5,1.5);
 b+=T(240,18,'Square wave from its odd harmonics','tacc','middle')+p.axes('θ','x');
 const sq=x=>x<Math.PI?1:-1;
 const fs=N=>x=>{let s=0;for(let n=1;n<=N;n+=2)s+=4/(n*Math.PI)*Math.sin(n*x);return s};
 b+=p.curve(sq,'',0,6.28)+p.curve(fs(3),'acc',0,6.28)+p.curve(fs(9),'red',0,6.28);
 b+=T(240,225,'blue: 1st+3rd, red: up to 9th harmonic; the overshoot at the edge is the Gibbs effect','','middle');
 const q=P(540,40,320,150,0,10,0,1.4);
 b+=T(700,18,'Amplitude spectrum: bn = 4/(nπ), n odd','tacc','middle')+q.axes('n','|bn|');
 for(let n=1;n<=9;n+=2){const v=4/(n*Math.PI);b+=L(q.X(n),q.Y(0),q.X(n),q.Y(v))+dot(q.X(n),q.Y(v))+T(q.X(n),q.Y(0)+14,String(n),'','middle')}
 return svg(900,245,b)})();
exports.sg_roc=(()=>{let b='';
 const pl=(cx,cy,title,shade,poles,note)=>{let s=T(cx,cy-95,title,'tacc','middle')+L(cx-90,cy,cx+90,cy)+L(cx,cy-80,cx,cy+80)+T(cx+92,cy+14,'σ','','end')+T(cx+6,cy-84,'jω','','start')
  +shade+poles.map(p=>cross(cx+p*30,cy)).join('')+T(cx,cy+100,note,'','middle');return s};
 function cross(x,y){return L(x-5,y-5,x+5,y+5,'class="red"')+L(x-5,y+5,x+5,y-5,'class="red"')}
 const sh=(x0,x1,cy)=>`<rect x="${x0}" y="${cy-80}" width="${x1-x0}" height="160" style="fill:var(--acc);fill-opacity:.12"/>`;
 b+=pl(130,110,'Right-sided: e^(−2t)u(t)',sh(130-60,220,110),[-2],'ROC: Re(s) > −2   stable (contains jω)');
 b+=pl(450,110,'Left-sided: −e^(−2t)u(−t)',sh(360,450-60,110),[-2],'ROC: Re(s) < −2   not stable');
 b+=pl(770,110,'Two-sided',sh(770-60,770+30,110),[-2,1],'ROC: −2 < Re(s) < 1   stable');
 return svg(900,235,b)})();
exports.sg_zroc=(()=>{let b='';
 const pl=(cx,title,inner,note,r)=>T(cx,22,title,'tacc','middle')+L(cx-90,120,cx+90,120)+L(cx,40,cx,200)+circ(cx,120,60,'','style="fill:none;stroke-dasharray:4 3"')+circ(cx,120,r,'acc','style="fill:'+(inner?'none':'none')+'"')+T(cx+64,114,'1','','start')+T(cx,225,note,'','middle');
 b+=pl(130,'a^n u[n]:  |z| > |a|','','causal, stable if |a| < 1',30)+circ(160,120,3,'red');
 b+=pl(450,'−a^n u[−n−1]:  |z| < |a|','','anti-causal',30)+circ(480,120,3,'red');
 b+=pl(770,'Two-sided ring','','a < |z| < b',30)+circ(800,120,3,'red')+circ(740,120,3,'red');
 b+=T(450,250,'The unit circle |z| = 1 is the z-plane version of the jω axis: a system is stable when the ROC contains it.','','middle');
 return svg(900,265,b)})();
exports.sg_spec=(()=>{let b='';
 const tri=(y,x0,w,h,cls)=>path([[x0-w,y],[x0,y-h],[x0+w,y]],cls);
 const row=(y,title,reps,fs)=>{let s=T(20,y-70,title,'tacc','start')+L(40,y,860,y);
  reps.forEach(k=>{s+=tri(y,450+k*fs,60,60,k===0?'red':'acc')});return s};
 b+=row(100,'(a) fs = 2.5 fB: copies separated, no overlap',[-2,-1,0,1,2],150);
 b+=row(220,'(b) fs = 1.5 fB: copies overlap, aliasing',[-2,-1,0,1,2],90);
 b+=L(450,102,450,106)+T(450,118,'0','','middle')+T(600,118,'fs','','middle')+T(510,118,'fB','','middle');
 b+=T(450,258,'Spectrum of the samples = original spectrum repeated every fs. Overlap occurs when fs < 2 fB.','','middle');
 return svg(900,275,b)})();
exports.sg_twid=(()=>{let b='';
 const cx=150,cy=120,r=70;
 b+=T(cx,18,'W4 = e^(−j2π/4) = −j on the unit circle','tacc','middle')+circ(cx,cy,r,'')+L(cx-90,cy,cx+90,cy)+L(cx,cy-90,cx,cy+90);
 [[1,0,'W⁰ = 1'],[0,1,'W¹ = −j'],[-1,0,'W² = −1'],[0,-1,'W³ = +j']].forEach(([a,c,t],i)=>{b+=dot(cx+a*r,cy+c*r*(i===1?1:i===3?1:1)*1);});
 b+=T(cx+80,cy-4,'W⁰ = 1','','start')+T(cx+6,cy+90,'W¹ = −j','','start')+T(cx-80,cy-4,'W² = −1','','end')+T(cx+6,cy-78,'W³ = j','','start');
 b+=T(560,40,'4-point DFT of x = {1,2,3,4}','tacc','middle')+T(560,70,'X[k] = Σ x[n] W4^(nk)','','middle')
  +T(560,105,'X[0] = 1+2+3+4 = 10','','middle')+T(560,130,'X[1] = 1 − 2j − 3 + 4j = −2 + 2j','','middle')+T(560,155,'X[2] = 1 − 2 + 3 − 4 = −2','','middle')+T(560,180,'X[3] = 1 + 2j − 3 − 4j = −2 − 2j','','middle')
  +T(560,215,'FFT: N/2·log2 N complex multiplies instead of N²','tred','middle');
 return svg(900,235,b)})();
