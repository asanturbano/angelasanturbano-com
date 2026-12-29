(()=>{
 const fine=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)')
 const root=document.documentElement
 const quill=new Image()
 quill.src='quill.svg'
 quill.alt=''
 quill.className='quill'
 quill.hidden=true
 const layer=document.createElement('div')
 layer.className='breeze'
 layer.setAttribute('aria-hidden','true')
 layer.append(quill)
 document.body.append(layer)
 const curls=[
  'M-56 1C-27 -13 -13 16 14 2S29 -19 22 -12Q18 -7 26 -6',
  'M-42 9Q-23 6 -11 12T33 9Q50 3 57 6',
  'M-22 -10Q-8 -5 6 -11C18 -16 12 -24 7 -21Q4 -19 7 -17'
 ]
 let last,travel=0,lastGust=-Infinity
 function gust(x,y,angle){
  const air=document.createElementNS('http://www.w3.org/2000/svg','svg')
  air.setAttribute('viewBox','-70 -40 140 80')
  air.style.left=x+'px'
  air.style.top=y+'px'
  layer.append(air)
  curls.forEach((d,i)=>{
   const line=document.createElementNS(air.namespaceURI,'path')
   line.setAttribute('d',d)
   line.setAttribute('pathLength','1')
   line.setAttribute('stroke-width',[1.45,1,1.1][i])
   air.append(line)
   line.animate([{strokeDashoffset:1},{strokeDashoffset:0,offset:.57},{strokeDashoffset:-1}],
     {duration:750,delay:i*60,fill:'both',easing:'ease-in-out'})
  })
  const turn='rotate('+angle+'rad)'
  const drift=air.animate([
   {opacity:0,transform:turn+' translateX(-6px) scale(.45)'},
   {opacity:.6,offset:.25},
   {opacity:0,transform:turn+' translateX(34px) scale(1.1)'}
  ],{duration:900,easing:'ease-out',fill:'both'})
  drift.onfinish=()=>air.remove()
 }
 function hide(){
  root.classList.remove('quill-active')
  quill.hidden=true
  last=null
  travel=0
 }
 function move(e){
  if(!fine.matches||e.pointerType!=='mouse'||e.buttons||document.querySelector('dialog[open]'))return hide()
  const x=e.clientX,y=e.clientY,t=performance.now()
  const show=quill.naturalWidth>0&&!e.target.closest('a,button,input,select,textarea,summary,label,[contenteditable],article p,.bio p')
  quill.hidden=!show
  root.classList.toggle('quill-active',show)
  if(show){
   const sx=x>innerWidth-37?-1:1, sy=y<42?-1:1
   quill.style.transform=`translate3d(${x-2}px,${y-41}px,0) scale(${sx},${sy})`
  }
  if(last&&t-last.t<180){
   const dx=x-last.x,dy=y-last.y
   travel+=Math.hypot(dx,dy)
   if(travel>54&&t-lastGust>290){
    gust(x,y,Math.atan2(dy,dx))
    lastGust=t
    travel=0
   }
  }else travel=0
  last={x,y,t}
 }
 window.addEventListener('pointermove',move,{passive:true})
 root.addEventListener('pointerleave',hide)
 for(const event of ['blur','pointerdown','pointercancel','scroll','pagehide'])window.addEventListener(event,hide,{passive:true})
 fine.addEventListener('change',hide)
})()
