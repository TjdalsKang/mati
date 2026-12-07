/* MaTi 데모 — 클릭형 프로토타입 (데이터는 모두 예시) */
(() => {
'use strict';

/* ---------------- 데이터 ---------------- */
const TIERS = [
  { id: 'rookie', en: 'ROOKIE', ko: '루키', fee: 15, how: '가입 시 기본',
    cond: '가입하면 바로 시작해요.', limit: '건당 최대 30만 원 · 동시 2건',
    perk: '루키 추천 영역 우선 노출, 루키 전용 패키지 템플릿, 상위 티어 팀 합류',
    note: '의뢰인은 적은 금액으로 부담 없이 맡기고, 루키는 경쟁이 덜한 구간에서 첫 경력을 쌓아요.' },
  { id: 'rising', en: 'RISING', ko: '라이징', fee: 13, how: '자동 승급',
    cond: '가입 30일 + 완료 3건 + 평점 4.0 이상 + 분쟁 0건', limit: '없음 (자유 경쟁)',
    perk: '가격 상한 해제, 분야 뱃지 성장, 활동 이력 증명서',
    note: '루키를 졸업하면 가격을 스스로 정해요. 이때부터 레이팅이 본격적으로 쌓여요.' },
  { id: 'pro', en: 'PRO', ko: '프로', fee: 11, how: '자동 승급',
    cond: '레이팅 3,000 · 완료 25건 · 평점 4.5 이상 · 재의뢰율 20% 이상', limit: '없음',
    perk: '기업 의뢰 풀 접근, 팀장 자격, 검색 노출 가중치 상승',
    note: '의뢰인이 "프로 이상만" 조건을 걸 수 있어요. 중소기업 의뢰가 열리는 구간이에요.' },
  { id: 'elite', en: 'ELITE', ko: '엘리트', fee: 9, how: '본사 심사',
    cond: '레이팅 10,000 · 완료 70건 · 평점 4.6 이상 충족 시 심사 신청', limit: '없음',
    perk: '즉시 정산, 멘토링 개설, 기업 의뢰 우선 제안',
    note: '숫자만으로는 오를 수 없어요. 포트폴리오·성과 인증·평판·윤리를 본사가 직접 심사해요.' },
  { id: 'master', en: 'MASTER', ko: '마스터', fee: 7, how: '랭킹 정원제',
    cond: '엘리트 중 분기 레이팅 랭킹 상위 50명', limit: '없음',
    perk: '공식 MaTi 마스터 인증, 심사위원·멘토 자격, 최저 수수료',
    note: '정원이 정해져 있어 랭킹에서 밀리면 다음 분기에 엘리트로 돌아가요.' },
];
const T = Object.fromEntries(TIERS.map(t => [t.id, t]));

const CATS = [
  { id: 'insta', name: '인스타 운영', from: 15 },
  { id: 'short', name: '숏폼', from: 20 },
  { id: 'place', name: '플레이스', from: 5 },
  { id: 'blog', name: '체험단', from: 15 },
  { id: 'ads', name: '광고 운영', from: 30 },
  { id: 'detail', name: '상세페이지', from: 18 },
  { id: 'card', name: '카드뉴스', from: 6 },
  { id: 'brand', name: '브랜딩', from: 100 },
];

const M = [
  { id: 'haneul', name: '김하늘', tier: 'rising', rating: 2140, done: 18, score: 4.8, rehire: 22, area: '서울 성동구',
    cats: ['insta', 'short'], fields: [['인스타 운영', 3], ['숏폼', 2]],
    intro: '동네 카페·베이커리 인스타를 주로 맡아요. 사진 톤부터 맞추고 피드를 짜요.',
    pkgs: [['카페 인스타 피드 9장 제작', 150000, '7일'], ['릴스 3편 기획·편집', 220000, '10일']],
    pf: [['성수 베이커리 피드 리뉴얼', '팔로워 한 달 +38%'], ['디저트 카페 릴스 3편', '최고 조회수 4.2만']],
    reviews: [['성수동 카페', 5, '사진 톤을 매장 분위기에 맞춰 줘서 피드가 확 정리됐어요. 중간 보고도 꼼꼼했어요.'], ['베이커리', 5, '첫 의뢰였는데 기한보다 이틀 빨리 받았어요. 다음 달도 맡길게요.']] },
  { id: 'doyun', name: '이도윤', tier: 'rookie', rating: 60, done: 2, score: 5.0, rehire: 0, area: '서울 마포구', pick: true,
    cats: ['place'], fields: [['네이버 플레이스', 1]],
    intro: '마케팅 부트캠프 수료 후 플레이스 세팅을 집중해서 하고 있어요. 첫 의뢰 3건까지 꼼꼼히 할게요.',
    pkgs: [['플레이스 기본 세팅', 50000, '3일'], ['리뷰 답글 템플릿 20개', 30000, '2일']],
    pf: [['망원동 국밥집 플레이스 세팅', '검색 노출 순위 14위 → 5위']],
    reviews: [['망원동 음식점', 5, '사진 정리부터 메뉴 설명까지 깔끔하게 해 줬어요. 가격도 부담 없었어요.']] },
  { id: 'seoyeon', name: '박서연', tier: 'pro', rating: 4870, done: 41, score: 4.9, rehire: 34, area: '서울 강남구',
    cats: ['ads', 'insta'], fields: [['메타 광고', 4], ['인스타 운영', 4]],
    intro: '메타 광고 세팅과 운영을 맡아요. 매주 성과 리포트를 드리고, 소재는 직접 만들어요.',
    pkgs: [['메타 광고 세팅·1개월 운영', 800000, '1개월'], ['광고 소재 6종 제작', 250000, '7일']],
    pf: [['필라테스 스튜디오 리드 광고', '상담 신청 CPA 41% 절감'], ['반찬 쇼핑몰 전환 캠페인', 'ROAS 312%'], ['헤어살롱 오픈 광고', '첫 달 예약 126건']],
    reviews: [['필라테스 스튜디오', 5, '광고비 대비 상담 신청이 눈에 띄게 늘었어요. 리포트가 쉬워서 좋아요.'], ['온라인 반찬가게', 5, '세 번째 맡기는 중이에요.'], ['헤어살롱', 4, '소통이 빨라요. 소재 수정이 한 번 더 있었으면 했어요.']] },
  { id: 'minjun', name: '최민준', tier: 'elite', rating: 11920, done: 83, score: 4.9, rehire: 41, area: '경기 성남시',
    cats: ['brand', 'detail'], fields: [['브랜딩', 5], ['상세페이지', 4]],
    intro: '작은 브랜드의 이름·로고·컬러를 정리하고, 그 톤을 상세페이지까지 이어요.',
    pkgs: [['BI 패키지 (로고·컬러·명함)', 2500000, '4주'], ['상세페이지 기획·디자인', 600000, '2주']],
    pf: [['수제 그래놀라 브랜드 BI', '스마트스토어 전환율 2.1배'], ['로컬 커피 로스터리 리브랜딩', '도매 문의 월 30건']],
    reviews: [['식품 스타트업', 5, '브랜드가 무엇을 말해야 하는지부터 같이 정리해 줬어요.'], ['로스터리', 5, '심사를 통과한 엘리트라 믿고 맡겼고, 기대 이상이었어요.']] },
  { id: 'yuna', name: '정유나', tier: 'master', rating: 24310, done: 156, score: 5.0, rehire: 52, area: '서울 영등포구',
    cats: ['ads', 'brand'], fields: [['퍼포먼스 광고', 6], ['전략 컨설팅', 5]],
    intro: '스타트업 그로스를 맡아요. 진단부터 채널 설계, 운영까지 한 번에 봐요.',
    pkgs: [['월 퍼포먼스 운영', 1800000, '1개월'], ['마케팅 진단 리포트', 500000, '1주']],
    pf: [['B2B SaaS 리드 파이프라인', '월 리드 3.4배'], ['교육 앱 런칭 캠페인', '설치 단가 52% 절감']],
    reviews: [['B2B 스타트업', 5, '외부 마케팅팀처럼 일해 줬어요. 내부 채용 대신 계속 맡기기로 했어요.']] },
  { id: 'jiwoo', name: '한지우', tier: 'rookie', rating: 110, done: 3, score: 4.7, rehire: 0, area: '서울 동작구', pick: true,
    cats: ['card'], fields: [['카드뉴스', 1]],
    intro: '시각디자인 전공 4학년이에요. 학원·병원 안내 카드뉴스를 깔끔하게 만들어요.',
    pkgs: [['카드뉴스 6장', 60000, '4일']],
    pf: [['영어학원 겨울특강 카드뉴스', '상담 문의 +17건']],
    reviews: [['영어학원', 5, '원장님들이 보기 편하게 정리해 줬어요.'], ['치과의원', 4, '수정 요청을 빠르게 반영했어요.']] },
  { id: 'serin', name: '오세린', tier: 'pro', rating: 3620, done: 33, score: 4.8, rehire: 27, area: '부산 해운대구',
    cats: ['blog', 'place'], fields: [['블로그 체험단', 4], ['네이버 플레이스', 3]],
    intro: '체험단 모집부터 리뷰 관리까지 맡아요. 부산 지역 블로거 풀이 있어요.',
    pkgs: [['체험단 10건 모집·운영', 150000, '2주'], ['플레이스 최적화', 200000, '7일']],
    pf: [['해운대 브런치 카페 체험단', '블로그 리뷰 10건 · 방문자 리뷰 +64'], ['광안리 횟집 플레이스', '저장 수 3배']],
    reviews: [['브런치 카페', 5, '리뷰 품질이 좋아서 지금도 검색하면 상위에 떠요.']] },
  { id: 'taeo', name: '윤태오', tier: 'rising', rating: 980, done: 9, score: 4.6, rehire: 11, area: '인천 연수구',
    cats: ['detail', 'short'], fields: [['상세페이지', 2], ['숏폼', 1]],
    intro: '스마트스토어 상세페이지를 만들어요. 구매 전환을 먼저 생각해서 구성해요.',
    pkgs: [['스마트스토어 상세페이지', 180000, '7일']],
    pf: [['캠핑 의자 상세페이지', '구매 전환율 1.8% → 3.1%']],
    reviews: [['캠핑용품 스토어', 5, '상세페이지 바꾸고 문의가 줄고 구매가 늘었어요.']] },
];
const MM = Object.fromEntries(M.map(m => [m.id, m]));

const TEAMS = [
  { id: 'localab', name: '성수 로컬랩', leader: 'seoyeon', members: ['haneul', 'doyun', 'jiwoo'], done: 12, score: 4.9,
    cats: ['insta', 'place', 'ads', 'card'], intro: '동네 가게 오픈을 처음부터 끝까지 맡는 팀이에요. 프로 팀장이 검수하고, 루키 팀원이 실무를 함께해요.',
    pkg: ['가게 오픈 마케팅 패키지', 1200000, '4주', '플레이스 세팅 · 인스타 런칭 · 오픈 광고 · 안내 카드뉴스'],
    split: [['seoyeon', 40, '총괄·광고 운영'], ['haneul', 25, '인스타 런칭'], ['doyun', 20, '플레이스 세팅'], ['jiwoo', 15, '카드뉴스']] },
  { id: 'growth5', name: '그로스 파이브', leader: 'yuna', members: ['minjun', 'serin', 'taeo'], done: 27, score: 5.0,
    cats: ['ads', 'brand', 'detail', 'blog'], intro: '스타트업의 외부 마케팅팀이에요. 브랜딩부터 퍼포먼스, 콘텐츠까지 월 단위로 맡아요.',
    pkg: ['스타트업 월 그로스 운영', 3500000, '1개월', '진단 · 광고 운영 · 상세페이지 · 체험단'],
    split: [['yuna', 40, '전략·광고 운영'], ['minjun', 25, '브랜딩·상세페이지'], ['serin', 20, '체험단·리뷰'], ['taeo', 15, '콘텐츠 제작']] },
];
const TT = Object.fromEntries(TEAMS.map(t => [t.id, t]));

const ME = {
  id: 'haneul', tier: 'rising', rating: 2140, next: 'pro',
  need: [['레이팅', 2140, 3000], ['완료', 18, 25], ['평점', 4.8, 4.5], ['재의뢰율', 22, 20]],
  earn: 412300, bonus: 18500, bonusMin: 30000,
  tx: [
    ['성수 베이커리 피드 9장', '12월 5일 · 정산 완료', 127500, 'earn'],
    ['이벤트 · 후기 작성 보상', '12월 2일', 3500, 'bonus'],
    ['디저트 카페 릴스 3편', '11월 28일 · 정산 완료', 191400, 'earn'],
    ['첫 의뢰 축하 보너스', '9월 14일 · 첫 의뢰', 15000, 'bonus'],
    ['망원동 카페 피드 6장', '9월 14일 · 첫 의뢰 정산', 85000, 'earn'],
  ],
  doing: [['한남동 와인바 인스타 운영', '의뢰인 승인 대기', 2], ['팀 · 연남동 꽃집 오픈', '작업 중 · 성수 로컬랩', 1]],
};

/* ---------------- 유틸 ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const won = n => (n % 10000 === 0 ? `${(n / 10000).toLocaleString('ko-KR')}만 원` : `${n.toLocaleString('ko-KR')}원`);
const num = n => n.toLocaleString('ko-KR');
const initials = name => name.slice(1);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const I = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
  tier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20v-6l5 4 7-8v10"/><circle cx="17" cy="4.5" r="1.6" fill="currentColor"/></svg>',
  team: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8.5" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.2c2.6.3 4.5 2.6 4.5 5.8"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
  back: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/></svg>',
  star: '<svg class="star" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.6l-5.3 2.9 1.1-5.9L3.4 9.5l6-.8z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
};
const CATICON = {
  insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.2" r=".6" fill="currentColor"/></svg>',
  short: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="3" width="11" height="18" rx="3"/><path d="M11 9.5v5l4-2.5z"/></svg>',
  place: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
  blog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19.5V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v9l-4.5 4.5H7a2 2 0 0 1-2-2"/><path d="M9 9h6M9 13h4"/></svg>',
  ads: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V13M10 19V9M16 19v-4M4 9l6-4 6 5 4-4"/></svg>',
  detail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="6" width="13" height="13" rx="3"/><path d="M8 3.5h9.5A3 3 0 0 1 20.5 6.5V16"/></svg>',
  brand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19V9l5 4 5-6v12"/><circle cx="18.5" cy="5" r="1.6" fill="currentColor"/></svg>',
};

/* 티어 점: 점이 채워질수록 높은 티어 */
function tierDot(id) {
  switch (id) {
    case 'rookie': return '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
    case 'rising': return '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2.5 8a5.5 5.5 0 0 0 11 0z" fill="currentColor"/></svg>';
    case 'pro': return '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="#D8F65A"/></svg>';
    case 'elite': return '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.6" fill="none" stroke="#D8F65A" stroke-width="1.6"/><circle cx="8" cy="8" r="3.8" fill="#D8F65A"/></svg>';
    case 'master': return '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.6" fill="#0D0D26"/><circle cx="8" cy="8" r="2.6" fill="#D8F65A"/></svg>';
  }
}
/* 계단 그래프 위 점(밝은 면용) */
function capDot(id) {
  const ink = '#0D0D26';
  switch (id) {
    case 'rookie': return `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="none" stroke="${ink}" stroke-width="2"/></svg>`;
    case 'rising': return `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="none" stroke="${ink}" stroke-width="2"/><path d="M2.5 8a5.5 5.5 0 0 0 11 0z" fill="${ink}"/></svg>`;
    case 'pro': return `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="${ink}"/></svg>`;
    case 'elite': return `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.6" fill="none" stroke="${ink}" stroke-width="1.8"/><circle cx="8" cy="8" r="3.6" fill="${ink}"/></svg>`;
    case 'master': return `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="${ink}"/><circle cx="8" cy="8" r="3" fill="#D8F65A"/></svg>`;
  }
}
const badge = (id, size = '') => `<span class="tier ${id} ${size}">${tierDot(id)}${T[id].en}<span class="ko">${T[id].ko}</span></span>`;

const symbolSVG = (s = 34) => `<svg width="${s}" height="${s}" viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" rx="32" fill="#0D0D26"/><path d="M33 95V59L58 83L87 49V95" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><circle cx="87" cy="27" r="9.5" fill="#D8F65A"/></svg>`;
const wordSVG = (h = 20) => `<svg height="${h}" viewBox="0 -3 283 103" aria-hidden="true"><g fill="none" stroke="#0D0D26" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"><path d="M11 89V25L47 63L87 11V89"/><circle cx="138" cy="65" r="24"/><path d="M162 41V89"/><path d="M179 11H239M209 11V89"/><path d="M269.5 41V89"/></g><circle cx="269.5" cy="10.5" r="13.5" fill="#0D0D26"/></svg>`;

/* 포트폴리오 썸네일: 사진 대신 브랜드 톤의 추상 그래픽 */
function thumb(seed, cat) {
  const v = seed % 3;
  const bg = ['#0D0D26', '#F1FBC8', '#F2F2F4'][v];
  const fg = v === 0 ? '#D8F65A' : '#0D0D26';
  const sub = v === 0 ? 'rgba(255,255,255,.14)' : 'rgba(13,13,38,.1)';
  const shapes = [
    `<rect x="24" y="30" width="72" height="72" rx="18" fill="${sub}"/><rect x="104" y="30" width="72" height="72" rx="18" fill="${sub}"/><rect x="184" y="30" width="72" height="72" rx="18" fill="${fg}"/><rect x="24" y="110" width="72" height="72" rx="18" fill="${fg}"/><rect x="104" y="110" width="72" height="72" rx="18" fill="${sub}"/><rect x="184" y="110" width="72" height="72" rx="18" fill="${sub}"/>`,
    `<path d="M30 170 L90 120 L140 140 L200 70 L250 50" fill="none" stroke="${fg}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><circle cx="250" cy="50" r="13" fill="${fg}"/><rect x="30" y="182" width="220" height="6" rx="3" fill="${sub}"/>`,
    `<rect x="95" y="22" width="90" height="166" rx="18" fill="${sub}"/><rect x="108" y="40" width="64" height="64" rx="12" fill="${fg}"/><rect x="108" y="116" width="64" height="8" rx="4" fill="${fg}"/><rect x="108" y="132" width="44" height="8" rx="4" fill="${fg}" opacity=".5"/>`,
  ][(seed + cat.length) % 3];
  return `<svg viewBox="0 0 280 210" preserveAspectRatio="xMidYMid slice"><rect width="280" height="210" fill="${bg}"/>${shapes}</svg>`;
}

/* ---------------- 상태 ---------------- */
const state = { seg: 'solo', cat: 'all', tier: 'all', budget: false, sort: 'rec', tierSel: 'rookie', req: null };

/* ---------------- 공통 렌더 ---------------- */
function marketerCard(m) {
  const minP = Math.min(...m.pkgs.map(p => p[1]));
  return `<a class="card m-card" href="#/m/${m.id}">
    <div class="m-top">
      <div class="avatar">${initials(m.name)}</div>
      <div style="min-width:0;flex:1">
        <div class="m-name">${m.name} ${badge(m.tier)} ${m.pick ? '<span class="recommend-flag">PICK</span>' : ''}</div>
        <div class="m-meta"><span>${I.star} <b>${m.score.toFixed(1)}</b></span><span>완료 <b>${m.done}건</b></span><span>레이팅 <b>${num(m.rating)}</b></span></div>
      </div>
    </div>
    <p class="m-intro">${m.intro}</p>
    <div class="m-bottom">
      <div class="tags">${m.fields.map(f => `<span class="tag">${f[0]} Lv.${f[1]}</span>`).join('')}</div>
      <div class="price"><small>최저</small>${won(minP)}</div>
    </div>
  </a>`;
}
function teamCard(t) {
  const L = MM[t.leader];
  return `<a class="card team-card" href="#/t/${t.id}">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
      <div><div class="h3">${t.name}</div><div class="caption">팀장 ${L.name} · 팀원 ${t.members.length}명 · 완료 ${t.done}건</div></div>
      <div class="stack">${[t.leader, ...t.members].map((id, i) => `<div class="avatar sm ${i === 0 ? 'ink' : ''}">${initials(MM[id].name)}</div>`).join('')}</div>
    </div>
    <div class="tags" style="margin-top:14px">${[t.leader, ...t.members].map(id => badge(MM[id].tier)).join('')}</div>
    <p class="m-intro">${t.intro}</p>
    <div class="m-bottom"><span class="caption">${t.pkg[0]}</span><span class="price">${won(t.pkg[1])}</span></div>
  </a>`;
}

/* ---------------- 화면 ---------------- */
function viewHome() {
  const picks = M.filter(m => m.tier === 'rookie');
  return `
  <section class="hero">
    <span class="label kicker">MARKETING TIER</span>
    <h1>마케팅, 필요한 만큼만<br><span class="hl">맡기세요</span></h1>
    <p>검증된 마케터를 티어·후기·포트폴리오로 보고 직접 골라요. 마케터에게는 플랫폼 활동이 곧 경력이 돼요.</p>
    <div class="role-grid">
      <a class="role client" href="#/explore">
        <div><div class="r-title">의뢰하러<br>왔어요</div><div class="r-sub">5만 원 단건부터<br>월 운영까지</div></div>
        <span class="r-go">${I.arrow}</span>
      </a>
      <a class="role marketer" href="#/me">
        <div><div class="r-title">마케터로<br>시작할래요</div><div class="r-sub">루키로 시작해<br>마스터까지</div></div>
        <span class="r-go">${I.arrow}</span>
      </a>
    </div>
  </section>

  <section class="wrap section">
    <div class="section-head"><h2 class="h2">어떤 일을 맡길까요</h2></div>
    <div class="cat-grid stagger">
      ${CATS.map(c => `<a class="cat" href="#/explore?cat=${c.id}">${CATICON[c.id]}${c.name}<span class="p">${c.from}만 원~</span></a>`).join('')}
    </div>
  </section>

  <section class="wrap section">
    <a class="panel-ink" href="#/tiers" style="display:block">
      <span class="label" style="color:var(--brand-lime)">5 TIERS</span>
      <h2 class="h2" style="margin-top:6px">활동이 쌓이면<br>티어가 올라가요</h2>
      <div class="stair-mini" style="margin-top:34px">
        ${TIERS.map((t, i) => `<div style="height:${22 + i * 17}%;animation-delay:${i * .07}s"><span>${t.en}</span></div>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px">
        <span class="caption">루키 → 라이징 → 프로 → 엘리트 → 마스터</span>
        <span class="more" style="color:var(--brand-lime)">자세히${I.right}</span>
      </div>
    </a>
  </section>

  <section class="wrap section">
    <div class="section-head">
      <div><span class="label kicker">ROOKIE PICK</span><h2 class="h2">부담 없이 맡기는 루키</h2></div>
      <a class="more" href="#/explore?tier=rookie">전체${I.right}</a>
    </div>
    <p class="caption" style="margin:-6px 0 14px">루키는 건당 30만 원까지만 맡아요. 작은 일부터 가볍게 시작해 보세요.</p>
    ${picks.map(marketerCard).join('')}
  </section>

  <section class="wrap section">
    <div class="section-head">
      <div><span class="label kicker">TEAM</span><h2 class="h2">큰 일은 팀에게</h2></div>
      <a class="more" href="#/teams">전체${I.right}</a>
    </div>
    ${teamCard(TEAMS[0])}
  </section>

  <section class="wrap section">
    <div class="panel">
      <h2 class="h3" style="margin-bottom:16px">의뢰는 이렇게 진행돼요</h2>
      <div class="flow">
        ${[['요청·견적', '마케터에게 직접 문의하거나 공고를 올려 견적을 받아요.'],
           ['안전 결제', '대금은 MaTi가 맡아 두고, 완료 승인 후에 정산해요.'],
           ['작업·중간 보고', '진행 상황을 단계별로 확인해요.'],
           ['완료·후기', '후기와 성과가 마케터의 인증 포트폴리오에 쌓여요.']]
          .map((s, i) => `<div class="flow-step"><span class="n">${i + 1}</span><div><div class="t">${s[0]}</div><div class="d">${s[1]}</div></div></div>`).join('')}
      </div>
    </div>
  </section>

  <footer class="footer">
    ${wordSVG(16)}
    <p style="margin-top:12px">MaTi(Marketing Tier) 서비스 기획 데모예요. 화면에 나오는 마케터·의뢰·금액은 모두 예시이며 실제로 전송되거나 결제되지 않아요.</p>
  </footer>`;
}

function viewExplore() {
  const segBtn = (id, label) => `<button type="button" data-seg="${id}" class="${state.seg === id ? 'on' : ''}">${label}</button>`;
  const catChips = [['all', '전체'], ...CATS.map(c => [c.id, c.name])]
    .map(([id, n]) => `<button type="button" class="chip ${state.cat === id ? 'on' : ''}" data-cat="${id}">${n}</button>`).join('');
  const tierChips = [['all', '모든 티어'], ...TIERS.map(t => [t.id, t.ko])]
    .map(([id, n]) => `<button type="button" class="chip ${state.tier === id ? 'on' : ''}" data-tier="${id}">${id === 'all' ? '' : capDot(id).replace('<svg', '<svg width="14" height="14"')}${n}</button>`).join('');

  let list;
  if (state.seg === 'solo') {
    let r = M.filter(m => (state.cat === 'all' || m.cats.includes(state.cat))
      && (state.tier === 'all' || m.tier === state.tier)
      && (!state.budget || Math.min(...m.pkgs.map(p => p[1])) <= 300000));
    const minP = m => Math.min(...m.pkgs.map(p => p[1]));
    if (state.sort === 'rating') r.sort((a, b) => b.rating - a.rating);
    else if (state.sort === 'price') r.sort((a, b) => minP(a) - minP(b));
    else r.sort((a, b) => (b.pick ? 1 : 0) - (a.pick ? 1 : 0) || b.score - a.score);
    list = r.length ? `<div class="stagger">${r.map(marketerCard).join('')}</div>` : `<div class="empty">조건에 맞는 마케터가 없어요.<br>필터를 바꿔 보세요.</div>`;
    list = `<div class="result-bar"><span class="caption">마케터 <b style="color:var(--ink)">${r.length}명</b></span>
      <select class="sort" data-sort aria-label="정렬">
        <option value="rec" ${state.sort === 'rec' ? 'selected' : ''}>추천순</option>
        <option value="rating" ${state.sort === 'rating' ? 'selected' : ''}>레이팅순</option>
        <option value="price" ${state.sort === 'price' ? 'selected' : ''}>가격 낮은순</option>
      </select></div>${list}`;
  } else {
    const r = TEAMS.filter(t => state.cat === 'all' || t.cats.includes(state.cat));
    list = `<div class="result-bar"><span class="caption">팀 <b style="color:var(--ink)">${r.length}개</b></span></div>` +
      (r.length ? `<div class="stagger">${r.map(teamCard).join('')}</div>` : `<div class="empty">이 분야를 맡는 팀이 아직 없어요.</div>`);
  }

  return `<div class="wrap" style="padding-top:8px">
    <h1 class="h1" style="margin-bottom:16px">마케터 찾기</h1>
    <div class="seg">${segBtn('solo', '개인 마케터')}${segBtn('team', '팀')}</div>
    <div class="filter-label">분야</div>
    <div class="chip-row">${catChips}</div>
    ${state.seg === 'solo' ? `
      <div class="filter-label">티어</div>
      <div class="chip-row">${tierChips}</div>
      <div class="filter-label">예산</div>
      <div class="chip-row"><button type="button" class="chip ${state.budget ? 'on' : ''}" data-budget>30만 원 이하로 시작 가능</button></div>` : ''}
    ${list}
  </div>`;
}

function viewMarketer(id) {
  const m = MM[id];
  if (!m) return notFound();
  const t = T[m.tier];
  const teams = TEAMS.filter(tm => tm.leader === id || tm.members.includes(id));
  return `
  <section class="profile-head">
    <div class="profile-id">
      <div class="avatar lg ${m.tier === 'pro' || m.tier === 'elite' ? 'ink' : ''}">${initials(m.name)}</div>
      <div>
        <div class="name">${m.name}</div>
        <div style="margin-top:6px">${badge(m.tier, 'lg')}</div>
      </div>
    </div>
    <p class="caption" style="margin-top:14px">${m.area} · ${m.fields.map(f => f[0]).join(' · ')}</p>
    <p style="margin-top:10px">${m.intro}</p>
    ${m.tier === 'rookie' ? `<div class="panel" style="margin-top:16px;padding:16px 18px;border-radius:var(--radius-md);display:flex;gap:10px;align-items:flex-start">
      <span style="flex:none;width:20px;height:20px;margin-top:2px">${capDot('rookie')}</span>
      <p style="font-size:14px;line-height:1.55">루키 마케터예요. 건당 <b>30만 원</b>까지 맡을 수 있어서 작은 의뢰를 부담 없이 맡기기 좋아요.</p></div>` : ''}
  </section>

  <section class="wrap" style="margin-top:24px">
    <div class="stat-grid">
      <div class="stat"><div class="v num">${num(m.rating)}</div><div class="k">레이팅 · 최근 12개월</div></div>
      <div class="stat"><div class="v">${I.star.replace('class="star"', 'class="star" style="width:18px;height:18px;vertical-align:-2px"')} ${m.score.toFixed(1)}</div><div class="k">평균 평점</div></div>
      <div class="stat"><div class="v">${m.done}건</div><div class="k">완료 의뢰</div></div>
      <div class="stat"><div class="v">${m.rehire ? m.rehire + '%' : '—'}</div><div class="k">재의뢰율</div></div>
    </div>
  </section>

  <section class="wrap section" style="margin-top:32px">
    <h2 class="h3" style="margin-bottom:12px">분야 뱃지</h2>
    <div class="field-badges">${m.fields.map(f => `<span class="fbadge"><span class="lv">Lv.${f[1]}</span>${f[0]}</span>`).join('')}</div>
    <p class="caption" style="margin-top:10px">분야별 완료 실적으로 레벨이 올라가요. 종합 티어와 따로 매겨요.</p>
  </section>

  <section class="wrap section" style="margin-top:32px">
    <h2 class="h3" style="margin-bottom:12px">패키지</h2>
    ${m.pkgs.map((p, i) => `<a class="card pkg" href="#/request/${m.id}?p=${i}">
      <div><div class="t">${p[0]}</div><div class="d">작업 기간 ${p[2]}</div></div>
      <div class="price">${won(p[1])}</div></a>`).join('')}
  </section>

  <section class="wrap section" style="margin-top:32px">
    <div class="section-head" style="margin-bottom:12px"><h2 class="h3">인증 포트폴리오</h2><span class="caption">${m.pf.length}건</span></div>
    <div class="h-scroll">
      ${m.pf.map((p, i) => `<div class="pf">
        <div class="img">${thumb(i + m.name.length, p[0])}<span class="tag ${i % 3 === 0 ? 'lime' : 'ink'} vt">${I.check.replace('<svg', '<svg width="14" height="14" style="margin-right:4px"')}MaTi 인증</span></div>
        <div class="body"><div class="t">${p[0]}</div><div class="r">${p[1]}</div></div></div>`).join('')}
    </div>
    <p class="caption" style="margin-top:10px">MaTi에서 수행하고 의뢰인이 완료 승인한 작업만 인증 포트폴리오로 표시돼요.</p>
  </section>

  ${teams.length ? `<section class="wrap section" style="margin-top:32px">
    <h2 class="h3" style="margin-bottom:12px">소속 팀</h2>
    ${teams.map(tm => `<a class="card pkg" href="#/t/${tm.id}"><div><div class="t">${tm.name}</div><div class="d">${tm.leader === id ? '팀장' : '팀원'} · 팀 완료 ${tm.done}건</div></div><span style="width:20px;height:20px">${I.right}</span></a>`).join('')}
  </section>` : ''}

  <section class="wrap section" style="margin-top:32px">
    <h2 class="h3">후기 ${m.reviews.length}개</h2>
    ${m.reviews.map(r => `<div class="review"><div class="who"><span>의뢰인 · ${r[0]}</span><span class="stars">${I.star} ${r[1].toFixed(1)}</span></div><p>${r[2]}</p></div>`).join('')}
  </section>

  <div class="cta-bar">
    <div class="p"><div class="caption">최저</div><div class="price">${won(Math.min(...m.pkgs.map(p => p[1])))}</div></div>
    <a class="btn" href="#/request/${m.id}">의뢰 요청하기</a>
  </div>`;
}

function viewRequest(id, q) {
  const m = MM[id];
  if (!m) return notFound();
  const isRookie = m.tier === 'rookie';
  const sel = q.get('p') != null ? +q.get('p') : 0;
  state.req = { id, pkg: sel, budget: m.pkgs[sel][1] };
  return `<div class="wrap" style="padding-top:8px">
    <div style="display:flex;gap:12px;align-items:center;margin-bottom:24px">
      <div class="avatar">${initials(m.name)}</div>
      <div><div class="h3">${m.name}에게 의뢰</div><div style="margin-top:2px">${badge(m.tier)}</div></div>
    </div>
    <form class="form" id="reqForm" novalidate>
      <div class="field">
        <label>어떤 일을 맡길까요</label>
        <div class="opt-grid">
          ${m.pkgs.map((p, i) => `<button type="button" class="opt ${i === sel ? 'on' : ''}" data-pkg="${i}"><span class="rd"></span><span class="t">${p[0]}<br><span class="caption">작업 기간 ${p[2]}</span></span><span class="pr">${won(p[1])}</span></button>`).join('')}
          <button type="button" class="opt" data-pkg="-1"><span class="rd"></span><span class="t">직접 요청하기<br><span class="caption">예산과 내용을 정해서 견적 받기</span></span></button>
        </div>
      </div>
      <div class="field">
        <label for="budget">예산</label>
        <div class="input-wrap"><input class="input num" id="budget" inputmode="numeric" value="${num(m.pkgs[sel][1])}" autocomplete="off"><span class="unit">원</span></div>
        <div id="budgetMsg">${isRookie ? '<div class="hint">루키 마케터는 건당 30만 원까지 맡을 수 있어요.</div>' : '<div class="hint">마케터와 협의해 최종 금액을 정해요.</div>'}</div>
      </div>
      <div class="field">
        <label for="due">희망 완료일</label>
        <input class="input" id="due" type="date" value="${new Date(Date.now() + 10 * 864e5).toISOString().slice(0, 10)}">
      </div>
      <div class="field">
        <label for="memo">요청 내용</label>
        <textarea class="textarea" id="memo" placeholder="가게 소개, 원하는 분위기, 참고 계정 등을 적어 주세요.">연남동에서 작은 꽃집을 해요. 12월 연말 시즌에 맞춰 피드 분위기를 바꾸고 싶어요.</textarea>
      </div>
      <div class="panel" style="padding:16px 18px;border-radius:var(--radius-md);display:flex;gap:10px;align-items:flex-start">
        <span style="flex:none;width:22px;height:22px">${I.shield}</span>
        <p style="font-size:14px;line-height:1.55">대금은 MaTi가 안전하게 맡아 두고, 작업을 완료 승인한 뒤에 마케터에게 정산해요.</p>
      </div>
      <button class="btn block" type="submit" id="reqSubmit">요청 보내기</button>
      <p class="caption" style="text-align:center">데모라서 실제로 전송되지는 않아요.</p>
    </form>
  </div>`;
}

function viewDone(id) {
  const m = MM[id] || M[0];
  const steps = [
    ['요청 보냄', '방금', true], ['견적·협의', `${m.name} 마케터가 확인하면 알려 드려요.`],
    ['안전 결제', '대금을 MaTi가 맡아 둬요.'], ['작업·중간 보고', '진행 상황을 단계별로 확인해요.'],
    ['완료 승인', '승인하면 마케터에게 라임으로 정산돼요.'], ['후기 작성', '후기는 마케터의 레이팅과 포트폴리오에 반영돼요.'],
  ];
  return `<section class="done-hero">
    <svg class="done-mark" viewBox="0 0 120 120"><rect width="120" height="120" rx="32" fill="#D8F65A"><animateTransform attributeName="transform" type="scale" values="0.5;1.06;1" keyTimes="0;.6;1" dur=".5s" additive="sum" /></rect><path d="M36 62l16 16 32-34" fill="none" stroke="#0D0D26" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"><animate attributeName="stroke-dashoffset" from="1" to="0" begin=".3s" dur=".45s" fill="freeze"/></path></svg>
    <h1 class="h2">요청을 보냈어요</h1>
    <p class="caption" style="margin-top:6px">${m.name} 마케터가 확인하면 견적을 보내 드려요.</p>
  </section>
  <section class="wrap">
    <div class="panel">
      <div class="timeline stagger">
        ${steps.map(s => `<div class="tl ${s[2] ? 'done' : ''}"><span class="dot"></span><div><div class="t">${s[0]}</div><div class="d">${s[1]}</div></div></div>`).join('')}
      </div>
    </div>
    <a class="btn secondary block" href="#/explore" style="margin-top:20px">다른 마케터 둘러보기</a>
  </section>`;
}

function viewTiers() {
  const sel = T[state.tierSel];
  const idx = TIERS.indexOf(sel);
  return `<div class="wrap" style="padding-top:8px">
    <span class="label kicker">5 TIERS</span>
    <h1 class="h1">점이 채워질수록<br>높은 티어예요</h1>
    <p class="caption" style="margin-top:10px">막대를 눌러 티어별 조건을 확인해 보세요.</p>

    <div class="stair" role="tablist" aria-label="티어">
      ${TIERS.map((t, i) => `<button type="button" role="tab" aria-selected="${t.id === sel.id}" class="step ${t.id === sel.id ? 'on' : ''}" data-step="${t.id}" style="height:${24 + i * 19}%;animation-delay:${i * .06}s">
        <span class="cap">${capDot(t.id)}<span>${t.en}</span></span><span class="ko">${t.ko}</span></button>`).join('')}
    </div>

    <div class="tier-detail panel-ink" id="tierDetail">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        ${badge(sel.id, 'lg')}
        <span class="tag" style="background:rgba(255,255,255,.1);color:#fff">${sel.how}</span>
      </div>
      <p style="margin-top:16px;font-size:15.5px;line-height:1.65">${sel.note}</p>
      <dl class="kv" style="margin-top:18px">
        <dt>${idx === 0 ? '시작' : '승급 조건'}</dt><dd>${sel.cond}</dd>
        <dt>수임 제한</dt><dd>${sel.limit}</dd>
        <dt>수수료</dt><dd>${sel.fee}%</dd>
        <dt>혜택</dt><dd>${sel.perk}</dd>
      </dl>
    </div>

    <section class="section" style="margin-top:36px">
      <h2 class="h3">승급 방식</h2>
      <div class="flow" style="margin-top:14px">
        <div class="flow-step"><span class="n">1</span><div><div class="t">루키 · 라이징 · 프로는 자동 승급</div><div class="d">조건을 채우면 바로 올라가요.</div></div></div>
        <div class="flow-step"><span class="n">2</span><div><div class="t">엘리트는 본사 심사</div><div class="d">포트폴리오 3건, 성과 인증 자료, 의뢰인 평판, 신뢰·윤리를 확인해요.</div></div></div>
        <div class="flow-step"><span class="n">3</span><div><div class="t">마스터는 분기 랭킹 정원제</div><div class="d">엘리트 중 레이팅 상위 50명만 달 수 있어요.</div></div></div>
      </div>
    </section>

    <section class="section" style="margin-top:36px">
      <h2 class="h3">티어가 높을수록 수수료가 낮아요</h2>
      <div class="fee-row" style="margin-top:14px">
        ${TIERS.map(t => `<div class="fee ${t.id === sel.id ? 'on' : ''}"><div class="v">${t.fee}%</div><div class="k">${t.ko}</div></div>`).join('')}
      </div>
    </section>

    <section class="section" style="margin-top:36px">
      <h2 class="h3">레이팅은 이렇게 쌓여요</h2>
      <p class="caption" style="margin:6px 0 14px">최근 12개월 실적만 반영해서 꾸준히 활동해야 티어를 지킬 수 있어요.</p>
      <div class="formula">
        건별 레이팅 = 기본 10 × 금액 계수 × 평점 계수 × 기한 계수<br>
        <span>+ 재의뢰 보너스 30 · 성과 인증 보너스 20</span><br>
        <span>− 분쟁 패소 100 · 노쇼 300과 1단계 강등</span>
      </div>
    </section>
  </div>`;
}

function viewTeams() {
  return `<div class="wrap" style="padding-top:8px">
    <span class="label kicker">TEAM</span>
    <h1 class="h1">혼자 어려운 일은<br>팀으로 맡아요</h1>
    <p class="caption" style="margin-top:10px">팀장 1명과 팀원 2~6명이 함께 수임해요. 수익은 미리 정한 비율대로 각자의 지갑에 자동으로 나눠 들어가요.</p>
    <div class="stat-grid" style="margin:24px 0 28px">
      <div class="stat"><div class="v">2~6명</div><div class="k">팀원 구성</div></div>
      <div class="stat"><div class="v">팀장 기준</div><div class="k">수임 한도</div></div>
    </div>
    <div class="stagger">${TEAMS.map(teamCard).join('')}</div>
    <div class="panel-lime" style="margin-top:24px">
      <h2 class="h3">루키도 큰 프로젝트를 경험해요</h2>
      <p style="margin-top:8px;font-size:15px">팀 의뢰에서는 루키의 30만 원 상한이 적용되지 않아요. 상위 티어 팀장에게 배우면서 경력을 쌓아요.</p>
    </div>
  </div>`;
}

function viewTeam(id) {
  const t = TT[id];
  if (!t) return notFound();
  const L = MM[t.leader];
  const total = t.pkg[1];
  const colors = ['#0D0D26', '#D8F65A', '#F1FBC8', '#E2E2E8'];
  const textC = ['#fff', '#0D0D26', '#0D0D26', '#0D0D26'];
  return `<section class="profile-head">
    <span class="label kicker">TEAM</span>
    <div class="name h1">${t.name}</div>
    <div class="m-meta" style="margin-top:6px"><span>${I.star} <b>${t.score.toFixed(1)}</b></span><span>팀 완료 <b>${t.done}건</b></span><span>팀장 <b>${L.name}</b></span></div>
    <p style="margin-top:12px">${t.intro}</p>
  </section>

  <section class="wrap section" style="margin-top:28px">
    <h2 class="h3" style="margin-bottom:4px">구성원</h2>
    ${[t.leader, ...t.members].map((mid, i) => { const m = MM[mid]; return `<a class="list-row" href="#/m/${mid}">
      <div class="avatar sm ${i === 0 ? 'ink' : ''}">${initials(m.name)}</div>
      <div style="flex:1"><div style="font-weight:800">${m.name} <span class="caption" style="font-weight:700">${i === 0 ? '팀장' : '팀원'}</span></div><div class="caption">${m.fields[0][0]} Lv.${m.fields[0][1]}</div></div>
      ${badge(m.tier)}</a>`; }).join('')}
  </section>

  <section class="wrap section" style="margin-top:28px">
    <div class="card" style="padding:20px">
      <span class="label kicker">TEAM PACKAGE</span>
      <div class="h3">${t.pkg[0]}</div>
      <p class="caption" style="margin-top:4px">${t.pkg[3]} · ${t.pkg[2]}</p>
      <div class="price" style="font-size:22px;margin-top:10px">${won(total)}</div>
    </div>
  </section>

  <section class="wrap section" style="margin-top:28px">
    <h2 class="h3">수익 배분</h2>
    <p class="caption" style="margin:4px 0 16px">의뢰를 시작하기 전에 정한 비율대로 정산 때 자동으로 나눠요. (수수료 차감 전 기준)</p>
    <div class="split-bar">
      ${t.split.map((s, i) => `<div style="width:${s[1]}%;background:${colors[i]};color:${textC[i]};animation-delay:${i * .12}s">${s[1]}%</div>`).join('')}
    </div>
    <div class="split-legend" style="margin-top:8px">
      ${t.split.map((s, i) => `<div class="list-row"><span class="sw" style="background:${colors[i]};${i === 3 || i === 2 ? 'box-shadow:inset 0 0 0 1.5px #0D0D26' : ''}"></span>
        <div style="flex:1"><div style="font-weight:700">${MM[s[0]].name} <span class="caption">${s[2]}</span></div></div>
        <div style="text-align:right"><div style="font-weight:800" class="num">${num(total * s[1] / 100)} 라임</div></div></div>`).join('')}
    </div>
    ${t.members.some(mid => MM[mid].tier === 'rookie') ? `<p class="caption" style="margin-top:10px">루키 팀원도 팀 의뢰에서는 30만 원 상한 없이 참여해요.</p>` : ''}
  </section>

  <div class="cta-bar">
    <div class="p"><div class="caption">팀 패키지</div><div class="price">${won(total)}</div></div>
    <a class="btn" href="#/request/${t.leader}" data-toast-team>팀에 의뢰하기</a>
  </div>`;
}

function viewMe() {
  const m = MM[ME.id];
  const r = ME.need[0];
  const pct = Math.round(r[1] / r[2] * 100);
  const bpct = Math.round(ME.bonus / ME.bonusMin * 100);
  return `<div class="wrap" style="padding-top:8px">
    <div style="display:flex;gap:14px;align-items:center">
      <div class="avatar lg">${initials(m.name)}</div>
      <div><span class="caption">마케터 · 데모 계정</span><div class="h2">${m.name}</div></div>
    </div>

    <div class="panel-ink me-tier" style="margin-top:20px">
      <div class="row">${badge(ME.tier, 'lg')}<span class="caption">다음 티어 ${badge(ME.next)}</span></div>
      <div style="margin-top:20px;display:flex;align-items:baseline;justify-content:space-between">
        <div><span class="caption">레이팅</span><div style="font-size:32px;font-weight:800;line-height:1.2" class="num" data-count="${r[1]}">0</div></div>
        <div class="caption num">/ ${num(r[2])}</div>
      </div>
      <div class="progress"><i data-w="${pct}"></i></div>
      <p style="margin-top:12px;font-weight:700">프로 승급까지 레이팅 ${num(r[2] - r[1])}, 완료 ${ME.need[1][2] - ME.need[1][1]}건 남았어요</p>
      <div class="req">
        ${ME.need.map(([k, v, goal]) => { const ok = v >= goal; const unit = k === '완료' ? '건' : k === '재의뢰율' ? '%' : ''; return `<div><div class="k">${k} · 목표 ${num(goal)}${unit}</div><div class="v">${ok ? I.check : ''}${k === '평점' ? v.toFixed(1) : num(v)}${unit}</div></div>`; }).join('')}
      </div>
    </div>

    <section class="section" style="margin-top:32px">
      <div class="section-head" style="margin-bottom:12px"><h2 class="h3">라임 지갑</h2><span class="caption">1라임 = 1원</span></div>
      <div class="wallet">
        <div class="wal" style="background:var(--surface-alt)">
          <div class="caption">원수입 라임 · 바로 출금 가능</div>
          <div class="amt num">${num(ME.earn)}<small>라임</small></div>
          <div class="row"><span class="caption">의뢰 대금에서 수수료를 뺀 보수예요.</span><button type="button" class="btn sm" data-toast="데모에서는 출금이 실행되지 않아요.">출금</button></div>
        </div>
        <div class="wal panel-lime" style="border-radius:var(--radius-lg)">
          <div class="caption">보너스 라임 · 3만 라임부터 출금</div>
          <div class="amt num">${num(ME.bonus)}<small>/ ${num(ME.bonusMin)}</small></div>
          <div class="progress" style="background:rgba(13,13,38,.12)"><i data-w="${bpct}" style="background:#0D0D26"></i></div>
          <p style="margin-top:10px;font-size:14px;font-weight:700">${num(ME.bonusMin - ME.bonus)} 라임 더 모이면 출금할 수 있어요</p>
          <p style="font-size:13px;margin-top:2px;color:#3A3F1C">출금 전에도 프리미엄 노출·교육·멘토링에 쓸 수 있어요.</p>
        </div>
      </div>
    </section>

    <section class="section" style="margin-top:28px">
      <button type="button" class="card" data-sim style="width:100%;text-align:left;padding:20px;display:flex;gap:14px;align-items:center;background:var(--brand-lime-soft);border-color:var(--brand-ink)">
        <span style="flex:none;width:44px;height:44px;border-radius:50%;background:var(--brand-ink);display:grid;place-items:center">${capDot('rookie').replace('#0D0D26', '#D8F65A').replace('<svg', '<svg width="20" height="20"')}</span>
        <span style="flex:1"><span style="display:block;font-weight:800;font-size:16px">첫 의뢰 축하 보너스</span><span class="caption">가입 후 첫 의뢰는 수수료만큼 보너스로 돌려받아요. 정산을 확인해 보세요.</span></span>
        <span style="width:20px;height:20px;flex:none">${I.right}</span>
      </button>
    </section>

    <section class="section" style="margin-top:28px">
      <h2 class="h3" style="margin-bottom:4px">진행 중인 의뢰</h2>
      ${ME.doing.map(d => `<div class="list-row"><div style="flex:1"><div style="font-weight:700">${d[0]}</div><div class="caption">${d[1]}</div></div><div style="width:120px"><div class="progress light" style="margin:0;height:8px"><i data-w="${d[2] === 2 ? 85 : 40}"></i></div></div></div>`).join('')}
    </section>

    <section class="section" style="margin-top:28px">
      <h2 class="h3" style="margin-bottom:4px">라임 내역</h2>
      ${ME.tx.map(x => `<div class="tx"><div><div class="t">${x[0]}</div><div class="d">${x[1]}</div></div><div class="a num">+${num(x[2])}<small>${x[3] === 'bonus' ? '보너스 라임' : '원수입 라임'}</small></div></div>`).join('')}
    </section>

    <section class="section" style="margin-top:28px">
      <h2 class="h3" style="margin-bottom:12px">분야 뱃지</h2>
      <div class="field-badges">${m.fields.map(f => `<span class="fbadge"><span class="lv">Lv.${f[1]}</span>${f[0]}</span>`).join('')}</div>
      <a class="btn secondary block" href="#/m/${m.id}" style="margin-top:20px">내 공개 프로필 보기</a>
      <button type="button" class="btn secondary block" style="margin-top:10px" data-toast="활동 이력 증명서는 정식 서비스에서 발급돼요.">활동 이력 증명서 발급</button>
    </section>
  </div>`;
}

function notFound() {
  return `<div class="empty"><p>페이지를 찾을 수 없어요.</p><a class="btn" href="#/" style="margin-top:16px">홈으로</a></div>`;
}

/* ---------------- 첫 의뢰 정산 시트 ---------------- */
function openSim() {
  const amt = 100000, fee = 15000;
  const sheet = $('#sheet .sheet');
  sheet.innerHTML = `<div class="grab"></div>
    <span class="label kicker">FIRST REQUEST</span>
    <h2 class="h2" id="sheet-title">첫 의뢰 정산 예시</h2>
    <p class="caption" style="margin-top:6px">루키 수수료 15%, 10만 원 의뢰 기준이에요.</p>
    <div class="calc" style="margin-top:16px">
      <div class="r" style="animation-delay:.05s"><span>의뢰 금액</span><b class="num">${num(amt)}원</b></div>
      <div class="r" style="animation-delay:.25s"><span>플랫폼 수수료 15%</span><b class="num">−${num(fee)}</b></div>
      <div class="r" style="animation-delay:.45s"><span>원수입 라임</span><b class="num">${num(amt - fee)}</b></div>
      <div class="r" style="animation-delay:.75s"><span class="bonus-pop"><span class="tag lime" style="border:1.5px solid #0D0D26">첫 의뢰 축하 보너스</span></span><b class="num">+${num(fee)}</b></div>
      <div class="r total" style="animation-delay:1.05s"><span style="font-weight:800">받는 총액</span><b class="num" id="simTotal">${num(amt - fee)}</b></div>
    </div>
    <div class="panel" style="padding:16px 18px;border-radius:var(--radius-md);margin-top:8px">
      <p style="font-size:14px;line-height:1.6">수수료 면제와 같은 금액이지만, 수수료는 처음부터 그대로 보여 주고 같은 금액을 보너스로 더 드려요. 보너스는 보너스 라임으로 들어가고 3만 라임부터 출금할 수 있어요.</p>
    </div>
    <p class="caption" style="margin-top:12px;font-size:12.5px">지급 조건: 본인 인증 1인 1회, 첫 의뢰 완료 승인 시 지급. 자세한 내용은 이용약관에 안내돼요.</p>
    <button type="button" class="btn block" data-close style="margin-top:16px">확인</button>`;
  openSheet();
  setTimeout(() => countUp($('#simTotal'), amt - fee, amt, 700), 1250);
}
function openSheet() {
  const w = $('#sheet');
  w.classList.add('open'); w.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
}
function closeSheet() {
  const w = $('#sheet');
  w.classList.remove('open'); w.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
}

function countUp(el, from, to, dur) {
  if (!el) return;
  const t0 = performance.now();
  const step = now => {
    const p = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = num(Math.round(from + (to - from) * e));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---------------- 라우터 ---------------- */
const TABS = [
  ['#/', '홈', 'home', ['', 'home']],
  ['#/explore', '찾기', 'search', ['explore', 'm', 'request', 'done']],
  ['#/tiers', '티어', 'tier', ['tiers']],
  ['#/teams', '팀', 'team', ['teams', 't']],
  ['#/me', '내 활동', 'user', ['me']],
];

function parse() {
  const h = location.hash.replace(/^#/, '') || '/';
  const [path, qs] = h.split('?');
  const parts = path.split('/').filter(Boolean);
  return { parts, q: new URLSearchParams(qs || '') };
}

function render() {
  const { parts, q } = parse();
  const root = parts[0] || '';
  let html, title = null, back = false, cta = false;

  if (root === 'explore' && q.get('cat')) { state.seg = 'solo'; state.cat = q.get('cat'); }
  if (root === 'explore' && q.get('tier')) { state.seg = 'solo'; state.tier = q.get('tier'); }

  switch (root) {
    case '': html = viewHome(); break;
    case 'explore': html = viewExplore(); break;
    case 'm': html = viewMarketer(parts[1]); title = '마케터 프로필'; back = true; cta = true; break;
    case 'request': html = viewRequest(parts[1], q); title = '의뢰 요청'; back = true; break;
    case 'done': html = viewDone(parts[1]); title = '요청 완료'; back = false; break;
    case 'tiers': html = viewTiers(); break;
    case 'teams': html = viewTeams(); break;
    case 't': html = viewTeam(parts[1]); title = '팀 프로필'; back = true; cta = true; break;
    case 'me': html = viewMe(); break;
    default: html = notFound();
  }

  $('#topbar').innerHTML = back || title
    ? `${back ? `<button class="icon-btn" type="button" data-back aria-label="뒤로">${I.back}</button>` : '<span style="width:34px"></span>'}<div class="topbar-title">${title}</div>`
    : `<a class="lockup" href="#/" aria-label="MaTi 홈">${symbolSVG(32)}${wordSVG(19)}</a><span class="demo-pill">DEMO</span>`;

  $('#tabbar').innerHTML = TABS.map(([href, label, icon, roots]) =>
    `<a class="tab ${roots.includes(root) ? 'on' : ''}" href="${href}" ${roots.includes(root) ? 'aria-current="page"' : ''}>${I[icon]}<span>${label}</span></a>`).join('');

  const view = $('#view');
  view.className = cta ? 'has-cta' : '';
  view.innerHTML = html;
  void view.offsetWidth;
  view.classList.add('view-enter');
  window.scrollTo(0, 0);
  afterRender(root);
}

function afterRender(root) {
  // 진행 막대·숫자 애니메이션
  requestAnimationFrame(() => {
    setTimeout(() => {
      document.querySelectorAll('[data-w]').forEach(el => { el.style.width = el.dataset.w + '%'; });
      document.querySelectorAll('[data-count]').forEach(el => countUp(el, 0, +el.dataset.count, 1000));
    }, 80);
  });
  if (root === 'request') bindRequest();
}

function bindRequest() {
  const { id } = state.req;
  const m = MM[id];
  const isRookie = m.tier === 'rookie';
  const input = $('#budget');
  const msg = $('#budgetMsg');
  const submit = $('#reqSubmit');
  const parseB = () => +input.value.replace(/[^\d]/g, '') || 0;
  const validate = () => {
    const b = parseB();
    let bad = false;
    if (isRookie && b > 300000) {
      bad = true;
      msg.innerHTML = `<div class="err">${I.alert}<span>루키 마케터는 건당 30만 원까지 맡을 수 있어요. 더 큰 일은 라이징 이상 마케터나 팀에게 맡겨 주세요.</span></div>`;
    } else if (b < 10000) {
      bad = true;
      msg.innerHTML = `<div class="err">${I.alert}<span>예산은 1만 원 이상으로 적어 주세요.</span></div>`;
    } else {
      msg.innerHTML = isRookie ? '<div class="hint">루키 마케터는 건당 30만 원까지 맡을 수 있어요.</div>' : '<div class="hint">마케터와 협의해 최종 금액을 정해요.</div>';
    }
    input.classList.toggle('bad', bad);
    submit.disabled = bad;
    return !bad;
  };
  input.addEventListener('input', () => {
    const b = parseB();
    input.value = b ? num(b) : '';
    validate();
  });
  document.querySelectorAll('[data-pkg]').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('[data-pkg]').forEach(b => b.classList.toggle('on', b === btn));
    const i = +btn.dataset.pkg;
    if (i >= 0) input.value = num(m.pkgs[i][1]);
    else { input.value = ''; input.focus(); }
    validate();
  }));
  $('#reqForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) return;
    location.hash = `#/done/${id}`;
  });
}

/* ---------------- 이벤트 위임 ---------------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button, a');
  if (!t) {
    if (e.target.closest('[data-close]')) closeSheet();
    return;
  }
  if (t.matches('[data-back]')) { history.length > 1 ? history.back() : (location.hash = '#/'); return; }
  if (t.matches('[data-close]')) { closeSheet(); return; }
  if (t.matches('[data-seg]')) { state.seg = t.dataset.seg; rerender(); return; }
  if (t.matches('[data-cat]')) { state.cat = t.dataset.cat; rerender(); return; }
  if (t.matches('[data-tier]')) { state.tier = t.dataset.tier; rerender(); return; }
  if (t.matches('[data-budget]')) { state.budget = !state.budget; rerender(); return; }
  if (t.matches('[data-step]')) { state.tierSel = t.dataset.step; rerenderTiers(); return; }
  if (t.matches('[data-sim]')) { openSim(); return; }
  if (t.matches('[data-toast]')) { toast(t.dataset.toast); return; }
  if (t.matches('[data-toast-team]')) { toast('팀 의뢰는 팀장에게 전달돼요.'); }
});
document.addEventListener('change', e => {
  if (e.target.matches('[data-sort]')) { state.sort = e.target.value; rerender(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

/* 필터만 바뀔 때는 스크롤 위치를 지킴 */
function rerender() {
  const y = window.scrollY;
  const rows = [...document.querySelectorAll('.chip-row')].map(r => r.scrollLeft);
  $('#view').innerHTML = viewExplore();
  document.querySelectorAll('.chip-row').forEach((r, i) => { r.scrollLeft = rows[i] || 0; });
  window.scrollTo(0, y);
}
function rerenderTiers() {
  const y = window.scrollY;
  const prev = $('.stair');
  $('#view').innerHTML = viewTiers();
  document.querySelectorAll('.step').forEach(s => { s.style.animation = 'none'; });
  window.scrollTo(0, y);
}

window.addEventListener('hashchange', () => { closeSheet(); render(); });
window.addEventListener('scroll', () => {
  $('#topbar').classList.toggle('scrolled', window.scrollY > 4);
}, { passive: true });

/* ---------------- 로딩 화면 ---------------- */
function runSplash() {
  const sp = $('#splash');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let done = false;
  const finish = () => {
    if (done) return; done = true;
    render();
    sp.classList.add('out');
    setTimeout(() => sp.classList.add('gone'), 650);
  };
  setTimeout(finish, reduce ? 700 : 3300);
  sp.querySelector('.sp-skip').addEventListener('click', finish);
}

render();
runSplash();
})();
