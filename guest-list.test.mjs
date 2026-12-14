import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {handler} from './server.mjs';
import {essay} from './guest-list-editorial.mjs';
import {guestListExperience,guestListEssay} from './guest-list.mjs';
const client=await readFile(new URL('./guest-list.js',import.meta.url),'utf8');
const css=await readFile(new URL('./guest-list.css',import.meta.url),'utf8');
const analytics=await readFile(new URL('./analytics-client.js',import.meta.url),'utf8');

async function get(path){
 let status=200,headers={},body='';
 const req={url:path,method:'GET',headers:{}};
 const res={setHeader(k,v){headers[k]=v;},writeHead(s,h){status=s;Object.assign(headers,h);},end(data=''){body=String(data??'');}};
 await handler(req,res);
 return {status,headers,body};
}
test('cornerstone essay is substantial, independently sourced and not a sales page',()=>{
 assert.ok(essay.sections.length>=7);
 assert.ok(essay.sections.reduce((n,x)=>n+x.p.join(' ').split(/\s+/).length,0)>1250);
 assert.ok(essay.sources.length>=4);
 assert.ok(essay.sources.some(x=>x[1].includes('npg.org.uk')));
 assert.ok(essay.sections.some(s=>s.p.join(' ').includes('1817')));
 const page=guestListEssay();
 assert.match(page,/<title>Who Would You Invite to Dinner\?/);
 assert.match(page,/rel="canonical" href="https:\/\/www.thewtlst.com\/the-guest-list\/essay"/);
 assert.match(page,/application\/ld\+json/);
 assert.match(page,/Notes &amp; reading/);
 assert.match(page,/not reported conversations or endorsements/);
 assert.match(page,/href="\/the-guest-list"/);
 assert.match(page,/href="\/the-test"/);
});
test('editor has six seats, accessible fields, privacy notice and no signup gate',()=>{
 const page=guestListExperience();
 assert.equal((page.match(/<fieldset class="gl-card"/g)||[]).length,5);
 assert.equal((page.match(/<legend>SEAT/g)||[]).length,5);
 assert.match(page,/Six seats. One table. No ordinary guest list/);
 assert.match(page,/role="img" aria-label="Six seats/);
 assert.match(page,/YOU/);
 assert.match(page,/role="alert"/);
 assert.match(page,/No account or email is needed/);
 assert.match(page,/downloaded images/i);
 assert.match(page,/rel="canonical" href="https:\/\/www.thewtlst.com\/the-guest-list"/);
 assert.match(page,/src="\/guest-list.js"/);
 assert.match(page,/href="\/guest-list.css"/);
 assert.doesNotMatch(page,/googletagmanager\.com/);
 assert.match(css,/@media\(max-width:550px\)/);
 assert.match(css, /:focus-visible/);
});
test('routes publish SEO pages, assets and sitemap; no regression to existing paths',async()=>{
 for(const route of ['/the-guest-list','/the-guest-list/','/the-guest-list/essay','/the-guest-list/essay/']){
  const res=await get(route);
  assert.equal(res.status,200,route);
  assert.match(res.body,/guest-list.css/);
  assert.match(res.body,/analytics-client.js/);
 }
 for(const route of ['/guest-list.js','/guest-list.css']){
  const res=await get(route);assert.equal(res.status,200);assert.ok(res.body.length>4000);
 }
 const sitemap=await get('/sitemap.xml');
 assert.equal(sitemap.status,200);
 for(const path of ['/the-guest-list','/the-guest-list/essay'])assert.match(sitemap.body,new RegExp(path.replaceAll('/','\\/')+'<\\/loc>'));
 const hub=await get('/outside');
 assert.match(hub.body,/href="\/the-guest-list\/essay"/);
 assert.match(hub.body,/href="\/the-guest-list"/);
 for(const path of ['/','/the-test'])assert.equal((await get(path)).status,200,path);
});
function browserDemo(){
 const listeners={},pageListeners={},tracked=[],fields={};
 const el=(name)=>({
 name,value:'',disabled:false,innerHTML:'',textContent:'',listeners:{},classList:{add(){},remove(){}},
 addEventListener(event,fn){this.listeners[event]=fn;},querySelector(){return{setAttribute(){}};},scrollIntoView(){},
 setAttribute(){},appendChild(){},remove(){},click(){}
 });
 const form=el('form');form.elements={namedItem(n){return fields[n]??(fields[n]=el(n));}};
 const mount=el('preview'),error=el('error'),feedback=el('feedback'),save=el('save'),share=el('share'),copy=el('copy');
 const map={'guest-list-form':form,'guest-list-preview':mount,'guest-list-error':error,'guest-list-feedback':feedback,'guest-list-save':save,'guest-list-share':share,'guest-list-copy':copy};
 const doc={getElementById(k){return map[k];},createElement:el,body:{appendChild(){}}};
 let copied='';
 const loc=new URL('https://www.thewtlst.com/the-guest-list');
 const window={location:loc,wtlstAnalytics:{track(name){tracked.push(name);},onReady(fn){fn();}},addEventListener(e,fn){listeners[e]=fn;},setTimeout(){}};
 const nav={clipboard:{async writeText(value){copied=value;}}};
 const sandbox={window,document:doc,navigator:nav,location:loc,URL,URLSearchParams,JSON,Set,Array,String,Blob,Image:class {},console};
 vm.runInNewContext(client,sandbox,{filename:'guest-list.js'});
 return {fields,form,mount,tracked,error,feedback,copy,share,save,listeners,getCopied:()=>copied};
}
test('table composition starts once, requires five distinct names and three different worlds',async()=>{
 const b=browserDemo();
 const names=['Ada Lovelace','James Baldwin','Zaha Hadid','Rachel Carson','Alice Waters'];
 const fields=['Science & discovery','Literature & ideas','Arts & design','Science & discovery','Food & hospitality'];
 for(let i=0;i<5;i++){
  b.fields['guest-'+i].value=names[i];
  b.fields['world-'+i].value=fields[i];
 }
 b.form.listeners.input();
 assert.equal(b.tracked.filter(x=>x==='guest_list_started').length,1);
 assert.equal(b.tracked.filter(x=>x==='guest_list_completed').length,1);
 await b.copy.listeners.click();
 const shared=b.getCopied();
 const u=new URL(shared);
 assert.equal(u.pathname,'/the-guest-list');
 assert.equal(u.searchParams.get('utm_source'),'guest_list_share');
 assert.equal(u.searchParams.get('utm_medium'),'referral');
 const payload=JSON.parse(decodeURIComponent(u.hash.slice(6)));
 assert.equal(payload.g.length,5);
 assert.equal(payload.g[0].n,'Ada Lovelace');
 assert.equal(b.tracked.filter(x=>x==='guest_list_shared').length,1);
 assert.equal(new Set(payload.g.map(x=>x.w)).size,4);
 assert.match(b.mount.innerHTML,/Ada Lovelace/);
});
test('unsafe characters in user names cannot create SVG markup',()=>{
 const b=browserDemo();
 b.fields['guest-0'].value='<script>bad</script>';
 b.form.listeners.input();
 assert.doesNotMatch(b.mount.innerHTML,/<script>bad<\/script>/);
 assert.match(b.mount.innerHTML,/&lt;script&gt;bad&lt;\/script&gt;/);
});
test('invalid table is never counted as completed or shared',async()=>{
 const b=browserDemo();
 for(let i=0;i<5;i++){b.fields['guest-'+i].value='Guest '+i;b.fields['world-'+i].value='Arts & design';}
 b.form.listeners.input();
 assert.equal(b.tracked.filter(x=>x==='guest_list_completed').length,0);
 await b.copy.listeners.click();
 assert.match(b.error.textContent,/three different worlds/);
 assert.equal(b.getCopied(),'');
 assert.equal(b.tracked.filter(x=>x==='guest_list_shared').length,0);
});
test('GA4 only sends events under consent and strips the personal URL fragment',()=>{
 assert.match(analytics,/guest_list_referral_visit/);
 assert.match(analytics,/guest_list_completed/);
 assert.match(analytics,/onReady/);
 assert.match(analytics,/^[\s\S]*new URL\(window.location.origin\+window.location.pathname\)/);
 assert.match(client,/url.hash='list='/);
 assert.doesNotMatch(client,/fetch\(/);
 assert.doesNotMatch(client,/localStorage/);
 assert.doesNotMatch(client,/supabase/);
});
