import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import postcss from 'postcss';
import {currentParts} from './gallery-counts.ts';

test('color, skeleton and timeline selector arms stay inside the individual component',()=>{
 const parts=currentParts().filter(p=>['colors','skeletons','timelines'].includes(p.category)&&!p.id.startsWith('lgc-'));
 assert.equal(parts.length,144);
 for(const part of parts){
  const css=fs.readFileSync(path.resolve('src/parts',part.category,part.id,'styles.css'),'utf8');
  postcss.parse(css).walkRules(rule=>{
   if(rule.parent?.type==='atrule'&&/keyframes$/.test(rule.parent.name))return;
   for(const selector of postcss.list.comma(rule.selector))assert.ok(selector.trim().startsWith('.sop-sig.sop-'+part.id),part.id+' leaks selector: '+selector);
  });
 }
});
