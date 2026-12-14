// THE GUEST LIST: all composition happens on the visitor's device.
// No account, external APIs, AI, server submission or personal data in analytics events.
(function(){
'use strict';
const form=document.getElementById('guest-list-form');
const mount=document.getElementById('guest-list-preview');
if(!form||!mount)return;
const error=document.getElementById('guest-list-error'),feedback=document.getElementById('guest-list-feedback');
const save=document.getElementById('guest-list-save'),share=document.getElementById('guest-list-share'),copy=document.getElementById('guest-list-copy');
const worlds=new Set(['Arts & design','Science & discovery','Literature & ideas','Politics & society','Music & performance','Food & hospitality','Technology & business','Everyday life','Other']);
const maxNames=55,maxWhy=150,maxTitle=70;
const seatPositions=[[964,530],[964,862],[600,1045],[236,862],[236,530]];
let began=false,completed=false,busy=false;
const tr=name=>window.wtlstAnalytics?.track(name);
function xml(s){return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');}
function node(name){return form.elements.namedItem(name);}
function state(){
 const guests=Array.from({length:5},(_,i)=>({
 n:String(node('guest-'+i).value).trim().slice(0,maxNames),
 w:String(node('world-'+i).value).trim(),
 why:String(node('why-'+i).value).trim().slice(0,maxWhy)
 }));
 return {v:1,t:String(node('table-title').value).trim().slice(0,maxTitle),g:guests};
}
function valid(value){
 if(!value||value.v!==1||!Array.isArray(value.g)||value.g.length!==5||typeof value.t!=='string'||value.t.length>maxTitle)return false;
 return value.g.every(g=>g&&typeof g.n==='string'&&g.n.length<=maxNames&&typeof g.w==='string'&&worlds.has(g.w)&&typeof g.why==='string'&&g.why.length<=maxWhy);
}
function missing(value){
 const names=value.g.map(g=>g.n.trim());
 if(names.some(n=>!n))return 'Please name all five guests before finishing your table.';
 if(value.g.some(g=>!worlds.has(g.w)))return 'Choose a world for each guest.';
 if(new Set(names.map(n=>n.toLocaleLowerCase())).size!==5)return 'Each guest must have a different name.';
 if(new Set(value.g.map(g=>g.w)).size<3)return 'Choose guests from at least three different worlds.';
 return '';
}
function apply(value){
 if(!valid(value))return false;
 node('table-title').value=value.t;
 value.g.forEach((g,i)=>{node('guest-'+i).value=g.n;node('world-'+i).value=g.w;node('why-'+i).value=g.why;});
 draw();return true;
}
function wrap(s,width,limit){
 const words=String(s).split(/\s+/).filter(Boolean),out=[];
 let line='';
 for(const word of words){
  const next=line?line+' '+word:word;
  if(next.length>width&&line){out.push(line);line=word;}else line=next;
 }
 if(line)out.push(line);
 const lines=out.length?out:[''];
 if(lines.length>limit){const cut=lines.slice(0,limit);cut[limit-1]=cut[limit-1].slice(0,Math.max(0,width-1))+'…';return cut;}
 return lines;
}
function textLines(lines,x,y,lineHeight,attr){
 return lines.map((line,i)=>'<text x="'+x+'" y="'+(y+i*lineHeight)+'" '+attr+'>'+xml(line)+'</text>').join('');
}
function chair(cx,cy,name,world,number){
 const isYou=number===0;
 const nameLines=wrap(name||String(number).padStart(2,'0'),20,2);
 const size=nameLines.some(s=>s.length>17)?20:24;
 const initial=cy-(nameLines.length===2?9:0);
 const lineOne=textLines(nameLines,cx,initial,nameLines.length===2?25:22,'text-anchor="middle" fill="#efe9dd" font-family="Georgia,serif" font-size="'+size+'"');
 const worldText=world?'<text x="'+cx+'" y="'+(cy+35)+'" text-anchor="middle" fill="#aaa498" font-family="Arial,sans-serif" letter-spacing="1.3" font-size="12">'+xml(world.toUpperCase())+'</text>':'';
 return '<g><rect x="'+(cx-157)+'" y="'+(cy-53)+'" width="314" height="106" rx="53" fill="'+(isYou?'#25291f':'#161917')+'" stroke="'+(isYou?'#d3d9bd':'#8d8779')+'" stroke-width="2"/>'
 +lineOne+worldText+'</g>';
}
function graphic(value){
 const title=value.t||'The Unfinished Conversation';
 const titleLines=wrap(title,32,2);
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1500" viewBox="0 0 1200 1500" role="img" aria-label="Your Guest List, an oval table with six seats">'
 +'<rect x="0" y="0" width="1200" height="1500" fill="#111311"/>'
 +'<line x1="140" y1="76" x2="1060" y2="76" stroke="#68675e" stroke-width="2"/>'
 +'<text x="600" y="134" font-family="Arial,sans-serif" text-anchor="middle" font-size="22" letter-spacing="7" fill="#c9c1b2">WTLST  /  THE GUEST LIST</text>'
 +textLines(titleLines,600,235-(titleLines.length-1)*23,54,'text-anchor="middle" fill="#f2eade" font-family="Georgia,serif" font-size="52"')
 +'<text x="600" y="330" font-family="Arial,sans-serif" text-anchor="middle" font-size="18" letter-spacing="4" fill="#a9a397">SIX SEATS. ONE TABLE. NO ORDINARY GUEST LIST.</text>'
 +'<ellipse cx="600" cy="708" rx="352" ry="265" fill="#181b18" stroke="#aaa08d" stroke-width="3"/>'
 +'<ellipse cx="600" cy="708" rx="323" ry="238" fill="none" stroke="#5b5e53" stroke-width="2"/>'
 +'<text x="600" y="694" text-anchor="middle" font-family="Georgia,serif" fill="#9e9a90" font-size="30">THE COMPANY</text>'
 +'<text x="600" y="740" text-anchor="middle" font-family="Georgia,serif" font-style="italic" fill="#e1d9cb" font-size="29">we keep.</text>'
 +chair(600,377,'YOU','',0);
 for(let i=0;i<5;i++){const p=seatPositions[i];const g=value.g[i];svg+=chair(p[0],p[1],g.n,g.w,i+1);}
 svg+='<line x1="120" y1="1176" x2="1080" y2="1176" stroke="#5b5e54" stroke-width="2"/>';
 const notes=value.g.map((g,i)=>({i,n:g.n||'Guest '+(i+1),why:g.why})).filter(g=>g.why);
 if(notes.length){
  svg+='<text x="120" y="1224" font-family="Arial,sans-serif" letter-spacing="3" font-size="17" fill="#c9c1b3">THE INVITATIONS / WHY THESE PEOPLE?</text>';
  notes.forEach((g,i)=>{
   const column=i<3?0:1,idx=column===0?i:i-3,x=column===0?120:650,y=1260+idx*62;
   svg+='<text x="'+x+'" y="'+y+'" font-family="Georgia,serif" font-size="17" fill="#f0e9dd">'+xml((g.i+1)+'. '+g.n.slice(0,39))+'</text>';
   const lines=wrap(g.why,54,2);
   svg+=textLines(lines,x,y+21,17,'font-family="Arial,sans-serif" font-size="13" fill="#b9b2a7"');
  });
 }else{
  svg+='<text x="600" y="1312" text-anchor="middle" font-family="Georgia,serif" font-size="28" fill="#c3bcae">Five people. Different worlds.</text>';
 }
 svg+='<line x1="120" y1="1438" x2="1080" y2="1438" stroke="#5b5e54"/><text x="600" y="1474" text-anchor="middle" font-family="Arial,sans-serif" letter-spacing="4" font-size="16" fill="#a8a397">THEWTLST.COM/THE-GUEST-LIST</text></svg>';
 return svg;
}
function draw(){
 const value=state();
 // The preview uses a vector graphic composed entirely on the visitor's device.
 // Names/notes are escaped as SVG text; never inserted as HTML markup.
 mount.innerHTML=graphic(value);
 mount.querySelector('svg').setAttribute('aria-label','A dinner table with YOU and '+value.g.filter(g=>g.n).length+' named guests.');
 if(began&&!completed&&!missing(value)){completed=true;tr('guest_list_completed');feedback.textContent='Your table is complete. You can save the graphic or share your guest list.';}
 error.textContent='';
}
function ensureReady(){
 const value=state(),problem=missing(value);
 error.textContent=problem;
 if(problem){error.scrollIntoView({block:'nearest',behavior:'smooth'});return null;}
 return value;
}
function linkFor(value){
 // The personal data is hash-fragment only; the server does not receive it.
 const url=new URL('/the-guest-list',location.origin);
 url.searchParams.set('utm_source','guest_list_share');
 url.searchParams.set('utm_medium','referral');
 url.searchParams.set('utm_campaign','guest_list');
 url.hash='list='+encodeURIComponent(JSON.stringify(value));
 return url.toString();
}
function inbound(){
 const hash=location.hash;
 if(!hash.startsWith('#list=')||hash.length>9000)return;
 try{
  const value=JSON.parse(decodeURIComponent(hash.slice(6)));
  if(!apply(value))return;
  const u=new URLSearchParams(location.search);
  if(u.get('utm_source')==='guest_list_share'&&u.get('utm_campaign')==='guest_list')window.wtlstAnalytics?.onReady?.(()=>tr('guest_list_referral_visit'));
  feedback.textContent='A shared table is on the page. You can edit it and make your own.';
 }catch{feedback.textContent='That guest-list link could not be opened. You can still build a new one.';}
}
function svgBlob(value){return new Blob([graphic(value)],{type:'image/svg+xml;charset=utf-8'});}
function png(value){
 return new Promise((resolve,reject)=>{
  const u=URL.createObjectURL(svgBlob(value));
  const img=new Image();
  img.onload=()=>{
   try{
    const canvas=document.createElement('canvas');
    canvas.width=1200;canvas.height=1500;
    const context=canvas.getContext('2d');
    if(!context)throw Error('Canvas unavailable');
    context.drawImage(img,0,0,1200,1500);
    canvas.toBlob(b=>b?resolve(b):reject(Error('PNG export unavailable')),'image/png');
   }catch(e){reject(e)}finally{URL.revokeObjectURL(u);}
  };
  img.onerror=()=>{URL.revokeObjectURL(u);reject(Error('Could not render graphic'));};
  img.src=u;
 });
}
function download(blob,filename){
 const u=URL.createObjectURL(blob);
 const a=document.createElement('a');a.href=u;a.download=filename;
 document.body.appendChild(a);a.click();a.remove();
 window.setTimeout(()=>URL.revokeObjectURL(u),1500);
}
function markBusy(v){busy=v;save.disabled=v;share.disabled=v;copy.disabled=v;}
form.addEventListener('input',()=>{
 if(!began){began=true;tr('guest_list_started');}
 draw();
});
form.addEventListener('change',()=>draw());
form.addEventListener('submit',e=>e.preventDefault());
save.addEventListener('click',async()=>{
 if(busy)return;const value=ensureReady();if(!value)return;markBusy(true);
 try{
  const b=await png(value);download(b,'wtlst-the-guest-list.png');
  tr('guest_list_saved');feedback.textContent='Your table graphic is ready to save.';
 }catch(e){feedback.textContent='PNG export failed on this browser. Try sharing the link instead.';}
 finally{markBusy(false);}
});
copy.addEventListener('click',async()=>{
 if(busy)return;const value=ensureReady();if(!value)return;
 try{
  await navigator.clipboard.writeText(linkFor(value));tr('guest_list_shared');
  feedback.textContent='Your guest-list link is copied. Anyone you send it to can see the names and notes.';
 }catch{feedback.textContent='Could not copy automatically. Try Share Table, or download the graphic.';}
});
share.addEventListener('click',async()=>{
 if(busy)return;const value=ensureReady();if(!value)return;markBusy(true);
 const url=linkFor(value),title=value.t||'My Guest List';
 try{
  if(typeof navigator.share==='function'){
   let files;
   try{const b=await png(value);files=[new File([b],'wtlst-the-guest-list.png',{type:'image/png'})];}catch{files=null;}
   const data={title:'The Guest List — '+title,text:'Six seats. One table. Here is mine: '+url,url};
   if(files&&navigator.canShare?.({files})){data.files=files;}
   await navigator.share(data);
   tr('guest_list_shared');feedback.textContent='Your table was shared.';
  }else{
   await navigator.clipboard.writeText(url);
   tr('guest_list_shared');feedback.textContent='Your shareable link was copied.';
  }
 }catch(e){
  if(e?.name==='AbortError')feedback.textContent='Sharing cancelled.';
  else feedback.textContent='Sharing unavailable. Try Copy Link instead.';
 }finally{markBusy(false);}
});
window.addEventListener('DOMContentLoaded',inbound);
draw();
})();
