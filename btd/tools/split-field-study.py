"""Split a shipped Field Study page into the shared engine template and one course folder.

Usage: python3 tools/split-field-study.py <page.html> <engine page.html out> <course slots dir> <course words json>
Used once for Hermes (ticket 01). The rebuild guard proves the split is lossless."""
import re, sys, json, pathlib
SRC=pathlib.Path(sys.argv[1]); ENG=pathlib.Path(sys.argv[2]); CRS=pathlib.Path(sys.argv[3]); KWF=sys.argv[4]
t=SRC.read_text()
KW=re.compile('(?i)'+'|'.join(json.load(open(KWF))))
def scan(a,b):
    """Tokenize JS in t[a:b]: return strings [(s,e)], spans [(s,e,kind)] kind in '[','{obj','{blk','(' ; regexes."""
    strs=[];spans=[];stack=[];j=a;last=''  # last significant char
    def tmpl(j):  # j at backtick, returns end; handles ${ } recursively via scan of expression
        q=j+1
        while t[q]!='`':
            if t[q]=='\\': q+=2; continue
            if t.startswith('${',q):
                d=1;q+=2
                while d:
                    c=t[q]
                    if c in '\'"': q=strend(q); continue
                    if c=='`': q=tmpl(q); continue
                    if c=='{': d+=1
                    elif c=='}': d-=1
                    q+=1
                continue
            q+=1
        return q+1
    def strend(j):
        c=t[j];q=j+1
        while t[q]!=c: q+= 2 if t[q]=='\\' else 1
        return q+1
    while j<b:
        c=t[j]
        if c in ' \t\r\n': j+=1; continue
        if c=='/' and t[j+1]=='/': j=t.index('\n',j); continue
        if c=='/' and t[j+1]=='*': j=t.index('*/',j)+2; continue
        if c=='/' and (last in '(,=:[!&|?;{}+' or last=='' or re.search(r'(return|typeof)$',t[a:j].rstrip())):
            q=j+1;cls=False
            while True:
                if t[q]=='\\': q+=2; continue
                if t[q]=='[': cls=True
                elif t[q]==']': cls=False
                elif t[q]=='/' and not cls: break
                q+=1
            q+=1
            while t[q].isalpha(): q+=1
            strs.append((j,q,'re')); j=q; last='x'; continue
        if c in '\'"': e=strend(j); strs.append((j,e,'s')); j=e; last='x'; continue
        if c=='`': e=tmpl(j); strs.append((j,e,'t')); j=e; last='x'; continue
        if c in '[({':
            kind=c
            if c=='{': kind='{obj' if (last in '(,=:[?' or last=='' or re.search(r'return$',t[a:j].rstrip())) else '{blk'
            stack.append((j,kind)); last=c; j+=1; continue
        if c in '])}':
            s,kind=stack.pop(); spans.append((s,j+1,kind)); last=')' if c==')' else ']' ; j+=1; continue
        last=c; j+=1
    return strs,spans
def pure(s,e):
    body=t[s:e]
    return '=>' not in body and 'function' not in body and '${' not in body
regions=[];names={}
def add(a,b,name,ext):
    for (x,y,_,_) in regions:
        if a<y and x<b:
            if x<=a and b<=y: return
            raise SystemExit(f'overlap {name} {a}-{b} with {_} {x}-{y}')
    # drop regions inside the new one
    regions[:]=[r for r in regions if not (a<=r[0] and r[1]<=b)]
    n=names.get(name,0); names[name]=n+1
    if n: name=f'{name}-{n+1}'
    regions.append((a,b,name,ext))
scripts=[(m.start(2),m.end(2),i) for i,m in enumerate(re.finditer(r'(<script[^>]*>)(.*?)(</script>)',t,re.S))]
for a,b,si in scripts:
    strs,spans=scan(a,b)
    data=[(s,e) for s,e,k in spans if k in ('[','{obj') and pure(s,e)]
    # declarations of data literals
    for m in re.finditer(r'(?:\b(?:const|let|var)\s+|window\.)([A-Za-z_$][\w$]*)\s*=\s*(?=[\[\{\'"`])',t[a:b]):
        st=a+m.end(); cand=[(s,e) for s,e in data if s==st] or [(s,e,) for s,e,k in strs if s==st]
        if not cand: continue
        s,e=cand[0][:2]
        if KW.search(t[s:e]) or (e-s>300 and t[s] in '[{'): add(s,e,f'{si:02d}-{m.group(1)}','js')
    # strings with course words: lift to the outermost pure data literal around them
    for s,e,k in strs:
        if not KW.search(t[s:e]): continue
        if any(x<=s and e<=y for x,y,_,_ in regions): continue
        outer=[(x,y) for x,y in data if x<s and e<=y]
        if outer:
            x,y=min(outer)  # outermost = smallest start
            add(x,y,f'{si:02d}-data','js')
        else:
            add(s,e,f'{si:02d}-text','js')
m=re.search(r'<title>(.*?)</title>',t); add(m.start(1),m.end(1),'title','txt')
body0=t.index('<body>')
for m in re.finditer(r'<(header|section)\b[^>]*>.*?</\1>',t[body0:scripts[0][0]],re.S):
    if KW.search(m.group(0)): add(body0+m.start(),body0+m.end(),'html-'+(re.search(r'id="([^"]+)"',m.group(0)) or re.search(r'class="([\w-]+)',m.group(0))).group(1),'html')
for m in re.finditer(r'</script>(.*?)<script',t,re.S):
    if KW.search(m.group(1)): add(m.start(1),m.end(1),'html-between','html')
regions.sort()
eng=[];pos=0;small={}
CRS.mkdir(parents=True,exist_ok=True)
for a,b,name,ext in regions:
    eng.append(t[pos:a]); eng.append('{{slot:%s}}'%name); pos=b
    piece=t[a:b]
    if len(piece)>=1500: (CRS/f'{name}.{ext}').write_text(piece)
    else: small[name]=piece
eng.append(t[pos:])
(CRS/'strings.json').write_text(json.dumps(small,ensure_ascii=False,indent=1)+'\n')
e=''.join(eng)
ENG.parent.mkdir(parents=True,exist_ok=True); ENG.write_text(e)
print(len(regions),'slots,',len(small),'small; engine',len(e),'bytes')
for m in KW.finditer(e): print('LEFT',repr(e[max(0,m.start()-70):m.end()+40]))
