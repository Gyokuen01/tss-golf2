import{readFileSync,readdirSync,writeFileSync,mkdirSync}from'node:fs';
const X=e=>{throw e};
let w=[],j=0,g=new Map();
const RE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const tk=s=>[...s.matchAll(RE)].map(m=>m[0].trim());
const cr=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
function z(c,r){
let x=g.get(r*32+c);
if(!x)return null;
if(x.s==1)return x.m;
if(x.s==2)X(x.m);
if(x.s==3)X('#CIRC!');
x.s=3;
let W=w,J=j;
try{w=tk(x.t);j=0;x.m=U(e(0));x.s=1}catch(y){x.s=2;x.m=y[0]=='#'?y:'#VALUE!'}
w=W;j=J;
if(x.s==2)X(x.m);
return x.m;
}
const R=q=>{let o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){if(g.get(r*32+c)?.s==3)X('#CIRC!');let v;try{v=z(c,r)}catch(e){v={e}}o.push(v)}return o};
function U(v){
if(v&&typeof v=='object'){
if(v.e)X(v.e);
if(v.c1==v.c2&&v.r1==v.r2)return z(v.c1,v.r1);
X('#VALUE!');
}
return v;
}
function N(v){
v=U(v);
if(typeof v=='number')return v;
if(v==null)return 0;
if(typeof v=='boolean')return v?1:0;
let t=v.trim(),p=t.endsWith('%');
if(p)t=t.slice(0,-1);
let n=+t;
if(!t||isNaN(n))X('#VALUE!');
return p?n/100:n;
}
function T(v){
v=U(v);
if(typeof v=='string')return v;
if(v==null)return '';
if(typeof v=='boolean')return v?'TRUE':'FALSE';
return v==0?'0':String(+v.toPrecision(15));
}
function B(v){
v=U(v);
if(typeof v=='boolean')return v;
if(v==null)return false;
if(typeof v=='number')return v!=0;
let s=v.toUpperCase();
return s=='TRUE'?true:s=='FALSE'?false:X('#VALUE!');
}
const Y=(a,b)=>a??(typeof b=='number'?0:typeof b=='string'?'':false);
function C(a,b){
a=U(a);b=U(b);
if(a==null&&b==null)return 0;
a=Y(a,b);b=Y(b,a);
let x='nsb'.indexOf((typeof a)[0]),y='nsb'.indexOf((typeof b)[0]);
if(x!=y)return x-y;
if(x==1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0;
}
const F=x=>isFinite(x)?x:X('#NUM!');
const G=v=>{v=N(v);return v?-v:0};
const P=v=>Math.trunc(N(v));
function op(o,a,b){
if(o=='&')return T(a)+T(b);
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){
let c=C(a,b);
return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];
}
let x=N(a),y=N(b);
if(o=='+')return F(x+y);
if(o=='-')return F(x-y);
if(o=='*')return F(x*y);
if(o=='/'){if(!y)X('#DIV/0!');return F(x/y)}
if(!x)return y?y<0?X('#DIV/0!'):0:X('#NUM!');
let p=x**y;
return isNaN(p)?X('#NUM!'):F(p);
}
function J(a){
let o=[];
for(let t of a){
let v=t();
if(v&&typeof v=='object'){for(let x of R(v)){if(x&&x.e)X(x.e);if(typeof x=='number')o.push(x)}}
else o.push(N(v));
}
return o;
}
function H(a,m){
let x=J(a),s=0;
for(let v of x)s+=v;
return m==1?(x.length?F(s/x.length):X('#DIV/0!')):m==0?F(s):x.length?(m==2?Math.min(...x):Math.max(...x)):0;
}
function O(a){
let n=0;
for(let t of a){
let v;
try{v=t()}catch(e){continue}
if(v&&typeof v=='object'){for(let x of R(v))if(typeof x=='number')n++}
else if(typeof v=='number'||typeof v=='boolean')n++;
else if(typeof v=='string'){try{N(v);n++}catch(e){}}
}
return n;
}
const A=a=>a.flatMap(t=>{let v=t();return v&&typeof v=='object'?R(v):[v]}).map(T).join('');
function K(v,l,t){
let f=-1;
for(let i=0;i<l.length;i++){
let x=l[i];
if(typeof x!=typeof v)continue;
let o=C(x,v);
if(t==0){if(!o)return i}
else if(t==1?o<=0:o>=0)f=i;
else break;
}
return f;
}
const QD=a=>{let q=a();if(!q||typeof q!='object')X('#VALUE!');return q};
function L(a){
let v=U(a[0]());
if(v==null)X('#N/A');
let q=QD(a[1]);
let c=P(a[2]());
let p=a.length>3?B(a[3]()):true;
if(c<1)X('#VALUE!');
if(c>q.c2-q.c1+1)X('#REF!');
let k=K(v,R({...q,c2:q.c1}),p?1:0);
if(k<0)X('#N/A');
return z(q.c1+c-1,q.r1+k);
}
function I(a){
let q=QD(a[0]);
let r=P(a[1]());
let c=1;
if(a.length>2)c=P(a[2]());
else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}
if(r<1||c<1)X('#VALUE!');
if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)X('#REF!');
return z(q.c1+c-1,q.r1+r-1);
}
function M(a){
let v=U(a[0]());
if(v==null)X('#N/A');
let q=QD(a[1]);
let t=1;
if(a.length>2)t=Math.sign(P(a[2]()));
if(q.r1!=q.r2&&q.c1!=q.c2)X('#N/A');
let k=K(v,R(q),t);
return k<0?X('#N/A'):k+1;
}
function Q(a,l){
let t=T(a[0]());
let n=a.length>1?P(a[1]()):1;
if(n<0)X('#VALUE!');
return l?t.slice(0,n):n?t.slice(-n):'';
}
const E0=Date.UTC(1899,11,30);
function E(a){
let y=P(a[0]()),m=P(a[1]()),d=P(a[2]());
if(y<1900||y>9999)X('#NUM!');
let s=(Date.UTC(y,m-1,d)-E0)/864e5;
if(s<61||s>2958465)X('#NUM!');
return s;
}
function Z(a,k){
let n=Math.floor(N(a[0]()));
if(n<61||n>2958465)X('#NUM!');
let d=new Date(E0+n*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
}
const W=a=>{let c=B(a[0]());return U(c?a[1]():a.length>2?a[2]():false)};
const CC={IF:'23',VLOOKUP:'34',INDEX:'23',MATCH:'23',DATE:'33',LEFT:'12',RIGHT:'12',LEN:'11',YEAR:'11',MONTH:'11',DAY:'11'};
const D={SUM:a=>H(a,0),AVERAGE:a=>H(a,1),MIN:a=>H(a,2),MAX:a=>H(a,3),COUNT:O,CONCAT:A,VLOOKUP:L,INDEX:I,MATCH:M,DATE:E,LEFT:a=>Q(a,1),RIGHT:a=>Q(a,0),LEN:a=>T(a[0]()).length,YEAR:a=>Z(a,0),MONTH:a=>Z(a,1),DAY:a=>Z(a,2),IF:W};
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function sp(){
let s=j,d=0;
for(;j<w.length;j++){
let t=w[j];
if(t=='(')d++;
else if(t==')'){if(!d)break;d--}
else if(t==','&&!d)break;
}
return s;
}
function e(p){
let a=0,b=0;
while(w[j]=='-'||w[j]=='+'){if(w[j++]=='-')a++;else b=1}
let l=d();
if(a)l=a%2?G(l):N(l);
else if(b)l=U(l);
while(w[j]=='%'){j++;l=N(l)/100}
for(;;){
let t=w[j];
if(!t)break;
let pr=PR[t];
if(pr===undefined||pr<p)break;
j++;
l=U(l);
l=op(t,l,e(pr+1));
}
return l;
}
function d(){
let t=w[j++];
if(!t)X('#VALUE!');
if(t[0]=='"')return t.slice(1,-1).replaceAll('""','"');
if(t[0]>='0'&&t[0]<='9')return+t;
if(/^\$?[A-Z]\$?\d/.test(t)){
let s=t.replaceAll('$',''),z=s.split(':'),a=cr(z[0]),b=cr(z[1]||z[0]);
return{c1:Math.min(a.c,b.c),r1:Math.min(a.r,b.r),c2:Math.max(a.c,b.c),r2:Math.max(a.r,b.r)};
}
if(t=='('){let v=e(0);j++;return v}
if(w[j]=='('){
j++;
let z=[];
for(;w[j]&&w[j]!=')';){
let s=sp();
z.push(()=>{let o=j;j=s;try{return e(0)}finally{j=o}});
if(w[j]==',')j++;
}
j++;
let c=CC[t];
if(c&&(z.length<+c[0]||z.length>+c[1]))X('#VALUE!');
let h=D[t];
if(!h)X('#NAME?');
return h(z);
}
if(t=='TRUE')return true;
if(t=='FALSE')return false;
X('#NAME?');
}
const fmt=v=>typeof v=='string'?JSON.stringify(v):v==null?'0':typeof v=='boolean'?v?'TRUE':'FALSE':''+(v==0?0:v);
const S=process.env.MAKEFUN_INPUT_DIR??'/input',V=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let id of readdirSync(S).sort()){
let txt=readFileSync(S+'/'+id+'/workbook.txt','utf8');
g=new Map();
for(let line of txt.split('\n')){
if(!line)continue;
let[ref,ct]=line.split('\t');
let x={c:ref.charCodeAt(0)-64,r:+ref.slice(1),k:ref,s:ct[0]=='='?0:1,m:0,t:ct[0]=='='?ct.slice(1):''};
if(x.s)x.m=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
g.set(x.r*32+x.c,x);
}
let out='';
for(let x of g.values()){
if(!x.t)continue;
let v,er=false;
try{v=z(x.c,x.r)}catch(e){v=e;er=true}
out+=x.k+'\t'+(er?v:fmt(v))+'\n';
}
mkdirSync(V+'/'+id,{recursive:true});
writeFileSync(V+'/'+id+'/values.txt',out);
}
