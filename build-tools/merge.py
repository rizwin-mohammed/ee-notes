import sys,re
# insert extra/<id>.md into src/<id>.md before the interview section
import os
for f in sys.argv[1:]:
    cid=os.path.basename(f)[:-3];p=f'src/{cid}.md';s=open(p).read();x=open(f).read()
    k=s.find('## Interview questions')
    s=(s[:k]+x+'\n'+s[k:]) if k>=0 else s+'\n'+x
    open(p,'w').write(s)
