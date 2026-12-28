const $ = selector => document.querySelector(selector)
const repo = 'https://github.com/moo-jin/Epersona'
let en = location.search.includes('lang=en'), example = 0, step = 0, timer = null
const t = (ko, english) => en ? english : ko
const symbols = {
  expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
  power:'<path d="M3 21h18M6 20l4-16h4l4 16M4 8h16M2 13h20M8 14l8 6m0-6-8 6M4 8v2m16-2v2"/>',
  cloud:'<path d="M6 18a5 5 0 0 1-.4-10 7 7 0 0 1 13.3 2A4 4 0 0 1 18 18Z"/>',
  chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3"/>',
  github:'<path fill="currentColor" stroke="none" d="M12 .7a11.6 11.6 0 0 0-3.66 22.6c.58.1.8-.25.8-.56v-2.17c-3.24.7-3.91-1.37-3.91-1.37-.53-1.33-1.3-1.69-1.3-1.69-1.06-.72.08-.7.08-.7 1.17.09 1.78 1.2 1.78 1.2 1.05 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.58-.3-5.3-1.29-5.3-5.74 0-1.27.46-2.3 1.2-3.12-.12-.3-.52-1.48.12-3.07 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.84 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.59.24 2.77.12 3.07.74.82 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.17c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>',
  globe:'<circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4.2" ry="9.4"/><path d="M3 12h18"/>',
  play:'<path fill="currentColor" stroke="none" d="M5.6 4.5a1.5 1.5 0 0 1 2.3-1.3l13 7.5a1.5 1.5 0 0 1 0 2.6l-13 7.5a1.5 1.5 0 0 1-2.3-1.3Z"/>',
  pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',
  paper:'<path d="M6 2.5h8l5 5v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2ZM14 3v5h5M8 12h7M8 16h7"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
  close:'<path d="M5 5l14 14M5 19 19 5"/>',
  print:'<path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1"/>',
  chart:'<path d="M3 20V4m0 16h18M6 14l4-5 4 3 6-8M7 17v-1m5 1v-3m5 3v-5"/>',
  pulse:'<path d="M1 12h5l3-9 5 18 3-9h6"/>',
  nodes:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="M10 8 6 15m8-7 4 7M8 18h8"/>',
  fork:'<path d="M5 12h6c4 0 0-8 6-8h2m-8 8h8m-8 0c4 0 0 8 6 8h2"/><circle cx="3" cy="12" r="2"/><circle cx="21" cy="4" r="2"/><circle cx="21" cy="12" r="2"/><circle cx="21" cy="20" r="2"/>',
  flask:'<path d="M8 3h8m-6 0v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M8 14h8"/>',
  bolt:'<path d="M14 2 4 14h7l-1 8 10-12h-7Z"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'
}
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`
const methods = () => [
  [t('사건과 참여자 선정','Define the event and participants'),t('시장에 어떤 변화가 생겼는지 입력합니다. 사용자가 기업을 고르거나, 시스템이 사건과 관련된 기업을 찾고 경쟁사와 인접 산업을 추가합니다.','Describe a change in the market. Select companies directly or let the system identify relevant firms, competitors and adjacent industries.'),t('전력망 연결이 늦어지면 클라우드 기업뿐 아니라 발전사와 반도체 공급사도 협상에 참여합니다.','A grid delay brings power producers and chip suppliers into negotiations with cloud providers.')],
  [t('기업별 페르소나 구성','Build a persona for each firm'),t('공개 자료에서 기업의 사업 구조와 과거 대응, 자원 제약을 조사합니다. 각 에이전트는 이 정보를 바탕으로 자사에 중요한 목표와 선택지를 정합니다.','The system gathers public evidence about each firm’s business, past responses and constraints. Each agent uses this context to identify its priorities and options.'),t('클라우드 업체에는 가동 시점이 중요합니다. 발전사에는 증설 비용을 회수할 계약 조건이 중요합니다.','A cloud provider needs a launch date. A generator needs terms that cover the cost of new capacity.')],
  [t('기업 간 상호작용','Simulate interactions'),t('공급과 경쟁 관계를 그래프로 연결합니다. 각 라운드에서 에이전트는 자신의 이전 판단을 기억하고 상대의 공개 행동과 메시지에 대응합니다. 상대의 내부 판단은 볼 수 없습니다.','Supply and competitive ties form a graph. Each round, agents remember their own reasoning and respond to others’ public signals and messages. Other agents’ private reasoning remains hidden.'),t('발전사가 선지급을 요구하면 다음 라운드에 고객사가 이를 받아들이거나 새로운 조건을 제시할 수 있습니다.','If a generator asks for advance payment, its customer can accept or counter in the next round.')],
  [t('시나리오 비교','Compare possible outcomes'),t('라운드별 행동을 모아 병목이 어디로 옮겨갔는지, 어느 참여자가 협상력을 얻었는지 살펴봅니다. 기본·낙관·비관·충격 시나리오를 비교해 결론을 바꿀 조건을 찾습니다.','Review how bottlenecks move and who gains bargaining power. Compare baseline, upside, downside and shock scenarios to identify which assumptions change the outcome.'),t('계통 접속이 빨라진다면 전력 계약을 먼저 확보한 기업의 우위는 얼마나 지속될까요?','If grid connections accelerate, how long will early power contracts remain an advantage?')]
]

const duration=24
let elapsed=0, frame=0, playing=false
const scenes=()=>[
  ['E-Persona',t('전력이 부족해지면 누가 AI 칩을 먼저 받을까?','When power runs short, who gets AI chips first?')],
  [t('전력망 연결 지연','Grid delays'),t('신규 데이터센터의 전력망 연결이 2029년까지 밀립니다.','New data centers face a wait for grid access until 2029.')],
  ['NextEra Energy',t('발전사는 전력 우선 공급 조건으로 15% 선지급을 요구합니다.','The utility asks for 15% up front to reserve power.')],
  ['Microsoft',t('선지급을 수락하고 증설 물량에 대한 우선협상권을 얻습니다.','The cloud provider accepts and secures first rights to negotiate for more power.')],
  ['NVIDIA',t('전력을 확보한 고객에게 가속기 물량을 재배정합니다.','The chip supplier reallocates accelerators to customers with secured power.')]
]
function movieMarkup(){
  const arcs=['M152 304 Q224 28 442 158','M442 158 Q664 -20 859 146','M859 146 Q906 292 795 449','M152 304 Q408 548 795 449','M152 304 Q26 186 5 266','M795 449 Q906 275 1040 371']
  return `<figure>
    <div class="film">
      <img class="poster" src="river.png" alt="${t('해 질 무렵 강을 사이에 둔 발전소와 데이터센터','A power station and data centers along a river at twilight')}">
      <svg class="network" aria-hidden="true" viewBox="0 0 1000 562.5" fill="none" stroke="#c1fff5">
        ${arcs.map(d=>`<path d="${d}" stroke-width="1.25" opacity=".71"/><path class="spark" d="${d}" pathLength="100" stroke-dasharray="3 97" stroke-linecap="round" stroke-width="2.6"/>`).join('')}
        ${[[152,304],[442,158],[859,146],[795,449]].map(([x,y],i)=>`<g class="point" transform="translate(${x},${y})"><circle r="19" opacity=".44"/><circle r="10" fill="#46e8d5" fill-opacity=".5"/><circle r="5" fill="white"/><text y="${i===0?43:-31}" text-anchor="middle" fill="white" stroke="none">${[t('발전사','Utility'),t('전력망','Grid'),t('반도체 공급사','Chip supplier'),t('데이터센터','Data center')][i]}</text></g>`).join('')}
      </svg>
      <button class="screen" id="toggleMovie"></button>
      <div class="subtitles" aria-live="off"><span></span><strong></strong></div>
      <div class="controls"><button id="moviePlay"></button><time></time><input type="range" id="scrub" min="0" max="${duration}" step=".1" value="0" aria-label="${t('재생 위치','Playback position')}"><button id="expand" aria-label="${t('전체 화면 전환','Toggle fullscreen')}">${icon('expand')}</button></div>
    </div>
    <figcaption>${t('가상 시나리오 · 데이터센터 전력난','Illustrative scenario · Data center power shortage')}</figcaption>
  </figure>`
}
function paint(){
  const intro=elapsed===0||elapsed>=duration
  const index=elapsed<4?0:Math.min(4,1+Math.floor((elapsed-4)/5))
  const scene=scenes()[index]
  const label=playing?t('소개 일시정지','Pause introduction'):t('소개 재생','Play introduction')
  $('#toggleMovie').setAttribute('aria-label',label)
  $('#moviePlay').setAttribute('aria-label',label)
  $('#moviePlay').innerHTML=icon(playing?'pause':'play')
  $('.film').classList.toggle('cover',intro)
  $('.film').classList.toggle('running',playing)
  $('.subtitles span').textContent=intro?'':scene[0]
  $('.subtitles strong').textContent=intro?'Introducing E-Persona':scene[1]
  if(intro) $('.subtitles span').innerHTML=icon('play')
  document.querySelectorAll('.point').forEach((p,i)=>p.classList.toggle('lit',!intro&&[null,1,0,3,2][index]===i))
}
function updateClock(){
  $('#scrub').value=elapsed
  $('.film time').textContent='0:'+String(Math.floor(elapsed)).padStart(2,'0')+' / 0:24'
  document.querySelectorAll('.spark').forEach((p,i)=>p.setAttribute('stroke-dashoffset',-((elapsed*25+i*31)%100)))
}
function pauseFilm(){playing=false;cancelAnimationFrame(frame);paint()}
function toggleFilm(){
  if(playing)return pauseFilm()
  stop()
  if(elapsed>=duration)elapsed=0
  playing=true
  let last=performance.now()
  function tick(now){
    const before=elapsed
    elapsed=Math.min(duration,elapsed+Math.max(0,now-last)/1000)
    last=now
    if(!before||Math.floor(before)!==Math.floor(elapsed))paint()
    updateClock()
    if(elapsed>=duration)pauseFilm()
    else frame=requestAnimationFrame(tick)
  }
  paint()
  frame=requestAnimationFrame(tick)
}
function bindMovie(){
  $('#toggleMovie').onclick=$('#moviePlay').onclick=toggleFilm
  $('#scrub').oninput=e=>{elapsed=Number(e.target.value);paint();updateClock()}
  $('#expand').onclick=async()=>{
    const film=$('.film')
    if(document.fullscreenElement)await document.exitFullscreen()
    else if(film.classList.contains('wide'))film.classList.remove('wide')
    else try{await film.requestFullscreen()}catch{film.classList.add('wide')}
  }
  paint()
  updateClock()
}
function render() {
  document.documentElement.lang = en ? 'en':'ko'
  const title = t('멀티 에이전트 기반 기업 전략 시뮬레이션','Multi-agent simulation of corporate strategy')
  document.title = `E-Persona — ${title}`

  const research=t('연구 노트','Research Notes')
  const credits=[
    ['Haeseong Lee','4524d4793ca4807d4066eb9a07402e9ece79d4a1'],
    ['byulharang','f222ddb49ac7420ede23485d043807d652c4dbb4'],
    ['Mujin Shin','01bdb83b2b6cf40b4e3fff522416a731191ec93a']
  ]
  const abstract=t('<strong>E-Persona</strong>는 시장의 변화를 기업의 관점에서 시뮬레이션합니다. 하나의 사건을 입력하면 공급사, 고객사, 경쟁사를 찾고 기업마다 독립적인 <strong>AI 에이전트</strong>를 구성합니다. 각 에이전트는 공개 자료에서 파악한 기업의 목표와 자원 제약을 바탕으로 다음 행동을 결정합니다.','<strong>E-Persona</strong> simulates market changes from the perspective of individual firms. Given an event, it identifies suppliers, customers and competitors and assigns an independent <strong>AI agent</strong> to each firm. Each agent makes decisions based on goals and constraints drawn from public sources.')
  const interaction=t('가령 데이터센터에 전력이 부족해지면 발전사는 장기 계약을 요구할 수 있습니다. 클라우드 기업이 이 조건을 받아들이면, 반도체 공급사는 전력을 확보한 고객에게 칩을 먼저 배정할 수 있습니다. E-Persona는 이런 결정이 <strong>공급망을 따라 어떻게 이어지는지</strong> 라운드별로 보여줍니다.','Consider a power shortage at data centers. A power producer might ask for a long-term commitment. If a cloud provider accepts, a chip supplier might prioritize that customer because it can put the chips to use. E-Persona follows these <strong>decisions across the supply chain</strong>, one round at a time.')
  const limit=t('두 사례는 작동 방식을 설명하기 위해 팀이 직접 작성했습니다. 기업의 행동과 수치는 모두 가정이며 실제 발표나 예측 정확도를 측정한 실험 결과로 해석할 수 없습니다.','The team wrote these two scenarios to illustrate the mechanism. All actions and figures are hypothetical. They do not document real announcements or measure predictive accuracy.')
  const codeTitle=t('GitHub에서 소스 코드 보기','View source on GitHub')
  const actionLinks=`<div class="actions"><button class="notes">${icon('paper')}${research}</button><i>·</i><a href="${repo}/tree/lhs_integration" title="${codeTitle}" target="_blank" rel="noopener">${icon('github')}${t('코드','Code')}</a><i>·</i><a href="#demo">${icon('play')}${t('데모 갤러리','Demo Gallery')}</a></div>`
  $('#page').innerHTML=`
  <header id="home">
    <a class="back" href="../#epersona">Mujin Shin</a>
    <button id="language" aria-label="${t('Switch to English','한국어로 변경')}">${icon('globe')}${t('EN','한국어')}</button>
    <h1>E-Persona<span>${title}</span></h1>
    <a class="award" href="https://www.lifenologylab.co.kr/project/project3_Prediction_3.php" target="_blank" rel="noopener">${t('삼성생명 라이프놀로지 랩 3기 최우수상 · 공식 프로젝트 보기','Samsung Life Insurance · Lifenology Lab 2026 · Top Excellence Award · Official project page')}</a>
    <div class="credits">${credits.map(([a,id])=>`<a title="${t('GitHub에서 기여 내역 보기','View contribution on GitHub')}" target="_blank" rel="noopener" href="${repo}/commit/${id}">${a}</a>`).join('')}</div>
    <p class="creditLabel">${t('프로젝트 기여자','Project Contributors')}</p>
    ${actionLinks}
  </header>
  <main>
    ${movieMarkup()}
    <section class="reading" id="overview">
      <h2>${t('연구 개요','Abstract')}</h2><p>${abstract}</p><p>${interaction}</p>
    </section>
    <section id="method">
      <h2>${t('기업 에이전트는 어떻게 상호작용할까?','How do corporate agents interact?')}</h2>
      <div class="scheme">
        <div class="event">${icon('bolt')}${t('데이터센터 전력 부족','Data center power shortage')}</div>
        <div class="agents">
          ${[[t('발전사','Utility'),t('증설 비용 회수','Recover costs'),'power'],[t('클라우드 기업','Cloud provider'),t('전력 확보','Secure power'),'cloud'],[t('반도체 공급사','Chip supplier'),t('가속기 배정','Allocate chips'),'chip']].map(([name,reason,key])=>`<div class="agent">${icon(key)}<b>${name}</b><span>${reason}</span></div>`).join('')}
        </div>
        <div class="exchange">${t('공개 제안과 응답','Public offers and responses')}</div>
        <div class="result">${t('전력 계약이 반도체 공급 순서를 바꿀 수 있습니다.','Power contracts can change who receives chips first.')}</div>
      </div>
      <div class="reading"><p>${t('각 에이전트는 자신의 과거 선택과 내부 판단을 기억합니다. 다른 기업이 볼 수 있는 정보는 <strong>공개 행동과 메시지</strong>로 제한됩니다. 한 라운드에서 보낸 제안은 다음 라운드에 상대방에게 전달됩니다.','Each agent remembers its own choices and reasoning. Other firms can only observe <strong>public actions and messages</strong>. An offer sent in one round reaches the recipient in the next.')}</p>
      <div class="steps">${methods().map(([name,info,ex])=>`<details name="methods"><summary>${name}</summary><p>${info}</p><aside>${ex}</aside></details>`).join('')}</div></div>
    </section>
    <section id="demo">
      <h2>${t('데모 갤러리','Demo Gallery')}</h2>
      <p class="reading">${t('가상의 시장 사건을 선택하고 라운드를 넘겨 기업의 대응과 시장 변화를 비교해 보세요.','Choose a hypothetical event and step through the rounds to compare company responses and market effects.')}</p>
      <div class="choices">${scenarios(t).map((s,i)=>`<button data-example="${i}">${icon(i?'flask':'bolt')}${s.label}</button>`).join('')}</div>
      <article class="sim"><h3 id="question"></h3><p id="initial"></p>
        <div class="timeline"><div id="rounds"></div><button id="play"></button></div>
        <div id="output" aria-live="polite"></div>
      </article>
      <p class="note">${limit}</p>
    </section>
    <section id="resources" class="reading">
      <h2>${t('결과 해석과 한계','Interpreting the results')}</h2>
      <p>${t('에이전트의 선택은 참고한 자료와 참여 기업, 사건에 둔 가정에 따라 달라집니다. 예를 들어 전력망 연결이 예상보다 빨라진다면, 장기 전력 계약을 먼저 맺은 회사의 우위도 짧아질 수 있습니다. 시나리오를 비교할 때는 <strong>어떤 가정이 달라지면 결론이 바뀌는지</strong>를 함께 살펴보세요.','Agent decisions depend on the source material, selected firms and assumptions. If grid connections become available sooner than expected, the advantage of an early power contract may shrink. When comparing scenarios, ask <strong>which assumptions would change the outcome</strong>.')}</p>
    </section>
  </main>
  <footer><a href="#home">E-Persona</a>${actionLinks}</footer>`
  bindMovie()
  $('#notes').innerHTML = `<div class="sheet"><div class="dialogbar"><b>E-Persona</b><button id="print">${icon('print')}${t('인쇄','Print')}</button><button id="close" aria-label="${t('닫기','Close')}">${icon('close')}</button></div>
  <h2 id="notes-title">${research}</h2><p>${abstract}</p><p>${interaction}</p>
  ${methods().map(([a,b])=>`<h3>${a}</h3><p>${b}</p>`).join('')}
  <h3>${t('사례 해석과 한계','Interpretation and limitations')}</h3>
  <p>${t('전력난 예시에서 발전사의 계약 조건은 클라우드 기업의 전력 확보를 거쳐 반도체 공급사의 배정 기준에까지 영향을 미칩니다. 이 연결은 전력을 확보한 고객을 공급사가 우선한다는 가정에 의존합니다.','In the power example, a generator’s terms affect whether cloud firms secure power, which in turn affects chip allocation. This chain depends on the supplier prioritizing customers who have power.')}</p>
  <p>${t('공개 자료만으로 실제 기업의 내부 판단을 확인할 수는 없습니다. 자료의 범위, 모델의 해석, 참여자 선정에 따라 전개가 달라집니다. 이 페이지의 예시는 팀이 직접 작성했으며 예측 정확도를 검증하는 실험 결과로 사용할 수 없습니다.','Public sources cannot establish a firm’s private reasoning. Outcomes vary with available evidence, model interpretation and participant selection. The team wrote these examples by hand. They cannot establish predictive accuracy.')}</p></div>`
  $('#close').onclick=()=>$('#notes').close()
  $('#print').onclick=()=>window.print()
  document.querySelectorAll('.notes').forEach(b=>b.onclick=()=>{pauseFilm();stop();$('#notes').showModal();$('#notes').scrollTop=0})
  $('#language').onclick=()=>{
    pauseFilm();stop()
    const current=[...document.querySelectorAll('main section[id]')].filter(s=>s.getBoundingClientRect().top<150).pop()
    const index=[...document.querySelectorAll('details')].findIndex(d=>d.open)
    en=!en
    if(location.protocol!=='file:') history.replaceState(null,'',location.pathname+(en?'?lang=en':'')+location.hash)
    render()
    document.querySelectorAll('details').forEach((d,i)=>d.open=i===index)
    current?.id && $('#'+current.id).scrollIntoView({behavior:'instant'})
    $('#language').focus({preventScroll:true})
  }
  document.querySelectorAll('[data-example]').forEach(b=>b.onclick=()=>{stop();example=Number(b.dataset.example);step=0;loadExample()})
  $('#play').onclick=()=>{
    pauseFilm()
    if(timer) return stop()
    if(step===scenarios(t)[example].rounds.length-1) step=0
    timer=setInterval(()=>{step++;if(step===scenarios(t)[example].rounds.length-1)stop();showStep()},7500)
    showStep()
  }
  loadExample()

}
function loadExample(){
  const s=scenarios(t)[example]
  document.querySelectorAll('[data-example]').forEach((b,i)=>b.setAttribute('aria-pressed',i===example))
  $('#question').textContent=s.question
  $('#initial').textContent=s.initial
  $('#rounds').innerHTML=s.rounds.map((_,i)=>`<button>${t((i+1)+'라운드','Round '+(i+1))}</button>`).join('')
  document.querySelectorAll('#rounds button').forEach((b,i)=>b.onclick=()=>{stop();step=i;showStep()})
  showStep()
}
function stop(){clearInterval(timer);timer=null;playLabel()}
function playLabel(){
  const label=timer?t('일시정지','Pause'):step===scenarios(t)[example].rounds.length-1?t('다시 재생','Replay'):t('자동 재생','Play')
  $('#play').setAttribute('aria-label',label)
  $('#play').innerHTML=icon(timer?'pause':'play')+'<span>'+label+'</span>'
}
function showStep(){
  document.querySelectorAll('#rounds button').forEach((b,i)=>b.setAttribute('aria-pressed',step===i))
  const [title,impact,moves]=scenarios(t)[example].rounds[step]
  $('#output').innerHTML=`<h3>${title}</h3><dl>${moves.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><div class="impact">${icon('chart')}<strong>${t('시장 변화','Market effect')}</strong><span>${impact}</span></div>`
  playLabel()
}
render()
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();pauseFilm()}})
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('.film').classList.remove('wide')})
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
