import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {publicConfig} from './config.mjs';
import {renderDoorTest} from './door-test-meta.mjs';
import {outsideIndex,outsideArticle,outsideSitemapUrls} from './outside.mjs';
import {deliver,sameSecret} from './email.mjs';
import {withAnalytics} from './analytics.mjs';
import {guestListExperience,guestListEssay,guestListEdition,GUEST_PATH,GUEST_ESSAY} from './guest-list.mjs';
const assets=JSON.parse(await readFile(new URL('./assets.json',import.meta.url),'utf8'));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
export async function handler(req,res){
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');res.setHeader('X-Frame-Options','DENY');
 res.setHeader('Cache-Control','no-store');
 const json=(value,status=200)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(req.method==='HEAD'?undefined:JSON.stringify(value));};
 try{
  const requestUrl=new URL(req.url,'https://www.thewtlst.com');
  const path=requestUrl.pathname;
  if(path==='/api/send-emails'||path==='/api/cron/emails'){
   const cron=path==='/api/cron/emails';
   if(req.method!==(cron?'GET':'POST'))return json({error:'Method not allowed'},405);
   const token=(req.headers.authorization||'').replace(/^Bearer /,'');
   if(cron&&!sameSecret(token,process.env.CRON_SECRET))return json({error:'Unauthorized'},401);
   if(!cron&&!token)return json({error:'Sign in required'},401);
   const result=await deliver({token,cron});return json(result.body,result.status);
  }
  if(req.method!=='GET'&&req.method!=='HEAD')return json({error:'Method not allowed'},405);
  if(path==='/analytics-client.js'){
   res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8','Cache-Control':'public, max-age=3600'});
   return res.end(req.method==='HEAD'?undefined:await readFile(new URL('./analytics-client.js',import.meta.url),'utf8'));
  }
  if(path==='/guest-list.js'||path==='/guest-list.css'){
   const file=path==='/guest-list.js'?'guest-list.js':'guest-list.css';
   res.writeHead(200,{'Content-Type':path.endsWith('.js')?'text/javascript; charset=utf-8':'text/css; charset=utf-8','Cache-Control':'public, max-age=3600'});
   return res.end(req.method==='HEAD'?undefined:await readFile(new URL('./'+file,import.meta.url),'utf8'));
  }
  if(path===GUEST_PATH||path===GUEST_PATH+'/'){
   res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=0, must-revalidate'});
   return res.end(req.method==='HEAD'?undefined:withAnalytics(guestListExperience()));
  }
  if(path===GUEST_ESSAY||path===GUEST_ESSAY+'/'){
   res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=0, must-revalidate'});
   return res.end(req.method==='HEAD'?undefined:withAnalytics(guestListEssay()));
  }
  if(path===GUEST_PATH+'/the-artists-table'||path===GUEST_PATH+'/the-artists-table/'){
   res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=0, must-revalidate'});
   return res.end(req.method==='HEAD'?undefined:withAnalytics(guestListEdition()));
  }
  if(path==='/the-test'||path==='/the-test/'){
   res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=0, must-revalidate'});
   return res.end(req.method==='HEAD'?undefined:withAnalytics(renderDoorTest(await readFile(new URL('./the-test.html',import.meta.url),'utf8'),requestUrl.searchParams.get('result'))));
  }
  if(path==='/outside'||path==='/outside/'){
   res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=0, must-revalidate'});
   return res.end(req.method==='HEAD'?undefined:withAnalytics(outsideIndex()));
  }
  if(path.startsWith('/outside/')){
   const match=/^\/outside\/([a-z0-9-]+)\/?$/.exec(path);
   const page=match?outsideArticle(match[1]):null;
   if(!page)return json({error:'Not found'},404);
   res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=0, must-revalidate'});
   return res.end(req.method==='HEAD'?undefined:withAnalytics(page));
  }
  if(path==='/sitemap.xml'){
   res.writeHead(200,{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=3600'});
   const paths=['/','/the-test',GUEST_PATH,GUEST_ESSAY,GUEST_PATH+'/the-artists-table',...outsideSitemapUrls()];
   const urls=paths.map(p=>'<url><loc>https://www.thewtlst.com'+p+'</loc></url>').join('');
   return res.end(req.method==='HEAD'?undefined:'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls+'</urlset>');
  }
  if(path==='/api/config')return json(publicConfig());
  if(path==='/robots.txt'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('User-agent: *\nDisallow: /api/\nSitemap: https://www.thewtlst.com/sitemap.xml\n');}
  const key=path==='/'?'/index.html':decodeURIComponent(path);
  if(!Object.hasOwn(assets,key))return json({error:'Not found'},404);
  res.setHeader('Content-Type',types[extname(key)]||'application/octet-stream');
  res.setHeader('Cache-Control',key.startsWith('/assets/')?'public, max-age=31536000, immutable':'no-cache');
  res.end(req.method==='HEAD'?undefined:(key==='/index.html'?withAnalytics(assets[key]):assets[key]));
 }catch(error){console.error('WTLST request failed:',error.message.replace(/sb_(secret|publishable)_[\w-]+/g,'[redacted]'));json({error:'Service temporarily unavailable. Please try again shortly.'},503);}
}
export default handler;
// Vercel imports the handler; ordinary Node hosts can execute the same entry point.
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)createServer(handler).listen(Number(process.env.PORT)||3000,'0.0.0.0');
