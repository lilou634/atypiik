const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [hash,dir]=process.argv.slice(2);fs.mkdirSync(dir,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080}});
await p.goto('file://'+__dirname+'/anim.html#'+hash);await p.evaluate(()=>window.ready);
const fps=25,D=26;for(let i=0;i<fps*D;i++){await p.evaluate(t=>render(t),(i/fps+2.2)%D);await p.screenshot({path:`${dir}/f${String(i).padStart(4,'0')}.png`})}
await b.close()})();
