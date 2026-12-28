const $=s=>document.querySelector(s)
const svg=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`
const link=(href,title,main=false)=>`<a class="btn ${main?'primary':''}" target="_blank" rel="noopener" href="${href}">${title}</a>`
const arrow='<span class="arrow" aria-hidden="true">↗</span>'
const labels=[...document.querySelectorAll('[data-en]')]
labels.forEach(el=>el.dataset.ko=el.textContent)
let en=localStorage.getItem('language')==='en'
const t=s=>Array.isArray(s)?s[Number(en)]:s
const tr=(ko,eng)=>en?eng:ko
function scene(p,i){
  const [,asset,alt]=p.scenes[i]
  if(p.org==='EE405')return `<span class="shot ${asset}"><img src="${p.image}" alt="${t(alt)}"></span>`
  return `<img class="experiment" src="${asset}" alt="${i?t(alt):t(p.alt)}">`
}
function cover(p){
  return `<div class="cover">${p.scenes?scene(p,p.org==='EE405'?3:0):`<img src="${p.image}" alt="${t(p.alt)}">`}</div>`
}
function card(p){
  const meta=`<div class="metadata"><b>${p.org}</b><span>${t(p.date)}</span></div>`
  return `<button class="card" data-project="${p.id}">${cover(p)}
    <div class="copy">${meta}<h3>${t(p.name)} ${arrow}</h3>
    <p>${t(p.summary)}</p>
    ${p.lab?`<div class="byline">${tr('연구 인턴','Research intern')} · ${tr('지도교수','Advisor')} ${p.advisor}</div>`:`<div class="tags">${p.stack.split(' · ').slice(0,3).map(s=>`<span>${s}</span>`).join('')}</div>`}
    </div></button>`
}
function render(){
  document.documentElement.lang=en?'en':'ko'
  labels.forEach(el=>el.textContent=en?el.dataset.en:el.dataset.ko)
  $('#name').innerHTML=tr('신무진 <span>Mujin Shin</span>','Mujin Shin <span>신무진</span>')
  $('#lang').textContent=tr('EN','KO')
  $('#lang').setAttribute('aria-label',tr('English','한국어'))
  $('#dismiss').setAttribute('aria-label',tr('닫기','Close'))
  $('.cards').innerHTML=projects.filter(p=>p.lab).map(card).join('')
  $('.course-list').innerHTML=projects.filter(p=>!p.lab).map(card).join('')
}
function media(p){
  if(p.scenes){
    const i=p.org==='EE405'?3:0
    return `<figure class="gallery"><div class="scene">${scene(p,i)}</div>
    <div class="scene-nav" role="group" aria-label="${tr('실험 장면 선택','Choose a scene')}">${p.scenes.map(([label],j)=>`<button type="button" data-scene="${j}" aria-pressed="${i===j}">${t(label)}</button>`).join('')}</div>
    <figcaption><span aria-live="polite">${t(p.scenes[i][2])}</span><small>${t(p.credit)}</small></figcaption></figure>`
  }
  if(p.table)return `<table><caption>GSM8K · 60 ${tr('문항','questions')} · NVIDIA L4</caption><thead><tr>${p.table[Number(en)].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${p.table.slice(2).map(row=>'<tr>'+row.map(x=>`<td>${x}</td>`).join('')+'</tr>').join('')}</tbody></table>`
  return `<figure class="figure"><a href="${p.image}" target="_blank" rel="noopener"><img src="${p.image}" alt="${t(p.alt)}"></a><figcaption>${t(p.credit)}</figcaption></figure>`
}
function show(p){
  const pdf=`Mujin-Shin-Portfolio.pdf?v=hpd1#page=${p.page}`
  const github=p.github?link(p.github,svg('git')+'GitHub')+link(p.github+'/blob/main/bd3lm/adablock_analyze.py',tr('분석 코드','Analysis code')):''
  $('article').innerHTML=`<div class="metadata"><b>${p.org}</b><span>${t(p.date)}</span></div>
    <h2 id="detail">${t(p.name)}</h2><p class="subtitle" lang="en">${p.subtitle}</p>
    ${p.lab?`<a class="lab" href="${p.lab}" target="_blank" rel="noopener">${p.unit} ↗</a>`:''}
    ${p.scenes?media(p):''}
    <h4>${tr('담당한 작업','My work')}</h4><p>${t(p.work)}</p>
    ${p.scenes?'':media(p)}
    <h4>${tr('결과','Findings')}</h4><p>${t(p.result)}</p>
    <p class="tech">${p.stack}</p><div class="actions">${link(pdf,svg('file')+tr('PDF '+p.page+'쪽','PDF · KO · p. '+p.page),true)}${github}${p.table?'':link(p.image,tr('원본 이미지','Full image'))}</div>`
  if(p.scenes){
    const gallery=$('.gallery')
    gallery.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
      const i=Number(btn.dataset.scene)
      gallery.querySelectorAll('button').forEach(tab=>tab.setAttribute('aria-pressed',String(btn===tab)))
      gallery.querySelector('.scene').innerHTML=scene(p,i)
      const modal=$('dialog')
      const shift=gallery.getBoundingClientRect().top-modal.getBoundingClientRect().top-67
      if(shift<0)modal.scrollTop+=shift
      gallery.querySelector('figcaption span').textContent=t(p.scenes[i][2])
    })
  }
  $('dialog').showModal()
  $('dialog').scrollTop=0
}
$('#lang').onclick=()=>{en=!en;localStorage.setItem('language',en?'en':'ko');render()}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(b?.dataset.project){
    history.pushState({previous:location.hash},'', '#'+b.dataset.project)
    show(projects.find(p=>p.id===b.dataset.project))
  }
  if(b?.id==='dismiss')$('dialog').close()
})
$('dialog').addEventListener('click',e=>{if(e.target!==e.currentTarget)return;const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()})
render()
function route(){
 const id=location.hash.slice(1)
 const el=id==='robotics'?'rirolab-vla':id
 const target=projects.find(p=>p.id===el)
 if($('dialog').open&&(!target||id==='robotics'))$('dialog').close()
 if(target){
  const card=document.querySelector(`[data-project="${el}"]`)
  card.scrollIntoView({block:'center',behavior:'instant'})
  if(id!=='robotics')show(target)
 }else if(id==='archive'||id==='featured')$('#projects').scrollIntoView()
}
$('dialog').addEventListener('close',()=>{
 if(!$('dialog').open&&projects.some(p=>'#'+p.id===location.hash)){
   const prev=history.state?.previous
   if(typeof prev==='string')history.back()
   else history.replaceState(null,'',location.pathname+location.search)
 }
})
window.addEventListener('hashchange',route)
route()

// Project a sampled surface with a separate, fine grid behind it.
const canvas=$('#terrain'),g=canvas.getContext('2d')
function draw(){
  const w=canvas.clientWidth,h=canvas.clientHeight,scale=Math.min(3,devicePixelRatio*1.5)
  if(!w||!h)return
  canvas.width=w*scale;canvas.height=h*scale
  g.scale(w*scale/650,h*scale/350)
  const path=(points,color,weight=1)=>{
    g.beginPath()
    for(let i=0;i<points.length;i++)g.lineTo(...points[i])
    g.strokeStyle=color;g.lineWidth=weight;g.stroke()
  }
  for(let i=0;i<650;i+=16)for(let j=0;j<350;j+=16){
    g.fillStyle='rgba(52,124,104,.23)';g.fillRect(i,j,1.28,1.28)
  }
  for(const [x,y] of [[64,80],[560,32],[592,256],[128,288]]){
    path([[x-4,y],[x+4,y]],'#658c80');path([[x,y-4],[x,y+4]],'#658c80')
  }
  function project(u,v){
    const z=1.25*Math.exp(-3.8*(u-.34)**2-4.1*(v+.1)**2)+.68*Math.exp(-6*(u+.53)**2-5*(v-.06)**2)-.44*Math.exp(-4*(u+.02)**2-4*(v-.33)**2)+.13*Math.sin(5*u+v*3)
    return [330+u*227-v*86,225+v*64+u*19-z*161,z]
  }
  for(let j=0;j<=65;j++){
    const v=j/32.5-1
    const line=[]
    for(let i=0;i<=138;i++){
      const u=i/69-1
      const [x,y,z]=project(u,v)
      line.push([x,y])
      if(i%3===0&&j>0){const [x0,y0]=project(u,v-1/32.5);path([[x0,y0],[x,y]],'rgba(0,107,83,.20)',.63)}
      const k=Math.max(0,Math.min(1,(z+.2)*.77))
      g.fillStyle=`rgba(${Math.round(15+22*(1-k))},${Math.round(99+58*(1-k))},${Math.round(81+54*(1-k))},${.46+.42*k})`
      g.beginPath();g.arc(x,y,.85+.5*k,0,Math.PI*2);g.fill()
    }
    path(line,`rgba(9,130,102,${.32+.31*(j/65)})`,.8)
  }
  for(const [u,v] of [[.42,-.1],[-.56,.04],[.1,.63]]){
    const [x,y]=project(u,v)
    g.setLineDash([3,5]);path([[x,y],[x,225+v*64+u*19]],'#328d79',.85);g.setLineDash([])
    g.beginPath();g.arc(x,y,4.2,0,Math.PI*2);g.fillStyle='#00533f';g.fill();g.strokeStyle='white';g.lineWidth=1.5;g.stroke()
  }
}
new ResizeObserver(draw).observe(canvas)
draw()
