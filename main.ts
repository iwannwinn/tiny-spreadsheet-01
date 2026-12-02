import{readdirSync as R,readFileSync as F,mkdirSync as K,writeFileSync as W}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',M=Math;
const X=c=>({e:c}),Y=v=>v&&v.e,V=X('#VALUE!'),D=X('#DIV/0!'),G=X('#REF!'),Z=X('#N/A'),U=X('#NUM!'),N=X('#NAME?'),C=X('#CIRC!');
const L=v=>typeof v==='number',Q=v=>typeof v==='string',S=v=>typeof v==='boolean';
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const EP=Date.UTC(1899,11,30),DY=864e5;
let T=[],J=0,at=new Map(),fo=[],ig=new Set(),vm=new Map(),m;
const e=c=>T[J]&&T[J][0]===3&&T[J][1]===c;
function tk(s){s=s.replaceAll('$','').trim();const o=[];let a=0;for(TR.lastIndex=0;a<s.length;){TR.lastIndex=a;const m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;o.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[1,m[3]]:m[4]?[2,m[4].toUpperCase()]:[3,m[5]]);}return o;}
const tN=v=>L(v)?v:v===null?0:Y(v)?v:S(v)?v?1:0:(m=NR.exec(v))?m[2]==='%'?+m[1]/100:+m[1]:V;
const tT=v=>Q(v)?v:v===null?'':Y(v)?v:S(v)?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const tB=v=>S(v)?v:Y(v)?v:v===null?false:L(v)?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
const kk=v=>'nsb'.indexOf((typeof v)[0]);
const od=(a,b)=>{
let x=kk(a),y=kk(b);
if(a===null){a=[0,'',false][y];x=y;}
if(b===null){b=[0,'',false][x];y=x;}
if(x!==y)return x<y?-1:1;
if(x===1)a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:a>b?1:0;
};
const fn=x=>isFinite(x)?x:U;
const P=v=>Array.isArray(v)?v.length===2?cv(v[0],v[1]):V:v;
function cv(c,r){
const x=at.get(r*32+c);
if(!x||!x.t)return x?x.v:null;
const k=r*32+c;
if(vm.has(k))return vm.get(k);
if(ig.has(k))return C;
ig.add(k);
const sT=T,sJ=J;
T=x.t;J=0;
let v=P(el(1));
T=sT;J=sJ;
ig.delete(k);
if(v===null)v=0;
vm.set(k,v);
return v;
}
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function el(p){
let a=un();
while(T[J]&&T[J][0]===3&&(BP[T[J][1]]||0)>=p){const o=T[J++][1];a=b2(o,a,el(BP[o]+1));}
return a;
}
function un(){
if(e('-')||e('+')){const o=T[J++][1],v=P(un());if(o==='+')return v;const x=tN(v);return Y(x)?x:-x;}
return pc();
}
function pc(){
let a=pr();
while(e('%')){J++;const x=tN(P(a));if(Y(x))return x;a=x/100;}
return a;
}
function pr(){
const x=T[J++];
if(!x)throw 0;
if(x[0]===0)return x[1];
if(x[0]===1){const p=x[1].split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]);return p.length<2?p[0]:[M.min(p[0][0],p[1][0]),M.min(p[0][1],p[1][1]),M.max(p[0][0],p[1][0]),M.max(p[0][1],p[1][1])];}
if(x[0]===2){
if(e('(')){
J++;
const a=[];
while(!e(')')){a.push(el(1));if(e(','))J++;}
J++;
const f=FN[x[1]];
return f===undefined?N:f(a);
}
return x[1]==='TRUE'?true:x[1]==='FALSE'?false:N;
}
if(x[1]==='('){const v=el(1);J++;return v;}
throw 0;
}
function b2(op,a,b){
a=P(a);b=P(b);
if(op==='&'){const s=tT(a);if(Y(s))return s;const t=tT(b);return Y(t)?t:s+t;}
if(!'+-*/^'.includes(op)){
if(Y(a))return a;
if(Y(b))return b;
const o=od(a,b);
return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
}
const x=tN(a);if(Y(x))return x;
const y=tN(b);if(Y(y))return y;
if(op==='/')return y===0?D:fn(x/y);
if(op==='^'){
if(x===0&&y===0)return U;
if(x===0&&y<0)return D;
const p=M.pow(x,y);
return isNaN(p)?U:fn(p);
}
return fn(op==='+'?x+y:op==='-'?x-y:x*y);
}

const rO=n=>Array.isArray(n)?n.length===2?[n[0],n[1],n[0],n[1]]:n:null;
const cO=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const nM=a=>{
const o=[];
for(const g of a){
const q=rO(g);
if(q){for(const v of cO(q)){if(Y(v))return v;if(L(v))o.push(v);}}
else{const v=tN(g);if(Y(v))return v;o.push(v);}
}
return o;
};
const lk=(v,ls,t)=>{
let f=-1;
for(let k=0;k<ls.length;k++){
const x=ls[k];
if(x===null||Y(x)||kk(x)!==kk(v))continue;
const o=od(x,v);
if(t===0){if(o===0)return k;}
else if(t===1?o<=0:o>=0)f=k;
else break;
}
return f;
};
const wn=v=>{const x=tN(P(v));return Y(x)?x:M.trunc(x);};
const H=(f,l,h)=>a=>a.length<l||a.length>h?V:f(a);
const ag=(a,f)=>{const x=nM(a);return Y(x)?x:f(x);};
function sd(a,l){
const t=tT(P(a[0]));if(Y(t))return t;
const n=a.length===2?wn(a[1]):1;if(Y(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n?t.slice(-n):'';
}
function pt(a,k){
let n=tN(P(a[0]));if(Y(n))return n;
n=M.floor(n);
if(!(n>=61&&n<=2958465))return U;
const d=new Date(EP+n*DY);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
}
const FN={
SUM:a=>ag(a,x=>fn(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fn(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:a=>ag(a,x=>x.length?x.reduce((m,v)=>v<m?v:m):0),
MAX:a=>ag(a,x=>x.length?x.reduce((m,v)=>v>m?v:m):0),
COUNT:a=>{
let n=0;
for(const g of a){
const q=rO(g);
if(q){for(const v of cO(q))if(L(v))n++;continue;}
const v=P(g);
if(L(v)||S(v)||(Q(v)&&!Y(tN(v))))n++;
}
return n;
},
IF:H(a=>{
const c=tB(P(a[0]));if(Y(c))return c;
return c?P(a[1]):a.length===3?P(a[2]):false;
},2,3),
VLOOKUP:H(a=>{
const v=P(a[0]);if(Y(v))return v;if(v===null)return Z;
const q=rO(a[1]);if(!q)return V;
const col=wn(a[2]);if(Y(col))return col;
const ap=a.length===4?tB(P(a[3])):true;if(Y(ap))return ap;
if(col<1)return V;
if(col>q[2]-q[0]+1)return G;
const k=FN.MATCH([v,[q[0],q[1],q[0],q[3]],ap?1:0]);
if(Y(k))return k;
return FN.INDEX([q,k,col]);
},3,4),
INDEX:H(a=>{
const q=rO(a[0]);if(!q)return V;
let row=wn(a[1]);if(Y(row))return row;
let col=1;
if(a.length===3){col=wn(a[2]);if(Y(col))return col;}
else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}
if(row<1||col<1)return V;
if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return G;
return cv(q[0]+col-1,q[1]+row-1);
},2,3),
MATCH:H(a=>{
const v=P(a[0]);if(Y(v))return v;if(v===null)return Z;
const q=rO(a[1]);if(!q)return V;
let t=1;
if(a.length===3){t=wn(a[2]);if(Y(t))return t;t=M.sign(t);}
if(q[1]!==q[3]&&q[0]!==q[2])return Z;
const k=lk(v,cO(q),t);
return k<0?Z:k+1;
},2,3),
CONCAT:a=>{
let s='';
for(const g of a){
const q=rO(g);
for(const v of q?cO(q):[P(g)]){const t=tT(v);if(Y(t))return t;s+=t;}
}
return s;
},
LEFT:H(a=>sd(a,1),1,2),
RIGHT:H(a=>sd(a,0),1,2),
LEN:H(a=>{
const t=tT(P(a[0]));return Y(t)?t:t.length;
},1,1),
DATE:H(a=>{
const p=[];
for(const g of a){const x=wn(g);if(Y(x))return x;p.push(x);}
const y=p[0],m=p[1],d=p[2];
if(y<1900||y>9999)return U;
const s=M.round((Date.UTC(y,m-1,d)-EP)/DY);
if(!(s>=61&&s<=2958465))return U;
return s;
},3,3),
YEAR:H(a=>pt(a,0),1,1),
MONTH:H(a=>pt(a,1),1,1),
DAY:H(a=>pt(a,2),1,1),
};
function wb(z){
at=new Map();fo=[];ig=new Set();vm=new Map();
for(const ln of z.split('\n')){
if(!ln)continue;
const[f,t]=ln.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),k=r*32+c;
if(t[0]==='='){at.set(k,{t:tk(t.slice(1)),c,r,f});fo.push(k);}
else{const v=t[0]==="'"?t.slice(1):t==='TRUE'?true:t==='FALSE'?false:t&&+t==t?+t:t;at.set(k,{v,c,r,f});}
}
const fm=v=>Y(v)?v.e:S(v)?(v?'TRUE':'FALSE'):Q(v)?JSON.stringify(v):v===null?'0':String(v);
return fo.map(k=>{const x=at.get(k);return x.f+'\t'+fm(cv(x.c,x.r))+'\n';}).join('');
}
for(const id of R(I).sort()){
K(O+'/'+id,{recursive:true});
W(O+'/'+id+'/values.txt',wb(F(I+'/'+id+'/workbook.txt','utf8')));
}
