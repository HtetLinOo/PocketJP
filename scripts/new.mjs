import fs from 'node:fs';
import path from 'node:path';
import {folder,read} from './common.mjs';

const id = process.argv[2];
const dst = folder(id);
const ep = {...read('demo'), title: id};
const names = ['STATUS', 'research', 'script', 'pronunciation', 'storyboard', 'social'];
const files = names.map(name => {
  const file = name + '.md';
  const template = fs.readFileSync(path.join('templates', 'news', file), 'utf8');
  return [file, template.replaceAll('{{slug}}', id)];
});
files.push(['narration.txt', ''], ['episode.json', JSON.stringify(ep, null, 2) + '\n']);

// Create only after every template loads. An existing episode must never be reset.
fs.mkdirSync(dst);
for (const [file, body] of files) fs.writeFileSync(path.join(dst, file), body, {flag: 'wx'});
console.log('Created ' + dst + ' with news templates. Replace the demo train shot before publishing.');
