import {catalog,newTemplate,exists,vendor,install,installed} from './explainer/catalog.mjs';
const [cmd,...params]=process.argv.slice(2);
if(cmd==='list'){
  const query=params.join(' ').toLowerCase(), all=catalog();
  const filtered=all.filter(row=>[row.id,row.title,row.category].join(' ').toLowerCase().includes(query));
  let category;
  for(const row of filtered){
    if(row.category!==category){category=row.category;console.log('\n'+category)}
    console.log((exists(vendor,row.id)||installed()?'  + ':'    ')+row.id.padEnd(32)+row.title);
  }
  console.log('\n'+filtered.length+' / '+all.length+' styles. + available offline.\nCreate: npm run template -- my-episode <style-id> [portrait|landscape]');
}else if(cmd==='install'){
  install();console.log('Full template library available offline.');
}else if(cmd==='new'){
  if(params.length<2||params.length>3)throw Error('npm run template -- <episode> <style-id> [portrait|landscape]');
  newTemplate(...params);
  console.log('Edit episodes/'+params[0]+'/scene/index.html and episode.json. Then run npm run check -- '+params[0]);
}else throw Error('Expected list, install or new.');
