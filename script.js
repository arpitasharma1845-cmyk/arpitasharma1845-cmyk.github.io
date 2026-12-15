const $=s=>document.querySelector(s)
const github='https://github.com/arpitasharma1845-cmyk/'
const projects=[
['Customer churn','Customer-Churn-Analysis','SQL · Excel · Python · Power BI','26.5%','Churn rate','#103f39','#9aedce',
'Customers on month-to-month plans had a 42.7% churn rate, compared with 2.8% on two-year contracts.',
'Which customers left most often?',
'I cleaned the records in Excel and SQL, explored customer segments in Python and built a Power BI dashboard. Of 7,043 customers, 1,869 left. Month-to-month plans accounted for 1,655 departures. I’d investigate early cancellations in this group before testing a retention offer.',
'<circle cx="80" cy="80" r="57" stroke-opacity=".2"/><circle cx="80" cy="80" r="57" pathLength="100" stroke-dasharray="26.54 73.46" transform="rotate(-90 80 80)"/>'],
['Mobile sales','Mobile-Sales-Analysis','Power BI · DAX · Power Query','19,150','Units sold','#e1def6','#423875',
'Apple led with 3,932 units sold, just nine ahead of Samsung across 3,835 sales records.',
'How close was the race between brands?',
'I built a Power BI report to compare sales by brand, city and time period. Samsung sold 3,923 units and OnePlus sold 3,830. With such a small gap between the two leaders, I’d look at local demand before changing inventory.',
[1672,1451,1696,1528,1625,1597,1700,1592,1521,1577,1582,1609].map((n,i)=>'<rect stroke="none" fill="currentColor" opacity="'+(i===6?1:.52)+'" x="'+(5+i*12.5)+'" y="'+(146-n/14)+'" width="8" height="'+n/14+'" rx="4"/>').join('')],
['Diwali sales','Exploratory-Data-Analysis','Python · Pandas · Seaborn','11,239','Priced records','#ffe5cf','#93411c',
'Uttar Pradesh led Diwali sales with 18.2% of the total, followed by Maharashtra and Karnataka.',
'Where did shoppers spend the most?',
'I excluded 12 rows with missing amounts and grouped the remaining purchases by state, product category and customer profile. Uttar Pradesh accounted for ₹19.37 million of ₹106.25 million in sales. I’d compare category preferences across the three leading states when planning seasonal promotions.',
[19.37,14.43,13.52].map((n,i)=>'<path stroke-linecap="round" opacity="'+(1-i*.23)+'" d="M20 '+(46+i*34)+'h'+n*6+'"/>').join('')],
['Sentiment analysis','CodeAlpha-Task-SentimentalAnalysis','Python · Pandas · Matplotlib','Text','Analysis','#d6efe8','#14634d',
'A Python workflow that counts emotion words in social posts and plots their distribution.',
'Which emotions appear in the text?',
'I cleaned the text, matched words to emotion labels and visualized the counts. These counts describe vocabulary. Sarcasm and context can change the meaning of a post.',
'<path stroke-width="6" stroke-linecap="round" d="M20 76v8m20-28v48m20-73v98m20-74v50m20-67v84m20-61v38m20-23v8"/>'],
['FaceAttend','-Face-Recognition-Attendance-System','Flask · OpenCV · PostgreSQL','Face ID','Attendance','#e1eafa','#274874',
'A class attendance app with separate dashboards for administrators, teachers and students.',
'How does a class session work?',
'Teachers take attendance and review reports for their assigned class. Students can view their own records. The web app uses OpenCV to detect faces and compare facial features.',
'<path stroke-width="6" d="M26 55V26h30m48 0h30v29m0 50v29h-30m-48 0H26v-29M50 117q30-42 60 0"/><circle stroke-width="6" cx="80" cy="65" r="20"/>','https://attendance-system-omega-ten.vercel.app/'],
['SkillTrack','skilltrack-student-dashboard','HTML · CSS · JavaScript','Study','Dashboard','#f6e6cf','#765726',
'A student dashboard that combines a task planner, monthly calendar and weekly progress charts.',
'How can students track study habits?',
'I built a browser-based planner that turns completed tasks into progress charts, streaks and study suggestions. Students can export their data. Progress stays in the current browser between visits.',
'<circle stroke-width="6" cx="80" cy="80" r="58"/><path stroke-width="8" d="M48 80l22 22 42-46"/>','https://skilltrack-student-dashboard.vercel.app/']
]
function render(filter=0){
 $('#cards').innerHTML=projects.map(([name,path,tools,num,label,bg,fg,summary,,,art],i)=>{
 if(filter && filter!==(i<4?1:2))return ''
 return `<article><div class="art" style="--bg:${bg};--fg:${fg}"><strong>${num}</strong><div class="label">${label}</div><svg aria-hidden="true" viewBox="0 0 160 160" stroke="currentColor" fill="none" stroke-width="17">${art}</svg></div>
 <div class="body"><div class="tags">${tools}</div><h3>${name}</h3><p>${summary}</p><div class="row"><button data-id="${i}" aria-label="View details for ${name}">View project →</button><a href="${github+path}">GitHub ↗</a></div></div></article>`
 }).join('')
}
render()
const filters=document.querySelectorAll('.filters button')
filters.forEach((button,i)=>button.onclick=()=>{
 filters.forEach(b=>b.setAttribute('aria-pressed',b===button))
 render(i)
})
const modal=$('dialog')
$('#cards').onclick=e=>{
 const i=e.target.dataset.id
 if(i===undefined)return
 const [name,path,tools,,,,,,question,description,,demo]=projects[i]
 $('#details').innerHTML=`<div class="tags">${tools}</div><h2 id="title">${name}</h2><strong>${question}</strong><p>${description}</p><div class="actions"><a class="btn" href="${github+path}">View GitHub ↗</a>${demo?'<a class="btn outline" href="'+demo+'">Live app ↗</a>':''}</div>`
 modal.showModal()
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
function menu(open){
 $('nav').classList.toggle('open',open)
 $('#toggle').setAttribute('aria-expanded',open)
 $('#toggle').textContent=open?'×':'☰'
}
$('#toggle').onclick=()=>menu(!$('nav').classList.contains('open'))
$('nav').onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})

// Project each row of a mathematical surface from back to front.
const ctx=$('canvas').getContext('2d')
ctx.scale(2,2)
let mode=0
function draw(){
 ctx.clearRect(0,0,700,500)
 const {sin,cos,exp}=Math
 let peak=[0,500]
 function point(i,j){
  const u=i/90,v=j/76
  const hill=(a,b,w,h)=>exp(-(((u-a)/w)**2+((v-b)/h)**2))
  const z=[
   260*hill(.58,.44,.19,.23)+122*hill(.22,.64,.16,.21)+92*hill(.87,.72,.14,.24)+48*hill(.19,.1,.2,.2),
   185*(.55+.45*cos(12*u+4*v))*sin(3.14*v)+75*hill(.64,.38,.3,.28),
   210*exp(-4*(u-.48)**2-4*(v-.5)**2)*(.65+.35*cos(21*Math.hypot(u-.48,v-.5)))
  ][mode]
  const x=267+404*u-235*v,y=218+105*u+151*v-z
  if(z>(peak[2]||0))peak=[x,y,z]
  return [x,y]
 }
 let last
 for(let j=0;j<=76;j++){
  const line=Array.from({length:91},(_,i)=>point(i,j))
  if(last){
   ctx.beginPath()
   line.forEach(p=>ctx.lineTo(...p))
   for(let i=90;i>=0;i--)ctx.lineTo(...last[i])
   ctx.closePath()
   ctx.fillStyle='#e0f4eb'
   ctx.fill()
   ctx.strokeStyle='#138778'
   ctx.lineWidth=.82
   ctx.beginPath()
   line.forEach((p,i)=>{ctx.moveTo(...last[i]);ctx.lineTo(...p)})
   ctx.stroke()
  }
  ctx.beginPath()
  line.forEach(p=>ctx.lineTo(...p))
  ctx.strokeStyle='#007568'
  ctx.lineWidth=1.12
  ctx.stroke()
  last=line
 }
 const [x,y]=peak
 ctx.strokeStyle='#db652c'
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+34,y-40);ctx.lineTo(x+70,y-40);ctx.stroke()
 ctx.fillStyle='#994215';ctx.font='bold 13px monospace';ctx.fillText('MAX',x+77,y-36)
 for(const r of [13,6]){
  ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=r===6?'#f46c2f':'#f46c2f42';ctx.fill()
 }
}
draw()
$('#next').onclick=()=>{
 mode=(mode+1)%3
 $('#fig').textContent='Fig. 0'+(mode+1)+'  /  '+['Gaussian peaks','Cosine ridges','Radial waves'][mode]
 draw()
}
