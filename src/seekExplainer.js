// The document is served by Remotion, so the stage can be called directly.
// A module with top-level await (e.g. GLB loading) can finish after onload.
export function seekExplainer(iframe,time,complete,fail,limit=22000){
  let disposed=false,retry,phase='loading template HTML';
  const stop=()=>{
    disposed=true;
    clearTimeout(retry);
    clearTimeout(deadline);
    iframe.removeEventListener('load',check);
  };
  const reject=error=>{
    if(disposed)return;
    stop();
    fail(new Error(phase+' — '+(error?.message||error)));
  };
  const deadline=setTimeout(()=>reject('template did not become ready'),limit);
  async function check(){
    if(disposed)return;
    clearTimeout(retry);
    try{
      const win=iframe.contentWindow;
      if(!win||win.document.URL==='about:blank'){
        retry=setTimeout(check,40);
        return;
      }
      const doc=win.document;
      if(win.__pocketError)throw Error(win.__pocketError);
      if(!win.__pocketLoaded&&doc.readyState==='complete'){
        throw Error('Missing template HTML at '+doc.URL);
      }
      if(!win.READY||typeof win.seekTo!=='function'){
        phase='initializing template modules and assets';
        retry=setTimeout(check,40);
        return;
      }
      iframe.removeEventListener('load',check);
      phase='loading fonts';
      await doc.fonts.ready;
      if(disposed)return;
      phase='seeking to '+time+'s';
      await win.seekTo(time);
      await doc.fonts.ready;
      if(disposed)return;
      if(win.__pocketError)throw Error(win.__pocketError);
      stop();
      complete();
    }catch(e){reject(e)}
  }
  iframe.addEventListener('load',check);
  check();
  return stop;
}
