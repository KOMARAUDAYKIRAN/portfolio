// Project a rippled spherical surface and tilted orbital paths onto a high-DPI canvas.
const orb = document.querySelector('#orb')
const canvas = orb.querySelector('canvas')
const ctx = canvas.getContext('2d')
const tau = Math.PI * 2
const {sin,cos} = Math
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const control = document.querySelector('#motion')
let running = !reduce.matches, visible = false, tick = 0, frame, last = 0, target = 0, tilt = 0
let seed = 8
function random(){
  seed = seed * 16807 % 2147483647
  return seed / 2147483647
}
const stars = Array.from({length:660},()=>[random()*1000-500,random()*1000-500,random()])
function render(){
  const light = document.documentElement.classList.contains('light')
  const unit = canvas.width / 1000
  ctx.setTransform(unit,0,0,unit,canvas.width/2,canvas.height/2)
  ctx.clearRect(-500,-500,1000,1000)
  ctx.globalCompositeOperation = light ? 'source-over':'lighter'
  ctx.fillStyle = light?'#413ad0':'#73bfff'
  for(const [x,y,s] of stars){
    ctx.globalAlpha = s * Math.max(0,1-Math.hypot(x,y)/530)
    ctx.fillRect(x,y,s*3,s*3)
  }
  ctx.save()
  ctx.rotate(-.42+tilt)
  const gradient = ctx.createLinearGradient(-300,-120,315,120)
  ;(light?['#02769a','#047abf','#2840da','#6331cb','#9734da']:['#23faff','#1cb6ff','#3960ff','#8941ff','#f77aff']).forEach((c,i)=>gradient.addColorStop(i/4,c))
  ctx.fillStyle=ctx.strokeStyle=gradient
  for(let ring=0;ring<4;ring++){
    ctx.globalAlpha=.28
    ctx.beginPath()
    const angle = ring*.19-.24
    const radius=397+ring*20
    ctx.ellipse(0,0,radius,140+ring*48,angle,0,tau)
    ctx.stroke()
    const u=tick*.6+ring*1.7
    ctx.save()
    ctx.rotate(angle)
    ctx.globalAlpha=1
    ctx.shadowBlur=14
    ctx.shadowColor='#58caff'
    ctx.beginPath()
    ctx.arc(radius*cos(u),(140+ring*48)*sin(u),5,0,tau)
    ctx.fill()
    ctx.restore()
  }
  for(let j=1;j< latitudeCount();j++){
    const v=Math.PI*j/latitudeCount()
    const wave = cos(v*12+tick)
    ctx.beginPath()
    for(let i=0;i<=240;i++){
      const u=i*tau/240
      const r=312+34*sin(3*u+5*v+tick)*sin(v)+17*cos(7*v-2*u+tick)*sin(v)
      const z=r*sin(v)*sin(u)
      const x=r*sin(v)*cos(u)
      const y=r*cos(v)+sin(v)*(68*sin(2*u+3*v+tick)+20*cos(6*u-tick))
      const d=1300/(1300-z)
      const px=x*d,py=(y*.94+z*.22)*d
      ctx.lineTo(px,py)
      const size=z>0?2.35+wave*.72:1.45
      ctx.globalAlpha=z>0?.7:.28
      ctx.fillRect(px,py,size,size)
    }
    ctx.globalAlpha=.18+.13*wave
    ctx.stroke()
  }
  ctx.restore()
}
function latitudeCount(){return canvas.width<800?94:128}
function animate(now){
  if(!visible || !running) return
  if(now-last>46){
    tick+=Math.min(80,now-last)*.00034
    last=now
    tilt+=(target-tilt)*.1
    render()
  }
  frame=requestAnimationFrame(animate)
}
function sync(){
  cancelAnimationFrame(frame)
  control.textContent=running?'Ⅱ':'▶'
  control.setAttribute('aria-label',running?'Pause animation':'Play animation')
  if(visible && running) frame=requestAnimationFrame(animate)
}
new ResizeObserver(()=>{
  canvas.width=canvas.height=Math.min(1350,Math.round(orb.clientWidth*1.8))
  render()
}).observe(orb)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(orb)
orb.onpointermove=e=>{target=((e.clientX-orb.getBoundingClientRect().left)/orb.clientWidth-.5)*.44}
orb.onpointerleave=()=>{target=0}
control.onclick=()=>{running=!running;sync()}
reduce.onchange=()=>{running=!reduce.matches;sync()}
document.querySelector('#theme').addEventListener('click',render)
