/** Run from the project root after rendering. Pass --final for the approved master.
 * Use --copy-voice to remux the merged AAC track before checking the original speech.
 * Uses the same local Windows media tools as the Remotion renderer.
 */
import {execFileSync,spawn} from 'node:child_process';
import {join} from 'node:path';
import {readFileSync,renameSync,mkdirSync,writeFileSync} from 'node:fs';
import {dir} from '@remotion/compositor-win32-x64-msvc';
import {deflateSync,crc32} from 'node:zlib';
import assert from 'node:assert/strict';

const final=process.argv.includes('--final');
const base='out/tokyo-newyear-2027';
const stem=base+(final?'-final':'-preview');
const reviewDir=final?'out/newyear-final-review':'out/newyear-review';
const ep=JSON.parse(readFileSync('episodes/tokyo-newyear-2027/episode.json','utf8'));
assert.equal(readFileSync(base+'-preview.json','utf8'),JSON.stringify({...ep,preview:true}));
if(final)assert.equal(readFileSync(stem+'-props.json','utf8'),JSON.stringify({...ep,preview:false}));
const video=stem+'.mp4', original=join('public',ep.voice);
const bin=name=>join(dir,name+'.exe');
function probe(file,...flags){
  return JSON.parse(execFileSync(bin('ffprobe'),['-v','error','-of','json',...flags,file],{encoding:'utf8',maxBuffer:8e6}));
}
const streams=file=>probe(file,'-show_streams').streams;
const packets=file=>probe(file,'-select_streams','a:0','-show_packets','-show_data_hash','sha256','-show_entries','packet=data_hash').packets.map(p=>p.data_hash);
const audio=streams(original)[0],n=ep.shots.reduce((n,s)=>n+s.frames,0);
assert.equal(n,Math.ceil(Number(audio.duration)*ep.fps));
let end=0;
for(const [a,b,txt] of ep.captions){
  assert(a>=end && b>a && b<=n && txt.split('\n').length<=2);
  end=b;
}
const expected=packets(original);
assert(expected.length>0 && expected.every(h=>h?.startsWith('SHA256:')));
if(final)assert.deepEqual(packets(base+'-preview.mp4'),expected,'Approved preview audio differs');
const preserved=packets('public/audio/newyear.m4a').slice(565,3346);
assert.equal(preserved.length,2781);
assert.deepEqual(expected.slice(434),preserved);
function check(file){
  const tracks=streams(file);
  const v=tracks.find(s=>s.codec_type==='video'), a=tracks.find(s=>s.codec_type==='audio');
  assert.equal(tracks.length,2);
  assert.deepEqual([v.codec_name,a.codec_name,+v.start_time],['h264','aac',0]);
  assert.deepEqual([v.width,v.height,v.r_frame_rate,+v.nb_frames],[1080,1920,'30/1',n]);
  assert.equal(+a.start_time,0);
  assert.equal(a.sample_rate,audio.sample_rate);
  assert.equal(a.channels,audio.channels);
  assert(Math.abs(+a.duration - +audio.duration)<.001 && +v.duration >= +audio.duration);
  const actual=packets(file);
  assert(actual.length===expected.length && actual.every((h,i)=>h===expected[i]),'Voice packet mismatch');
  console.log({videoFile:video,frames:n,captions:ep.captions.length,video:v.duration,merged:audio.duration,outputAudio:a.duration,identicalAACPackets:actual.length,preserved:preserved.length});
}
if(process.argv.includes('--copy-voice')){
  const tmp=stem+'-checking.mp4';
  execFileSync(bin('ffmpeg'),['-hide_banner','-loglevel','error','-y','-i',video,'-i',original,
    '-map','0:v:0','-map','1:a:0','-c','copy','-movflags','+faststart',tmp]);
  check(tmp);
  renameSync(tmp,video);
}else check(video);

// One sequential decode, keeping only the frames needed for visual review.
const joins=ep.shots.slice(0,-1).map((_,i)=>ep.shots.slice(0,i+1).reduce((f,s)=>f+s.frames,0));
joins.splice(4,0,joins[3]+Math.round(12.2*ep.fps)); // JR to subway
const outro=n-3*ep.fps;
const ranges=[
  [0,10,63,132,194,243,281,389,646],
  [741,864,951,1064,1186,1321,1447,1573,1676],
  [1765,1801,1830,1915,1965,outro+6,outro+26,outro+57,n-1],
  joins.flatMap(f=>[f-6,f,f+6])
];
const keep=new Set(ranges.flat()),frames=new Map();
const w=360,h=640,len=w*h*3;
const decode=spawn(bin('ffmpeg'),['-v','error','-threads','3','-i',video,'-an','-vf','scale=360:640','-pix_fmt','rgb24','-threads','1','-f','image2pipe','-c:v','rawvideo','pipe:1'],{stdio:['ignore','pipe','inherit']});
const complete=new Promise(resolve=>decode.on('exit',resolve));
let index=0,pos=0,buffer=Buffer.alloc(len);
for await(const data of decode.stdout){
  for(let offset=0;offset<data.length;){
    const count=Math.min(data.length-offset,len-pos);
    if(keep.has(index))data.copy(buffer,pos,offset,offset+count);
    pos+=count;offset+=count;
    if(pos===len){
      if(keep.has(index)){frames.set(index,buffer);buffer=Buffer.alloc(len)}
      index++;pos=0;
    }
  }
}
assert.equal(await complete,0);assert.equal(index,n);
function u32(v){const b=Buffer.alloc(4);b.writeUInt32BE(v);return b}
function chunk(name,data){
  const b=Buffer.concat([Buffer.from(name),data]);
  return Buffer.concat([u32(data.length),b,u32(crc32(b))]);
}
mkdirSync(reviewDir,{recursive:true});
function sheet(ids,name){
  const rows=ids.length/3,scan=3*w*3+1;
  const pixels=Buffer.alloc(rows*h*scan);
  ids.forEach((id,k)=>{
    for(let i=0;i<h;i++)frames.get(id).copy(pixels,(Math.floor(k/3)*h+i)*scan+1+k%3*w*3,i*w*3,(i+1)*w*3);
  });
  const header=Buffer.concat([u32(w*3),u32(h*rows),Buffer.from([8,2,0,0,0])]);
  writeFileSync(join(reviewDir,name+'.png'),Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),
    chunk('IHDR',header),chunk('IDAT',deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))]));
}
ranges.slice(0,3).forEach((ids,i)=>sheet(ids,'scenes-'+i));
sheet(ranges[3].slice(0,9),'joins-0');sheet(ranges[3].slice(9),'joins-1');
console.log('All frames decoded. Review sheets in '+reviewDir+'.');
