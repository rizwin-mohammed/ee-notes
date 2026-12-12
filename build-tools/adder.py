# add a fold-out derivation before every :::result that has none.
# input file: blocks "@@ <chapter> <n>" (n = n-th undrived result, 1-based) followed by the body
import sys,re,glob
want={}
for blk in open(sys.argv[1]).read().split('\n@@ ')[1:] if False else re.split(r'^@@ ',open(sys.argv[1]).read(),flags=re.M)[1:]:
    h,body=blk.split('\n',1);c,n,*t=h.split(' ',2);want[(c,int(n))]=((t[0] if t else ''),body.strip())
for f in glob.glob('src/*.md'):
    c=f[4:-3];L=open(f).read().split('\n');out=[];have=False;n=0
    for l in L:
        if l.startswith('#'):have=False
        if l.startswith(':::derive'):have=True
        if l.startswith(':::result'):
            if not have:
                n+=1
                if (c,n) in want:
                    t,b=want.pop((c,n));out+=[f':::derive {t}'.rstrip(),b,':::','']
            have=False
        out.append(l)
    open(f,'w').write('\n'.join(out))
print('unused',list(want))
