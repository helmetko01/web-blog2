/**
 * 구름 노트 (Cloud Note) 블로그 초기 샘플 데이터 및 마스터 설정
 * 라벤더·스카이 블루 파스텔 다이어리 테마용
 */

export const CATEGORIES = ['전체', '일상', '여행', '에세이', '포토로그'];

export const MOOD_STICKERS = [
  { id: 'happy', emoji: '☁️', label: '몽글몽글' },
  { id: 'cozy', emoji: '🍵', label: '따뜻함' },
  { id: 'excited', emoji: '✨', label: '설렘' },
  { id: 'calm', emoji: '🌙', label: '차분함' },
  { id: 'wander', emoji: '✈️', label: '여행중' },
];

export const WEATHER_OPTIONS = [
  { id: 'sunny', emoji: '☀️', label: '맑음' },
  { id: 'cloudy', emoji: '⛅', label: '구름조금' },
  { id: 'rainy', emoji: '🌧️', label: '비' },
  { id: 'breeze', emoji: '🍃', label: '산들바람' },
];

export const PROFILE = {
  blogTitle: '구름 노트',
  blogSubtitle: 'Cloud Note · 일상과 여행을 기록하는 파스텔 다이어리',
  nickname: '소라 (Sora)',
  bio: '느리게 걷고, 작은 순간들을 종이 위에 눌러 담는 것을 좋아합니다. 라벤더빛 노을과 필름 카메라, 따뜻한 밀크티 한 잔의 여유를 기록해요.',
  todayMood: '몽글몽글 ☁️',
  todayWeather: '산들바람 🍃',
  favoriteThings: ['필름 카메라', '창가 자리 카페', '라벤더 향초', '기차 여행', '만년필 다이어리'],
  bucketList: [
    { id: 1, text: '교토 철학의 길 벚꽃 산책하기', done: true },
    { id: 2, text: '제주도 서쪽 해안도로 자전거 일주', done: true },
    { id: 3, text: '아이슬란드 오로라 필름에 담기', done: false },
    { id: 4, text: '나만의 작은 사진 에세이집 독립출판', done: false },
  ],
};

/**
 * 외부 이미지 로드 실패 시에도 깨지지 않도록 파스텔 일러스트 SVG 데이터 URI 생성
 */
export function createPastelIllustration(title, accent = '#C4B5FD', secondary = '#BAE6FD') {
  const safeTitle = (title || 'Cloud Note').slice(0, 18);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="${secondary}" stop-opacity="0.65"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#FAF8FF"/>
      <rect width="800" height="500" fill="url(#bg)"/>
      <circle cx="150" cy="120" r="80" fill="#FFFFFF" fill-opacity="0.45"/>
      <circle cx="650" cy="380" r="110" fill="#FFFFFF" fill-opacity="0.35"/>
      <path d="M120 340 Q240 240 380 310 T680 260 L800 500 L0 500 Z" fill="#FFFFFF" fill-opacity="0.45"/>
      <rect x="210" y="185" width="380" height="130" rx="20" fill="#FFFFFF" fill-opacity="0.82" stroke="${accent}" stroke-width="2"/>
      <text x="400" y="242" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="700" fill="#312E49">${safeTitle}</text>
      <text x="400" y="280" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#6E6A86">Cloud Note Scrapbook</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const INITIAL_POSTS = [
  {
    id: 'post-nonsan-topjeong',
    title: '논산 탑정호 출렁다리, 잔잔한 물빛 산책',
    excerpt: '충남 논산의 너른 탑정호를 가로지르는 출렁다리 위를 천천히 걸었다. 맑은 호수 수면 위로 부서지는 햇살과 선선한 바람 덕분에 마음이 한결 가벼워졌다.',
    content: `충남 논산의 너른 탑정호를 가로지르는 출렁다리 위를 천천히 걸었다. 맑은 호수 수면 위로 부서지는 햇살과 선선한 바람 덕분에 마음이 한결 가벼워졌다.\n\n해 질 녘 호수 데크길을 따라 산책하며 오늘의 여유를 사진과 노트에 담아보았다.`,
    category: '여행',
    date: '2026-12-10',
    mood: 'wander',
    weather: 'breeze',
    location: '충남 논산 탑정호',
    regionId: null,
    tags: ['논산', '탑정호', '출렁다리', '여행기록'],
    coverImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/View_of_Tapjeong_Reservoir_from_an_observation_building_on_a_jetty._September_2014.jpg/1280px-View_of_Tapjeong_Reservoir_from_an_observation_building_on_a_jetty._September_2014.jpg',
    likes: 0,
    comments: [],
  },
  {
    id: 'post-jeju-spring',
    title: '제주의 푸른 바람과 유채꽃 사이를 걷던 오후',
    excerpt: '애월 해안도로를 따라 걷다 마주한 작은 책방, 그리고 바다가 보이는 창가 자리에서 마신 따뜻한 유자차 이야기.',
    content: `오전 내내 흐리던 하늘이 오후 두 시쯤 거짓말처럼 맑게 개었다. 애월 해안도로의 돌담길을 따라 천천히 걸으며 필름 카메라 셔터를 몇 번이나 눌렀는지 모른다.\n\n길 끝에서 우연히 발견한 작은 독립서점에서는 은은한 우드 향과 잔잔한 피아노 소리가 흘러나오고 있었다. 창가 자리에 앉아 따뜻한 유자차를 마시며 여행 노트를 꺼내 오늘의 감정을 두 페이지 가득 채웠다.\n\n여행에서 가장 기억에 남는 것은 거창한 명소보다 이렇게 우연히 마주친 고요한 오후의 온도인 것 같다.`,
    category: '여행',
    date: '2026-12-02',
    mood: 'wander',
    weather: 'breeze',
    location: '제주 애월',
    regionId: 'jeju',
    tags: ['제주도', '혼자여행', '독립서점', '필름기록'],
    coverImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Canola_Flowers_Jeju_Island-_%EC%A0%9C%EC%A3%BC%EB%8F%84_%EC%9C%A0%EC%B1%84%EA%BD%83.jpg/1280px-Canola_Flowers_Jeju_Island-_%EC%A0%9C%EC%A3%BC%EB%8F%84_%EC%9C%A0%EC%B1%84%EA%BD%83.jpg',
    likes: 24,
    comments: [
      {
        id: 'c-1',
        author: '하늘구름',
        text: '애월 책방 분위기 너무 좋아 보여요! 다음 제주 여행 때 꼭 들러보고 싶네요.',
        createdAt: '2026-12-03',
      },
    ],
  },
  {
    id: 'post-lavender-tea',
    title: '비 오는 토요일, 라벤더 밀크티와 다꾸 타임',
    excerpt: '창밖으로 빗소리가 들리는 주말 오후. 새로 산 마스킹 테이프와 스티커를 꺼내 밀린 다이어리를 꾸며보았다.',
    content: `아침부터 보슬비가 내리는 토요일에는 괜히 집 밖으로 나가기보다 책상 앞에 오래 앉아 있고 싶어진다.\n\n냄비에 우유를 데워 라벤더 찻잎을 우리고, 꿀을 한 스푼 넣어 따뜻한 밀크티를 만들었다. 책상 위에는 지난주 문구점에서 데려온 파스텔 톤 마스킹 테이프와 구름 스티커들을 한가득 펼쳐두었다.\n\n좋아하는 플레이리스트를 틀어두고 지난 한 주 동안 찍은 영수증과 티켓들을 하나씩 오려 붙이다 보니 어느새 마음이 몽글몽글해졌다.`,
    category: '일상',
    date: '2026-11-28',
    mood: 'cozy',
    weather: 'rainy',
    location: '서울 연남동',
    regionId: 'seoul',
    tags: ['다꾸', '주말일상', '홈카페', '라벤더'],
    coverImage: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Lavender_Wedding_Cupcakes_%283832150940%29.jpg',
    likes: 18,
    comments: [],
  },
  {
    id: 'post-kyoto-morning',
    title: '교토 가모강변의 이른 아침 산책',
    excerpt: '관광객이 깨어나기 전 오전 7시, 물안개가 살짝 피어오른 가모강을 따라 달리고 걷던 로컬들의 풍경.',
    content: `여행지에서는 늘 조금 일찍 일어나 동네의 아침을 구경하곤 한다. 교토에 머무는 동안 가장 좋아했던 시간은 오전 7시의 가모강변이었다.\n\n차분한 하늘빛 아래 강을 건너는 징검다리를 밟고 지나가는 학생들, 벤치에 앉아 샌드위치를 먹는 노부부의 모습이 마치 영화의 한 장면처럼 평화로웠다.\n\n돌아오는 길에 들른 오래된 킷사텐에서 먹은 두툼한 타마고 산도와 드립 커피의 맛은 오래도록 잊지 못할 것 같다.`,
    category: '여행',
    date: '2026-11-19',
    mood: 'calm',
    weather: 'sunny',
    location: '일본 교토',
    regionId: 'kyoto',
    tags: ['교토', '가모강', '아침산책', '일본여행'],
    coverImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/JP_%E6%97%A5%E6%9C%AC_Japan_%E4%BA%AC%E9%83%BD_Kyoto_%E9%B4%A8%E5%B7%9D_Kamo_River_Bridge_view_1128am_morning_June_2026_N13P_01.jpg/1280px-JP_%E6%97%A5%E6%9C%AC_Japan_%E4%BA%AC%E9%83%BD_Kyoto_%E9%B4%A8%E5%B7%9D_Kamo_River_Bridge_view_1128am_morning_June_2026_N13P_01.jpg',
    likes: 31,
    comments: [
      {
        id: 'c-2',
        author: '민트티',
        text: '이른 아침 가모강 사진과 글에서 차분한 공기가 느껴져요.',
        createdAt: '2026-11-20',
      },
    ],
  },
  {
    id: 'post-slow-essay',
    title: '조금 느리게 걸어도 괜찮은 이유에 대하여',
    excerpt: '남들의 속도에 맞추느라 숨이 찰 때, 나만의 보폭을 지켜주는 작은 습관들을 떠올려 본다.',
    content: `요즘은 모두가 빠른 속도로 어딘가를 향해 달려가는 것처럼 보인다. 나 역시 가끔은 조급한 마음에 쫓겨 하루를 정신없이 보내곤 한다.\n\n하지만 다이어리에 하루 세 줄씩 그날의 고마웠던 일을 적다 보면, 속도가 아니라 방향과 밀도가 중요하다는 걸 다시금 깨닫는다.\n\n오늘 하늘이 유난히 예뻤다는 것, 좋아하는 노래를 들으며 퇴근했다는 것. 그런 사소한 기쁨들을 놓치지 않기 위해서라도 나는 조금 천천히 걷기로 했다.`,
    category: '에세이',
    date: '2026-11-10',
    mood: 'happy',
    weather: 'cloudy',
    location: '서재 책상',
    regionId: null,
    tags: ['에세이', '생각정리', '마음기록'],
    coverImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/A_person_with_curly_hair_writes_in_an_open_notebook%2C_surrounded_by_scattered_pages_and_a_vintage_camera_on_the_table.jpg/1280px-A_person_with_curly_hair_writes_in_an_open_notebook%2C_surrounded_by_scattered_pages_and_a_vintage_camera_on_the_table.jpg',
    likes: 27,
    comments: [],
  },
  {
    id: 'post-gangneung-sea',
    title: '강릉 안목해변, 겨울 바다의 파스텔 노을',
    excerpt: '해 질 녘 하늘이 분홍빛과 라벤더빛으로 물들던 순간, 차가운 바닷바람마저 포근하게 느껴졌다.',
    content: `KTX를 타고 두 시간 남짓 달려 도착한 강릉. 겨울 문턱의 바다는 맑고 투명한 에메랄드빛을 띠고 있었다.\n\n오후 다섯 시가 되자 수평선 너머로 해가 기울면서 하늘 전체가 솜사탕 같은 파스텔 톤으로 물들기 시작했다. 연보라색과 하늘색이 섞인 그 오묘한 그라데이션을 눈에 담으려 한참을 모래사장에 서 있었다.\n\n손이 시릴 때쯤 근처 카페에서 사 마신 따뜻한 아인슈페너가 오늘의 완벽한 마침표가 되어주었다.`,
    category: '포토로그',
    date: '2026-11-01',
    mood: 'excited',
    weather: 'sunny',
    location: '강원 강릉',
    regionId: 'gangneung',
    tags: ['강릉', '겨울바다', '노을', '포토로그'],
    coverImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Beach_in_Gangneung_%2855439566654%29.jpg/1280px-Beach_in_Gangneung_%2855439566654%29.jpg',
    likes: 22,
    comments: [],
  },
];

export const TRAVEL_REGIONS = [
  {
    id: 'seoul',
    name: '서울 · 연남/서촌',
    country: '대한민국',
    x: 42,
    y: 28,
    visitedAt: '2026.11',
    summary: '골목골목 숨어 있는 아기자기한 문구점과 카페를 찾아다니는 일상 여행지.',
    stampColor: 'bg-lavender-100 text-lavender-500 border-lavender-300',
    postIds: ['post-lavender-tea'],
  },
  {
    id: 'gangneung',
    name: '강원 · 강릉',
    country: '대한민국',
    x: 64,
    y: 25,
    visitedAt: '2026.11',
    summary: '기차 타고 훌쩍 떠나기 좋은 동해 바다와 솔향 가득한 커피 거리.',
    stampColor: 'bg-sky-100 text-sky-500 border-sky-300',
    postIds: ['post-gangneung-sea'],
  },
  {
    id: 'jeju',
    name: '제주 · 애월/협재',
    country: '대한민국',
    x: 34,
    y: 78,
    visitedAt: '2026.12',
    summary: '에메랄드빛 바다와 돌담길, 바람이 머무는 독립서점들의 섬.',
    stampColor: 'bg-sky-100 text-sky-500 border-sky-300',
    postIds: ['post-jeju-spring'],
  },
  {
    id: 'kyoto',
    name: '일본 · 교토',
    country: '일본',
    x: 80,
    y: 56,
    visitedAt: '2026.11',
    summary: '가모강변의 고요한 아침과 오래된 찻집이 어우러진 감성 도시.',
    stampColor: 'bg-lavender-100 text-lavender-500 border-lavender-300',
    postIds: ['post-kyoto-morning'],
  },
];

export const INITIAL_PHOTOS = [
  {
    id: 'photo-1',
    title: '애월 바다가 보이는 창가',
    location: '제주 애월',
    date: '2026.12.02',
    caption: '파도 소리를 들으며 마신 따뜻한 유자차',
    tilt: '-rotate-2',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Hyeopjae.jpg/1280px-Hyeopjae.jpg',
  },
  {
    id: 'photo-2',
    title: '라벤더 마스킹 테이프 컬렉션',
    location: '연남동 작업실',
    date: '2026.11.28',
    caption: '비 오는 날 책상 위 작은 행복들',
    tilt: 'rotate-1',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Lavandula_angustifolia_%28English_lavender%29%2C_flower_spikes_%28SaatPilot%29.jpg/1280px-Lavandula_angustifolia_%28English_lavender%29%2C_flower_spikes_%28SaatPilot%29.jpg',
  },
  {
    id: 'photo-3',
    title: '가모강의 물안개',
    location: '일본 교토',
    date: '2026.11.19',
    caption: '오전 7시, 아무도 없는 강변 산책로',
    tilt: '-rotate-1',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Kamo-gawa_in_Kyoto_Birds_feeding_hdsr_S5_01.jpg/1280px-Kamo-gawa_in_Kyoto_Birds_feeding_hdsr_S5_01.jpg',
  },
  {
    id: 'photo-4',
    title: '안목해변 솜사탕 하늘',
    location: '강원 강릉',
    date: '2026.11.01',
    caption: '연보라빛으로 물들던 겨울 바다 노을',
    tilt: 'rotate-2',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/DSC_7615_Evening_calm_beachside_caf%C3%A9_seating_under_soft_lights_with_a_pastel_sunset_and_silhouetted_trees_by_the_shore.jpg/1280px-DSC_7615_Evening_calm_beachside_caf%C3%A9_seating_under_soft_lights_with_a_pastel_sunset_and_silhouetted_trees_by_the_shore.jpg',
  },
  {
    id: 'photo-5',
    title: '서촌 골목의 오래된 책방',
    location: '서울 서촌',
    date: '2026.10.21',
    caption: '우연히 발견한 초판본 시집 한 권',
    tilt: '-rotate-2',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Bookshop_interior_-_geograph.org.uk_-_7540912.jpg/1280px-Bookshop_interior_-_geograph.org.uk_-_7540912.jpg',
  },
  {
    id: 'photo-6',
    title: '하늘공원 억새와 구름',
    location: '서울 마포',
    date: '2026.10.12',
    caption: '가을 바람에 흔들리던 은빛 물결',
    tilt: 'rotate-1',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Grasslands_at_Haneul_Park_in_Seoul.jpg/1280px-Grasslands_at_Haneul_Park_in_Seoul.jpg',
  },
];

export const INITIAL_GUESTBOOK = [
  {
    id: 'gb-1',
    author: '달빛산책',
    sticker: '🌸',
    noteColor: 'bg-lavender-100 border-lavender-200',
    message: '블로그 색감이 너무 포근하고 예뻐요! 제주도 글 읽고 여행 가고 싶어졌어요.',
    createdAt: '2026-12-05',
  },
  {
    id: 'gb-2',
    author: '구름빵',
    sticker: '☁️',
    noteColor: 'bg-sky-100 border-sky-200',
    message: '다이어리 꾸미기 아이디어 얻어갑니다~ 오늘도 따뜻한 하루 보내세요!',
    createdAt: '2026-12-07',
  },
  {
    id: 'gb-3',
    author: '필름러버',
    sticker: '📷',
    noteColor: 'bg-[#FFF7E8] border-[#FDE2B8]',
    message: '교토 가모강 글 정말 좋았어요. 다음 여행 기록도 기대할게요!',
    createdAt: '2026-12-09',
  },
];
