const $=s=>document.querySelector(s)
const url=p=>'https://github.com/moo-jin/'+p.id
const svg=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`
const lock=p=>p.research?`<span class="lock">${svg("file")}연구 기록</span>`:''
const tags=p=>p.stack.split(' · ').slice(0,3).map(x=>`<span>${x}</span>`).join('')
const link=(href,title,main=false)=>`<a class="btn ${main?'primary':''}" target="_blank" rel="noopener" href="${href}">${title}</a>`
const other={
  'block-diffusion-llm':[['https://github.com/moo-jin/block-diffusion-llm/blob/main/results/gsm8k.csv','실험 결과'],['Mujin-Shin-Portfolio.pdf#page=2','연구 요약 PDF']],
  Epersona:[['https://e-persona-research.lanollab.chatgpt.site','프로젝트 홈페이지'],['https://github.com/moo-jin/Epersona/commit/88470fe0','기업 위키 구현']],
  ProMetaR:[['https://github.com/mlvlab/ProMetaR','원본 저장소']],
  'RAG-project':[['https://github.com/moo-jin/RAG-project/commit/2ee228ba','기여 내역']]
}
function frame(p,i=0) {
  const [label,asset,alt]=p.scenes[i]
  if(p.id==='ee405-cube-delivery') return `<span class="shot ${asset}"><img src="${p.image}" alt="${i===3?p.alt:alt}"></span>`
  return `<img class="experiment ${i===1?'trial':''}" src="${asset}" alt="${i===0?p.alt:alt}">`
}
function roboticsGallery(p) {
  const start=p.id==='ee405-cube-delivery'?3:0
  return `<figure class="gallery">
    <div class="scene">${frame(p,start)}</div>
    <div class="scene-nav" role="group" aria-label="실험 장면 선택">${p.scenes.map(([label],i)=>`<button type="button" data-scene="${i}" aria-pressed="${start===i}">${label}</button>`).join('')}</div>
    <figcaption><span aria-live="polite">${p.scenes[start][2]}</span><small>${p.credit}</small></figcaption>
  </figure>`
}
const projectCard=p=>`<button class="card" data-project="${p.id}">
<div class="cover">${p.study?frame(p,p.id==='ee405-cube-delivery'?3:0):`<img src="${p.image}" alt="">`}</div>
<div class="metadata">${p.study?p.role:p.cat}<i></i>${p.date.slice(0,4)}${lock(p)}</div>
<h3>${p.name}</h3><p>${p.summary}</p><div class="tags">${tags(p)}</div>${p.credit?`<span class="credit">${p.credit}</span>`:''}</button>`
$('#featured .cards').innerHTML=projects.slice(0,3).map(projectCard).join('')
$('.robots').innerHTML=projects.filter(p=>p.study).map(projectCard).join('')
let active='전체'
const filters=['전체',...new Set(projects.map(p=>p.cat)),'연구 기록']
$('.filters').innerHTML=filters.map(name=>`<button>${name}</button>`).join('')
function render(){
  document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===active))
  const q=$('#q').value.trim().toLowerCase()
  const result=projects.filter(p=>(active==='전체'||active===p.cat||(active==='연구 기록'&&p.research))&&[p.name,p.id,p.cat,p.role,p.stack,p.summary,p.work,p.keywords].join(' ').toLowerCase().includes(q))
  $('#total').textContent=result.length
  $('.records').innerHTML=result.map(p=>`<button class="row" data-project="${p.id}"><span class="date">${p.date}</span><span class="repo">${p.name}${lock(p)}</span><span class="desc">${p.summary}</span><span class="kind">${p.role}</span><span class="plus" aria-hidden="true">+</span></button>`).join('')||'<div class="empty">조건에 맞는 기록이 없습니다. <button id="clear">검색 초기화</button></div>'
}
$('#q').oninput=render
function show(p){
  const sources=p.study?[["Mujin-Shin-Portfolio.pdf#page="+(p.id==='rirolab-vla'?3:4),svg('file')+'프로젝트 PDF'],[p.image,'원본 이미지']]:[[url(p),svg('git')+'GitHub'],...(p.path?[[url(p)+'/'+p.path,p.link]]:[]),...(other[p.id]||[])]
  const chart=p.id==='block-diffusion-llm'?`<table><caption>GSM8K 60문항 · NVIDIA L4</caption><thead><tr><th>생성 방식</th><th>정답 수</th><th>평균 시간</th></tr></thead><tbody><tr><td>고정 32토큰</td><td>54/60</td><td>4.3초</td></tr><tr><td>AdaBlock v2</td><td>54/60</td><td>5.3초</td></tr></tbody></table>`:''
  $('article').innerHTML=`<div class="metadata">${p.date}<i></i>${p.role}${lock(p)}</div><h2 id="detail">${p.name}</h2><p class="tech">${p.stack}</p>
  ${p.problem?`<h4>문제</h4><p>${p.problem}</p>`:''}
  ${p.work?`<h4>기여한 부분</h4><p>${p.work}</p>`:''}
  <h4>${p.work?'결과':'저장소 상태'}</h4><p>${p.result}</p>${chart}
  ${p.note?`<aside>${p.note}</aside>`:''}<div class="actions">${sources.map(([href,name],i)=>link(href,name,i===0)).join('')}</div>
  `
  if(p.study){
    $('article .tech').insertAdjacentHTML('afterend',roboticsGallery(p))
    const gallery=$('.gallery')
    gallery.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
      const index=Number(btn.dataset.scene)
      gallery.querySelectorAll('button').forEach(tab=>tab.setAttribute('aria-pressed',String(btn===tab)))
      gallery.querySelector('.scene').innerHTML=frame(p,index)
      const modal=$('dialog')
      const shift=gallery.getBoundingClientRect().top-modal.getBoundingClientRect().top-67
      if(shift < 0)modal.scrollTop+=shift
      gallery.querySelector('figcaption span').textContent=p.scenes[index][2]
    })
  }
  $('dialog').showModal()
  $('dialog').scrollTop=0
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(b?.dataset.project)show(projects.find(p=>p.id===b.dataset.project))
  if(b?.parentNode===$('.filters')){active=b.textContent;render()}
  if(b?.id==='clear'){$('#q').value='';active='전체';render();$('#q').focus()}
  if(b?.id==='dismiss')$('dialog').close()
})
$('dialog').addEventListener('click',e=>{if(e.target!==e.currentTarget)return;const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()})
render()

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
