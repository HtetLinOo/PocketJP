import fs from 'node:fs';
import {folder,read} from './common.mjs';
const id=process.argv[2],dst=folder(id);
const ep={...read('demo'),title:id};
fs.mkdirSync(dst);
fs.writeFileSync(dst+'/episode.json',JSON.stringify(ep,null,2)+'\n');
for(const name of ['research','script','pronunciation','storyboard'])fs.writeFileSync(dst+'/'+name+'.md','# '+id+' / '+name+'\n');
console.log('Created '+dst+' with a placeholder train shot. Replace it with your own scenes before publishing.');
