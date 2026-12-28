import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8'), write=(f,s)=>fs.writeFileSync(f,s)
const site='https://angelasanturbano.com/', name='Angela Santurbano'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const posts=JSON.parse(read('essays.json')).sort((a,b)=>b.date.localeCompare(a.date))
const notebook=read('notebook.html')
const section=id=>notebook.split('data-id="'+id+'"')[1].split('</section>')[0].split('</h2>')[1].trim()
const rss='<svg width="15" height="15" viewBox="0 0 20 20" aria-hidden="true"><circle cx="4" cy="16" r="2.3" fill="currentColor"/><path d="M2 9a9 9 0 0 1 9 9M2 2a16 16 0 0 1 16 16" stroke="currentColor" stroke-width="2.5" fill="none"/></svg> RSS'
function page(title,desc,path,body,img){
 const active=['projects','history','about','subscribe'].includes(path)?path:'index'
 const nav=(key,label)=>`<a href="${key}.html"${key===active?' aria-current="'+(path===key||!path?'page':'true')+'"':''}>${label}</a>`
 return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${site+path}"><link rel="icon" href="favicon.svg?v=2">
<meta property="og:title" content="${esc(title)}"><meta property="og:image" content="${site+(img||'og.jpg')}">
<link rel="alternate" type="application/rss+xml" title="Angela Santurbano" href="feed.xml">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&amp;family=Karla:ital,wght@0,400;0,500;0,600;0,700;1,400&amp;display=swap">
<link rel="stylesheet" href="paper.css?v=10"></head><body>
<header><a class="brand" href="index.html"><svg id="dog" aria-hidden="true" viewBox="-5 -5 110 180"></svg>Angela Santurbano</a>
<nav>${nav('index','Writing')}${nav('projects','Projects &amp; ideas')}${nav('about','About')}${nav('history','History')}${nav('subscribe',rss)}</nav></header>
<main>${body}</main>
<footer id="reach-out"><a href="https://www.linkedin.com/in/angela-santurbano/">LinkedIn ↗</a><a href="https://x.com/angelasanturb">X ↗</a></footer>
<script src="franklin.data.js"></script><script src="ink.js"></script><script>
const dog=Ink.franklin(document.querySelector('#dog'),{w:100})
dog.strokes.forEach(s=>Ink.show(s,1))
dog.washes.forEach(w=>w.setAttribute('opacity',1))
</script></body></html>`
}
const ids=new Set()
for(const p of posts){
 if(!/^[a-z0-9-]+$/.test(p.slug)||ids.has(p.slug)||['index','about','projects','history','notebook','subscribe','bio','calculator'].includes(p.slug))throw Error(p.slug)
 ids.add(p.slug)
 if(p.image&&(!p.alt||!fs.existsSync(p.image)))throw Error('Check illustration and alt text')
 p.body=read('essays/'+p.slug+'.html').replace('<!-- calculator -->',()=>read('calculator.html'))
 p.url=p.slug+'.html'
 p.art=p.image?'<img src="'+p.image+'" alt="'+esc(p.alt)+'">':''
 p.label=new Date(p.date+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',year:'numeric',day:'numeric',timeZone:'UTC'})
 p.meta=p.label+' &nbsp; · &nbsp; '+Math.ceil(p.body.split(/\s+/).length/220)+' min read'
}
const intro='Essays on building with AI, making decisions, and changing my mind.'
write('index.html',page(name,intro,'',`
<script>
function oldSection(){
 if(location.hash==='#about'||location.hash==='#projects')location.replace(location.hash.slice(1)+'.html')
}
oldSection()
window.addEventListener('hashchange',oldSection)
</script>
<h1 id="writing">Writing</h1>
${posts.map(p=>`<a class="row" href="${p.url}"><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p><time class="updated" datetime="${p.date}">${p.label}</time></a>`).join('')}
`,posts[0].image))
const projects=JSON.parse(read('projects.json'))
function projectRow(p){
 const date=new Date(p.updated+'-01T12:00:00Z').toLocaleDateString('en-US',{month:'short',year:'numeric',timeZone:'UTC'})
 const title=p.link?`<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.title)}</a>`:`<b>${esc(p.title)}</b>`
 return `<li><a class="shot" href="screens/${p.id}.jpg" aria-label="Enlarge screenshot of ${esc(p.title)}"><img src="screens/${p.id}.jpg" alt="${esc(p.alt)}"></a>
 <div>${title}<span class="note">${esc(p.description)}</span>
 <time class="updated" datetime="${p.updated}">Updated ${date}</time></div></li>`
}
write('projects.html',page('Projects & ideas · '+name,'Experiments, prototypes and ideas.','projects',`
<h1>Projects &amp; ideas</h1>
<ul class="projects">${projects.map(projectRow).join('')}</ul>
<dialog aria-label="Project screenshot"><form method="dialog"><button autofocus>Close ×</button></form><img alt=""></dialog>
<script>
const viewer=document.querySelector('dialog')
if(viewer.showModal){
 document.querySelectorAll('.shot').forEach(link=>link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  const photo=viewer.querySelector('img')
  photo.src=link.href
  photo.alt=link.querySelector('img').alt
  viewer.showModal()
 }))
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
}
</script>`, 'screens/margin.jpg'))
write('history.html',page('Site history · '+name,'Three versions of my personal website.','history',`
<h1>Site history</h1>
<div class="history">
<a class="row" href="index.html"><time datetime="2026-12-28">Dec 28, 2026 · Current</time>
<h2>Writing and projects</h2><p>I wanted a place to write longer essays, let readers try things as they read, and share projects even when I’ve put them on the shelf.</p></a>
<a class="row" href="notebook.html"><time datetime="2026-10-12">Oct 12, 2026</time>
<h2>The notebook</h2><p>A fountain pen writes my name and sketches Franklin. Pull the lamp chain, tune in to the radio, or turn the pages.</p><img src="og.jpg" alt="The open notebook on a lamplit desk"></a>
<a class="row" href="night-market/"><time datetime="2026-07-12">Jul 12, 2026</time>
<h2>The night market</h2><p>Franklin is your guide through a night market. Each stall holds a different part of the site.</p><img src="night-market/og.jpg" alt="The original night market website"></a>
</div>`))
write('about.html',page('About · '+name,'About Angela Santurbano','about',`
<section id="about"><h1>About</h1><div class="bio">${read('bio.html')}</div>
<h2>Elsewhere on Substack</h2>${section('writing')}</section>`))
posts.forEach((p,i)=>{
 const next=posts[(i+1)%posts.length]
 write(p.url,page(p.title+' · '+name,p.summary,p.slug,`
<article><a href="index.html">← Writing</a><h1>${esc(p.title)}</h1><div class="meta">${p.meta}</div>
${p.slug==='decoder'?'<a class="action" href="#cost">Try the cost calculator ↓</a>':''}
${p.art}${p.body}
${p.source?`<p class="meta">Text edition from <a href="${p.source}">Substack ↗</a>. See the original for media and links.</p>`:''}
<hr><p><a href="subscribe.html">Subscribe via RSS</a></p><a href="${next.url}">Read next &nbsp; → &nbsp; ${esc(next.title)}</a></article>`,p.image))
})
write('subscribe.html',page('Subscribe · '+name,'Follow new essays via RSS.','subscribe',`<article><h1>Follow my writing</h1><p>Add this address to your RSS reader to get each new essay when I publish it here.</p>
<a href="feed.xml">${site}feed.xml</a> <button id="copy">Copy feed address</button>
<script>document.querySelector('#copy').onclick=async function(){try{await navigator.clipboard.writeText('${site}feed.xml');this.textContent='Copied!'}catch{this.textContent='Select the address above to copy it'}}</script>
<p>For my separate newsletter on building with AI, you can also <a href="https://frontierbuilds.substack.com/subscribe">subscribe to Frontier Builds</a>.</p></article>`))
write('feed.xml',`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${name}</title><link>${site}</link><description>${intro}</description><atom:link href="${site}feed.xml" rel="self" type="application/rss+xml"/>
${posts.map(p=>`<item><title>${esc(p.title)}</title><link>${site+p.slug}</link><guid>${site+p.slug}</guid><pubDate>${new Date(p.date+'T12:00:00Z').toUTCString()}</pubDate><description>${esc(p.summary)}</description></item>`).join('\n')}
</channel></rss>`)
