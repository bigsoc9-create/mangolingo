window.LingoApp = window.LingoApp || {};

// 중국어 양사(量词 13종) & 일본어 조수사 음변화표(助数詞 9종)
window.LingoApp.COUNTERS = {
  zh: [
    {
      id: 'zh-cnt-ge',
      counter: '个',
      reading: 'gè (경성 ge)',
      usage: '사람 · 일반 사물 · 추상 명사',
      nounHint: '一个人, 三个苹果, 一个问题',
      examples: [
        { target: '一个人', reading: 'yí gè rén', ko: '사람 1명 (yī → yí 변조)' },
        { target: '三个苹果', reading: 'sān gè píngguǒ', ko: '사과 3개' }
      ],
      tip: '적절한 전용 양사가 떠오르지 않을 때 가장 넓게 쓰는 만능 양사입니다.'
    },
    {
      id: 'zh-cnt-ben',
      counter: '本',
      reading: 'běn',
      usage: '책 · 노트 · 사전 (제본된 물건)',
      nounHint: '一本书, 两本词典, 三本本子',
      examples: [
        { target: '两本书', reading: 'liǎng běn shū', ko: '책 2권' },
        { target: '一本词典', reading: 'yì běn cídiǎn', ko: '사전 1권 (yī → yì)' }
      ],
      tip: '묶여서 제본된 인쇄물(书, 词典, 杂志, 笔记本)에 반드시 本을 씁니다.'
    },
    {
      id: 'zh-cnt-bei',
      counter: '杯',
      reading: 'bēi',
      usage: '컵·잔에 담긴 음료',
      nounHint: '一杯茶, 两杯咖啡, 一杯牛奶',
      examples: [
        { target: '一杯热茶', reading: 'yì bēi rè chá', ko: '따뜻한 차 1잔' },
        { target: '两杯冰咖啡', reading: 'liǎng bēi bīng kāfēi', ko: '아이스 커피 2잔' }
      ],
      tip: '잔(杯) 자체를 용기로 삼아 물, 차, 커피, 맥주, 우유를 셀 때 씁니다.'
    },
    {
      id: 'zh-cnt-zhang',
      counter: '张',
      reading: 'zhāng',
      usage: '종이 · 표 · 카드 · 책상 · 침대 (평평한 면)',
      nounHint: '一张票, 一张桌子, 一张床, 一张照片',
      examples: [
        { target: '两张电影票', reading: 'liǎng zhāng diànyǐngpiào', ko: '영화 표 2장' },
        { target: '一张照片', reading: 'yì zhāng zhàopiàn', ko: '사진 1장' }
      ],
      tip: '종이처럼 얇은 것뿐 아니라 넓은 판이 있는 책상(桌子)·침대(床)에도 张을 씁니다!'
    },
    {
      id: 'zh-cnt-zhi',
      counter: '只',
      reading: 'zhī',
      usage: '작은 동물 · 새 · 짝 중 한쪽 (눈/손/신발 한 짝)',
      nounHint: '一只猫, 一只狗, 一只鸟, 一只鞋',
      examples: [
        { target: '一只小猫', reading: 'yì zhī xiǎo māo', ko: '아기 고양이 1마리' },
        { target: '两只狗', reading: 'liǎng zhī gǒu', ko: '강아지 2마리' }
      ],
      tip: '고양이·강아지·새 등 소형 동물과 눈·귀·신발 한 짝을 셀 때 사용합니다.'
    },
    {
      id: 'zh-cnt-tiao',
      counter: '条',
      reading: 'tiáo',
      usage: '길고 가는 것 (바지 · 강 · 길 · 물고기 · 소식)',
      nounHint: '一条裤子, 一条鱼, 一条路, 一条短信',
      examples: [
        { target: '一条黑裤子', reading: 'yì tiáo hēi kùzi', ko: '검정 바지 1벌' },
        { target: '一条鱼', reading: 'yì tiáo yú', ko: '물고기 1마리' }
      ],
      tip: '길쭉한 모양(바지·치마·강·도로·물고기·문자 메시지)에 두루 씁니다.'
    },
    {
      id: 'zh-cnt-jian',
      counter: '件',
      reading: 'jiàn',
      usage: '상의(옷) · 일(사건) · 선물 · 수하물',
      nounHint: '一件衣服, 一件衬衫, 一件事, 一件行李',
      examples: [
        { target: '这件白衬衫', reading: 'zhè jiàn bái chènshān', ko: '이 하얀 셔츠' },
        { target: '一件重要的事', reading: 'yí jiàn zhòngyào de shì', ko: '중요한 일 1건' }
      ],
      tip: '상의(衣服, 衬衫)에는 件, 하의(裤子)에는 条! 일/사건(事)도 件을 씁니다.'
    },
    {
      id: 'zh-cnt-liang',
      counter: '辆',
      reading: 'liàng',
      usage: '바퀴 달린 탈것 (자동차 · 버스 · 자전거)',
      nounHint: '一辆汽车, 一辆出租车, 两辆自行车',
      examples: [
        { target: '一辆出租车', reading: 'yí liàng chūzūchē', ko: '택시 1대' },
        { target: '三辆自行车', reading: 'sān liàng zìxíngchē', ko: '자전거 3대' }
      ],
      tip: '바퀴가 있어 땅 위로 달리는 차량에 씁니다. (비행기·배에는 쓰지 않음)'
    },
    {
      id: 'zh-cnt-wei',
      counter: '位',
      reading: 'wèi',
      usage: '사람에 대한 높임 (~분)',
      nounHint: '一位老师, 两位客人, 各位朋友',
      examples: [
        { target: '一位老师', reading: 'yí wèi lǎoshī', ko: '선생님 한 분' },
        { target: '请问几位？', reading: 'Qǐngwèn jǐ wèi?', ko: '몇 분이신가요? (식당)' }
      ],
      tip: '个 대신 선생님, 손님, 의사, 어른을 높여 부를 때 쓰는 정중한 양사입니다.'
    },
    {
      id: 'zh-cnt-shuang',
      counter: '双',
      reading: 'shuāng',
      usage: '쌍을 이루는 물건 1켤레 (신발 · 양말 · 젓가락 · 눈)',
      nounHint: '一双鞋, 一双袜子, 一双筷子, 一双手',
      examples: [
        { target: '一双鞋', reading: 'yì shuāng xié', ko: '신발 1켤레' },
        { target: '一双筷子', reading: 'yì shuāng kuàizi', ko: '젓가락 1벌' }
      ],
      tip: '신발, 양말, 젓가락, 장갑처럼 반드시 두 개가 한 짝인 것을 셀 때 씁니다.'
    },
    {
      id: 'zh-cnt-kuai',
      counter: '块',
      reading: 'kuài',
      usage: '덩어리 · 조각 (케이크·비누·손목시계) · 돈 단위(元)',
      nounHint: '一块蛋糕, 一块手表, 十块钱',
      examples: [
        { target: '一块蛋糕', reading: 'yí kuài dàngāo', ko: '케이크 1조각' },
        { target: '三十块钱', reading: 'sānshí kuài qián', ko: '30위안 (회화체)' }
      ],
      tip: '회화에서 화폐 단위 "위안(元)"은 거의 块로 말합니다. 손목시계(手表)도 块!'
    },
    {
      id: 'zh-cnt-ping',
      counter: '瓶',
      reading: 'píng',
      usage: '병에 담긴 액체 (생수 · 맥주 · 콜라 · 와인)',
      nounHint: '一瓶水, 两瓶啤酒, 一瓶可乐',
      examples: [
        { target: '一瓶矿泉水', reading: 'yì píng kuàngquánshuǐ', ko: '생수 1병' },
        { target: '两瓶啤酒', reading: 'liǎng píng píjiǔ', ko: '맥주 2병' }
      ],
      tip: '잔은 杯, 뚜껑 있는 병은 瓶으로 구분해 주문합니다.'
    },
    {
      id: 'zh-cnt-jia',
      counter: '家',
      reading: 'jiā',
      usage: '가정 · 식당 · 회사 · 은행 · 병원 (기관·점포)',
      nounHint: '一家饭馆, 一家公司, 一家医院',
      examples: [
        { target: '这家饭馆', reading: 'zhè jiā fànguǎn', ko: '이 식당' },
        { target: '一家大公司', reading: 'yì jiā dà gōngsī', ko: '큰 회사 1곳' }
      ],
      tip: '상점, 식당, 회사, 은행, 병원 같은 사업체·기관을 셀 때 쓰는 양사입니다.'
    }
  ],
  ja: [
    {
      id: 'ja-cnt-tsu',
      counter: 'つ',
      reading: 'ひとつ〜とお (고유어 수량)',
      usage: '일반 사물 · 나이(1~9세) · 식당 주문 (1~10)',
      tip: '1~10까지는 고유어 수사로 불규칙하게 바뀌므로 통째로 외우는 것이 가장 중요합니다! 11부터는 한자어 숫자를 씁니다.',
      table: [
        { n: 1, text: '一つ', reading: 'ひとつ', irregular: true },
        { n: 2, text: '二つ', reading: 'ふたつ', irregular: true },
        { n: 3, text: '三つ', reading: 'みっつ', irregular: true },
        { n: 4, text: '四つ', reading: 'よっつ', irregular: true },
        { n: 5, text: '五つ', reading: 'いつつ', irregular: true },
        { n: 6, text: '六つ', reading: 'むっつ', irregular: true },
        { n: 7, text: '七つ', reading: 'ななつ', irregular: true },
        { n: 8, text: '八つ', reading: 'やっつ', irregular: true },
        { n: 9, text: '九つ', reading: 'ここのつ', irregular: true },
        { n: 10, text: '十', reading: 'とお', irregular: true }
      ]
    },
    {
      id: 'ja-cnt-nin',
      counter: '人',
      reading: '〜にん (1·2명만 고유어)',
      usage: '사람 인원 수 (~명)',
      tip: '1명(ひとり), 2명(ふたり), 4명(よにん — しにん X)은 예외입니다!',
      table: [
        { n: 1, text: '一人', reading: 'ひとり', irregular: true },
        { n: 2, text: '二人', reading: 'ふたり', irregular: true },
        { n: 3, text: '三人', reading: 'さんにん', irregular: false },
        { n: 4, text: '四人', reading: 'よにん', irregular: true },
        { n: 5, text: '五人', reading: 'ごにん', irregular: false },
        { n: 6, text: '六人', reading: 'ろくにん', irregular: false },
        { n: 7, text: '七人', reading: 'しちにん／ななにん', irregular: false },
        { n: 8, text: '八人', reading: 'はちにん', irregular: false },
        { n: 9, text: '九人', reading: 'きゅうにん', irregular: false },
        { n: 10, text: '十人', reading: 'じゅうにん', irregular: false }
      ]
    },
    {
      id: 'ja-cnt-hon',
      counter: '本',
      reading: '〜ほん / ぼん / ぽん',
      usage: '가늘고 긴 것 (연필 · 우산 · 병 · 바지 · 바나나 · 영화 편수)',
      tip: 'h→p/b 음변화의 교과서! 1·6·8·10은 ぽん(촉음+반탁음), 3과 何(なん)은 ぼん(탁음)입니다.',
      table: [
        { n: 1, text: '一本', reading: 'いっぽん', irregular: true },
        { n: 2, text: '二本', reading: 'にほん', irregular: false },
        { n: 3, text: '三本', reading: 'さんぼん', irregular: true },
        { n: 4, text: '四本', reading: 'よんほん', irregular: false },
        { n: 5, text: '五本', reading: 'ごほん', irregular: false },
        { n: 6, text: '六本', reading: 'ろっぽん', irregular: true },
        { n: 7, text: '七本', reading: 'ななほん', irregular: false },
        { n: 8, text: '八本', reading: 'はっぽん', irregular: true },
        { n: 9, text: '九本', reading: 'きゅうほん', irregular: false },
        { n: 10, text: '十本', reading: 'じゅっぽん', irregular: true }
      ]
    },
    {
      id: 'ja-cnt-hiki',
      counter: '匹',
      reading: '〜ひき / びき / ぴき',
      usage: '작은 동물 · 물고기 · 곤충 (~마리)',
      tip: '本과 똑같이 h→p/b 규칙 적용! 1·6·8·10은 ぴき, 3과 何은 びき입니다.',
      table: [
        { n: 1, text: '一匹', reading: 'いっぴき', irregular: true },
        { n: 2, text: '二匹', reading: 'にひき', irregular: false },
        { n: 3, text: '三匹', reading: 'さんびき', irregular: true },
        { n: 4, text: '四匹', reading: 'よんひき', irregular: false },
        { n: 5, text: '五匹', reading: 'ごひき', irregular: false },
        { n: 6, text: '六匹', reading: 'ろっぴき', irregular: true },
        { n: 7, text: '七匹', reading: 'ななひき', irregular: false },
        { n: 8, text: '八匹', reading: 'はっぴき', irregular: true },
        { n: 9, text: '九匹', reading: 'きゅうひき', irregular: false },
        { n: 10, text: '十匹', reading: 'じゅっぴき', irregular: true }
      ]
    },
    {
      id: 'ja-cnt-hai',
      counter: '杯',
      reading: '〜はい / ばい / ぱい',
      usage: '컵 · 그릇에 담긴 음료나 음식 (커피 1잔 · 라멘 1그릇)',
      tip: '역시 h행 조수사! 1·6·8·10은 ぱい, 3과 何은 ばい로 바뀝니다.',
      table: [
        { n: 1, text: '一杯', reading: 'いっぱい', irregular: true },
        { n: 2, text: '二杯', reading: 'にはい', irregular: false },
        { n: 3, text: '三杯', reading: 'さんばい', irregular: true },
        { n: 4, text: '四杯', reading: 'よんはい', irregular: false },
        { n: 5, text: '五杯', reading: 'ごはい', irregular: false },
        { n: 6, text: '六杯', reading: 'ろっぱい', irregular: true },
        { n: 7, text: '七杯', reading: 'ななはい', irregular: false },
        { n: 8, text: '八杯', reading: 'はっぱい', irregular: true },
        { n: 9, text: '九杯', reading: 'きゅうはい', irregular: false },
        { n: 10, text: '十杯', reading: 'じゅっぱい', irregular: true }
      ]
    },
    {
      id: 'ja-cnt-ko',
      counter: '個',
      reading: '〜こ (1·6·8·10 촉음)',
      usage: '작고 둥근 사물 · 과일 · 주먹밥 등 (~개)',
      tip: 'k행 시작 조수사는 1·6·8·10에서 앞 숫자가 촉음(っ)이 됩니다. 3은 그대로 さんこ!',
      table: [
        { n: 1, text: '一個', reading: 'いっこ', irregular: true },
        { n: 2, text: '二個', reading: 'にこ', irregular: false },
        { n: 3, text: '三個', reading: 'さんこ', irregular: false },
        { n: 4, text: '四個', reading: 'よんこ', irregular: false },
        { n: 5, text: '五個', reading: 'ごこ', irregular: false },
        { n: 6, text: '六個', reading: 'ろっこ', irregular: true },
        { n: 7, text: '七個', reading: 'ななこ', irregular: false },
        { n: 8, text: '八個', reading: 'はっこ', irregular: true },
        { n: 9, text: '九個', reading: 'きゅうこ', irregular: false },
        { n: 10, text: '十個', reading: 'じゅっこ', irregular: true }
      ]
    },
    {
      id: 'ja-cnt-mai',
      counter: '枚',
      reading: '〜まい (음변화 없음)',
      usage: '얇고 평평한 것 (종이 · 티켓 · 셔츠 · 접시)',
      tip: '음변화가 전혀 없는 착한 조수사입니다! 4는 よんまい만 기억하세요.',
      table: [
        { n: 1, text: '一枚', reading: 'いちまい', irregular: false },
        { n: 2, text: '二枚', reading: 'にまい', irregular: false },
        { n: 3, text: '三枚', reading: 'さんまい', irregular: false },
        { n: 4, text: '四枚', reading: 'よんまい', irregular: false },
        { n: 5, text: '五枚', reading: 'ごまい', irregular: false },
        { n: 6, text: '六枚', reading: 'ろくまい', irregular: false },
        { n: 7, text: '七枚', reading: 'ななまい', irregular: false },
        { n: 8, text: '八枚', reading: 'はちまい', irregular: false },
        { n: 9, text: '九枚', reading: 'きゅうまい', irregular: false },
        { n: 10, text: '十枚', reading: 'じゅうまい', irregular: false }
      ]
    },
    {
      id: 'ja-cnt-dai',
      counter: '台',
      reading: '〜だい (음변화 없음)',
      usage: '기계 · 전자제품 · 탈것 (차 · 자전거 · TV · 컴퓨터)',
      tip: '枚(まい)와 마찬가지로 음변화 없이 숫자 + だい를 그대로 붙입니다.',
      table: [
        { n: 1, text: '一台', reading: 'いちだい', irregular: false },
        { n: 2, text: '二台', reading: 'にだい', irregular: false },
        { n: 3, text: '三台', reading: 'さんだい', irregular: false },
        { n: 4, text: '四台', reading: 'よんだい', irregular: false },
        { n: 5, text: '五台', reading: 'ごだい', irregular: false },
        { n: 6, text: '六台', reading: 'ろくだい', irregular: false },
        { n: 7, text: '七台', reading: 'ななだい', irregular: false },
        { n: 8, text: '八台', reading: 'はちだい', irregular: false },
        { n: 9, text: '九台', reading: 'きゅうだい', irregular: false },
        { n: 10, text: '十台', reading: 'じゅうだい', irregular: false }
      ]
    },
    {
      id: 'ja-cnt-satsu',
      counter: '冊',
      reading: '〜さつ (1·8·10 촉음)',
      usage: '책 · 노트 · 잡지 (~권)',
      tip: 's행 시작 조수사(冊)는 1(いっさつ), 8(はっさつ), 10(じゅっさつ)에서만 촉음이 일어납니다. 6은 ろくさつ!',
      table: [
        { n: 1, text: '一冊', reading: 'いっさつ', irregular: true },
        { n: 2, text: '二冊', reading: 'にさつ', irregular: false },
        { n: 3, text: '三冊', reading: 'さんさつ', irregular: false },
        { n: 4, text: '四冊', reading: 'よんさつ', irregular: false },
        { n: 5, text: '五冊', reading: 'ごさつ', irregular: false },
        { n: 6, text: '六冊', reading: 'ろくさつ', irregular: false },
        { n: 7, text: '七冊', reading: 'ななさつ', irregular: false },
        { n: 8, text: '八冊', reading: 'はっさつ', irregular: true },
        { n: 9, text: '九冊', reading: 'きゅうさつ', irregular: false },
        { n: 10, text: '十冊', reading: 'じゅっさつ', irregular: true }
      ]
    }
  ]
};
