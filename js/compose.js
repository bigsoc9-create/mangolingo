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
        alts: [{ target: '我很喜欢喝茶。', reading: 'Wǒ hěn xǐhuan hē chá.', romaji: 'wo hen xihuan he cha' }]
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
        alts: [{ target: '我们明天去看电影。', reading: 'Wǒmen míngtiān qù kàn diànyǐng.', romaji: 'women mingtian qu kan dianying' }]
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
        alts: [
          { target: '我家有一只猫和一只狗。', reading: 'Wǒ jiā yǒu yì zhī māo hé yì zhī gǒu.', romaji: 'wo jia you yi zhi mao he yi zhi gou' },
          { target: '家里有猫和狗。', reading: 'Jiā lǐ yǒu māo hé gǒu.', romaji: 'jia li you mao he gou' }
        ]
      },
      {
        id: 'zh-comp-s1-4',
        sectionId: 's1',
        unitTitle: 'HSK 1 실전 작문',
        grammarTag: '可以 / 能 (가능·수단)',
        ko: '저는 컴퓨터로 사과를 살 수 있습니다.',
        target: '我可以用电脑买苹果。',
        reading: 'Wǒ kěyǐ yòng diànnǎo mǎi píngguǒ.',
        romaji: 'wo keyi yong diannao mai pingguo',
        tokens: ['我', '可以', '用', '电脑', '买', '苹果'],
        alts: [{ target: '我能用电脑买苹果。', reading: 'Wǒ néng yòng diànnǎo mǎi píngguǒ.', romaji: 'wo neng yong diannao mai pingguo' }]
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
        alts: [{ target: '明天爸爸坐飞机去北京。', reading: 'Míngtiān bàba zuò fēijī qù Běijīng.', romaji: 'mingtian baba zuo feiji qu beijing' }]
      },
      {
        id: 'zh-comp-s1-6',
        sectionId: 's1',
        unitTitle: 'HSK 1 실전 작문',
        grammarTag: '很 + 형용사 (감정)',
        ko: '오늘 친구를 만나서 매우 기쁩니다.',
        target: '今天见到朋友，我很高兴。',
        reading: 'Jīntiān jiàndào péngyou, wǒ hěn gāoxìng.',
        romaji: 'jintian jiandao pengyou wo hen gaoxing',
        tokens: ['今天', '见到', '朋友', '我', '很', '高兴'],
        alts: [
          { target: '今天见到朋友很高兴。', reading: 'Jīntiān jiàndào péngyou hěn gāoxìng.', romaji: 'jintian jiandao pengyou hen gaoxing' },
          { target: '今天见到了朋友，我很高兴。', reading: 'Jīntiān jiàndào le péngyou, wǒ hěn gāoxìng.', romaji: 'jintian jiandao le pengyou wo hen gaoxing' }
        ]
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
        alts: [
          { target: '我的朋友帮助我学习汉语。', reading: 'Wǒ de péngyou bāngzhù wǒ xuéxí Hànyǔ.', romaji: 'wo de pengyou bangzhu wo xuexi hanyu' },
          { target: '朋友帮我学习汉语。', reading: 'Péngyou bāng wǒ xuéxí Hànyǔ.', romaji: 'pengyou bang wo xuexi hanyu' }
        ]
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
        alts: [
          { target: '我们在准备明天的考试。', reading: 'Wǒmen zài zhǔnbèi míngtiān de kǎoshì.', romaji: 'women zai zhunbei mingtian de kaoshi' },
          { target: '我们准备明天的考试。', reading: 'Wǒmen zhǔnbèi míngtiān de kǎoshì.', romaji: 'women zhunbei mingtian de kaoshi' }
        ]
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
        alts: [{ target: '每天运动对身体非常好。', reading: 'Měitiān yùndòng duì shēntǐ fēicháng hǎo.', romaji: 'meitian yundong dui shenti feichang hao' }]
      },
      {
        id: 'zh-comp-s2-4',
        sectionId: 's2',
        unitTitle: 'HSK 2 실전 작문',
        grammarTag: '虽然...但是... (양보·전환)',
        ko: '비록 이 문제가 조금 어렵지만 아주 재미있습니다.',
        target: '虽然这个问题有点儿难，但是很有意思。',
        reading: 'Suīrán zhège wèntí yǒudiǎnr nán, dànshì hěn yǒu yìsi.',
        romaji: 'suiran zhege wenti youdianr nan danshi hen you yisi',
        tokens: ['虽然', '这个', '问题', '有点儿', '难', '但是', '有意思'],
        alts: [
          { target: '这个问题有点儿难，但是很有意思。', reading: 'Zhège wèntí yǒudiǎnr nán, dànshì hěn yǒu yìsi.', romaji: 'zhege wenti youdianr nan danshi hen you yisi' },
          { target: '虽然这个问题有点难，但是很有意思。', reading: 'Suīrán zhège wèntí yǒudiǎn nán, dànshì hěn yǒu yìsi.', romaji: 'suiran zhege wenti youdian nan danshi hen you yisi' }
        ]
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
        alts: [{ target: '今天很冷，所以我不想在外面跑步。', reading: 'Jīntiān hěn lěng, suǒyǐ wǒ bù xiǎng zài wàimiàn pǎobù.', romaji: 'jintian hen leng suoyi wo bu xiang zai waimian paobu' }]
      },
      {
        id: 'zh-comp-s2-6',
        sectionId: 's2',
        unitTitle: 'HSK 2 실전 작문',
        grammarTag: '已经...了 (완료)',
        ko: '형은 이미 호텔 방을 예약했습니다.',
        target: '哥哥已经订好宾馆的房间了。',
        reading: 'Gēge yǐjīng dìnghǎo bīnguǎn de fángjiān le.',
        romaji: 'gege yijing dinghao binguan de fangjian le',
        tokens: ['哥哥', '已经', '订好', '宾馆', '房间', '了'],
        alts: [
          { target: '哥哥已经订好酒店房间了。', reading: 'Gēge yǐjīng dìnghǎo jiǔdiàn fángjiān le.', romaji: 'gege yijing dinghao jiudian fangjian le' },
          { target: '哥哥已经订好房间了。', reading: 'Gēge yǐjīng dìnghǎo fángjiān le.', romaji: 'gege yijing dinghao fangjian le' }
        ]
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
        alts: [{ target: '我决定明年夏天在中国工作。', reading: 'Wǒ juédìng míngnián xiàtiān zài Zhōngguó gōngzuò.', romaji: 'wo jueding mingnian xiatian zai zhongguo gongzuo' }]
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
        alts: [{ target: '这个城市环境越来越干净了。', reading: 'Zhège chéngshì huánjìng yuèláiyuè gānjìng le.', romaji: 'zhege chengshi huanjing yuelaiyue ganjing le' }]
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
        alts: [
          { target: '我已经习惯早上喝一杯咖啡了。', reading: 'Wǒ yǐjīng xíguàn zǎoshang hē yì bēi kāfēi le.', romaji: 'wo yijing xiguan zaoshang he yi bei kafei le' },
          { target: '我养成了早上喝咖啡的习惯。', reading: 'Wǒ yǎngchéng le zǎoshang hē kāfēi de xíguàn.', romaji: 'wo yangcheng le zaoshang he kafei de xiguan' }
        ]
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
        alts: [
          { target: '我们一定要找到解决这个问题的办法。', reading: 'Wǒmen yídìng yào zhǎodào jiějué zhège wèntí de bànfǎ.', romaji: 'women yiding yao zhaodao jiejue zhege wenti de banfa' },
          { target: '我们得想办法解决这个问题。', reading: 'Wǒmen děi xiǎng bànfǎ jiějué zhège wèntí.', romaji: 'women dei xiang banfa jiejue zhege wenti' }
        ]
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
        alts: [
          { target: '我相信每天努力就一定能成功。', reading: 'Wǒ xiāngxìn měitiān nǔlì jiù yídìng néng chénggōng.', romaji: 'wo xiangxin meitian nuli jiu yiding neng chenggong' },
          { target: '我相信只要努力就一定会成功。', reading: 'Wǒ xiāngxìn zhǐyào nǔlì jiù yídìng huì chénggōng.', romaji: 'wo xiangxin zhiyao nuli jiu yiding hui chenggong' }
        ]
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
        alts: [
          { target: '我非常感谢一直关心我的爸爸妈妈。', reading: 'Wǒ fēicháng gǎnxiè yìzhí guānxīn wǒ de bàba māma.', romaji: 'wo feichang ganxie yizhi guanxin wo de baba mama' },
          { target: '谢谢一直关心我的父母。', reading: 'Xièxie yìzhí guānxīn wǒ de fùmǔ.', romaji: 'xiexie yizhi guanxin wo de fumu' }
        ]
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
        alts: [
          { target: '私は日本語の勉強が好きです。', reading: 'わたしは にほんごの べんきょうが すきです。', romaji: 'watashi wa nihongo no benkyou ga suki desu' },
          { target: '日本語の勉強が好きです。', reading: 'にほんごの べんきょうが すきです。', romaji: 'nihongo no benkyou ga suki desu' }
        ]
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
        alts: [
          { target: 'あした友達と図書館で本を読みます。', reading: 'あした ともだちと としょかんで ほんを よみます。', romaji: 'ashita tomodachi to toshokan de hon wo yomimasu' },
          { target: '明日ともだちととしょかんで本を読みます。', reading: 'あした ともだちと としょかんで ほんを よみます。', romaji: 'ashita tomodachi to toshokan de hon wo yomimasu' }
        ]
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
        alts: [
          { target: '授業は午前9時から12時までです。', reading: 'じゅぎょうは ごぜん くじから じゅうにじまでです。', romaji: 'jugyou wa gozen kuji kara juuniji made desu' }
        ]
      },
      {
        id: 'ja-comp-s1-4',
        sectionId: 's1',
        unitTitle: 'JLPT N5 기초 실전 작문',
        grammarTag: '〜へ〜に行きます (이동 목적)',
        ko: '주말에 백화점에 구두를 사러 갑니다.',
        target: '週末にデパートへ靴を買いに行きます。',
        reading: 'しゅうまつに デパートへ くつを かいに いきます。',
        romaji: 'shuumatsu ni depaato e kutsu wo kai ni ikimasu',
        tokens: ['週末', 'に', 'デパート', 'へ', '靴', 'を', '買いに', '行きます'],
        alts: [
          { target: '週末デパートに靴を買いに行きます。', reading: 'しゅうまつ デパートに くつを かいに いきます。', romaji: 'shuumatsu depaato ni kutsu wo kai ni ikimasu' }
        ]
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
        alts: [
          { target: '私は東京に行ったことがあります。', reading: 'わたしは とうきょうに いったことが あります。', romaji: 'watashi wa toukyou ni itta koto ga arimasu' },
          { target: '東京へ行ったことがあります。', reading: 'とうきょうへ いったことが あります。', romaji: 'toukyou e itta koto ga arimasu' },
          { target: '東京に行ったことがあります。', reading: 'とうきょうに いったことが あります。', romaji: 'toukyou ni itta koto ga arimasu' }
        ]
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
        alts: [
          { target: '夕飯を食べてから韓国の映画を見ます。', reading: 'ゆうはんを たべてから かんこくの えいがを みます。', romaji: 'yuuhan wo tabete kara kankoku no eiga wo mimasu' }
        ]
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
        alts: [
          { target: '熱がある時は家で休んだほうがいいです。', reading: 'ねつが あるときは いえで やすんだほうが いいです。', romaji: 'netsu ga aru toki wa ie de yasunda hou ga ii desu' }
        ]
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
        alts: [
          { target: '私は漢字を少し書けます。', reading: 'わたしは かんじを すこし かけます。', romaji: 'watashi wa kanji wo sukoshi kakemasu' },
          { target: '漢字を少し書くことができます。', reading: 'かんじを すこし かくことが できます。', romaji: 'kanji wo sukoshi kaku koto ga dekimasu' }
        ]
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
        alts: [
          { target: '明日ははじめて日本の料理を作ってみます。', reading: 'あしたは はじめて にほんの りょうりを つくってみます。', romaji: 'ashita wa hajimete nihon no ryouri wo tsukutte mimasu' }
        ]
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
        alts: [
          { target: '健康のため毎朝水を飲むようにしています。', reading: 'けんこうのため まいあさ みずを のむように しています。', romaji: 'kenkou no tame maiasa mizu wo nomu you ni shite imasu' }
        ]
      },
      {
        id: 'ja-comp-s3-3',
        sectionId: 's3',
        unitTitle: 'JLPT N4 실전 작문',
        grammarTag: '〜かもしれません (추측)',
        ko: '오후부터 비가 올지도 모르니 우산을 가져가세요.',
        target: '午後から雨が降るかもしれないので、傘を持って行ってください。',
        reading: 'ごごから あめが ふるかもしれないので、かさを もって いってください。',
        romaji: 'gogo kara ame ga furu kamo shirenai node kasa wo motte itte kudasai',
        tokens: ['午後から', '雨', 'が', '降る', 'かもしれないので', '傘', 'を', '持って行ってください'],
        alts: [
          { target: '午後から雨が降るかもしれませんから、傘を持って行ってください。', reading: 'ごごから あめが ふるかもしれませんから、かさを もって いってください。', romaji: 'gogo kara ame ga furu kamo shirenai kara kasa wo motte itte kudasai' }
        ]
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
        alts: [
          { target: '忙しいところ親切に教えてくれてありがとうございます。', reading: 'いそがしいところ しんせつに おしえてくれて ありがとうございます。', romaji: 'isogashii tokoro shinsetsu ni oshiete kurete arigatou gozaimasu' }
        ]
      }
    ]
  };

  function getCourse(courseId) {
    return window.LingoApp.COURSES && window.LingoApp.COURSES[courseId];
  }

  function normalizeAlt(a) {
    if (!a) return null;
    if (typeof a === 'string') return { target: a, reading: '', romaji: '' };
    if (typeof a === 'object' && a.target) {
      return {
        target: String(a.target),
        reading: a.reading ? String(a.reading) : '',
        romaji: a.romaji ? String(a.romaji) : ''
      };
    }
    return null;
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
          alts: Array.isArray(s.alts) ? s.alts.map(normalizeAlt).filter(Boolean) : []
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
        alts: Array.isArray(ex.alts) ? ex.alts.map(normalizeAlt).filter(Boolean) : []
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

  const TRAD_TO_SIMP = {
    '學': '学', '漢': '汉', '語': '语', '國': '国', '歡': '欢', '點': '点', '兒': '儿',
    '電': '电', '腦': '脑', '買': '买', '賣': '卖', '飛': '飞', '機': '机', '這': '这',
    '個': '个', '們': '们', '對': '对', '沒': '没', '關': '关', '係': '系', '謝': '谢',
    '師': '师', '說': '说', '話': '话', '聽': '听', '讀': '读', '寫': '写', '開': '开',
    '見': '见', '進': '进', '過': '过', '還': '还', '從': '从', '讓': '让', '給': '给',
    '幫': '帮', '準': '准', '備': '备', '問': '问', '題': '题', '決': '决', '環': '环',
    '習': '习', '慣': '惯', '辦': '办', '體': '体', '氣': '气', '熱': '热', '愛': '爱',
    '貓': '猫', '書': '书', '車': '车', '長': '长', '時': '时', '間': '间', '經': '经',
    '樣': '样', '為': '为', '與': '与', '嗎': '吗', '來': '来', '東': '东', '兩': '两',
    '歲': '岁', '號': '号', '錢': '钱', '飯': '饭', '麵': '面', '條': '条', '紅': '红',
    '藍': '蓝', '貴': '贵', '舊': '旧', '遠': '远', '離': '离', '場': '场', '鐵': '铁',
    '傘': '伞', '雖': '虽', '認': '认', '識': '识', '興': '兴', '請': '请', '醫': '医',
    '院': '院', '賓': '宾', '館': '馆', '試': '试', '運': '运', '動': '动', '乾': '干',
    '淨': '净', '應': '应', '該': '该', '萬': '万', '裡': '里', '韓': '韩', '飲': '饮',
    '覺': '觉', '會': '会', '親': '亲', '隻': '只', '張': '张',
    '蘋': '苹', '網': '网', '邊': '边', '錯': '错', '鍛': '锻', '煉': '炼', '壞': '坏'
  };

  function toSimplifiedZh(str) {
    return String(str || '').replace(/[\u4E00-\u9FFF]/g, function (ch) {
      return TRAD_TO_SIMP[ch] || ch;
    });
  }

  function kataToHira(str) {
    return String(str || '').replace(/[\u30A1-\u30F6]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0x60);
    });
  }

  function stripPunct(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[。，、？！；：·…,.?!;:'"“”‘’()（）\[\]\-~〜ー\s]/g, '');
  }

  function canonZh(str) {
    return stripPunct(toSimplifiedZh(str))
      .replace(/哪儿/g, '哪里')
      .replace(/这儿/g, '这里')
      .replace(/那儿/g, '那里')
      .replace(/一点儿/g, '一点')
      .replace(/有点儿/g, '有点')
      .replace(/不客气/g, '不用谢');
  }

  function hasPinyinTone(str) {
    return /[1-5]/.test(str) || /[\u0100-\u01FF\u0300-\u036Fǖǘǚǜ]/.test(String(str || '').normalize('NFD'));
  }

  function detectPinyinSyllableTone(syllable) {
    const str = String(syllable || '').normalize('NFC');
    const digitMatch = str.match(/([1-5])$/);
    if (digitMatch) {
      const n = Number(digitMatch[1]);
      return n === 5 ? 0 : n;
    }
    const Engine = window.LingoApp && window.LingoApp.Engine;
    if (Engine && typeof Engine.detectSyllableTone === 'function') {
      return Engine.detectSyllableTone(str);
    }
    if (/[āēīōūǖĀĒĪŌŪǕ]/.test(str)) return 1;
    if (/[áéíóúǘÁÉÍÓÚǗ]/.test(str)) return 2;
    if (/[ǎěǐǒǔǚǍĚǏǑǓǙ]/.test(str)) return 3;
    if (/[àèìòùǜÀÈÌÒÙǛ]/.test(str)) return 4;
    return 0;
  }

  function splitPinyinSyllablesWithTones(str) {
    const clean = String(str || '').normalize('NFC').toLowerCase();
    const parts = clean.split(/[\s'’‘\/\-。，、？！；：·…,.?!;:"“”()（）\[\]~〜]+/).filter(Boolean);
    const out = [];
    const V = 'aāáǎàeēéěèiīíǐìoōóǒòuūúǔùüǖǘǚǜv';
    const re = new RegExp(
      '(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?' +
      '(?:i[' + V + ']ng|u[' + V + ']ng|[' + V + ']{1,3})' +
      '(?:ng(?![aāáǎàeēéěèiīíǐìoōóǒòuūúǔùüǖǘǚǜvr])|n(?![aāáǎàeēéěèiīíǐìoōóǒòuūúǔùüǖǘǚǜvg])|r(?![aāáǎàeēéěèiīíǐìoōóǒòuūúǔùüǖǘǚǜv]))?' +
      '[1-5]?',
      'g'
    );
    parts.forEach(function (part) {
      const m = part.match(re);
      if (m) m.forEach(function (syl) { out.push(syl); });
    });
    return out;
  }

  function comparePinyinTones(userStr, refReading) {
    const uSyls = splitPinyinSyllablesWithTones(userStr);
    const rSyls = splitPinyinSyllablesWithTones(refReading);
    const len = Math.min(uSyls.length, rSyls.length);
    const mismatches = [];
    for (let i = 0; i < len; i++) {
      const expectedTone = detectPinyinSyllableTone(rSyls[i]);
      if (expectedTone === 0) continue; // neutral tone skipped
      const gotTone = detectPinyinSyllableTone(uSyls[i]);
      if (gotTone !== expectedTone) {
        mismatches.push({
          userSyl: uSyls[i],
          refSyl: rSyls[i],
          gotTone: gotTone,
          expectedTone: expectedTone
        });
      }
    }
    return mismatches;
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
    const hira = kataToHira(str).toLowerCase();
    return hira
      .replace(/[。，、？！；：·…,.?!;:'"“”‘’()（）\[\]\-~〜\s]/g, '')
      .replace(/私/g, 'わたし')
      .replace(/貴方/g, 'あなた')
      .replace(/誰/g, 'だれ')
      .replace(/何処/g, 'どこ')
      .replace(/何時/g, 'なんじ')
      .replace(/何人/g, 'なんにん')
      .replace(/何曜日/g, 'なんようび')
      .replace(/何ですか/g, 'なんですか')
      .replace(/何の/g, 'なんの')
      .replace(/何を/g, 'なにを')
      .replace(/何が/g, 'なにが')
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
      .replace(/来月/g, 'らいげつ')
      .replace(/来週/g, 'らいしゅう')
      .replace(/来ます/g, 'きます')
      .replace(/来まし/g, 'きまし')
      .replace(/来て/g, 'きて')
      .replace(/来ない/g, 'こない')
      .replace(/見ます/g, 'みます')
      .replace(/見まし/g, 'みまし')
      .replace(/見て/g, 'みて')
      .replace(/見ない/g, 'みない')
      .replace(/見ること/g, 'みること')
      .replace(/好き/g, 'すき')
      .replace(/食べ/g, 'たべ')
      .replace(/飲み/g, 'のみ')
      .replace(/行き/g, 'いき')
      .replace(/買い/g, 'かい')
      .replace(/話し/g, 'はなし')
      .replace(/読み/g, 'よみ')
      .replace(/書き/g, 'かき');
  }

  function normJaRomaji(str) {
    const clean = String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/\bwo\b/g, 'o');
    return stripPunct(clean)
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

  function lcsRatio(a, b) {
    if (!a || !b) return 0;
    const m = a.length;
    const n = b.length;
    let prev = new Array(n + 1).fill(0);
    let curr = new Array(n + 1).fill(0);
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (a[i - 1] === b[j - 1]) curr[j] = prev[j - 1] + 1;
        else curr[j] = prev[j] >= curr[j - 1] ? prev[j] : curr[j - 1];
      }
      const tmp = prev;
      prev = curr;
      curr = tmp;
    }
    return (2 * prev[n]) / (m + n);
  }

  function orderedTokenMatch(normTokens, normInput) {
    if (!normTokens.length) return [];
    let cursor = 0;
    return normTokens.map(function (tk) {
      if (!tk) return false;
      const idx = normInput.indexOf(tk, cursor);
      if (idx !== -1) {
        cursor = idx + tk.length;
        return true;
      }
      return false;
    });
  }

  function hasZhNegation(str, latinMode) {
    if (latinMode) {
      const spaced = String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[1-5]/g, '')
        .replace(/\b(bu\s*cuo|bu\s*hao\s*yisi|dui\s*bu\s*qi|cha\s*bu\s*duo|mei\s*guan\s*xi|bie\s*ren|bie\s*de|bu\s*ke\s*qi|bu\s*yong\s*xie|liao\s*bu\s*qi)\b/g, ' ');
      return /\b(bu|bushi|buyao|buxiang|buneng|buhui|mei|meiyou|bie)\b/.test(spaced);
    }
    const s = toSimplifiedZh(str)
      .replace(/不错|不好意思|对不起|差不多|没关系|别人|别的|不客气|不用谢|了不起/g, '');
    return /[不没别]/.test(s);
  }

  function hasJaNegation(str, latinMode) {
    if (latinMode) {
      const spaced = String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/kamo\s*shire(nai|masen)/g, ' ')
        .replace(/\b(sumimasen|suimasen|sukunai|abunai|tarinai|kitanai|tsumaranai|tumaranai)\b/g, ' ');
      return /\b(nai|masen|nakatta|ja\s*arimasen|dewa\s*arimasen)\b/.test(spaced) ||
        /(masen|arimasen|nakatta)\b/.test(spaced);
    }
    const hira = kataToHira(str)
      .replace(/すみません|すいません|少ない|すくない|危ない|あぶない|足りない|たりない|汚い|きたない|つまらない|かもしれない|かもしれません/g, '');
    return /(ない|ません|なかった|ませんでした|じゃありません|ではありません)/.test(hira);
  }

  function gradeComposition(userInput, item, courseId, options) {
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

    const isStrict = Boolean(options && options.strict);
    const tokens = Array.isArray(item.tokens) ? item.tokens : [];
    const altObjs = (item.alts || []).map(normalizeAlt).filter(Boolean);
    const activeAlts = isStrict ? [] : altObjs;
    const targetList = [item.target].concat(activeAlts.map(function (a) { return a.target; })).filter(Boolean);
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
      const readingList = [item.reading, item.romaji];
      activeAlts.forEach(function (a) {
        if (a.reading) readingList.push(a.reading);
        if (a.romaji) readingList.push(a.romaji);
      });
      const validReadingList = readingList.filter(Boolean);
      const matchedReadings = inPin ? validReadingList.filter(function (r) { return normPinyin(r) === inPin; }) : [];
      const readingHit = matchedReadings.length > 0;
      if (readingHit) {
        const toned = hasPinyinTone(raw);
        if (toned) {
          const tonedRefs = matchedReadings.filter(function (r) { return hasPinyinTone(r); });
          if (tonedRefs.length > 0) {
            let bestMismatches = null;
            tonedRefs.forEach(function (refR) {
              const mm = comparePinyinTones(raw, refR);
              if (bestMismatches === null || mm.length < bestMismatches.length) {
                bestMismatches = mm;
              }
            });
            if (bestMismatches && bestMismatches.length > 0) {
              const wrongCnt = bestMismatches.length;
              const toneScore = Math.max(65, 90 - wrongCnt * 10);
              const mmList = bestMismatches.map(function (m) {
                return m.userSyl + ' → ' + m.refSyl + '(' + m.expectedTone + '성)';
              }).join(', ');
              return {
                passed: false,
                status: 'close',
                toneMismatch: true,
                score: toneScore,
                input: raw,
                heading: '성조 ' + wrongCnt + '개를 확인하세요',
                detail: '성조가 다른 음절: ' + mmList,
                tokenDiff: tokens.map(function (tk) { return { text: tk, matched: true }; })
              };
            }
          }
        }
        return {
          passed: true,
          status: 'reading_match',
          score: toned ? 95 : 90,
          input: raw,
          heading: toned ? '정답입니다! (병음 표기 인정)' : '정답입니다! (성조 미확인 · 병음 인정)',
          detail: toned
            ? '병음과 어순이 정확합니다. 아래 한자 정표기도 함께 눈으로 익혀 보세요.'
            : '병음 철자와 어순은 정확합니다. 성조는 채점되지 않았으니 아래 성조·한자 정표기를 함께 확인해 보세요.',
          tokenDiff: tokens.map(function (tk) { return { text: tk, matched: true }; })
        };
      }

      if (isStrict && altObjs.length) {
        const hitAltZh = altObjs.some(function (a) {
          return canonZh(a.target) === inCanon ||
            (inPin && ((a.reading && normPinyin(a.reading) === inPin) || (a.romaji && normPinyin(a.romaji) === inPin)));
        });
        if (hitAltZh) {
          return {
            passed: false,
            status: 'close',
            score: 85,
            input: raw,
            heading: '거의 맞았어요! (표현 차이)',
            detail: '들은 문장과 표현이 다릅니다',
            tokenDiff: tokens.map(function (tk) { return { text: tk, matched: true }; })
          };
        }
      }

      const tokenNorms = tokens.map(function (tk) {
        if (latinMode) {
          const tkRead = getTokenReading('zh', tk);
          return tkRead ? normPinyin(tkRead) : '';
        }
        return canonZh(tk);
      });
      const inputForTokens = latinMode ? inPin : inCanon;
      const orderedHits = orderedTokenMatch(tokenNorms, inputForTokens);
      const tokenDiff = tokens.map(function (tk, idx) {
        return { text: tk, matched: Boolean(orderedHits[idx]) };
      });

      const hitCount = tokenDiff.filter(function (d) { return d.matched; }).length;
      const orderedRatio = tokenDiff.length ? hitCount / tokenDiff.length : 0;
      const lcsScore = latinMode
        ? lcsRatio(inPin, normPinyin(item.reading || item.romaji || ''))
        : lcsRatio(inCanon, canonZh(item.target));
      let score = Math.min(95, Math.round(lcsScore * 60 + orderedRatio * 40));

      const negMismatch = hasZhNegation(raw, latinMode) !== hasZhNegation(item.target, false);
      if (negMismatch) {
        score = Math.min(score, 55);
        return {
          passed: false,
          status: 'wrong',
          score: score,
          input: raw,
          heading: '긍정·부정 의미가 반대입니다',
          detail: '부정 표현(不/没/别) 유무가 모범 문장과 다릅니다. 문장 의미를 다시 확인해 보세요.',
          tokenDiff: tokenDiff
        };
      }

      if (score >= 65) {
        return {
          passed: false,
          status: 'close',
          score: score,
          input: raw,
          heading: '거의 맞았어요! (' + score + '%)',
          detail: '핵심 단어와 어순이 대부분 맞습니다. 빠진 표현만 보완하거나, 자연스러운 다른 표현이라면 직접 정답 인정할 수 있어요.',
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
        (item.reading && stripPunct(item.target) !== stripPunct(item.reading) && stripPunct(raw) === stripPunct(item.reading)) ||
        activeAlts.some(function (a) {
          return a.reading && stripPunct(a.target) !== stripPunct(a.reading) && stripPunct(raw) === stripPunct(a.reading);
        })
      );
      if (pureReadingMatch) {
        return {
          passed: true,
          status: 'reading_match',
          score: 95,
          input: raw,
          heading: '정답입니다! (읽기 표기 인정)',
          detail: '가나 표기가 정확합니다. 한자 정표기도 함께 확인해 보세요.',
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

    const jaReadCandidates = [item.reading].concat(activeAlts.map(function (a) { return a.reading; })).filter(Boolean);
    const jaRomCandidates = [item.romaji].concat(activeAlts.map(function (a) { return a.romaji; })).filter(Boolean);
    const jaRomIn = normJaRomaji(raw);
    const jaReadingHit = (jaCanon && jaReadCandidates.some(function (r) { return canonJa(r) === jaCanon; })) ||
      (jaRomIn && jaRomCandidates.some(function (rm) { return normJaRomaji(rm) === jaRomIn; }));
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

    if (isStrict && altObjs.length) {
      const hitAltJa = altObjs.some(function (a) {
        return canonJa(a.target) === jaCanon ||
          (a.reading && canonJa(a.reading) === jaCanon) ||
          (jaRomIn && a.romaji && normJaRomaji(a.romaji) === jaRomIn);
      });
      if (hitAltJa) {
        return {
          passed: false,
          status: 'close',
          score: 85,
          input: raw,
          heading: '거의 맞았어요! (표현 차이)',
          detail: '들은 문장과 표현이 다릅니다',
          tokenDiff: tokens.map(function (tk) { return { text: tk, matched: true }; })
        };
      }
    }

    const jaTokenNorms = tokens.map(function (tk) {
      const tkRead = getTokenReading('ja', tk);
      if (latinMode) return tkRead ? normJaRomaji(tkRead) : '';
      return canonJa(tk) || (tkRead ? canonJa(tkRead) : '');
    });
    const jaInputForTokens = latinMode ? jaRomIn : jaCanon;
    const jaOrderedHits = orderedTokenMatch(jaTokenNorms, jaInputForTokens);
    const jaTokenDiff = tokens.map(function (tk, idx) {
      if (jaOrderedHits[idx]) return { text: tk, matched: true };
      const tkRead = getTokenReading('ja', tk);
      if (!latinMode && tkRead) {
        return { text: tk, matched: jaCanon.indexOf(canonJa(tkRead)) !== -1 };
      }
      return { text: tk, matched: false };
    });

    const jaHitCount = jaTokenDiff.filter(function (d) { return d.matched; }).length;
    const jaOrderedRatio = jaTokenDiff.length ? jaHitCount / jaTokenDiff.length : 0;
    const jaLcs = latinMode
      ? lcsRatio(jaRomIn, normJaRomaji(item.romaji || ''))
      : lcsRatio(jaCanon, canonJa(item.target));
    let jaScore = Math.min(95, Math.round(jaLcs * 60 + jaOrderedRatio * 40));

    const jaNegMismatch = hasJaNegation(raw, latinMode) !== hasJaNegation(item.target, false);
    if (jaNegMismatch) {
      jaScore = Math.min(jaScore, 55);
      return {
        passed: false,
        status: 'wrong',
        score: jaScore,
        input: raw,
        heading: '긍정·부정 의미가 반대입니다',
        detail: '부정 표현(ない/ません) 유무가 모범 문장과 다릅니다. 문장 뜻을 다시 확인해 보세요.',
        tokenDiff: jaTokenDiff
      };
    }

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
