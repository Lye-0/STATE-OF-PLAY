import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import postcss from 'postcss';
import {currentParts} from './gallery-counts.ts';
test('breadcrumb and tag stylesheet selector arms stay inside their own component',()=>{
 for(const part of currentParts().filter(p=>['breadcrumbs','badges'].includes(p.category)&&!p.id.startsWith('lgc-'))){
  const css=fs.readFileSync(path.resolve('src/parts',part.category,part.id,'styles.css'),'utf8');
  postcss.parse(css).walkRules(rule=>{
   if(rule.parent?.type==='atrule'&&/keyframes$/.test(rule.parent.name))return;
   for(const selector of postcss.list.comma(rule.selector))assert.ok(selector.trim().startsWith('.sop-foundation'),part.id+' leaks selector: '+selector);
  });
 }
});
