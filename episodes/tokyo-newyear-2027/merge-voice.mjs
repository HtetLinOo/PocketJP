// Run from the repository root. Only the intro and the quiet joins are encoded.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync, mkdtempSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {dir} from '@remotion/compositor-win32-x64-msvc';

const intro='public/audio/new-intro.m4a', original='public/audio/newyear.m4a';
const target='public/audio/newyear-merged.m4a';
const rate=48000, block=1024, stride=6; // stereo signed 24-bit PCM
const samples=seconds=>Math.round(seconds*rate);
const run=(name,args,input)=>execFileSync(join(dir,name+'.exe'),['-v','error',...args],{input,maxBuffer:20e6});
function packets(file){
  const {streams:[s],packets}=JSON.parse(run('ffprobe',['-select_streams','a:0','-of','json',
    '-show_entries','stream=profile,sample_rate,channels,codec_name:packet=pos,size,pts',file]));
  assert.deepEqual([s.codec_name,+s.profile,+s.sample_rate,s.channels],['aac',1,rate,2]);
  const data=readFileSync(file);
  return packets.filter(p=>p.pts>=0).map(p=>data.subarray(+p.pos,+p.pos + +p.size));
}
function pcm(file,seconds){
  const wav=run('ffmpeg',['-i',file,'-t',String(seconds),'-ac','2','-ar',String(rate),'-c:a','pcm_s24le','-f','wav','pipe:1']);
  const start=wav.indexOf('data');
  assert(start>0);
  return wav.subarray(start+8);
}
// Equal-power fades are confined to room tone on both sides.
function crossfade(a,b,seconds){
  const n=samples(seconds), out=Buffer.from(a), offset=a.length-n*stride;
  for(let i=0;i<n;i++){
    const angle=Math.PI*.5*i/(n-1);
    for(const ch of [0,3]){
      const j=i*stride+ch;
      const value=a.readIntLE(offset+j,3)*Math.cos(angle)+b.readIntLE(j,3)*Math.sin(angle);
      out.writeIntLE(Math.round(value),offset+j,3);
    }
  }
  return Buffer.concat([out,b.subarray(n*stride)]);
}
// ADTS lets FFmpeg remux the two sets of AAC-LC access units without re-encoding.
function adts(packet){
  const size=packet.length+7;
  assert(size<8192);
  return Buffer.concat([Buffer.from([0xff,0xf1,0x4c,0x80|(size>>11),size>>3,((size&7)<<5)|31,0xfc]),packet]);
}
const body=packets(original);
assert.equal(body.length,3402);
const first=565, end=3346, shift=131; // 12.0533 through 71.3813, shifted by 2.7947 s
const room=samples(11.96), fade=.08;
const take=pcm(intro,11);
// Measured -24.93 LUFS in the intro and -25.52 in the next passage.
for(let i=0;i<take.length;i+=3)take.writeIntLE(Math.round(take.readIntLE(i,3)*10**(-.59/20)),i,3);
const stop=room-shift*block+samples(.8+.4+fade);
const opening=crossfade(take.subarray(samples(.8)*stride,samples(6.55)*stride),
  take.subarray(samples(6.89)*stride,stop*stride),.06);
const head=crossfade(opening,pcm(original,12.1).subarray(room*stride,first*block*stride),fade);
assert.equal(head.length,(first-shift)*block*stride);
const work=mkdtempSync(join(tmpdir(),'pocketjp-'));
try{
  const file=join(work,'opening.m4a');
  run('ffmpeg',['-f','s24le','-ar',String(rate),'-ac','2','-i','pipe:0','-c:a','aac','-b:a','256k','-f','mp4',file],head);
  const encoded=packets(file);
  assert.equal(encoded.length,first-shift);
  const kept=body.slice(first,end);
  const stream=Buffer.concat([...encoded,...kept].map(adts));
  run('ffmpeg',['-n','-f','aac','-i','pipe:0','-c:a','copy','-bsf:a','aac_adtstoasc','-movflags','+faststart','-f','mp4',target],stream);
  const merged=packets(target);
  assert.equal(merged.length,end-shift);
  assert(kept.every((p,i)=>p.equals(merged[i+encoded.length])));
  console.log({target,unchangedPackets:kept.length,seconds:merged.length*block/rate});
}finally{
  rmSync(work,{recursive:true,force:true});
}
