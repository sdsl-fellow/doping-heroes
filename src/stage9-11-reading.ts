import type {ReadingPage} from './stage1-reading';

// One source per user-supplied lecture PDF; IDs also identify first-read rewards.
export const stage9to11ReadingSources:{stage:number;id:string;title:string;label:string;pages:ReadingPage[]}[]=[
  {
    "stage": 9,
    "id": "STAGE-9-BOOK-1",
    "title": "SRAM과 DRAM: 전하를 저장하고 읽는 법",
    "label": "자료 1 · SRAM과 DRAM: 전하를 저장하고 읽는 법",
    "pages": [
      {
        "title": "1. 하나의 메모리로 모든 일을 할 수 있을까?",
        "text": "프로세서 가까이에는 빠르고 작은 SRAM 캐시, 그다음에는 실행 중인 데이터를 담는 DRAM, 더 큰 저장 공간에는 SSD와 같은 비휘발성 저장장치가 놓입니다. 메모리 계층(memory hierarchy)은 속도, 용량, 비용을 함께 조절하는 구조입니다.\n\nSRAM과 DRAM은 모두 휘발성 메모리입니다. SRAM이 static이라고 해서 전원을 꺼도 데이터가 남는 것은 아닙니다. 반면 Flash는 전원이 제거된 뒤에도 정보를 유지하도록 설계됩니다.\n\n칩 전체가 저장 셀로만 채워지는 것은 아닙니다. 디코더, 감지 증폭기, 제어 회로에도 면적이 필요합니다. Memory array efficiency는 전체 칩 면적 중 메모리 셀이 차지하는 비율이므로, 셀 하나의 면적과 칩 전체의 효율을 구분해야 합니다.",
        "note": "핵심: 속도·용량·비휘발성·주변 회로 면적을 함께 비교합니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (1) · PDF 5–8, 17쪽",
        "label": "자료 1 · SRAM과 DRAM: 전하를 저장하고 읽는 법"
      },
      {
        "title": "2. 6T SRAM: 서로의 상태를 유지하는 인버터",
        "text": "6T SRAM 셀은 두 개의 교차 결합 인버터(cross-coupled inverters)와 두 개의 접근 트랜지스터로 이루어집니다. 인버터에는 pull-up PMOS와 pull-down NMOS가 있고, 접근 경로에는 pass-gate NMOS가 있습니다.\n\n두 저장 노드 N_1과 N_2는 안정된 상태에서 서로 반대의 논리값을 가집니다. 한 노드가 낮으면 반대쪽 인버터가 다른 노드를 높게 유지하고, 그 높은 전압이 다시 첫 노드를 낮게 유지하도록 돕습니다.\n\nWord line(WL)은 두 접근 트랜지스터를 함께 제어합니다. WL을 켜면 두 저장 노드가 각각 bit line(BL)과 상보 비트선(BL̅)에 연결됩니다. 전원이 유지되고 셀이 안정적으로 동작하는 동안에는 DRAM과 같은 주기적 refresh가 필요하지 않습니다.",
        "note": "핵심: 6T = 인버터용 트랜지스터 4개 + 접근 트랜지스터 2개입니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (1) · PDF 7–9쪽",
        "label": "자료 1 · SRAM과 DRAM: 전하를 저장하고 읽는 법"
      },
      {
        "title": "3. SRAM 읽기: 작은 전압 차이를 키운다",
        "text": "읽기 전에는 두 비트선을 V_DD로 precharge하고 같은 전압으로 맞춥니다. 이후 precharge 회로를 끄고 WL을 활성화합니다.\n\nN_1에 0, N_2에 1이 저장되어 있다고 합시다. N_1 쪽 비트선은 접근 트랜지스터와 pull-down 트랜지스터를 통해 조금 방전됩니다. 반대쪽은 높은 전압을 유지하므로 두 비트선 사이에 작은 전압 차이인 sense margin이 생깁니다.\n\nSense amplifier는 이 작은 차이를 논리 0과 1의 큰 전압 차이로 증폭합니다. 비트선이 완전히 방전될 때까지 기다리는 것이 아닙니다. 읽는 동안 저장 노드가 흔들릴 수 있으므로, 셀의 안정성을 유지하는 설계도 필요합니다.",
        "note": "핵심: precharge → WL 활성화 → 차동 신호 형성 → 감지 증폭 순서입니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (1) · PDF 9–13쪽",
        "label": "자료 1 · SRAM과 DRAM: 전하를 저장하고 읽는 법"
      },
      {
        "title": "4. SRAM 쓰기: 양의 되먹임으로 상태를 뒤집는다",
        "text": "쓰기 드라이버는 새 데이터와 그 상보 데이터를 두 비트선에 인가합니다. WL을 켜면 이 전압들이 접근 트랜지스터를 통해 저장 노드에 영향을 줍니다.\n\n처음 N_1=0, N_2=1이었다면 N_1 쪽 비트선을 높게, N_2 쪽 비트선을 낮게 구동하여 상태를 바꿀 수 있습니다. N_2가 충분히 낮아지면 반대쪽 pull-up PMOS가 켜져 N_1을 더 높입니다. N_1의 상승은 다시 N_2를 낮추는 작용을 강화합니다.\n\n이 양의 되먹임(positive feedback)이 새로운 상보 상태를 확정합니다. 읽기는 작은 신호를 감지하면서 원래 상태를 지켜야 하지만, 쓰기는 기존 상태를 넘어설 만큼 충분한 구동이 필요합니다.",
        "note": "핵심: 같은 셀이라도 읽기 안정성과 쓰기 용이성은 서로 다른 요구입니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (1) · PDF 14–16쪽",
        "label": "자료 1 · SRAM과 DRAM: 전하를 저장하고 읽는 법"
      },
      {
        "title": "5. 1T1C DRAM: 커패시터에 담은 정보",
        "text": "DRAM의 대표적인 셀은 접근 트랜지스터 하나와 저장 커패시터 하나로 이루어진 1T1C 구조입니다. WL이 트랜지스터를 제어하고, BL이 커패시터의 저장 노드(storage node, SN)에 접근합니다.\n\n저장 노드의 전압과 전하량으로 데이터를 구분합니다. 그러나 실제 셀에는 누설이 있으므로 저장 전하가 시간이 지나며 변합니다. 읽기 요청이 없더라도 주기적인 refresh가 필요한 이유입니다.\n\nSRAM은 전원이 켜진 상태에서 인버터의 되먹임으로 정보를 유지하지만, DRAM은 저장 전하를 보충해야 합니다. 이 차이는 셀의 면적, 유지 동작, 주변 회로 설계에 영향을 줍니다.",
        "note": "핵심: DRAM의 refresh는 누설로 인한 정보 손실을 막기 위한 주기적 유지 동작입니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (1) · PDF 17, 23–25쪽",
        "label": "자료 1 · SRAM과 DRAM: 전하를 저장하고 읽는 법"
      },
      {
        "title": "6. DRAM 읽기: 전하 공유가 만드는 신호",
        "text": "BL을 V_DD/2로 precharge한 뒤 WL을 켜면 저장 커패시터 C_SN과 비트선 커패시턴스 C_BL 사이에 전하 공유(charge sharing)가 일어납니다. 저장 노드가 처음 V_DD인 1 상태라면 BL 전압은 올라가고 저장 노드 전압은 내려갑니다.\n\n누설과 다른 기생 효과를 무시한 전하 보존식은 다음과 같습니다.\nC_SN V_DD + C_BL(V_DD/2) = (C_SN + C_BL)V_BL\nΔV_BL = [C_SN/(C_SN + C_BL)](V_DD/2)\n\n처음 저장 노드가 0 V인 0 상태라면 같은 이상화 조건에서 ΔV_BL의 부호가 음수가 됩니다. C_SN과 V_DD가 같을 때 C_BL이 커질수록 감지할 신호의 크기는 작아집니다.",
        "note": "핵심: 전하 공유로 생긴 작은 양·음의 전압 변화를 감지 증폭기가 판별합니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (1) · PDF 28–30쪽",
        "label": "자료 1 · SRAM과 DRAM: 전하를 저장하고 읽는 법"
      },
      {
        "title": "7. 읽은 뒤 복원하는 이유",
        "text": "DRAM을 읽으면 전하 공유 때문에 저장 노드의 전압이 원래 값에서 바뀝니다. 이것이 1T1C DRAM의 destructive read입니다. 소자를 파괴한다는 뜻이 아니라, 읽는 과정에서 저장 상태가 교란된다는 뜻입니다.\n\n감지 증폭기는 BL을 V_DD 또는 0 V로 구동합니다. 이때 WL을 켜 두면 BL을 통해 저장 커패시터도 원래 상태로 충전되거나 방전됩니다. 복원(write-back)을 마친 뒤 WL을 끄고 BL을 다시 precharge합니다.\n\n읽기 뒤의 write-back은 읽기에 따른 교란을 복구합니다. 주기적인 refresh는 시간 경과에 따른 누설 손실을 보충합니다. 두 동작은 비슷한 감지·복원 회로를 활용할 수 있지만, 필요한 이유가 다릅니다.",
        "note": "핵심: destructive read와 전하 누설을 구분하고, 복원과 refresh의 목적도 구분합니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (1) · PDF 17, 30–31쪽",
        "label": "자료 1 · SRAM과 DRAM: 전하를 저장하고 읽는 법"
      },
      {
        "title": "8. 셀의 읽기 시간과 인터페이스 대역폭",
        "text": "DRAM 칩은 bank와 더 작은 mat로 나뉘며, 각 mat에는 셀 어레이와 주변 회로가 함께 있습니다. 읽기 성능은 셀 하나의 동작뿐 아니라 병렬 구조와 데이터 전달 방식에도 영향을 받습니다.\n\nDouble-data-rate(DDR) 인터페이스는 클록의 상승 에지와 하강 에지 모두에서 데이터를 전달합니다. Prefetch와 병렬 데이터 경로는 내부 셀 동작 속도와 외부 데이터 전송률을 구분해서 설계하도록 돕습니다.\n\n따라서 인터페이스의 전송률이 높다는 사실만으로 저장 커패시터의 전하 공유 시간이 같은 비율로 줄었다고 말할 수 없습니다. Latency는 한 동작의 지연 시간, bandwidth는 단위 시간에 전달하는 데이터 양이라는 관점으로 읽으세요.",
        "note": "정리: 저장 방식 → 셀 읽기 → 감지·복원 → 어레이·인터페이스를 연결해서 이해합니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (1) · PDF 18–22, 28–31쪽",
        "label": "자료 1 · SRAM과 DRAM: 전하를 저장하고 읽는 법"
      }
    ]
  },
  {
    "stage": 9,
    "id": "STAGE-9-BOOK-2",
    "title": "Flash 메모리: 문턱전압과 NAND 어레이",
    "label": "자료 2 · Flash 메모리: 문턱전압과 NAND 어레이",
    "pages": [
      {
        "title": "1. Floating gate가 기억을 유지하는 방법",
        "text": "Floating-gate transistor에는 control gate와 채널 사이에 절연된 floating gate가 추가됩니다. Floating gate와 채널 사이에는 tunnel oxide, control gate와의 사이에는 inter-poly dielectric이 놓입니다.\n\n외부 전극에 직접 연결되지 않은 floating gate에 전하를 넣거나 빼면, 그 전하가 채널 형성에 영향을 줍니다. 절연 장벽은 저장된 전하가 쉽게 빠져나가지 않도록 하여 전원 제거 후에도 상태를 유지하게 합니다.\n\n이 자료는 강의의 NOR 및 2D NAND용 floating-gate 구조를 중심으로 설명합니다. 모든 Flash 셀이 같은 저장층이나 같은 구조를 사용한다고 확대 해석하지 마세요.",
        "note": "핵심: 전하를 저장하는 곳과 전류를 읽는 채널은 구분됩니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (2)(1) · PDF 20–22쪽",
        "label": "자료 2 · Flash 메모리: 문턱전압과 NAND 어레이"
      },
      {
        "title": "2. Program과 erase는 문턱전압을 바꾼다",
        "text": "강의의 n채널 floating-gate 셀에서 program은 floating gate에 전자를 주입합니다. 음의 저장 전하는 control gate의 양전압 효과를 일부 차폐하여 채널을 켜기 어렵게 만들고 문턱전압을 높입니다.\n\nErase는 floating gate의 전자를 제거하여 문턱전압을 낮춥니다. 높은 문턱전압 V_TH와 낮은 문턱전압 V_TL 사이의 V_R을 읽기 전압으로 선택하면, erase 상태에서는 전류가 흐르고 program 상태에서는 전류가 작아집니다.\n\n읽기는 저장 전하를 모두 꺼내어 세는 과정이 아닙니다. 저장 전하가 만든 문턱전압 차이를 채널 전류로 간접적으로 판별합니다. 0과 1의 대응은 강의의 예처럼 program=0, erase=1로 정할 수 있습니다.",
        "note": "핵심: 전자 주입 → 문턱전압 상승 → 같은 읽기 전압에서 전류 감소입니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (2)(1) · PDF 21–22, 39–41쪽",
        "label": "자료 2 · Flash 메모리: 문턱전압과 NAND 어레이"
      },
      {
        "title": "3. 커패시터 모형으로 보는 게이트 결합",
        "text": "Floating gate는 control gate, source, drain, channel과 정전용량으로 결합됩니다. 강의에서 C_k는 control gate와의 결합, C_s와 C_d는 source 및 drain과의 결합, C_g는 tunnel oxide 쪽 정전용량을 뜻합니다.\n\nSource, drain, body 전압이 모두 0 V인 일차 모형에서 다음 관계를 사용합니다.\nC_t = C_k + C_s + C_g + C_d\nV_FG = (C_k/C_t)V_CG + Q_FG/C_t\n\n전자가 저장되면 Q_FG가 음수이므로, 같은 V_CG에서 V_FG가 낮아집니다. 동일한 채널 형성 조건을 되찾으려면 더 높은 V_CG가 필요합니다. 저장 전하의 부호와 문턱전압 이동 방향을 함께 확인하세요.",
        "note": "핵심: control gate 전압 전체가 floating gate에 그대로 걸리는 것은 아닙니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (2)(1) · PDF 23–24쪽",
        "label": "자료 2 · Flash 메모리: 문턱전압과 NAND 어레이"
      },
      {
        "title": "4. 전자 주입: 장벽을 넘거나 통과한다",
        "text": "Channel hot-electron(CHE) 방식에서는 채널을 흐르는 전자 중 일부가 강한 전기장에서 충분한 에너지를 얻어 산화막 장벽을 넘어 floating gate로 들어갑니다. 강의의 예는 control gate와 drain에 높은 전압을 인가합니다.\n\nFowler–Nordheim(F-N) tunneling은 강한 산화막 전기장에서 전자가 장벽을 터널링하는 방식입니다. 전압의 극성과 인가 위치에 따라 floating gate로 전자를 넣거나 밖으로 제거할 수 있습니다.\n\nCHE와 F-N tunneling은 서로 다른 전하 이동 메커니즘입니다. 특정 예의 전압값을 모든 Flash에 적용하기보다, 어느 전극이 전기장을 만들고 전자가 어느 방향으로 이동하는지 살펴보세요.",
        "note": "핵심: CHE는 고에너지 전자의 장벽 통과, F-N은 강한 전기장에 의한 터널링입니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (2)(1) · PDF 25–27쪽",
        "label": "자료 2 · Flash 메모리: 문턱전압과 NAND 어레이"
      },
      {
        "title": "5. NAND string: 직렬 연결로 높인 밀도",
        "text": "NAND string에서는 여러 메모리 트랜지스터가 직렬로 연결됩니다. WL은 가로 방향으로 셀들의 control gate를 연결하고, BL은 string의 한쪽 끝에 연결됩니다. 다른 끝은 common source line(CSL) 쪽으로 이어집니다.\n\nString의 양끝에는 string select transistor와 ground select transistor가 있습니다. 이들은 floating-gate 저장 셀이 아니라 선택을 위한 일반 MOSFET입니다.\n\n인접한 저장 셀이 확산 영역을 공유하고 BL·SL 접점이 string 양끝에 있으므로 셀 면적을 줄일 수 있습니다. 대신 선택한 셀만으로는 전류 경로가 완성되지 않으며, 직렬로 연결된 다른 셀들의 상태도 고려해야 합니다.",
        "note": "핵심: 직렬 구조의 높은 밀도와 읽기·선택 동작의 제약을 함께 봅니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (2)(1) · PDF 28–31쪽",
        "label": "자료 2 · Flash 메모리: 문턱전압과 NAND 어레이"
      },
      {
        "title": "6. 읽지 않는 셀에도 pass voltage가 필요한 이유",
        "text": "선택한 WL에는 두 문턱전압 사이의 V_R을 걸어 해당 셀의 상태를 구분합니다. 그러나 string 안의 나머지 셀들이 꺼져 있으면 선택 셀의 상태와 관계없이 전류가 막힙니다.\n\n따라서 비선택 WL에는 높은 문턱전압 상태의 셀도 켤 수 있는 read pass voltage를 인가합니다. 선택 셀만 전류의 통과 여부를 결정하게 만드는 것입니다.\n\n강의의 예에서 erase된 선택 셀은 V_R에서 켜져 BL을 방전시키고, program된 선택 셀은 꺼져 string 전류를 억제합니다. 전체 직렬 저항과 비트선 정전용량은 읽기 지연에도 영향을 줍니다.",
        "note": "핵심: 비선택 셀을 켜는 것은 그 셀을 새로 program하려는 동작이 아닙니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (2)(1) · PDF 39–41쪽",
        "label": "자료 2 · Flash 메모리: 문턱전압과 NAND 어레이"
      },
      {
        "title": "7. Page 단위 쓰기와 block 단위 지우기",
        "text": "강의의 NAND 어레이에서 program은 page 단위로, erase는 block 단위로 이루어집니다. 같은 WL에 연결된 셀들은 page의 일부를 이루고, 여러 page가 한 block에 속합니다.\n\nProgram에서는 선택 WL에 높은 전압을 걸되, BL 조건에 따라 실제로 전자를 주입할 셀과 program을 억제할 셀을 구분합니다. Erase에서는 공통 기판과 WL의 바이어스로 block의 floating gate에서 전자를 제거합니다.\n\n따라서 NAND를 SRAM처럼 임의의 한 셀에 낮은 전압을 인가하여 자유롭게 덮어쓰는 구조로 생각하면 안 됩니다. 선택 단위와 동작 단위는 저장장치의 데이터 관리 방식에도 영향을 줍니다.",
        "note": "핵심: 읽기·program의 page 단위와 erase의 block 단위를 구분합니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (2)(1) · PDF 28, 30, 32–35, 39쪽",
        "label": "자료 2 · Flash 메모리: 문턱전압과 NAND 어레이"
      },
      {
        "title": "8. 쓰지 않을 셀은 채널 전위를 올려 보호한다",
        "text": "같은 선택 WL에 연결되어도 새로 program하면 안 되는 셀이 있습니다. Channel inhibition은 이런 셀의 채널 전위를 높여 control gate와 채널 사이의 유효 전압을 줄입니다. 이로써 전자 주입을 억제합니다.\n\nChannel self-boost는 먼저 채널을 충전한 다음 전기적으로 떠 있는 상태로 만들고, WL 전압 변화의 정전용량 결합으로 채널 전위를 더 높이는 방식입니다. 선택 트랜지스터가 꺼져 채널이 floating node가 되는 점이 중요합니다.\n\n강의의 단순화된 설명에서 핵심은 V_PGM − V_ch의 감소입니다. WL 전압이 높다는 사실만으로 모든 셀이 같은 정도로 program된다고 판단할 수 없습니다. 채널 전위도 함께 봐야 합니다.",
        "note": "정리: 저장 전하·문턱전압·직렬 경로·선택 바이어스를 연결하면 NAND 동작을 설명할 수 있습니다.\n출처: [SE] 10. Semiconductor Memory Techonlogies - Conventional Memory (2)(1) · PDF 34–38쪽",
        "label": "자료 2 · Flash 메모리: 문턱전압과 NAND 어레이"
      }
    ]
  },
  {
    "stage": 10,
    "id": "STAGE-10-BOOK-1",
    "title": "차세대 메모리의 선택과 어레이 구조",
    "label": "자료 1 · 차세대 메모리의 선택과 어레이 구조",
    "pages": [
      {
        "title": "1. 전하 이외의 상태에도 정보를 담는다",
        "text": "기존 SRAM, DRAM, Flash는 전하와 전압으로 저장 상태를 표현합니다. 차세대 비휘발성 메모리(emerging non-volatile memory, eNVM)는 저항, 자화, 강유전체 분극 등 다른 물리적 상태도 활용합니다.\n\n저항성 메모리는 높은 저항 상태(HRS)와 낮은 저항 상태(LRS)를 전기적으로 구분합니다. 다만 같은 저항 변화를 이용하더라도 PCM, RRAM, MRAM의 상태 전환 원리는 서로 다릅니다.\n\n강유전체 메모리는 분극 방향을 저장에 이용합니다. 읽기 회로에 따라 전하량, 비트선 전압, 문턱전압 또는 전류의 차이로 그 상태를 판별할 수 있습니다.",
        "note": "핵심: 저장하는 물리량과 외부 회로에서 읽는 전기 신호를 구분합니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (1) · PDF 8–12쪽",
        "label": "자료 1 · 차세대 메모리의 선택과 어레이 구조"
      },
      {
        "title": "2. 용량, 밀도, 대역폭은 같은 성능이 아니다",
        "text": "Bit capacity는 저장할 수 있는 총 데이터 양이고 density는 단위 면적당 저장할 수 있는 데이터 양입니다. 셀을 작게 만들거나 여러 층으로 적층하면 밀도를 높일 수 있지만, 주변 회로와 연결 구조도 칩 면적에 포함됩니다.\n\nRead/write bandwidth는 단위 시간에 전달할 수 있는 데이터 양입니다. 한 셀의 스위칭 시간만으로 정해지지 않으며 병렬 접근 수, 주변 회로, 인터페이스의 영향을 함께 받습니다.\n\n강의의 기술 비교는 특정 시점과 구현 조건의 비교입니다. 어떤 소자가 비휘발성이라는 이유만으로 용량, 속도, 내구성, 비용에서 동시에 가장 우수하다고 결론 내릴 수 없습니다.",
        "note": "핵심: 성능표를 읽을 때 셀 특성인지, 어레이 특성인지, 칩 전체 특성인지 확인합니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (1) · PDF 5–6, 13–15쪽",
        "label": "자료 1 · 차세대 메모리의 선택과 어레이 구조"
      },
      {
        "title": "3. 적용처에 따라 달라지는 좋은 메모리",
        "text": "메모리 계층에는 빠른 접근이 중요한 위치와 낮은 bit cost 및 큰 용량이 중요한 위치가 있습니다. 비휘발성은 유용하지만, 이 요구들을 자동으로 모두 충족하지는 않습니다.\n\n강의는 MCU의 embedded NVM과 in-memory computing을 eNVM의 주요 적용 방향으로 소개합니다. Embedded memory는 논리 회로와의 공정 통합과 사용 조건이 중요하고, 대용량 독립 메모리는 집적도와 비용도 중요합니다.\n\n선택할 때에는 보존 특성(retention), 반복 쓰기에 견디는 정도(endurance), 읽기·쓰기 성능, 전력, 면적을 함께 살펴봅니다. 한 가지 수치의 우수함만으로 기존 메모리를 모두 대체할 수 있다고 말하지 않습니다.",
        "note": "핵심: 응용의 요구를 먼저 정하고, 그 요구에 맞는 메모리와 어레이를 선택합니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (1) · PDF 13–16쪽",
        "label": "자료 1 · 차세대 메모리의 선택과 어레이 구조"
      },
      {
        "title": "4. 1T1R: 저장 소자와 선택 소자를 나눈다",
        "text": "1T1R 어레이에서는 저항성 저장 소자 하나와 선택 트랜지스터 하나를 직렬로 연결합니다. 저장 소자의 두 단자만으로 큰 어레이의 모든 셀을 독립적으로 선택하기 어렵기 때문에 선택 경로를 추가합니다.\n\nWL은 선택 트랜지스터의 게이트를 제어하고, BL과 SL의 바이어스는 저장 소자에 필요한 읽기·쓰기 전압을 제공합니다. 선택하지 않은 셀은 접근 트랜지스터를 꺼서 전류 경로를 차단합니다.\n\n저장 소자는 트랜지스터 위 금속 배선층 사이에 집적할 수 있습니다. 어느 배선층에 넣는지는 셀 면적과 BEOL 공정의 복잡성 사이에서 결정하는 설계 요소입니다.",
        "note": "핵심: 1T1R의 트랜지스터는 데이터를 저장하기보다 접근 경로를 제어합니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (1) · PDF 17–19쪽",
        "label": "자료 1 · 차세대 메모리의 선택과 어레이 구조"
      },
      {
        "title": "5. 선택 트랜지스터는 쓰기 전류도 제어한다",
        "text": "1T1R에서 WL 전압을 조절하면 선택 트랜지스터가 공급하는 전류를 제어할 수 있습니다. 이는 저항성 소자의 쓰기 전류를 제한하거나 조절하는 데 활용됩니다.\n\n저장 소자가 작은 면적이어도 충분한 쓰기 전류를 흘리려면 선택 트랜지스터의 W/L을 크게 해야 할 수 있습니다. 따라서 실제 셀 면적은 저장 물질의 크기만으로 정해지지 않습니다.\n\n강의는 1T1R의 전형적인 면적을 약 10F², 실제 설계 범위를 10~50F²의 예로 소개합니다. 여기서 F는 lithography feature size입니다. 이 수치는 모든 공정에 고정된 법칙이 아니라 쓰기 전류와 레이아웃 조건을 반영한 예입니다.",
        "note": "핵심: 쓰기 전류 요구량 → 선택 트랜지스터 크기 → 어레이 밀도로 연결됩니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (1) · PDF 19–20쪽",
        "label": "자료 1 · 차세대 메모리의 선택과 어레이 구조"
      },
      {
        "title": "6. Cross-point와 1S1R: 조밀함의 대가",
        "text": "Cross-point 어레이에서는 교차하는 두 배선 사이에 저장 소자를 배치합니다. 가로와 세로 피치를 각각 2F로 놓는 이상적 기하에서는 4F²의 셀 면적을 얻을 수 있습니다.\n\n그러나 셀마다 선택 트랜지스터가 없으면 비선택 셀들을 통한 우회 전류(sneak path)와 간섭을 고려해야 합니다. 선택 셀에 원하는 전압을 인가하는 것만으로 다른 전류 경로가 모두 사라지지는 않습니다.\n\n1S1R은 비선형 전류–전압 특성을 가진 selector를 저장 소자와 직렬로 연결합니다. 낮은 비선택 바이어스에서 전류를 억제하고, 선택 조건에서는 필요한 전류를 전달하도록 하는 것이 목표입니다.",
        "note": "핵심: 높은 집적도와 선택성은 서로 다른 문제이며, selector와 바이어스 설계가 함께 필요합니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (1) · PDF 21–23쪽",
        "label": "자료 1 · 차세대 메모리의 선택과 어레이 구조"
      },
      {
        "title": "7. V/2 방식: 선택 셀과 절반만 선택된 셀",
        "text": "강의의 set 예에서 선택 WL을 V_W, 선택 BL을 0 V로 두고, 비선택 WL과 BL을 모두 V_W/2로 둡니다. 셀 양단 전압을 WL 전압에서 BL 전압을 뺀 값으로 정의해 봅시다.\n\n선택 셀: V_W\n선택 WL 또는 선택 BL만 공유하는 half-selected 셀: V_W/2\n선택 배선을 하나도 공유하지 않는 셀: 0 V\n\nV_W/2가 충분히 작아 비선택 상태를 교란하지 않는지, 그 전압에서 누설 전류가 얼마나 흐르는지 확인해야 합니다. Bipolar switching의 reset에서는 선택 바이어스의 극성을 바꾸어 동작시킵니다.",
        "note": "핵심: half-selected 셀에는 전압이 걸리므로 비선택 셀과 같은 0 V라고 생각하면 안 됩니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (1) · PDF 22쪽",
        "label": "자료 1 · 차세대 메모리의 선택과 어레이 구조"
      },
      {
        "title": "8. V/3 방식: 낮아진 최대 비선택 전압",
        "text": "Set 예에서 선택 WL=V_W, 선택 BL=0 V, 비선택 WL=V_W/3, 비선택 BL=2V_W/3로 둡니다. 선택 셀에는 V_W가 걸립니다.\n\n선택 WL만 공유하는 셀과 선택 BL만 공유하는 셀에는 각각 +V_W/3가 걸리고, 두 비선택 배선 사이의 셀에는 −V_W/3가 걸립니다. 따라서 비선택 셀의 전압 크기는 모두 V_W/3이지만 극성은 같지 않습니다.\n\nV/2 방식보다 최대 비선택 전압의 크기는 낮아집니다. 반면 선택 배선을 공유하지 않는 셀에도 전압이 걸립니다. 실제 간섭과 소비 전력을 평가하려면 소자와 selector의 비선형 특성, 전압 극성, 어레이 크기까지 함께 고려해야 합니다.",
        "note": "정리: V/3는 비선택 전압을 줄이는 방식이지, 비선택 전류가 항상 0이 되는 방식은 아닙니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (1) · PDF 22–23쪽",
        "label": "자료 1 · 차세대 메모리의 선택과 어레이 구조"
      }
    ]
  },
  {
    "stage": 10,
    "id": "STAGE-10-BOOK-2",
    "title": "상변화·저항·자화·분극으로 저장하는 기억",
    "label": "자료 2 · 상변화·저항·자화·분극으로 저장하는 기억",
    "pages": [
      {
        "title": "1. PCM: 결정 상태와 비정질 상태의 저항 차이",
        "text": "Phase change memory(PCM)는 물질의 결정질(crystalline) 상태와 비정질(amorphous) 상태 사이의 전환을 이용합니다. 강의의 대표 재료는 Ge–Sb–Te 계열 GST입니다.\n\n결정질은 원자가 장거리 질서를 갖는 상태로 낮은 저항에 대응하고, 비정질은 원자 배열이 불규칙한 상태로 높은 저항에 대응합니다. 데이터를 읽을 때는 이 저항 차이를 이용합니다.\n\n상태를 바꾸는 핵심은 물질 안의 온도 이력입니다. 전류에 의한 Joule heating으로 온도를 조절하므로, 전기 펄스의 높이뿐 아니라 길이와 냉각 과정까지 중요합니다.",
        "note": "핵심: PCM에서 set은 결정화로 LRS, reset은 비정질화로 HRS를 만드는 동작입니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (2)(1) · PDF 3–6쪽",
        "label": "자료 2 · 상변화·저항·자화·분극으로 저장하는 기억"
      },
      {
        "title": "2. PCM 펄스: 녹이는 것과 결정화하는 것은 다르다",
        "text": "Reset은 짧고 높은 펄스로 물질을 용융 온도 이상으로 가열한 뒤 빠르게 식히는 quench를 이용합니다. 원자들이 규칙적인 위치로 돌아갈 시간이 부족하면 비정질 상태가 남습니다.\n\nSet은 결정화가 가능한 온도로 올린 뒤 충분한 시간을 주어 재결정화를 유도합니다. 강의의 set 펄스는 reset보다 낮은 진폭과 긴 지속 시간을 갖습니다.\n\n천천히 전압이나 전류를 바꾸는 quasi-DC sweep은 빠른 quench를 구현하지 못할 수 있습니다. 따라서 큰 전류가 한 번 흘렀다는 사실만으로 reset이 일어났다고 판단하지 않습니다.",
        "note": "핵심: reset에는 용융과 급랭, set에는 결정화할 시간과 온도가 필요합니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (2)(1) · PDF 4–6쪽",
        "label": "자료 2 · 상변화·저항·자화·분극으로 저장하는 기억"
      },
      {
        "title": "3. RRAM: 전도 경로를 만들고 약하게 한다",
        "text": "강의에서 다루는 filamentary RRAM은 두 전극 사이의 절연층에 전도 필라멘트를 형성하거나 끊어 저항을 바꿉니다. Set으로 전도 경로를 만들면 저항이 낮아지고, reset으로 경로를 약화하거나 끊으면 저항이 높아집니다.\n\nOxRAM의 대표 모형에서는 산소 공공이 전도 경로 형성에 관여합니다. 산소 이온의 이동과 공공의 생성·소멸이 필라멘트를 변화시킵니다. CBRAM에서는 Ag나 Cu와 같은 활성 전극에서 유래한 금속 이온과 금속성 필라멘트가 핵심입니다.\n\n두 경우 모두 저항이 바뀌지만 이동하는 종과 전도 경로의 성격은 다릅니다. 모든 RRAM을 같은 금속 필라멘트 모형으로 설명하지 마세요.",
        "note": "핵심: 강의의 OxRAM은 산소 공공, CBRAM은 활성 금속에서 유래한 필라멘트로 구분합니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (2)(1) · PDF 11–13쪽",
        "label": "자료 2 · 상변화·저항·자화·분극으로 저장하는 기억"
      },
      {
        "title": "4. Forming과 다중 레벨 동작",
        "text": "많은 초기 RRAM 셀에는 처음 전도 경로를 만드는 forming 과정이 필요합니다. 강의의 예에서는 이후 set/reset보다 높은 전압을 사용합니다. 다만 모든 재료와 구조에서 forming 조건이 같거나 반드시 필요한 것은 아닙니다.\n\nSet 중 compliance current를 조절하면 필라멘트 형성을 제한하거나 조절할 수 있습니다. Reset 전압을 달리하여 잔류 필라멘트와 전극 사이의 gap을 바꾸는 방법도 다중 레벨 구현에 활용됩니다.\n\n서로 다른 저항값을 한 번 얻는 것만으로 안정적인 다중 비트 메모리가 완성되는 것은 아닙니다. 상태 간 구분, 반복 변동, 보존 특성, 읽기 회로를 함께 고려해야 합니다.",
        "note": "핵심: forming은 초기화, set/reset은 이후 상태 전환이며 전류 제한도 쓰기 조건의 일부입니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (2)(1) · PDF 14–17쪽",
        "label": "자료 2 · 상변화·저항·자화·분극으로 저장하는 기억"
      },
      {
        "title": "5. MRAM: 자화 방향을 저항으로 읽는다",
        "text": "MRAM의 핵심 소자는 magnetic tunnel junction(MTJ)입니다. 얇은 터널 장벽을 사이에 둔 두 자성층으로 구성되며, 강의는 CoFeB 계열 자성층과 MgO 장벽을 예로 듭니다.\n\n한 층은 기준 자화 방향을 유지하고, 다른 층의 자화는 바뀔 수 있습니다. 대표적인 MTJ에서 두 자화가 평행하면 낮은 저항 R_P, 반평행하면 높은 저항 R_AP로 구분됩니다.\n\nTMR = (R_AP − R_P)/R_P\n이 저항 대비는 감지 여유와 연결됩니다. 저항 차이가 작을수록 읽기 회로가 작은 신호 차이와 변동을 구분해야 합니다.",
        "note": "핵심: MRAM은 자화 상태를 저장하고 MTJ의 저항 차이로 읽습니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (2)(1) · PDF 18–21쪽",
        "label": "자료 2 · 상변화·저항·자화·분극으로 저장하는 기억"
      },
      {
        "title": "6. MRAM의 쓰기 방식과 감지 회로",
        "text": "강의는 field switching MRAM, spin-transfer-torque(STT) MRAM, spin-orbit-torque(SOT) MRAM을 소개합니다. 이들은 자화 방향을 바꾸는 구동 방식과 전류 경로가 다릅니다.\n\n저장 상태를 읽는 기본 관점은 MTJ의 저항 차이입니다. 쓰기 방식이 달라져도 자성층, 터널 장벽, 기준층과 자유층의 역할을 먼저 구분하면 구조를 이해하기 쉽습니다.\n\n소자 선택에는 쓰기 전류, 면적, 속도, 보존 특성과 읽기 여유가 함께 영향을 줍니다. 강의에서 MRAM의 비교적 작은 on/off ratio를 지적하는 이유도 감지 회로 설계와 연결되기 때문입니다.",
        "note": "핵심: field switching·STT·SOT를 모두 외부 자기장만으로 쓰는 동일한 방식으로 보지 않습니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (2)(1) · PDF 18–23쪽",
        "label": "자료 2 · 상변화·저항·자화·분극으로 저장하는 기억"
      },
      {
        "title": "7. 강유전체: 전기장을 없애도 남는 분극",
        "text": "강유전체는 외부 전기장이 없어도 자발 분극을 가질 수 있고, 적절한 전기장을 인가하면 분극 방향을 바꿀 수 있습니다. 강의의 히스테리시스 곡선에서 전기장을 0으로 되돌려도 남는 분극이 remanent polarization입니다.\n\n전통적인 charge-based 1T1C FeRAM은 읽기 펄스에 대한 분극 전환 전하의 차이를 BL 전압 차이로 감지합니다. 저장 분극을 바꾸는 읽기 방식에서는 이후 복원이 필요합니다. 강의의 C_0·C_1 표기는 읽기 과정의 서로 다른 전하 응답을 등가적으로 설명합니다.\n\n비휘발성은 전원 제거 후에도 정보가 유지되는 성질이고, non-destructive read는 읽어도 저장 상태가 유지되는 성질입니다. 두 성질을 같은 뜻으로 사용하지 마세요.",
        "note": "핵심: 분극을 저장한다는 공통점만으로 모든 강유전체 메모리의 읽기 방식이 같지는 않습니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (2)(1) · PDF 24–27, 30–31쪽",
        "label": "자료 2 · 상변화·저항·자화·분극으로 저장하는 기억"
      },
      {
        "title": "8. FeFET과 2T 구조는 무엇을 읽을까?",
        "text": "FeFET은 강유전체 분극으로 채널의 문턱전압을 바꾸고, 그 결과 생기는 읽기 전류 차이로 상태를 구분합니다. 강의의 FeMFET 역시 분극에 의한 문턱전압 이동과 읽기 전류를 연결해 설명합니다.\n\n강의의 2T-1C와 2T-nC FeRAM은 읽기 경로와 쓰기 경로를 나누고, floating node의 전압 차이를 읽기 트랜지스터의 전류 차이로 변환합니다. 여러 커패시터를 공유하는 구조에서는 개별 plate line 등 선택 바이어스도 중요합니다.\n\n트랜지스터 수가 늘었다는 사실만으로 모든 읽기가 비파괴적이라고 단정할 수 없습니다. 읽기 중 강유전체에 걸리는 전압과 분극 전환 여부를 따로 살펴야 합니다. 구조 비교에는 sense margin, endurance, retention, scalability를 함께 사용합니다.",
        "note": "핵심: 저장 원리, 선택 방식, 감지 신호를 분리해서 비교합니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (2)(1) · PDF 30–31쪽",
        "label": "자료 2 · 상변화·저항·자화·분극으로 저장하는 기억"
      },
      {
        "title": "9. 3차원 적층: 같은 평면 위에 더 많은 셀",
        "text": "차세대 메모리의 집적도를 높이는 방법에는 cross-point 어레이를 여러 층 쌓는 방식과 수직 방향으로 셀을 배열하는 방식이 있습니다. 2차원 셀 면적을 줄이는 것과 3차원으로 저장층을 늘리는 것은 서로 다른 설계 방향입니다.\n\n강의의 연구 사례에는 3D RRAM, 적층 FeFET, 강유전체 커패시터 기반 적층 메모리가 포함됩니다. 저장 기능뿐 아니라 in-memory computing과 여러 종류의 소자를 결합한 집적 사례도 제시됩니다.\n\n층수가 늘어도 주변 회로, 셀 선택, 배선 연결, 제조 조건의 제약이 사라지지는 않습니다. 강의의 개별 시제품 성능을 모든 3D 메모리에 공통된 보장값으로 사용하지 않고, 해당 구조와 조건의 결과로 읽습니다.",
        "note": "핵심: 3D 적층의 목표는 밀도 향상이며, 이를 실현하려면 선택·연결·공정 문제도 해결해야 합니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (2)(1) · PDF 8–10, 32–38쪽",
        "label": "자료 2 · 상변화·저항·자화·분극으로 저장하는 기억"
      },
      {
        "title": "10. 저장 상태에서 읽기 신호까지 연결하기",
        "text": "PCM: 결정질·비정질 상태 → 저항 차이\n필라멘트형 RRAM: 전도 경로의 형성·약화 → 저항 차이\nMRAM: 자화의 상대 방향 → MTJ 저항 차이\n강유전체 메모리: 분극 상태 → 전하·전압·문턱전압·전류 차이\n\n비슷한 읽기 신호가 관측되더라도 저장 상태를 바꾸는 물리는 다릅니다. PCM의 quench, RRAM의 이온 이동, MRAM의 자화 전환, 강유전체의 분극 반전을 구분하세요.\n\n응용에 맞는 선택은 저장 소자 하나의 속도만으로 끝나지 않습니다. 선택 소자, 감지 여유, 반복 쓰기, 보존 특성, 집적도를 함께 비교해야 합니다. 이것이 자료 1의 어레이 구조와 자료 2의 소자 원리를 연결하는 방법입니다.",
        "note": "정리: 무엇을 저장하고, 무엇으로 바꾸며, 어떤 신호로 읽는지 세 가지 질문으로 비교합니다.\n출처: [SE] 11. Semiconductor Memory Techonlogies - Emerging Memories (2)(1) · PDF 3–6, 11–20, 24–31쪽",
        "label": "자료 2 · 상변화·저항·자화·분극으로 저장하는 기억"
      }
    ]
  },
  {
    "stage": 11,
    "id": "STAGE-11-BOOK-1",
    "title": "고전압과 저손실을 위한 전력 소자",
    "label": "자료 1 · 고전압과 저손실을 위한 전력 소자",
    "pages": [
      {
        "title": "1. 정보 처리에서 에너지 변환으로",
        "text": "전력 반도체는 전기 에너지의 흐름을 제어하고 변환하는 스위치와 정류기로 사용됩니다. AC–DC, DC–DC, DC–AC, AC–AC 변환 회로에서 요구하는 전압, 전류, 주파수에 맞추어 소자를 선택합니다.\n\n이상적인 스위치는 켜졌을 때 전압 강하가 0이고, 꺼졌을 때 전류가 0이며, 상태 전환에 시간이 걸리지 않습니다. 실제 소자는 도통 저항, 누설, 유한한 스위칭 시간 때문에 손실이 발생합니다.\n\n따라서 높은 차단 전압, 낮은 도통 손실, 낮은 스위칭 손실을 함께 고려해야 합니다. 전압을 잘 견디는 소자가 모든 조건에서 가장 효율적인 소자는 아닙니다.",
        "note": "핵심: 전력 소자는 높은 전압·전류를 다루면서 손실을 줄이도록 설계합니다.\n출처: [SE] 12. Power Semiconductor Devices · PDF 5–13쪽",
        "label": "자료 1 · 고전압과 저손실을 위한 전력 소자"
      },
      {
        "title": "2. Drift region은 왜 약하게 도핑할까?",
        "text": "고전압 전력 소자에는 전압을 지탱하기 위한 낮은 도핑 농도의 drift region이 사용됩니다. 꺼진 상태에서 공핍층과 전기장이 이 영역에 분포하며 큰 외부 전압을 지탱합니다.\n\n전통적인 실리콘 소자에서 더 높은 차단 전압을 얻으려면 일반적으로 더 두껍고 더 낮게 도핑된 drift region이 필요합니다. 그러나 켜진 상태에서는 이 영역이 전류 경로의 저항으로 작용합니다.\n\n차단 전압을 높이는 설계가 도통 저항을 늘릴 수 있다는 trade-off가 생깁니다. 접합, 채널, 전극을 잘 만드는 것과 함께 drift region의 두께·도핑·재료를 선택해야 하는 이유입니다.",
        "note": "핵심: off 상태의 전압 지지와 on 상태의 전류 전달을 같은 영역이 담당합니다.\n출처: [SE] 12. Power Semiconductor Devices · PDF 14–16, 21–24쪽",
        "label": "자료 1 · 고전압과 저손실을 위한 전력 소자"
      },
      {
        "title": "3. Schottky diode: 빠른 다수 캐리어 정류",
        "text": "Schottky barrier diode(SBD)는 금속과 반도체 drift region 사이의 비선형 접촉을 이용합니다. 강의의 순방향 전류는 주로 다수 캐리어가 Schottky 장벽을 넘어가는 thermionic emission으로 설명됩니다.\n\n소수 캐리어의 저장이 크지 않기 때문에 빠른 스위칭과 작은 reverse recovery current에 유리합니다. 다만 이것이 실제 소자에 모든 과도 전류나 손실이 전혀 없다는 뜻은 아닙니다.\n\n실리콘 SBD에서 차단 전압을 높이기 위해 drift region 저항이 커지면 도통 손실도 증가합니다. 강의는 이를 완화하는 서로 다른 방향으로 PiN의 conductivity modulation과 SiC의 높은 임계 전기장을 소개합니다.",
        "note": "핵심: SBD의 빠른 스위칭은 큰 소수 캐리어 저장이 없다는 점과 연결됩니다.\n출처: [SE] 12. Power Semiconductor Devices · PDF 14–15쪽",
        "label": "자료 1 · 고전압과 저손실을 위한 전력 소자"
      },
      {
        "title": "4. PiN diode: 캐리어 주입으로 저항을 낮춘다",
        "text": "PiN 정류기는 낮게 도핑된 두꺼운 영역을 포함한 PN 접합 구조로 역방향 전압을 지탱합니다. 강의의 punch-through 구조에서는 항복 전에 공핍층이 drift region 전체를 지나 N⁺ 영역까지 도달합니다.\n\n순방향에서는 주입된 전자와 정공이 drift region의 전도도를 높여 저항을 낮출 수 있습니다. 이를 conductivity modulation이라고 합니다. 도핑 원자를 새로 넣는 동작이 아니라, 동작 중 이동 캐리어 농도가 증가하는 효과입니다.\n\n순방향 전압 강하는 접합의 전압 강하와 drift region의 저항성 전압 강하를 함께 포함합니다. 주입 캐리어는 저항을 낮추는 데 유리하지만, 스위칭 시 제거해야 할 저장 전하와도 연결됩니다.",
        "note": "핵심: 높은 차단 전압과 낮은 도통 손실 사이의 균형을 캐리어 주입으로 개선합니다.\n출처: [SE] 12. Power Semiconductor Devices · PDF 15–16쪽",
        "label": "자료 1 · 고전압과 저손실을 위한 전력 소자"
      },
      {
        "title": "5. VMOS에서 VDMOS로: 채널을 만드는 방법",
        "text": "수직 전력 MOSFET은 source에서 drift region을 거쳐 반대쪽 drain으로 이어지는 전류 경로를 사용합니다. 초기 VMOS는 V자 홈을 이용했지만, 제조 난도와 홈 끝의 날카로운 모서리에 따른 신뢰성·항복 문제가 있었습니다.\n\nVDMOS는 평면 게이트와 double-diffusion 공정을 사용합니다. P-base와 N⁺ source의 측방 확산 길이 차이로 짧은 채널을 만듭니다.\n\n게이트 전압이 문턱전압보다 높아지면 P-base 표면에 반전 채널이 생겨 N⁺ source와 N형 drift region을 연결합니다. 꺼진 상태에서는 P-base와 drift region의 역바이어스 접합이 높은 drain 전압을 지탱합니다.",
        "note": "핵심: 채널은 켜짐을 제어하고, drift region은 높은 전압을 지탱합니다.\n출처: [SE] 12. Power Semiconductor Devices · PDF 17–19쪽",
        "label": "자료 1 · 고전압과 저손실을 위한 전력 소자"
      },
      {
        "title": "6. UMOS: 트렌치 옆면의 채널",
        "text": "UMOS에서는 N⁺ source와 P-base를 지나 drift region까지 트렌치를 만들고, 산화막과 게이트 전극을 넣습니다. 양의 게이트 바이어스를 인가하면 트렌치 옆면의 P-base 표면에 수직 반전 채널이 형성됩니다.\n\n강의의 UMOS 구조는 VDMOS의 JFET 영역을 제거하고 더 작은 cell pitch를 가능하게 합니다. 단위 면적당 채널이 늘어나면 specific channel resistance를 줄이는 데 유리합니다.\n\n하지만 전체 on-resistance는 채널 저항만으로 정해지지 않습니다. 채널을 개선한 효과가 얼마나 큰지는 drift region 등 나머지 직렬 성분의 비중에도 달려 있습니다.",
        "note": "핵심: 작은 셀 피치와 높은 채널 밀도는 채널 저항 감소와 연결됩니다.\n출처: [SE] 12. Power Semiconductor Devices · PDF 20–22쪽",
        "label": "자료 1 · 고전압과 저손실을 위한 전력 소자"
      },
      {
        "title": "7. On-resistance는 전류 경로 전체의 합",
        "text": "전력 MOSFET의 전류는 접촉부, source 영역, 채널, 축적 영역, drift region, substrate 등을 통과합니다. 강의의 저항 모형은 이 전류 경로의 성분들을 직렬로 더합니다.\n\n전체 R_ON에서 특정 성분이 작아져도 다른 성분이 지배적이면 총저항의 개선은 제한됩니다. 높은 차단 전압용 실리콘 MOSFET에서는 두껍고 낮게 도핑된 drift region의 저항 비중이 커질 수 있습니다.\n\n저항성 도통을 단순화하면 같은 전류에서 손실은 I²R에 비례합니다. 따라서 저항 감소는 유리하지만, 전압 정격과 스위칭 요구를 충족하는 범위 안에서 평가해야 합니다.",
        "note": "핵심: 전체 전류 경로의 병목이 어디인지 확인한 뒤 구조 개선의 효과를 판단합니다.\n출처: [SE] 12. Power Semiconductor Devices · PDF 21–22쪽",
        "label": "자료 1 · 고전압과 저손실을 위한 전력 소자"
      },
      {
        "title": "8. 같은 차단 전압이라면 SiC가 다른 이유",
        "text": "SiC는 실리콘보다 높은 임계 전기장(critical electric field)을 활용할 수 있습니다. 같은 차단 전압을 목표로 할 때 더 얇고 더 높게 도핑된 drift region을 사용할 수 있어 해당 영역의 저항을 크게 줄이는 데 유리합니다.\n\n강의는 4H-SiC가 실리콘과 같은 차단 전압을 더 높은 도핑 농도에서 달성할 수 있음을 보여 줍니다. 허용되는 도핑 농도가 높아지면 필요한 공핍 폭과 drift region 두께도 줄일 수 있습니다.\n\n비교 조건은 같은 차단 전압입니다. 단순히 도핑을 높이면 어떤 재료에서도 차단 성능과 저항이 동시에 좋아진다고 해석하지 마세요. 핵심은 재료의 임계 전기장이 다르다는 점입니다.",
        "note": "핵심: 높은 임계 전기장 → 얇고 높은 도핑의 drift region → 낮은 drift 저항입니다.\n출처: [SE] 12. Power Semiconductor Devices · PDF 22–24쪽",
        "label": "자료 1 · 고전압과 저손실을 위한 전력 소자"
      },
      {
        "title": "9. SiC에서는 double implantation을 쓴다",
        "text": "SiC에서는 높은 온도에서도 도펀트의 확산 속도가 매우 작습니다. 따라서 실리콘 VDMOS에 쓰는 전통적인 double-diffusion 방법을 그대로 적용하기 어렵습니다.\n\n강의의 평면 SiC MOSFET은 P-base와 N⁺ source의 이온 주입 위치를 서로 어긋나게 배치하여 채널을 만듭니다. Double-implant 공정에서 DIMOSFET이라는 이름이 나옵니다.\n\n전기적 동작 원리가 비슷하더라도 재료 특성이 바뀌면 제조 방법도 달라집니다. Stage 6에서 배운 MOS 채널을 이해한 다음, 채널 길이와 도핑 영역을 실제로 어떻게 형성하는지 연결해서 보세요.",
        "note": "핵심: VDMOS의 double diffusion과 SiC DIMOSFET의 double implantation을 구분합니다.\n출처: [SE] 12. Power Semiconductor Devices · PDF 19, 25쪽",
        "label": "자료 1 · 고전압과 저손실을 위한 전력 소자"
      },
      {
        "title": "10. IGBT: MOS 제어와 양극성 전도를 결합한다",
        "text": "기본 IGBT는 전력 MOSFET과 비슷하지만, 아래쪽 N⁺ 영역 대신 P⁺ collector 영역을 사용합니다. MOS 채널을 통한 전자 전류가 PNP 동작을 구동하여 P⁺ collector에서 정공 주입을 촉진합니다.\n\n주입된 캐리어는 drift region의 conductivity modulation을 일으켜 저항을 낮춥니다. 이에 따라 높은 전류를 낮은 on-state 전압 강하로 전달하는 데 유리합니다. 동시에 저장 캐리어의 제거도 스위칭에서 고려해야 합니다.\n\nIGBT에는 P⁺ collector–N형 drift region–P-base–N⁺ emitter의 네 층으로 이루어진 기생 thyristor 경로가 존재합니다. 이것이 latch-up하지 않도록 억제해야 게이트로 전류를 제어하는 정상 동작을 유지할 수 있습니다.",
        "note": "정리: SiC는 재료의 임계 전기장, IGBT는 캐리어 주입에 의한 전도도 변조로 drift 저항 문제에 접근합니다.\n출처: [SE] 12. Power Semiconductor Devices · PDF 26–27쪽",
        "label": "자료 1 · 고전압과 저손실을 위한 전력 소자"
      }
    ]
  }
];
