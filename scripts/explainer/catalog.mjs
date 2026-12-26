import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {folder} from '../common.mjs';

export const revision='e01d8419b920ccc7f8f8406b6bb21a48ff40942d';
const repository='https://github.com/doorlessai/explainer-video.git';
const root=fileURLToPath(new URL('../../',import.meta.url));
export const vendor=path.join(root,'vendor','explainer-video');
const cache=path.join(root,'.pocketjp-cache',revision);
export const exists=(base,slug)=>fs.existsSync(path.join(base,'styles',slug,'demo','index.html'));
export function catalog(){
  let category='';
  const entries=[];
  for(const line of fs.readFileSync(path.join(vendor,'styles/INDEX.md'),'utf8').split(/\r?\n/)){
    if(line.startsWith('## '))category=line.slice(3).split(' (')[0];
    const row=line.match(/^\|\s*(\d+)\s*\|\s*\[\x60([a-z0-9-]+)\x60\].*?\|\s*\*\*(.*?)\*\*/);
    if(row)entries.push({id:row[2],number:Number(row[1]),title:row[3],category});
  }
  if(new Set(entries.map(e=>e.id)).size!==133)throw Error('Incomplete pinned template index');
  return entries;
}
export function lookup(slug){
  const style=catalog().find(e=>e.id===slug);
  if(!style)throw Error('Unknown template. Use npm run templates to list exact style IDs.');
  return style;
}
export const installed=()=>fs.existsSync(path.join(cache,'.complete'));
export function install(){
  if(installed())return cache;
  fs.mkdirSync(path.dirname(cache),{recursive:true});
  const tmp=fs.mkdtempSync(cache+'-');
  const git=(...args)=>execFileSync('git',['-C',tmp,...args],{stdio:'inherit'});
  try{
    console.log('Downloading the pinned explainer runtime and styles from '+repository);
    git('init','--quiet');
    git('remote','add','origin',repository);
    git('fetch','--depth=1','--filter=blob:none','origin',revision);
    git('checkout',revision,'--','core/runtime','styles','LICENSE');
    for(const {id} of catalog()){
      if(!exists(tmp,id))throw Error('Missing source for '+id);
      fs.accessSync(path.join(tmp,'styles',id,'style.json'));
    }
    fs.accessSync(path.join(tmp,'core/runtime/stage.js'));
    fs.writeFileSync(path.join(tmp,'.complete'),revision);
    fs.renameSync(tmp,cache);
    return cache;
  }finally{
    if(fs.existsSync(tmp))fs.rmSync(tmp,{recursive:true,force:true});
  }
}
export function baseFor(id){
  lookup(id);
  return exists(vendor,id)?vendor:install();
}
export function newTemplate(slug,style,format='portrait'){
  const dest=folder(slug);
  if(fs.existsSync(dest))throw Error('Episode already exists. Choose a new slug.');
  if(!['landscape','portrait'].includes(format))throw Error('Use portrait or landscape');
  const base=baseFor(style);
  const src=path.join(base,'styles',style);
  const meta=JSON.parse(fs.readFileSync(path.join(src,'style.json'),'utf8'));
  const seconds=Number(meta.duration);
  if(!Number.isFinite(seconds)||seconds<=0)throw Error('Check template duration in '+style+'/style.json');
  const episode={
    title:meta.demoTitleEn||meta.titleEn||style,format,fps:30,voice:null,
    branding:format==='portrait'?{logo:'images/pocketjp-logo.jpg',banner:'images/pocketjp-banner.jpg'}:{},
    shots:[{scene:'explainer',style,frames:Math.round(seconds*30),source:'local',outroFrames:format==='portrait'?90:0}],
    captions:[]
  };
  // Keep the final shot visible under the PocketJP outro, outside the source timeline.
  episode.shots[0].frames+=episode.shots[0].outroFrames;
  fs.mkdirSync('episodes',{recursive:true});
  const tmp=fs.mkdtempSync(path.join('episodes','.template-'));
  try{
    fs.cpSync(path.join(src,'demo'),path.join(tmp,'scene'),{recursive:true});
    for(const name of ['STYLE.md','style.json'])fs.copyFileSync(path.join(src,name),path.join(tmp,name));
    fs.writeFileSync(path.join(tmp,'episode.json'),JSON.stringify(episode,null,2)+'\n');
    fs.writeFileSync(path.join(tmp,'STATUS.md'),'# Template draft\n\nSource [doorlessai/explainer-video · '+style+'](https://github.com/doorlessai/explainer-video/tree/'+revision+'/styles/'+style+'). See [MIT license](../../vendor/explainer-video/LICENSE).\n\nEdit scene/index.html, verify any sample data and replace the example narrative before publishing. Sync duration, voice and captions in episode.json.\n');
    fs.renameSync(tmp,dest);
  }finally{if(fs.existsSync(tmp))fs.rmSync(tmp,{recursive:true,force:true})}
}
export function plan(id,ep){
  const shots=ep.shots.filter(s=>s.scene==='explainer');
  if(!shots.length)return null;
  if(shots.length!==1||ep.shots.length!==1)throw Error('Use one explainer stage per episode. Put the cuts inside its HTML timeline.');
  const s=shots[0],base=baseFor(s.style);
  if(!['local','original'].includes(s.source))throw Error('Set source to local or original.');
  if(!Number.isInteger(s.outroFrames??0)||(s.outroFrames??0)<0||(s.outroFrames??0)>=s.frames)throw Error('Invalid outroFrames');
  const scene=s.source==='original'?path.join(base,'styles',s.style,'demo'):path.resolve(folder(id),'scene');
  const html=path.join(scene,'index.html');
  fs.accessSync(html);
  const three=path.join(root,'node_modules','three');
  fs.accessSync(path.join(three,'build','three.module.js'));
  const hash=createHash('sha256').update(revision);
  function digest(dir,rel=''){
    for(const name of fs.readdirSync(path.join(dir,rel)).sort()){
      const key=path.join(rel,name),file=path.join(dir,key),st=fs.lstatSync(file);
      if(st.isDirectory())digest(dir,key);
      else if(st.isFile())hash.update(key).update(fs.readFileSync(file));
      else throw Error('Do not link external files into the template.');
    }
  }
  digest(scene);
  digest(path.join(base,'core','runtime'));
  if(ep.voice)hash.update(fs.readFileSync(path.join('public',ep.voice)));
  return {base,scene,three,style:s.style,fingerprint:hash.digest('hex')};
}
