window.PROFILE = { name: "", role: "게임 시스템 기획", line: "만든 게임의 기획서와, 플레이하거나 시뮬레이션을 돌려보고 고친 보완 기획서를 같이 올렸습니다.", email: "", github: "https://github.com/TOaPQ", resume: "" };
window.GROUPS = [
  { key: "main", label: "대표작" },
  { key: "major", label: "주요 작업" },
  { key: "etc", label: "그 외 작업" }
];
window.GAMES = [
  { id: "showdown", title: "SHOWDOWN", sub: "서부극 파티게임", genre: "파티 · 사격 · 베팅", year: "2026.10 ~ 11", role: "1인 제작", tier: "main", group: "main", playUrl: "",
    docUrl: "docs/showdown.html", revUrl: "docs/showdown-rev.html",
    image: "assets/media/showdown.jpg", thumb: "assets/media/showdown-thumb.jpg", video: "assets/media/showdown.mp4", shots: ["assets/media/showdown-02_draw.jpg", "assets/media/showdown-03_bet.jpg", "assets/media/showdown-04_duel.jpg", "assets/media/showdown-08_result.jpg"],
    intro: "서부 술집에 모여 두 명은 총싸움을 하고, 나머지는 누가 이길지 돈을 거는 온라인 파티게임입니다. 최대 8명이 하고 빈자리는 AI가 채웁니다.",
    summary: {
      goal: "출전하지 않아도 매 판 모두가 참여하고, 한 게임이 평균 20분에 끝나는 파티게임",
      fun: "뽑히면 직접 쏴서 이기고, 안 뽑히면 누가 이길지 맞혀서 돈을 벎",
      flow: ["결투, 무법자 소탕, 병 맞추기 중 하나를 뽑고 출전자 두 명을 정함", "나머지는 베팅. 모두 걸면 3초 뒤 경기 시작", "맞힌 사람은 판돈 × 배당만큼 받음", "목표 금액에 먼저 닿거나 14판 뒤 소지금 1위가 우승"],
      rules: ["목표 금액 = 인원 × 10 (시작 금액 10)", "판 수는 최대 14판", "배당 = 1 ÷ 확률, 최대 3배", "출전 보상은 승리 1, 패배 0.5. 돈을 다 잃어도 다시 베팅할 수 있음", "나간 사람 자리는 AI가 소지금까지 이어받음"],
      revise: "시뮬레이션을 돌려보니 한 게임이 2시간을 넘어서, 판 수 제한과 목표 금액을 다시 정해 평균 20분으로 줄임"
    } },
  { id: "crash", title: "CRASH", sub: "은행털이 멀티플레이", genre: "1인칭 하이스트 · 경쟁 액션", year: "2026.11 ~ 진행 중", role: "6인 팀 · 무기·전투·염력·경비·정산 규칙, UI·이펙트·캐릭터 그래픽", tier: "main", group: "major", playUrl: "",
    docUrl: "docs/crash.html", revUrl: "docs/crash-rev.html",
    image: "assets/media/crash.jpg", thumb: "assets/media/crash-thumb.jpg", video: "assets/media/crash.mp4", shots: ["assets/media/crash-14_throw.jpg", "assets/media/crash-rev-02_badge.jpg", "assets/media/crash-15_lobby.jpg", "assets/media/crash-08_result.jpg"],
    intro: "염력을 쓰는 외계인이 되어 밤의 은행을 털고, 남보다 비싼 물건을 챙겨 탈출하는 게임입니다. 6인 팀에서 무기와 전투, 염력, 조작, 경비 행동, 정산 규칙과 가시성, 가이드를 기획하고 UI 화면, 무기 이펙트, 캐릭터 그래픽을 만들었습니다. 지금 개발 중입니다.",
    summary: {
      goal: "한정된 인벤토리에 비싼 물건을 골라 담고, 남보다 많이 벌어서 탈출하는 게임",
      fun: "상대를 기절시켜 물건을 가로채고 마지막에 순위를 뒤집음",
      flow: ["경비와 CCTV를 피해 금품을 찾음", "스캐너와 가치 계산기로 가격을 확인하고 비싼 물건으로 교체", "무기로 상대를 기절시키고 떨어진 물건을 챙김", "봉쇄되지 않은 탈출로로 나가면 금액으로 순위 결정"],
      rules: ["한 라운드 18분. 무기 14종을 1개씩 배치", "HP 0이면 9초 기절하고 가진 물건을 모두 떨어뜨림", "총무게 50kg부터 느려지고 150kg까지 들 수 있음", "탈출 성공 시 감정한 금품 100%, 감정 안 한 금품 65%로 정산", "탈출 실패 시 정산액이 절반이 되고 미션 보너스 없음"],
      revise: "테스트에서 무기를 지나친다는 피드백이 나와서 무기, 도구 배지를 만들고 조작 도움말 카드를 추가함"
    } },
  { id: "ramen", title: "나의 인생 라멘가게", sub: "주문 해석 요리 게임", genre: "퍼즐 · 시뮬레이션", year: "2026.09", role: "8인 팀 · 주문 해석 규칙, 정확도·정산 규칙", tier: "main", group: "major", playUrl: "",
    docUrl: "docs/ramen.html", revUrl: "docs/ramen-rev.html",
    image: "assets/media/ramen.jpg", thumb: "assets/media/ramen-thumb.jpg", shots: ["assets/media/ramen-02_order.jpg", "assets/media/ramen-03_title.jpg", "assets/media/ramen-04_closing.jpg", "assets/media/ramen-05_settlement.jpg"], repo: "https://github.com/TwincleStakey/Team_ramen", videoUrl: "https://youtu.be/pF59wLZO8Vk",
    intro: "손님이 사투리나 군대 말투로 하는 주문을 알아듣고 그대로 라멘을 만드는 게임입니다. 8인 팀에서 주문 해석 규칙과 정확도·정산 규칙을 맡았습니다.",
    summary: {
      goal: "주문서 대신 손님 말만 듣고 라멘을 만드는 요리 게임",
      fun: "이상한 말투 속에서 진짜 주문을 찾아냄",
      flow: ["손님이 자기 말투로 주문", "타래, 육수, 면을 고르고 토핑 개수를 맞춤", "제출하면 정확도만큼 판매가를 받음", "하루 목표 매출을 넘기면 다음 날로 넘어감"],
      rules: ["대사 난이도 1~3단계에 따라 요청 개수가 늘어남 (1~2, 2~3, 3~4개)", "타래, 육수, 면 중 하나라도 틀리면 0원", "정확도 = 100 − 토핑 오차 합 ÷ 정답 토핑 합 × 100", "판매가 = 10,000원 × 정확도", "하루 목표 = 손님 수 × 7,000원"],
      revise: "제일 쉬운 1일차에 틀리면 0원인 면 교체 주문이 20% 나와서, 면 교체 확률을 난이도에 맞추고 정확도 계산을 고치는 안을 정리함"
    } },
  { id: "horror", title: "야근", sub: "사무실 탈출 공포 게임", genre: "1인칭 공포", year: "2026.08 ~ 09", role: "1인 제작", tier: "main", group: "major", playUrl: "",
    docUrl: "docs/horror.html", revUrl: "docs/horror-rev.html",
    image: "assets/media/horror.jpg", thumb: "assets/media/horror-thumb.jpg", video: "assets/media/horror.mp4", shots: ["assets/media/horror-02_title.jpg", "assets/media/horror-03_intro.jpg", "assets/media/horror-04_blackout.jpg", "assets/media/horror-05_chase.jpg"],
    intro: "야근하다가 정전된 사무실에서 손전등 하나로 전기를 켜고, 괴물을 피해 비상구로 탈출하는 30분짜리 1인칭 공포 게임입니다.",
    summary: {
      goal: "매일 앉아 있던 사무실이 정전 때문에 낯선 곳이 되는 공포 게임",
      fun: "어두운 곳을 조심조심 살피다가 마지막에 괴물에게 쫓김",
      flow: ["정전되면 경비실로 가서 손전등을 주움", "메모에서 비밀번호를 보고 전기실 열쇠를 얻음", "전기실에서 전기를 켬", "엘리베이터 앞에서 괴물이 나오면 비상구로 도망침"],
      rules: ["다음에 갈 곳은 주인공 혼잣말로만 알려줌", "놀라는 연출은 문을 열거나 메모를 읽을 때 나옴", "무기 없음. 걷기 2.2, 달리기 4.2", "괴물이 1.05m 안까지 오면 잡힘"],
      revise: "잡히면 30분을 처음부터 다시 해야 해서, 추격 직전에서 다시 시작하게 하고 문 닫기와 유도등을 추가함"
    } },
  { id: "platformer", title: "2D 플랫포머", sub: "픽셀 액션 플랫포머", genre: "2D 액션", year: "2026.06 ~ 07", role: "1인 제작", tier: "main", group: "major", playUrl: "",
    docUrl: "docs/platformer.html", revUrl: "docs/platformer-rev.html",
    image: "assets/media/platformer.jpg", thumb: "assets/media/platformer-thumb.jpg", video: "assets/media/platformer.mp4", shots: ["assets/media/platformer-02_title.jpg", "assets/media/platformer-03_stage1.jpg", "assets/media/platformer-04_stage2.jpg", "assets/media/platformer-05_boss.jpg"],
    intro: "3연속 공격과 대시로 숲을 지나 드래곤을 쓰러뜨리는 2D 액션 게임입니다. Unity 기본 템플릿에서 시작해서 근접 전투, 적 AI, 보스전을 추가했습니다.",
    summary: {
      goal: "공격하면서 계속 앞으로 나아가는 액션 게임",
      fun: "공격하면 점프를 한 번 더 할 수 있어서 싸우면서 이동함",
      flow: ["Stage1에서 이동과 기본 공격을 익힘", "Stage2에서 여러 적과 지형을 같이 상대함", "Boss Stage에서 드래곤 패턴을 피하면서 공격함", "쓰러뜨리면 4컷 만화 엔딩"],
      rules: ["3타까지 이어지는 콤보 공격", "대시는 속도 14, 0.18초, 쿨타임 0.6초", "적은 준비 동작 뒤에 공격함. 닿기만 해서는 안 다침", "보스는 거리마다 다른 패턴을 쓰고 체력 50%에서 2페이즈로 바뀜"],
      revise: "모든 공격 피해가 1이라 늑대 하나를 8번 때려야 해서, 3타째와 대시 공격 피해를 2로 올림"
    } },
  { id: "lastplatform", title: "LAST PLATFORM", sub: "소셜 스텔스 파티게임", genre: "온라인 파티", year: "2026.08 ~ 진행 중", role: "1인 제작", tier: "main", group: "major", playUrl: "",
    docUrl: "docs/lastplatform.html", revUrl: "docs/lastplatform-rev.html",
    image: "assets/media/lastplatform.jpg", thumb: "assets/media/lastplatform-thumb.jpg", video: "assets/media/lastplatform.mp4", shots: ["assets/media/lastplatform-02_concourse.jpg", "assets/media/lastplatform-03_tag.jpg", "assets/media/lastplatform-04_takedown.jpg", "assets/media/lastplatform-05_crowd.jpg"],
    intro: "지하철 대합실에서 NPC인 척하면서, 누가 진짜 사람인지 찾아내 킥 한 방으로 탈락시키는 온라인 파티게임입니다. 2~10명이 하고 지금 개발 중입니다.",
    summary: {
      goal: "의심 수치 없이 눈으로만 사람을 찾는 게임",
      fun: "모두가 NPC인 척하면서 동시에 다른 사람을 찾음",
      flow: ["대합실 여기저기에 흩어져서 NPC처럼 움직임", "행동이 어색한 대상을 찾아서 킥", "30초마다 살아 있는 사람 위치를 3초 보여줌", "마지막까지 살아남으면 승리"],
      rules: ["킥은 한 명만 맞고 쿨타임 3초", "50초마다 한 구역의 NPC 행동이 바뀜", "위치 힌트는 반경 5m 원. 따라 움직이지 않음", "술래 모드는 4분, 과제 수는 도망자 수 × 2 (최소 3개)"],
      revise: "NPC를 막 차도 손해가 없어서 쿨타임을 늘리고 내 위치가 들키게 함. 두 명 남았을 때 안 끝나는 문제는 힌트를 더 자주 줘서 막음"
    } },
  { id: "lastrobot", title: "LAST ROBOT", sub: "침수 마을 배틀로얄 FPS", genre: "1인칭 슈터 · 배틀로얄", year: "2026.08 ~ 진행 중", role: "1인 제작", tier: "main", group: "major", playUrl: "",
    docUrl: "docs/lastrobot.html", revUrl: "docs/lastrobot-rev.html",
    image: "assets/media/lastrobot.jpg", thumb: "assets/media/lastrobot-thumb.jpg", shots: ["assets/media/lastrobot-02_firing.jpg", "assets/media/lastrobot-04_mech.jpg"],
    intro: "물에 잠긴 마을에서 32명이 싸워 마지막 한 명이 남는 1인칭 배틀로얄입니다. 파밍 없이 모두 같은 총으로 시작하고, 솔로에서는 AI 31명과 싸웁니다. 지금 개발 중입니다.",
    summary: {
      goal: "파밍 없이 모두 같은 총으로 시작하는, 한 판 약 5분짜리 웹 배틀로얄",
      fun: "다음 안전 구역으로 먼저 갈지, 가까운 적과 싸워서 보상을 챙길지 고름",
      flow: ["5초 준비 뒤 마을에 흩어져서 시작", "적을 처치하면 탄약을 바로 받음", "쓰러진 자리에 떨어진 회복 보급을 가지러 갈지 판단", "8단계로 줄어드는 자기장에서 마지막 한 명이 승리"],
      rules: ["체력 100, 소총 피해 10, 초당 10발, 탄창 30", "처치 탄약 = 4 + 기세 (최대 5)", "회복 보급은 30초 동안 남아 있고 체력을 전부 회복함", "구역 밖은 1초에 12씩 피해. 8단계 합쳐서 336초", "깊은 물에서는 속도 42%, 4초 뒤 익사"],
      revise: "벽 너머에서 회복 보급을 줍는 걸 막고, 시작하고 1분 동안 아무도 못 만나는 문제를 어떤 순서로 고칠지 정함"
    } },
  { id: "mathhighlow", title: "MathHighLow", sub: "수식 카드 하이로우", genre: "카드 · 베팅", year: "2026.07", role: "1인 제작", tier: "index", group: "etc" },
  { id: "topdown", title: "TopDown2DGame", sub: "탑다운 웨이브 슈터", genre: "2D 슈터", year: "2026", role: "1인 제작", tier: "index", group: "etc" },
  { id: "spriteflight", title: "2D Sprite Flight", sub: "우주선 회피 생존", genre: "아케이드", year: "2026.07", role: "1인 제작", tier: "index", group: "etc" },
  { id: "rollaball", title: "Rollaball", sub: "공 굴리기 수집", genre: "3D 캐주얼", year: "2026.08", role: "1인 제작", tier: "index", group: "etc" }
];
