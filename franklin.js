(()=>{
 const dog=document.querySelector('#dog'), brand=dog.parentElement
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 if(reduced.matches)return
 const el=id=>dog.querySelector('#'+id)
 const [sit,walk,tail,face,facing,back,profile,ground]=['sit','walk','tail','face','facing','back','profile','ground'].map(el)
 const legs=['nearRear','nearFront','farRear','farFront'].map(el)
 const transform=(node,value)=>node.setAttribute('transform',value)
 const ease=x=>x*x*(3-2*x)
 const clamp=x=>Math.min(1,Math.max(0,x))
 const [ear,eyes,ruff,tip,plume]=['ear','eyes','ruff','tip','plume'].map(el)
 const pulse=(t,at,width)=>Math.exp(-(((t-at)/width)**2))
 const pi=Math.PI
 let start, span
 function measure(){span=brand.clientWidth-dog.clientWidth}
 measure()
 const observer=new ResizeObserver(measure)
 observer.observe(brand)
 // One trip per page. Ease the distance and stride together to plant the paws.
 function animate(now){
  start??=now
  const t=reduced.matches?12:(now-start)/1000
  const returning=t>=6.6
  const local=t-(returning?6.6:2.9)
  const stand=ease(clamp(local/.33))*ease(clamp((3.45-local)/.34))
  const u=clamp((local-.33)/2.8)
  const distance=u<.1?5*u*u/.9:u>.9?1-5*(1-u)**2/.9:(u-.05)/.9
  const pos=returning?1-distance:distance
  const x=span*pos
  dog.style.transform='translateX('+x+'px)'
  const phase=distance*7*2*pi
  const bounce=2.2*Math.sin(phase)**2
  sit.setAttribute('opacity',1-stand)
  walk.setAttribute('opacity',stand)
  transform(sit,'translate(0 '+(-4*stand)+')')
  const tilt=11*pulse(t,1.6,.48)-5*pulse(t,2.55,.28)-6*pulse(t,10.26,.3)
  transform(face,`rotate(${tilt} 64 44) translate(${4*pulse(t,2.66,.25)} 0)`)
  transform(ear,`rotate(${-19*pulse(t,.93,.085)-12*pulse(t,1.17,.08)} 50 23)`)
  transform(eyes,`translate(0 32) scale(1 ${1-.91*pulse(t,2.16,.062)}) translate(0 -32)`)
  transform(ruff,`translate(0 ${1.1*Math.sin(3*t)*(1-stand)})`)
  // Mirror the profile only while seated and looking forward.
  const mirrored=returning&&stand>0
  transform(facing,mirrored?'translate(128 0) scale(-1 1)':'')
  // Sweep her tail behind her haunches during each turn.
  const side=1-2*ease(clamp((t-6.28)/.39))+2*ease(clamp((t-9.89)/.36))
  const tailScale=mirrored?-side:side
  transform(tail,'translate(64 0) scale('+tailScale+' 1) translate(-64 '+(-stand*(2+bounce))+') rotate('+ (stand*(19+8*Math.sin(phase))+5*Math.sin(5*t))+' 41 72)')
  const wave=stand*4*Math.sin(phase-1.1)+2*Math.sin(5*t-.7)
  transform(tip,`translate(0 ${wave})`)
  plume.setAttribute('d',`M39 61Q24 84 3 ${79+wave}Q9 ${98+wave} 27 92L24 95Q39 92 43 73`)
  ground.setAttribute('opacity',.16-.015*bounce)
  transform(back,'translate(0 '+(5-bounce)+')')
  transform(profile,'translate(0 '+(5-bounce)+') rotate('+ (2*Math.sin(2*phase))+' 84 46)')
  const reach=span*128/dog.clientWidth/28
  legs.forEach((leg,i)=>{
   const front=i%2===1
   const a=phase+(i===0||i===3?0:pi)
   const lift=Math.max(0,Math.sin(a))
   const hip=(front?83:40)+(i>1?-3:0)
   // Constant foot speed relative to the ground in stance, curved path in swing.
   const cycle=(a/pi)%2
   const step=cycle<1 ? 2*ease(cycle)-1 : 3-2*cycle
   const foot=hip-(front?0:4)+reach*step
   const y=91-10*lift
   const joint=hip+(foot-hip)*.44+(front?-3:6)
   const ankle=foot+(front?1:-4)-lift*4
   leg.setAttribute('d',`M${hip} ${65-bounce} Q${joint} ${76-5*lift} ${ankle} ${y-6} Q${foot-1} ${y+1} ${foot+4} ${y}`)
  })
  if(t<11.1)requestAnimationFrame(animate)
  else observer.disconnect()
 }
 requestAnimationFrame(animate)
})()
