"""Signale une écriture utilisée (exemple ou corrigé) avant d'avoir été montrée dans une leçon."""
import re, sys, textwrap, html
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent.parent)
ECARTS = []
def codes(t,lang):
    out=[textwrap.dedent(c) for c in re.findall(r'```'+lang+r'\n(.*?)```',t,re.S)]
    out+=[html.unescape(c) for c in re.findall(r'<pre><code>(.*?)</code></pre>',t,re.S)]
    return out
PY={"if":r'^\s*if ',"for":r'^\s*for ',"while":r'^\s*while ',"def":r'^\s*def ',"return":r'\breturn\b',"list []":r'=\s*\[',"dict {}":r'=\s*\{[^}]*:|=\s*\{\}',"set":r'\bset\(',"tuple":r'=\s*\([^()]+,[^()]*\)\s*$',"f-string":r'\bf"',"import":r'^\s*(from \w+ )?import ',"try":r'^\s*try:',"with":r'^\s*with ',"class":r'^\s*class ',"lambda":r'\blambda\b',"compréhension":r'\[[^\[\]]* for \w+ in ',"split":r'\.split\(',"join":r'\.join\(',"append":r'\.append\(',"sorted":r'\bsorted\(',"get":r'\.get\(',"items":r'\.items\(',"range":r'\brange\(',"len":r'\blen\(',"int()":r'\bint\(',"float()":r'\bfloat\(',"input":r'\binput\(',"and/or":r'^\s*(if|while|elif|print)\b.*\b(and|or)\b',"max/min/sum":r'\b(max|min|sum)\(',"enumerate":r'\benumerate\(',"tranche":r'\w\[\w*:-?\w*\]',"+=":r'\+=',"//":r' // ',"%":r'\w % \w',"end=":r'\bend=',"*unpack":r'print\(\*',"strip":r'\.strip\(',"upper/lower":r'\.(upper|lower)\(',"raise":r'\braise\b',"break":r'\bbreak\b',"index neg":r'\[-\d\]',"str()":r'\bstr\('}
JS={"let/const":r'\b(let|const) ',"if":r'\bif \(',"for":r'\bfor \(',"while":r'\bwhile \(',"function":r'\bfunction\b',"fléchée":r'=>',"template":r'`[^`]*\$\{',"array":r'= \[',"objet":r'= \{',"Map":r'new Map',"Set":r'new Set',"map":r'\.map\(',"filter":r'\.filter\(',"reduce":r'\.reduce\(',"push":r'\.push\(',"split":r'\.split\(',"join":r'\.join\(',"sort":r'\.sort\(',"spread":r'\.\.\.',"destructuring":r'(const|let) [\[{]',"ternaire":r' \? [^:]+ : ',"??":r'\?\?',"?.":r'\?\.',"JSON":r'JSON\.',"async":r'\b(async|await)\b',"try":r'\btry \{',"throw":r'\bthrow\b',"class":r'^\s*class ',"Number":r'Number\(',"String()":r'String\(',"Math":r'Math\.',"includes":r'\.includes\(',"slice":r'\.slice\(',"Object.":r'Object\.',"+=":r'\+=',"++":r'\+\+',"regex":r'/\^'}
JAVA={"tableaux":r'\w\[\]',"for":r'\bfor \(',"while":r'\bwhile \(',"static":r'\bstatic\b',"class":r'\bclass \w',"private":r'\bprivate\b',"new":r'\bnew ',"ArrayList":r'ArrayList',"List.of":r'List\.of',"HashMap":r'HashMap',"interface":r'\binterface\b',"extends":r'\bextends\b',"try":r'\btry\b',"throw":r'\bthrow\b',"record":r'\brecord\b',"stream":r'\.stream\(',"->":r'->',"String.join":r'String\.join',"format":r'format\(|printf',"Scanner":r'Scanner',"parseInt":r'parseInt',"equals":r'\.equals\(',"final":r'\bfinal\b',"var":r'\bvar ',"Math":r'Math\.',"StringBuilder":r'StringBuilder',"ternaire":r' \? [^:]+ : ',"+=":r'\+=',"++":r'\+\+',"import":r'^import ',"length":r'\.length\b',"charAt":r'\.charAt',"<T>":r'<(String|Integer)',"this":r'\bthis\.',"Arrays":r'Arrays\.',"Collections":r'Collections\.',"getOrDefault":r'getOrDefault',"split":r'\.split\('}
def analyse(nom,weeks,N,lang,ext,verbose=True):
    lecon={};usage={}
    for i in weeks:
        t=Path(f"docs/semaines/s{i:02d}.md").read_text()
        a=t.find("## 2. Comprendre"); b=t.find("## 3. S'entraîner")
        lecon[i]=codes(t[a:b],lang)
        ex=[p.read_text().split("let position = 0;")[-1] for p in sorted(Path(f"corriges/s{i:02d}").glob(f"*.{ext}"))] if Path(f"corriges/s{i:02d}").exists() else []
        usage[i]=(codes(t[:b],lang),ex)
    for n,r in N.items():
        f=lambda cs: any(re.search(r,c,re.M) for c in cs)
        exp=next((i for i in weeks if f(lecon[i])),None)
        use=next((i for i in weeks if f(usage[i][0]+usage[i][1])),None)
        if use is not None and (exp is None or use<exp):
            ou="corrigé" if f(usage[use][1]) else "exemple"
            ECARTS.append(n)
            print(f"{nom} : {n:14} utilisé s{use:02d} ({ou}), montré en leçon {('s%02d'%exp) if exp else 'JAMAIS'}")
analyse("Python",range(1,11),PY,"python","py")
analyse("JavaScript",range(11,17),JS,"javascript","js")
analyse("Java",[17,18,19,20,21,22,24],JAVA,"java","java")
print(f"ordre des notions : {len(ECARTS)} écart(s)")
sys.exit(1 if ECARTS else 0)
