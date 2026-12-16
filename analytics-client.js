// WTLST GA4 bootstrap: optional analytics, opt-in only, no personal form values.
// This module does not initiate any network request until the visitor chooses Allow.
(function(){
'use strict';
const ID='G-JLQFSB8XW6',KEY='wtlst-analytics-consent-v1';
const allowed=new Set(['page_view','door_test_started','door_test_completed','application_started','application_verified','editorial_cta','guest_list_started','guest_list_completed','guest_list_shared','guest_list_saved','guest_list_referral_visit']);
let choice='unset',started=false,applicationTouched=false,previousPage='',readyCallbacks=[];
function readChoice(){try{const v=localStorage.getItem(KEY);return v==='allow'||v==='deny'?v:'unset';}catch{return 'unset';}}
function saveChoice(v){try{localStorage.setItem(KEY,v);}catch{}}
function path(){
 const url=new URL(window.location.origin+window.location.pathname);
 // Allow only safe campaign parameters. Never send names, application data or guest-list hash to GA4.
 if(url.pathname==='/the-guest-list'){
  const params=new URLSearchParams(location.search);
  for(const key of ['utm_source','utm_medium','utm_campaign']){
   const value=params.get(key);
   if(value&&/^[a-z0-9_-]{1,40}$/.test(value))url.searchParams.set(key,value);
  }
 }
 return url.toString();
}
function pageName(){const view=new URLSearchParams(location.search).get('view');return document.title+(view==='apply'?' / application':view==='status'?' / status':'');}
function gtag(){window.dataLayer.push(arguments);}
function send(name){
 if(choice!=='allow'||!started||!allowed.has(name))return;
 const details={page_location:path(),page_referrer:'',page_title:pageName(),send_to:ID};
 window.gtag('event',name,details);
}
function pageView(){
 const view=new URLSearchParams(location.search).get('view');
 const key=path()+(view==='apply'?'#application':view==='status'?'#status':'');
 if(choice!=='allow'||!started||key===previousPage)return;
 previousPage=key;
 send('page_view');
}
function initAnalytics(){
 if(started)return;
 started=true;
 window.dataLayer=window.dataLayer||[];
 window.gtag=gtag;
 window.gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
 window.gtag('js',new Date());
 window.gtag('set',{allow_google_signals:false,allow_ad_personalization_signals:false,ads_data_redaction:true});
 window.gtag('consent','update',{analytics_storage:'granted'});
 window.gtag('config',ID,{send_page_view:false,page_location:path(),page_referrer:'',allow_google_signals:false,allow_ad_personalization_signals:false});
 const script=document.createElement('script');
 script.async=true;
 script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(ID);
 script.referrerPolicy='no-referrer';
 document.head.appendChild(script);
 pageView();
 readyCallbacks.splice(0).forEach(fn=>{try{fn()}catch{}});
}
const css=[
'#wtlst-consent{position:fixed;z-index:2147483500;bottom:20px;left:20px;width:min(440px,calc(100% - 40px));max-height:calc(100vh - 40px);overflow:auto;box-sizing:border-box;background:#111311;border:1px solid #69675e;box-shadow:0 12px 40px #0009;padding:26px;color:#f0e9db;font:14px/1.6 Arial,Helvetica,sans-serif;text-align:left}',
'#wtlst-consent[hidden],#wtlst-preferences[hidden]{display:none!important}',
'#wtlst-consent h2{font:400 27px/1.15 Georgia,Times New Roman,serif;letter-spacing:-.03em;margin:0 0 12px;color:#f0e9db}',
'#wtlst-consent p{margin:0 0 14px;color:#d4cec1}',
'#wtlst-consent .wtlst-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:18px}',
'#wtlst-consent button{appearance:none;box-sizing:border-box;border:1px solid #b8b2a7;border-radius:0;padding:12px 8px;min-height:44px;cursor:pointer;font:700 11px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#f0e9db;background:transparent}',
'#wtlst-consent button:hover{border-color:#f0e9db;background:#272a25}',
'#wtlst-consent button[data-action]{grid-column:1/-1}',
'#wtlst-consent button:focus-visible,#wtlst-consent input:focus-visible,#wtlst-consent a:focus-visible,#wtlst-preferences:focus-visible{outline:2px solid #d4ff49;outline-offset:3px}',
'#wtlst-preferences{position:fixed;z-index:2147483400;bottom:12px;left:12px;background:#111311;color:#b8b2a7;border:0;border-radius:0;padding:8px 10px;cursor:pointer;font:11px/1.4 Arial,Helvetica,sans-serif;text-decoration:underline;text-underline-offset:3px}',
'#wtlst-consent a{color:#f0e9db;text-decoration:underline;text-underline-offset:3px}',
'#wtlst-consent .wtlst-category{display:block;border-top:1px solid #69675e;padding:12px 0;color:#f0e9db}',
'#wtlst-consent .wtlst-category p{margin:5px 0 0;font-size:13px}',
'#wtlst-consent .wtlst-category input{accent-color:#d4ff49;margin:0 8px 0 0;width:17px;height:17px;vertical-align:middle}',
'#wtlst-consent .wtlst-status{float:right;color:#b8b2a7;font-size:11px}',
'@media(max-width:600px){#wtlst-consent{bottom:10px;left:10px;width:calc(100% - 20px);padding:20px;max-height:calc(100vh - 20px)}#wtlst-consent h2{font-size:25px}}'
].join('\n');
const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
const panel=document.createElement('section');panel.id='wtlst-consent';panel.setAttribute('aria-label','Cookie preferences');
const preferences=document.createElement('button');preferences.type='button';preferences.id='wtlst-preferences';preferences.textContent='Cookie preferences';preferences.setAttribute('aria-label','Manage cookie preferences');
const actions='<button type="button" data-choice="allow">Accept all</button><button type="button" data-choice="deny">Reject all</button>';
function showNotice(){
 panel.innerHTML='<h2>We value your privacy.</h2><p>We use cookies and similar technologies to remember your preferences, understand how our website is used and improve your experience.</p><p>You can accept or reject optional cookies, or manage your preferences at any time. <a href="/?view=privacy">Privacy Policy</a></p><div class="wtlst-actions">'+actions+'<button type="button" data-action="manage">Manage preferences</button></div>';
}
function showPreferences(){
 panel.innerHTML='<h2>Cookie preferences</h2><p>Choose which optional cookies WTLST may use. We do not use advertising cookies.</p><div class="wtlst-category"><strong>Essential</strong><span class="wtlst-status">Always active</span><p>Remember privacy choices and support the basic website experience.</p></div><div class="wtlst-category"><label><input id="wtlst-analytics-option" type="checkbox"'+(choice==='allow'?' checked':'')+'> <strong>Analytics</strong></label><p>Help us understand visits and improve the website using Google Analytics. Optional; no application answers or guest names are intentionally sent.</p></div><p><a href="/?view=privacy">Privacy Policy</a></p><div class="wtlst-actions">'+actions+'<button type="button" data-action="save">Save preferences</button><button type="button" data-action="back">Back</button></div>';
 panel.hidden=false;preferences.hidden=true;panel.querySelector('#wtlst-analytics-option').focus();
}
function render(){showNotice();panel.hidden=choice!=='unset';preferences.hidden=choice==='unset';}
function decide(value){
 if(value!=='allow'&&value!=='deny')return;
 const wasRunning=started;
 choice=value;saveChoice(value);
 if(value==='allow')initAnalytics();
 if(value==='deny'&&wasRunning){
   // Disable further analytics and reload with the stored choice.
   window.gtag?.('consent','update',{analytics_storage:'denied',ad_storage:'denied'});
   window.location.reload();
   return;
 }
 render();
 preferences.focus();
}
panel.addEventListener('click',function(e){
 const btn=e.target.closest('button');
 if(!btn)return;
 if(btn.dataset.choice){decide(btn.dataset.choice);return;}
 if(btn.dataset.action==='manage')showPreferences();
 if(btn.dataset.action==='save')decide(panel.querySelector('#wtlst-analytics-option').checked?'allow':'deny');
 if(btn.dataset.action==='back'){render();if(choice==='unset')panel.querySelector('button[data-action="manage"]').focus();else preferences.focus();}
});
preferences.addEventListener('click',showPreferences);
document.body.append(panel,preferences);
choice=readChoice();render();if(choice==='allow')initAnalytics();
window.wtlstAnalytics=Object.freeze({track:send,onReady(fn){if(typeof fn!=='function')return;if(choice==='allow'&&started)fn();else readyCallbacks.push(fn);}});
const oldPush=history.pushState;
history.pushState=function(){const r=oldPush.apply(this,arguments);queueMicrotask(pageView);return r;};
window.addEventListener('popstate',()=>queueMicrotask(pageView));
document.addEventListener('focusin',function(e){
 if(applicationTouched)return;
 if(e.target.closest('.form-layout form')&&document.querySelector('.form-layout')){
   applicationTouched=true;send('application_started');
 }
});
document.addEventListener('click',function(e){
 const link=e.target.closest('a[href]');
 if(!link)return;
 let u;try{u=new URL(link.href,location.href);}catch{return;}
 if(u.origin!==location.origin)return;
 if((location.pathname==='/outside'||location.pathname.startsWith('/outside/'))&&(u.pathname==='/the-test'||new URLSearchParams(u.search).get('from')==='outside'))send('editorial_cta');
});
})();
