import fs from 'node:fs';
import path from 'node:path';
import {createServer} from 'node:http';
import {randomUUID} from 'node:crypto';

// Inserted into the HTML response only. Each request targets an absolute time so
// Remotion can seek in any order, including across concurrent renderer tabs.
export function bridge(){
  let error;
  addEventListener('error',e=>{error=e.message||'Template failed to load'});
  addEventListener('unhandledrejection',e=>{error=String(e.reason)});
  addEventListener('message',async event=>{
    const m=event.data;
    if(event.source!==parent||m?.type!=='pocket-seek'||!Number.isFinite(m.time))return;
    const reply=detail=>parent.postMessage({type:'pocket-result',id:m.id,...detail},event.origin);
    try{
      if(error)throw Error(error);
      if(!window.READY||typeof window.seekTo!=='function')return;
      await document.fonts.ready;
      await window.seekTo(m.time);
      await document.fonts.ready;
      reply({ok:true});
    }catch(e){reply({error:String(e)})}
  });
}
const types={
  '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8',
  '.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg',
  '.webp':'image/webp','.svg':'image/svg+xml','.avif':'image/avif','.glb':'model/gltf-binary','.gltf':'model/gltf+json',
  '.wasm':'application/wasm','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.otf':'font/otf'
};
export async function serve(plan){
  const token=randomUUID();
  const entry='/styles/'+plan.style+'/demo/';
  const mounts=[
    [entry,plan.scene],['/core/runtime/',path.join(plan.base,'core/runtime')],
    ['/node_modules/three/',plan.three],['/styles/'+plan.style+'/',path.join(plan.base,'styles',plan.style)]
  ];
  const server=createServer((req,res)=>{
    const missing=()=>{res.writeHead(404);res.end()};
    try{
      if(req.method!=='GET'||req.headers.host!=='127.0.0.1:'+server.address().port)return missing();
      const url=new URL(req.url,'http://127.0.0.1'),p=decodeURIComponent(url.pathname);
      const mount=mounts.find(([prefix])=>p.startsWith(prefix));
      if(!mount)return missing();
      const [prefix,dir]=mount,tail=p.slice(prefix.length);
      if(tail.includes('\\')||tail.includes(':')||tail.split('/').some(x=>x.startsWith('.')))return missing();
      const root=fs.realpathSync(dir),file=fs.realpathSync(path.join(root,tail));
      if(!file.startsWith(root+path.sep)||!fs.statSync(file).isFile())return missing();
      const ext=path.extname(file).toLowerCase();
      res.setHeader('Content-Type',types[ext]||'application/octet-stream');
      res.setHeader('Cache-Control','no-store');
      if(ext==='.html'){
        if(p!==entry+'index.html'||url.searchParams.get('key')!==token)return missing();
        const inject='<script>('+bridge.toString()+')();</script>';
        const html=fs.readFileSync(file,'utf8');
        const first=html.search(/<script\b/i);
        if(first<0)throw Error('No script in template');
        res.end(html.slice(0,first)+inject+html.slice(first));return;
      }
      fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
    }catch{missing()}
  });
  await new Promise((ok,fail)=>{server.once('error',fail);server.listen(0,'127.0.0.1',ok)});
  return {
    url:'http://127.0.0.1:'+server.address().port+entry+'index.html?key='+token+'&capture=1&hud=0',
    close:()=>{server.close();server.closeAllConnections?.()}
  };
}
