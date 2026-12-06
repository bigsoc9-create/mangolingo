window.LingoApp = window.LingoApp || {};

// 일본어 장음(長音) · 촉음(促音) 최소대립쌍 (24쌍: 장음 12 + 촉음 12)
window.LingoApp.JA_MINIMAL_PAIRS = [
  // ==================== 장음 (12쌍) ====================
  {
    id: 'jmp-long-1',
    category: 'long',
    a: { text: 'おばさん', reading: 'おばさん', romaji: 'obasan', ko: '아주머니, 이모·고모' },
    b: { text: 'おばあさん', reading: 'おばあさん', romaji: 'obaasan', ko: '할머니' },
    tip: 'あ 단 뒤의 あ(お 바-상)를 2박으로 길게 끌면 할머니가 됩니다.'
  },
  {
    id: 'jmp-long-2',
    category: 'long',
    a: { text: 'おじさん', reading: 'おじさん', romaji: 'ojisan', ko: '아저씨, 삼촌' },
    b: { text: 'おじいさん', reading: 'おじいさん', romaji: 'ojiisan', ko: '할아버지' },
    tip: 'じ(1박) vs じい(2박)! 길이에 따라 세대가 바뀝니다.'
  },
  {
    id: 'jmp-long-3',
    category: 'long',
    a: { text: 'ビル', reading: 'ビル', romaji: 'biru', ko: '빌딩, 건물' },
    b: { text: 'ビール', reading: 'ビール', romaji: 'biiru', ko: '맥주' },
    tip: '가타카나 장음 부호 "ー"가 있으면 비-루(맥주), 없으면 비루(빌딩)입니다.'
  },
  {
    id: 'jmp-long-4',
    category: 'long',
    a: { text: 'ここ', reading: 'ここ', romaji: 'koko', ko: '여기' },
    b: { text: '高校', reading: 'こうこう', romaji: 'koukou', ko: '고등학교' },
    tip: 'お 단 뒤의 う는 장음 [오-]로 길게 발음되어 코-코-가 됩니다.'
  },
  {
    id: 'jmp-long-5',
    category: 'long',
    a: { text: '取る', reading: 'とる', romaji: 'toru', ko: '집다, 찍다' },
    b: { text: '通る', reading: 'とおる', romaji: 'tooru', ko: '지나가다, 통과하다' },
    tip: 'とおる는 토-루(2박+1박=3박)로 둥글게 길게 끕니다.'
  },
  {
    id: 'jmp-long-6',
    category: 'long',
    a: { text: '雪', reading: 'ゆき', romaji: 'yuki', ko: '눈(겨울)' },
    b: { text: '勇気', reading: 'ゆうき', romaji: 'yuuki', ko: '용기' },
    tip: 'う 단 뒤의 う(ゆう)는 2박 장음 유-키입니다.'
  },
  {
    id: 'jmp-long-7',
    category: 'long',
    a: { text: '絵', reading: 'え', romaji: 'e', ko: '그림' },
    b: { text: 'ええ', reading: 'ええ', romaji: 'ee', ko: '네, 예 (대답)' },
    tip: '짧게 "에"(1박)는 그림, 길게 "에-"(2박)는 네/응이라는 대답입니다.'
  },
  {
    id: 'jmp-long-8',
    category: 'long',
    a: { text: '地図', reading: 'ちず', romaji: 'chizu', ko: '지도' },
    b: { text: 'チーズ', reading: 'チーズ', romaji: 'chiizu', ko: '치즈' },
    tip: '치즈(치-즈)는 チ 뒤에 장음 "ー"가 길게 들어갑니다.'
  },
  {
    id: 'jmp-long-9',
    category: 'long',
    a: { text: '家', reading: 'いえ', romaji: 'ie', ko: '집' },
    b: { text: 'いいえ', reading: 'いいえ', romaji: 'iie', ko: '아니요' },
    tip: '이에(집, 2박) vs 이-에(아니요, 3박) 차이를 귀로 구분하세요.'
  },
  {
    id: 'jmp-long-10',
    category: 'long',
    a: { text: '鳥', reading: 'とり', romaji: 'tori', ko: '새' },
    b: { text: '通り', reading: 'とおり', romaji: 'toori', ko: '거리, 큰길' },
    tip: '토리(새, 2박) vs 토-리(거리, 3박).'
  },
  {
    id: 'jmp-long-11',
    category: 'long',
    a: { text: '茎', reading: 'くき', romaji: 'kuki', ko: '줄기 (식물)' },
    b: { text: '空気', reading: 'くうき', romaji: 'kuuki', ko: '공기' },
    tip: '쿠키(줄기) vs 쿠-키(공기) 장음 구별!'
  },
  {
    id: 'jmp-long-12',
    category: 'long',
    a: { text: '主人', reading: 'しゅじん', romaji: 'shujin', ko: '남편, 주인' },
    b: { text: '囚人', reading: 'しゅうじん', romaji: 'shuujin', ko: '죄수' },
    tip: '슈(1박) vs 슈-(2박)! 길이 하나로 뜻이 극적으로 달라집니다.'
  },

  // ==================== 촉음 (12쌍) ====================
  {
    id: 'jmp-gem-1',
    category: 'geminate',
    a: { text: '来て', reading: 'きて', romaji: 'kite', ko: '와서 (来る)' },
    b: { text: '切手', reading: 'きって', romaji: 'kitte', ko: '우표' },
    tip: '작은 っ(촉음) 앞에서 숨을 1박 멈췄다 터뜨리면 킷테(우표)가 됩니다.'
  },
  {
    id: 'jmp-gem-2',
    category: 'geminate',
    a: { text: '坂', reading: 'さか', romaji: 'saka', ko: '언덕, 비탈길' },
    b: { text: '作家', reading: 'さっか', romaji: 'sakka', ko: '작가' },
    tip: '사카(2박) vs 삭카(3박) — ㄱ 받침처럼 1박 쉬고 뒤 음을 내세요.'
  },
  {
    id: 'jmp-gem-3',
    category: 'geminate',
    a: { text: '音', reading: 'おと', romaji: 'oto', ko: '소리' },
    b: { text: '夫', reading: 'おっと', romaji: 'otto', ko: '남편' },
    tip: '오토(소리) vs 옷토(남편)! っ가 1박 자리를 차지합니다.'
  },
  {
    id: 'jmp-gem-4',
    category: 'geminate',
    a: { text: '肩', reading: 'かた', romaji: 'kata', ko: '어깨' },
    b: { text: '買った', reading: 'かった', romaji: 'katta', ko: '샀다 (買う 과거)' },
    tip: '카타(어깨) vs 캇타(샀다).'
  },
  {
    id: 'jmp-gem-5',
    category: 'geminate',
    a: { text: '町', reading: 'まち', romaji: 'machi', ko: '마을, 거리' },
    b: { text: 'マッチ', reading: 'マッチ', romaji: 'macchi', ko: '성냥, 시합' },
    tip: '마치(마을) vs 맛치(성냥/매치).'
  },
  {
    id: 'jmp-gem-6',
    category: 'geminate',
    a: { text: '墓', reading: 'はか', romaji: 'haka', ko: '무덤' },
    b: { text: '薄荷', reading: 'はっか', romaji: 'hakka', ko: '박하(민트)' },
    tip: '하카(2박) vs 학카(3박).'
  },
  {
    id: 'jmp-gem-7',
    category: 'geminate',
    a: { text: 'ネタ', reading: 'ネタ', romaji: 'neta', ko: '재료, 개그 소재' },
    b: { text: '練った', reading: 'ねった', romaji: 'netta', ko: '반죽했다, 다듬었다' },
    tip: '네타(2박) vs 넷타(3박).'
  },
  {
    id: 'jmp-gem-8',
    category: 'geminate',
    a: { text: '過去', reading: 'かこ', romaji: 'kako', ko: '과거' },
    b: { text: '括弧', reading: 'かっこ', romaji: 'kakko', ko: '괄호 ( )' },
    tip: '카코(과거) vs 각코(괄호).'
  },
  {
    id: 'jmp-gem-9',
    category: 'geminate',
    a: { text: '部下', reading: 'ぶか', romaji: 'buka', ko: '부하 직원' },
    b: { text: '物価', reading: 'ぶっか', romaji: 'bukka', ko: '물가' },
    tip: '부카(부하) vs 북카(물가).'
  },
  {
    id: 'jmp-gem-10',
    category: 'geminate',
    a: { text: '一', reading: 'いち', romaji: 'ichi', ko: '숫자 1' },
    b: { text: '一致', reading: 'いっち', romaji: 'icchi', ko: '일치' },
    tip: '이치(2박) vs 잇치(3박).'
  },
  {
    id: 'jmp-gem-11',
    category: 'geminate',
    a: { text: '二期', reading: 'にき', romaji: 'niki', ko: '2기' },
    b: { text: '日記', reading: 'にっき', romaji: 'nikki', ko: '일기' },
    tip: '니키(2박) vs 닉키(일기, 3박).'
  },
  {
    id: 'jmp-gem-12',
    category: 'geminate',
    a: { text: '引き', reading: 'ひき', romaji: 'hiki', ko: '당김, 뺄셈' },
    b: { text: '筆記', reading: 'ひっき', romaji: 'hikki', ko: '필기' },
    tip: '히키(2박) vs 힉키(필기, 3박).'
  }
];
