const $ = selector => document.querySelector(selector)
const labels = [...document.querySelectorAll('[data-ko]')]
labels.forEach(el => el.dataset.en = el.textContent)
let ko = localStorage.getItem('language') === 'ko' || (localStorage.getItem('language') !== 'en' && navigator.language.startsWith('ko'))
let single = false
function diagram() {
  $('#demo').classList.toggle('single',single)
  $('#single').setAttribute('aria-pressed',String(single))
  $('#hpd').setAttribute('aria-pressed',String(!single))
  $('.explainer').textContent = single ?
    (ko ? '6개 중 2개 확정 · 신뢰도 기준을 0.90으로 정하면 robots와 skills만 확정됩니다. learn은 0.87로 기준에 조금 못 미쳐 다음 단계로 넘어갑니다.' : '2 of 6 revealed. Only “robots” and “skills” clear the 0.90 threshold. At 0.87, “learn” must wait another step.') :
    (ko ? '6개 중 4개 확정 · 신뢰도 0.60 이상인 후보 중 learn과 new는 이미 선택한 모든 토큰과 간섭이 작아 함께 확정됩니다. can은 간섭 검사에서 탈락하고 Small은 신뢰도가 낮아 보류됩니다.' : '4 of 6 revealed. Among candidates scoring at least 0.60 and below 0.90, “learn” and “new” pass every interference check. “can” fails a check and “Small” falls below 0.60.')
}
function render() {
  document.documentElement.lang = ko ? 'ko' : 'en'
  labels.forEach(el => el.textContent = ko ? el.dataset.ko : el.dataset.en)
  $('#lang').textContent = ko ? 'English' : '한국어'
  $('.toggle').setAttribute('aria-label',ko ? '디코딩 방식' : 'Decoding rule')
  diagram()
}
$('#lang').onclick = () => {ko=!ko; localStorage.setItem('language',ko?'ko':'en');render()}
$('#single').onclick = () => {single=true;diagram()}
$('#hpd').onclick = () => {single=false;diagram()}
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('pre').textContent)
    $('#copy').textContent = ko?'복사됨':'Copied'
  } catch {
    const range = document.createRange()
    range.selectNodeContents($('pre'))
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    $('#copy').textContent = ko?'선택됨':'Selected'
  }
  setTimeout(()=>$('#copy').textContent=ko?'복사':'Copy',1800)
}
render()
