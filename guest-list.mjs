import {essay} from './guest-list-editorial.mjs';
import {edition} from './guest-list-edition.mjs';
export const GUEST_PATH='/the-guest-list';
export const GUEST_ESSAY='/the-guest-list/essay';
const HOME='https://www.thewtlst.com';
const esc=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const json=value=>JSON.stringify(value).replace(/</g,'\\u003c');
function layout({title,description,path,body,jsonLd,script=false,article=false}){
 const canonical=HOME+path;
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
 +'<title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'">'
 +'<meta name="theme-color" content="#111311"><meta name="robots" content="index,follow,max-snippet:-1">'
 +'<link rel="canonical" href="'+canonical+'"><link rel="stylesheet" href="/guest-list.css">'
 +'<meta property="og:type" content="'+(article?'article':'website')+'"><meta property="og:site_name" content="WTLST">'
 +'<meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+canonical+'">'
 +'<meta name="twitter:card" content="summary"><meta name="twitter:title" content="'+esc(title)+'">'
 +'<script type="application/ld+json">'+json(jsonLd)+'</script></head><body><div class="gl-shell">'
 +'<header class="gl-header"><a href="/" class="gl-brand" aria-label="WTLST home">WTLST<span>.</span></a>'
 +'<nav class="gl-nav" aria-label="Main"><a href="/outside">OUTSIDE</a><a href="'+GUEST_ESSAY+'">THE ESSAY</a><a href="/the-test">THE DOOR TEST</a><a href="/">THE WAITLIST</a></nav></header>'
 +body+'<footer class="gl-foot"><span>WTLST / YOU PROBABLY WON’T GET IN.</span>'
 +'<span class="gl-footer-links"><a href="'+GUEST_ESSAY+'">The Guest List essay</a><a href="/?view=privacy">Privacy</a><a href="/the-test">The Door Test</a></span></footer>'
 +'</div>'+(script?'<script defer src="/guest-list.js"></script>':'')+'</body></html>';
}
function emptyTable(){
 const seat=(x,y,n)=>'<g><rect x="'+(x-157)+'" y="'+(y-49)+'" width="314" height="98" rx="50" fill="#141614" stroke="#797569" stroke-width="2"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="#dfd5c6" font-family="Arial,sans-serif" letter-spacing="3" font-size="21">'+n+'</text></g>';
 return '<svg viewBox="0 0 1200 1500" role="img" aria-label="Six seats around an oval table; one says YOU and five are available" xmlns="http://www.w3.org/2000/svg">'
 +'<rect width="1200" height="1500" fill="#111311"/><text x="600" y="115" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" letter-spacing="9" fill="#ded7cc">WTLST / THE GUEST LIST</text>'
 +'<text x="600" y="220" text-anchor="middle" fill="#e9e1d3" font-family="Georgia,serif" font-size="65">Six seats. One table.</text>'
 +'<ellipse cx="600" cy="708" rx="352" ry="265" fill="#171a17" stroke="#928a7a" stroke-width="3"/><ellipse cx="600" cy="708" rx="324" ry="238" fill="none" stroke="#5d5e54" stroke-width="2"/>'
 +'<text x="600" y="700" fill="#b9b2a5" font-family="Georgia,serif" text-anchor="middle" font-size="40">Who is coming?</text>'
 +seat(600,377,'YOU')+seat(964,530,'01')+seat(964,862,'02')+seat(600,1045,'03')+seat(236,862,'04')+seat(236,530,'05')
 +'<line x1="140" y1="1240" x2="1060" y2="1240" stroke="#65645b"/><text x="600" y="1340" text-anchor="middle" font-family="Georgia,serif" fill="#efe9dd" font-size="32">Five people. Different worlds.</text>'
 +'<text x="600" y="1420" text-anchor="middle" font-family="Arial,sans-serif" fill="#a9a49a" letter-spacing="5" font-size="19">THEWTLST.COM/THE-GUEST-LIST</text></svg>';
}
export function guestListExperience(){
 const worlds=['Arts & design','Science & discovery','Literature & ideas','Politics & society','Music & performance','Food & hospitality','Technology & business','Everyday life','Other'];
 const fields=Array.from({length:5},(_,i)=>'<fieldset class="gl-card" data-seat="'+i+'"><legend>SEAT '+String(i+1).padStart(2,'0')+'</legend>'
 +'<div class="gl-row"><label class="gl-field">Guest name<input name="guest-'+i+'" maxlength="55" autocomplete="off" placeholder="Name, living or past" required></label>'
 +'<label class="gl-field">Their world<select name="world-'+i+'" required><option value="">Select a field</option>'
 +worlds.map(w=>'<option>'+esc(w)+'</option>').join('')+'</select></label></div>'
 +'<label class="gl-field">Why this person? <span class="gl-eyebrow">(optional)</span><textarea name="why-'+i+'" maxlength="150" rows="2" placeholder="A question only they might ask…"></textarea></label></fieldset>').join('');
 const body='<main><section class="gl-hero"><p class="gl-kicker">WTLST / AN EXERCISE IN CURIOSITY / Nº 001</p>'
 +'<h1 class="gl-display">The <em>Guest</em> List.</h1><p class="gl-dek">Six seats. One table. No ordinary guest list.<br>You can invite five people from any period in history. They cannot all come from the same world. Who are you bringing?</p>'
 +'<div class="gl-actions"><a class="gl-btn" href="#build">SET THE TABLE</a><a class="gl-btn secondary" href="'+GUEST_ESSAY+'">READ THE ESSAY</a></div></section>'
 +'<div class="gl-rule"><span>FIVE GUESTS</span><span>DIFFERENT WORLDS</span><span>ONE SEAT IS YOURS</span></div>'
 +'<section id="build" class="gl-workspace" aria-label="Design your guest list"><div class="gl-art-stage"><div id="guest-list-preview" class="gl-art" aria-live="off">'+emptyTable()+'</div><p class="gl-stage-note">A table worth talking about. Your arrangement takes shape as you write.</p></div>'
 +'<div class="gl-form"><p class="gl-kicker">THE INVITATIONS</p><h2>Make it a conversation,<br>not a collection.</h2><p>You are the sixth guest. Name your other five, then choose the worlds they come from. At least three different worlds must be represented. Nothing is scored, stored on WTLST’s servers or used for admissions.</p>'
 +'<form id="guest-list-form" novalidate><label class="gl-field">Give your evening a title <span class="gl-eyebrow">(optional)</span><input name="table-title" maxlength="70" placeholder="The Unfinished Conversation"></label>'
 +fields+'<p class="gl-hint">Five guests, at least three different worlds. Different eras are welcome; living and historical figures are equally valid.</p>'
 +'<div id="guest-list-error" class="gl-error" role="alert"></div><div class="gl-form-action"><button type="button" class="gl-btn" id="guest-list-save">SAVE VISUAL · PNG</button><button type="button" class="gl-btn secondary" id="guest-list-share">SHARE TABLE</button><button type="button" class="gl-btn secondary" id="guest-list-copy">COPY LINK</button></div><p id="guest-list-feedback" class="gl-feedback" role="status" aria-live="polite"></p></form>'
 +'<p class="gl-privacy">No account or email is needed. Your selections stay in this browser unless you choose to share a link. Shared links include the names and optional notes you entered; anyone with the link can see them. Downloaded images likewise display your selections. Optional Google Analytics is subject to your separate consent.</p>'
 +'<div class="gl-essay-cta"><p class="gl-kicker">THE GUEST LIST / EDITION 002</p><h2>The Artists’ Table</h2><p>What if five makers from different worlds were asked whether art could change how we live?</p><a class="gl-btn secondary" href="/the-guest-list/the-artists-table">READ THE ARTISTS’ TABLE</a></div>'
 +'<div class="gl-essay-cta"><p class="gl-kicker">BEHIND THE IDEA</p><h2>Who belongs in an interesting room?</h2><p>Why bringing impressive people together is not always the same thing as bringing interesting people together.</p><a class="gl-btn secondary" href="'+GUEST_ESSAY+'">READ THE EDITORIAL</a></div>'
 +'<p class="gl-privacy">Curious who you would invite when there is only one seat? <a href="/the-test">Take the three-question Door Test</a>. It is a separate, playful experience, not a membership assessment. <a href="/">Discover WTLST</a> — free to apply, admission not guaranteed.</p></div></section></main>';
 return layout({title:'The Guest List — Six Seats. One Table. | WTLST',description:'Build your dream dinner table with five guests from different worlds. Give the evening a name, create an editorial graphic and share your guest list. No account needed.',path:GUEST_PATH,body,script:true,jsonLd:{'@context':'https://schema.org','@type':'WebApplication',name:'The Guest List',description:'An editorial six-seat imaginary dinner-table creator',url:HOME+GUEST_PATH,applicationCategory:'EntertainmentApplication',operatingSystem:'Web',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},isAccessibleForFree:true,creator:{'@type':'Organization',name:'WTLST'}}});
}
export function guestListEssay(){
 const sections=essay.sections.map(s=>'<section class="gl-article-section"><h2>'+esc(s.h)+'</h2>'+s.p.map(p=>'<p>'+esc(p)+'</p>').join('')+'</section>').join('');
 const sources='<section class="gl-endnotes" aria-labelledby="sources"><h2 id="sources">Notes &amp; reading</h2><p>Historical references are linked for independent reading. The themed dinners in this essay are imagined, not reported conversations or endorsements.</p><ol>'+essay.sources.map(([n,u])=>'<li><a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(n)+'</a></li>').join('')+'</ol></section>';
 const body='<main class="gl-editorial"><p class="gl-kicker">'+esc(essay.byline)+'</p><h1>'+esc(essay.title)+'</h1><p class="gl-standfirst">'+esc(essay.dek)+'</p>'
 +'<div class="gl-actions" style="justify-content:start;margin-bottom:60px"><a class="gl-btn" href="'+GUEST_PATH+'">BUILD YOUR TABLE</a></div>'
 +sections+'<aside class="gl-pull" aria-label="Editorial reflection">“An impressive table is not necessarily an interesting table.”</aside>'
 +sources+'<div class="gl-essay-cta"><p class="gl-kicker">YOUR TURN / THE GUEST LIST</p><h2>Who is coming to your table?</h2><p>Six seats. One is yours. Make a list that could become a conversation.</p><a class="gl-btn" href="'+GUEST_PATH+'">SET THE TABLE</a></div>'
 +'<div class="gl-essay-cta"><p class="gl-kicker">NEXT IN THE SERIES</p><h2>The Artists’ Table</h2><p>Hilma af Klint, Gordon Parks, Issey Miyake, Ousmane Sembène and Alice Waters. One conversation about art and ordinary life.</p><a class="gl-btn secondary" href="/the-guest-list/the-artists-table">READ EDITION 002</a></div>'
 +'<p class="gl-privacy">WTLST is a separate free-to-apply selective membership experiment. Neither the essay nor the table-builder influences admissions. <a href="/the-test">Discover the Door Test</a>.</p></main>';
 return layout({title:essay.title+' | WTLST',description:essay.description,path:GUEST_ESSAY,body,article:true,jsonLd:{'@context':'https://schema.org','@type':'Article',headline:essay.title,description:essay.description,inLanguage:'en',mainEntityOfPage:HOME+GUEST_ESSAY,isAccessibleForFree:true,author:{'@type':'Organization',name:'WTLST'},publisher:{'@type':'Organization',name:'WTLST',url:HOME},citation:essay.sources.map(x=>x[1])}});
}

export function guestListEdition(){
 const path=GUEST_PATH+'/'+edition.slug;
 const sections=edition.sections.map(s=>'<section class="gl-article-section"><h2>'+esc(s.h)+'</h2>'+s.p.map(p=>'<p>'+esc(p)+'</p>').join('')+'</section>').join('');
 const citations='<section class="gl-endnotes"><h2>Documentation</h2><p>This is a speculative arrangement of documented people, not an interview, encounter, endorsement or imagined transcript. Historical and biographical claims are attributed below.</p><ol>'
 +edition.sources.map(([name,url])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(name)+'</a></li>').join('')+'</ol></section>';
 const body='<main class="gl-editorial"><p class="gl-kicker">'+esc(edition.byline)+'</p><h1>'+esc(edition.title)+'</h1><p class="gl-standfirst">'+esc(edition.dek)+'</p>'
 +sections+citations+'<div class="gl-essay-cta"><p class="gl-kicker">YOUR TURN / THE GUEST LIST</p><h2>Five guests. Different worlds.</h2><p>Build a dinner table that is more than a roster of famous names. Save it as a graphic or share your invitation with someone curious.</p><a class="gl-btn" href="'+GUEST_PATH+'">SET YOUR TABLE</a> <a class="gl-btn secondary" href="'+GUEST_ESSAY+'">READ THE ORIGINAL ESSAY</a></div>'
 +'<p class="gl-privacy">WTLST is free to apply to, admission is not guaranteed, and The Guest List has no influence on membership. <a href="/the-test">Explore the Door Test</a>.</p></main>';
 return layout({title:edition.title+' | The Guest List | WTLST',description:edition.description,path,body,article:true,jsonLd:{'@context':'https://schema.org','@type':'Article',headline:edition.title,description:edition.description,inLanguage:'en',mainEntityOfPage:HOME+path,isAccessibleForFree:true,author:{'@type':'Organization',name:'WTLST'},publisher:{'@type':'Organization',name:'WTLST',url:HOME},citation:edition.sources.map(x=>x[1])}});
}
