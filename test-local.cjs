'use strict';
// Local non-browser test: run exact script in a DOM/XML adapter.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {xml2js}=require('xml-js');
const nodes=new Map();
function elem(id){if(!nodes.has(id))nodes.set(id,{id,textContent:'',className:'',value:'',style:{},hidden:false,listeners:{},children:[],addEventListener(e,f){this.listeners[e]=f},replaceChildren(...c){this.children=c},get valueAsNumber(){return this.value===''?NaN:Number(this.value)}});return nodes.get(id)}
const document={getElementById:elem,createElement:()=>({textContent:''})};
elem('unit').value='mm';elem('dpi').value='96';elem('tolerance').value='0.1';
class DOMParser{
 parseFromString(text){try{
  let tree=xml2js(text,{compact:false}),e=tree.elements.find(i=>i.type==='element');if(!e)throw Error();
  function hasStyle(n){return n.name==='style'||(n.elements||[]).some(hasStyle)}
  const a=e.attributes||{};return {documentElement:{localName:e.name,namespaceURI:a.xmlns,getAttribute:k=>a[k]??null,querySelector:()=>hasStyle(e)?{}:null}};
 }catch(e){return {documentElement:{localName:'parsererror'}}}}
}
const ctx=vm.createContext({document,DOMParser,Intl,Number,Math});
const script=fs.readFileSync(__dirname+'/index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
vm.runInContext(script,ctx);
const run=s=>vm.runInContext(s,ctx), state=()=>elem('status').textContent;
let n=0;function equal(a,b){assert.equal(a,b);n++}
const svg=(attrs,body='')=>'<svg xmlns="http://www.w3.org/2000/svg" '+attrs+'>'+body+'</svg>';
for(const [a,dpi,e] of [['72pt',96,25.4],['96px',96,25.4],['72px',96,19.05],['72px',72,25.4],['1in',96,25.4],['2.54cm',96,25.4],['25.4mm',96,25.4],['6pc',96,25.4],['100%',96,null],['0mm',96,null],['-1mm',96,null],['1e999in',96,null],['1e-500in',96,null],['auto',96,null]]){let actual=run('lengthMm('+JSON.stringify(a)+','+dpi+')');if(typeof e==='number'){assert.ok(Math.abs(actual-e)<1e-10);n++}else equal(actual,e)}
for(const [markup,e] of [[svg('width="1in" height="1in"'),false],[svg('width="1in" height="1in" style="width:2in"'),true],[svg('width="1in" height="1in"','<style>svg{width:2in}</style>'),true],['<!DOCTYPE svg>'+svg('width="1in" height="1in"'),true],[svg('width="1in" height="1in" viewBox="0 0 0 72"'),true],['not svg',true]])equal(Boolean(run('inspect('+JSON.stringify(markup)+',96).error')),e);
run("example('correct')");equal(state(),'Declared sheet size matches');
run("example('px')");equal(state(),'Declared sheet size differs');equal(elem('ratio').textContent,'75% W / 75% H');equal(elem('actualBar').style.width,'75%');equal(elem('comparison').hidden,false);
elem('dpi').value='72';run('update()');equal(state(),'Declared sheet size matches');
run("example('responsive')");equal(state(),'More evidence needed');equal(elem('comparison').hidden,true);
run("example('correct')");elem('expectedW').value='';run('update()');equal(state(),'More evidence needed');
run("example('correct')");elem('tolerance').value='-1';run('update()');equal(state(),'More evidence needed');
console.log('PASS '+n+' checks of actual script with a simulated document/XML adapter. Real browser, file input and visual verification pending.');
