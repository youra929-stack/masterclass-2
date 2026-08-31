/* =========================================================================
 * data.js — 게임 콘텐츠 데이터
 * -------------------------------------------------------------------------
 * 문구를 추가하거나 고치고 싶으면 이 파일만 수정하면 됩니다.
 *
 * 카드 공통 형태
 *   type    : "penalty"(벌칙) | "minigame"(미니게임) | "balance"(밸런스게임)
 *   level   : "mild"(순한맛) | "spicy"(매운맛)
 *   text    : 화면에 보여줄 문구. {name} 자리에 지목된 사람 이름이 들어갑니다.
 *   altText : 무알콜 모드일 때 text 대신 보여줄 문구 (penalty, minigame만)
 *   title   : 미니게임 이름 (minigame만 사용)
 *   optionA / optionB : 밸런스게임의 두 선택지 (balance만 사용)
 * ========================================================================= */

/* -------------------------------------------------------------------------
 * 1) 벌칙 카드 — 총 30장 (mild 20 / spicy 10)
 * ----------------------------------------------------------------------- */
var PENALTY_CARDS = [
  /* ---------- 순한맛 (mild) 20장 ---------- */
  {
    type: "penalty", level: "mild",
    text: "{name}님! 한 잔 마시기",
    altText: "{name}님! 10초 동안 애교 부리기"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 원샷하고 빈 잔 보여주기",
    altText: "{name}님! 물 한 잔 원샷하고 \"크~\" 소리내기"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 오른쪽 옆 사람과 러브샷",
    altText: "{name}님! 오른쪽 옆 사람과 하트 포즈로 5초 정지"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 왼쪽 옆 사람에게 술 따라주고 본인도 한 잔",
    altText: "{name}님! 왼쪽 옆 사람 칭찬 세 가지 진지하게 말하기"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 원하는 사람 한 명 지목해서 같이 한 잔",
    altText: "{name}님! 원하는 사람 한 명 지목해서 같이 셀카 포즈 취하기"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 3초 안에 아무 노래 한 소절 못 부르면 한 잔",
    altText: "{name}님! 3초 안에 아무 노래 한 소절 못 부르면 10초 춤추기"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 오늘 자리에 가장 늦게 온 사람과 함께 한 잔",
    altText: "{name}님! 오늘 가장 늦게 온 사람에게 사과의 큰절 한 번"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 휴대폰 배터리가 가장 적은 사람과 함께 한 잔",
    altText: "{name}님! 휴대폰 배터리가 가장 적은 사람 이름을 3번 외치기"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 아재개그 하나 하고, 아무도 안 웃으면 한 잔",
    altText: "{name}님! 아재개그 하나 하고, 아무도 안 웃으면 20초 동안 정색 유지"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 5초 안에 자기 자랑 세 가지 못 하면 한 잔",
    altText: "{name}님! 5초 안에 자기 자랑 세 가지 못 하면 10초 동안 만세 자세"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 지금 시각의 분(分) 숫자만큼 초를 세고 마시기",
    altText: "{name}님! 지금 시각의 분(分) 숫자만큼 스쿼트 대신 박수치기"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 오늘 처음 만난 사람이 있으면 그 사람과 한 잔, 없으면 혼자 한 잔",
    altText: "{name}님! 오늘 가장 반가운 사람에게 30초 동안 감사 인사하기"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 눈 감고 잔 들어서 건배하기, 실패하면 한 잔 더",
    altText: "{name}님! 눈 감고 옆 사람과 하이파이브, 실패하면 애교 5초"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 왼손으로 마시기. 오른손 쓰면 한 잔 더",
    altText: "{name}님! 왼손으로만 30초 동안 대화하기 (오른손은 뒤로)"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 최근에 본 영화나 드라마 제목 못 대면 한 잔",
    altText: "{name}님! 최근에 본 영화나 드라마 제목 못 대면 그 자리에서 10초 리액션 연기"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 이 자리에서 가장 웃긴 사람을 지목하고, 두 사람이 함께 한 잔",
    altText: "{name}님! 이 자리에서 가장 웃긴 사람을 지목하고, 두 사람이 함께 웃긴 표정 5초"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 다음 세 사람이 뽑힐 때까지 존댓말 사용. 어기면 한 잔",
    altText: "{name}님! 다음 세 사람이 뽑힐 때까지 존댓말 사용. 어기면 애교 5초"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 자기 이름으로 삼행시. 실패하면 한 잔",
    altText: "{name}님! 자기 이름으로 삼행시. 실패하면 10초 동안 표정 연기"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 지금 입고 있는 옷 색깔과 같은 색을 가진 사람 모두 한 잔",
    altText: "{name}님! 지금 입고 있는 옷 색깔과 같은 색을 가진 사람 모두 만세 5초"
  },
  {
    type: "penalty", level: "mild",
    text: "{name}님! 통과! 대신 옆 사람 두 명이 한 잔",
    altText: "{name}님! 통과! 대신 옆 사람 두 명이 하이파이브 열 번"
  },

  /* ---------- 매운맛 (spicy) 10장 ---------- */
  {
    type: "penalty", level: "spicy",
    text: "{name}님! 휴대폰 최근 통화목록 맨 위 사람 이름 공개하고 한 잔",
    altText: "{name}님! 휴대폰 최근 통화목록 맨 위 사람 이름 공개하고 성대모사 5초"
  },
  {
    type: "penalty", level: "spicy",
    text: "{name}님! 인생 최대 흑역사 하나 고백하기. 못 하면 두 잔",
    altText: "{name}님! 인생 최대 흑역사 하나 고백하기. 못 하면 30초 동안 애교"
  },
  {
    type: "penalty", level: "spicy",
    text: "{name}님! 지금 이 자리 사람들을 술 잘 마시는 순서대로 세우기. 항의 나오면 한 잔",
    altText: "{name}님! 지금 이 자리 사람들을 웃긴 순서대로 세우기. 항의 나오면 애교 10초"
  },
  {
    type: "penalty", level: "spicy",
    text: "{name}님! 옆 사람에게 30초 동안 진지하게 고백 멘트. 웃으면 한 잔",
    altText: "{name}님! 옆 사람에게 30초 동안 진지하게 고백 멘트. 웃으면 다시 처음부터"
  },
  {
    type: "penalty", level: "spicy",
    text: "{name}님! 휴대폰 사진첩 맨 마지막 사진 공개. 못 하면 두 잔",
    altText: "{name}님! 휴대폰 사진첩 맨 마지막 사진 공개. 못 하면 1분 동안 존댓말 금지"
  },
  {
    type: "penalty", level: "spicy",
    text: "{name}님! 여기서 술 제일 약해 보이는 사람 지목. 지목당한 사람과 함께 한 잔",
    altText: "{name}님! 여기서 제일 순해 보이는 사람 지목. 두 사람이 같이 애교 10초"
  },
  {
    type: "penalty", level: "spicy",
    text: "{name}님! 첫사랑 이야기 30초 발표. 중간에 끊기면 한 잔",
    altText: "{name}님! 첫사랑 이야기 30초 발표. 중간에 끊기면 10초 춤"
  },
  {
    type: "penalty", level: "spicy",
    text: "{name}님! 앞으로 세 판 동안 이름 대신 별명으로 불리기. 별명은 옆 사람이 정합니다. 반응 안 하면 한 잔",
    altText: "{name}님! 앞으로 세 판 동안 이름 대신 별명으로 불리기. 별명은 옆 사람이 정합니다. 반응 안 하면 애교 5초"
  },
  {
    type: "penalty", level: "spicy",
    text: "{name}님! 오늘 이 자리에서 제일 웃겼던 순간 재연하기. 실패하면 두 잔",
    altText: "{name}님! 오늘 이 자리에서 제일 웃겼던 순간 재연하기. 실패하면 앙코르 한 번 더"
  },
  {
    type: "penalty", level: "spicy",
    text: "{name}님! 이번 라운드 사회자 임명! 다음 카드까지 진행 맡고, 실수하면 한 잔",
    altText: "{name}님! 이번 라운드 사회자 임명! 다음 카드까지 진행 맡고, 실수하면 성대모사 10초"
  }
];

/* -------------------------------------------------------------------------
 * 2) 미니게임 카드 — 총 12종
 *    title = 게임 이름 / text = 규칙 (+ 지목) / altText = 무알콜 버전 규칙
 * ----------------------------------------------------------------------- */
var MINIGAME_CARDS = [
  {
    type: "minigame", level: "mild",
    title: "369 게임",
    text: "1부터 순서대로 숫자를 외칩니다.\n3, 6, 9가 들어간 숫자에서는 숫자 대신 박수!\n틀리거나 늦은 사람이 한 잔 마십니다.\n시작: {name}님",
    altText: "1부터 순서대로 숫자를 외칩니다.\n3, 6, 9가 들어간 숫자에서는 숫자 대신 박수!\n틀린 사람은 10초 동안 애교를 부립니다.\n시작: {name}님"
  },
  {
    type: "minigame", level: "mild",
    title: "눈치게임",
    text: "아무 신호 없이 각자 원하는 타이밍에 일어나며 1, 2, 3… 순서대로 외칩니다.\n같은 숫자를 두 명이 동시에 외치면 그 사람들이 한 잔.\n끝까지 안 일어나고 남은 마지막 한 명도 한 잔입니다.\n시작 신호: {name}님",
    altText: "아무 신호 없이 각자 원하는 타이밍에 일어나며 1, 2, 3… 순서대로 외칩니다.\n같은 숫자를 동시에 외친 사람과 끝까지 남은 마지막 한 명은\n10초 동안 자기 자랑을 해야 합니다.\n시작 신호: {name}님",
  },
  {
    type: "minigame", level: "mild",
    title: "아이 엠 그라운드",
    text: "\"아이 엠 그라운드 자기소개 하기!\" 박수 두 번에 맞춰 자기 번호를 부르고 다른 사람 번호를 부릅니다.\n박자를 놓치거나 없는 번호를 부르면 한 잔.\n시작: {name}님",
    altText: "\"아이 엠 그라운드 자기소개 하기!\" 박수 두 번에 맞춰 자기 번호를 부르고 다른 사람 번호를 부릅니다.\n박자를 놓치거나 없는 번호를 부르면 그 자리에서 10초 춤.\n시작: {name}님"
  },
  {
    type: "minigame", level: "mild",
    title: "손병호 게임",
    text: "모두 손가락 다섯 개를 폅니다.\n순서대로 \"○○한 사람 접어\"를 외치고, 해당되는 사람은 손가락을 하나 접습니다.\n다섯 손가락을 먼저 다 접은 사람이 한 잔.\n시작: {name}님",
    altText: "모두 손가락 다섯 개를 폅니다.\n순서대로 \"○○한 사람 접어\"를 외치고, 해당되는 사람은 손가락을 하나 접습니다.\n다섯 손가락을 먼저 다 접은 사람은 30초 동안 사회를 봅니다.\n시작: {name}님"
  },
  {
    type: "minigame", level: "mild",
    title: "초성 게임",
    text: "지목된 사람이 초성 두 글자를 외칩니다. (예: ㄱㅅ)\n돌아가며 그 초성으로 시작하는 단어를 말하고, 5초 안에 못 대면 한 잔.\n이미 나온 단어를 또 말해도 한 잔입니다.\n출제: {name}님",
    altText: "지목된 사람이 초성 두 글자를 외칩니다. (예: ㄱㅅ)\n돌아가며 그 초성으로 시작하는 단어를 말하고, 5초 안에 못 대면 애교 5초.\n이미 나온 단어를 또 말해도 똑같습니다.\n출제: {name}님"
  },
  {
    type: "minigame", level: "mild",
    title: "산 넘어 산",
    text: "첫 사람이 한 단어를 말하면, 다음 사람은 그 단어보다 더 크거나 비싼 것을 말합니다.\n더 큰 걸 못 대거나 모두가 인정 안 하면 한 잔.\n시작: {name}님",
    altText: "첫 사람이 한 단어를 말하면, 다음 사람은 그 단어보다 더 크거나 비싼 것을 말합니다.\n더 큰 걸 못 대면 그 자리에서 자기 이름으로 삼행시.\n시작: {name}님"
  },
  {
    type: "minigame", level: "mild",
    title: "베스킨라빈스 31",
    text: "1부터 순서대로 숫자를 세는데, 한 사람이 한 번에 1~3개까지 말할 수 있습니다.\n31을 말하는 사람이 한 잔.\n시작: {name}님",
    altText: "1부터 순서대로 숫자를 세는데, 한 사람이 한 번에 1~3개까지 말할 수 있습니다.\n31을 말하는 사람은 30초 동안 옆 사람 시중을 듭니다.\n시작: {name}님"
  },
  {
    type: "minigame", level: "mild",
    title: "이미지 게임",
    text: "{name}님이 질문을 던집니다. (예: \"여기서 지각을 제일 많이 할 것 같은 사람은?\")\n하나, 둘, 셋에 모두 동시에 한 명을 손가락으로 지목!\n가장 많이 지목당한 사람이 한 잔 마십니다.",
    altText: "{name}님이 질문을 던집니다. (예: \"여기서 지각을 제일 많이 할 것 같은 사람은?\")\n하나, 둘, 셋에 모두 동시에 한 명을 손가락으로 지목!\n가장 많이 지목당한 사람이 10초 동안 해명 연설을 합니다."
  },
  {
    type: "minigame", level: "mild",
    title: "딸기 게임",
    text: "\"딸기 하나, 딸기 둘\"처럼 정해진 박자에 맞춰 개수를 외칩니다.\n박자를 놓치거나 숫자를 틀리면 한 잔.\n리듬이 빨라질수록 난이도가 올라갑니다.\n시작: {name}님",
    altText: "\"딸기 하나, 딸기 둘\"처럼 정해진 박자에 맞춰 개수를 외칩니다.\n박자를 놓치거나 숫자를 틀리면 자기 이름을 5번 크게 외칩니다.\n시작: {name}님"
  },
  {
    type: "minigame", level: "mild",
    title: "라면 게임",
    text: "\"라면 먹고 갈래?\"를 시작으로 한 사람씩 단어를 하나씩 덧붙여 문장을 길게 만듭니다.\n앞 문장을 그대로 못 외우면 한 잔.\n시작: {name}님",
    altText: "\"라면 먹고 갈래?\"를 시작으로 한 사람씩 단어를 하나씩 덧붙여 문장을 길게 만듭니다.\n앞 문장을 그대로 못 외우면 그 문장을 노래로 불러야 합니다.\n시작: {name}님"
  },
  {
    type: "minigame", level: "spicy",
    title: "진실의 방",
    text: "{name}님이 방 주인입니다. 다른 사람들이 30초 동안 질문을 쏟아붓습니다.\n대답하기 싫은 질문은 패스 가능하지만, 패스할 때마다 한 잔.\n부담스러운 질문은 서로 알아서 자제해 주세요.",
    altText: "{name}님이 방 주인입니다. 다른 사람들이 30초 동안 질문을 쏟아붓습니다.\n대답하기 싫은 질문은 패스 가능하지만, 패스할 때마다 애교 5초.\n부담스러운 질문은 서로 알아서 자제해 주세요."
  },
  {
    type: "minigame", level: "spicy",
    title: "감정 폭발 게임",
    text: "{name}님이 감정 하나를 외칩니다. (예: 분노, 오열, 설렘)\n모두 동시에 그 감정을 3초 동안 연기하고, 제일 밍밍했던 사람이 한 잔.\n판정은 다수결로 합니다.",
    altText: "{name}님이 감정 하나를 외칩니다. (예: 분노, 오열, 설렘)\n모두 동시에 그 감정을 3초 동안 연기하고, 제일 밍밍했던 사람이 앙코르 연기 10초.\n판정은 다수결로 합니다."
  }
];

/* -------------------------------------------------------------------------
 * 3) 밸런스게임 카드 — 총 32장
 * ----------------------------------------------------------------------- */
var BALANCE_CARDS = [
  { type: "balance", level: "mild", text: "평생 하나만 먹어야 한다면?", optionA: "평생 라면만 먹기", optionB: "평생 치킨만 먹기" },
  { type: "balance", level: "mild", text: "둘 중 하나는 포기해야 한다면?", optionA: "평생 여름만 있는 나라", optionB: "평생 겨울만 있는 나라" },
  { type: "balance", level: "mild", text: "출근길에 딱 하나만 고르면?", optionA: "매일 지각하는 대신 자리 앉아 가기", optionB: "매일 정시 도착하는 대신 서서 가기" },
  { type: "balance", level: "mild", text: "초능력을 하나만 준다면?", optionA: "하루 1시간 시간 되돌리기", optionB: "하루 1시간 시간 멈추기" },
  { type: "balance", level: "mild", text: "여행 스타일 고르기", optionA: "혼자 한 달 세계일주", optionB: "친구들과 사흘 호캉스" },
  { type: "balance", level: "mild", text: "평생 하나만 쓸 수 있다면?", optionA: "평생 카카오톡만 쓰기", optionB: "평생 전화통화만 하기" },
  { type: "balance", level: "mild", text: "돈이 들어오는 방식", optionA: "매달 300만원 평생 받기", optionB: "지금 당장 5억 한 번에 받기" },
  { type: "balance", level: "mild", text: "잠 vs 밥", optionA: "평생 하루 4시간만 자기", optionB: "평생 하루 한 끼만 먹기" },
  { type: "balance", level: "mild", text: "노래방에서 고른다면?", optionA: "음치인데 노래 부르기 좋아하기", optionB: "노래 잘하는데 사람 앞에서 못 부르기" },
  { type: "balance", level: "mild", text: "집을 고른다면?", optionA: "회사 옆 원룸", optionB: "두 시간 거리 넓은 집" },
  { type: "balance", level: "mild", text: "평생 못 하게 된다면?", optionA: "평생 영화 못 보기", optionB: "평생 음악 못 듣기" },
  { type: "balance", level: "mild", text: "계절 음식 대결", optionA: "한여름에 뜨거운 국밥", optionB: "한겨울에 얼음 냉면" },
  { type: "balance", level: "mild", text: "친구를 고른다면?", optionA: "재미없는데 진짜 착한 친구", optionB: "성격 좀 별론데 엄청 웃긴 친구" },
  { type: "balance", level: "mild", text: "능력 하나 선택", optionA: "모든 언어를 말할 수 있음", optionB: "모든 악기를 다룰 수 있음" },
  { type: "balance", level: "mild", text: "주말 계획", optionA: "이틀 내내 집에서 눕기", optionB: "이틀 내내 밖에서 놀기" },
  { type: "balance", level: "mild", text: "평생 옷차림", optionA: "평생 정장만 입기", optionB: "평생 트레이닝복만 입기" },
  { type: "balance", level: "mild", text: "이 술자리에서 고른다면?", optionA: "안주 없이 술만 마시기", optionB: "술 없이 안주만 먹기" },
  { type: "balance", level: "mild", text: "직장 상사를 고른다면?", optionA: "일 못하는데 착한 상사", optionB: "일 잘하는데 까칠한 상사" },
  { type: "balance", level: "mild", text: "몸 상태 하나 선택", optionA: "평생 배부른데 아무 맛도 못 느낌", optionB: "평생 맛은 느끼는데 항상 배고픔" },
  { type: "balance", level: "mild", text: "이동수단 하나만", optionA: "평생 자전거만 타기", optionB: "평생 걸어다니기" },
  { type: "balance", level: "mild", text: "기억력 선택", optionA: "모든 걸 다 기억하기", optionB: "싫은 일은 다 잊어버리기" },
  { type: "balance", level: "mild", text: "생활 소음", optionA: "옆집이 매일 새벽 청소기 돌림", optionB: "윗집이 매일 밤 노래 부름" },
  { type: "balance", level: "mild", text: "커피 vs 잠", optionA: "평생 커피 못 마시기", optionB: "평생 낮잠 못 자기" },
  { type: "balance", level: "mild", text: "휴대폰 배터리", optionA: "배터리 100%인데 데이터 없음", optionB: "데이터 무제한인데 배터리 5%" },

  { type: "balance", level: "spicy", text: "공개된다면 어느 쪽?", optionA: "내 검색기록 전체 공개", optionB: "내 사진첩 전체 공개" },
  { type: "balance", level: "spicy", text: "하루 동안 강제된다면?", optionA: "하루 종일 속마음이 자동으로 말해짐", optionB: "하루 종일 남의 속마음이 다 들림" },
  { type: "balance", level: "spicy", text: "흑역사 처리 방법", optionA: "흑역사 영상이 친구들에게만 공개", optionB: "흑역사 이야기를 내가 직접 30분 발표" },
  { type: "balance", level: "spicy", text: "연락처 문제", optionA: "전 애인에게 매일 안부 문자 보내기", optionB: "부모님께 매일 내 하루 전부 보고하기" },
  { type: "balance", level: "spicy", text: "회식 자리에서", optionA: "회식 때마다 무조건 장기자랑", optionB: "회식 때마다 무조건 사회 보기" },
  { type: "balance", level: "spicy", text: "평생 하나만 들킨다면?", optionA: "내 월급 모두에게 공개", optionB: "내 연애사 모두에게 공개" },
  { type: "balance", level: "spicy", text: "SNS 설정", optionA: "내가 누른 좋아요 전부 공개", optionB: "내가 쓴 옛날 게시물 전부 부활" },
  { type: "balance", level: "spicy", text: "고백 상황", optionA: "짝사랑 상대에게 지금 바로 전화하기", optionB: "친구들 앞에서 이상형 조건 전부 말하기" }
];
