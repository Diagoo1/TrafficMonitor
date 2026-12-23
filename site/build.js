// Builds the site into public/ : node build.js            (what is published)
//                                node build.js --preview   (also one file per language that opens by double click)
const fs=require('fs'),path=require('path'),es=require('esbuild'),{createHash}=require('crypto');process.chdir(__dirname);
const SITE='https://diagoo1.github.io/TrafficMonitor/',REPO='https://github.com/Diagoo1/TrafficMonitor',DL=REPO+'/releases/latest/download/TrafficMonitor-Setup.exe';
const T=JSON.parse(fs.readFileSync('src/texts.json')),page=fs.readFileSync('src/page.html','utf8'),esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
fs.rmSync('public',{recursive:true,force:true});fs.mkdirSync('public/assets',{recursive:true});fs.mkdirSync('public/ar');
// the name carries the content, so a browser never mixes an old file with a new one
const put=(name,data)=>{const x=path.extname(name),f=`assets/${path.basename(name,x)}.${createHash('sha256').update(data).digest('hex').slice(0,8)}${x}`;fs.writeFileSync('public/'+f,data);return f},file=n=>put(n,fs.readFileSync('src/'+n));
const out=es.buildSync({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',target:['es2018'],write:false,legalComments:'linked',outfile:'app.js'}).outputFiles;
const app=put('app.js',Buffer.from(out.find(f=>f.path.endsWith('.js')).text.replace(/\/\*! For license.*?\*\/\s*$/s,'')));
fs.writeFileSync('public/assets/LICENSES.txt',['three','gsap'].map(n=>{const d=`node_modules/${n}/`,l=['LICENSE','LICENSE.md'].find(f=>fs.existsSync(d+f)),j=JSON.parse(fs.readFileSync(d+'package.json'));return`${n} ${j.version}\n${l?fs.readFileSync(d+l,'utf8'):j.license}`}).join('\n\n')+'\n\nSidra Pro (font)\n'+fs.readFileSync('src/OFL.txt','utf8'));
fs.copyFileSync('src/social.jpg','public/assets/social.jpg');fs.writeFileSync('public/.nojekyll','');
const F={LOGO:file('logo.png'),BOLD:file('bold.woff2'),REGULAR:file('regular.woff2'),APP:app};
for(const l of ['en','ar']){const t=T[l],ar=l==='ar',up=ar?'../':'',d=JSON.parse(fs.readFileSync(`src/pieces-${l}.json`));Object.assign(d,{l});for(const k of 'ABC')d[k]=up+file(`pieces-${l}-${k.toLowerCase()}.webp`);
 const scenes=t.scenes.map(([c,h,title,text,button],i)=>{const H=`<${h}>${title}</${h}>`,P=text?`<p class="in">${text}</p>`:'';return c==='dial'?`<section class="beat dialed" style="inset:0"><div class="top" style="position:absolute">${H}</div><div class="dial in"><span id="num">0.0</span><small>Mbps</small></div></section>`:`<section class="beat ${c}">${H}${P}${button?`<a class="b in" href="${DL}">${button}</a><p class="facts in">${t.facts}<a href="${REPO}">${t.code}</a></p><p class="by in">${t.by}</p>`:''}</section>`}).join('');
 const v={L:l,OL:ar?'en':'ar',DIR:ar?'rtl':'ltr',O:ar?'100%':'0',LS:ar?'0':'-.02em',TITLE:esc(t.title),ABOUT:esc(t.about),NAME:t.name,SITE,URL:SITE+(ar?'ar/':''),OTHER:ar?'../':'ar/',OTHERNAME:t.other,DL,GET:t.get,DOTS:t.scenes.map(s=>`<a href="#" aria-label="${esc(s[2])}"></a>`).join(''),SECTIONS:scenes,DATA:JSON.stringify(d),
  CHOOSE:ar?'':`<script>try{if(!localStorage.lang&&/^ar/i.test(navigator.language))location.replace('ar/'+location.search)}catch(e){}</script>`};for(const k in F)v[k]=up+F[k];
 const html=page.replace(/@([A-Z]+)@/g,(m,k)=>v[k]??m).replace(/<link rel="preload" as="font"/g,`<link rel="preload" as="image" href="${d.A}"><link rel="preload" as="font"`).replace(/(<link rel="preload" as="image"[^>]*>)(.*?)\1/,'$1$2');
 fs.writeFileSync(`public/${up?'ar/':''}index.html`,html);console.log(l,html.length>>10,'KB page');
 if(process.argv.includes('--preview')){const M={'.webp':'image/webp','.png':'image/png','.woff2':'font/woff2'};let one=html.replace(/<link rel="preload"[^>]*>/g,'').replace(v.CHOOSE,'').replace(`<script src="${v.APP}" defer></script>`,()=>`<script>${fs.readFileSync('public/'+app,'utf8').replace(/<\/script/g,'<\\/script')}</script>`).replace(new RegExp(`${up.replace(/\./g,'\\.')}assets/[\\w.-]+(\\.webp|\\.png|\\.woff2)`,'g'),(m,x)=>`data:${M[x]};base64,${fs.readFileSync('public/'+m.slice(up.length)).toString('base64')}`).replace(`href="${v.OTHER}"`,`href="site-${v.OL}.html"`);
  fs.writeFileSync(`../artifacts/site/site-${l}.html`,one);console.log('  preview',one.length>>10,'KB')}}
const list=fs.readdirSync('public/assets').map(f=>[f,fs.statSync('public/assets/'+f).size>>10]);console.log(list.map(x=>x.join(' ')+'K').join('\n'));
