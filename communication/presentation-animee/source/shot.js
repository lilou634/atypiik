const {chromium}=require('playwright');
(async()=>{const [f,out,w,h]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w||1080,height:+h||1080}});
await p.goto('file://'+__dirname+'/'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:out,fullPage:true});await b.close()})();
