# insert extra/<id>.md before the practice / past-question / interview part of src/<id>.md
import sys,re,os
for f in sys.argv[1:]:
    p=f'src/{os.path.basename(f)[:-3]}.md';s=open(p).read();x=open(f).read().strip()+'\n\n'
    m=re.search(r'^## (Practice|Previous|Past|Interview)',s,re.M)
    s=s[:m.start()]+x+s[m.start():] if m else s.rstrip()+'\n\n'+x
    open(p,'w').write(s)
