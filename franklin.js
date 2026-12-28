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
  const u=clamp((local-.21)/3)
  const distance=u<.1?5*u*u/.9:u>.9?1-5*(1-u)**2/.9:(u-.05)/.9
  const pos=returning?1-distance:distance
  const x=span*pos
  dog.style.transform='translateX('+x+'px)'
  dog.style.opacity=1-.51*ease(clamp(Math.min(pos,1-pos)*5))
  const phase=distance*6*2*pi
  const bounce=2.6*Math.sin(phase)**2
  sit.setAttribute('opacity',1-stand)
  walk.setAttribute('opacity',stand)
  transform(sit,'translate(0 '+(-4*stand)+')')
  transform(face,'rotate('+ (3*Math.sin(t*2.4)+4*stand)+' 64 42)')
  // Mirror the profile only while seated and looking forward.
  const mirrored=returning&&stand>0
  transform(facing,mirrored?'translate(128 0) scale(-1 1)':'')
  // Sweep her tail behind her haunches during each turn.
  const side=1-2*ease(clamp((t-6.28)/.39))+2*ease(clamp((t-9.89)/.36))
  const tailScale=mirrored?-side:side
  transform(tail,'translate(64 0) scale('+tailScale+' 1) translate(-64 '+(-stand*(7+bounce))+') rotate('+ (stand*(29+10*Math.sin(phase))+5*Math.sin(5*t))+' 41 72)')
  ground.setAttribute('opacity',.16-.015*bounce)
  transform(back,'translate(0 '+(-bounce)+')')
  transform(profile,'translate(0 '+(-bounce)+') rotate('+ (2*Math.sin(2*phase))+' 84 46)')
  legs.forEach((leg,i)=>{
   const front=i%2===1
   const a=phase+(i===0||i===3?0:pi)
   const lift=Math.max(0,Math.sin(a))
   const hip=(front?83:40)+(i>1?-3:0)
   const foot=hip-(front?0:4)-18*Math.cos(a)
   const y=91-15*lift
   const joint=hip+(foot-hip)*.44+(front?-5:8)
   const ankle=foot+(front?2:-6)-lift*6
   leg.setAttribute('d',`M${hip} ${56-bounce} L${joint} ${71-6*lift} L${ankle} ${y-9} L${foot} ${y} h5`)
  })
  if(t<10.3)requestAnimationFrame(animate)
  else observer.disconnect()
 }
 requestAnimationFrame(animate)
})()
