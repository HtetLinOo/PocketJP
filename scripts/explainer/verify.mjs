// No browser, frame capture, generated preview, or Git downloads.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {runInNewContext} from 'node:vm';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {catalog,newTemplate,vendor,exists,plan} from './catalog.mjs';
import {serve,bridge} from './server.mjs';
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
      const server=await serve(ctx);
      try{
        const response=await fetch(server.url);
        assert.equal(response.status,200);
        const html=await response.text();
        assert(html.includes('pocket-seek')&&html.includes('ExplainerStage'));
        assert.equal((await fetch(new URL('/package.json',server.url))).status,404);
        for(const url of ['/core/runtime/stage.js','/core/runtime/motion.js','/core/runtime/player.js','/node_modules/three/build/three.module.js','/node_modules/three/build/three.core.js',...Array.from(html.matchAll(/from\s+["'](\/[^"']+)["']/g),m=>m[1])]){
          const mod=await fetch(new URL(url,server.url));assert.equal(mod.status,200,url);await mod.arrayBuffer();
        }
        if(id==='glb-3d-showcase'){
          const model=await fetch(new URL('./assets/orbital-relay.glb',server.url));
          assert.equal(model.status,200);
          const {scene,animations}=await new GLTFLoader().parseAsync(await model.arrayBuffer(),'');
          assert(animations.length&&scene.children.length);
        }
      }finally{server.close()}
      fs.appendFileSync(src,'\n<!-- edited -->');
      assert.notEqual(plan(slug,ep).fingerprint,ctx.fingerprint);
    }
  }
}finally{process.chdir(initial);fs.rmSync(tmp,{recursive:true,force:true})}
const events={},seeks=[],answers=[];
const parent={postMessage:r=>answers.push(r)};
runInNewContext('('+bridge.toString()+')()',{
  document:{fonts:{ready:Promise.resolve()}},parent,addEventListener:(k,fn)=>events[k]=fn,
  window:{READY:true,seekTo:t=>seeks.push(t)}
});
for(const time of [0,2,1.5])await events.message({source:parent,origin:'http://localhost',data:{type:'pocket-seek',id:seeks.length,time}});
assert.deepEqual(seeks,[0,2,1.5]);assert(answers.length===3&&answers.every(m=>m.ok));
console.log('133 IDs / 8 categories, four bundled sources, two aspect configs, local asset URLs, GLB animation, seek handshake and edit detection OK.');
