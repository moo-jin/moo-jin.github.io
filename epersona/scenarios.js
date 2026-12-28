// Editorial summaries of demo_scenarios/power_crunch.json and pharma_patent_cliff.json.
// Each round contains its title, its market effect and selected actions, in Korean and English.
function scenarios(t) {
  return [
    {
      label: t('데이터센터 전력난', 'Data center power'),
      question: t('전력이 부족해지면 누가 AI 반도체를 먼저 받을까?', 'When power runs short, who gets AI chips first?'),
      initial: t('AI 학습 수요가 급증해 신규 데이터센터가 전력망에 연결되려면 2029년까지 기다려야 한다고 가정합니다.', 'Suppose a surge in AI training pushes the wait for new data center grid connections out to 2029.'),
      rounds: [
        [t('전력 선점 경쟁', 'The race for power'),t('전용 전력 계약 가격이 시장가보다 20~30% 높아집니다.', 'Dedicated power contracts carry a 20–30% premium over the market rate.'),[
          ['Microsoft',t('NextEra와 1.2GW 규모의 20년 전력 계약을 발표하고 발전소 옆에 데이터센터 세 곳을 짓기로 합니다.', 'Announces a 20-year, 1.2 GW deal with NextEra and chooses three sites near power plants.')],
          ['Amazon',t('Vistra와 원전 인근 부지를 협상하고 물류 시설의 여유 전력을 데이터센터에 돌립니다.', 'Negotiates a site near a Vistra nuclear plant and diverts spare power from logistics facilities.')],
          ['NextEra Energy',t('발전 설비를 먼저 예약하는 고객에게 선지급을 요구하고 가격을 올립니다.', 'Raises prices and asks customers to pay in advance to reserve new capacity.')],
          ['NVIDIA',t('전력을 확보한 고객에게 AI 가속기를 우선 배정할 수 있다고 알립니다.', 'Signals that customers with secured power may get priority for AI accelerators.')]
        ]],
        [t('계약 조건과 착공 순서의 변화','New terms and earlier construction'),t('전력 설비부터 짓는 방식이 확산되면서 건설사에 주문이 쌓입니다.', 'Orders pile up as developers start work on power infrastructure earlier.'),[
          [t('건설사 그룹','Contractors'), t('변전과 냉각 설비 공사를 분리해 먼저 수주하고 대형 고객 두 곳에 인력을 집중합니다.', 'Takes separate early contracts for substations and cooling and prioritizes two major clients.')],
          ['Microsoft',t('물가 연동과 15% 선지급 조건을 수용하는 대신 증설 물량에 대한 우선협상권을 얻습니다.', 'Accepts inflation indexing and a 15% advance payment in exchange for first negotiation rights on added capacity.')],
          ['Amazon',t('가정용 전기요금에 비용을 전가하지 않는 계약안을 규제기관에 제출합니다.', 'Submits a plan to regulators that shields retail customers from the cost of dedicated power.')]
        ]],
        [t('반도체 배정 기준의 변화','Power determines chip allocation'),t('전력 계약을 증명할 수 있는 기업이 가속기 확보에도 유리해집니다.', 'Proof of power access now gives companies an advantage in securing accelerators.'),[
          ['NVIDIA',t('전력 확보를 입증한 고객에게 다른 고객의 가속기 물량 일부를 재배정합니다.', 'Reallocates some accelerators to customers with proof of a power supply.')],
          ['Alphabet',t('기존 재생에너지 구매 계약을 증빙으로 제출하고 자체 칩 사용도 늘립니다.', 'Submits renewable power contracts as evidence and expands use of its own chips.')],
          ['Vistra',t('Amazon의 조건을 받아들이고 남은 원전 전력은 입찰에 부칩니다.', 'Accepts Amazon’s terms and puts remaining nuclear capacity up for auction.')]
        ]],
        [t('장기 전략의 재편','Long-term plans shift'),t('클라우드 기업을 평가할 때 확보한 전력 규모가 새로운 기준으로 자리 잡습니다.', 'Secured power becomes a metric for assessing cloud providers.'),[
          ['Microsoft',t('전력, 가속기, 착공 일정을 묶은 3년 계획을 발표합니다.', 'Publishes a three-year plan aligning power, accelerators and construction.')],
          ['Amazon',t('원전 인근 시설을 조기 가동하고 다음 단계에는 소형모듈원전 옵션을 확보합니다.', 'Opens the first site early and secures a small modular reactor option for the next phase.')],
          ['NextEra Energy',t('발전 설비 증설 계획을 확대하고 데이터센터 사업 실적을 별도로 공시합니다.', 'Increases planned capacity and reports its data center business separately.')]
        ]]
      ]
    },
    {
      label:t('의약품 특허 만료','Drug patent expiry'),
      question:t('주요 의약품의 특허가 만료되면 누가 협상력을 얻을까?', 'Who gains bargaining power as drug patents expire?'),
      initial:t('2027년까지 대형 의약품 여러 개의 특허가 만료되고 후속 바이오의약품인 바이오시밀러가 시장에 진입한다고 가정합니다.', 'Suppose patents on several major medicines expire by 2027, opening the market to biosimilars.'),
      rounds:[
        [t('출시 시점을 둘러싼 경쟁','A race to launch'), t('위탁생산 장기 계약 단가가 두 자릿수 비율로 오릅니다.', 'Long-term manufacturing contract prices rise by double digits.'),[
          ['Pfizer',t('개량형 의약품 특허를 지키기 위해 소송을 시작하고 바이오 기업 인수를 발표합니다.', 'Files suit to protect reformulated drugs and announces a biotech acquisition.')],
          ['Celltrion',t('특허 만료 당일에 출시할 수 있도록 재고를 미리 확보하고 미국 판매망을 구축합니다.', 'Builds inventory and a US sales network for launch on the day of expiry.')],
          ['Samsung Biologics',t('새 공장의 생산 물량을 경쟁 입찰로 배분하고 계약 단가를 올립니다.', 'Allocates new factory capacity by competitive bidding and increases prices.')]
        ]],
        [t('보험 적용 순위의 변화','Coverage priorities change'),t('바이오시밀러의 점유율 전망이 높아지면서 오리지널 의약품의 예상 매출이 줄어듭니다.', 'Expected biosimilar uptake rises and projected sales of original drugs fall.'),[
          [t('약제비 관리업체','Benefit managers'), t('두 유형의 약을 모두 급여 목록에 올리되 바이오시밀러를 우선합니다.', 'Lists both products on formularies but gives biosimilars preferred status.')],
          ['Novartis',t('만료가 임박한 제품은 신흥시장으로 돌리고 선진시장에서는 새로운 적응증에 집중합니다.', 'Shifts drugs nearing expiry to emerging markets and pursues new indications elsewhere.')],
          ['Celltrion',t('위탁생산 조건을 수락하고 미국 식품의약국에 상호교환성 지정을 조기에 신청합니다.', 'Accepts manufacturing terms and applies early for FDA interchangeability status.')]
        ]],
        [t('생산 포트폴리오의 변화','Manufacturers diversify'), t('신약과 바이오시밀러를 모두 생산하는 위탁업체가 수요 변동에 대응할 여지를 얻습니다.', 'Serving both original drugs and biosimilars gives manufacturers more ways to absorb demand shifts.'),[
          ['Pfizer',t('인수한 후보 물질의 임상 3상 결과를 바탕으로 성장 회복 계획을 발표합니다.', 'Uses phase 3 results from an acquired drug candidate to outline a return to growth.')],
          ['Samsung Biologics',t('바이오시밀러 의존도를 낮추기 위해 오리지널 신약 위탁생산으로 사업을 넓힙니다.', 'Takes on original drugs to reduce dependence on biosimilar contracts.')]
        ]]
      ]
    }
  ];
}
