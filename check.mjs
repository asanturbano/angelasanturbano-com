import fs from 'node:fs'
import assert from 'node:assert/strict'
const nodes={}
const document={getElementById:id=>nodes[id]??={}}
const src=fs.readFileSync('decoder.html','utf8').split('<script>')[1].split('</script>')[0]
new Function('document',src)(document)
nodes.example.onclick()
assert.equal(nodes.month.textContent,'$120,000')
assert.equal(nodes.day.textContent,'$4,000')
nodes.rate.value=1
nodes.people.value=100
nodes.people.oninput()
assert.equal(nodes.month.textContent,'$30')
for(const slug of ['index','about','projects','history','subscribe',...JSON.parse(fs.readFileSync('essays.json')).map(p=>p.slug)]){
 const html=fs.readFileSync(slug+'.html','utf8')
 for(const [,path] of html.matchAll(/(?:href|src)="([^"#]+)"/g)){
 if(!path.startsWith('https:'))assert(fs.existsSync(path.split('?')[0]),path)
 }
 for(const [,script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(script)
 assert(!/unsubscribe|link.sbstck|@gmail|eyJ[A-Za-z0-9]{25}/i.test(html))
}
console.log('Calculator, script syntax, local link and tracking checks passed')

const read=f=>fs.readFileSync(f,'utf8')
for(const slug of ['index','projects','about','subscribe',...JSON.parse(read('essays.json')).map(p=>p.slug)]){
 assert(!/href="(night-market\/|notebook.html)"/.test(read(slug+'.html')))
 assert(read(slug+'.html').includes('href="history.html"'))
}
for(const post of JSON.parse(read('essays.json')))assert(read('index.html').includes('datetime="'+post.date+'"'))
for(const project of JSON.parse(read('projects.json')))assert(read('projects.html').includes('src="screens/'+project.id+'.jpg"'))
