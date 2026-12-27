'use strict';
const crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),catalog=require('../catalog.json');
const root=path.resolve(__dirname,'..');const slugs=catalog.components.map(x=>x.slug);assert.equal(slugs.length,25);
let actions=0,checks=0;
function assertion(x){
 assert(['text','count','disabled','attribute','value'].includes(x.kind)&&typeof x.selector==='string'&&x.selector.length&&Object.hasOwn(x,'expected'));
 if(x.kind==='attribute')assert(x.attribute||x.name);checks++;
}
for(const slug of slugs){
 const fixture=JSON.parse(fs.readFileSync(path.join(root,slug,'tests/fixtures/edge-state.json')));
 assert.equal(fixture.component,slug);assert.equal(fixture.version??fixture.schemaVersion,1);assert.equal(fixture.sourceSha256,crypto.createHash("sha256").update(fs.readFileSync(path.join(root,slug,slug+".js"))).digest("hex"));
 assert(fixture.initial.length&&fixture.steps.length);
 fixture.initial.forEach(assertion);
 for(const step of fixture.steps){
  const a=step.action;assert(['click','fill','select','named','press'].includes(a.kind));
  const selector=a.kind==='named'?a.name:a.selector;assert.equal(typeof selector,'string');assert(selector.length);
  if(a.kind==='press')assert(typeof a.key==='string'&&a.key.length>0,'Missing keyboard key '+slug);
  if(['fill','select'].includes(a.kind))assert.equal(typeof a.value,'string','Missing input value '+slug);
  assert(step.expect.length);step.expect.forEach(assertion);actions++;
 }
}
console.log(slugs.length+' independent native edge fixtures; '+actions+' actions and '+checks+' assertions validated; actual browser execution separate.');
