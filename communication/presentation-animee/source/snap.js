const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/anim.html#capture-promo');await p.evaluate(()=>window.ready);
for(const t of [2.5,6.5,10.8,15,19.5,25]){await p.evaluate(t=>render(t),t);await p.screenshot({path:`s${t}.png`})}
console.log(errs);await b.close()})();
