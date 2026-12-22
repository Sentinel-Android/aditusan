import { readFile, writeFile, readdir } from 'node:fs/promises';
import { resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const read = name => readFile(resolve(dist, name), 'utf8');
const types = {
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.woff': 'font/woff'
};

const assets = {};
for (const folder of ['', 'fonts/', 'apps/']) {
  const files = await readdir(resolve(dist, 'assets', folder));
  for (const file of files.sort()) {
    const type = types[extname(file)];
    if (!type) continue;
    const key = folder + file;
    const bytes = await readFile(resolve(dist, 'assets', key));
    assets[key] = 'data:' + type + ';base64,' + bytes.toString('base64');
  }
}

// Embed local styles and scripts in the same order as the production pages.
// The offline preview skips preloads and network-only advertising scripts.
const pages = {}, sources = {}, sheets = {};
for (const name of ['index.html', 'journal.html', 'privacy.html', '404.html']) {
  const scripts = [];
  const src = (await read(name))
    .replace(/<link rel="preload"[^>]*>/g, '')
    .replace(/<script defer src="\.?\/([\w.-]+\.js)"><\/script>/g, (_, id) => {
      scripts.push(id);
      return '';
    })
    .replace(/<script async src="https:\/\/pagead2\.googlesyndication\.com\/[^>]+><\/script>/g, '');
  pages[name] = {src, scripts};
  for (const id of scripts) sources[id] ??= await read(id);
  for (const [, id] of src.matchAll(/<link rel="stylesheet" href="\.?\/([\w.-]+\.css)">/g)) {
    sheets[id] ??= await read(id);
  }
}
const title = pages['index.html'].src.match(/<title>([^<]+)<\/title>/)[1];
const data = JSON.stringify({assets, pages, sources, sheets}).replaceAll('<', '\\u003c');
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title>
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow">
<link rel="icon" href="${assets["favicon.svg"]}">
<style>body,html,iframe{display:block;border:0;width:100%;height:100%;margin:0;overflow:hidden}html{background:#f3eddc}@media(prefers-color-scheme:dark){html{background:#14242e}}</style>
</head><body><iframe id="preview-frame" title="Aditusan"></iframe>
<script>(${createPreview})(${data},${innerNav},${installPreviewShell});</script></body></html>`;
const output = process.argv[2] ? resolve(process.argv[2]) : resolve(root, 'Aditusan-Preview.html');
await writeFile(output, html);
console.log('Standalone preview created: ' + output);

// These functions run inside the exported offline HTML file.
function createPreview(data,initFrame,initShell) {
  const {assets,pages,sources,sheets}=data;
  const encoded={};
  const embed=source=>source.replace(/((?:src|href)=["']|url\(["']?)\.?\/assets\/([A-Za-z0-9_./-]+)/g,(_,prefix,path)=>prefix+assets[path]);
  const script=code=>'<script>'+code.replace(/<\/script/gi,'<\\/script')+'<\/script>';
  for(const [page,{src,scripts}] of Object.entries(pages)) {
    const code=scripts.map(id=>script(sources[id])).join('\n');
    const map=page==='index.html'?script('window.ADITUSAN_ASSET_URLS=parent.previewImages;'):'';
    let doc=src.replace(/<link rel="stylesheet" href="\.?\/([^"]+)">/g,(_,css)=>'<style>'+sheets[css]+'</style>');
    doc=embed(doc);
    encoded[page]=doc.replace('</body>',()=>map+code+script('('+initFrame.toString()+')();')+'</body>');
  }
  window.previewImages=assets;
  initShell(encoded,'index.html');
}

function innerNav() {
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button!==0) return;
    const ref=link.getAttribute('href');
    if (/^(?:https?:|mailto:)/i.test(ref)) {
      if(!link.target && !ref.startsWith('mailto:')) { link.target='_blank'; link.rel='noopener noreferrer'; }
      return;
    }
    if (ref.startsWith('#')) {
      event.preventDefault();
      parent.postMessage({type:'aditusan-preview-section',hash:ref},'*');
      return;
    }
    const destination=/^\.?\/((?:index|privacy|journal|404)\.html)?(#.*)?$/.exec(ref);
    if(!destination)return;
    event.preventDefault();
    parent.postMessage({type:'aditusan-preview-navigate',page:destination[1]||'index.html',hash:destination[2]||''},'*');
  });
}

function installPreviewShell(pages,initialPage) {
 let frame=document.getElementById('preview-frame'),current=null,loadedPage='',serial=0;
 const positions=new Map();
 const valid=page=>typeof page==='string'&&Object.hasOwn(pages,page);
 const normalizeHash=hash=>typeof hash==='string'&&hash.startsWith('#')&&hash.length>1?hash:'';
 const readRoute=()=>{
  const params=new URLSearchParams(window.location.hash.slice(1));
  const slug=params.get('page');
  const page=slug==='home'?'index.html':slug?slug+'.html':initialPage;
  return {page:valid(page)?page:initialPage,hash:params.get('section')?'#'+params.get('section'):''};
 };
 const routeURL=entry=>{
  const params=new URLSearchParams({page:entry.page==='index.html'?'home':entry.page.replace('.html','')});
  if(entry.hash)params.set('section',entry.hash.slice(1));
  return '#'+params.toString();
 };
 const createEntry=route=>({aditusanPreview:true,id:'preview-'+Date.now()+'-'+(++serial),page:route.page,hash:normalizeHash(route.hash),scrollY:0});
 const track=(action,entry)=>{try{window.history[action](entry,"",routeURL(entry));}catch{}};
 const savePosition=()=>{
  if(current&&loadedPage===current.page)positions.set(current.id,frame.contentWindow.scrollY||0);
 };
 function position(entry,restore,smooth=false) {
  const saved=positions.get(entry.id)??entry.scrollY;
  const quiet=!smooth||window.matchMedia('(prefers-reduced-motion: reduce)').matches||frame.contentDocument.documentElement.classList.contains('reduce-motion');
  if(restore&&Number.isFinite(saved)){frame.contentWindow.scrollTo({top:saved,left:0,behavior:'instant'});return;}
  const id=entry.hash?entry.hash.slice(1):'';
  const target=id?frame.contentDocument.getElementById(id):null;
  if(target)target.scrollIntoView({behavior:quiet?'instant':'smooth',block:'start'});
  else frame.contentWindow.scrollTo({top:0,left:0,behavior:quiet?'instant':'smooth'});
 }
 function show(entry,{restore=false,smooth=false}={}) {
  current=entry;
  if(loadedPage===entry.page){position(entry,restore,smooth);return;}
  const next=document.createElement('iframe');
  next.id='preview-frame';next.title='Aditusan website preview';
  next.srcdoc=pages[entry.page];
  next.onload=()=>{
   if(frame!==next)return;
   loadedPage=entry.page;document.title=next.contentDocument.title;next.title=document.title;
   next.contentWindow.addEventListener('scroll',savePosition,{passive:true});
   position(entry,restore,false);
  };
  loadedPage='';frame.replaceWith(next);frame=next;
 }
 function navigate(route) {
  if(!valid(route.page))return;
  route.hash=normalizeHash(route.hash);
  if(current.page===route.page&&current.hash===route.hash){position(current,false,true);return;}
  savePosition();
  track('replaceState',{...current,scrollY:positions.get(current.id)??0});
  const entry=createEntry(route);
  track('pushState',entry);
  show(entry,{smooth:true});
 }
 window.addEventListener('message',event=>{
  if(event.source!==frame.contentWindow)return;
  const data=event.data;
  if(data?.type==='aditusan-preview-navigate')navigate({page:data.page,hash:data.hash});
  else if(data?.type==='aditusan-preview-section')navigate({page:current.page,hash:data.hash});
 });
 window.addEventListener('popstate',event=>{
  savePosition();
  let entry=event.state;
  if(!entry?.aditusanPreview||!valid(entry.page)){entry=createEntry(readRoute());track('replaceState',entry);}
  show(entry,{restore:true});
 });
 const route=readRoute(),stored=window.history.state;
 const entry=stored?.aditusanPreview&&stored.page===route.page&&stored.hash===route.hash?stored:createEntry(route);
 track('replaceState',entry);
 show(entry,{restore:Boolean(stored?.aditusanPreview)});
}
