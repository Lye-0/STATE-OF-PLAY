import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import postcss from 'postcss';
import {currentParts} from './gallery-counts.ts';
// Resolve implicit descendants, including rules nested inside a container query.
// Disallow sibling escapes instead of treating every nested selector as safe.
function assertScoped(css:string,id:string){
 postcss.parse(css).walkRules(rule=>{
  if(rule.parent?.type==='atrule'&&/keyframes$/.test(rule.parent.name))return;
  let parent=rule.parent;
  while(parent?.type==='atrule')parent=parent.parent;
  for(const selector of rule.selectors){
   const scoped=parent?.type==='rule'
     ? !selector.includes('&')&&!/^[+~]/.test(selector.trim())
     : selector.startsWith('.sop-foundation')&&selector.includes('.sop-'+id);
   assert.ok(scoped,id+' leaks selector: '+selector);
  }
 });
}
test('check each selector arm and reject escapes from a nested scope',()=>{
 assert.throws(()=>assertScoped('.sop-foundation.sop-a, body {color:red}','a'));
 assert.throws(()=>assertScoped('.sop-foundation.sop-a {@media (hover:hover) { & + button {color:red} }}','a'));
 assertScoped('.sop-foundation.sop-a {@container(width < 300px) { .ff-heading {color:red} }}','a');
});
test('breadcrumb and tag stylesheet selector arms stay inside their own component',()=>{
 for(const part of currentParts().filter(p=>['breadcrumbs','badges'].includes(p.category)&&!p.id.startsWith('lgc-'))){
  const css=fs.readFileSync(path.resolve('src/parts',part.category,part.id,'styles.css'),'utf8');
  assertScoped(css,part.id);
 }
});
