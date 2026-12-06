import './style.css'
import { invitation as i } from './config'

const openingScene = `
  <div class="opening-title"><span>Rutvik</span><i>&</i><span>Hitarthi</span></div>
  <div class="scene">
    <div class="cloud cloud-a"></div><div class="cloud cloud-b"></div>
    <div class="sun"></div>
    <div class="trees">${Array.from({length:9},(_,n)=>`<b class="tree tree-${n+1}"></b>`).join('')}<div class="flowers">${Array.from({length:12},()=>'<i></i>').join('')}</div></div>
    <div class="mandap">
      <div class="canopy"><span></span><span></span><span></span><span></span><span></span></div>
      <div class="fabric left"></div><div class="fabric right"></div>
      <div class="pillar left"></div><div class="pillar right"></div>
      <div class="strings"><i></i><i></i><i></i><i></i></div>
      <div class="stage"></div>
    </div>
  </div>
  <div class="opening-gate"></div>
`

const story = i.story.map(([tag,text])=>`
  <article class="story-card reveal" data-reveal>
    <div class="story-image"><div class="story-illustration"><span>♡</span></div></div>
    <div class="story-copy"><h3>${tag}</h3><p>${text}</p></div>
  </article>
`).join('')

const ceremonies = i.ceremonies.map(([name,place,date,time,mapUrl],index)=>`
  <article class="ceremony-card reveal" data-reveal>
    <div class="ceremony-icon">${['♢','✿','♫','♬','♥','❋'][index]}</div>
    <h3>${name}</h3>
    <a href="${mapUrl}" target="_blank" rel="noreferrer"><span>⌖</span>${place}</a>
    <div class="ceremony-time"><span>${date}</span><b>${time}</b></div>
  </article>
`).join('')

document.querySelector<HTMLDivElement>('#app')!.innerHTML=`
<div class="site">
  <section class="opening" id="opening" aria-label="Invitation cover">
    ${openingScene}
    <div class="welcome-card">
      <p>ॐ<br><strong>श्री गणेशाय नमः</strong></p>
      <p>We cordially invite you to grace the auspicious occasion of the marriage of</p>
      <button id="openInvitation" type="button">Tap to open</button>
    </div>
  </section>

  <button class="music" id="musicButton" type="button" aria-label="Play music"><span>♪</span></button>

  <main>
    <section class="names-section">
      <h1>${i.groom} <em>&</em> ${i.bride}</h1>
    </section>

    <section class="family-section">
      <article>
        <h2>${i.groomFull}</h2><p>Son of</p>
        <b>${i.groomParents[1]}</b><b>${i.groomParents[2]}</b><b>${i.groomParents[3]}</b><b class="residence">${i.groomResidence}</b>
        <div class="mini-photo groom-photo"><span>P</span></div>
      </article>
      <article>
        <h2>${i.brideFull}</h2><p>Daughter of</p>
        <b>${i.brideParents[1]}</b><b>${i.brideParents[2]}</b><b>${i.brideParents[3]}</b><b class="residence">${i.brideResidence}</b>
        <div class="mini-photo bride-photo"><span>I</span></div>
      </article>
    </section>

    <section class="date-section">
      <div class="date-illustration">
        <div class="date-filigree"></div>
        <div class="date-card">
          <div><span>Date</span><strong>--</strong></div><div><span>Month</span><strong>--</strong></div><div><span>Year</span><strong>----</strong></div>
        </div>
        <button id="revealDate" type="button"><span>Reveal the Date</span><b id="dateResult">Save the Date</b></button>
      </div>
    </section>

    <section class="story-section">
      <div class="story-topper"></div>
      ${story}
    </section>

    <section class="ceremony-section">
      <div class="ceremony-topper"></div>
      <h2>Ceremonies</h2>
      <div class="ceremony-grid">${ceremonies}</div>
    </section>

    <section class="compliments">
      <h2>With Best Compliments From:</h2>
      ${i.compliments.map(f=>`<p>${f}</p>`).join('')}
    </section>

    <footer>
      <div class="footer-leaves"></div>
      <div class="footer-message"><span>♡</span><h2>Your Presence Means the World to Us</h2><span>♡</span></div>
      <p>© ${new Date().getFullYear()} ${i.groom} & ${i.bride}</p>
      <p class="brand">Powered and secured by <strong>PRHitarthi</strong>.</p>
    </footer>
  </main>
</div>`

let audioContext:AudioContext|null=null
let nodes:OscillatorNode[]=[]
let gain:GainNode|null=null
function startMusic(){
  if(nodes.length)return
  audioContext ??= new AudioContext()
  gain=audioContext.createGain(); gain.gain.value=.018; gain.connect(audioContext.destination)
  nodes=[261.63,329.63,392,523.25].map((frequency,index)=>{
    const oscillator=audioContext!.createOscillator(); const oscGain=audioContext!.createGain()
    oscillator.type=index%2?'triangle':'sine'; oscillator.frequency.value=frequency; oscGain.gain.value=index===3?.18:.3
    oscillator.connect(oscGain); oscGain.connect(gain!); oscillator.start(); return oscillator
  })
}
function stopMusic(){nodes.forEach(n=>n.stop());nodes=[];gain?.disconnect();gain=null}

const opening=document.querySelector<HTMLElement>('#opening')!
document.querySelector('#openInvitation')?.addEventListener('click',()=>{
  startMusic();const button=document.querySelector<HTMLButtonElement>('#musicButton')!;button.classList.add('playing');button.querySelector('span')!.textContent='♫'
  opening.classList.add('opened');setTimeout(()=>opening.remove(),900)
})
const music=document.querySelector<HTMLButtonElement>('#musicButton')!
music.addEventListener('click',()=>{if(nodes.length){stopMusic();music.classList.remove('playing');music.querySelector('span')!.textContent='♪'}else{startMusic();music.classList.add('playing');music.querySelector('span')!.textContent='♫'}})
const reveal=document.querySelector<HTMLButtonElement>('#revealDate')!

function runLottery(element:HTMLElement,finalValue:string){
  const letters='0123456789JANFEBMARAPRMA JJL'
  let frame=0
  const timer=window.setInterval(()=>{
    element.textContent=Array.from({length:finalValue.length},()=>letters[Math.floor(Math.random()*letters.length)]).join('').slice(0,finalValue.length)
    frame++
    if(frame>18){window.clearInterval(timer);element.textContent=finalValue}
  },55)
}

function launchConfetti(){
  const canvas=document.createElement('canvas');canvas.className='confetti-canvas';document.body.append(canvas)
  const ctx=canvas.getContext('2d')!;canvas.width=innerWidth;canvas.height=innerHeight
  const colors=['#8b2732','#d3b45d','#f2b5bf','#6b8e75','#fff2c7']
  const pieces=Array.from({length:180},()=>({x:Math.random()*canvas.width,y:-20-Math.random()*canvas.height*.4,w:6+Math.random()*8,h:3+Math.random()*5,vx:-2+Math.random()*4,vy:2+Math.random()*4,a:Math.random()*Math.PI,color:colors[Math.floor(Math.random()*colors.length)]}))
  let ticks=0
  const animate=()=>{ctx.clearRect(0,0,canvas.width,canvas.height);pieces.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.a+=.08;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=p.color;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore()});ticks++;if(ticks<180)requestAnimationFrame(animate);else canvas.remove()};animate()
}

reveal.addEventListener('click',()=>{
  if(reveal.classList.contains('revealed'))return
  reveal.classList.add('revealed')
  const card=document.querySelector('.date-card')!
  card.classList.add('lottery')
  card.innerHTML=`<div><span>Date</span><strong>--</strong></div><div><span>Month</span><strong>---</strong></div><div><span>Year</span><strong>----</strong></div>`
  const fields=card.querySelectorAll<HTMLElement>('strong')
  setTimeout(()=>runLottery(fields[0],i.shortDate[0]),80)
  setTimeout(()=>runLottery(fields[1],i.shortDate[1]),180)
  setTimeout(()=>runLottery(fields[2],i.shortDate[2]),280)
  setTimeout(()=>{launchConfetti();document.querySelector('#dateResult')!.textContent=`${i.weekday}, ${i.date}`},1250)
})

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})
},{threshold:.12,rootMargin:'0px 0px -8% 0px'})
document.querySelectorAll<HTMLElement>('[data-reveal],.names-section,.family-section article,.date-illustration').forEach(el=>{el.classList.add('reveal');observer.observe(el)})
