const path=require('path'),fs=require('fs');
const { chromium } = require('/home/user/BEVIP-OWNER-EYES/node_modules/playwright');
const REPO='/home/user/BEVIP-OWNER-EYES', PUB=path.join(REPO,'public');
const MIME={'.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.ttf':'font/ttf','.wasm':'application/wasm','.ifc':'text/plain','.dwg':'application/octet-stream','.dxf':'text/plain'};
const CHROME=process.env.CHROME_PATH||require('fs').readdirSync('/opt/pw-browsers').filter(d=>/^chromium-\d+/.test(d)).map(d=>['/opt/pw-browsers/'+d+'/real/chrome-linux64/chrome','/opt/pw-browsers/'+d+'/chrome-linux64/chrome','/opt/pw-browsers/'+d+'/chrome-linux/chrome'].find(p=>require('fs').existsSync(p))).filter(Boolean)[0];
(async()=>{
  const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
  const page=await b.newPage({viewport:{width:1280,height:800}});
  const errs=[]; page.on('pageerror',e=>errs.push('PAGEERR '+e.message)); page.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text());});
  await page.route('**/*',route=>{ let p=new URL(route.request().url()).pathname; if(p==='/'||p==='')p='/index.html';
    const base=p.startsWith('/shared/')?REPO:PUB; const file=path.join(base,p);
    if(fs.existsSync(file)&&fs.statSync(file).isFile()){ let body=fs.readFileSync(file);
      if(p==='/index.html') body=body.toString().replace('<body>','<body>\n<script>window.DEMO_MODE=true;sessionStorage.clear();localStorage.clear();localStorage.setItem("bassir-lang","ar");</script>');
      return route.fulfill({status:200,headers:{'content-type':MIME[path.extname(file).toLowerCase()]||'application/octet-stream'},body});}
    return route.fulfill({status:404,body:'nf'}); });
  await page.goto('http://bassir.test/',{waitUntil:'networkidle'});
  // login (demo) to ensure all scripts ran
  await page.waitForTimeout(300);
  const result = await page.evaluate(async () => {
    try {
      // 1) convert DWG -> DXF in-browser via vendored LibreDWG WASM
      const dxf = await window.DwgViewer.urlToDxf('/vendor/sample/sample-plan.dwg');
      // 2) parse with existing DXF viewer
      const model = window.DxfViewer.parse(dxf);
      // 3) render faint + bright zones to a canvas
      const cv = document.createElement('canvas'); cv.width=800; cv.height=500;
      window.DxfViewer.drawModelProgress(cv, model, [
        {left:0.05,top:0.08,width:0.42,height:0.38,progress:100},  // bright zone
        {left:0.52,top:0.08,width:0.42,height:0.38,progress:0}      // stays shadow
      ]);
      // sample pixels: bright zone should have more non-background green pixels than the shadow zone
      const ctx=cv.getContext('2d');
      function litCount(x,y,w,h){ const d=ctx.getImageData(x,y,w,h).data; let n=0; for(let i=0;i<d.length;i+=4){ if(d[i+1]>120 && d[i+1]>d[i]+20) n++; } return n; }
      const bright=litCount(60,60,260,150), shadow=litCount(460,60,260,150);
      return { dxfLen: dxf.length, entities: model.entities.length, layers: Object.keys(model.layers).length, brightPx: bright, shadowPx: shadow };
    } catch(e){ return { error: e.message, stack: (e.stack||'').slice(0,300) }; }
  });
  console.log('RESULT', JSON.stringify(result,null,1));
  if(errs.length) console.log('JS errors:', errs.slice(0,5).join(' | '));
  await b.close();
  process.exit(result && !result.error && result.entities>0 && result.brightPx>result.shadowPx ? 0 : 1);
})().catch(e=>{console.error('HARNESS FAIL',e);process.exit(1);});
