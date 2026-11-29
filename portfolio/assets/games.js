window.PROFILE = { name: "", role: "게임 시스템 기획", line: "직접 만든 게임의 기획서와, 플레이를 검증한 뒤 고친 보완 기획서를 함께 싣습니다.", email: "", github: "https://github.com/TOaPQ", resume: "" };
window.GROUPS = [
  { key: "main", label: "대표작" },
  { key: "major", label: "주요 작업" },
  { key: "etc", label: "그 외 작업" }
];
window.GAMES = [
  { id: "showdown", title: "SHOWDOWN", sub: "서부극 파티게임", genre: "파티 · 결투 · 베팅", year: "2026.10 ~ 11", role: "1인 제작", tier: "main", group: "main", playUrl: "",
    docUrl: "docs/showdown.html", revUrl: "docs/showdown-rev.html",
    image: "assets/media/showdown.jpg", thumb: "assets/media/showdown-thumb.jpg", video: "assets/media/showdown.mp4",
    intro: "주점에서 종목을 뽑아 두 명이 출전하고, 나머지는 그 승부에 돈을 거는 서부극 파티게임입니다. 최대 8명이 함께 하고, 혼자 할 때는 AI가 빈자리를 채웁니다.",
    summary: {
      goal: "누가 출전하든 모두가 매 판에 참여하고, 한 게임이 평균 20분에 끝나는 파티게임",
      fun: "출전하면 실력으로, 구경할 때는 베팅으로 승부에 끼어든다",
      flow: ["종목 추첨: 결투, 무법자 소탕, 병 맞추기 중 하나", "두 명이 출전하고 나머지는 베팅. 모두 베팅하면 3초 뒤 진행", "경기 후 정산. 출전자는 승리 1, 패배 0.5를 받음", "목표 금액에 먼저 닿거나 14판 뒤 보유금 1위가 승리"],
      rules: ["판 수 상한 14판", "목표 금액 = 인원 × 10 (시작 자금 10)", "배당 = min(3.00, 1 ÷ 확률)", "파산해도 출전 보상으로 다시 베팅", "누가 나가면 AI가 자리와 보유금을 이어받음"],
      revise: "시뮬레이션으로 한 게임이 2시간을 넘는 것을 확인하고, 판 수 상한과 목표 금액을 다시 정해 평균 20분으로 맞췄다"
    } },
  { id: "ramen", title: "나의 인생 라멘가게", sub: "주문 해석 요리 시뮬레이션", genre: "퍼즐 · 시뮬레이션", year: "2026.09", role: "8인 팀 · 주문 해석 규칙, 정확도·정산 규칙", tier: "main", group: "major", playUrl: "",
    docUrl: "docs/ramen.html", revUrl: "docs/ramen-rev.html",
    image: "assets/media/ramen.jpg", thumb: "assets/media/ramen-thumb.jpg", shots: ["assets/media/ramen-02_order.jpg", "assets/media/ramen-03_title.jpg", "assets/media/ramen-04_closing.jpg", "assets/media/ramen-05_settlement.jpg"], repo: "https://github.com/TwincleStakey/Team_ramen", videoUrl: "https://youtu.be/pF59wLZO8Vk",
    intro: "손님이 사투리나 군대 말투로 돌려 말하는 주문을 알아듣고 그대로 라멘을 만드는 게임입니다. 8인 팀에서 주문 해석 퍼즐 규칙과 정확도·정산 규칙을 맡았습니다.",
    summary: {
      goal: "속도가 아니라 '무엇을 주문했는지 이해하는 것'으로 승부하는 요리 게임",
      fun: "기본 레시피를 기억하고, 손님 말에서 달라진 부분만 해석한다",
      flow: ["손님이 자기 말투로 주문", "타래, 육수, 면을 고르고 토핑 개수를 맞춤", "제출하면 정확도만큼 판매가를 받음", "하루 목표 매출을 넘기면 다음 날로"],
      rules: ["대사 난이도 1~3단계가 요청 개수(1~2, 2~3, 3~4개)를 정함", "타래·육수·면이 틀리면 0원", "정확도 = 100 − 토핑 오차 합 ÷ 정답 토핑 합 × 100", "판매가 = 10,000원 × 정확도", "하루 목표 = 손님 수 × 7,000원"],
      revise: "가장 쉬운 1일차에 가장 무거운 요청(면 교체)이 20% 나오는 것을 찾아, 면 교체 확률을 난이도에 묶고 정확도 분모에 하한을 두는 안을 냈다"
    } },
  { id: "horror", title: "야근", sub: "오피스 탈출 호러", genre: "1인칭 호러", year: "2026.08 ~ 09", role: "1인 제작", tier: "main", group: "major", playUrl: "",
    docUrl: "docs/horror.html", revUrl: "docs/horror-rev.html",
    image: "assets/media/horror.jpg", thumb: "assets/media/horror-thumb.jpg", video: "assets/media/horror.mp4", shots: ["assets/media/horror-02_title.jpg", "assets/media/horror-03_intro.jpg", "assets/media/horror-04_blackout.jpg", "assets/media/horror-05_chase.jpg"],
    intro: "야근 중 정전된 사무실에서 손전등 하나로 전기를 복구하고, 나타난 괴물을 피해 비상구로 탈출하는 10분 분량의 1인칭 공포 게임입니다.",
    summary: {
      goal: "누구나 아는 사무실 공간에서, 싸우지 않고 보고 도망치는 것만으로 만드는 공포",
      fun: "조용한 탐색으로 긴장을 쌓고 마지막 추격에서 터뜨린다",
      flow: ["정전. 경비실에서 손전등 찾기", "메모의 비밀번호로 전기실 열쇠 얻기", "전기실에서 전원 복구", "엘리베이터 앞에서 괴물 등장, 비상구로 탈출"],
      rules: ["목표는 주인공의 혼잣말로만 안내", "놀람 연출은 문 열기, 메모 읽기 같은 행동에 묶음", "무기 없음. 걷기 2.2, 달리기 4.2", "괴물과의 거리 1.05 이하면 붙잡힘"],
      revise: "잡히면 10분을 다시 하던 추격을 체크포인트, 문 닫기, 유도등으로 다시 설계했다"
    } },
  { id: "platformer", title: "2D 플랫포머", sub: "픽셀 액션 플랫포머", genre: "2D 액션", year: "2026.06 ~ 07", role: "1인 제작", tier: "main", group: "major", playUrl: "",
    docUrl: "docs/platformer.html", revUrl: "docs/platformer-rev.html",
    image: "assets/media/platformer.jpg", thumb: "assets/media/platformer-thumb.jpg", video: "assets/media/platformer.mp4", shots: ["assets/media/platformer-02_title.jpg", "assets/media/platformer-03_stage1.jpg", "assets/media/platformer-04_stage2.jpg", "assets/media/platformer-05_boss.jpg"],
    intro: "3연속 공격과 대시로 숲을 돌파해 드래곤을 쓰러뜨리는 액션 플랫포머입니다. Unity 템플릿의 점프 게임에 근접 전투, 적 AI, 보스전을 더했습니다.",
    summary: {
      goal: "전투 중에도 속도가 죽지 않는 액션",
      fun: "공격하면 점프를 한 번 더 얻어, 베면서 나아간다",
      flow: ["Stage1: 이동과 기본 공격", "Stage2: 적 조합과 지형 응용", "Boss Stage: 드래곤의 패턴 읽기", "4컷 엔딩"],
      rules: ["3연속 공격, 입력 버퍼로 연결", "대시 속도 14, 0.18초, 쿨타임 0.6초", "적은 준비 동작 뒤에 공격. 접촉 피해 없음", "보스는 거리별 가중치로 패턴 선택, 체력 50%에서 2페이즈"],
      revise: "모든 공격의 피해가 1이라 늑대 하나에 8타가 들던 것을, 3타째와 대시 공격을 2로 올려 풀었다"
    } },
  { id: "lastplatform", title: "LAST PLATFORM", sub: "소셜 스텔스 파티게임", genre: "온라인 파티", year: "2026.08 ~ 진행 중", role: "1인 제작", tier: "main", group: "major", playUrl: "",
    docUrl: "docs/lastplatform.html", revUrl: "docs/lastplatform-rev.html",
    image: "assets/media/lastplatform.jpg", thumb: "assets/media/lastplatform-thumb.jpg", video: "assets/media/lastplatform.mp4", shots: ["assets/media/lastplatform-02_concourse.jpg", "assets/media/lastplatform-03_tag.jpg", "assets/media/lastplatform-04_takedown.jpg", "assets/media/lastplatform-05_crowd.jpg"],
    intro: "지하철 대합실의 NPC 무리에 섞여, 누가 사람인지 알아내 킥 한 방으로 탈락시키는 2~10인 온라인 파티게임입니다. 개발 중인 프로젝트입니다.",
    summary: {
      goal: "의심 수치 없이 플레이어의 눈만으로 사람과 NPC를 가려내는 게임",
      fun: "모두가 NPC인 척하면서 동시에 다른 사람을 찾는다",
      flow: ["대합실에 흩어져 NPC처럼 행동", "어색한 대상을 찾아 킥", "30초마다 생존자 위치 힌트 3초", "마지막 한 명이 승리"],
      rules: ["킥은 한 명만 맞히고 쿨타임 3초", "50초마다 한 구역의 NPC 행동이 바뀜", "힌트는 반경 5m의 원, 따라 움직이지 않음", "술래 모드: 4분, 과제 수 max(3, 도망자 × 2)"],
      revise: "NPC를 마구 차는 것이 이득인 구멍과 마지막 두 명의 교착을 규칙으로 막고, 핵심 가설을 검증할 플레이테스트 기준을 세웠다"
    } },
  { id: "lastrobot", title: "LAST ROBOT", sub: "침수 마을 배틀로얄 FPS", genre: "1인칭 슈터 · 배틀로얄", year: "2026.08 ~ 진행 중", role: "1인 제작", tier: "main", group: "major", playUrl: "",
    docUrl: "docs/lastrobot.html", revUrl: "docs/lastrobot-rev.html",
    image: "assets/media/lastrobot.jpg", thumb: "assets/media/lastrobot-thumb.jpg", shots: ["assets/media/lastrobot-02_firing.jpg", "assets/media/lastrobot-03_flooded.jpg", "assets/media/lastrobot-04_mech.jpg", "assets/media/lastrobot-05_run.jpg"],
    intro: "물에 잠긴 마을에서 32명이 싸워 마지막 한 명이 남는 1인칭 배틀로얄입니다. 파밍 없이 같은 소총으로 시작해, 줄어드는 안전 구역을 보며 싸울지 피할지 고릅니다. 솔로에서는 사람처럼 엄폐하고 엿보는 AI 31명과 겨룹니다.",
    summary: {
      goal: "총 실력만이 아니라 위치 판단으로 이기는, 웹에서 바로 하는 5분짜리 배틀로얄",
      fun: "다음 안전 구역을 보고 먼저 움직일지, 가까운 적과 싸워 보상을 챙길지 고른다",
      flow: ["5초 준비 후 침수 마을에 흩어져 시작", "탐색과 교전. 처치하면 탄약을 바로 받음", "쓰러진 적 자리의 회복 보급을 노릴지 판단", "8단계로 줄어드는 자기장 속 마지막 1인이 승리"],
      rules: ["체력 100, 소총 피해 10 · 초당 10발 · 탄창 30", "처치 탄약 = 4 + 기세(최대 5)", "회복 보급은 30초 유지, 다가가면 체력 전부 회복", "구역 밖 초당 12 피해, 8단계 합계 336초", "깊은 물은 속도 42%, 4초 뒤 익사"],
      revise: "검증하지 못한 가설을 플레이테스트 기준으로 바꾸고, 벽 너머 보급 회수와 초반 1분의 공백을 측정 뒤 고치는 순서로 정리했다"
    } },
  { id: "mathhighlow", title: "MathHighLow", sub: "수식 카드 하이로우", genre: "카드 · 베팅", year: "2026.07", role: "1인 제작", tier: "index", group: "etc" },
  { id: "topdown", title: "TopDown2DGame", sub: "탑다운 웨이브 슈터", genre: "2D 슈터", year: "2026", role: "1인 제작", tier: "index", group: "etc", repo: "https://github.com/TOaPQ/TopDown2DGame" },
  { id: "spriteflight", title: "2D Sprite Flight", sub: "우주선 회피 생존", genre: "아케이드", year: "2026.07", role: "1인 제작", tier: "index", group: "etc" },
  { id: "rollaball", title: "Rollaball", sub: "공 굴리기 수집", genre: "3D 캐주얼", year: "2026.08", role: "1인 제작", tier: "index", group: "etc" }
];
