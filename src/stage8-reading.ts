import type {ReadingPage} from './stage1-reading';

// One lecture, one book. Preserve the existing completion ID and reward.
export const stage8ReadingSources:{stage:number;id:string;title:string;label:string;pages:ReadingPage[]}[]=[
 {
  stage:8,
  id:'STAGE-8-BOOK-1',
  title:'Advanced Logic: 게이트에서 3차원 집적까지',
  label:'자료 1 · Advanced Logic: 게이트에서 3차원 집적까지',
  pages:[
   {
    title:'1. 더 작게 만드는 것만으로 충분할까?',
    text:'CMOS는 nMOSFET과 pMOSFET을 함께 사용하여 논리 회로를 구성합니다. Advanced Logic 기술의 목표는 소자의 치수를 줄이는 데서 끝나지 않습니다. Performance, Power, Area, Cost를 함께 개선해야 하며, 강의에서는 이를 PPAC로 정리합니다.\n\n성능에는 채널 저항뿐 아니라 콘택트와 배선의 저항도 영향을 줍니다. 전력에는 동작 전압, 기생 정전용량, 누설 전류가 관여합니다. 면적을 줄이는 과정에서 공정 단계와 설계 복잡도가 늘면 비용이 증가할 수 있습니다.\n\n따라서 트랜지스터를 더 많이 집적했다고 해서 성능이나 전력 효율이 같은 비율로 좋아지는 것은 아닙니다. 무엇이 개선되었고 어떤 제약이 남았는지 함께 살펴보는 것이 이 도시의 학습 목표입니다.',
    note:'핵심: PPAC는 성능·전력·면적·비용을 함께 보는 기준입니다.\n출처: Advanced Logic Technology · 김현우 · PDF 5, 7, 26쪽'
   },
   {
    title:'2. 성능 개선의 세 방향',
    text:'강의는 소자 성능 개선을 세 방향으로 정리합니다. 켜졌을 때의 전류인 On-Current를 높이고, Short Channel Effects를 줄이며, Parasitic RC components를 낮추는 것입니다.\n\n이동도와 게이트의 채널 제어 능력은 구동 전류에 영향을 줍니다. DIBL과 subthreshold swing은 짧은 채널에서 누설과 스위칭 특성을 평가하는 지표입니다. 콘택트·소스/드레인·배선의 저항과 주변 구조 사이의 정전용량도 회로 성능에 영향을 줍니다.\n\n채널 이동도를 높이는 기술과 배선의 기생 정전용량을 낮추는 기술은 같은 문제를 해결하지 않습니다. 구동 전류가 개선되어도 다른 부분이 병목으로 남을 수 있으므로, 소자와 연결 구조를 함께 최적화해야 합니다.',
    note:'핵심: I_ON 증가, 단채널 효과 감소, 기생 R·C 감소를 구분합니다.\n출처: Advanced Logic Technology · 김현우 · PDF 7, 9–10, 20, 26쪽'
   },
   {
    title:'3. Strain으로 캐리어 이동을 돕는다',
    text:'Strained Technology는 채널에 기계적 변형을 주어 캐리어 수송 특성을 개선하는 방법입니다. 강의는 PMOS의 정공 이동도와 NMOS의 전자 이동도를 각각 높이는 공정 사례를 소개합니다.\n\nPMOS 사례에서는 SiGe 소스/드레인 구조를 이용하여 채널에 압축 응력(compressive stress)을 줍니다. NMOS 사례에서는 tensile stress liner 등의 공정을 통해 인장 변형(tensile strain)을 형성합니다.\n\n이 사례의 핵심은 응력의 종류와 채널 구조를 캐리어 특성에 맞추는 것입니다. 같은 변형을 어떤 방향으로 주어도 전자와 정공의 이동도가 똑같이 좋아진다는 뜻은 아닙니다. Strain에 의한 이동도 개선과 기생 저항 감소도 구분해야 합니다.',
    note:'핵심: 강의의 PMOS는 압축 응력, NMOS는 인장 변형을 활용합니다.\n출처: Advanced Logic Technology · 김현우 · PDF 11–12쪽'
   },
   {
    title:'4. High-k: 얇은 전기적 두께와 누설의 균형',
    text:'게이트 절연막을 얇게 하면 게이트와 채널 사이의 정전 결합을 강화할 수 있습니다. 그러나 기존 SiO₂ 계열 막을 물리적으로 지나치게 얇게 만들면 게이트 누설이 커집니다.\n\nHigh-k는 유전율이 큰 절연체입니다. 같은 면적에서 정전용량은 유전율이 클수록 커지고 막 두께가 두꺼울수록 작아진다는 관계를 이용합니다. 큰 유전율을 활용하면 필요한 정전용량을 확보하면서 물리적 막 두께를 더 두껍게 선택할 수 있습니다.\n\n강의의 HKMG 사례는 high-k 절연막과 metal gate를 함께 사용해 전기적 두께를 줄이고 게이트 누설을 억제하는 방향을 보여 줍니다. 물리적 두께와 전기적으로 환산한 두께를 같은 값으로 생각하지 마세요.',
    note:'핵심: high-k는 게이트 정전 결합을 확보하기 위한 절연막 기술입니다.\n출처: Advanced Logic Technology · 김현우 · PDF 13–14쪽'
   },
   {
    title:'5. Metal gate: 폴리실리콘 공핍을 줄인다',
    text:'폴리실리콘 게이트에서는 바이어스 조건에 따라 게이트 내부에도 공핍 영역이 생길 수 있습니다. Gate Poly Depletion은 게이트와 채널 사이의 정전 결합을 약하게 만드는 요인입니다.\n\n강의는 이 효과를 C_poly, C_ox와 채널 측 정전용량이 직렬로 연결된 모형으로 설명합니다. 직렬 연결에 유한한 정전용량이 추가되면 전체 유효 정전용량은 작아집니다. 절연막만 개선해도 폴리실리콘 공핍에 의한 손실은 남을 수 있습니다.\n\nMetal gate는 폴리실리콘 게이트의 공핍 문제를 해소하는 역할을 합니다. HKMG에서 high-k는 절연막 재료, metal gate는 전극 재료의 변화입니다. 두 구성 요소의 목적을 구분해 이해해야 합니다.',
    note:'핵심: high-k와 metal gate는 서로 다른 원인의 정전 결합 손실을 개선합니다.\n출처: Advanced Logic Technology · 김현우 · PDF 13–15쪽'
   },
   {
    title:'6. Planar에서 FinFET으로',
    text:'평면형 MOSFET에서는 주로 채널 위쪽의 게이트가 채널을 제어합니다. 채널이 짧아지면 소스와 드레인의 영향이 상대적으로 커져 게이트만으로 전류를 제어하기 어려워집니다.\n\nFinFET은 채널을 얇고 높게 세운 fin 형태로 만듭니다. 강의의 tri-gate 구조에서는 게이트가 fin의 위쪽과 양쪽 옆면에 걸쳐 채널을 제어합니다. 더 많은 면에서 채널에 전계를 가하는 구조입니다.\n\n이러한 구조 변화의 핵심은 gate controllability를 높이는 데 있습니다. 단채널 효과를 억제하면서 전류 밀도와 동작 전압을 개선할 여지를 만들지만, 구조 변경만으로 모든 누설이나 기생 성분이 사라지는 것은 아닙니다.',
    note:'핵심: FinFET은 여러 면에서 채널을 제어하여 단채널 효과를 줄입니다.\n출처: Advanced Logic Technology · 김현우 · PDF 16–18쪽'
   },
   {
    title:'7. FinFET의 폭은 왜 계단식으로 바뀔까?',
    text:'강의의 직사각형 tri-gate fin에서 fin 하나의 유효 채널 폭은 다음과 같이 근사합니다.\nW_eff = 2H_fin + W_fin\n양쪽 측면의 높이 두 개와 윗면의 폭을 합한 값입니다. 이 폭은 전류가 흐르는 방향의 채널 길이와 다른 치수입니다.\n\nFin의 높이와 폭이 공정에서 정해져 있으면, 회로 설계자는 주로 fin 개수를 바꾸어 소자의 구동 능력을 조절합니다. 두 개와 세 개 사이에 fin을 임의의 소수 개만큼 넣을 수는 없으므로 설계 가능한 폭이 이산적으로 변합니다.\n\nFin을 추가하면 배치 공간과 n형·p형 소자 사이 간격도 고려해야 합니다. 소자의 유효 폭과 셀이 평면에서 차지하는 면적은 서로 관련되지만 같은 양은 아닙니다.',
    note:'핵심: 고정된 fin 치수에서는 fin 개수가 채널 폭 선택의 단위를 만듭니다.\n출처: Advanced Logic Technology · 김현우 · PDF 18–19쪽'
   },
   {
    title:'8. Nanosheet GAA: 둘러싸고 쌓는다',
    text:'Nanosheet FET은 얇은 시트 모양의 채널을 여러 층으로 쌓고, 게이트가 각 채널을 둘러싸는 Gate-All-Around(GAA) 구조를 사용합니다. 여러 채널 면을 제어하는 방향을 FinFET보다 더 확장한 구조입니다.\n\n강의는 세 가지 장점을 제시합니다. 적층된 nanosheet를 이용한 유효 폭 확보, 단채널 제어 개선, 그리고 sheet 폭 조절에 따른 회로 설계의 유연성입니다.\n\nFin 개수에 크게 의존하는 FinFET과 달리 nanosheet는 sheet 폭도 설계 변수로 활용합니다. 다만 공정과 설계 규칙의 제약까지 없어지는 것은 아닙니다. 또한 한 트랜지스터의 채널 여러 장을 쌓는 것과 NMOS·PMOS 두 소자를 쌓는 것은 다른 구조입니다.',
    note:'핵심: nanosheet의 채널 적층과 CFET의 상보 소자 적층을 구분합니다.\n출처: Advanced Logic Technology · 김현우 · PDF 19, 22쪽'
   },
   {
    title:'9. 기생 저항과 정전용량도 줄여야 한다',
    text:'실제 전류 경로에는 채널 외에도 콘택트, 소스/드레인, 배선의 저항이 포함됩니다. 강의는 Schottky Barrier Height(SBH) 감소, 대체 금속, 열처리 개선 등을 기생 저항을 줄이는 접근으로 소개합니다.\n\n게이트와 콘택트 사이, 배선과 배선 사이에는 기생 정전용량이 생깁니다. 이를 줄이는 방향으로 low-k 절연체와 air spacer 등을 활용합니다.\n\n게이트 절연막에는 강한 채널 제어를 위한 high-k가, 기생 결합을 줄이고 싶은 위치에는 low-k가 사용될 수 있습니다. 둘은 모순이 아닙니다. 어느 위치의 정전용량을 키우거나 줄이려는지에 따라 재료 선택의 목적이 달라집니다.',
    note:'핵심: 게이트의 유용한 정전 결합과 주변 구조의 기생 정전 결합을 구분합니다.\n출처: Advanced Logic Technology · 김현우 · PDF 10, 13–15, 20쪽'
   },
   {
    title:'10. 평면 집적의 제약: CPP와 Cell Height',
    text:'강의에서 CPP는 Contacted Poly Pitch, CH는 Cell Height를 뜻합니다. CPP는 게이트와 콘택트 배치에 관련된 피치이고, CH는 표준 셀이 차지하는 높이를 나타냅니다. 여기서 Cell Height는 fin이나 nanosheet의 물리적 높이와 다릅니다.\n\n셀 면적을 줄이려면 소자 하나의 채널뿐 아니라 콘택트와 배선이 들어갈 공간도 줄여야 합니다. CPP와 CH를 계속 축소하는 데에는 배치와 연결상의 제약이 따릅니다.\n\n이 때문에 강의는 Planar → FinFET → GAA-FET 이후의 방향으로 3D stacking을 제시합니다. 평면에서 나란히 놓던 소자를 수직으로 배치하여 footprint를 줄이려는 접근입니다.',
    note:'핵심: footprint는 평면에서 차지하는 면적이며, 수직 높이와 구분합니다.\n출처: Advanced Logic Technology · 김현우 · PDF 18, 21–22쪽'
   },
   {
    title:'11. CFET: NMOS와 PMOS를 수직으로',
    text:'Complementary FET(CFET)은 서로 상보적인 NMOS와 PMOS를 수직으로 쌓는 구조입니다. 기존의 가로 배치를 세로 배치로 바꾸어 평면 면적을 줄이는 것이 핵심입니다.\n\nNanosheet FET에서 여러 sheet를 쌓는 것은 한 소자의 채널을 여러 층으로 구성하는 것입니다. CFET은 NMOS와 PMOS라는 두 종류 소자의 배치 관계를 바꿉니다. 두 단계의 적층을 혼동하지 마세요.\n\n강의는 약 50%의 footprint 감소 가능성을 소개하며 서로 다른 셀 레이아웃 사례를 보여 줍니다. 이는 모든 회로가 정확히 절반 면적이 되거나 속도가 두 배가 된다는 보장은 아닙니다. 실제 이득은 콘택트와 배선 배치 등에도 영향을 받습니다.',
    note:'핵심: CFET의 직접적인 구조 이득은 상보 소자 적층에 따른 footprint 감소입니다.\n출처: Advanced Logic Technology · 김현우 · PDF 21–22, 25–26쪽'
   },
   {
    title:'12. 소자 배치와 후면 전력 공급',
    text:'CFET에서는 위아래 소자에 전원을 공급하고 신호를 연결하는 방법도 중요합니다. 강의는 PMOS의 응력을 유지하기 위한 NMOS-on-PMOS 배치 경향을 소개합니다. 이는 소개된 개발 방향이며 모든 CFET의 필수 배치를 뜻하지는 않습니다.\n\nBPR은 Buried Power Rail, BSC는 Backside Contact, BSPDN은 Backside Power Delivery Network입니다. 각각 매립된 전원 레일, 후면 콘택트, 후면 전력 공급망에 해당하며 서로 같은 부품의 이름은 아닙니다.\n\nBSPDN은 전력 공급을 후면으로 분리하여 전면에 신호 배선을 위한 공간을 확보하는 방향입니다. 후면을 활용하더라도 소자까지 이어지는 전원 연결의 저항과 공정 통합 문제는 별도로 해결해야 합니다.',
    note:'핵심: 전력 공급 경로와 신호 배선 공간을 함께 설계합니다.\n출처: Advanced Logic Technology · 김현우 · PDF 23, 25–26쪽'
   },
   {
    title:'13. Monolithic에서 Sequential integration으로',
    text:'강의의 CFET roadmap은 Monolithic CFET에서 Sequential CFET으로 이어지는 개발 방향을 제시합니다. Sequential integration은 적층할 소자들의 공정을 분리하여 공정 선택의 유연성을 높이는 접근으로 소개됩니다.\n\n공정을 분리하면 서로 다른 소자나 재료에 맞는 조건을 선택할 여지가 생깁니다. 그러나 이미 형성된 구조가 이후 공정의 열과 처리 조건을 견뎌야 하므로 thermal budget과 통합 조건은 계속 중요합니다.\n\n강의는 추가 미세화를 위한 새로운 채널 재료와 stacked 2D material도 제시합니다. 이것은 향후 기술 방향에 관한 내용입니다. 모든 공정에서 이미 채택된 구조나 확정된 도입 시점으로 받아들이지 마세요.',
    note:'핵심: 공정 유연성이 증가해도 적층 공정의 제약이 없어지지는 않습니다.\n출처: Advanced Logic Technology · 김현우 · PDF 24–26쪽'
   },
   {
    title:'14. 작아진 면적을 실제 성능으로 연결하기',
    text:'CFET의 footprint가 줄어도 회로 성능이 자동으로 좋아지는 것은 아닙니다. 강의는 깊은 전원 비아 등의 MOL 저항, 높은 공정 복잡도, thermal budget, 이종 집적을 주요 과제로 제시합니다.\n\n적층 구조에서는 self-heating과 radiation effects 같은 신뢰성 문제도 평가해야 합니다. 소자를 수직으로 배치해도 각 소자의 채널 길이를 줄일 때 겪는 한계까지 함께 사라지는 것은 아닙니다.\n\nStrain과 HKMG는 캐리어 수송과 게이트 결합을, FinFET과 GAA는 채널 제어를, CFET은 상보 소자의 배치를 개선합니다. 콘택트·배선·전력 공급망까지 함께 조정하여 PPAC의 실제 이득을 확보하는 것이 Advanced Logic 개발의 핵심입니다.',
    note:'생각해 보기: 면적은 줄었지만 속도가 기대만큼 좋아지지 않았다면 어떤 저항과 공정·신뢰성 문제를 살펴봐야 할까요?\n출처: Advanced Logic Technology · 김현우 · PDF 25–26쪽'
   }
  ].map(page=>({...page,label:'자료 1 · Advanced Logic: 게이트에서 3차원 집적까지'}))
 }
];
