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
const projectById=id=>projects.find(p=>p.id===id)
const robot=projectById('ee405-cube-delivery')
let step=3
function drawSteps(){
  $('.robot-photo').innerHTML=scene(robot,step)
  $('.steps').innerHTML=robot.scenes.map(([text],i)=>`<button data-step="${i}" aria-pressed="${step===i}">${t(text)}</button>`).join('')
}
$('.steps').onclick=e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  step=Number(btn.dataset.step)
  drawSteps()
  $('.steps').children[step].focus({preventScroll:true})
}
function entry(p){
  return `<div class="row">
    <div class="info"><b>${p.org}</b><span>${t(p.internship||p.date)}</span>
    ${p.lab?`<span>${tr('연구 인턴','Research intern')}</span><span>${tr('지도교수','Advisor')} · ${p.advisor}</span>`:''}</div>
    <div><h3><a href="#${p.id}" data-project="${p.id}">${t(p.name)} ${arrow}</a></h3>
    <p>${t(p.summary)}</p>${p.lab?`<div class="links"><a href="${p.lab}">${p.unit}</a>${p.github?`<a href="${p.github}">GitHub</a>`:''}</div>`:''}</div>
    <a class="thumb" href="#${p.id}" aria-label="${t(p.name)}"><img loading="lazy" src="${p.image}" alt="${t(p.alt)}"></a>
  </div>`
}
function render(){
  document.documentElement.lang=en?'en':'ko'
  labels.forEach(el=>el.textContent=en?el.dataset.en:el.dataset.ko)
  $('[data-ep]').href='epersona/'+(en?'?lang=en':'')+'#demo'
  $('#name').innerHTML=tr('신무진 <span lang="en">Mujin Shin</span>','Mujin Shin <span lang="ko">신무진</span>')
  $('#lang').textContent=tr('EN','KO')
  $('#lang').lang=tr('en','ko')
  $('#lang').setAttribute('aria-label',tr('English','한국어'))
  for(const id of ['#dismiss','#stop'])$(id).setAttribute('aria-label',tr('닫기','Close'))
  $('.appointments').innerHTML=projects.filter(p=>p.lab).map(entry).join('')
  $('.other-list').innerHTML=['stage-diffusion','exp-clip'].map(id=>entry(projectById(id))).join('')
  drawSteps()
}
const movie=$('#movie'), video=$('video')
$('#watch').onclick=()=>{
  movie.showModal()
  video.currentTime=0
  video.play().catch(()=>{if(video.error)$('#fallback').hidden=false})
}
video.addEventListener('error',()=>$('#fallback').hidden=false)
movie.addEventListener('close',()=>video.pause())
$('#stop').onclick=()=>movie.close()
$('#architecture').onclick=e=>{
  const box=$('#system')
  box.hidden=!box.hidden
  e.currentTarget.setAttribute('aria-expanded',String(!box.hidden))
}
function media(p){
  if(p.scenes){
    const i=p.org==='EE405'?step:0
    return `<figure class="gallery"><div class="scene">${scene(p,i)}</div>
    <div class="scene-nav" role="group" aria-label="${tr('실험 장면 선택','Choose a scene')}">${p.scenes.map(([label],j)=>`<button type="button" data-scene="${j}" aria-pressed="${i===j}">${t(label)}</button>`).join('')}</div>
    <figcaption><span aria-live="polite">${t(p.scenes[i][2])}</span><small>${t(p.credit)}</small></figcaption></figure>`
  }
  if(p.table)return `<table><caption>GSM8K · 60 ${tr('문항','questions')} · NVIDIA L4</caption><thead><tr>${p.table[Number(en)].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${p.table.slice(2).map(row=>'<tr>'+row.map(x=>`<td>${x}</td>`).join('')+'</tr>').join('')}</tbody></table>`
  return `<figure class="figure"><a href="${p.image}" target="_blank" rel="noopener"><img src="${p.image}" alt="${t(p.alt)}"></a><figcaption>${t(p.credit)}</figcaption></figure>`
}
function show(p){
  const pdf=`Mujin-Shin-Portfolio.pdf?v=cv2026c#page=${p.page}`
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
      const modal=$('#project')
      const shift=gallery.getBoundingClientRect().top-modal.getBoundingClientRect().top-67
      if(shift<0)modal.scrollTop+=shift
      gallery.querySelector('figcaption span').textContent=t(p.scenes[i][2])
    })
  }
  $('#project').showModal()
  $('#project').scrollTop=0
}
$('#lang').onclick=()=>{en=!en;localStorage.setItem('language',en?'en':'ko');render()}
const dialog=$('#project')
$('#dismiss').onclick=()=>dialog.close()
for(const el of [movie,dialog])el.addEventListener('click',e=>{
  if(e.target!==el)return
  const r=el.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()
})
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]')
  if(!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  const target=projectById(a.hash.slice(1))
  if(!target)return
  e.preventDefault()
  history.pushState({previous:location.hash},'',a.hash)
  show(target)
})
function route(){
  const id=location.hash.slice(1)
  const target=projectById(id)
  if(!target&&dialog.open)dialog.close()
  if(target){
    const a=document.querySelector(`[data-project="${id}"]`)
    const row=a.closest('.feature,.row')||a
    row.scrollIntoView({block:'center',behavior:'instant'})
    show(target)
  }else if(['Epersona','e-persona'].includes(id))$('#epersona').scrollIntoView()
  else if(id==='robotics')$('[data-project="rirolab-vla"]').scrollIntoView()
  else if(['archive','featured'].includes(id))$('#projects').scrollIntoView()
}
dialog.addEventListener('close',()=>{
  if(dialog.open||!projectById(location.hash.slice(1)))return
  if(typeof history.state?.previous==='string')history.back()
  else history.replaceState(null,'',location.pathname+location.search)
})
window.addEventListener('hashchange',route)
render()
route()
