import fs from 'node:fs';
import path from 'node:path';

// The HTML and its dependencies live under Remotion's own static base. Keep
// imports relative so even a randomized public URL prefix works on Windows.
function copyTree(src,dest,root){
  fs.mkdirSync(dest,{recursive:true});
  for(const item of fs.readdirSync(src,{withFileTypes:true})){
    const from=path.join(src,item.name),to=path.join(dest,item.name);
    if(item.isDirectory()){copyTree(from,to,root);continue}
    if(!item.isFile())throw Error('Unexpected link in template: '+from);
    if(!/\.(html|m?js|css)$/i.test(item.name)){fs.copyFileSync(from,to);continue}
    const back=path.relative(dest,root).split(path.sep).join('/')||'.';
    const text=fs.readFileSync(from,'utf8')
      .replace(/(["'`(])\/core\/runtime\//g,'$1'+back+'/core/runtime/')
      .replace(/(["'`(])\/node_modules\/three\//g,'$1'+back+'/three/');
    fs.writeFileSync(to,text);
  }
}

function watchErrors(){
  window.__pocketLoaded=true;
  addEventListener('error',e=>{
    const file=e.target?.src||e.target?.href||e.filename||'';
    window.__pocketError=(e.message||'Failed to load a template resource')+' '+file;
  },true);
  addEventListener('unhandledrejection',e=>{window.__pocketError=String(e.reason)});
}

export function prepareStage(plan){
  const publicDir=path.resolve('public');
  fs.mkdirSync(publicDir,{recursive:true});
  const root=fs.mkdtempSync(path.join(publicDir,'pocketjp-stage-'));
  const close=()=>fs.rmSync(root,{recursive:true,force:true,maxRetries:3});
  try{
    const demo=path.join(root,'styles',plan.style,'demo');
    copyTree(plan.scene,demo,root);
    copyTree(path.join(plan.base,'core/runtime'),path.join(root,'core/runtime'),root);
    for(const dir of ['build','examples/jsm']){
      fs.cpSync(path.join(plan.three,dir),path.join(root,'three',dir),{recursive:true});
    }
    // A named asset avoids index-page routing in the host application.
    const entry=path.join(demo,'pocket-stage.html');
    fs.renameSync(path.join(demo,'index.html'),entry);
    const html=fs.readFileSync(entry,'utf8');
    const first=html.search(/<script\b/i);
    if(first<0)throw Error('No script in '+plan.style);
    const watch='<script>('+watchErrors.toString()+')();</script>';
    fs.writeFileSync(entry,html.slice(0,first)+watch+html.slice(first));
    return {file:path.relative(publicDir,entry).split(path.sep).join('/'),close};
  }catch(e){close();throw e}
}
