// Create or rebuild a local text draft. This command never pushes to GitHub.
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const slug=process.argv[2]
if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug||'')||['notebook','index','about','projects','history','subscribe','bio','calculator'].includes(slug))throw Error('Use node write.mjs my-essay')
fs.mkdirSync('drafts',{recursive:true})
const draft='drafts/'+slug+'.txt', target='essays/'+slug+'.html'
const posts=JSON.parse(fs.readFileSync('essays.json','utf8'))
const prior=posts.find(p=>p.slug===slug)
if(prior&&!prior.textDraft)throw Error('Already in use')
if(!fs.existsSync(draft)){
 if(prior)throw Error('Missing original draft. Edit the HTML version directly.')
 fs.writeFileSync(draft,['Title','One sentence for the archive',new Date().toLocaleDateString('sv-SE',{timeZone:'America/Los_Angeles'}),'art/'+slug+'.jpg','Describe the illustration','','Opening paragraph.','','## A section heading','','Next paragraph.'].join('\n'))
 console.log('Edit '+draft+' and rerun this command.')
 process.exit(0)
}
const [title,summary,date,image,alt,...lines]=fs.readFileSync(draft,'utf8').replaceAll('\r','').split('\n')
if(!title||!summary||!/^\d{4}-\d\d-\d\d$/.test(date)||isNaN(Date.parse(date))||!/^art\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(image)||!fs.existsSync(image)||!alt||!lines.join('').trim())throw Error('Check the title, summary, date, illustration path, alt text and body')
const body=lines.join('\n').trim().split(/\n\s*\n/).map(block=>{
 const tag=block.startsWith('## ')?'h2':'p'
 return '<'+tag+'>'+block.replace(/^## /,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</'+tag+'>'
}).join('\n\n')
fs.writeFileSync(target,body+'\n')
const entry={slug,title,summary,date,image,alt,textDraft:true}
if(prior)Object.assign(prior,entry)
else posts.unshift(entry)
fs.writeFileSync('essays.json',JSON.stringify(posts,null,2)+'\n')
await import('./build.mjs')
console.log('Open '+slug+'.html to review. Nothing was published.')
