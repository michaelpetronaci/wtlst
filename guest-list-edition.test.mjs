import test from 'node:test';
import assert from 'node:assert/strict';
import {edition} from './guest-list-edition.mjs';
import {guestListEdition,guestListExperience,guestListEssay} from './guest-list.mjs';
import {handler} from './server.mjs';

async function request(path){
 let status=200,body='',headers={};
 const res={setHeader(k,v){headers[k]=v;},writeHead(n,h){status=n;Object.assign(headers,h);},end(s=''){body=String(s??'');}};
 await handler({url:path,method:'GET',headers:{}},res);
 return {status,body,headers};
}
test('artists edition is substantive, grounded and plainly speculative',()=>{
 assert.equal(edition.slug,'the-artists-table');
 assert.equal(edition.sources.length,5);
 assert.ok(edition.sections.length>=7);
 assert.ok(edition.sections.reduce((n,s)=>n+s.p.join(' ').length,0)>4000);
 assert.match(edition.sections.map(x=>x.p.join(' ')).join(' '),/not an interview|not words attributed|not being reported/i);
 const html=guestListEdition();
 assert.match(html,/Hilma af Klint/);
 assert.match(html,/Gordon Parks/);
 assert.match(html,/Ousmane Sembène/);
 assert.match(html,/Alice Waters/);
 assert.match(html,/https:\/\/www.thewtlst.com\/the-guest-list\/the-artists-table/);
 assert.match(html,/rel="canonical"/);
 assert.match(html,/Documentation/);
 assert.match(html,/href="\/the-guest-list"/);
 assert.match(html,/href="\/the-test"/);
});
test('artists edition and lineage are discoverable and existing pages remain functional',async()=>{
 const page=await request('/the-guest-list/the-artists-table');
 assert.equal(page.status,200);
 assert.match(page.body,/analytics-client.js/);
 assert.match(page.body,/The Artists/);
 const sitemap=await request('/sitemap.xml');
 assert.equal(sitemap.status,200);
 assert.match(sitemap.body,/<loc>https:\/\/www.thewtlst.com\/the-guest-list\/the-artists-table<\/loc>/);
 assert.match(guestListExperience(),/href="\/the-guest-list\/the-artists-table"/);
 assert.match(guestListEssay(),/href="\/the-guest-list\/the-artists-table"/);
 assert.equal((await request('/the-guest-list')).status,200);
 assert.equal((await request('/the-guest-list/essay')).status,200);
 assert.equal((await request('/the-test')).status,200);
});
