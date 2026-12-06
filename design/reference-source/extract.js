const fs=require('fs');const P='/home/claude/handoff/prototypes/';
function grab(src,name){const m=new RegExp('const '+name+' = ').exec(src);if(!m)throw new Error('no '+name);let i=m.index+m[0].length;const o=src[i],c=o==='['?']':'}';let d=0,q=null;let j=i;for(;j<src.length;j++){const ch=src[j];if(q){if(ch==='\\'){j++;continue}if(ch===q)q=null;continue}if(ch==="'"||ch==='"'||ch==='`'){q=ch;continue}if(ch===o)d++;else if(ch===c){d--;if(d===0)break}}return eval('('+src.slice(i,j+1)+')')}
const rd=f=>fs.readFileSync(P+f+'.dc.html','utf8');
const out={};
let s=rd('Desk');out.P=grab(s,'P');
s=rd('Track');out.NAMES=grab(s,'NAMES');out.T=grab(s,'T');
s=rd('Stems');out.N=grab(s,'N');out.S=grab(s,'S');
s=rd('Pads');out.W=grab(s,'W');out.D=grab(s,'D');
s=rd('EventLoop');out.V=grab(s,'V');
s=rd('AgentLoop');out.A=grab(s,'T');
s=rd('Terminal');out.TW=grab(s,'W');
fs.writeFileSync('data.json',JSON.stringify(out));
console.log(Object.keys(out).map(k=>k+':'+(Array.isArray(out[k])?out[k].length:Object.keys(out[k]).length)).join(' '));
