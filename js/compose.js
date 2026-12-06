window.LingoApp = window.LingoApp || {};

window.LingoApp.Compose = (function () {
  const EXTRA_PROMPTS = {
    zh: [
      // HSK 1 (6)
      {
        id: 'zh-comp-s1-1',
        sectionId: 's1',
        unitTitle: 'HSK 1 실전 작문',
        grammarTag: '喜欢 / 喝 (기호·음료)',
        ko: '저는 차 마시는 것을 좋아합니다.',
        target: '我喜欢喝茶。',
        reading: 'Wǒ xǐhuan hē chá.',
        romaji: 'wo xihuan he cha',
        tokens: ['我', '喜欢', '喝', '茶'],
        alts: ['我很喜欢喝茶。']
      },
      {
        id: 'zh-comp-s1-2',
        sectionId: 's1',
        unitTitle: 'HSK 1 실전 작문',
        grammarTag: '看电影 / 明天 (미래·여가)',
        ko: '내일 우리는 영화를 보러 갑니다.',
        target: '明天我们去看电影。',
        reading: 'Míngtiān wǒmen qù kàn diànyǐng.',
        romaji: 'mingtian women qu kan dianying',
        tokens: ['明天', '我们', '去', '看', '电影'],
        alts: ['我们明天去看电影。']
      },
      {
        id: 'zh-comp-s1-3',
        sectionId: 's1',
        unitTitle: 'HSK 1 실전 작문',
        grammarTag: '有 + 수량·양사 (소유)',
        ko: '집에 고양이 한 마리와 강아지 한 마리가 있습니다.',
        target: '家里有一只猫和一只狗。',
        reading: 'Jiā lǐ yǒu yì zhī māo hé yì zhī gǒu.',
        romaji: 'jia li you yi zhi mao he yi zhi gou',
        tokens: ['家', '里', '有', '猫', '和', '狗'],
        alts: ['我家有一只猫和一只狗。', '家里有猫和狗。']
      },
      {
        id: 'zh-comp-s1-4',
        sectionId: 's1',
        unitTitle: 'HSK 1 실전 작문',
        grammarTag: '会 / 买 (조동사·소비)',
        ko: '저는 컴퓨터로 사과를 살 수 있습니다.',
        target: '我会用电脑买苹果。',
        reading: 'Wǒ huì yòng diànnǎo mǎi píngguǒ.',
        romaji: 'wo hui yong diannao mai pingguo',
        tokens: ['我', '会', '电脑', '买', '苹果'],
        alts: ['我用电脑买苹果。', '我可以用电脑买苹果。']
      },
      {
        id: 'zh-comp-s1-5',
        sectionId: 's1',
        unitTitle: 'HSK 1 실전 작문',
        grammarTag: '坐飞机 (교통수단)',
        ko: '아빠는 내일 비행기를 타고 베이징에 갑니다.',
        target: '爸爸明天坐飞机去北京。',
        reading: 'Bàba míngtiān zuò fēijī qù Běijīng.',
        romaji: 'baba mingtian zuo feiji qu beijing',
        tokens: ['爸爸', '明天', '坐', '飞机', '去', '北京'],
        alts: ['明天爸爸坐飞机去北京。']
      },
      {
        id: 'zh-comp-s1-6',
        sectionId: 's1',
        unitTitle: 'HSK 1 실전 작문',
        grammarTag: '很 + 형용사 (감정)',
        ko: '오늘 친구를 만나서 매우 기쁩니다.',
        target: '今天认识朋友很高兴。',
        reading: 'Jīntiān rènshi péngyou hěn gāoxìng.',
        romaji: 'jintian renshi pengyou hen gaoxing',
        tokens: ['今天', '认识', '朋友', '很', '高兴'],
        alts: ['今天见到朋友很高兴。', '认识你我很高兴。']
      },

      // HSK 2 (6)
      {
        id: 'zh-comp-s2-1',
        sectionId: 's2',
        unitTitle: 'HSK 2 실전 작문',
        grammarTag: '帮助 / 学习 (도움·학습)',
        ko: '친구가 제 중국어 공부를 도와줍니다.',
        target: '朋友帮助我学习汉语。',
        reading: 'Péngyou bāngzhù wǒ xuéxí Hànyǔ.',
        romaji: 'pengyou bangzhu wo xuexi hanyu',
        tokens: ['朋友', '帮助', '我', '学习', '汉语'],
        alts: ['我的朋友帮助我学习汉语。', '朋友帮我学习汉语。']
      },
      {
        id: 'zh-comp-s2-2',
        sectionId: 's2',
        unitTitle: 'HSK 2 실전 작문',
        grammarTag: '准备 (준비·계획)',
        ko: '우리는 내일 시험을 준비하고 있습니다.',
        target: '我们正在准备明天的考试。',
        reading: 'Wǒmen zhèngzài zhǔnbèi míngtiān de kǎoshì.',
        romaji: 'women zhengzai zhunbei mingtian de kaoshi',
        tokens: ['我们', '正在', '准备', '明天', '的', '考试'],
        alts: ['我们在准备明天的考试。', '我们准备明天的考试。']
      },
      {
        id: 'zh-comp-s2-3',
        sectionId: 's2',
        unitTitle: 'HSK 2 실전 작문',
        grammarTag: '对...好 (건강·이점)',
        ko: '매일 운동하는 것은 건강(신체)에 아주 좋습니다.',
        target: '每天运动对身体很好。',
        reading: 'Měitiān yùndòng duì shēntǐ hěn hǎo.',
        romaji: 'meitian yundong dui shenti hen hao',
        tokens: ['每天', '运动', '对', '身体', '很', '好'],
        alts: ['每天运动对身体非常好。']
      },
      {
        id: 'zh-comp-s2-4',
        sectionId: 's2',
        unitTitle: 'HSK 2 실전 작문',
        grammarTag: '虽然...但是... (양보·전환)',
        ko: '이 문제는 조금 어렵지만 아주 재미있습니다.',
        target: '这个问题有点儿难，但是很有意思。',
        reading: 'Zhège wèntí yǒudiǎnr nán, dànshì hěn yǒu yìsi.',
        romaji: 'zhege wenti youdianr nan danshi hen you yisi',
        tokens: ['这个', '问题', '有点儿', '难', '但是', '有意思'],
        alts: ['虽然这个问题有点儿难，但是很有意思。', '这个问题有点难，但是很有意思。']
      },
      {
        id: 'zh-comp-s2-5',
        sectionId: 's2',
        unitTitle: 'HSK 2 실전 작문',
        grammarTag: '因为...所以... (원인·결과)',
        ko: '오늘 날씨가 추워서 밖에서 뛰고 싶지 않아요.',
        target: '因为今天很冷，所以我不想在外面跑步。',
        reading: 'Yīnwèi jīntiān hěn lěng, suǒyǐ wǒ bù xiǎng zài wàimiàn pǎobù.',
        romaji: 'yinwei jintian hen leng suoyi wo bu xiang zai waimian paobu',
        tokens: ['因为', '今天', '很冷', '所以', '不想', '外面', '跑步'],
        alts: ['今天很冷，所以我不想在外面跑步。']
      },
      {
        id: 'zh-comp-s2-6',
        sectionId: 's2',
        unitTitle: 'HSK 2 실전 작문',
        grammarTag: '已经...了 (완료)',
        ko: '형은 이미 호텔 방을 예약했습니다.',
        target: '哥哥已经找好宾馆的房间了。',
        reading: 'Gēge yǐjīng zhǎohǎo bīnguǎn de fángjiān le.',
        romaji: 'gege yijing zhaohao binguan de fangjian le',
        tokens: ['哥哥', '已经', '宾馆', '房间', '了'],
        alts: ['哥哥已经订好酒店房间了。', '哥哥已经准备好房间了。']
      },

      // HSK 3 (6)
      {
        id: 'zh-comp-s3-1',
        sectionId: 's3',
        unitTitle: 'HSK 3 실전 작문',
        grammarTag: '决定 (결정·동사 목적어)',
        ko: '저는 내년 여름에 중국에서 일하기로 결정했습니다.',
        target: '我决定明年夏天去中国工作。',
        reading: 'Wǒ juédìng míngnián xiàtiān qù Zhōngguó gōngzuò.',
        romaji: 'wo jueding mingnian xiatian qu zhongguo gongzuo',
        tokens: ['我', '决定', '明年', '夏天', '去', '中国', '工作'],
        alts: ['我决定明年夏天在中国工作。']
      },
      {
        id: 'zh-comp-s3-2',
        sectionId: 's3',
        unitTitle: 'HSK 3 실전 작문',
        grammarTag: '越来越... / 环境 (변화)',
        ko: '이 도시의 환경은 점점 더 깨끗해지고 있습니다.',
        target: '这个城市的环境越来越干净了。',
        reading: 'Zhège chéngshì de huánjìng yuèláiyuè gānjìng le.',
        romaji: 'zhege chengshi de huanjing yuelaiyue ganjing le',
        tokens: ['这个', '城市', '的', '环境', '越来越', '干净', '了'],
        alts: ['这个城市环境越来越干净了。']
      },
      {
        id: 'zh-comp-s3-3',
        sectionId: 's3',
        unitTitle: 'HSK 3 실전 작문',
        grammarTag: '习惯 (습관·동사)',
        ko: '저는 아침에 커피 한 잔 마시는 습관이 들었습니다.',
        target: '我习惯早上喝一杯咖啡了。',
        reading: 'Wǒ xíguàn zǎoshang hē yì bēi kāfēi le.',
        romaji: 'wo xiguan zaoshang he yi bei kafei le',
        tokens: ['我', '习惯', '早上', '喝', '一杯', '咖啡', '了'],
        alts: ['我已经习惯早上喝一杯咖啡了。', '我养成了早上喝咖啡的习惯。']
      },
      {
        id: 'zh-comp-s3-4',
        sectionId: 's3',
        unitTitle: 'HSK 3 실전 작문',
        grammarTag: '想办法 (해결책)',
        ko: '우리는 반드시 이 문제를 해결할 방법을 생각해 내야 합니다.',
        target: '我们一定要想办法解决这个问题。',
        reading: 'Wǒmen yídìng yào xiǎng bànfǎ jiějué zhège wèntí.',
        romaji: 'women yiding yao xiang banfa jiejue zhege wenti',
        tokens: ['我们', '一定', '办法', '解决', '这个', '问题'],
        alts: ['我们一定要找到解决这个问题的办法。', '我们得想办法解决这个问题。']
      },
      {
        id: 'zh-comp-s3-5',
        sectionId: 's3',
        unitTitle: 'HSK 3 실전 작문',
        grammarTag: '相信 / 一定 (믿음·확신)',
        ko: '매일 노력하면 반드시 성공할 수 있다고 믿습니다.',
        target: '我相信只要每天努力，就一定能成功。',
        reading: 'Wǒ xiāngxìn zhǐyào měitiān nǔlì, jiù yídìng néng chénggōng.',
        romaji: 'wo xiangxin zhiyao meitian nuli jiu yiding neng chenggong',
        tokens: ['我', '相信', '只要', '每天', '努力', '一定', '成功'],
        alts: ['我相信每天努力就一定能成功。', '我相信只要努力就一定会成功。']
      },
      {
        id: 'zh-comp-s3-6',
        sectionId: 's3',
        unitTitle: 'HSK 3 실전 작문',
        grammarTag: '关心 / 感谢 (감정·배려)',
        ko: '항상 저를 신경 써 주시는 부모님께 감사드립니다.',
        target: '非常感谢一直关心我的父母。',
        reading: 'Fēicháng gǎnxiè yìzhí guānxīn wǒ de fùmǔ.',
        romaji: 'feichang ganxie yizhi guanxin wo de fumu',
        tokens: ['非常', '感谢', '一直', '关心', '我的', '父母'],
        alts: ['我非常感谢一直关心我的爸爸妈妈。', '谢谢一直关心我的父母。']
      }
    ],
    ja: [
      // N5 기초 (4)
      {
        id: 'ja-comp-s1-1',
        sectionId: 's1',
        unitTitle: 'JLPT N5 기초 실전 작문',
        grammarTag: '〜が好きです (기호)',
        ko: '저는 일본어 공부를 좋아합니다.',
        target: 'わたしは日本語の勉強が好きです。',
        reading: 'わたしは にほんごの べんきょうが すきです。',
        romaji: 'watashi wa nihongo no benkyou ga suki desu',
        tokens: ['わたし', 'は', '日本語', 'の', '勉強', 'が', '好きです'],
        alts: ['私は日本語の勉強が好きです。', '日本語の勉強が好きです。']
      },
      {
        id: 'ja-comp-s1-2',
        sectionId: 's1',
        unitTitle: 'JLPT N5 기초 실전 작문',
        grammarTag: '〜で〜をします (장소 조사 で)',
        ko: '내일 친구와 도서관에서 책을 읽습니다.',
        target: '明日、友達と図書館で本を読みます。',
        reading: 'あした、ともだちと としょかんで ほんを よみます。',
        romaji: 'ashita tomodachi to toshokan de hon wo yomimasu',
        tokens: ['明日', '友達', 'と', '図書館', 'で', '本', 'を', '読みます'],
        alts: ['あした友達と図書館で本を読みます。', '明日ともだちととしょかんで本を読みます。']
      },
      {
        id: 'ja-comp-s1-3',
        sectionId: 's1',
        unitTitle: 'JLPT N5 기초 실전 작문',
        grammarTag: '〜から〜まで (시간 범위)',
        ko: '수업은 오전 9시부터 12시까지입니다.',
        target: '授業は午前九時から十二時までです。',
        reading: 'じゅぎょうは ごぜん くじから じゅうにじまでです。',
        romaji: 'jugyou wa gozen kuji kara juuniji made desu',
        tokens: ['授業', 'は', '午前九時', 'から', '十二時', 'まで', 'です'],
        alts: ['授業は午前9時から12時までです。']
      },
      {
        id: 'ja-comp-s1-4',
        sectionId: 's1',
        unitTitle: 'JLPT N5 기초 실전 작문',
        grammarTag: '〜へ〜に行きます (이동 목적)',
        ko: '주말에 백화점에 구두를 사러 갑니다.',
        target: '週末にデパートへ靴を買いに行きます。',
        reading: 'しゅうまつに でぱーとへ くつを かいに いきます。',
        romaji: 'shuumatsu ni depaato e kutsu wo kai ni ikimasu',
        tokens: ['週末', 'に', 'デパート', 'へ', '靴', 'を', '買いに', '行きます'],
        alts: ['週末デパートに靴を買いに行きます。']
      },

      // N5 심화 (4)
      {
        id: 'ja-comp-s2-1',
        sectionId: 's2',
        unitTitle: 'JLPT N5 심화 실전 작문',
        grammarTag: '〜たことがあります (경험)',
        ko: '저는 도쿄에 가 본 적이 있습니다.',
        target: 'わたしは東京へ行ったことがあります。',
        reading: 'わたしは とうきょうへ いったことが あります。',
        romaji: 'watashi wa toukyou e itta koto ga arimasu',
        tokens: ['わたし', 'は', '東京', 'へ', '行った', 'こと', 'が', 'あります'],
        alts: ['私は東京に行ったことがあります。', '東京へ行ったことがあります。']
      },
      {
        id: 'ja-comp-s2-2',
        sectionId: 's2',
        unitTitle: 'JLPT N5 심화 실전 작문',
        grammarTag: '〜てから (순서)',
        ko: '저녁을 먹은 후에 한국 영화를 봅니다.',
        target: '晩ごはんを食べてから韓国の映画を見ます。',
        reading: 'ばんごはんを たべてから かんこくの えいがを みます。',
        romaji: 'bangohan wo tabete kara kankoku no eiga wo mimasu',
        tokens: ['晩ごはん', 'を', '食べてから', '韓国', 'の', '映画', 'を', '見ます'],
        alts: ['夕飯を食べてから韓国の映画を見ます。']
      },
      {
        id: 'ja-comp-s2-3',
        sectionId: 's2',
        unitTitle: 'JLPT N5 심화 실전 작문',
        grammarTag: '〜ほうがいいです (조언)',
        ko: '열이 있을 때는 집에서 쉬는 편이 좋습니다.',
        target: '熱があるときは家で休んだほうがいいです。',
        reading: 'ねつが あるときは いえで やすんだほうが いいです。',
        romaji: 'netsu ga aru toki wa ie de yasunda hou ga ii desu',
        tokens: ['熱', 'が', 'あるとき', 'は', '家', 'で', '休んだ', 'ほうがいいです'],
        alts: ['熱がある時は家で休んだほうがいいです。']
      },
      {
        id: 'ja-comp-s2-4',
        sectionId: 's2',
        unitTitle: 'JLPT N5 심화 실전 작문',
        grammarTag: '〜ことができます (가능)',
        ko: '저는 한자를 조금 쓸 수 있습니다.',
        target: 'わたしは漢字を少し書くことができます。',
        reading: 'わたしは かんじを すこし かくことが できます。',
        romaji: 'watashi wa kanji wo sukoshi kaku koto ga dekimasu',
        tokens: ['わたし', 'は', '漢字', 'を', '少し', '書く', 'ことが', 'できます'],
        alts: ['私は漢字を少し書けます。', '漢字を少し書くことができます。']
      },

      // N4 (4)
      {
        id: 'ja-comp-s3-1',
        sectionId: 's3',
        unitTitle: 'JLPT N4 실전 작문',
        grammarTag: '〜てみます (시도)',
        ko: '내일은 처음으로 일본 요리를 만들어 보겠습니다.',
        target: '明日は初めて日本料理を作ってみます。',
        reading: 'あしたは はじめて にほんりょうりを つくってみます。',
        romaji: 'ashita wa hajimete nihon ryouri wo tsukutte mimasu',
        tokens: ['明日', 'は', '初めて', '日本料理', 'を', '作って', 'みます'],
        alts: ['明日ははじめて日本の料理を作ってみます。']
      },
      {
        id: 'ja-comp-s3-2',
        sectionId: 's3',
        unitTitle: 'JLPT N4 실전 작문',
        grammarTag: '〜ようにしています (노력·습관)',
        ko: '건강을 위해 매일 아침 물을 마시도록 하고 있습니다.',
        target: '健康のために毎朝水を飲むようにしています。',
        reading: 'けんこうのために まいあさ みずを のむように しています。',
        romaji: 'kenkou no tame ni maiasa mizu wo nomu you ni shite imasu',
        tokens: ['健康', 'のために', '毎朝', '水', 'を', '飲む', 'ように', 'しています'],
        alts: ['健康のため毎朝水を飲むようにしています。']
      },
      {
        id: 'ja-comp-s3-3',
        sectionId: 's3',
        unitTitle: 'JLPT N4 실전 작문',
        grammarTag: '〜かもしれません (추측)',
        ko: '오후부터 비가 올지도 모르니 우산을 가져가세요.',
        target: '午後から雨が降るかもしれませんから、傘を持って行ってください。',
        reading: 'ごごから あめが ふるかもしれませんから、かさを もって いってください。',
        romaji: 'gogo kara ame ga furu kamo shiremasen kara kasa wo motte itte kudasai',
        tokens: ['午後から', '雨', 'が', '降る', 'かもしれません', '傘', 'を', '持って行ってください'],
        alts: ['午後から雨が降るかもしれないので、傘を持って行ってください。']
      },
      {
        id: 'ja-comp-s3-4',
        sectionId: 's3',
        unitTitle: 'JLPT N4 실전 작문',
        grammarTag: '〜ていただいてありがとうございます (경어·감사)',
        ko: '바쁘신 가운데 친절하게 가르쳐 주셔서 감사합니다.',
        target: 'お忙しいところ、親切に教えていただきありがとうございます。',
        reading: 'おいそがしい ところ、しんせつに おしえて いただき ありがとう ございます。',
        romaji: 'oisogashii tokoro shinsetsu ni oshiete itadaki arigatou gozaimasu',
        tokens: ['お忙しい', 'ところ', '親切に', '教えて', 'いただき', 'ありがとうございます'],
        alts: ['忙しいところ親切に教えてくれてありがとうございます。']
      }
    ]
  };

  function getCourse(courseId) {
    return window.LingoApp.COURSES && window.LingoApp.COURSES[courseId];
  }

  function findGrammarExplain(unit, grammarTag) {
    const gps = (unit && unit.guidebook && unit.guidebook.grammarPoints) || [];
    if (!gps.length) return '';
    if (grammarTag) {
      const needle = grammarTag.split(/\s+/)[0];
      const match = gps.find(function (gp) {
        return gp.pattern.indexOf(needle) !== -1 || gp.meaning.indexOf(needle) !== -1;
      });
      if (match) return match.pattern + ' — ' + match.explanation;
    }
    return gps[0].pattern + ' — ' + gps[0].explanation;
  }

  function getItems(courseId) {
    const course = getCourse(courseId);
    if (!course) return [];
    const secMap = {};
    course.sections.forEach(function (sec) {
      secMap[sec.id] = sec;
    });

    const items = [];
    course.units.forEach(function (u) {
      const sec = secMap[u.sectionId] || {};
      (u.sentences || []).forEach(function (s) {
        items.push({
          id: s.id,
          sectionId: u.sectionId,
          sectionLevel: sec.level || '',
          sectionColor: sec.color || 'var(--accent)',
          unitId: u.id,
          unitNum: u.number,
          unitTitle: u.number + '단원 · ' + u.title,
          grammarTag: s.grammarTag || '',
          grammarExplain: findGrammarExplain(u, s.grammarTag),
          ko: s.ko,
          target: s.target,
          reading: s.reading || '',
          romaji: s.romaji || '',
          tokens: Array.isArray(s.tokens) ? s.tokens.slice() : [],
          alts: Array.isArray(s.alts) ? s.alts.slice() : []
        });
      });
    });

    const extras = EXTRA_PROMPTS[courseId] || [];
    extras.forEach(function (ex) {
      const sec = secMap[ex.sectionId] || {};
      items.push({
        id: ex.id,
        sectionId: ex.sectionId,
        sectionLevel: sec.level || '',
        sectionColor: sec.color || 'var(--accent)',
        unitId: null,
        unitNum: null,
        unitTitle: ex.unitTitle || sec.title || '',
        grammarTag: ex.grammarTag || '',
        grammarExplain: '',
        ko: ex.ko,
        target: ex.target,
        reading: ex.reading || '',
        romaji: ex.romaji || '',
        tokens: Array.isArray(ex.tokens) ? ex.tokens.slice() : [],
        alts: Array.isArray(ex.alts) ? ex.alts.slice() : []
      });
    });

    return items;
  }

  function getTokenReading(courseId, token) {
    if (!token) return '';
    const Engine = window.LingoApp.Engine;
    if (Engine && Engine.resolveTokenReading) {
      const res = Engine.resolveTokenReading(courseId, token, null, null);
      if (res) return res;
    }
    const course = getCourse(courseId);
    if (course && course.tokenReadings && course.tokenReadings[token]) {
      return course.tokenReadings[token];
    }
    return '';
  }

  function stripPunct(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[。，、？！；：·…,.?!;:'"“”‘’()（）\[\]\-~〜\s]/g, '');
  }

  function canonZh(str) {
    return stripPunct(str)
      .replace(/哪儿/g, '哪里')
      .replace(/这儿/g, '这里')
      .replace(/那儿/g, '那里')
      .replace(/一点儿/g, '一点')
      .replace(/有点儿/g, '有点')
      .replace(/不客气/g, '不用谢');
  }

  function normPinyin(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ü/g, 'u')
      .replace(/ǖ|ǘ|ǚ|ǜ/g, 'u')
      .replace(/v/g, 'u')
      .toLowerCase()
      .replace(/[1-5]/g, '')
      .replace(/[。，、？！；：·…,.?!;:'"“”‘’()（）\[\]\-~〜\s]/g, '');
  }

  function canonJa(str) {
    return stripPunct(str)
      .replace(/私/g, 'わたし')
      .replace(/貴方/g, 'あなた')
      .replace(/誰/g, 'だれ')
      .replace(/何処/g, 'どこ')
      .replace(/何/g, 'なん')
      .replace(/友達/g, 'ともだち')
      .replace(/学生/g, 'がくせい')
      .replace(/先生/g, 'せんせい')
      .replace(/日本語/g, 'にほんご')
      .replace(/韓国人/g, 'かんこくじん')
      .replace(/ではありません/g, 'じゃありません')
      .replace(/下さい/g, 'ください')
      .replace(/一番/g, 'いちばん')
      .replace(/大丈夫/g, 'だいじょうぶ')
      .replace(/一緒/g, 'いっしょ')
      .replace(/時間/g, 'じかん')
      .replace(/天気/g, 'てんき')
      .replace(/映画/g, 'えいが')
      .replace(/写真/g, 'しゃしん')
      .replace(/毎日/g, 'まいにち')
      .replace(/昨日/g, 'きのう')
      .replace(/今日/g, 'きょう')
      .replace(/明日/g, 'あした')
      .replace(/来年/g, 'らいねん')
      .replace(/好き/g, 'すき')
      .replace(/食べ/g, 'たべ')
      .replace(/飲み/g, 'のみ')
      .replace(/行き/g, 'いき')
      .replace(/来/g, 'き')
      .replace(/見/g, 'み')
      .replace(/買い/g, 'かい')
      .replace(/話し/g, 'はなし')
      .replace(/読み/g, 'よみ')
      .replace(/書き/g, 'かき');
  }

  function normJaRomaji(str) {
    return stripPunct(str)
      .replace(/shi/g, 'si')
      .replace(/chi/g, 'ti')
      .replace(/tsu/g, 'tu')
      .replace(/fu/g, 'hu')
      .replace(/ji/g, 'zi')
      .replace(/ou/g, 'o')
      .replace(/oo/g, 'o')
      .replace(/uu/g, 'u');
  }

  function isMostlyLatin(str) {
    const clean = String(str || '').replace(/[\s\d?!.,。？！、]/g, '');
    if (!clean) return false;
    const latinCount = (clean.match(/[a-zA-Z\u00C0-\u024F\u1E00-\u1EFF]/g) || []).length;
    return latinCount / clean.length >= 0.7;
  }

  function charOverlapScore(a, b) {
    if (!a || !b) return 0;
    const counts = {};
    for (let i = 0; i < a.length; i++) {
      counts[a[i]] = (counts[a[i]] || 0) + 1;
    }
    let hit = 0;
    for (let j = 0; j < b.length; j++) {
      const ch = b[j];
      if (counts[ch] > 0) {
        hit += 1;
        counts[ch] -= 1;
      }
    }
    return (2 * hit) / (a.length + b.length);
  }

  function gradeComposition(userInput, item, courseId) {
    const raw = String(userInput || '').trim();
    if (!raw || !item) {
      return {
        passed: false,
        status: 'wrong',
        score: 0,
        input: raw,
        heading: '문장을 입력해 주세요',
        detail: '한국어 뜻에 맞게 직접 작문한 뒤 채점해 보세요.',
        tokenDiff: []
      };
    }

    const tokens = Array.isArray(item.tokens) ? item.tokens : [];
    const targetList = [item.target].concat(item.alts || []).filter(Boolean);
    const latinMode = isMostlyLatin(raw);

    if (courseId === 'zh') {
      const inCanon = canonZh(raw);
      const exactHit = targetList.some(function (t) { return canonZh(t) === inCanon; });
      if (exactHit) {
        return {
          passed: true,
          status: 'exact',
          score: 100,
          input: raw,
          heading: '완벽한 작문입니다!',
          detail: '한자와 어순이 모범 문장과 정확히 일치합니다.',
          tokenDiff: tokens.map(function (tk) { return { text: tk, matched: true }; })
        };
      }

      const inPin = normPinyin(raw);
      const readingList = [item.reading, item.romaji].filter(Boolean);
      const readingHit = Boolean(inPin) && readingList.some(function (r) { return normPinyin(r) === inPin; });
      if (readingHit) {
        return {
          passed: true,
          status: 'reading_match',
          score: 95,
          input: raw,
          heading: '정답입니다! (병음 표기 인정)',
          detail: '병음과 어순이 정확합니다. 아래 한자 정표기도 함께 눈으로 익혀 보세요.',
          tokenDiff: tokens.map(function (tk) { return { text: tk, matched: true }; })
        };
      }

      const tokenDiff = tokens.map(function (tk) {
        const tkCanon = canonZh(tk);
        const tkRead = getTokenReading('zh', tk);
        const matched = latinMode
          ? Boolean(tkRead && inPin.indexOf(normPinyin(tkRead)) !== -1)
          : Boolean(tkCanon && inCanon.indexOf(tkCanon) !== -1);
        return { text: tk, matched: matched };
      });
      const hitCount = tokenDiff.filter(function (d) { return d.matched; }).length;
      const tokenRatio = tokenDiff.length ? hitCount / tokenDiff.length : 0;
      const charScore = latinMode
        ? charOverlapScore(inPin, normPinyin(item.reading || item.romaji || ''))
        : charOverlapScore(inCanon, canonZh(item.target));
      const score = Math.round(Math.max(tokenRatio, charScore) * 100);

      if (score >= 65) {
        return {
          passed: false,
          status: 'close',
          score: score,
          input: raw,
          heading: '거의 맞았어요! (' + score + '%)',
          detail: '핵심 단어가 대부분 들어 있습니다. 누락된 표현만 보완하거나, 자연스러운 다른 표현이라면 직접 정답 인정할 수 있어요.',
          tokenDiff: tokenDiff
        };
      }

      return {
        passed: false,
        status: 'wrong',
        score: score,
        input: raw,
        heading: '모범 문장과 비교해 보세요',
        detail: '어휘 힌트나 발음 힌트를 참고해서 핵심 단어 순서대로 다시 써보세요.',
        tokenDiff: tokenDiff
      };
    }

    // Japanese grading
    const jaCanon = canonJa(raw);
    const jaExactHit = targetList.some(function (t) { return canonJa(t) === jaCanon; });
    if (jaExactHit) {
      const pureReadingMatch = Boolean(
        item.reading &&
        stripPunct(item.target) !== stripPunct(item.reading) &&
        stripPunct(raw) === stripPunct(item.reading)
      );
      if (pureReadingMatch) {
        return {
          passed: true,
          status: 'reading_match',
          score: 95,
          input: raw,
          heading: '정답입니다! (읽기 표기 인정)',
          detail: '히라가나 표기가 정확합니다. 한자·가나 정표기도 함께 확인해 보세요.',
          tokenDiff: tokens.map(function (tk) { return { text: tk, matched: true }; })
        };
      }
      return {
        passed: true,
        status: 'exact',
        score: 100,
        input: raw,
        heading: '완벽한 작문입니다!',
        detail: '표기와 조사가 모범 문장과 정확히 일치합니다.',
        tokenDiff: tokens.map(function (tk) { return { text: tk, matched: true }; })
      };
    }

    const jaReadCanon = canonJa(item.reading || '');
    const jaRomIn = normJaRomaji(raw);
    const jaReadingHit = (jaReadCanon && jaCanon === jaReadCanon) ||
      (item.romaji && jaRomIn && normJaRomaji(item.romaji) === jaRomIn);
    if (jaReadingHit) {
      return {
        passed: true,
        status: 'reading_match',
        score: 95,
        input: raw,
        heading: '정답입니다! (읽기 표기 인정)',
        detail: '발음과 문장 구조가 정확합니다. 한자·가나 정표기도 함께 확인해 보세요.',
        tokenDiff: tokens.map(function (tk) { return { text: tk, matched: true }; })
      };
    }

    const jaTokenDiff = tokens.map(function (tk) {
      const tkCanon = canonJa(tk);
      const tkRead = getTokenReading('ja', tk);
      let matched = false;
      if (latinMode) {
        matched = Boolean(tkRead && jaRomIn.indexOf(normJaRomaji(tkRead)) !== -1);
      } else {
        matched = Boolean(tkCanon && jaCanon.indexOf(tkCanon) !== -1) ||
          Boolean(tkRead && jaCanon.indexOf(canonJa(tkRead)) !== -1);
      }
      return { text: tk, matched: matched };
    });
    const jaHitCount = jaTokenDiff.filter(function (d) { return d.matched; }).length;
    const jaTokenRatio = jaTokenDiff.length ? jaHitCount / jaTokenDiff.length : 0;
    const jaCharScore = latinMode
      ? charOverlapScore(jaRomIn, normJaRomaji(item.romaji || ''))
      : charOverlapScore(jaCanon, canonJa(item.target));
    const jaScore = Math.round(Math.max(jaTokenRatio, jaCharScore) * 100);

    if (jaScore >= 65) {
      return {
        passed: false,
        status: 'close',
        score: jaScore,
        input: raw,
        heading: '거의 맞았어요! (' + jaScore + '%)',
        detail: '조사나 어미만 살짝 다듬으면 완벽합니다. 자연스러운 다른 표현이라면 직접 정답 인정할 수 있어요.',
        tokenDiff: jaTokenDiff
      };
    }

    return {
      passed: false,
      status: 'wrong',
      score: jaScore,
      input: raw,
      heading: '모범 문장과 비교해 보세요',
      detail: '어휘 힌트와 문법 포인트를 확인한 뒤 다시 작문해 보세요.',
      tokenDiff: jaTokenDiff
    };
  }

  return {
    getItems: getItems,
    getTokenReading: getTokenReading,
    gradeComposition: gradeComposition
  };
})();
