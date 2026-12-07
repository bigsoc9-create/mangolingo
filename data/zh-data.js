window.LingoApp = window.LingoApp || {};
window.LingoApp.COURSES = window.LingoApp.COURSES || {};
window.LingoApp.CHARACTERS = window.LingoApp.CHARACTERS || {};

window.LingoApp.CHARACTERS.zh = {
  tones: [
    {
      num: 1,
      name: '1성 (음평 阴平)',
      mark: 'ˉ',
      pitch: '55 (높고 평평하게)',
      svgPath: 'M 14 22 L 106 22',
      color: '#D14338',
      description: '가장 높은 음높이에서 떨림 없이 길고 평평하게 냅니다. 마치 "솔" 음을 길게 끄는 느낌입니다.',
      examples: [
        { text: '妈', reading: 'mā', ko: '엄마' },
        { text: '八', reading: 'bā', ko: '8 (여덟)' },
        { text: '书', reading: 'shū', ko: '책' },
        { text: '高', reading: 'gāo', ko: '높다' }
      ]
    },
    {
      num: 2,
      name: '2성 (양평 阳平)',
      mark: 'ˊ',
      pitch: '35 (중간에서 위로 끌어올리며)',
      svgPath: 'M 14 52 Q 62 46 106 20',
      color: '#D96B27',
      description: '중간 음에서 위쪽으로 의문문 끝올림처럼 자연스럽게 끌어올립니다. 한국어로 "어? 정말?" 할 때의 억양과 비슷합니다.',
      examples: [
        { text: '麻', reading: 'má', ko: '삼(식물)' },
        { text: '茶', reading: 'chá', ko: '차(음료)' },
        { text: '人', reading: 'rén', ko: '사람' },
        { text: '来', reading: 'lái', ko: '오다' }
      ]
    },
    {
      num: 3,
      name: '3성 (상성 上声)',
      mark: 'ˇ',
      pitch: '214 (낮게 내려갔다 올라가기)',
      svgPath: 'M 14 48 Q 48 74 74 68 Q 92 62 106 30',
      color: '#EF7316',
      description: '낮게 깔리며 내려갔다가 살짝 올라갑니다. 실제 회화에서는 뒤 글자가 있을 때 낮게 꺾어 내려가기만 하는 반3성이 자주 쓰입니다.',
      examples: [
        { text: '马', reading: 'mǎ', ko: '말(동물)' },
        { text: '你', reading: 'nǐ', ko: '너' },
        { text: '好', reading: 'hǎo', ko: '좋다' },
        { text: '水', reading: 'shuǐ', ko: '물' }
      ]
    },
    {
      num: 4,
      name: '4성 (거성 去声)',
      mark: 'ˋ',
      pitch: '51 (높은 곳에서 단호하게 뚝 떨어뜨리기)',
      svgPath: 'M 14 18 Q 58 34 106 72',
      color: '#249C6B',
      description: '가장 높은 음에서 바닥까지 짧고 강하게 내리꽂듯 발음합니다. "안 돼!" 하고 단호하게 외칠 때의 느낌입니다.',
      examples: [
        { text: '骂', reading: 'mà', ko: '꾸짖다' },
        { text: '爸', reading: 'bà', ko: '아빠' },
        { text: '去', reading: 'qù', ko: '가다' },
        { text: '大', reading: 'dà', ko: '크다' }
      ]
    },
    {
      num: 0,
      name: '경성 (轻声)',
      mark: '·',
      pitch: '짧고 가볍게 힘 빼고',
      svgPath: 'M 48 45 A 8 8 0 1 0 64 45 A 8 8 0 1 0 48 45',
      color: '#8C4A27',
      description: '성조 표시 없이 앞 음절에 붙여 가볍고 짧게 발음합니다. 조사(吗, 的, 了)나 가족 호칭 뒷글자에 자주 등장합니다.',
      examples: [
        { text: '吗', reading: 'ma', ko: '~입니까?' },
        { text: '妈妈', reading: 'māma', ko: '엄마' },
        { text: '谢谢', reading: 'xièxie', ko: '감사합니다' },
        { text: '朋友', reading: 'péngyou', ko: '친구' }
      ]
    }
  ],
  initials: [
    { symbol: 'b', ko: 'ㅃ/ㅂ (무기음)', example: 'bā', hanzi: '八', hint: '성대를 울리지 않고 가볍게 "빠"에 가깝게' },
    { symbol: 'p', ko: 'ㅍ (유기음)', example: 'pà', hanzi: '怕', hint: '입술 사이로 바람을 강하게 내뿜으며 "파"' },
    { symbol: 'm', ko: 'ㅁ', example: 'mā', hanzi: '妈', hint: '한국어 ㅁ과 동일' },
    { symbol: 'f', ko: 'ㅍ(윗니+아랫입술)', example: 'fā', hanzi: '发', hint: '윗니로 아랫입술을 살짝 스치며 바람 내기' },
    { symbol: 'd', ko: 'ㄸ/ㄷ (무기음)', example: 'dà', hanzi: '大', hint: '힘을 빼고 가볍게 "따"에 가깝게' },
    { symbol: 't', ko: 'ㅌ (유기음)', example: 'tā', hanzi: '他', hint: '숨을 강하게 내쉬며 "타"' },
    { symbol: 'n', ko: 'ㄴ', example: 'nǐ', hanzi: '你', hint: '한국어 ㄴ과 동일' },
    { symbol: 'l', ko: 'ㄹ', example: 'lái', hanzi: '来', hint: '혀끝을 윗잇몸에 대고 맑은 "ㄹ" 발음' },
    { symbol: 'g', ko: 'ㄲ/ㄱ (무기음)', example: 'gāo', hanzi: '高', hint: '숨 없이 목 안쪽에서 가볍게 "까"' },
    { symbol: 'k', ko: 'ㅋ (유기음)', example: 'kàn', hanzi: '看', hint: '목 안쪽에서 숨을 강하게 터뜨리며 "카"' },
    { symbol: 'h', ko: 'ㅎ (목 마찰)', example: 'hǎo', hanzi: '好', hint: '목구멍 안쪽을 긁듯 거칠게 "하"' },
    { symbol: 'j', ko: 'ㅉ/ㅈ (구개음)', example: 'jiā', hanzi: '家', hint: '입을 양옆으로 당기고 혀를 평평하게 "지"' },
    { symbol: 'q', ko: 'ㅊ (구개음 유기음)', example: 'qù', hanzi: '去', hint: 'j 위치에서 바람을 강하게 내쉬며 "치"' },
    { symbol: 'x', ko: 'ㅅ/ㅆ (구개음)', example: 'xiè', hanzi: '谢', hint: '입을 옆으로 찢듯 웃으며 부드러운 "시"' },
    { symbol: 'zh', ko: 'ㅉ (권설음)', example: 'zhè', hanzi: '这', hint: '혀끝을 입천장으로 말아 올리며 "쯔/쩌"' },
    { symbol: 'ch', ko: 'ㅊ (권설 유기음)', example: 'chī', hanzi: '吃', hint: '혀끝을 말고 숨을 강하게 내쉬며 "츠"' },
    { symbol: 'sh', ko: 'ㅅ (권설음)', example: 'shū', hanzi: '书', hint: '혀끝을 말고 바람을 내보내며 "쓰/슈"' },
    { symbol: 'r', ko: 'ㄹ/ㅈ 사이 (권설음)', example: 'rén', hanzi: '人', hint: '혀를 말아 올리고 성대를 울리며 "르/런"' },
    { symbol: 'z', ko: 'ㅉ (설치음)', example: 'zài', hanzi: '在', hint: '혀끝을 윗니 뒤에 대고 숨 없이 "짜이"' },
    { symbol: 'c', ko: 'ㅊ (설치 유기음)', example: 'cài', hanzi: '菜', hint: '혀끝을 윗니 뒤에 대고 강하게 "차이"' },
    { symbol: 's', ko: 'ㅆ (설치음)', example: 'sān', hanzi: '三', hint: '혀끝을 윗니 뒤에 대고 날카롭게 "싼"' }
  ],
  finals: [
    { symbol: 'a', ko: '아', example: 'bā', hanzi: '八', hint: '입을 크게 벌리고 맑게 "아"' },
    { symbol: 'o', ko: '오/우어', example: 'bō', hanzi: '波', hint: '입술을 둥글게 모으며 "우어"' },
    { symbol: 'e', ko: '으어', example: 'hē', hanzi: '喝', hint: '입을 반쯤 벌리고 목 뒤에서 "으어"' },
    { symbol: 'i', ko: '이 (또는 으)', example: 'nǐ', hanzi: '你', hint: 'zh/ch/sh/r/z/c/s 뒤에서는 "으"처럼 발음' },
    { symbol: 'u', ko: '우', example: 'shū', hanzi: '书', hint: '입술을 쭉 내밀어 둥글게 "우"' },
    { symbol: 'ü', ko: '위', example: 'nǚ', hanzi: '女', hint: '"이" 모양의 혀로 입술만 둥글게 "위"' },
    { symbol: 'ai', ko: '아이', example: 'lái', hanzi: '来', hint: '"아"에서 "이"로 부드럽게 연결' },
    { symbol: 'ei', ko: '에이', example: 'měi', hanzi: '美', hint: '"에"에서 "이"로 연결' },
    { symbol: 'ao', ko: '아오', example: 'hǎo', hanzi: '好', hint: '"아"에서 입술을 오므리며 "오"' },
    { symbol: 'ou', ko: '오우', example: 'zǒu', hanzi: '走', hint: '"어/오"에서 "우"로 자연스럽게' },
    { symbol: 'an', ko: '안', example: 'kàn', hanzi: '看', hint: '혀끝을 윗잇몸에 붙이는 전비음 "안"' },
    { symbol: 'en', ko: '언', example: 'rén', hanzi: '人', hint: '가볍고 짧은 "언"' },
    { symbol: 'ang', ko: '앙', example: 'bāng', hanzi: '帮', hint: '목젖을 울리는 후비음 "앙"' },
    { symbol: 'eng', ko: '엉', example: 'péng', hanzi: '朋', hint: '입을 크게 벌리지 않고 깊은 "엉"' },
    { symbol: 'ong', ko: '웅', example: 'dǒng', hanzi: '懂', hint: '입술을 둥글게 오므린 "웅"' },
    { symbol: 'iao', ko: '야오', example: 'xiǎo', hanzi: '小', hint: '이+아오를 한 음절로 "야오"' },
    { symbol: 'iu', ko: '여우', example: 'liù', hanzi: '六', hint: 'i+ou의 축약형 "여우"' },
    { symbol: 'er', ko: '얼', example: 'èr', hanzi: '二', hint: '"어" 하면서 혀끝을 살짝 말아 올림' }
  ],
  toneDrills: [
    { group: 'ma', items: [
      { text: '妈', reading: 'mā', tone: 1, ko: '엄마' },
      { text: '麻', reading: 'má', tone: 2, ko: '삼' },
      { text: '马', reading: 'mǎ', tone: 3, ko: '말' },
      { text: '骂', reading: 'mà', tone: 4, ko: '꾸짖다' }
    ]},
    { group: 'ba', items: [
      { text: '八', reading: 'bā', tone: 1, ko: '여덟 (8)' },
      { text: '拔', reading: 'bá', tone: 2, ko: '뽑다' },
      { text: '把', reading: 'bǎ', tone: 3, ko: '잡다/~을' },
      { text: '爸', reading: 'bà', tone: 4, ko: '아빠' }
    ]},
    { group: 'shi', items: [
      { text: '师', reading: 'shī', tone: 1, ko: '스승' },
      { text: '十', reading: 'shí', tone: 2, ko: '열 (10)' },
      { text: '使', reading: 'shǐ', tone: 3, ko: '사용하다' },
      { text: '是', reading: 'shì', tone: 4, ko: '~이다' }
    ]},
    { group: 'shu', items: [
      { text: '书', reading: 'shū', tone: 1, ko: '책' },
      { text: '熟', reading: 'shú', tone: 2, ko: '익다' },
      { text: '鼠', reading: 'shǔ', tone: 3, ko: '쥐' },
      { text: '树', reading: 'shù', tone: 4, ko: '나무' }
    ]},
    { group: 'wen', items: [
      { text: '温', reading: 'wēn', tone: 1, ko: '따뜻하다' },
      { text: '文', reading: 'wén', tone: 2, ko: '글/언어' },
      { text: '吻', reading: 'wěn', tone: 3, ko: '입맞추다' },
      { text: '问', reading: 'wèn', tone: 4, ko: '묻다' }
    ]},
    { group: 'mai', items: [
      { text: '买', reading: 'mǎi', tone: 3, ko: '사다' },
      { text: '卖', reading: 'mài', tone: 4, ko: '팔다' },
      { text: '杯', reading: 'bēi', tone: 1, ko: '컵' },
      { text: '茶', reading: 'chá', tone: 2, ko: '차' }
    ]}
  ]
};

window.LingoApp.COURSES.zh = {
  id: 'zh',
  name: '중국어',
  flag: '🇨🇳',
  levelBadge: 'HSK 1-3',
  ttsLang: 'zh-CN',
  sections: [
    {
      id: 's1',
      level: 'HSK 1',
      title: '입문 기초 (HSK 1)',
      description: '성조와 기본 인사, 숫자·가족·일상 표현으로 중국어 기초를 다집니다.',
      color: '#EF7316',
      darkColor: '#C4490E'
    },
    {
      id: 's2',
      level: 'HSK 2',
      title: '일상 회화 (HSK 2)',
      description: '쇼핑, 교통, 경험(过/了), 비교문 등 실생활 핵심 문장을 배웁니다.',
      color: '#249C6B',
      darkColor: '#1A7A53'
    },
    {
      id: 's3',
      level: 'HSK 3',
      title: '중초급 표현 (HSK 3)',
      description: '복합 접속사, 把·被 구문, 결과보어로 자연스러운 의사소통을 완성합니다.',
      color: '#8C4A27',
      darkColor: '#5A202B'
    }
  ],
  tokenReadings: {
    '的': 'de',
    '不是': 'bú shì',
    '学生': 'xuésheng',
    '吗': 'ma',
    '认识': 'rènshi',
    '很': 'hěn',
    '高兴': 'gāoxìng',
    '中国': 'Zhōngguó',
    '有': 'yǒu',
    '个': 'gè',
    '好': 'hǎo',
    '想': 'xiǎng',
    '杯': 'bēi',
    '不': 'bù',
    '面条': 'miàntiáo',
    '这': 'zhè',
    '还是': 'háishi',
    '我们': 'wǒmen',
    '学了': 'xué le',
    '人': 'rén',
    '几': 'jǐ',
    '九': 'jiǔ',
    '晚上': 'wǎnshang',
    '十一点': 'shíyī diǎn',
    '看书': 'kàn shū',
    '二十': 'èrshí',
    '新': 'xīn',
    '这个': 'zhège',
    '那个': 'nàge',
    '白色': 'báisè',
    '包': 'bāo',
    '这双': 'zhè shuāng',
    '鞋': 'xié',
    '五十': 'wǔshí',
    '钱': 'qián',
    '这件': 'zhè jiàn',
    '有点儿': 'yǒudiǎnr',
    '有没有': 'yǒu méiyǒu',
    '大的': 'dà de',
    '次': 'cì',
    '每天': 'měitiān',
    '公司': 'gōngsī',
    '她': 'tā',
    '听': 'tīng',
    '音乐': 'yīnyuè',
    '呢': 'ne',
    '我家': 'wǒ jiā',
    '很近': 'hěn jìn',
    '走路去': 'zǒulù qù',
    '飞机场': 'fēijīchǎng',
    '这儿': 'zhèr',
    '买好': 'mǎihǎo',
    '飞机票': 'fēijīpiào',
    '昨天': 'zuótiān',
    '电影': 'diànyǐng',
    '多了': 'duō le',
    '怎么样': 'zěnmeyàng',
    '西瓜': 'xīguā',
    '夏天': 'xiàtiān',
    '很热': 'hěn rè',
    '外面': 'wàimiàn',
    '拿伞': 'ná sǎn',
    '一瓶水': 'yì píng shuǐ',
    '旅游': 'lǚyóu',
    '不要': 'búyào',
    '你的': 'nǐ de',
    '生日聚会': 'shēngrì jùhuì',
    '不想': 'bù xiǎng',
    '出门': 'chūmén',
    '很难': 'hěn nán',
    '有意思': 'yǒu yìsi',
    '有空': 'yǒukòng',
    '一起去': 'yìqǐ qù',
    '下个月': 'xià gè yuè',
    '上海': 'Shànghǎi',
    '工作': 'gōngzuò',
    '这次': 'zhè cì',
    '比赛': 'bǐsài',
    '一次': 'yí cì',
    '周末': 'zhōumò',
    '也': 'yě',
    '想去': 'xiǎng qù',
    '北京学习': 'Běijīng xuéxí',
    '请': 'qǐng',
    '你的书': 'nǐ de shū',
    '桌子上': 'zhuōzi shàng',
    '我的': 'wǒ de',
    '杯子': 'bēizi',
    '小猫': 'xiǎo māo',
    '弄坏': 'nònghuài',
    '今天的': 'jīntiān de',
    '作业': 'zuòyè',
    '做完': 'zuòwán',
    '讲得': 'jiǎng de',
    '很清楚': 'hěn qīngchu',
    '听懂': 'tīngdǒng',
    '房间': 'fángjiān',
    '打扫': 'dǎsǎo',
    '问题': 'wèntí',
    '谁': 'shéi',
    '雨伞': 'yǔsǎn',
    '拿走': 'názǒu',
    '别': 'bié',
    '能做好': 'néng zuòhǎo',
    '健康': 'jiànkāng',
    '这里的': 'zhèlǐ de',
    '放进': 'fàng jìn',
    '里': 'lǐ',
    '对': 'duì',
    '这次的': 'zhè cì de',
    '旅行': 'lǚxíng',
    '非常': 'fēicháng',
    '大家': 'dàjiā',
    '都': 'dōu',
    '喜欢他': 'xǐhuan tā',
    '每天早上': 'měitiān zǎoshang',
    '公园': 'gōngyuán',
    '锻炼身体': 'duànliàn shēntǐ',
    '天气的': 'tiānqì de',
    '变化': 'biànhuà',
    '心情': 'xīnqíng',
    '很大': 'hěn dà'
  },
  units: [
    // ======================== HSK 1 : UNIT 1 ========================
    {
      id: 'zh-u1',
      sectionId: 's1',
      number: 1,
      title: '인사와 자기소개',
      subtitle: '반갑게 인사하고 이름과 국적을 말해 보세요',
      icon: '👋',
      color: '#EF7316',
      darkColor: '#C4490E',
      guidebook: {
        summary: '중국어는 주어 + 동사 + 목적어(SVO) 어순을 따릅니다. 시제나 격에 따른 동사 변화가 없어 문장 구조가 매우 직관적입니다.',
        cultureNote: {
          title: '중국인의 인사와 호칭 문화',
          body: '친한 사이에서는 "你好"보다 "吃饭了吗(밥 먹었니?)"나 "去哪儿(어디 가니?)"가 자연스러운 안부 인사로 쓰입니다. 처음 만난 윗사람이나 고객에게는 你 대신 您(nín)을 쓰고, 성씨 뒤에 先生·老师·经理 같은 직함을 붙여 부릅니다.'
        },
        grammarPoints: [
          {
            pattern: 'A 是 B',
            reading: 'shì',
            meaning: 'A는 B이다',
            explanation: '명사를 연결하는 판단 동사입니다. 부정형은 不(bù)를 붙여 不是(bú shì)라고 합니다. (4성 앞에서 不는 2성으로 변조!)',
            examples: [
              { target: '我是韩国人。', reading: 'Wǒ shì Hánguórén.', ko: '저는 한국인입니다.' },
              { target: '他不是老师。', reading: 'Tā bú shì lǎoshī.', ko: '그는 선생님이 아닙니다.' }
            ]
          },
          {
            pattern: '你叫什么名字？',
            reading: 'Nǐ jiào shénme míngzi?',
            meaning: '너의 이름은 무엇이니?',
            explanation: '의문사(什么 무엇)가 들어간 문장은 어순을 바꾸지 않고, 물어보고 싶은 자리에 의문사를 그대로 넣습니다.',
            examples: [
              { target: '我叫敏俊。', reading: 'Wǒ jiào Mǐnjùn.', ko: '제 이름은 민준입니다.' },
              { target: '他叫什么名字？', reading: 'Tā jiào shénme míngzi?', ko: '그의 이름은 무엇인가요?' }
            ]
          }
        ]
      },
      vocab: [
        { id: 'zh-u1-v1', text: '你好', reading: 'nǐ hǎo', romaji: 'ni hao', ko: '안녕하세요', pos: '인사', note: '3성+3성이 만나 앞의 你는 2성처럼 발음' },
        { id: 'zh-u1-v2', text: '谢谢', reading: 'xièxie', romaji: 'xiexie', ko: '감사합니다', pos: '인사' },
        { id: 'zh-u1-v3', text: '不客气', reading: 'bú kèqi', romaji: 'bu keqi', ko: '천만에요', pos: '인사' },
        { id: 'zh-u1-v4', text: '对不起', reading: 'duìbuqǐ', romaji: 'duibuqi', ko: '죄송합니다', pos: '인사' },
        { id: 'zh-u1-v5', text: '再见', reading: 'zàijiàn', romaji: 'zaijian', ko: '안녕히 가세요 / 또 만나요', pos: '인사' },
        { id: 'zh-u1-v6', text: '我', reading: 'wǒ', romaji: 'wo', ko: '나 / 저', pos: '대명사' },
        { id: 'zh-u1-v7', text: '你', reading: 'nǐ', romaji: 'ni', ko: '너 / 당신', pos: '대명사' },
        { id: 'zh-u1-v8', text: '他', reading: 'tā', romaji: 'ta', ko: '그 (남성)', pos: '대명사' },
        { id: 'zh-u1-v9', text: '是', reading: 'shì', romaji: 'shi', ko: '~이다', pos: '동사' },
        { id: 'zh-u1-v10', text: '叫', reading: 'jiào', romaji: 'jiao', ko: '~라고 부르다/이름이 ~이다', pos: '동사' },
        { id: 'zh-u1-v11', text: '什么', reading: 'shénme', romaji: 'shenme', ko: '무엇', pos: '의문사' },
        { id: 'zh-u1-v12', text: '名字', reading: 'míngzi', romaji: 'mingzi', ko: '이름', pos: '명사' },
        { id: 'zh-u1-v13', text: '韩国人', reading: 'Hánguórén', romaji: 'hanguoren', ko: '한국인', pos: '명사' },
        { id: 'zh-u1-v14', text: '老师', reading: 'lǎoshī', romaji: 'laoshi', ko: '선생님', pos: '명사' }
      ],
      sentences: [
        {
          id: 'zh-u1-s1',
          target: '你好，我是韩国人。',
          reading: 'Nǐ hǎo, wǒ shì Hánguórén.',
          romaji: 'ni hao wo shi hanguoren',
          tokens: ['你好', '我', '是', '韩国人'],
          ko: '안녕하세요, 저는 한국인입니다.',
          koTokens: ['안녕하세요', '저는', '한국인', '입니다'],
          blank: {
            before: '你好，我',
            after: '韩国人。',
            answer: '是',
            answerReading: 'shì',
            distractors: [
              { text: '叫', reading: 'jiào' },
              { text: '有', reading: 'yǒu' },
              { text: '在', reading: 'zài' }
            ],
            hint: 'A는 B이다 (~이다)'
          },
          grammarTag: 'A 是 B'
        },
        {
          id: 'zh-u1-s2',
          target: '你叫什么名字？',
          reading: 'Nǐ jiào shénme míngzi?',
          romaji: 'ni jiao shenme mingzi',
          tokens: ['你', '叫', '什么', '名字'],
          ko: '당신의 이름은 무엇인가요?',
          koTokens: ['당신의', '이름은', '무엇', '인가요'],
          blank: {
            before: '你叫',
            after: '名字？',
            answer: '什么',
            answerReading: 'shénme',
            distractors: [
              { text: '谁', reading: 'shéi' },
              { text: '哪', reading: 'nǎ' },
              { text: '几', reading: 'jǐ' }
            ],
            hint: '무엇'
          },
          grammarTag: '의문사 什么'
        },
        {
          id: 'zh-u1-s3',
          target: '他是我的老师。',
          reading: 'Tā shì wǒ de lǎoshī.',
          romaji: 'ta shi wo de laoshi',
          tokens: ['他', '是', '我', '的', '老师'],
          ko: '그는 저의 선생님입니다.',
          koTokens: ['그는', '저의', '선생님', '입니다'],
          blank: {
            before: '他是我的',
            after: '。',
            answer: '老师',
            answerReading: 'lǎoshī',
            distractors: [
              { text: '名字', reading: 'míngzi' },
              { text: '韩国人', reading: 'Hánguórén' },
              { text: '同学', reading: 'tóngxué' }
            ],
            hint: '선생님'
          },
          grammarTag: '소유격 的'
        },
        {
          id: 'zh-u1-s4',
          target: '老师，谢谢你。',
          reading: 'Lǎoshī, xièxie nǐ.',
          romaji: 'laoshi xiexie ni',
          tokens: ['老师', '谢谢', '你'],
          ko: '선생님, 감사합니다.',
          koTokens: ['선생님', '감사합니다'],
          blank: {
            before: '老师，',
            after: '你。',
            answer: '谢谢',
            answerReading: 'xièxie',
            distractors: [
              { text: '对不起', reading: 'duìbuqǐ' },
              { text: '再见', reading: 'zàijiàn' },
              { text: '你好', reading: 'nǐ hǎo' }
            ],
            hint: '고마움을 표현하는 인사'
          },
          grammarTag: '기본 인사'
        },
        {
          id: 'zh-u1-s5',
          target: '我不是老师，我是学生。',
          reading: 'Wǒ bú shì lǎoshī, wǒ shì xuésheng.',
          romaji: 'wo bu shi laoshi wo shi xuesheng',
          tokens: ['我', '不是', '老师', '我', '是', '学生'],
          ko: '저는 선생님이 아니라 학생입니다.',
          koTokens: ['저는', '선생님이', '아니라', '학생', '입니다'],
          blank: {
            before: '我',
            after: '老师，我是学生。',
            answer: '不是',
            answerReading: 'bú shì',
            distractors: [
              { text: '没有', reading: 'méiyǒu' },
              { text: '不叫', reading: 'bú jiào' },
              { text: '不要', reading: 'bú yào' }
            ],
            hint: 'A는 B가 아니다'
          },
          grammarTag: '부정 不是'
        },
        {
          id: 'zh-u1-s6',
          target: '对不起，我不是老师。',
          reading: 'Duìbuqǐ, wǒ bú shì lǎoshī.',
          romaji: 'duibuqi wo bu shi laoshi',
          tokens: ['对不起', '我', '不是', '老师'],
          ko: '죄송합니다, 저는 선생님이 아닙니다.',
          koTokens: ['죄송합니다', '저는', '선생님이', '아닙니다'],
          blank: {
            before: '',
            after: '，我不是老师。',
            answer: '对不起',
            answerReading: 'duìbuqǐ',
            distractors: [
              { text: '不客气', reading: 'bú kèqi' },
              { text: '你好', reading: 'nǐ hǎo' },
              { text: '谢谢', reading: 'xièxie' }
            ],
            hint: '미안함 표현'
          },
          grammarTag: '기본 인사'
        },
        {
          id: 'zh-u1-s7',
          target: '你是韩国人吗？',
          reading: 'Nǐ shì Hánguórén ma?',
          romaji: 'ni shi hanguoren ma',
          tokens: ['你', '是', '韩国人', '吗'],
          ko: '당신은 한국인입니까?',
          koTokens: ['당신은', '한국인', '입니까'],
          blank: {
            before: '你是韩国人',
            after: '？',
            answer: '吗',
            answerReading: 'ma',
            distractors: [
              { text: '什么', reading: 'shénme' },
              { text: '呢', reading: 'ne' },
              { text: '吧', reading: 'ba' }
            ],
            hint: '예/아니오 의문문을 만드는 문장 끝 조사'
          },
          grammarTag: '의문 조사 吗'
        },
        {
          id: 'zh-u1-s8',
          target: '认识你很高兴。',
          reading: 'Rènshi nǐ hěn gāoxìng.',
          romaji: 'renshi ni hen gaoxing',
          tokens: ['认识', '你', '很', '高兴'],
          ko: '만나서 반갑습니다.',
          koTokens: ['만나서', '반갑습니다'],
          blank: {
            before: '认识你很',
            after: '。',
            answer: '高兴',
            answerReading: 'gāoxìng',
            distractors: [
              { text: '名字', reading: 'míngzi' },
              { text: '客气', reading: 'kèqi' },
              { text: '老师', reading: 'lǎoshī' }
            ],
            hint: '기쁘다 / 반갑다'
          },
          grammarTag: '첫인사'
        }
      ]
    },

    // ======================== HSK 1 : UNIT 2 ========================
    {
      id: 'zh-u2',
      sectionId: 's1',
      number: 2,
      title: '숫자·가족·음식',
      subtitle: '숫자와 가족 호칭, 좋아하는 음식과 음료를 말해요',
      icon: '🍎',
      color: '#EF7316',
      darkColor: '#C4490E',
      guidebook: {
        summary: '중국어에서 수량을 셀 때는 숫자 뒤에 양사(예: 个 gè)를 붙이며, "둘"을 셀 때는 二(èr) 대신 两(liǎng)을 씁니다.',
        cultureNote: {
          title: '숫자 4 vs 8·6·9와 손가락 숫자 세기',
          body: '중국에서는 한 손으로 1부터 10까지 손가락 모양으로 표현할 수 있어 시장이나 식당에서 자주 씁니다. 6(六 liù)은 순조로움, 8(八 bā)은 재물(发 fā)을 상징해 길한 숫자로 사랑받습니다.'
        },
        grammarPoints: [
          {
            pattern: '숫자 + 两(liǎng) + 양사(个) + 명사',
            reading: 'liǎng gè',
            meaning: '~개, ~명',
            explanation: '사물이나 사람을 셀 때 기본 양사 个(gè)를 사용합니다. 특히 "2개/2명"은 二个가 아니라 两个(liǎng gè)라고 합니다.',
            examples: [
              { target: '我有两个朋友。', reading: 'Wǒ yǒu liǎng gè péngyou.', ko: '저는 친구가 두 명 있습니다.' },
              { target: '我想吃三个苹果。', reading: 'Wǒ xiǎng chī sān gè píngguǒ.', ko: '사과 세 개를 먹고 싶어요.' }
            ]
          },
          {
            pattern: '주어 + 很 + 형용사',
            reading: 'hěn',
            meaning: '~가 (매우) ~하다',
            explanation: '중국어 형용사가 서술어로 쓰일 때는 是를 쓰지 않고 앞에 很(hěn)을 습관적으로 붙입니다. 이때 很은 꼭 "매우"라는 강한 뜻은 아닙니다.',
            examples: [
              { target: '苹果很好吃。', reading: 'Píngguǒ hěn hǎochī.', ko: '사과가 맛있어요.' },
              { target: '我爸爸很高。', reading: 'Wǒ bàba hěn gāo.', ko: '우리 아빠는 키가 커요.' }
            ]
          }
        ]
      },
      vocab: [
        { id: 'zh-u2-v1', text: '一', reading: 'yī', romaji: 'yi', ko: '1 (하나)', pos: '수사' },
        { id: 'zh-u2-v2', text: '两', reading: 'liǎng', romaji: 'liang', ko: '2 (둘, 양사 앞)', pos: '수사' },
        { id: 'zh-u2-v3', text: '三', reading: 'sān', romaji: 'san', ko: '3 (셋)', pos: '수사' },
        { id: 'zh-u2-v4', text: '十', reading: 'shí', romaji: 'shi', ko: '10 (열)', pos: '수사' },
        { id: 'zh-u2-v5', text: '爸爸', reading: 'bàba', romaji: 'baba', ko: '아빠', pos: '명사' },
        { id: 'zh-u2-v6', text: '妈妈', reading: 'māma', romaji: 'mama', ko: '엄마', pos: '명사' },
        { id: 'zh-u2-v7', text: '朋友', reading: 'péngyou', romaji: 'pengyou', ko: '친구', pos: '명사' },
        { id: 'zh-u2-v8', text: '喝', reading: 'hē', romaji: 'he', ko: '마시다', pos: '동사' },
        { id: 'zh-u2-v9', text: '吃', reading: 'chī', romaji: 'chi', ko: '먹다', pos: '동사' },
        { id: 'zh-u2-v10', text: '茶', reading: 'chá', romaji: 'cha', ko: '차(음료)', pos: '명사' },
        { id: 'zh-u2-v11', text: '水', reading: 'shuǐ', romaji: 'shui', ko: '물', pos: '명사' },
        { id: 'zh-u2-v12', text: '米饭', reading: 'mǐfàn', romaji: 'mifan', ko: '쌀밥', pos: '명사' },
        { id: 'zh-u2-v13', text: '苹果', reading: 'píngguǒ', romaji: 'pingguo', ko: '사과', pos: '명사' },
        { id: 'zh-u2-v14', text: '喜欢', reading: 'xǐhuan', romaji: 'xihuan', ko: '좋아하다', pos: '동사' }
      ],
      sentences: [
        {
          id: 'zh-u2-s1',
          target: '我喜欢喝中国茶。',
          reading: 'Wǒ xǐhuan hē Zhōngguó chá.',
          romaji: 'wo xihuan he zhongguo cha',
          tokens: ['我', '喜欢', '喝', '中国', '茶'],
          ko: '저는 중국 차 마시는 것을 좋아해요.',
          koTokens: ['저는', '중국', '차', '마시는 것을', '좋아해요'],
          blank: {
            before: '我喜欢',
            after: '中国茶。',
            answer: '喝',
            answerReading: 'hē',
            distractors: [
              { text: '吃', reading: 'chī' },
              { text: '叫', reading: 'jiào' },
              { text: '是', reading: 'shì' }
            ],
            hint: '음료를 마시다'
          },
          grammarTag: '喜欢 + 동사'
        },
        {
          id: 'zh-u2-s2',
          target: '爸爸喜欢吃苹果。',
          reading: 'Bàba xǐhuan chī píngguǒ.',
          romaji: 'baba xihuan chi pingguo',
          tokens: ['爸爸', '喜欢', '吃', '苹果'],
          ko: '아빠는 사과 먹는 것을 좋아하셔요.',
          koTokens: ['아빠는', '사과', '먹는 것을', '좋아하셔요'],
          blank: {
            before: '爸爸喜欢',
            after: '苹果。',
            answer: '吃',
            answerReading: 'chī',
            distractors: [
              { text: '喝', reading: 'hē' },
              { text: '看', reading: 'kàn' },
              { text: '去', reading: 'qù' }
            ],
            hint: '음식을 먹다'
          },
          grammarTag: '喜欢 + 동사'
        },
        {
          id: 'zh-u2-s3',
          target: '我有两个好朋友。',
          reading: 'Wǒ yǒu liǎng gè hǎo péngyou.',
          romaji: 'wo you liang ge hao pengyou',
          tokens: ['我', '有', '两', '个', '好', '朋友'],
          ko: '저는 좋은 친구가 두 명 있습니다.',
          koTokens: ['저는', '좋은', '친구가', '두 명', '있습니다'],
          blank: {
            before: '我有',
            after: '个好朋友。',
            answer: '两',
            answerReading: 'liǎng',
            distractors: [
              { text: '二', reading: 'èr' },
              { text: '十', reading: 'shí' },
              { text: '几', reading: 'jǐ' }
            ],
            hint: '양사 个 앞의 숫자 2'
          },
          grammarTag: '两 + 양사'
        },
        {
          id: 'zh-u2-s4',
          target: '妈妈想喝一杯水。',
          reading: 'Māma xiǎng hē yì bēi shuǐ.',
          romaji: 'mama xiang he yi bei shui',
          tokens: ['妈妈', '想', '喝', '一', '杯', '水'],
          ko: '엄마는 물 한 잔 마시고 싶어 하세요.',
          koTokens: ['엄마는', '물', '한 잔', '마시고 싶어 하세요'],
          blank: {
            before: '妈妈想喝一杯',
            after: '。',
            answer: '水',
            answerReading: 'shuǐ',
            distractors: [
              { text: '米饭', reading: 'mǐfàn' },
              { text: '苹果', reading: 'píngguǒ' },
              { text: '朋友', reading: 'péngyou' }
            ],
            hint: '마실 수 있는 것 (물)'
          },
          grammarTag: '想 + 동사'
        },
        {
          id: 'zh-u2-s5',
          target: '我不吃米饭，我想吃面条。',
          reading: 'Wǒ bù chī mǐfàn, wǒ xiǎng chī miàntiáo.',
          romaji: 'wo bu chi mifan wo xiang chi miantiao',
          tokens: ['我', '不', '吃', '米饭', '我', '想', '吃', '面条'],
          ko: '저는 쌀밥을 안 먹고 면을 먹고 싶어요.',
          koTokens: ['저는', '쌀밥을', '안 먹고', '면을', '먹고 싶어요'],
          blank: {
            before: '我不吃',
            after: '，我想吃面条。',
            answer: '米饭',
            answerReading: 'mǐfàn',
            distractors: [
              { text: '水', reading: 'shuǐ' },
              { text: '茶', reading: 'chá' },
              { text: '妈妈', reading: 'māma' }
            ],
            hint: '쌀밥'
          },
          grammarTag: '부정 不'
        },
        {
          id: 'zh-u2-s6',
          target: '这三个苹果很大。',
          reading: 'Zhè sān gè píngguǒ hěn dà.',
          romaji: 'zhe san ge pingguo hen da',
          tokens: ['这', '三', '个', '苹果', '很', '大'],
          ko: '이 사과 세 개는 매우 큽니다.',
          koTokens: ['이', '사과', '세 개는', '매우', '큽니다'],
          blank: {
            before: '这三个苹果',
            after: '大。',
            answer: '很',
            answerReading: 'hěn',
            distractors: [
              { text: '是', reading: 'shì' },
              { text: '有', reading: 'yǒu' },
              { text: '叫', reading: 'jiào' }
            ],
            hint: '형용사 술어 앞 습관적 부사'
          },
          grammarTag: '很 + 형용사'
        },
        {
          id: 'zh-u2-s7',
          target: '你喜欢喝茶还是喝水？',
          reading: 'Nǐ xǐhuan hē chá háishi hē shuǐ?',
          romaji: 'ni xihuan he cha haishi he shui',
          tokens: ['你', '喜欢', '喝', '茶', '还是', '喝', '水'],
          ko: '차 마시는 걸 좋아해요, 아니면 물이요?',
          koTokens: ['차', '마시는 걸', '좋아해요', '아니면', '물이요'],
          blank: {
            before: '你喜欢喝茶',
            after: '喝水？',
            answer: '还是',
            answerReading: 'háishi',
            distractors: [
              { text: '因为', reading: 'yīnwèi' },
              { text: '所以', reading: 'suǒyǐ' },
              { text: '什么', reading: 'shénme' }
            ],
            hint: '선택 의문문 (~아니면 ~)'
          },
          grammarTag: '선택 의문문 还是'
        },
        {
          id: 'zh-u2-s8',
          target: '我们家有三个人。',
          reading: 'Wǒmen jiā yǒu sān gè rén.',
          romaji: 'women jia you san ge ren',
          tokens: ['我们', '家', '有', '三', '个', '人'],
          ko: '우리 가족은 세 명입니다.',
          koTokens: ['우리', '가족은', '세 명', '입니다'],
          blank: {
            before: '我们家',
            after: '三个人。',
            answer: '有',
            answerReading: 'yǒu',
            distractors: [
              { text: '是', reading: 'shì' },
              { text: '叫', reading: 'jiào' },
              { text: '在', reading: 'zài' }
            ],
            hint: '존재·소유 (~가 있다)'
          },
          grammarTag: '소유 동사 有'
        }
      ]
    },

    // ======================== HSK 1 : UNIT 3 ========================
    {
      id: 'zh-u3',
      sectionId: 's1',
      number: 3,
      title: '시간·장소·일상',
      subtitle: '시간을 묻고 어디에서 무엇을 하는지 표현해요',
      icon: '⏰',
      color: '#EF7316',
      darkColor: '#C4490E',
      guidebook: {
        summary: '중국어는 시간 부사와 장소 표현(在 + 장소)이 동사 앞에 옵니다. "언제 + 어디서 + 무엇을 한다" 순서를 기억하세요.',
        cultureNote: {
          title: '중국의 점심시간과 우슈(午休) 낮잠 문화',
          body: '많은 중국 학교와 직장에서는 정오 무렵 점심 식사 후 30분~1시간가량 짧은 낮잠(午休 wǔxiū) 시간을 가집니다. 식당도 11시 반~1시 사이에 가장 붐비니 1시 이후에 가면 한결 여유롭습니다.'
        },
        grammarPoints: [
          {
            pattern: '주어 + 시간 + 在 + 장소 + 동사',
            reading: 'zài',
            meaning: '~시에/오늘 ~에서 ~하다',
            explanation: '장소 전치사 在(zài) + 장소는 반드시 행동 동사 앞에 위치합니다.',
            examples: [
              { target: '我今天在学校学习汉语。', reading: 'Wǒ jīntiān zài xuéxiào xuéxí Hànyǔ.', ko: '저는 오늘 학교에서 중국어를 공부해요.' },
              { target: '爸爸现在在家看书。', reading: 'Bàba xiànzài zài jiā kàn shū.', ko: '아빠는 지금 집에서 책을 보세요.' }
            ]
          },
          {
            pattern: '现在几点？',
            reading: 'Xiànzài jǐ diǎn?',
            meaning: '지금 몇 시예요?',
            explanation: '시각은 숫자 + 点(diǎn), 분은 숫자 + 分(fēn)으로 말합니다.',
            examples: [
              { target: '现在八点十分。', reading: 'Xiànzài bā diǎn shí fēn.', ko: '지금 8시 10분입니다.' }
            ]
          }
        ]
      },
      vocab: [
        { id: 'zh-u3-v1', text: '今天', reading: 'jīntiān', romaji: 'jintian', ko: '오늘', pos: '명사' },
        { id: 'zh-u3-v2', text: '明天', reading: 'míngtiān', romaji: 'mingtian', ko: '내일', pos: '명사' },
        { id: 'zh-u3-v3', text: '现在', reading: 'xiànzài', romaji: 'xianzai', ko: '지금', pos: '명사' },
        { id: 'zh-u3-v4', text: '点', reading: 'diǎn', romaji: 'dian', ko: '시 (시간 단위)', pos: '양사' },
        { id: 'zh-u3-v5', text: '分钟', reading: 'fēnzhōng', romaji: 'fenzhong', ko: '분 (시간 길이)', pos: '명사' },
        { id: 'zh-u3-v6', text: '去', reading: 'qù', romaji: 'qu', ko: '가다', pos: '동사' },
        { id: 'zh-u3-v7', text: '来', reading: 'lái', romaji: 'lai', ko: '오다', pos: '동사' },
        { id: 'zh-u3-v8', text: '在', reading: 'zài', romaji: 'zai', ko: '~에 있다 / ~에서', pos: '개사/동사' },
        { id: 'zh-u3-v9', text: '家', reading: 'jiā', romaji: 'jia', ko: '집 / 가족', pos: '명사' },
        { id: 'zh-u3-v10', text: '学校', reading: 'xuéxiào', romaji: 'xuexiao', ko: '학교', pos: '명사' },
        { id: 'zh-u3-v11', text: '看', reading: 'kàn', romaji: 'kan', ko: '보다 / 읽다', pos: '동사' },
        { id: 'zh-u3-v12', text: '学习', reading: 'xuéxí', romaji: 'xuexi', ko: '공부하다', pos: '동사' },
        { id: 'zh-u3-v13', text: '汉语', reading: 'Hànyǔ', romaji: 'hanyu', ko: '중국어', pos: '명사' },
        { id: 'zh-u3-v14', text: '睡觉', reading: 'shuìjiào', romaji: 'shuijiao', ko: '잠을 자다', pos: '동사' }
      ],
      sentences: [
        {
          id: 'zh-u3-s1',
          target: '现在几点？现在九点。',
          reading: 'Xiànzài jǐ diǎn? Xiànzài jiǔ diǎn.',
          romaji: 'xianzai ji dian xianzai jiu dian',
          tokens: ['现在', '几', '点', '现在', '九', '点'],
          ko: '지금 몇 시인가요? 지금 9시입니다.',
          koTokens: ['지금', '몇 시', '인가요', '지금', '9시', '입니다'],
          blank: {
            before: '现在',
            after: '点？现在九点。',
            answer: '几',
            answerReading: 'jǐ',
            distractors: [
              { text: '什么', reading: 'shénme' },
              { text: '谁', reading: 'shéi' },
              { text: '多', reading: 'duō' }
            ],
            hint: '몇 (10 이하의 수를 물을 때)'
          },
          grammarTag: '시각 표현'
        },
        {
          id: 'zh-u3-s2',
          target: '我明天去学校学习。',
          reading: 'Wǒ míngtiān qù xuéxiào xuéxí.',
          romaji: 'wo mingtian qu xuexiao xuexi',
          tokens: ['我', '明天', '去', '学校', '学习'],
          ko: '저는 내일 학교에 공부하러 갑니다.',
          koTokens: ['저는', '내일', '학교에', '공부하러', '갑니다'],
          blank: {
            before: '我明天',
            after: '学校学习。',
            answer: '去',
            answerReading: 'qù',
            distractors: [
              { text: '看', reading: 'kàn' },
              { text: '喝', reading: 'hē' },
              { text: '叫', reading: 'jiào' }
            ],
            hint: '장소로 이동하다 (가다)'
          },
          grammarTag: '연동문 去 + 장소 + 동사'
        },
        {
          id: 'zh-u3-s3',
          target: '他在家学习汉语。',
          reading: 'Tā zài jiā xuéxí Hànyǔ.',
          romaji: 'ta zai jia xuexi hanyu',
          tokens: ['他', '在', '家', '学习', '汉语'],
          ko: '그는 집에서 중국어를 공부합니다.',
          koTokens: ['그는', '집에서', '중국어를', '공부합니다'],
          blank: {
            before: '他',
            after: '家学习汉语。',
            answer: '在',
            answerReading: 'zài',
            distractors: [
              { text: '是', reading: 'shì' },
              { text: '有', reading: 'yǒu' },
              { text: '来', reading: 'lái' }
            ],
            hint: '장소 전치사 (~에서)'
          },
          grammarTag: '在 + 장소'
        },
        {
          id: 'zh-u3-s4',
          target: '朋友今天来我家。',
          reading: 'Péngyou jīntiān lái wǒ jiā.',
          romaji: 'pengyou jintian lai wo jia',
          tokens: ['朋友', '今天', '来', '我', '家'],
          ko: '친구가 오늘 우리 집에 옵니다.',
          koTokens: ['친구가', '오늘', '우리', '집에', '옵니다'],
          blank: {
            before: '朋友今天',
            after: '我家。',
            answer: '来',
            answerReading: 'lái',
            distractors: [
              { text: '看', reading: 'kàn' },
              { text: '吃', reading: 'chī' },
              { text: '说', reading: 'shuō' }
            ],
            hint: '화자 쪽으로 오다'
          },
          grammarTag: '방향 동사 来'
        },
        {
          id: 'zh-u3-s5',
          target: '我晚上十一点睡觉。',
          reading: 'Wǒ wǎnshang shíyī diǎn shuìjiào.',
          romaji: 'wo wanshang shiyi dian shuijiao',
          tokens: ['我', '晚上', '十一点', '睡觉'],
          ko: '저는 밤 11시에 잡니다.',
          koTokens: ['저는', '밤', '11시에', '잡니다'],
          blank: {
            before: '我晚上十一点',
            after: '。',
            answer: '睡觉',
            answerReading: 'shuìjiào',
            distractors: [
              { text: '学习', reading: 'xuéxí' },
              { text: '学校', reading: 'xuéxiào' },
              { text: '汉语', reading: 'Hànyǔ' }
            ],
            hint: '잠을 자다'
          },
          grammarTag: '시간 + 동사'
        },
        {
          id: 'zh-u3-s6',
          target: '今天我在学校看书。',
          reading: 'Jīntiān wǒ zài xuéxiào kàn shū.',
          romaji: 'jintian wo zai xuexiao kan shu',
          tokens: ['今天', '我', '在', '学校', '看书'],
          ko: '오늘 저는 학교에서 책을 읽습니다.',
          koTokens: ['오늘', '저는', '학교에서', '책을', '읽습니다'],
          blank: {
            before: '今天我在学校',
            after: '书。',
            answer: '看',
            answerReading: 'kàn',
            distractors: [
              { text: '听', reading: 'tīng' },
              { text: '喝', reading: 'hē' },
              { text: '叫', reading: 'jiào' }
            ],
            hint: '책이나 영화를 보다/읽다'
          },
          grammarTag: '在 + 장소 + 동사'
        },
        {
          id: 'zh-u3-s7',
          target: '我们学了二十分钟汉语。',
          reading: 'Wǒmen xué le èrshí fēnzhōng Hànyǔ.',
          romaji: 'women xue le ershi fenzhong hanyu',
          tokens: ['我们', '学了', '二十', '分钟', '汉语'],
          ko: '우리는 20분 동안 중국어를 공부했습니다.',
          koTokens: ['우리는', '20분 동안', '중국어를', '공부했습니다'],
          blank: {
            before: '我们学了二十',
            after: '汉语。',
            answer: '分钟',
            answerReading: 'fēnzhōng',
            distractors: [
              { text: '点', reading: 'diǎn' },
              { text: '今天', reading: 'jīntiān' },
              { text: '明天', reading: 'míngtiān' }
            ],
            hint: '시간의 길이 (분)'
          },
          grammarTag: '시량보어'
        },
        {
          id: 'zh-u3-s8',
          target: '爸爸现在不在家。',
          reading: 'Bàba xiànzài bú zài jiā.',
          romaji: 'baba xianzai bu zai jia',
          tokens: ['爸爸', '现在', '不', '在', '家'],
          ko: '아빠는 지금 집에 안 계십니다.',
          koTokens: ['아빠는', '지금', '집에', '안 계십니다'],
          blank: {
            before: '爸爸现在不',
            after: '家。',
            answer: '在',
            answerReading: 'zài',
            distractors: [
              { text: '是', reading: 'shì' },
              { text: '去', reading: 'qù' },
              { text: '叫', reading: 'jiào' }
            ],
            hint: '~에 있다'
          },
          grammarTag: '존재 부정 不在'
        }
      ]
    },

    // ======================== HSK 2 : UNIT 4 ========================
    {
      id: 'zh-u4',
      sectionId: 's2',
      number: 4,
      title: '쇼핑·가격·묘사',
      subtitle: '물건의 가격을 묻고 크기·색깔·정도를 표현해요',
      icon: '🛍️',
      color: '#249C6B',
      darkColor: '#1A7A53',
      guidebook: {
        summary: '가격을 물을 때는 多少钱(duōshao qián), 정도가 지나치거나 감탄할 때는 太 + 형용사 + 了(tài ... le) 구문을 씁니다.',
        cultureNote: {
          title: '중국의 할인 표기 "打折(dǎzhé)" 주의법',
          body: '한국의 "20% 세일"을 중국에서는 정가에서 낼 비율인 80%를 말해서 "打八折(bā zhé)"라고 적습니다. "打七折"라면 30% 할인, "打五折"는 반값(50% 할인)이니 매장에서 숫자를 반대로 헷갈리지 않도록 주의하세요.'
        },
        grammarPoints: [
          {
            pattern: '太 + 형용사 + 了',
            reading: 'tài ... le',
            meaning: '너무 ~하다 / 정말 ~하다',
            explanation: '긍정적 감탄("너무 좋다!")과 불평("너무 비싸다!") 모두에 쓰입니다.',
            examples: [
              { target: '这件衣服太贵了！', reading: 'Zhè jiàn yīfu tài guì le!', ko: '이 옷은 너무 비싸요!' },
              { target: '太好了！', reading: 'Tài hǎo le!', ko: '정말 잘됐다!' }
            ]
          },
          {
            pattern: '多少钱？ / ~块',
            reading: 'duōshao qián / kuài',
            meaning: '얼마예요? / ~위안',
            explanation: '구어체에서 화폐 단위 위안(元)은 주로 块(kuài)로 말합니다.',
            examples: [
              { target: '这件衣服多少钱？', reading: 'Zhè jiàn yīfu duōshao qián?', ko: '이 옷은 얼마예요?' }
            ]
          }
        ]
      },
      vocab: [
        { id: 'zh-u4-v1', text: '买', reading: 'mǎi', romaji: 'mai', ko: '사다', pos: '동사' },
        { id: 'zh-u4-v2', text: '东西', reading: 'dōngxi', romaji: 'dongxi', ko: '물건', pos: '명사' },
        { id: 'zh-u4-v3', text: '多少钱', reading: 'duōshao qián', romaji: 'duoshao qian', ko: '얼마예요?', pos: '표현' },
        { id: 'zh-u4-v4', text: '块', reading: 'kuài', romaji: 'kuai', ko: '위안 (화폐 단위)', pos: '양사' },
        { id: 'zh-u4-v5', text: '贵', reading: 'guì', romaji: 'gui', ko: '비싸다', pos: '형용사' },
        { id: 'zh-u4-v6', text: '便宜', reading: 'piányi', romaji: 'pianyi', ko: '싸다 / 저렴하다', pos: '형용사' },
        { id: 'zh-u4-v7', text: '件', reading: 'jiàn', romaji: 'jian', ko: '벌 (상의/옷 양사)', pos: '양사' },
        { id: 'zh-u4-v8', text: '衣服', reading: 'yīfu', romaji: 'yifu', ko: '옷', pos: '명사' },
        { id: 'zh-u4-v9', text: '颜色', reading: 'yánsè', romaji: 'yanse', ko: '색깔', pos: '명사' },
        { id: 'zh-u4-v10', text: '红色', reading: 'hóngsè', romaji: 'hongse', ko: '빨간색', pos: '명사' },
        { id: 'zh-u4-v11', text: '大', reading: 'dà', romaji: 'da', ko: '크다', pos: '형용사' },
        { id: 'zh-u4-v12', text: '小', reading: 'xiǎo', romaji: 'xiao', ko: '작다', pos: '형용사' },
        { id: 'zh-u4-v13', text: '太', reading: 'tài', romaji: 'tai', ko: '너무 / 대단히', pos: '부사' }
      ],
      sentences: [
        {
          id: 'zh-u4-s1',
          target: '我想买一件新衣服。',
          reading: 'Wǒ xiǎng mǎi yí jiàn xīn yīfu.',
          romaji: 'wo xiang mai yi jian xin yifu',
          tokens: ['我', '想', '买', '一', '件', '新', '衣服'],
          ko: '저는 새 옷 한 벌을 사고 싶어요.',
          koTokens: ['저는', '새', '옷', '한 벌을', '사고 싶어요'],
          blank: {
            before: '我想买一',
            after: '新衣服。',
            answer: '件',
            answerReading: 'jiàn',
            distractors: [
              { text: '杯', reading: 'bēi' },
              { text: '块', reading: 'kuài' },
              { text: '点', reading: 'diǎn' }
            ],
            hint: '옷(상의)을 세는 양사'
          },
          grammarTag: '옷 양사 件'
        },
        {
          id: 'zh-u4-s2',
          target: '这个东西多少钱？',
          reading: 'Zhège dōngxi duōshao qián?',
          romaji: 'zhege dongxi duoshao qian',
          tokens: ['这个', '东西', '多少钱'],
          ko: '이 물건은 얼마인가요?',
          koTokens: ['이', '물건은', '얼마인가요'],
          blank: {
            before: '这个东西',
            after: '？',
            answer: '多少钱',
            answerReading: 'duōshao qián',
            distractors: [
              { text: '什么名字', reading: 'shénme míngzi' },
              { text: '几点', reading: 'jǐ diǎn' },
              { text: '怎么样', reading: 'zěnmeyàng' }
            ],
            hint: '가격을 물을 때'
          },
          grammarTag: '가격 묻기'
        },
        {
          id: 'zh-u4-s3',
          target: '这件衣服太贵了。',
          reading: 'Zhè jiàn yīfu tài guì le.',
          romaji: 'zhe jian yifu tai gui le',
          tokens: ['这', '件', '衣服', '太', '贵', '了'],
          ko: '이 옷은 너무 비싸요.',
          koTokens: ['이', '옷은', '너무', '비싸요'],
          blank: {
            before: '这件衣服',
            after: '贵了。',
            answer: '太',
            answerReading: 'tài',
            distractors: [
              { text: '也', reading: 'yě' },
              { text: '都', reading: 'dōu' },
              { text: '在', reading: 'zài' }
            ],
            hint: '太 ~ 了 구문 (너무 ~하다)'
          },
          grammarTag: '太 + 형용사 + 了'
        },
        {
          id: 'zh-u4-s4',
          target: '那个白色的包很便宜。',
          reading: 'Nàge báisè de bāo hěn piányi.',
          romaji: 'nage baise de bao hen pianyi',
          tokens: ['那个', '白色', '的', '包', '很', '便宜'],
          ko: '저 하얀색 가방은 매우 싸요.',
          koTokens: ['저', '하얀색', '가방은', '매우', '싸요'],
          blank: {
            before: '那个白色的包很',
            after: '。',
            answer: '便宜',
            answerReading: 'piányi',
            distractors: [
              { text: '颜色', reading: 'yánsè' },
              { text: '衣服', reading: 'yīfu' },
              { text: '东西', reading: 'dōngxi' }
            ],
            hint: '가격이 싸다'
          },
          grammarTag: '형용사 便宜'
        },
        {
          id: 'zh-u4-s5',
          target: '这双鞋五十块钱。',
          reading: 'Zhè shuāng xié wǔshí kuài qián.',
          romaji: 'zhe shuang xie wushi kuai qian',
          tokens: ['这双', '鞋', '五十', '块', '钱'],
          ko: '이 신발 한 켤레는 50위안입니다.',
          koTokens: ['이', '신발', '한 켤레는', '50', '위안', '입니다'],
          blank: {
            before: '这双鞋五十',
            after: '钱。',
            answer: '块',
            answerReading: 'kuài',
            distractors: [
              { text: '件', reading: 'jiàn' },
              { text: '个', reading: 'gè' },
              { text: '点', reading: 'diǎn' }
            ],
            hint: '돈의 단위 (위안)'
          },
          grammarTag: '화폐 단위 块'
        },
        {
          id: 'zh-u4-s6',
          target: '你喜欢什么颜色？',
          reading: 'Nǐ xǐhuan shénme yánsè?',
          romaji: 'ni xihuan shenme yanse',
          tokens: ['你', '喜欢', '什么', '颜色'],
          ko: '당신은 무슨 색깔을 좋아하나요?',
          koTokens: ['당신은', '무슨', '색깔을', '좋아하나요'],
          blank: {
            before: '你喜欢什么',
            after: '？',
            answer: '颜色',
            answerReading: 'yánsè',
            distractors: [
              { text: '东西', reading: 'dōngxi' },
              { text: '名字', reading: 'míngzi' },
              { text: '分钟', reading: 'fēnzhōng' }
            ],
            hint: '색깔'
          },
          grammarTag: '의문사 什么 + 명사'
        },
        {
          id: 'zh-u4-s7',
          target: '我喜欢红色的苹果。',
          reading: 'Wǒ xǐhuan hóngsè de píngguǒ.',
          romaji: 'wo xihuan hongse de pingguo',
          tokens: ['我', '喜欢', '红色', '的', '苹果'],
          ko: '저는 빨간색 사과를 좋아해요.',
          koTokens: ['저는', '빨간색', '사과를', '좋아해요'],
          blank: {
            before: '我喜欢',
            after: '的苹果。',
            answer: '红色',
            answerReading: 'hóngsè',
            distractors: [
              { text: '便宜', reading: 'piányi' },
              { text: '多少', reading: 'duōshao' },
              { text: '衣服', reading: 'yīfu' }
            ],
            hint: '빨간색'
          },
          grammarTag: '수식어 + 的 + 명사'
        },
        {
          id: 'zh-u4-s8',
          target: '这件衣服有点儿小，有没有大的？',
          reading: 'Zhè jiàn yīfu yǒudiǎnr xiǎo, yǒu méiyǒu dà de?',
          romaji: 'zhe jian yifu youdianr xiao you meiyou da de',
          tokens: ['这件', '衣服', '有点儿', '小', '有没有', '大的'],
          ko: '이 옷은 조금 작네요, 큰 것 있나요?',
          koTokens: ['이 옷은', '조금', '작네요', '큰 것', '있나요'],
          blank: {
            before: '这件衣服有点儿',
            after: '，有没有大的？',
            answer: '小',
            answerReading: 'xiǎo',
            distractors: [
              { text: '大', reading: 'dà' },
              { text: '买', reading: 'mǎi' },
              { text: '贵', reading: 'guì' }
            ],
            hint: '"큰 것"의 반대말 (작다)'
          },
          grammarTag: '有点儿 + 형용사'
        }
      ]
    },

    // ======================== HSK 2 : UNIT 5 ========================
    {
      id: 'zh-u5',
      sectionId: 's2',
      number: 5,
      title: '경험·진행·교통',
      subtitle: '과거 완료(了), 경험(过), 진행(正在)과 교통수단을 말해요',
      icon: '🚇',
      color: '#249C6B',
      darkColor: '#1A7A53',
      guidebook: {
        summary: '중국어는 동사 변형 대신 동태조사 了(완료), 过(경험), 부사 正在(진행)로 시제와 상을 표현합니다.',
        cultureNote: {
          title: 'QR 결제와 지하철 보안 검색',
          body: '중국 대도시에서는 알리페이(支付宝)·위챗페이(微信支付) 모바일 결제가 현금·실물 카드보다 훨씬 보편적입니다. 지하철역 진입 시 가방 X선 보안 검색을 통과하는 것도 일상 풍경입니다.'
        },
        grammarPoints: [
          {
            pattern: '동사 + 过 (guò)',
            reading: 'guò',
            meaning: '~해 본 적이 있다',
            explanation: '과거의 경험을 나타낼 때 동사 바로 뒤에 过를 붙입니다. 부정은 没 + 동사 + 过입니다.',
            examples: [
              { target: '我去过北京。', reading: 'Wǒ qù guo Běijīng.', ko: '저는 베이징에 가 본 적이 있어요.' },
              { target: '我没坐过飞机。', reading: 'Wǒ méi zuò guo fēijī.', ko: '저는 비행기를 타 본 적이 없어요.' }
            ]
          },
          {
            pattern: '正在 + 동사 / A 离 B + 远·近',
            reading: 'zhèngzài / lí',
            meaning: '~하고 있는 중이다 / A는 B에서 멀다·가깝다',
            explanation: '正在는 현재 진행 중임을 나타내며, 거리 비교에는 전치사 离(lí)를 씁니다.',
            examples: [
              { target: '我正在坐地铁。', reading: 'Wǒ zhèngzài zuò dìtiě.', ko: '저는 지금 지하철을 타고 있어요.' },
              { target: '我家离学校很近。', reading: 'Wǒ jiā lí xuéxiào hěn jìn.', ko: '우리 집은 학교에서 매우 가까워요.' }
            ]
          }
        ]
      },
      vocab: [
        { id: 'zh-u5-v1', text: '了', reading: 'le', romaji: 'le', ko: '(완료/변화 조사)', pos: '조사' },
        { id: 'zh-u5-v2', text: '过', reading: 'guo', romaji: 'guo', ko: '~한 적이 있다 (경험)', pos: '조사' },
        { id: 'zh-u5-v3', text: '正在', reading: 'zhèngzài', romaji: 'zhengzai', ko: '~하는 중이다', pos: '부사' },
        { id: 'zh-u5-v4', text: '坐', reading: 'zuò', romaji: 'zuo', ko: '타다 (교통수단) / 앉다', pos: '동사' },
        { id: 'zh-u5-v5', text: '公共汽车', reading: 'gōnggòng qìchē', romaji: 'gonggong qiche', ko: '버스', pos: '명사' },
        { id: 'zh-u5-v6', text: '地铁', reading: 'dìtiě', romaji: 'ditie', ko: '지하철', pos: '명사' },
        { id: 'zh-u5-v7', text: '飞机', reading: 'fēijī', romaji: 'feiji', ko: '비행기', pos: '명사' },
        { id: 'zh-u5-v8', text: '离', reading: 'lí', romaji: 'li', ko: '~로부터 (거리)', pos: '개사' },
        { id: 'zh-u5-v9', text: '远', reading: 'yuǎn', romaji: 'yuan', ko: '멀다', pos: '형용사' },
        { id: 'zh-u5-v10', text: '近', reading: 'jìn', romaji: 'jin', ko: '가깝다', pos: '형용사' },
        { id: 'zh-u5-v11', text: '走路', reading: 'zǒulù', romaji: 'zoulu', ko: '걸어가다', pos: '동사' },
        { id: 'zh-u5-v12', text: '已经', reading: 'yǐjīng', romaji: 'yijing', ko: '이미 / 벌써', pos: '부사' }
      ],
      sentences: [
        {
          id: 'zh-u5-s1',
          target: '我去过中国两次。',
          reading: 'Wǒ qù guo Zhōngguó liǎng cì.',
          romaji: 'wo qu guo zhongguo liang ci',
          tokens: ['我', '去', '过', '中国', '两', '次'],
          ko: '저는 중국에 두 번 가 본 적이 있어요.',
          koTokens: ['저는', '중국에', '두 번', '가 본 적이 있어요'],
          blank: {
            before: '我去',
            after: '中国两次。',
            answer: '过',
            answerReading: 'guo',
            distractors: [
              { text: '正在', reading: 'zhèngzài' },
              { text: '着', reading: 'zhe' },
              { text: '吧', reading: 'ba' }
            ],
            hint: '과거 경험을 나타내는 동태조사'
          },
          grammarTag: '동사 + 过'
        },
        {
          id: 'zh-u5-s2',
          target: '我每天坐地铁去公司。',
          reading: 'Wǒ měitiān zuò dìtiě qù gōngsī.',
          romaji: 'wo meitian zuo ditie qu gongsi',
          tokens: ['我', '每天', '坐', '地铁', '去', '公司'],
          ko: '저는 매일 지하철을 타고 회사에 갑니다.',
          koTokens: ['저는', '매일', '지하철을 타고', '회사에', '갑니다'],
          blank: {
            before: '我每天',
            after: '地铁去公司。',
            answer: '坐',
            answerReading: 'zuò',
            distractors: [
              { text: '走', reading: 'zǒu' },
              { text: '买', reading: 'mǎi' },
              { text: '看', reading: 'kàn' }
            ],
            hint: '차량·지하철을 타다'
          },
          grammarTag: '坐 + 교통수단 + 去'
        },
        {
          id: 'zh-u5-s3',
          target: '她正在听音乐呢。',
          reading: 'Tā zhèngzài tīng yīnyuè ne.',
          romaji: 'ta zhengzai ting yinyue ne',
          tokens: ['她', '正在', '听', '音乐', '呢'],
          ko: '그녀는 지금 음악을 듣고 있어요.',
          koTokens: ['그녀는', '지금', '음악을', '듣고 있어요'],
          blank: {
            before: '她',
            after: '听音乐呢。',
            answer: '正在',
            answerReading: 'zhèngzài',
            distractors: [
              { text: '已经', reading: 'yǐjīng' },
              { text: '过', reading: 'guo' },
              { text: '太', reading: 'tài' }
            ],
            hint: '현재 진행 (~하는 중이다)'
          },
          grammarTag: '正在 + 동사'
        },
        {
          id: 'zh-u5-s4',
          target: '我家离学校很近，可以走路去。',
          reading: 'Wǒ jiā lí xuéxiào hěn jìn, kěyǐ zǒulù qù.',
          romaji: 'wo jia li xuexiao hen jin keyi zoulu qu',
          tokens: ['我家', '离', '学校', '很近', '可以', '走路去'],
          ko: '우리 집은 학교에서 가까워서 걸어갈 수 있어요.',
          koTokens: ['우리 집은', '학교에서', '가까워서', '걸어갈 수 있어요'],
          blank: {
            before: '我家',
            after: '学校很近，可以走路去。',
            answer: '离',
            answerReading: 'lí',
            distractors: [
              { text: '在', reading: 'zài' },
              { text: '去', reading: 'qù' },
              { text: '到', reading: 'dào' }
            ],
            hint: 'A에서 B까지의 거리 (~로부터)'
          },
          grammarTag: 'A 离 B + 형용사'
        },
        {
          id: 'zh-u5-s5',
          target: '飞机场离这儿太远了。',
          reading: 'Fēijīchǎng lí zhèr tài yuǎn le.',
          romaji: 'feijichang li zher tai yuan le',
          tokens: ['飞机场', '离', '这儿', '太', '远', '了'],
          ko: '공항은 여기서 너무 멉니다.',
          koTokens: ['공항은', '여기서', '너무', '멉니다'],
          blank: {
            before: '飞机场离这儿太',
            after: '了。',
            answer: '远',
            answerReading: 'yuǎn',
            distractors: [
              { text: '近', reading: 'jìn' },
              { text: '贵', reading: 'guì' },
              { text: '大', reading: 'dà' }
            ],
            hint: '거리가 멀다'
          },
          grammarTag: '离 + 거리 묘사'
        },
        {
          id: 'zh-u5-s6',
          target: '我已经买好飞机票了。',
          reading: 'Wǒ yǐjīng mǎihǎo fēijīpiào le.',
          romaji: 'wo yijing maihao feijipiao le',
          tokens: ['我', '已经', '买好', '飞机票', '了'],
          ko: '저는 이미 비행기 표를 다 샀어요.',
          koTokens: ['저는', '이미', '비행기 표를', '다 샀어요'],
          blank: {
            before: '我',
            after: '买好飞机票了。',
            answer: '已经',
            answerReading: 'yǐjīng',
            distractors: [
              { text: '正在', reading: 'zhèngzài' },
              { text: '还', reading: 'hái' },
              { text: '太', reading: 'tài' }
            ],
            hint: '이미 / 벌써'
          },
          grammarTag: '已经 ~ 了'
        },
        {
          id: 'zh-u5-s7',
          target: '你坐公共汽车还是坐地铁？',
          reading: 'Nǐ zuò gōnggòng qìchē háishi zuò dìtiě?',
          romaji: 'ni zuo gonggong qiche haishi zuo ditie',
          tokens: ['你', '坐', '公共汽车', '还是', '坐', '地铁'],
          ko: '버스 타고 가요, 아니면 지하철 타고 가요?',
          koTokens: ['버스', '타고 가요', '아니면', '지하철', '타고 가요'],
          blank: {
            before: '你坐',
            after: '还是坐地铁？',
            answer: '公共汽车',
            answerReading: 'gōnggòng qìchē',
            distractors: [
              { text: '走路', reading: 'zǒulù' },
              { text: '东西', reading: 'dōngxi' },
              { text: '分钟', reading: 'fēnzhōng' }
            ],
            hint: '대중교통 (버스)'
          },
          grammarTag: '교통수단 선택'
        },
        {
          id: 'zh-u5-s8',
          target: '我们昨天看了那个电影。',
          reading: 'Wǒmen zuótiān kàn le nàge diànyǐng.',
          romaji: 'women zuotian kan le nage dianying',
          tokens: ['我们', '昨天', '看', '了', '那个', '电影'],
          ko: '우리는 어제 그 영화를 봤어요.',
          koTokens: ['우리는', '어제', '그 영화를', '봤어요'],
          blank: {
            before: '我们昨天看',
            after: '那个电影。',
            answer: '了',
            answerReading: 'le',
            distractors: [
              { text: '正在', reading: 'zhèngzài' },
              { text: '吗', reading: 'ma' },
              { text: '呢', reading: 'ne' }
            ],
            hint: '동작 완료 조사'
          },
          grammarTag: '완료 조사 了'
        }
      ]
    },

    // ======================== HSK 2 : UNIT 6 ========================
    {
      id: 'zh-u6',
      sectionId: 's2',
      number: 6,
      title: '비교·날씨·부탁',
      subtitle: '비교문(比)과 날씨, 정중한 요청과 희망을 말해요',
      icon: '🌦️',
      color: '#249C6B',
      darkColor: '#1A7A53',
      guidebook: {
        summary: 'A가 B보다 더 ~하다고 할 때는 "A 比 B + 형용사"를 씁니다. 단, 比 문장 안에는 很을 넣지 않고 정도를 더할 때는 一点儿이나 多了를 뒤에 붙입니다.',
        cultureNote: {
          title: '거절과 부탁의 완충 표현 "不好意思"와 "麻烦"',
          body: '길이나 주문으로 직원을 부를 때, 또는 가볍게 사과·양해를 구할 때는 "不好意思(bù hǎoyìsi: 죄송하지만/실례합니다)"와 "麻烦您~(máfan nín: 번거로우시겠지만)"를 문장 앞에 붙이면 훨씬 공손해집니다.'
        },
        grammarPoints: [
          {
            pattern: 'A 比 B + 형용사',
            reading: 'A bǐ B ...',
            meaning: 'A는 B보다 더 ~하다',
            explanation: '주의! "今天比昨天很冷"처럼 很을 쓰면 틀립니다. "今天比昨天冷" 또는 "冷得多(훨씬 춥다)"라고 합니다.',
            examples: [
              { target: '今天比昨天冷。', reading: 'Jīntiān bǐ zuótiān lěng.', ko: '오늘은 어제보다 추워요.' },
              { target: '哥哥比我高一点儿。', reading: 'Gēge bǐ wǒ gāo yìdiǎnr.', ko: '형은 나보다 키가 조금 더 커요.' }
            ]
          },
          {
            pattern: '最 + 형용사 / 可以 ~ 吗？',
            reading: 'zuì / kěyǐ',
            meaning: '가장 ~하다 / ~해도 될까요?',
            explanation: '최상급은 最(zuì), 허가나 정중한 부탁은 可以(kěyǐ)를 씁니다.',
            examples: [
              { target: '你可以帮我吗？', reading: 'Nǐ kěyǐ bāng wǒ ma?', ko: '저를 도와주실 수 있나요?' }
            ]
          }
        ]
      },
      vocab: [
        { id: 'zh-u6-v1', text: '比', reading: 'bǐ', romaji: 'bi', ko: '~보다 (비교)', pos: '개사' },
        { id: 'zh-u6-v2', text: '最', reading: 'zuì', romaji: 'zui', ko: '가장 / 제일', pos: '부사' },
        { id: 'zh-u6-v3', text: '天气', reading: 'tiānqì', romaji: 'tianqi', ko: '날씨', pos: '명사' },
        { id: 'zh-u6-v4', text: '下雨', reading: 'xiàyǔ', romaji: 'xiayu', ko: '비가 오다', pos: '동사' },
        { id: 'zh-u6-v5', text: '冷', reading: 'lěng', romaji: 'leng', ko: '춥다', pos: '형용사' },
        { id: 'zh-u6-v6', text: '热', reading: 'rè', romaji: 're', ko: '덥다', pos: '형용사' },
        { id: 'zh-u6-v7', text: '可以', reading: 'kěyǐ', romaji: 'keyi', ko: '~할 수 있다 / ~해도 되다', pos: '조동사' },
        { id: 'zh-u6-v8', text: '帮', reading: 'bāng', romaji: 'bang', ko: '돕다', pos: '동사' },
        { id: 'zh-u6-v9', text: '准备', reading: 'zhǔnbèi', romaji: 'zhunbei', ko: '준비하다', pos: '동사' },
        { id: 'zh-u6-v10', text: '觉得', reading: 'juéde', romaji: 'juede', ko: '~라고 생각하다/느끼다', pos: '동사' },
        { id: 'zh-u6-v11', text: '希望', reading: 'xīwàng', romaji: 'xiwang', ko: '바라다 / 희망하다', pos: '동사' },
        { id: 'zh-u6-v12', text: '一定', reading: 'yídìng', romaji: 'yiding', ko: '반드시 / 꼭', pos: '부사' }
      ],
      sentences: [
        {
          id: 'zh-u6-s1',
          target: '今天比昨天冷多了。',
          reading: 'Jīntiān bǐ zuótiān lěng duō le.',
          romaji: 'jintian bi zuotian leng duo le',
          tokens: ['今天', '比', '昨天', '冷', '多了'],
          ko: '오늘은 어제보다 훨씬 추워요.',
          koTokens: ['오늘은', '어제보다', '훨씬', '추워요'],
          blank: {
            before: '今天',
            after: '昨天冷多了。',
            answer: '比',
            answerReading: 'bǐ',
            distractors: [
              { text: '离', reading: 'lí' },
              { text: '在', reading: 'zài' },
              { text: '最', reading: 'zuì' }
            ],
            hint: '비교 전치사 (~보다)'
          },
          grammarTag: '比 비교문'
        },
        {
          id: 'zh-u6-s2',
          target: '你觉得今天天气怎么样？',
          reading: 'Nǐ juéde jīntiān tiānqì zěnmeyàng?',
          romaji: 'ni juede jintian tianqi zenmeyang',
          tokens: ['你', '觉得', '今天', '天气', '怎么样'],
          ko: '오늘 날씨가 어떤 것 같아요?',
          koTokens: ['오늘', '날씨가', '어떤 것', '같아요'],
          blank: {
            before: '你',
            after: '今天天气怎么样？',
            answer: '觉得',
            answerReading: 'juéde',
            distractors: [
              { text: '准备', reading: 'zhǔnbèi' },
              { text: '希望', reading: 'xīwàng' },
              { text: '帮', reading: 'bāng' }
            ],
            hint: '의견이나 느낌을 묻다 (생각하다)'
          },
          grammarTag: '의견 묻기 觉得'
        },
        {
          id: 'zh-u6-s3',
          target: '我最喜欢吃西瓜，因为夏天很热。',
          reading: 'Wǒ zuì xǐhuan chī xīguā, yīnwèi xiàtiān hěn rè.',
          romaji: 'wo zui xihuan chi xigua yinwei xiatian hen re',
          tokens: ['我', '最', '喜欢', '吃', '西瓜', '因为', '夏天', '很热'],
          ko: '저는 여름이 매우 덥기 때문에 수박을 가장 좋아해요.',
          koTokens: ['저는', '여름이', '매우 덥기 때문에', '수박을', '가장 좋아해요'],
          blank: {
            before: '我',
            after: '喜欢吃西瓜，因为夏天很热。',
            answer: '最',
            answerReading: 'zuì',
            distractors: [
              { text: '比', reading: 'bǐ' },
              { text: '正在', reading: 'zhèngzài' },
              { text: '过', reading: 'guo' }
            ],
            hint: '최상급 부사 (가장)'
          },
          grammarTag: '최상급 最'
        },
        {
          id: 'zh-u6-s4',
          target: '外面下雨了，我帮你拿伞。',
          reading: 'Wàimiàn xiàyǔ le, wǒ bāng nǐ ná sǎn.',
          romaji: 'waimian xiayu le wo bang ni na san',
          tokens: ['外面', '下雨', '了', '我', '帮', '你', '拿伞'],
          ko: '밖에 비가 오네요, 제가 우산 들어줄게요.',
          koTokens: ['밖에', '비가 오네요', '제가', '우산', '들어줄게요'],
          blank: {
            before: '外面',
            after: '了，我帮你拿伞。',
            answer: '下雨',
            answerReading: 'xiàyǔ',
            distractors: [
              { text: '天气', reading: 'tiānqì' },
              { text: '准备', reading: 'zhǔnbèi' },
              { text: '走路', reading: 'zǒulù' }
            ],
            hint: '비가 내리다'
          },
          grammarTag: '날씨 표현 下雨'
        },
        {
          id: 'zh-u6-s5',
          target: '你可以帮我买一瓶水吗？',
          reading: 'Nǐ kěyǐ bāng wǒ mǎi yì píng shuǐ ma?',
          romaji: 'ni keyi bang wo mai yi ping shui ma',
          tokens: ['你', '可以', '帮', '我', '买', '一瓶水', '吗'],
          ko: '저를 도와 물 한 병 사다 주실 수 있나요?',
          koTokens: ['저를 도와', '물 한 병', '사다 주실 수', '있나요'],
          blank: {
            before: '你可以',
            after: '我买一瓶水吗？',
            answer: '帮',
            answerReading: 'bāng',
            distractors: [
              { text: '比', reading: 'bǐ' },
              { text: '离', reading: 'lí' },
              { text: '叫', reading: 'jiào' }
            ],
            hint: '~를 돕다'
          },
          grammarTag: '요청 可以帮我~吗'
        },
        {
          id: 'zh-u6-s6',
          target: '我已经准备好去旅游了。',
          reading: 'Wǒ yǐjīng zhǔnbèi hǎo qù lǚyóu le.',
          romaji: 'wo yijing zhunbei hao qu lvyou le',
          tokens: ['我', '已经', '准备', '好', '去', '旅游', '了'],
          ko: '저는 이미 여행 갈 준비를 다 마쳤어요.',
          koTokens: ['저는', '이미', '여행 갈', '준비를', '다 마쳤어요'],
          blank: {
            before: '我已经',
            after: '好去旅游了。',
            answer: '准备',
            answerReading: 'zhǔnbèi',
            distractors: [
              { text: '觉得', reading: 'juéde' },
              { text: '天气', reading: 'tiānqì' },
              { text: '便宜', reading: 'piányi' }
            ],
            hint: '준비하다'
          },
          grammarTag: '동사 + 결과보어 好'
        },
        {
          id: 'zh-u6-s7',
          target: '我希望明天不要下雨。',
          reading: 'Wǒ xīwàng míngtiān búyào xiàyǔ.',
          romaji: 'wo xiwang mingtian buyao xiayu',
          tokens: ['我', '希望', '明天', '不要', '下雨'],
          ko: '내일은 비가 오지 않기를 바라요.',
          koTokens: ['내일은', '비가', '오지 않기를', '바라요'],
          blank: {
            before: '我',
            after: '明天不要下雨。',
            answer: '希望',
            answerReading: 'xīwàng',
            distractors: [
              { text: '天气', reading: 'tiānqì' },
              { text: '比', reading: 'bǐ' },
              { text: '最', reading: 'zuì' }
            ],
            hint: '바라다 / 소망하다'
          },
          grammarTag: '希望 + 문장'
        },
        {
          id: 'zh-u6-s8',
          target: '明天我一定去你的生日聚会。',
          reading: 'Míngtiān wǒ yídìng qù nǐ de shēngrì jùhuì.',
          romaji: 'mingtian wo yiding qu ni de shengri juhui',
          tokens: ['明天', '我', '一定', '去', '你的', '生日聚会'],
          ko: '내일 저는 꼭 너의 생일 파티에 갈 거예요.',
          koTokens: ['내일', '저는', '꼭', '너의', '생일 파티에', '갈 거예요'],
          blank: {
            before: '明天我',
            after: '去你的生日聚会。',
            answer: '一定',
            answerReading: 'yídìng',
            distractors: [
              { text: '正在', reading: 'zhèngzài' },
              { text: '多少', reading: 'duōshao' },
              { text: '便宜', reading: 'piányi' }
            ],
            hint: '반드시 / 꼭'
          },
          grammarTag: '부사 一定'
        }
      ]
    },

    // ======================== HSK 3 : UNIT 7 ========================
    {
      id: 'zh-u7',
      sectionId: 's3',
      number: 7,
      title: '이유·전환·계획',
      subtitle: '복문을 이어 주는 접속사와 미래 계획을 자유롭게 표현해요',
      icon: '🗺️',
      color: '#8C4A27',
      darkColor: '#5A202B',
      guidebook: {
        summary: 'HSK 3급의 핵심은 두 문장을 논리적으로 잇는 짝꿍 접속사입니다. 因为~所以(인과), 虽然~但是(양보), 如果~就(조건)를 세트처럼 익히세요.',
        cultureNote: {
          title: '앞문장 끝까지 듣는 중국어 복문 습관',
          body: '중국어에서는 "因为~所以~", "虽然~但是~"처럼 앞의 원인·양보 접속사가 나오면 뒤 절의 접속사가 자연스럽게 따라 나옵니다. 회화에서는 뒷절의 所以나 但是만 남기고 앞 접속사를 생략하는 일도 많습니다.'
        },
        grammarPoints: [
          {
            pattern: '因为 ... 所以 ...',
            reading: 'yīnwèi ... suǒyǐ ...',
            meaning: '~하기 때문에, 그래서 ~하다',
            explanation: '한국어와 달리 중국어는 "왜냐하면"과 "그래서"를 한 문장에 함께 쓰는 것이 자연스럽습니다.',
            examples: [
              { target: '因为工作太忙，所以我没去。', reading: 'Yīnwèi gōngzuò tài máng, suǒyǐ wǒ méi qù.', ko: '일이 너무 바빠서 가지 못했어요.' }
            ]
          },
          {
            pattern: '虽然 ... 但是 ... / 如果 ... 就 ...',
            reading: 'suīrán ... dànshì / rúguǒ ... jiù',
            meaning: '비록 ~하지만 / 만약 ~라면 ~한다',
            explanation: '虽然 뒤에는 但是(하지만)를, 如果 뒤에는 주어 + 就(그러면 바로)를 호응시킵니다.',
            examples: [
              { target: '虽然很难，但是很有意思。', reading: 'Suīrán hěn nán, dànshì hěn yǒu yìsi.', ko: '비록 어렵지만 매우 재미있어요.' },
              { target: '如果你有时间，我们就去吧。', reading: 'Rúguǒ nǐ yǒu shíjiān, wǒmen jiù qù ba.', ko: '만약 시간이 있다면 우리 갑시다.' }
            ]
          }
        ]
      },
      vocab: [
        { id: 'zh-u7-v1', text: '因为', reading: 'yīnwèi', romaji: 'yinwei', ko: '왜냐하면 / ~때문에', pos: '접속사' },
        { id: 'zh-u7-v2', text: '所以', reading: 'suǒyǐ', romaji: 'suoyi', ko: '그래서 / 그러므로', pos: '접속사' },
        { id: 'zh-u7-v3', text: '虽然', reading: 'suīrán', romaji: 'suiran', ko: '비록 ~이지만', pos: '접속사' },
        { id: 'zh-u7-v4', text: '但是', reading: 'dànshì', romaji: 'danshi', ko: '하지만 / 그러나', pos: '접속사' },
        { id: 'zh-u7-v5', text: '如果', reading: 'rúguǒ', romaji: 'ruguo', ko: '만약 ~라면', pos: '접속사' },
        { id: 'zh-u7-v6', text: '就', reading: 'jiù', romaji: 'jiu', ko: '곧 / 그러면 바로', pos: '부사' },
        { id: 'zh-u7-v7', text: '打算', reading: 'dǎsuàn', romaji: 'dasuan', ko: '~할 작정이다 / 계획', pos: '동사/명사' },
        { id: 'zh-u7-v8', text: '决定', reading: 'juédìng', romaji: 'jueding', ko: '결정하다', pos: '동사/명사' },
        { id: 'zh-u7-v9', text: '计划', reading: 'jìhuà', romaji: 'jihua', ko: '계획 / 계획하다', pos: '명사/동사' },
        { id: 'zh-u7-v10', text: '参加', reading: 'cānjiā', romaji: 'canjia', ko: '참가하다 / 참여하다', pos: '동사' },
        { id: 'zh-u7-v11', text: '机会', reading: 'jīhuì', romaji: 'jihui', ko: '기회', pos: '명사' },
        { id: 'zh-u7-v12', text: '重要', reading: 'zhòngyào', romaji: 'zhongyao', ko: '중요하다', pos: '형용사' }
      ],
      sentences: [
        {
          id: 'zh-u7-s1',
          target: '因为今天下雨，所以我不想出门。',
          reading: 'Yīnwèi jīntiān xiàyǔ, suǒyǐ wǒ bù xiǎng chūmén.',
          romaji: 'yinwei jintian xiayu suoyi wo bu xiang chumen',
          tokens: ['因为', '今天', '下雨', '所以', '我', '不想', '出门'],
          ko: '오늘 비가 오기 때문에 밖에 나가고 싶지 않아요.',
          koTokens: ['오늘', '비가 오기 때문에', '밖에', '나가고 싶지 않아요'],
          blank: {
            before: '因为今天下雨，',
            after: '我不想出门。',
            answer: '所以',
            answerReading: 'suǒyǐ',
            distractors: [
              { text: '但是', reading: 'dànshì' },
              { text: '如果', reading: 'rúguǒ' },
              { text: '虽然', reading: 'suīrán' }
            ],
            hint: '因为와 짝을 이루는 접속사 (그래서)'
          },
          grammarTag: '因为~所以'
        },
        {
          id: 'zh-u7-s2',
          target: '虽然汉语很难，但是很有意思。',
          reading: 'Suīrán Hànyǔ hěn nán, dànshì hěn yǒu yìsi.',
          romaji: 'suiran hanyu hen nan danshi hen you yisi',
          tokens: ['虽然', '汉语', '很难', '但是', '很', '有意思'],
          ko: '중국어가 어렵긴 하지만 매우 재미있어요.',
          koTokens: ['중국어가', '어렵긴 하지만', '매우', '재미있어요'],
          blank: {
            before: '',
            after: '汉语很难，但是很有意思。',
            answer: '虽然',
            answerReading: 'suīrán',
            distractors: [
              { text: '因为', reading: 'yīnwèi' },
              { text: '所以', reading: 'suǒyǐ' },
              { text: '如果', reading: 'rúguǒ' }
            ],
            hint: '但是와 짝을 이루는 접속사 (비록 ~하지만)'
          },
          grammarTag: '虽然~但是'
        },
        {
          id: 'zh-u7-s3',
          target: '如果你明天有空，我们就一起去。',
          reading: 'Rúguǒ nǐ míngtiān yǒukòng, wǒmen jiù yìqǐ qù.',
          romaji: 'ruguo ni mingtian youkong women jiu yiqi qu',
          tokens: ['如果', '你', '明天', '有空', '我们', '就', '一起去'],
          ko: '만약 내일 시간이 있으면 우리 같이 가요.',
          koTokens: ['만약', '내일', '시간이 있으면', '우리', '같이 가요'],
          blank: {
            before: '',
            after: '你明天有空，我们就一起去。',
            answer: '如果',
            answerReading: 'rúguǒ',
            distractors: [
              { text: '虽然', reading: 'suīrán' },
              { text: '所以', reading: 'suǒyǐ' },
              { text: '因为', reading: 'yīnwèi' }
            ],
            hint: '조건 접속사 (만약 ~라면)'
          },
          grammarTag: '如果~就'
        },
        {
          id: 'zh-u7-s4',
          target: '我打算下个月去上海工作。',
          reading: 'Wǒ dǎsuàn xià gè yuè qù Shànghǎi gōngzuò.',
          romaji: 'wo dasuan xia ge yue qu shanghai gongzuo',
          tokens: ['我', '打算', '下个月', '去', '上海', '工作'],
          ko: '저는 다음 달에 상하이에 일하러 갈 계획입니다.',
          koTokens: ['저는', '다음 달에', '상하이에', '일하러 갈', '계획입니다'],
          blank: {
            before: '我',
            after: '下个月去上海工作。',
            answer: '打算',
            answerReading: 'dǎsuàn',
            distractors: [
              { text: '参加', reading: 'cānjiā' },
              { text: '重要', reading: 'zhòngyào' },
              { text: '机会', reading: 'jīhuì' }
            ],
            hint: '~할 작정이다 / 계획하다'
          },
          grammarTag: '打算 + 동사'
        },
        {
          id: 'zh-u7-s5',
          target: '她决定参加这次比赛。',
          reading: 'Tā juédìng cānjiā zhè cì bǐsài.',
          romaji: 'ta jueding canjia zhe ci bisai',
          tokens: ['她', '决定', '参加', '这次', '比赛'],
          ko: '그녀는 이번 대회에 참가하기로 결정했어요.',
          koTokens: ['그녀는', '이번', '대회에', '참가하기로', '결정했어요'],
          blank: {
            before: '她决定',
            after: '这次比赛。',
            answer: '参加',
            answerReading: 'cānjiā',
            distractors: [
              { text: '决定', reading: 'juédìng' },
              { text: '打算', reading: 'dǎsuàn' },
              { text: '计划', reading: 'jìhuà' }
            ],
            hint: '행사나 대회에 참가하다'
          },
          grammarTag: '决定 + 동사'
        },
        {
          id: 'zh-u7-s6',
          target: '这是一次很重要的机会。',
          reading: 'Zhè shì yí cì hěn zhòngyào de jīhuì.',
          romaji: 'zhe shi yi ci hen zhongyao de jihui',
          tokens: ['这', '是', '一次', '很', '重要', '的', '机会'],
          ko: '이것은 매우 중요한 기회입니다.',
          koTokens: ['이것은', '매우', '중요한', '기회', '입니다'],
          blank: {
            before: '这是一次很',
            after: '的机会。',
            answer: '重要',
            answerReading: 'zhòngyào',
            distractors: [
              { text: '打算', reading: 'dǎsuàn' },
              { text: '所以', reading: 'suǒyǐ' },
              { text: '参加', reading: 'cānjiā' }
            ],
            hint: '중요하다'
          },
          grammarTag: '형용사 수식 的'
        },
        {
          id: 'zh-u7-s7',
          target: '你有什么周末计划吗？',
          reading: 'Nǐ yǒu shénme zhōumò jìhuà ma?',
          romaji: 'ni you shenme zhoumo jihua ma',
          tokens: ['你', '有', '什么', '周末', '计划', '吗'],
          ko: '주말 계획이 있나요?',
          koTokens: ['주말', '계획이', '있나요'],
          blank: {
            before: '你有什么周末',
            after: '吗？',
            answer: '计划',
            answerReading: 'jìhuà',
            distractors: [
              { text: '因为', reading: 'yīnwèi' },
              { text: '虽然', reading: 'suīrán' },
              { text: '但是', reading: 'dànshì' }
            ],
            hint: '계획'
          },
          grammarTag: '명사 计划'
        },
        {
          id: 'zh-u7-s8',
          target: '如果有机会，我也想去北京学习。',
          reading: 'Rúguǒ yǒu jīhuì, wǒ yě xiǎng qù Běijīng xuéxí.',
          romaji: 'ruguo you jihui wo ye xiang qu beijing xuexi',
          tokens: ['如果', '有', '机会', '我', '也', '想去', '北京学习'],
          ko: '기회가 있다면 저도 베이징에 공부하러 가고 싶어요.',
          koTokens: ['기회가 있다면', '저도', '베이징에', '공부하러 가고 싶어요'],
          blank: {
            before: '如果有',
            after: '，我也想去北京学习。',
            answer: '机会',
            answerReading: 'jīhuì',
            distractors: [
              { text: '打算', reading: 'dǎsuàn' },
              { text: '重要', reading: 'zhòngyào' },
              { text: '所以', reading: 'suǒyǐ' }
            ],
            hint: '기회'
          },
          grammarTag: '如果~'
        }
      ]
    },

    // ======================== HSK 3 : UNIT 8 ========================
    {
      id: 'zh-u8',
      sectionId: 's3',
      number: 8,
      title: '把·被 구문과 결과보어',
      subtitle: '대상을 처치하는 把 문장과 피동 被, 동작의 결과를 표현해요',
      icon: '🧩',
      color: '#8C4A27',
      darkColor: '#5A202B',
      guidebook: {
        summary: '把(bǎ) 구문은 목적어를 동사 앞으로 끌어와 "그 목적어를 어떻게 처리했는지"를 강조합니다. 반드시 동사 뒤에 결과나 방향 등 보어가 붙어야 합니다.',
        cultureNote: {
          title: '사물을 어떻게 "처리"했는지 중시하는 사고방식',
          body: '"문을 닫아라"를 한국어는 목적어+동사로 말하지만, 중국어는 "把门关上(문을 닫아 둔 상태로 처리해라)"처럼 대상에 가해진 결과 변화를 분명히 밝히는 把 구문과 결과보어를 일상적으로 즐겨 씁니다.'
        },
        grammarPoints: [
          {
            pattern: '주어 + 把 + 목적어 + 동사 + 결과보어/了',
            reading: 'bǎ',
            meaning: '~을(를) 어떻게 ~하다',
            explanation: '단순히 "책을 놓는다"가 아니라 "책을 책상 위에 올려놓았다"처럼 대상의 상태 변화·위치 이동을 말할 때 씁니다.',
            examples: [
              { target: '请把书放在桌子上。', reading: 'Qǐng bǎ shū fàng zài zhuōzi shàng.', ko: '책을 책상 위에 놓아 주세요.' },
              { target: '我把作业做完了。', reading: 'Wǒ bǎ zuòyè zuòwán le.', ko: '저는 숙제를 다 끝냈어요.' }
            ]
          },
          {
            pattern: '주어 + 被 + 행위자 + 동사 + 기타',
            reading: 'bèi',
            meaning: '~에게 ~당하다 (피동문)',
            explanation: '주어가 어떤 동작을 당했을 때 사용합니다.',
            examples: [
              { target: '我的手机被弟弟拿走了。', reading: 'Wǒ de shǒujī bèi dìdi názǒu le.', ko: '제 휴대폰을 남동생이 가져가 버렸어요.' }
            ]
          }
        ]
      },
      vocab: [
        { id: 'zh-u8-v1', text: '把', reading: 'bǎ', romaji: 'ba', ko: '~을/를 (처치문 개사)', pos: '개사' },
        { id: 'zh-u8-v2', text: '被', reading: 'bèi', romaji: 'bei', ko: '~에게 ~당하다 (피동)', pos: '개사' },
        { id: 'zh-u8-v3', text: '放', reading: 'fàng', romaji: 'fang', ko: '놓다 / 두다', pos: '동사' },
        { id: 'zh-u8-v4', text: '忘记', reading: 'wàngjì', romaji: 'wangji', ko: '잊어버리다', pos: '동사' },
        { id: 'zh-u8-v5', text: '懂', reading: 'dǒng', romaji: 'dong', ko: '이해하다 / 알다', pos: '동사' },
        { id: 'zh-u8-v6', text: '清楚', reading: 'qīngchu', romaji: 'qingchu', ko: '분명하다 / 똑똑히', pos: '형용사' },
        { id: 'zh-u8-v7', text: '完', reading: 'wán', romaji: 'wan', ko: '끝나다 / 다 ~하다', pos: '동사' },
        { id: 'zh-u8-v8', text: '干净', reading: 'gānjìng', romaji: 'ganjing', ko: '깨끗하다', pos: '형용사' },
        { id: 'zh-u8-v9', text: '拿', reading: 'ná', romaji: 'na', ko: '들다 / 가져가다', pos: '동사' },
        { id: 'zh-u8-v10', text: '坏', reading: 'huài', romaji: 'huai', ko: '고장 나다 / 나쁘다', pos: '형용사' },
        { id: 'zh-u8-v11', text: '解决', reading: 'jiějué', romaji: 'jiejue', ko: '해결하다', pos: '동사' },
        { id: 'zh-u8-v12', text: '刚才', reading: 'gāngcái', romaji: 'gangcai', ko: '방금 / 아까', pos: '명사' }
      ],
      sentences: [
        {
          id: 'zh-u8-s1',
          target: '请把你的书放在桌子上。',
          reading: 'Qǐng bǎ nǐ de shū fàng zài zhuōzi shàng.',
          romaji: 'qing ba ni de shu fang zai zhuozi shang',
          tokens: ['请', '把', '你的书', '放', '在', '桌子上'],
          ko: '당신의 책을 책상 위에 놓아 주세요.',
          koTokens: ['당신의 책을', '책상 위에', '놓아 주세요'],
          blank: {
            before: '请',
            after: '你的书放在桌子上。',
            answer: '把',
            answerReading: 'bǎ',
            distractors: [
              { text: '被', reading: 'bèi' },
              { text: '比', reading: 'bǐ' },
              { text: '离', reading: 'lí' }
            ],
            hint: '목적어를 동사 앞으로 끌어오는 처치문'
          },
          grammarTag: '把 구문'
        },
        {
          id: 'zh-u8-s2',
          target: '我的杯子被小猫弄坏了。',
          reading: 'Wǒ de bēizi bèi xiǎo māo nònghuài le.',
          romaji: 'wo de beizi bei xiao mao nonghuai le',
          tokens: ['我的', '杯子', '被', '小猫', '弄坏', '了'],
          ko: '제 컵이 아기 고양이 때문에 망가졌어요.',
          koTokens: ['제 컵이', '아기 고양이 때문에', '망가졌어요'],
          blank: {
            before: '我的杯子',
            after: '小猫弄坏了。',
            answer: '被',
            answerReading: 'bèi',
            distractors: [
              { text: '把', reading: 'bǎ' },
              { text: '在', reading: 'zài' },
              { text: '是', reading: 'shì' }
            ],
            hint: '피동문 (~에게 ~당하다)'
          },
          grammarTag: '被 피동문'
        },
        {
          id: 'zh-u8-s3',
          target: '我把今天的作业做完了。',
          reading: 'Wǒ bǎ jīntiān de zuòyè zuòwán le.',
          romaji: 'wo ba jintian de zuoye zuowan le',
          tokens: ['我', '把', '今天的', '作业', '做完', '了'],
          ko: '저는 오늘 숙제를 다 끝냈어요.',
          koTokens: ['저는', '오늘', '숙제를', '다 끝냈어요'],
          blank: {
            before: '我把今天的作业做',
            after: '了。',
            answer: '完',
            answerReading: 'wán',
            distractors: [
              { text: '坏', reading: 'huài' },
              { text: '放', reading: 'fàng' },
              { text: '拿', reading: 'ná' }
            ],
            hint: '동작이 완료됨을 나타내는 결과보어 (끝나다)'
          },
          grammarTag: '결과보어 完'
        },
        {
          id: 'zh-u8-s4',
          target: '老师讲得很清楚，我听懂了。',
          reading: 'Lǎoshī jiǎng de hěn qīngchu, wǒ tīngdǒng le.',
          romaji: 'laoshi jiang de hen qingchu wo tingdong le',
          tokens: ['老师', '讲得', '很清楚', '我', '听懂', '了'],
          ko: '선생님이 아주 명쾌하게 설명하셔서 알아들었어요.',
          koTokens: ['선생님이', '아주 명쾌하게 설명하셔서', '알아들었어요'],
          blank: {
            before: '老师讲得很清楚，我听',
            after: '了。',
            answer: '懂',
            answerReading: 'dǒng',
            distractors: [
              { text: '完', reading: 'wán' },
              { text: '坏', reading: 'huài' },
              { text: '放', reading: 'fàng' }
            ],
            hint: '듣고 이해하다 (결과보어)'
          },
          grammarTag: '결과보어 懂'
        },
        {
          id: 'zh-u8-s5',
          target: '我刚才把房间打扫干净了。',
          reading: 'Wǒ gāngcái bǎ fángjiān dǎsǎo gānjìng le.',
          romaji: 'wo gangcai ba fangjian dasao ganjing le',
          tokens: ['我', '刚才', '把', '房间', '打扫', '干净', '了'],
          ko: '저는 방금 방을 깨끗하게 청소했어요.',
          koTokens: ['저는', '방금', '방을', '깨끗하게', '청소했어요'],
          blank: {
            before: '我刚才把房间打扫',
            after: '了。',
            answer: '干净',
            answerReading: 'gānjìng',
            distractors: [
              { text: '清楚', reading: 'qīngchu' },
              { text: '忘记', reading: 'wàngjì' },
              { text: '解决', reading: 'jiějué' }
            ],
            hint: '깨끗하다'
          },
          grammarTag: '把 + 결과보어 干净'
        },
        {
          id: 'zh-u8-s6',
          target: '对不起，我忘记拿护照了。',
          reading: 'Duìbuqǐ, wǒ wàngjì ná hùzhào le.',
          romaji: 'duibuqi wo wangji na huzhao le',
          tokens: ['对不起', '我', '忘记', '拿', '护照', '了'],
          ko: '죄송해요, 여권 챙기는 걸 깜빡했어요.',
          koTokens: ['죄송해요', '여권', '챙기는 걸', '깜빡했어요'],
          blank: {
            before: '对不起，我',
            after: '拿护照了。',
            answer: '忘记',
            answerReading: 'wàngjì',
            distractors: [
              { text: '解决', reading: 'jiějué' },
              { text: '清楚', reading: 'qīngchu' },
              { text: '刚才', reading: 'gāngcái' }
            ],
            hint: '잊어버리다'
          },
          grammarTag: '동사 忘记'
        },
        {
          id: 'zh-u8-s7',
          target: '这个问题已经解决了。',
          reading: 'Zhège wèntí yǐjīng jiějué le.',
          romaji: 'zhege wenti yijing jiejue le',
          tokens: ['这个', '问题', '已经', '解决', '了'],
          ko: '이 문제는 이미 해결되었습니다.',
          koTokens: ['이 문제는', '이미', '해결', '되었습니다'],
          blank: {
            before: '这个问题已经',
            after: '了。',
            answer: '解决',
            answerReading: 'jiějué',
            distractors: [
              { text: '忘记', reading: 'wàngjì' },
              { text: '干净', reading: 'gānjìng' },
              { text: '刚才', reading: 'gāngcái' }
            ],
            hint: '문제를 해결하다'
          },
          grammarTag: '동사 解决'
        },
        {
          id: 'zh-u8-s8',
          target: '刚才谁把我的雨伞拿走了？',
          reading: 'Gāngcái shéi bǎ wǒ de yǔsǎn názǒu le?',
          romaji: 'gangcai shei ba wo de yusan nazou le',
          tokens: ['刚才', '谁', '把', '我的', '雨伞', '拿走', '了'],
          ko: '방금 누가 제 우산을 가져갔나요?',
          koTokens: ['방금', '누가', '제 우산을', '가져갔나요'],
          blank: {
            before: '',
            after: '谁把我的雨伞拿走了？',
            answer: '刚才',
            answerReading: 'gāngcái',
            distractors: [
              { text: '清楚', reading: 'qīngchu' },
              { text: '干净', reading: 'gānjìng' },
              { text: '忘记', reading: 'wàngjì' }
            ],
            hint: '방금 / 조금 전'
          },
          grammarTag: '시간 명사 刚才'
        }
      ]
    },

    // ======================== HSK 3 : UNIT 9 ========================
    {
      id: 'zh-u9',
      sectionId: 's3',
      number: 9,
      title: '직장·여행·감정',
      subtitle: '감정 표현, 여행 준비, 문화와 습관을 자연스럽게 이야기해요',
      icon: '✈️',
      color: '#8C4A27',
      darkColor: '#5A202B',
      guidebook: {
        summary: 'HSK 3급 마무리 단계에서는 对(duì: ~에 대해)를 활용한 감정·태도 표현과 여행·생활 어휘를 결합해 긴 문장을 구사합니다.',
        cultureNote: {
          title: '체면(面子 miànzi)과 겸손한 칭찬 화법',
          body: '중국 직장이나 모임에서는 공개적으로 상대를 비판하기보다 부드럽게 돌려서 의견을 전하는 배려가 중요합니다. 칭찬을 들었을 때도 예전에는 "哪里哪里(별말씀을요)"로 사양했지만, 요즘 젊은 세대는 "谢谢！"로 담백하게 화답하는 경우도 많습니다.'
        },
        grammarPoints: [
          {
            pattern: '对 + 대상 + 满意 / 感兴趣 / 有影响',
            reading: 'duì ...',
            meaning: '~에 대해 만족하다 / 관심이 있다 / 영향이 있다',
            explanation: '전치사 对(duì)를 사용해 태도나 감정의 대상을 명확히 밝힙니다.',
            examples: [
              { target: '我对这里很满意。', reading: 'Wǒ duì zhèlǐ hěn mǎnyì.', ko: '저는 이곳이 매우 만족스러워요.' },
              { target: '我对中国文化很感兴趣。', reading: 'Wǒ duì Zhōngguó wénhuà hěn gǎn xìngqù.', ko: '저는 중국 문화에 관심이 많아요.' }
            ]
          },
          {
            pattern: '越来越 + 형용사/심리동사',
            reading: 'yuèláiyuè',
            meaning: '갈수록 더 ~하다',
            explanation: '시간이 지나면서 상태가 심화됨을 나타냅니다.',
            examples: [
              { target: '这里的环境越来越好了。', reading: 'Zhèlǐ de huánjìng yuèláiyuè hǎo le.', ko: '이곳의 환경이 점점 더 좋아지고 있어요.' }
            ]
          }
        ]
      },
      vocab: [
        { id: 'zh-u9-v1', text: '关心', reading: 'guānxīn', romaji: 'guanxin', ko: '관심을 갖다 / 마음 쓰다', pos: '동사' },
        { id: 'zh-u9-v2', text: '担心', reading: 'dānxīn', romaji: 'danxin', ko: '걱정하다', pos: '동사' },
        { id: 'zh-u9-v3', text: '影响', reading: 'yǐngxiǎng', romaji: 'yingxiang', ko: '영향 / 영향을 주다', pos: '명사/동사' },
        { id: 'zh-u9-v4', text: '习惯', reading: 'xíguàn', romaji: 'xiguan', ko: '습관 / 익숙해지다', pos: '명사/동사' },
        { id: 'zh-u9-v5', text: '护照', reading: 'hùzhào', romaji: 'huzhao', ko: '여권', pos: '명사' },
        { id: 'zh-u9-v6', text: '行李箱', reading: 'xínglixiāng', romaji: 'xinglixiang', ko: '여행 가방 (캐리어)', pos: '명사' },
        { id: 'zh-u9-v7', text: '文化', reading: 'wénhuà', romaji: 'wenhua', ko: '문화', pos: '명사' },
        { id: 'zh-u9-v8', text: '环境', reading: 'huánjìng', romaji: 'huanjing', ko: '환경', pos: '명사' },
        { id: 'zh-u9-v9', text: '满意', reading: 'mǎnyì', romaji: 'manyi', ko: '만족하다', pos: '동사' },
        { id: 'zh-u9-v10', text: '相信', reading: 'xiāngxìn', romaji: 'xiangxin', ko: '믿다 / 신뢰하다', pos: '동사' },
        { id: 'zh-u9-v11', text: '认真', reading: 'rènzhēn', romaji: 'renzhen', ko: '진지하다 / 성실하다', pos: '형용사' },
        { id: 'zh-u9-v12', text: '锻炼', reading: 'duànliàn', romaji: 'duanlian', ko: '단련하다 / 운동하다', pos: '동사' }
      ],
      sentences: [
        {
          id: 'zh-u9-s1',
          target: '别担心，我相信你一定能做好。',
          reading: 'Bié dānxīn, wǒ xiāngxìn nǐ yídìng néng zuòhǎo.',
          romaji: 'bie danxin wo xiangxin ni yiding neng zuohao',
          tokens: ['别', '担心', '我', '相信', '你', '一定', '能做好'],
          ko: '걱정하지 마세요, 저는 당신이 꼭 잘 해낼 거라고 믿어요.',
          koTokens: ['걱정하지 마세요', '저는', '당신이', '꼭 잘 해낼 거라고', '믿어요'],
          blank: {
            before: '别',
            after: '，我相信你一定能做好。',
            answer: '担心',
            answerReading: 'dānxīn',
            distractors: [
              { text: '满意', reading: 'mǎnyì' },
              { text: '文化', reading: 'wénhuà' },
              { text: '护照', reading: 'hùzhào' }
            ],
            hint: '걱정하다'
          },
          grammarTag: '别 + 동사 (금지)'
        },
        {
          id: 'zh-u9-s2',
          target: '妈妈很关心我的健康。',
          reading: 'Māma hěn guānxīn wǒ de jiànkāng.',
          romaji: 'mama hen guanxin wo de jiankang',
          tokens: ['妈妈', '很', '关心', '我的', '健康'],
          ko: '엄마는 제 건강에 관심이 많으세요.',
          koTokens: ['엄마는', '제', '건강에', '관심이 많으세요'],
          blank: {
            before: '妈妈很',
            after: '我的健康。',
            answer: '关心',
            answerReading: 'guānxīn',
            distractors: [
              { text: '习惯', reading: 'xíguàn' },
              { text: '环境', reading: 'huánjìng' },
              { text: '行李箱', reading: 'xínglixiāng' }
            ],
            hint: '마음을 쓰다 / 관심을 가지다'
          },
          grammarTag: '关心 + 목적어'
        },
        {
          id: 'zh-u9-s3',
          target: '我已经习惯这里的环境了。',
          reading: 'Wǒ yǐjīng xíguàn zhèlǐ de huánjìng le.',
          romaji: 'wo yijing xiguan zheli de huanjing le',
          tokens: ['我', '已经', '习惯', '这里的', '环境', '了'],
          ko: '저는 이미 이곳 환경에 익숙해졌어요.',
          koTokens: ['저는', '이미', '이곳', '환경에', '익숙해졌어요'],
          blank: {
            before: '我已经',
            after: '这里的环境了。',
            answer: '习惯',
            answerReading: 'xíguàn',
            distractors: [
              { text: '锻炼', reading: 'duànliàn' },
              { text: '影响', reading: 'yǐngxiǎng' },
              { text: '护照', reading: 'hùzhào' }
            ],
            hint: '익숙해지다'
          },
          grammarTag: '习惯 + 명사'
        },
        {
          id: 'zh-u9-s4',
          target: '请把护照放进行李箱里。',
          reading: 'Qǐng bǎ hùzhào fàng jìn xínglixiāng lǐ.',
          romaji: 'qing ba huzhao fang jin xinglixiang li',
          tokens: ['请', '把', '护照', '放进', '行李箱', '里'],
          ko: '여권을 캐리어 안에 넣어 주세요.',
          koTokens: ['여권을', '캐리어', '안에', '넣어 주세요'],
          blank: {
            before: '请把',
            after: '放进行李箱里。',
            answer: '护照',
            answerReading: 'hùzhào',
            distractors: [
              { text: '文化', reading: 'wénhuà' },
              { text: '环境', reading: 'huánjìng' },
              { text: '习惯', reading: 'xíguàn' }
            ],
            hint: '해외여행 필수품 (여권)'
          },
          grammarTag: '把 + 방향보어'
        },
        {
          id: 'zh-u9-s5',
          target: '我对这次的旅行非常满意。',
          reading: 'Wǒ duì zhè cì de lǚxíng fēicháng mǎnyì.',
          romaji: 'wo dui zhe ci de lvxing feichang manyi',
          tokens: ['我', '对', '这次的', '旅行', '非常', '满意'],
          ko: '저는 이번 여행에 대단히 만족합니다.',
          koTokens: ['저는', '이번', '여행에', '대단히', '만족합니다'],
          blank: {
            before: '我对这次的旅行非常',
            after: '。',
            answer: '满意',
            answerReading: 'mǎnyì',
            distractors: [
              { text: '担心', reading: 'dānxīn' },
              { text: '认真', reading: 'rènzhēn' },
              { text: '锻炼', reading: 'duànliàn' }
            ],
            hint: '만족하다'
          },
          grammarTag: '对 ~ 满意'
        },
        {
          id: 'zh-u9-s6',
          target: '他工作非常认真，大家都喜欢他。',
          reading: 'Tā gōngzuò fēicháng rènzhēn, dàjiā dōu xǐhuan tā.',
          romaji: 'ta gongzuo feichang renzhen dajia dou xihuan ta',
          tokens: ['他', '工作', '非常', '认真', '大家', '都', '喜欢他'],
          ko: '그는 일을 매우 성실히 해서 모두가 그를 좋아해요.',
          koTokens: ['그는', '일을', '매우 성실히 해서', '모두가', '그를 좋아해요'],
          blank: {
            before: '他工作非常',
            after: '，大家都喜欢他。',
            answer: '认真',
            answerReading: 'rènzhēn',
            distractors: [
              { text: '环境', reading: 'huánjìng' },
              { text: '护照', reading: 'hùzhào' },
              { text: '担心', reading: 'dānxīn' }
            ],
            hint: '성실하다 / 진지하다'
          },
          grammarTag: '형용사 认真'
        },
        {
          id: 'zh-u9-s7',
          target: '我每天早上都去公园锻炼身体。',
          reading: 'Wǒ měitiān zǎoshang dōu qù gōngyuán duànliàn shēntǐ.',
          romaji: 'wo meitian zaoshang dou qu gongyuan duanlian shenti',
          tokens: ['我', '每天早上', '都', '去', '公园', '锻炼身体'],
          ko: '저는 매일 아침 공원에 운동하러 갑니다.',
          koTokens: ['저는', '매일 아침', '공원에', '운동하러', '갑니다'],
          blank: {
            before: '我每天早上都去公园',
            after: '身体。',
            answer: '锻炼',
            answerReading: 'duànliàn',
            distractors: [
              { text: '相信', reading: 'xiāngxìn' },
              { text: '关心', reading: 'guānxīn' },
              { text: '影响', reading: 'yǐngxiǎng' }
            ],
            hint: '몸을 단련하다 / 운동하다'
          },
          grammarTag: '锻炼身体'
        },
        {
          id: 'zh-u9-s8',
          target: '天气的变化对心情有很大影响。',
          reading: 'Tiānqì de biànhuà duì xīnqíng yǒu hěn dà yǐngxiǎng.',
          romaji: 'tianqi de bianhua dui xinqing you hen da yingxiang',
          tokens: ['天气的', '变化', '对', '心情', '有', '很大', '影响'],
          ko: '날씨 변화는 기분에 큰 영향을 줍니다.',
          koTokens: ['날씨', '변화는', '기분에', '큰', '영향을 줍니다'],
          blank: {
            before: '天气的变化对心情有很大',
            after: '。',
            answer: '影响',
            answerReading: 'yǐngxiǎng',
            distractors: [
              { text: '文化', reading: 'wénhuà' },
              { text: '护照', reading: 'hùzhào' },
              { text: '行李箱', reading: 'xínglixiāng' }
            ],
            hint: '영향'
          },
          grammarTag: '对 ~ 有影响'
        }
      ]
    }
  ]
};
