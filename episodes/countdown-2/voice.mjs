// Optional local recording. Estimate city and closing transitions from natural pauses.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const here=fileURLToPath(new URL('.',import.meta.url));
const root=path.resolve(here,'../..');
const file=path.join(here,'episode.json');
const ep=JSON.parse(fs.readFileSync(file,'utf8'));
const stem='audio/local-countdown-2.';
const tracks=['m4a','wav','mp3'].map(e=>stem+e).filter(f=>fs.existsSync(path.join(root,'public',f)));
if(tracks.length!==1)throw Error('Keep exactly one public/audio/local-countdown-2.m4a, .wav or .mp3');
const ffdir=path.join(root,'node_modules/@remotion');
const bin='ffmpeg'+(process.platform==='win32'?'.exe':'');
const bins=fs.readdirSync(ffdir).filter(n=>n.startsWith('compositor-'+process.platform+'-'+process.arch))
  .map(n=>path.join(ffdir,n,bin)).filter(n=>fs.existsSync(n));
const args=['-nostdin','-hide_banner','-nostats','-i',path.join(root,'public',tracks[0]),'-vn','-af','silencedetect=noise=-35dB:d=0.24','-f','null','-'];
const result=spawnSync(bins[0]||bin,args,{encoding:'utf8'});
if(result.error||result.status!==0)throw Error(result.error?.message||result.stderr.slice(-500));
const log=result.stderr;
const duration=log.match(/Duration: (\d+):(\d+):([\d.]+)/);
if(!duration)throw Error('Cannot determine duration of narration');
const length=Number(duration[1])*3600+Number(duration[2])*60+Number(duration[3]);
if(!(length>10&&length<180))throw Error('Check the selected take and duration');
const pauses=[...log.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map(m=>Number(m[1])-Number(m[2])/2);
const clock=[[0,0]];
for(const mark of [6,11,22,35,48,51.5]){
  const target=length*mark/54;
  const nearest=pauses.reduce((a,b)=>Math.abs(b-target)<Math.abs(a-target)?b:a,Infinity);
  // Use a narrower window near the greeting to keep adjacent cuts ordered.
  const tolerance=length*(mark>=48 ? .018 : .033);
  const cut=Math.abs(nearest-target)<tolerance?nearest:target;
  clock.push([Math.round(cut*ep.fps)/ep.fps,mark]);
}
const frames=Math.ceil((length+.45)*ep.fps);
clock.push([frames/ep.fps,54]);
ep.voice=tracks[0];
ep.shots[0].frames=frames+ep.shots[0].outroFrames;
fs.writeFileSync(path.join(here,'scene/clock.js'),'export const clock = '+JSON.stringify(clock)+';\n');
fs.writeFileSync(file,JSON.stringify(ep,null,2)+'\n');
console.log('Estimated scene starts in seconds. Check the preview.',clock.slice(1,-1).map(pair=>pair[0]));
