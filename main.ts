import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const pre=new Uint8Array(37*71),suf=new Uint8Array(37*71),emp=new Int32Array(71),mark=new Int32Array(71);
const rb=new Int8Array(70),ro=new Int8Array(70),cb=new Int8Array(70),co=new Int8Array(70);
const fw=new Float64Array(37*71),bw=new Float64Array(37*71),pp=new Float64Array(71),qq=new Float64Array(71),df=new Float64Array(71);
function sl(l,c,o){const L=l.length,k=c.length,W=L+1;
pre.fill(0,0,(k+1)*W);suf.fill(0,0,(k+1)*W);emp[0]=0;
for(let i=0;i<L;i++)emp[i+1]=emp[i]+(l[i]===2?1:0);
const ne=(a,b)=>emp[b]-emp[a]===0;let ok=1;
for(let i=0;i<=L;i++){pre[i]=ok;if(i<L&&l[i]===1)ok=0;}
for(let j=1;j<=k;j++){const n=c[j-1];
for(let i=1;i<=L;i++){let v=0;
if(pre[j*W+i-1]&&l[i-1]!==1)v=1;
else{const s=i-n;if(s>=0&&ne(s,i)){if(j===1)v=pre[s];else if(s>=1&&l[s-1]!==1)v=pre[(j-1)*W+s-1];}}
pre[j*W+i]=v;}}
if(!pre[k*W+L])return 0;ok=1;
for(let i=L;i>=0;i--){suf[k*W+i]=ok;if(i>0&&l[i-1]===1)ok=0;}
for(let j=k-1;j>=0;j--){const n=c[j];
for(let i=L-1;i>=0;i--){let v=0;
if(l[i]!==1&&suf[j*W+i+1])v=1;
else{const e=i+n;if(e<=L&&ne(i,e)){if(j===k-1)v=suf[k*W+e];else if(e<L&&l[e]!==1)v=suf[(j+1)*W+e+1];}}
suf[j*W+i]=v;}}
for(let i=0;i<=L;i++)mark[i]=0;
for(let j=0;j<k;j++){const n=c[j];
for(let s=0;s+n<=L;s++){if(!ne(s,s+n))continue;
const q=j===0?(s===0?1:pre[s]):(s>=1&&l[s-1]!==1?pre[j*W+s-1]:0);if(!q)continue;
const e=s+n,r=j===k-1?(e===L?1:suf[k*W+e]):(e<L&&l[e]!==1?suf[(j+1)*W+e+1]:0);
if(r){mark[s]++;mark[e]--;}}}
let run=0;
for(let x=0;x<L;x++){run+=mark[x];
if(l[x]!==0){o[x]=l[x];continue;}
let ce=0;for(let j=0;j<=k;j++)if(pre[j*W+x]&&suf[j*W+x+1]){ce=1;break;}
const cf=run>0;if(!ce&&!cf)return 0;o[x]=ce&&cf?0:cf?1:2;}
return 1;}
function lok(l,c){let j=0,r=0;
for(let i=0;i<=l.length;i++){const f=i<l.length&&l[i]===1;
if(f)r++;else if(r>0){if(j>=c.length||c[j]!==r)return false;j++;r=0;}}
return j===c.length;}
function ls(p,g,b,sr,sc){const W=p.w,H=p.h,rd=new Uint8Array(H),cd=new Uint8Array(W);
if(sr<0)rd.fill(1);else rd[sr]=1;if(sc<0)cd.fill(1);else cd[sc]=1;
for(let m=true;m;){m=false;
for(let y=0;y<H;y++){if(!rd[y])continue;rd[y]=0;let un=0;
for(let x=0;x<W;x++){rb[x]=g[y*W+x];if(!rb[x])un++;}
if(!un){if(!lok(rb.subarray(0,W),p.rows[y]))return-1;continue;}
if(++b.n>b.lim)return 0;
if(!sl(rb.subarray(0,W),p.rows[y],ro.subarray(0,W)))return-1;
for(let x=0;x<W;x++)if(ro[x]!==rb[x]){g[y*W+x]=ro[x];cd[x]=1;m=true;}}
for(let x=0;x<W;x++){if(!cd[x])continue;cd[x]=0;let un=0;
for(let y=0;y<H;y++){cb[y]=g[y*W+x];if(!cb[y])un++;}
if(!un){if(!lok(cb.subarray(0,H),p.cols[x]))return-1;continue;}
if(++b.n>b.lim)return 0;
if(!sl(cb.subarray(0,H),p.cols[x],co.subarray(0,H)))return-1;
for(let y=0;y<H;y++)if(co[y]!==cb[y]){g[y*W+x]=co[y];rd[y]=1;m=true;}}}
for(let i=0;i<g.length;i++)if(!g[i])return 0;
for(let y=0;y<H;y++){for(let x=0;x<W;x++)rb[x]=g[y*W+x];if(!lok(rb.subarray(0,W),p.rows[y]))return-1;}
for(let x=0;x<W;x++){for(let y=0;y<H;y++)cb[y]=g[y*W+x];if(!lok(cb.subarray(0,H),p.cols[x]))return-1;}
return 1;}
function lp(p,c,o){const L=p.length,k=c.length,W=L+1;
fw.fill(0,0,(k+1)*W);bw.fill(0,0,(k+1)*W);pp[0]=1;qq[0]=1;
for(let i=0;i<L;i++){pp[i+1]=pp[i]*p[i];qq[i+1]=qq[i]*(1-p[i]);}
for(let i=0;i<=L;i++)fw[i]=qq[i];
for(let j=1;j<=k;j++){const n=c[j-1];
for(let i=1;i<=L;i++){let v=fw[j*W+i-1]*(1-p[i-1]);const s=i-n;
if(s>=0){const b=pp[i]/pp[s];
if(j===1)v+=fw[s]*b;else if(s>=1)v+=fw[(j-1)*W+s-1]*(1-p[s-1])*b;}
fw[j*W+i]=v;}}
const Z=fw[k*W+L];if(!(Z>0))return 0;
for(let i=0;i<=L;i++)bw[k*W+i]=qq[L]/qq[i];
for(let j=k-1;j>=0;j--){const n=c[j];
for(let i=L-1;i>=0;i--){let v=bw[j*W+i+1]*(1-p[i]);const e=i+n;
if(e<=L){const b=pp[e]/pp[i];
if(j===k-1)v+=b*bw[k*W+e];else if(e<L)v+=b*(1-p[e])*bw[(j+1)*W+e+1];}
bw[j*W+i]=v;}}
for(let i=0;i<=L;i++)df[i]=0;
for(let j=0;j<k;j++){const n=c[j];
for(let s=0;s+n<=L;s++){const e=s+n;
const l=j===0?fw[s]:(s>=1?fw[j*W+s-1]*(1-p[s-1]):0);if(!l)continue;
const r=j===k-1?bw[k*W+e]:(e<L?bw[(j+1)*W+e+1]*(1-p[e]):0);if(!r)continue;
const w=l*(pp[e]/pp[s])*r;df[s]+=w;df[e]-=w;}}
let run=0;for(let x=0;x<L;x++){run+=df[x];o[x]=run/Z;}
return 1;}
function bp(p,g,t){const W=p.w,H=p.h,N=W*H,R=new Float64Array(N).fill(.5),C=new Float64Array(N).fill(.5),B=new Float64Array(N);
const pr=new Float64Array(Math.max(W,H)),mg=new Float64Array(Math.max(W,H));
const cl=v=>Math.min(.98,Math.max(.02,v));
for(let it=0;it<t;it++){
for(let y=0;y<H;y++){
for(let x=0;x<W;x++){const v=g[y*W+x];pr[x]=v===1?.999:v===2?.001:cl(C[y*W+x]);}
if(!lp(pr.subarray(0,W),p.rows[y],mg.subarray(0,W)))return null;
for(let x=0;x<W;x++){const c=pr[x],m=mg[x],rf=(m/c)/((m/c)+((1-m)/(1-c)));R[y*W+x]=.5*R[y*W+x]+.5*cl(rf);}}
for(let x=0;x<W;x++){
for(let y=0;y<H;y++){const v=g[y*W+x];pr[y]=v===1?.999:v===2?.001:cl(R[y*W+x]);}
if(!lp(pr.subarray(0,H),p.cols[x],mg.subarray(0,H)))return null;
for(let y=0;y<H;y++){const r=pr[y],m=mg[y],cf=(m/r)/((m/r)+((1-m)/(1-r)));C[y*W+x]=.5*C[y*W+x]+.5*cl(cf);}}}
for(let i=0;i<N;i++){const r=R[i],c=C[i],a=r*c,b=(1-r)*(1-c);B[i]=a/(a+b);}
return B;}
function srch(p,g,B,b,sr,sc){b.nodes++;
if(b.nodes>1e5)return 0;
const st=ls(p,g,b,sr,sc);if(st!==0)return st;if(b.n>b.lim)return 0;
let best=-1,bd=1e9;
for(let i=0;i<g.length;i++){if(g[i]!==0)continue;const d=Math.min(B[i],1-B[i]);if(d<bd){bd=d;best=i;}}
if(best<0)return 0;
const W=p.w,first=B[best]>=.5?1:2;
for(const v of[first,3-first]){const h=g.slice();h[best]=v;
const r=srch(p,h,B,b,(best/W)|0,best%W);
if(r===1){g.set(h);return 1;}
if(b.n>b.lim||b.nodes>1e5)return 0;}
return-1;}
function rp(t){const l=t.trim().split('\n'),[w,h]=l[0].split(' ').map(Number);
const cl=s=>s.trim()==='0'?[]:s.trim().split(/\s+/).map(Number);
return{w,h,rows:l.slice(1,1+h).map(cl),cols:l.slice(1+h,1+h+w).map(cl)};}
function gt(p,g){const o=[];
for(let y=0;y<p.h;y++){let r='';for(let x=0;x<p.w;x++)r+=g[y*p.w+x]===1?'#':'.';o.push(r);}
return o.join('\n')+'\n';}
for(const id of readdirSync(I).sort()){const p=rp(readFileSync(I+'/'+id+'/puzzle.txt','utf8'));
const g=new Int8Array(p.w*p.h),b={n:0,lim:4e5,nodes:0};
ls(p,g,b,-1,-1);const B=bp(p,g,60);if(B)srch(p,g,B,b,-1,-1);
mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/solution.txt',gt(p,g));}
