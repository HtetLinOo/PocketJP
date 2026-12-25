import fs from 'node:fs';
import path from 'node:path';
export function folder(id){
  if(!/^[a-z0-9][a-z0-9-]{0,62}$/.test(id||'')) throw Error('Use a lowercase slug, e.g. tokyo-01');
  return path.join('episodes',id);
}
export function read(id){
  const ep=JSON.parse(fs.readFileSync(path.join(folder(id),'episode.json'),'utf8').replace(/^\uFEFF/,''));
  if(!['portrait','landscape'].includes(ep.format)|| ![24,25,30,60].includes(ep.fps))throw Error('Invalid format or fps');
  if(!ep.shots?.length || !ep.shots.every(s=>s.scene&&Number.isInteger(s.frames)&&s.frames>=2))throw Error('Set shots with scene and integer frames');
  if(ep.voice && (!/^audio\/[\w.-]+\.(mp3|wav|m4a)$/i.test(ep.voice)||!fs.existsSync(path.join('public',ep.voice))))throw Error('Missing public/audio narration file');
  return ep;
}
