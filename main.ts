import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const er=v=>typeof v=='string'&&v[0]=='#',fin=x=>isFinite(x)?x:'#NUM!';
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=(v,m)=>typeof v=='number'?v:v==null?0:er(v)?v:typeof v=='boolean'?v?1:0:(m=NT.exec(v))?+m[1]/(m[2]?100:1):'#VALUE!';
const tx=v=>typeof v=='string'?v:v==null?'':er(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tb=(v,u)=>typeof v=='boolean'?v:er(v)?v:v==null?false:typeof v=='number'?v!=0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:'#VALUE!';
const rk=v=>'nsb'.indexOf((typeof v)[0]);
const bl=(v,w)=>v==null?[0,'',false][rk(w)]:v;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const EP=-2209161600000;
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([^\W\d][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cv=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){const ts=[];let m;TK.lastIndex=0;let i=0;const rf=[];
const pk=m=>{if(m[1])return[0,+m[1]];if(m[2])return[0,m[2].slice(1,-1).replaceAll('""','"')];if(m[3]){const s=m[3].replaceAll('$','').split(':'),p=cv(s[0]),q=cv(s[1]||s[0]);const n=s.length==1?[1,p[0],p[1],p[0],p[1]]:[2,Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];rf.push(n);return n}if(m[4])return[5,m[4].toUpperCase()];return m[5]};
while(TK.lastIndex<src.length&&(m=TK.exec(src)))ts.push(pk(m));
const op=v=>ts[i]==v;const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]))a=[6,ts[i++],a,nx()];return a};
const prim=()=>{const t=ts[i++];if(typeof t=='string'){const e=cmp();i++;return e}if(t[0]==5){const w=t[1];if(op('(')){i++;const a=[];for(;!op(')');){a.push(cmp());if(op(','))i++}i++;return[5,w,a]}return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[5,w,[]]}return t};
const un=()=>{let a=op('-')||op('+')?[3,ts[i++],un()]:prim();while(op('%')){i++;a=[6,'/',a,[0,100]]}return a};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'=<>><=>=');
const t=cmp();t.r=rf;return t}
const bn=(op,a,b)=>{if(op=='&'){const s=tx(a);if(er(s))return s;const t=tx(b);return er(t)?t:s+t}if('=<>'.includes(op[0])){if(er(a))return a;if(er(b))return b;const o=ord(a,b);return{'>':o>0,'<':o<0,'=':o==0,'<>':o!=0,'<=':o<=0,'>=':o>=0}[op]}const x=tn(a);if(er(x))return x;const y=tn(b);if(er(y))return y;if(op=='^'){if(x==0&&y==0)return'#NUM!';if(x==0&&y<0)return'#DIV/0!';const p=x**y;return p!=p?'#NUM!':fin(p)}return op=='/'?y==0?'#DIV/0!':fin(x/y):fin(op=='+'?x+y:op=='-'?x-y:x*y)};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||er(x)||typeof x!=typeof v)continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
function wb(text){const M=[],fk=[];
for(const line of text.split('\n'))if(line){const[ref,s]=line.split('\t'),c=ref.charCodeAt()-64,r=+ref.slice(1),x={c,r,t:ref};if(s[0]=='='){x.a=parse(s.slice(1));fk.push(r*32+c)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M[r*32+c]=x}
const C=new Set();
for(const k of fk){const sn=new Set([k]),w=[k];let b=0;while(w.length&&!b){const u=w.pop();for(const n of M[u].a.r)for(const gk of fk){const g=M[gk];if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]){if(gk==k){b=1;break}if(!sn.has(gk)){sn.add(gk);w.push(gk)}}}}if(b)C.add(k)}
const gv=(c,r)=>{const k=r*32+c,x=M[k];if(!x||!x.a)return x?x.v:null;if(C.has(k))return'#CIRC!';if(x.v==null)x.v=ev(x.a)??0;return x.v};
const rc=n=>n[0]>0&&n[0]<3?n.slice(1):null;
const cl=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
const wn=a=>{const v=tn(ev(a));return er(v)?v:Math.trunc(v)};
const ag=(a,f)=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cl(q)){if(er(v))return v;typeof v=='number'&&o.push(v)}}else{const v=tn(ev(n));if(er(v))return v;o.push(v)}}return f(o)};
const sd=(a,l)=>{const t=tx(ev(a[0]));if(er(t))return t;const n=a.length==2?wn(a[1]):1;if(er(n))return n;if(n<0)return'#VALUE!';return l?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{let n=tn(ev(a[0]));if(er(n))return n;n=Math.floor(n);if(n<61||n>2958465)return'#NUM!';const t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const F={SUM:a=>ag(a,x=>fin(x.reduce((s,y)=>s+y,0))),AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):'#DIV/0!'),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cl(q))typeof v=='number'&&n++}else{const v=ev(x);if(v!=null&&(rk(v)!=1||NT.exec(v)))n++}}return n},
IF:a=>{const d=tb(ev(a[0]));if(er(d))return d;return d?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);if(er(v))return v;if(v==null)return'#N/A';const q=rc(a[1]);if(!q)return'#VALUE!';const c=wn(a[2]);if(er(c))return c;const p=a.length==4?tb(ev(a[3])):true;if(er(p))return p;if(c<1)return'#VALUE!';if(c>q[2]-q[0]+1)return'#REF!';const k=lk(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?'#N/A':gv(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rc(a[0]);if(!q)return'#VALUE!';let r=wn(a[1]);if(er(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(er(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return'#VALUE!';if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return'#REF!';return gv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(er(v))return v;if(v==null)return'#N/A';const q=rc(a[1]);if(!q)return'#VALUE!';let t=1;if(a.length==3){t=wn(a[2]);if(er(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return'#N/A';const k=lk(v,cl(q),t);return k<0?'#N/A':k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cl(q):[ev(x)]){const t=tx(v);if(er(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=tx(ev(a[0]));return er(t)?t:t.length},
DATE:a=>{const p=[];for(const x of a){const n=wn(x);if(er(n))return n;p.push(n)}const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return!isFinite(s)||s<61||s>2958465?'#NUM!':s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>{const k=n[0];if(k<3)return k==2?'#VALUE!':k?gv(n[1],n[2]):n[1];if(k==5){const f=F[n[1]];return f?f(n[2]):'#NAME?'}if(k==3){const v=ev(n[2]),x=tn(v);return n[1]=='+'?v:er(x)?x:x==0?0:-x}return bn(n[1],ev(n[2]),ev(n[3]))};
const fm=v=>er(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0);
return fk.map(k=>M[k].t+'\t'+fm(gv(M[k].c,M[k].r))+'\n').join('')}
for(const id of b(I)){a(O+'/'+id,{recursive:true});let o;try{o=wb(c(I+'/'+id+'/workbook.txt','utf8'))}catch{o=''}d(O+'/'+id+'/values.txt',o)}
