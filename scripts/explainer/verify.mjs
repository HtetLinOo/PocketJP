// No browser, frame capture, generated preview, or Git downloads.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {catalog,newTemplate,vendor,exists,plan} from './catalog.mjs';
import {prepareStage} from './stage.mjs';
import {seekExplainer} from '../../src/seekExplainer.js';
import {read} from '../common.mjs';

const index=catalog();
const local=index.filter(e=>exists(vendor,e.id));
assert.equal(index.length,133);
assert.equal(new Set(index.map(e=>e.category)).size,8);
assert.equal(local.length,4);
for(const name of ['template-metro','template-3d','template-comedy'])assert(plan(name,read(name)));
assert.equal(plan('demo',read('demo')),null);
const initial=process.cwd(),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'pocket-template-'));
try{
  process.chdir(tmp);
  assert.throws(()=>newTemplate('invalid','../styles/metro-line-growth'),/Unknown template/);
  for(const {id} of local){
    for(const format of ['portrait','landscape']){
      const slug='test-'+id+'-'+format;
      newTemplate(slug,id,format);
      assert.throws(()=>newTemplate(slug,id),/already exists/);
      const ep=read(slug),s=ep.shots[0],ctx=plan(slug,ep);
      const src=path.join(ctx.scene,'index.html');
      assert.equal(ep.format,format);
      assert.equal(s.style,id);
      assert(fs.readFileSync(src).equals(fs.readFileSync(path.join(vendor,'styles',id,'demo/index.html'))));
      const stage=prepareStage(ctx);
      const entry=path.resolve('public',stage.file);
      try{
        const html=fs.readFileSync(entry,'utf8');
        assert(html.includes('__pocketLoaded')&&html.includes('ExplainerStage'));
        assert(!html.includes('pocket-seek'));
        const mapped=JSON.parse(html.match(/<script type="importmap">([\s\S]*?)<\/script>/)[1]).imports;
        const mod=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
        for(const [,url] of mod.matchAll(/from\s+["']([^"']+)["']/g)){
          const local=mapped[url]||url;
          assert(!local.startsWith('/'),local);
          fs.accessSync(path.resolve(path.dirname(entry),local));
        }
        if(id==='satire-punch-explainer')await checkComedy(entry,mod,mapped,format);
        if(id==='glb-3d-showcase'){
          const model=fs.readFileSync(path.resolve(path.dirname(entry),'assets/orbital-relay.glb'));
          const {scene,animations}=await new GLTFLoader().parseAsync(Uint8Array.from(model).buffer,'');
          assert(animations.length&&scene.children.length);
        }
      }finally{stage.close()}
      assert(!fs.existsSync(entry));
      fs.appendFileSync(src,'\n<!-- edited -->');
      assert.notEqual(plan(slug,ep).fingerprint,ctx.fingerprint);
    }
  }
}finally{process.chdir(initial);fs.rmSync(tmp,{recursive:true,force:true})}

// Execute the actual bundled comedy module with no-op drawing methods. Nothing
// can be painted or exported. Exercise stage startup and direct, unordered seeks.
async function checkComedy(entry,mod,mapped,format){
  const nop=()=>{};
  const gradient=()=>({addColorStop:nop});
  const ctx=new Proxy({getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0}),globalAlpha:1,
    createLinearGradient:gradient,createRadialGradient:gradient},{get:(t,k)=>t[k]??nop});
  const element=()=>({style:{},getContext:()=>ctx,appendChild:nop});
  const aspect=format==='portrait'?'9:16':'16:9';
  const doc={URL:pathToFileURL(entry).href,fonts:{ready:Promise.resolve()},createElement:element,body:element(),documentElement:element()};
  const win={document:doc,location:{search:'?capture=1&hud=0&aspect='+aspect},addEventListener:nop};
  const iframe=Object.assign(new EventTarget(),{contentWindow:win});
  globalThis.document=doc;
  globalThis.window=win;
  globalThis.Path2D=class {ellipse(){}roundRect(){}moveTo(){}lineTo(){}closePath(){}};
  try{
    const file=path.join(path.dirname(entry),'test.mjs');
    fs.writeFileSync(file,mod.replace(/from ["']three["']/g,'from "'+mapped.three+'"'));
    await import(pathToFileURL(file).href);
    assert(win.READY&&win.STAGE.captureMode);
    assert.equal(win.STAGE.aspect,aspect);
    for(const time of [0,1/30,2.5,6,1.5,0]){
      await new Promise((resolve,reject)=>seekExplainer(iframe,time,resolve,reject,1000));
      assert.equal(win.STAGE.currentTime,time);
    }
  }finally{delete globalThis.window;delete globalThis.document;delete globalThis.Path2D}
}
const iframe=Object.assign(new EventTarget(),{contentWindow:{document:{URL:'about:blank'}}});
const seek=()=>new Promise((resolve,reject)=>seekExplainer(iframe,0,resolve,reject,100));
const pending=seek();
iframe.contentWindow={document:{URL:'test.html',fonts:{ready:Promise.resolve()}},READY:true,seekTo:()=>{}};
iframe.dispatchEvent(new Event('load'));
await pending;
iframe.contentWindow.__pocketError='module failed';
await assert.rejects(seek(),/module failed/);
iframe.contentWindow={document:{URL:'about:blank'}};
await assert.rejects(seek(),/loading template HTML/);
console.log('4 staged templates, both formats, comedy startup and direct seeks, asset paths, GLB, cleanup, error and timeout checks OK.');
