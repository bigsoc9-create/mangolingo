window.LingoApp = window.LingoApp || {};

// 실전 상황 회화 18편 (중국어 9편 + 일본어 9편, 각 6~8턴 + 이해 퀴즈 2문항)
window.LingoApp.DIALOGUES = {
  zh: [
    {
      id: 'zh-dlg-1',
      sectionId: 's1',
      level: 'HSK 1',
      title: '첫 인사와 국적 묻기',
      situation: '캠퍼스 신입생 오리엔테이션에서 처음 만난 중국인 친구와 인사합니다.',
      lines: [
        { speaker: 'A', role: '민수', target: '你好！你叫什么名字？', reading: 'Nǐ hǎo! Nǐ jiào shénme míngzi?', ko: '안녕하세요! 이름이 무엇인가요?' },
        { speaker: 'B', role: '왕리', target: '你好！我叫王丽。你呢？', reading: 'Nǐ hǎo! Wǒ jiào Wáng Lì. Nǐ ne?', ko: '안녕하세요! 저는 왕리라고 해요. 당신은요?' },
        { speaker: 'A', role: '민수', target: '我叫朴敏秀，我是韩国人。', reading: 'Wǒ jiào Piáo Mǐnxiù, wǒ shì Hánguórén.', ko: '저는 박민수이고, 한국 사람이에요.' },
        { speaker: 'B', role: '왕리', target: '认识你很高兴！你是大学生吗？', reading: 'Rènshi nǐ hěn gāoxìng! Nǐ shì dàxuéshēng ma?', ko: '만나서 정말 반가워요! 대학생인가요?' },
        { speaker: 'A', role: '민수', target: '是的，我在北京学习汉语。', reading: 'Shì de, wǒ zài Běijīng xuéxí Hànyǔ.', ko: '네, 저는 베이징에서 중국어를 공부해요.' },
        { speaker: 'B', role: '왕리', target: '太好了！以后我们一起学习吧。', reading: 'Tài hǎo le! Yǐhòu wǒmen yìqǐ xuéxí ba.', ko: '정말 잘됐네요! 앞으로 우리 같이 공부해요.' }
      ],
      quiz: [
        {
          prompt: '민수가 베이징에 있는 이유는 무엇인가요?',
          choices: ['중국어 공부를 하려고', '회사 출장 때문에', '가족 여행을 와서', '중국 요리를 배우려고'],
          correctIndex: 0,
          explain: '민수는 "我在北京学习汉语(베이징에서 중국어를 공부해요)"라고 말했습니다.'
        },
        {
          prompt: '대화 끝에 왕리가 제안한 내용은 무엇인가요?',
          choices: ['내일 점심을 먹자', '앞으로 함께 공부하자', '지하철역을 안내해 줄게', '한국어를 가르쳐 줘'],
          correctIndex: 1,
          explain: '"以后我们一起学习吧"는 "앞으로 함께 공부하자"라는 제안입니다.'
        }
      ]
    },
    {
      id: 'zh-dlg-2',
      sectionId: 's1',
      level: 'HSK 1',
      title: '카페에서 음료 주문하기',
      situation: '오후에 동네 찻집·카페에서 차와 커피를 주문합니다.',
      lines: [
        { speaker: 'A', role: '점원', target: '欢迎光临！请问您喝点儿什么？', reading: 'Huānyíng guānglín! Qǐngwèn nín hē diǎnr shénme?', ko: '어서 오세요! 무엇을 좀 마시겠어요?' },
        { speaker: 'B', role: '손님', target: '我要一杯热茶。朋友想喝咖啡。', reading: 'Wǒ yào yì bēi rè chá. Péngyou xiǎng hē kāfēi.', ko: '저는 따뜻한 차 한 잔 주세요. 친구는 커피를 마시고 싶어 해요.' },
        { speaker: 'A', role: '점원', target: '好的，咖啡要大杯还是小杯？', reading: 'Hǎo de, kāfēi yào dà bēi háishi xiǎo bēi?', ko: '네, 커피는 큰 잔으로 드릴까요, 작은 잔으로 드릴까요?' },
        { speaker: 'B', role: '손님', target: '大杯的吧。一共多少钱？', reading: 'Dà bēi de ba. Yígòng duōshao qián?', ko: '큰 잔으로 주세요. 모두 얼마인가요?' },
        { speaker: 'A', role: '점원', target: '茶十五块，咖啡二十五块，一共四十块。', reading: 'Chá shíwǔ kuài, kāfēi èrshíwǔ kuài, yígòng sìshí kuài.', ko: '차 15위안, 커피 25위안 해서 총 40위안입니다.' },
        { speaker: 'B', role: '손님', target: '可以刷卡吗？', reading: 'Kěyǐ shuākǎ ma?', ko: '카드 결제 가능한가요?' },
        { speaker: 'A', role: '점원', target: '可以，请在这里刷卡。谢谢！', reading: 'Kěyǐ, qǐng zài zhèlǐ shuākǎ. Xièxie!', ko: '네, 여기에서 결제하시면 됩니다. 감사합니다!' }
      ],
      quiz: [
        {
          prompt: '손님이 주문한 음료 두 가지는 무엇인가요?',
          choices: ['우유와 주스', '따뜻한 차와 큰 잔 커피', '아이스티와 물', '작은 잔 커피 두 잔'],
          correctIndex: 1,
          explain: '"我要一杯热茶", "大杯的吧(커피 큰 잔)"로 주문했습니다.'
        },
        {
          prompt: '음료 두 잔의 총 가격은 얼마인가요?',
          choices: ['25위안', '35위안', '40위안', '50위안'],
          correctIndex: 2,
          explain: '차 15위안 + 커피 25위안 = 一共四十块(40위안)입니다.'
        }
      ]
    },
    {
      id: 'zh-dlg-3',
      sectionId: 's1',
      level: 'HSK 1',
      title: '주말 약속 시간 정하기',
      situation: '친구와 내일 몇 시에 어디서 만날지 전화로 약속을 잡습니다.',
      lines: [
        { speaker: 'A', role: '샤오밍', target: '明天是星期六，你有时间吗？', reading: 'Míngtiān shì xīngqīliù, nǐ yǒu shíjiān ma?', ko: '내일 토요일인데 시간 있니?' },
        { speaker: 'B', role: '수진', target: '有时间！上午我在家看书，下午没事。', reading: 'Yǒu shíjiān! Shàngwǔ wǒ zài jiā kàn shū, xiàwǔ méi shì.', ko: '시간 있어! 오전엔 집에서 책 읽고 오후엔 별일 없어.' },
        { speaker: 'A', role: '샤오밍', target: '那我们下午两点去看电影，好吗？', reading: 'Nà wǒmen xiàwǔ liǎng diǎn qù kàn diànyǐng, hǎo ma?', ko: '그럼 우리 오후 2시에 영화 보러 갈까?' },
        { speaker: 'B', role: '수진', target: '好啊！我们在哪儿见面？', reading: 'Hǎo a! Wǒmen zài nǎr jiànmiàn?', ko: '좋아! 우리 어디서 만날까?' },
        { speaker: 'A', role: '샤오밍', target: '一点半在学校门口见面吧。', reading: 'Yī diǎn bàn zài xuéxiào ménkǒu jiànmiàn ba.', ko: '1시 반에 학교 정문에서 만나자.' },
        { speaker: 'B', role: '수진', target: '没问题，明天一点半见！', reading: 'Méi wèntí, míngtiān yī diǎn bàn jiàn!', ko: '문제없어, 내일 1시 반에 봐!' }
      ],
      quiz: [
        {
          prompt: '두 사람은 내일 몇 시에 어디서 만나기로 했나요?',
          choices: ['오전 10시 도서관', '오후 1시 반 학교 정문', '오후 2시 영화관 앞', '오후 3시 카페'],
          correctIndex: 1,
          explain: '"一点半在学校门口见面吧"에서 오후 1시 반 학교 정문으로 정했습니다.'
        },
        {
          prompt: '수진이는 내일 오전에 무엇을 하나요?',
          choices: ['아르바이트', '집에서 독서', '베이징 여행', '운동'],
          correctIndex: 1,
          explain: '"上午我在家看书(오전에 집에서 책을 본다)"라고 했습니다.'
        }
      ]
    },
    {
      id: 'zh-dlg-4',
      sectionId: 's2',
      level: 'HSK 2',
      title: '옷 가게에서 사이즈·할인 묻기',
      situation: '백화점 옷 가게에서 셔츠를 입어 보고 가격을 흥정·문의합니다.',
      lines: [
        { speaker: 'A', role: '손님', target: '请问，这件白色的衬衫多少钱？', reading: 'Qǐngwèn, zhè jiàn báisè de chènshān duōshao qián?', ko: '저기요, 이 하얀색 셔츠 얼마인가요?' },
        { speaker: 'B', role: '점원', target: '这件二百八十块，现在打八折。', reading: 'Zhè jiàn èrbǎi bāshí kuài, xiànzài dǎ bā zhé.', ko: '이건 280위안인데, 지금 20% 할인 중이에요.' },
        { speaker: 'A', role: '손님', target: '我可以试穿一下吗？', reading: 'Wǒ kěyǐ shìchuān yíxià ma?', ko: '잠깐 입어 봐도 될까요?' },
        { speaker: 'B', role: '점원', target: '当然可以，试衣间在右边。您穿多大号的？', reading: 'Dāngrán kěyǐ, shìyījiān zài yòubiān. Nín chuān duō dà hào de?', ko: '물론이죠, 탈의실은 오른쪽에 있어요. 어떤 사이즈 입으세요?' },
        { speaker: 'A', role: '손님', target: '中号的有点儿小，有没有大一点儿的？', reading: 'Zhōnghào de yǒudiǎnr xiǎo, yǒu méiyǒu dà yìdiǎnr de?', ko: '미디엄이 조금 작네요, 조금 더 큰 사이즈 있나요?' },
        { speaker: 'B', role: '점원', target: '有的，请试试这件大号的。', reading: 'Yǒu de, qǐng shìshi zhè jiàn dàhào de.', ko: '네 있어요, 이 큰 사이즈를 입어 보세요.' },
        { speaker: 'A', role: '손님', target: '这件非常合适！我买这件。', reading: 'Zhè jiàn fēicháng héshì! Wǒ mǎi zhè jiàn.', ko: '이건 정말 딱 맞네요! 이걸로 살게요.' }
      ],
      quiz: [
        {
          prompt: '중국어 표현 "打八折(dǎ bā zhé)"는 무슨 뜻인가요?',
          choices: ['8% 할인한다', '정가의 80% 가격(20% 할인)', '8개 사면 1개 무료', '오후 8시에 마감'],
          correctIndex: 1,
          explain: '중국어 할인 표기는 "남는 비율"로 말하므로 八折는 80% 가격, 즉 20% 할인입니다.'
        },
        {
          prompt: '손님이 처음 입어 본 미디엄(中号) 사이즈는 어땠나요?',
          choices: ['너무 컸다', '조금 작았다', '색깔이 마음에 안 들었다', '소매가 너무 길었다'],
          correctIndex: 1,
          explain: '"中号的有点儿小(미디엄이 조금 작아요)"라고 했습니다.'
        }
      ]
    },
    {
      id: 'zh-dlg-5',
      sectionId: 's2',
      level: 'HSK 2',
      title: '지하철 갈아타며 길 묻기',
      situation: '박물관에 가기 위해 역무원에게 지하철 노선과 환승역을 물어봅니다.',
      lines: [
        { speaker: 'A', role: '여행객', target: '打扰一下，去国家博物馆怎么走？', reading: 'Dǎrǎo yíxià, qù Guójiā Bówùguǎn zěnme zǒu?', ko: '실례합니다, 국가박물관에 어떻게 가나요?' },
        { speaker: 'B', role: '역무원', target: '您从这儿坐地铁二号线，到东单站换乘。', reading: 'Nín cóng zhèr zuò dìtiě èr hào xiàn, dào Dōngdān zhàn huànchéng.', ko: '여기서 지하철 2호선을 타고 둥단역에서 갈아타세요.' },
        { speaker: 'A', role: '여행객', target: '换乘几号线呢？', reading: 'Huànchéng jǐ hào xiàn ne?', ko: '몇 호선으로 갈아타나요?' },
        { speaker: 'B', role: '역무원', target: '换乘一号线，再坐两站就到了。', reading: 'Huànchéng yī hào xiàn, zài zuò liǎng zhàn jiù dào le.', ko: '1호선으로 갈아탄 뒤 두 정거장 더 가면 도착합니다.' },
        { speaker: 'A', role: '여행객', target: '大约需要多长时间？', reading: 'Dàyuē xūyào duō cháng shíjiān?', ko: '대략 시간이 얼마나 걸릴까요?' },
        { speaker: 'B', role: '역무원', target: '坐地铁很快，二十分钟左右就能到。', reading: 'Zuò dìtiě hěn kuài, èrshí fēnzhōng zuǒyòu jiù néng dào.', ko: '지하철 타면 빨라서 20분 정도면 도착할 수 있어요.' },
        { speaker: 'A', role: '여행객', target: '明白了，非常感谢！', reading: 'Míngbai le, fēicháng gǎnxiè!', ko: '알겠습니다, 대단히 감사합니다!' }
      ],
      quiz: [
        {
          prompt: '둥단역(东单站)에서 갈아탄 뒤 몇 정거장을 더 가야 하나요?',
          choices: ['한 정거장', '두 정거장', '세 정거장', '네 정거장'],
          correctIndex: 1,
          explain: '"再坐两站就到了(두 정거장 더 타면 도착해요)"라고 안내했습니다.'
        },
        {
          prompt: '지하철로 이동하는 데 걸리는 예상 시간은?',
          choices: ['약 5분', '약 10분', '약 20분', '약 40분'],
          correctIndex: 2,
          explain: '"二十分钟左右(20분 전후)"라고 답했습니다.'
        }
      ]
    },
    {
      id: 'zh-dlg-6',
      sectionId: 's2',
      level: 'HSK 2',
      title: '중식당에서 주문하고 계산하기',
      situation: '친구와 식당에 들어가 추천 요리를 주문하고 덜 맵게 해 달라고 부탁합니다.',
      lines: [
        { speaker: 'A', role: '지은', target: '这家饭馆的菜听说很有名，我们点什么好？', reading: 'Zhè jiā fànguǎn de cài tīngshuō hěn yǒumíng, wǒmen diǎn shénme hǎo?', ko: '이 식당 요리가 꽤 유명하대, 우리 뭘 시킬까?' },
        { speaker: 'B', role: '하오란', target: '我推荐宫保鸡丁和西红柿炒鸡蛋。你能吃辣吗？', reading: 'Wǒ tuījiàn Gōngbǎo jīdīng hé xīhóngshì chǎo jīdàn. Nǐ néng chī là ma?', ko: '궁보계정이랑 토마토 달걀볶음을 추천해. 매운 거 먹을 수 있어?' },
        { speaker: 'A', role: '지은', target: '不太能吃辣，能不能让厨师少放点儿辣椒？', reading: 'Bú tài néng chī là, néng bu néng ràng chúshī shǎo fàng diǎnr làjiāo?', ko: '매운 걸 잘 못 먹는데, 요리사분께 고추를 조금만 넣어 달라고 할 수 있을까?' },
        { speaker: 'B', role: '하오란', target: '没问题！服务员，麻烦少放一点儿辣。', reading: 'Méi wèntí! Fúwùyuán, máfan shǎo fàng yìdiǎnr là.', ko: '물론이지! 저기요, 죄송하지만 고추 좀 적게 넣어 주세요.' },
        { speaker: 'A', role: '지은', target: '再来两碗米饭和一瓶矿泉水，谢谢。', reading: 'Zài lái liǎng wǎn mǐfàn hé yì píng kuàngquánshuǐ, xièxie.', ko: '공깃밥 두 그릇이랑 생수 한 병도 주세요, 감사합니다.' },
        { speaker: 'B', role: '하오란', target: '今天我请客，你别客气！', reading: 'Jīntiān wǒ qǐngkè, nǐ bié kèqi!', ko: '오늘은 내가 쏠게, 사양하지 마!' }
      ],
      quiz: [
        {
          prompt: '지은이가 식당 측에 부탁한 요청 사항은 무엇인가요?',
          choices: ['빨리 나오게 해 주세요', '고추(매운맛)를 적게 넣어 주세요', '포장해 주세요', '얼음물을 더 주세요'],
          correctIndex: 1,
          explain: '"少放一点儿辣椒/辣(고추를 조금 적게 넣다)"를 부탁했습니다.'
        },
        {
          prompt: '"今天我请客"는 무슨 의미인가요?',
          choices: ['오늘은 내가 손님이다', '오늘은 내가 대접하겠다(낼게)', '오늘은 식당이 휴무다', '오늘 예약이 꽉 찼다'],
          correctIndex: 1,
          explain: '"请客(qǐngkè)"는 한턱내다, 식사 대금을 계산하다는 뜻입니다.'
        }
      ]
    },
    {
      id: 'zh-dlg-7',
      sectionId: 's3',
      level: 'HSK 3',
      title: '병원을 찾아 증상 설명하기',
      situation: '감기 기운과 열 때문에 병원에서 의사에게 증상을 설명합니다.',
      lines: [
        { speaker: 'A', role: '의사', target: '请坐。你哪儿不舒服？', reading: 'Qǐng zuò. Nǐ nǎr bù shūfu?', ko: '앉으세요. 어디가 불편하신가요?' },
        { speaker: 'B', role: '환자', target: '从昨天晚上开始，我一直咳嗽，而且有点儿发烧。', reading: 'Cóng zuótiān wǎnshang kāishǐ, wǒ yìzhí késou, érqiě yǒudiǎnr fāshāo.', ko: '어제저녁부터 계속 기침이 나고 열도 조금 있어요.' },
        { speaker: 'A', role: '의사', target: '量过体温了吗？多少度？', reading: 'Liángguo tǐwēn le ma? Duōshao dù?', ko: '체온은 재 보셨나요? 몇 도인가요?' },
        { speaker: 'B', role: '환자', target: '早上量的时候是三十八度二，嗓子也很疼。', reading: 'Zǎoshang liáng de shíhou shì sānshíbā dù èr, sǎngzi yě hěn téng.', ko: '아침에 쟀을 때 38.2도였고 목도 많이 아파요.' },
        { speaker: 'A', role: '의사', target: '是普通感冒，不用太担心。我给你开点儿药。', reading: 'Shì pǔtōng gǎnmào, búyòng tài dānxīn. Wǒ gěi nǐ kāi diǎnr yào.', ko: '일반 감기이니 너무 걱정 마세요. 약을 좀 처방해 드릴게요.' },
        { speaker: 'B', role: '환자', target: '这个药一天吃几次？饭前吃还是饭后吃？', reading: 'Zhège yào yìtiān chī jǐ cì? Fàn qián chī háishi fàn hòu chī?', ko: '이 약은 하루에 몇 번 먹나요? 식전인가요 식후인가요?' },
        { speaker: 'A', role: '의사', target: '一天三次，每次两片，饭后吃。多喝水，好好休息！', reading: 'Yìtiān sān cì, měi cì liǎng piàn, fàn hòu chī. Duō hē shuǐ, hǎohāo xiūxi!', ko: '하루 세 번, 한 번에 두 알씩 식후에 드세요. 물 많이 드시고 푹 쉬세요!' }
      ],
      quiz: [
        {
          prompt: '환자의 아침 체온은 몇 도였나요?',
          choices: ['36.8도', '37.5도', '38.2도', '39.0도'],
          correctIndex: 2,
          explain: '"三十八度二"는 38.2도를 말합니다.'
        },
        {
          prompt: '의사가 지시한 정확한 복약 방법은 무엇인가요?',
          choices: ['하루 2번 식전 1알', '하루 3번 식후 2알', '하루 3번 식전 2알', '자기 전에 1알'],
          correctIndex: 1,
          explain: '"一天三次，每次两片，饭后吃(하루 3회, 회당 2알, 식후)"입니다.'
        }
      ]
    },
    {
      id: 'zh-dlg-8',
      sectionId: 's3',
      level: 'HSK 3',
      title: '은행 계좌 개설과 여권 확인',
      situation: '유학생이 중국 현지 은행에서 체크카드·계좌를 개설하려고 상담합니다.',
      lines: [
        { speaker: 'A', role: '유학생', target: '您好，我想办一张银行卡。', reading: 'Nínhǎo, wǒ xiǎng bàn yì zhāng yínhángkǎ.', ko: '안녕하세요, 은행 카드를 하나 발급받고 싶은데요.' },
        { speaker: 'B', role: '직원', target: '好的，请先把您的护照和学生证给我看一下。', reading: 'Hǎo de, qǐng xiān bǎ nín de hùzhào hé xuéshengzhèng gěi wǒ kàn yíxià.', ko: '네, 먼저 여권과 학생증을 저에게 보여 주세요.' },
        { speaker: 'A', role: '유학생', target: '给你。另外，手机号码也是中国本地的。', reading: 'Gěi nǐ. Lìngwài, shǒujī hàomǎ yě shì Zhōngguó běndì de.', ko: '여기요. 참고로 휴대폰 번호도 중국 현지 번호입니다.' },
        { speaker: 'B', role: '직원', target: '很好！请在这张表格上写一下您的姓名和电话。', reading: 'Hěn hǎo! Qǐng zài zhè zhāng biǎogé shàng xiě yíxià nín de xìngmíng hé diànhuà.', ko: '좋아요! 이 서식에 성함과 전화번호를 적어 주세요.' },
        { speaker: 'A', role: '유학생', target: '卡办好以后可以马上使用手机支付吗？', reading: 'Kǎ bànhǎo yǐhòu kěyǐ mǎshàng shǐyòng shǒujī zhīfù ma?', ko: '카드가 완성되면 바로 모바일 결제를 사용할 수 있나요?' },
        { speaker: 'B', role: '직원', target: '可以，绑定以后就能直接付款了。请设置六位密码。', reading: 'Kěyǐ, bǎngdìng yǐhòu jiù néng zhíjiē fùkuǎn le. Qǐng shèzhì liù wèi mìmǎ.', ko: '네, 앱에 연동하시면 바로 결제할 수 있습니다. 비밀번호 6자리를 설정해 주세요.' }
      ],
      quiz: [
        {
          prompt: '직원이 처음에 확인을 요청한 서류 두 가지는 무엇인가요?',
          choices: ['비자와 비행기 표', '여권과 학생증', '주민등록증과 운전면허증', '기숙사 계약서'],
          correctIndex: 1,
          explain: '"请先把您的护照和学生证给我看一下(여권과 학생증을 먼저 보여 주세요)"라고 했습니다.'
        },
        {
          prompt: '문장 "请把护照给我"에서 "把" 구문의 역할은?',
          choices: ['수동(~당하다)을 나타낸다', '비교(~보다)를 나타낸다', '목적어(여권)를 동사 앞으로 끌어와 처치를 강조한다', '과거 경험을 나타낸다'],
          correctIndex: 2,
          explain: '"把 + 목적어 + 동사 + 결과/대상" 구문은 대상을 어떻게 처리할지 강조합니다.'
        }
      ]
    },
    {
      id: 'zh-dlg-9',
      sectionId: 's3',
      level: 'HSK 3',
      title: '회사 회의 일정 조율하기',
      situation: '동료와 프로젝트 자료 준비 및 금요일 오후 회의 시간을 조율합니다.',
      lines: [
        { speaker: 'A', role: '이 팀장', target: '王经理，周五下午的会议时间能调一下吗？', reading: 'Wáng jīnglǐ, zhōuwǔ xiàwǔ de huìyì shíjiān néng tiáo yíxià ma?', ko: '왕 부장님, 금요일 오후 회의 시간을 조금 조정할 수 있을까요?' },
        { speaker: 'B', role: '왕 부장', target: '怎么了？你下午有别的安排吗？', reading: 'Zěnme le? Nǐ xiàwǔ yǒu biéde ānpái ma?', ko: '왜요? 오후에 다른 일정이 있으신가요?' },
        { speaker: 'A', role: '이 팀장', target: '不是我的问题，是因为客户的飞机下午两点才到。', reading: 'Bú shì wǒ de wèntí, shì yīnwèi kèhù de fēijī xiàwǔ liǎng diǎn cái dào.', ko: '제 문제가 아니라 고객 비행기가 오후 2시에야 도착해서요.' },
        { speaker: 'B', role: '왕 부장', target: '原来如此。那我们把会议改到四点怎么样？', reading: 'Yuánlái rúcǐ. Nà wǒmen bǎ huìyì gǎidào sì diǎn zěnmeyàng?', ko: '그렇군요. 그럼 회의를 4시로 옮기는 건 어떨까요?' },
        { speaker: 'A', role: '이 팀장', target: '四点完全可以！会议资料我已经准备好了。', reading: 'Sì diǎn wánquán kěyǐ! Huìyì zīliào wǒ yǐjīng zhǔnbèi hǎo le.', ko: '4시는 완벽합니다! 회의 자료는 제가 이미 다 준비해 두었어요.' },
        { speaker: 'B', role: '왕 부장', target: '太棒了，我马上去通知大家。', reading: 'Tài bàng le, wǒ mǎshàng qù tōngzhī dàjiā.', ko: '아주 좋네요, 제가 바로 모두에게 공지하겠습니다.' }
      ],
      quiz: [
        {
          prompt: '회의 시간을 늦추려던 실제 이유는 무엇인가요?',
          choices: ['회의 자료가 덜 끝나서', '이 팀장이 휴가여서', '고객 비행기가 오후 2시에 도착해서', '회의실 수리 때문'],
          correctIndex: 2,
          explain: '"因为客户的飞机下午两点才到(고객 비행기가 오후 2시에야 도착하기 때문)"라고 설명했습니다.'
        },
        {
          prompt: '두 사람이 최종 합의한 회의 시간은 몇 시인가요?',
          choices: ['오후 2시', '오후 3시', '오후 4시', '월요일 오전'],
          correctIndex: 2,
          explain: '"改到四点(4시로 변경)" → "四点完全可以(4시 좋아요)"로 확정했습니다.'
        }
      ]
    }
  ],
  ja: [
    {
      id: 'ja-dlg-1',
      sectionId: 's1',
      level: 'JLPT N5',
      title: '첫 만남 인사와 전공 소개',
      situation: '동아리 환영회에서 처음 만난 일본인 선배와 인사를 나눕니다.',
      lines: [
        { speaker: 'A', role: '지민', target: 'はじめまして。キム・ジミンです。', reading: 'はじめまして。キム・ジミンです。', ko: '처음 뵙겠습니다. 김지민입니다.' },
        { speaker: 'B', role: '타나카', target: 'はじめまして。田中です。一年生ですか。', reading: 'はじめまして。たなかです。いちねんせいですか。', ko: '처음 뵙겠습니다. 타나카입니다. 1학년인가요?' },
        { speaker: 'A', role: '지민', target: 'はい、そうです。経済を勉強しています。', reading: 'はい、そうです。けいざいを べんきょうしています。', ko: '네, 그렇습니다. 경제를 공부하고 있습니다.' },
        { speaker: 'B', role: '타나카', target: 'いいですね。日本語がとても上手ですね。', reading: 'いいですね。にほんごが とても じょうずですね。', ko: '좋네요. 일본어를 정말 잘하시네요.' },
        { speaker: 'A', role: '지민', target: 'いいえ、まだまだです。どうぞよろしくお願いします。', reading: 'いいえ、まだまだです。どうぞ よろしく おねがいします。', ko: '아니요, 아직 멀었습니다. 잘 부탁드립니다.' },
        { speaker: 'B', role: '타나카', target: 'こちらこそ、よろしくお願いします。', reading: 'こちらこそ、よろしく おねがいします。', ko: '저야말로 잘 부탁드립니다.' }
      ],
      quiz: [
        {
          prompt: '상대방이 "일본어를 잘하시네요"라고 칭찬했을 때 지민이가 한 겸손한 대답은?',
          choices: ['ありがとうございます、毎日話します', 'いいえ、まだまだです', 'すみません、わかりません', 'はい、上手です'],
          correctIndex: 1,
          explain: '일본어에서 칭찬을 겸손하게 사양할 때 "いいえ、まだまだです(아니요, 아직 멀었습니다)"를 자주 씁니다.'
        },
        {
          prompt: '지민이의 전공과 학년은 무엇인가요?',
          choices: ['1학년 · 경제학', '2학년 · 경제학', '1학년 · 일본문학', '3학년 · 컴퓨터공학'],
          correctIndex: 0,
          explain: '"一年生ですか → はい、そうです" 및 "経済を勉強しています"로 1학년 경제학 전공임을 알 수 있습니다.'
        }
      ]
    },
    {
      id: 'ja-dlg-2',
      sectionId: 's1',
      level: 'JLPT N5',
      title: '편의점에서 계산과 데우기 부탁',
      situation: '도쿄 편의점에서 주먹밥과 도시락을 고르고 계산대에서 결제합니다.',
      lines: [
        { speaker: 'A', role: '점원', target: 'いらっしゃいませ。お弁当は温めますか。', reading: 'いらっしゃいませ。おべんとうは あたためますか。', ko: '어서 오세요. 도시락은 데워 드릴까요?' },
        { speaker: 'B', role: '손님', target: 'はい、お願いします。このお茶もください。', reading: 'はい、おねがいします。この おちゃも ください。', ko: '네, 부탁합니다. 이 차도 주세요.' },
        { speaker: 'A', role: '점원', target: 'かしこまりました。レジ袋はいりますか。', reading: 'かしこまりました。レジぶくろは いりますか。', ko: '알겠습니다. 비닐봉투는 필요하신가요?' },
        { speaker: 'B', role: '손님', target: 'いいえ、大丈夫です。全部でいくらですか。', reading: 'いいえ、だいじょうぶです。ぜんぶで いくらですか。', ko: '아니요, 괜찮습니다. 전부 얼마인가요?' },
        { speaker: 'A', role: '점원', target: 'おにぎりと合わせて、七百二十円になります。', reading: 'おにぎりと あわせて、ななひゃく にじゅうえんに なります。', ko: '주먹밥까지 합쳐서 720엔입니다.' },
        { speaker: 'B', role: '손님', target: 'カードで払えますか。', reading: 'カードで はらえますか。', ko: '카드로 결제할 수 있나요?' },
        { speaker: 'A', role: '점원', target: 'はい、こちらにタッチしてください。', reading: 'はい、こちらに タッチしてください。', ko: '네, 여기에 태그해 주세요.' }
      ],
      quiz: [
        {
          prompt: '점원이 "おべんとうは あたためますか"라고 물었을 때 무슨 뜻인가요?',
          choices: ['젓가락이 필요하신가요?', '도시락은 데워 드릴까요?', '영수증 드릴까요?', '지금 드시고 가시나요?'],
          correctIndex: 1,
          explain: '"温める(あたためる)"는 따뜻하게 데우다라는 뜻의 필수 편의점 동사입니다.'
        },
        {
          prompt: '손님은 비닐봉투(レジ袋)를 받았나요?',
          choices: ['네, 큰 봉투를 샀다', '아니요, 괜찮다며 거절했다', '종이봉투로 바꿨다', '이미 집에 챙겨왔다'],
          correctIndex: 1,
          explain: '"いいえ、大丈夫です"는 일본어로 정중하게 "괜찮습니다(필요 없습니다)"라고 거절하는 표현입니다.'
        }
      ]
    },
    {
      id: 'ja-dlg-3',
      sectionId: 's1',
      level: 'JLPT N5',
      title: '주말 약속 잡기 (시간과 장소)',
      situation: '친구와 일요일에 만나서 라멘을 먹고 영화를 보기로 약속합니다.',
      lines: [
        { speaker: 'A', role: '유키', target: '今週の日曜日、一緒に映画を見ませんか。', reading: 'こんしゅうの にちようび、いっしょに えいがを みませんか。', ko: '이번 주 일요일에 같이 영화 보지 않을래요?' },
        { speaker: 'B', role: '민재', target: 'いいですね！何時に会いましょうか。', reading: 'いいですね！なんじに あいましょうか。', ko: '좋아요! 몇 시에 만날까요?' },
        { speaker: 'A', role: '유키', target: '映画は二時からですから、一時ごろ渋谷駅でどうですか。', reading: 'えいがは にじからですから、いちじごろ しぶやえきで どうですか。', ko: '영화가 2시부터니까 1시쯤 시부야역에서 어때요?' },
        { speaker: 'B', role: '민재', target: '一時ですね。映画の前に、お昼ご飯を食べますか。', reading: 'いちじですね。えいがの まえに、おひるごはんを たべますか。', ko: '1시군요. 영화 보기 전에 점심 먹을까요?' },
        { speaker: 'A', role: '유키', target: 'はい！駅の前においしいラーメン屋がありますよ。', reading: 'はい！えきの まえに おいしい ラーメンやが ありますよ。', ko: '네! 역 앞에 맛있는 라멘집이 있어요.' },
        { speaker: 'B', role: '민재', target: '楽しみです。じゃあ、日曜日の十二時半にしましょう！', reading: 'たのしみです。じゃあ、にちようびの じゅうにじはんに しましょう！', ko: '기대되네요. 그럼 일요일 12시 반으로 해요!' }
      ],
      quiz: [
        {
          prompt: '민재가 마지막에 제안한 최종 만나는 시간은 몇 시인가요?',
          choices: ['12시 정각', '12시 반', '1시 정각', '2시 정각'],
          correctIndex: 1,
          explain: '점심 식사까지 하기로 해서 "十二時半(12시 반)에 봅시다"로 앞당겼습니다.'
        },
        {
          prompt: '"見ませんか"와 "会いましょうか"의 차이로 올바른 것은?',
          choices: ['둘 다 과거형이다', '"~ませんか"는 완곡한 권유, "~ましょうか"는 함께 행동하자고 제안을 묻는다', '"~ませんか"는 거절이다', '"~ましょうか"는 명령이다'],
          correctIndex: 1,
          explain: '"~ませんか"는 "같이 ~하지 않을래요?", "~ましょうか"는 "(우리/내가) ~할까요?"입니다.'
        }
      ]
    },
    {
      id: 'ja-dlg-4',
      sectionId: 's2',
      level: 'JLPT N5',
      title: '식당에서 메뉴 추천받고 주문하기',
      situation: '일본 가정식 식당에 들어가 점원에게 추천 메뉴와 물 한 잔을 요청합니다.',
      lines: [
        { speaker: 'A', role: '점원', target: '何名様ですか。こちらへどうぞ。', reading: 'なんめいさまですか。こちらへ どうぞ。', ko: '몇 분이신가요? 이쪽으로 오세요.' },
        { speaker: 'B', role: '손님', target: '二人です。すみません、おすすめは何ですか。', reading: 'ふたりです。すみません、おすすめは なんですか。', ko: '두 명입니다. 죄송하지만 추천 메뉴가 뭔가요?' },
        { speaker: 'A', role: '점원', target: '今日のランチセットがとても人気ですよ。', reading: 'きょうの ランチセットが とても にんきですよ。', ko: '오늘의 런치 세트가 정말 인기가 많아요.' },
        { speaker: 'B', role: '손님', target: 'じゃあ、ランチセットを二つお願いします。', reading: 'じゃあ、ランチセットを ふたつ おねがいします。', ko: '그럼 런치 세트 두 개 부탁드립니다.' },
        { speaker: 'A', role: '점원', target: 'お飲み物はどうなさいますか。', reading: 'おのみものは どう なさいますか。', ko: '음료는 어떻게 하시겠어요?' },
        { speaker: 'B', role: '손님', target: 'お水をいただけますか。あと、ホットコーヒーを一つ。', reading: 'おみずを いただけますか。あと、ホットコーヒーを ひとつ。', ko: '물 좀 주실 수 있나요? 그리고 따뜻한 커피 한 잔요.' },
        { speaker: 'A', role: '점원', target: '少々お待ちくださいませ。', reading: 'しょうしょう おまちくださいませ。', ko: '잠시만 기다려 주세요.' }
      ],
      quiz: [
        {
          prompt: '손님 몇 명이 방문했고 무엇을 주문했나요?',
          choices: ['1명 · 라멘 1개', '2명 · 런치 세트 2개, 물, 따뜻한 커피 1잔', '3명 · 카레 3개', '2명 · 우동 2개와 맥주'],
          correctIndex: 1,
          explain: '"二人です", "ランチセットを二つ", "お水", "ホットコーヒーを一つ"를 주문했습니다.'
        },
        {
          prompt: '"ふたり(二人)"와 "ふたつ(二つ)"의 쓰임 차이로 옳은 것은?',
          choices: ['둘 다 사람 수에만 쓴다', 'ふたり는 사람(2명), ふたつ는 물건/주문 수량(2개)을 센다', 'ふたつ는 시간이다', 'ふたり는 4명이다'],
          correctIndex: 1,
          explain: '인원 수는 ひとり·ふたり, 일반 사물·주문은 ひとつ·ふたつ로 셉니다.'
        }
      ]
    },
    {
      id: 'ja-dlg-5',
      sectionId: 's2',
      level: 'JLPT N5',
      title: '역에서 환승하고 출구 찾기',
      situation: '신주쿠역에서 공원 방면 출구와 열차 환승 방법을 역무원에게 묻습니다.',
      lines: [
        { speaker: 'A', role: '여행객', target: 'すみません、新宿公園へはどうやって行きますか。', reading: 'すみません、しんじゅくこうえんへは どうやって いきますか。', ko: '죄송하지만 신주쿠 공원에는 어떻게 가나요?' },
        { speaker: 'B', role: '역무원', target: 'ここから山手線に乗って、次の駅で降りてください。', reading: 'ここから やまのてせんに のって、つぎの えきで おりてください。', ko: '여기서 야마노테선을 타고 다음 역에서 내리세요.' },
        { speaker: 'A', role: '여행객', target: 'どの出口から出たらいいですか。', reading: 'どの でぐちから でたら いいですか。', ko: '어느 출구로 나가면 좋을까요?' },
        { speaker: 'B', role: '역무원', target: '南口を出て、まっすぐ五分ほど歩いてください。', reading: 'みなみぐちを でて、まっすぐ ごふんほど あるいてください。', ko: '남쪽 출구로 나가서 똑바로 5분 정도 걸어가세요.' },
        { speaker: 'A', role: '여행객', target: 'わかりました。切符はこれで大丈夫ですか。', reading: 'わかりました。きっぷは これで だいじょうぶですか。', ko: '알겠습니다. 표는 이걸로 괜찮나요?' },
        { speaker: 'B', role: '역무원', target: 'はい、そのまま使えますよ。気をつけてどうぞ！', reading: 'はい、そのまま つかえますよ。きをつけて どうぞ！', ko: '네, 그대로 쓰실 수 있어요. 조심히 다녀오세요!' }
      ],
      quiz: [
        {
          prompt: '열차에서 내린 뒤 어느 출구로 나가 몇 분 걸어야 하나요?',
          choices: ['동쪽 출구 10분', '남쪽 출구 직진 5분', '북쪽 출구 왼쪽 3분', '서쪽 출구 직진 15분'],
          correctIndex: 1,
          explain: '"南口を出て、まっすぐ五分ほど歩いてください(남쪽 출구로 나와 직진 5분 정도)"입니다.'
        },
        {
          prompt: '동사 짝 "乗る(のる) ↔ 降りる(おりる)"의 뜻으로 옳은 것은?',
          choices: ['열다 ↔ 닫다', '타다 ↔ 내리다', '들어가다 ↔ 나가다', '켜다 ↔ 끄다'],
          correctIndex: 1,
          explain: '교통수단에 乗る(타다)는 조사 に, 降りる(내리다)는 조사 を를 주로 씁니다.'
        }
      ]
    },
    {
      id: 'ja-dlg-6',
      sectionId: 's2',
      level: 'JLPT N4',
      title: '미용실·카페 예약과 시간 변경',
      situation: '사정이 생겨 예약했던 일정을 하루 뒤로 변경하려고 전화를 겁니다.',
      lines: [
        { speaker: 'A', role: '직원', target: 'お電話ありがとうございます。さくら美容室です。', reading: 'おでんわ ありがとうございます。さくらびようしつです。', ko: '전화 감사합니다. 사쿠라 미용실입니다.' },
        { speaker: 'B', role: '예약자', target: '明日の三時に予約しているイと申しますが、時間を変更できますか。', reading: 'あしたの さんじに よやくしている イと もうしますが、じかんを へんこうできますか。', ko: '내일 3시에 예약한 이라고 합니다만, 시간을 변경할 수 있을까요?' },
        { speaker: 'A', role: '직원', target: 'かしこまりました。何時ごろをご希望ですか。', reading: 'かしこまりました。なんじごろを ごきぼうですか。', ko: '알겠습니다. 몇 시쯤을 원하시나요?' },
        { speaker: 'B', role: '예약자', target: '明日は仕事が長くなりそうで、土曜日の午前中は空いていますか。', reading: 'あしたは しごとが ながくなりそうで、どようびの ごぜんちゅうは あいていますか。', ko: '내일은 일이 길어질 것 같아서, 토요일 오전에는 비어 있나요?' },
        { speaker: 'A', role: '직원', target: '土曜日の十時半なら空いておりますが、いかがですか。', reading: 'どようびの じゅうじはんなら あいておりますが、いかがですか。', ko: '토요일 10시 반이라면 비어 있는데 어떠신가요?' },
        { speaker: 'B', role: '예약자', target: 'はい、十時半でお願いします。すみませんでした。', reading: 'はい、じゅうじはんで おねがいします。すみませんでした。', ko: '네, 10시 반으로 부탁드립니다. 죄송했습니다.' },
        { speaker: 'A', role: '직원', target: 'とんでもないです。土曜日にお待ちしております。', reading: 'とんでもないです。どようびに おまちしております。', ko: '별말씀을요. 토요일에 기다리고 있겠습니다.' }
      ],
      quiz: [
        {
          prompt: '예약자가 일정을 바꾸려 한 이유는 무엇인가요?',
          choices: ['감기에 걸려서', '내일 일이 길어질 것 같아서', '길을 잃어서', '여행을 가게 돼서'],
          correctIndex: 1,
          explain: '"仕事が長くなりそうで(일이 길어질 것 같아서)"라고 말했습니다.'
        },
        {
          prompt: '변경 확정된 새 예약 시간은 언제인가요?',
          choices: ['내일 오후 3시', '토요일 오전 10시 반', '토요일 오후 1시', '일요일 오전 10시 반'],
          correctIndex: 1,
          explain: '"土曜日の十時半でお願いします"로 확정되었습니다.'
        }
      ]
    },
    {
      id: 'ja-dlg-7',
      sectionId: 's3',
      level: 'JLPT N4',
      title: '집 구하기 — 부동산 상담',
      situation: '유학 생활을 위해 역에서 가깝고 조용한 원룸을 부동산에서 찾습니다.',
      lines: [
        { speaker: 'A', role: '부동산', target: 'どんなお部屋をお探しですか。', reading: 'どんな おへやを おさがしですか。', ko: '어떤 방을 찾고 계신가요?' },
        { speaker: 'B', role: '세입자', target: '駅から歩いて十分以内で、静かな部屋がいいです。', reading: 'えきから あるいて じゅっぷんいないで、しずかな へやが いいです。', ko: '역에서 걸어서 10분 이내이고 조용한 방이 좋겠어요.' },
        { speaker: 'A', role: '부동산', target: '家賃はどのくらいをお考えですか。', reading: 'やちんは どのくらいを おかんがえですか。', ko: '월세는 어느 정도 생각하고 계신가요?' },
        { speaker: 'B', role: '세입자', target: 'できれば六万円以下なら助かります。', reading: 'できれば ろくまんえん いかなら たすかります。', ko: '가능하다면 6만 엔 이하이면 좋겠습니다.' },
        { speaker: 'A', role: '부동산', target: 'それでしたら、昨日空いたばかりの部屋がありますよ。見に行きますか。', reading: 'それでしたら、きのう あいたばかりの へやが ありますよ。みに いきますか。', ko: '그렇다면 어제 막 빈 방이 하나 있습니다. 보러 가실래요?' },
        { speaker: 'B', role: '세입자', target: 'はい！ぜひ見せてください。スーパーも近くにありますか。', reading: 'はい！ぜひ みせてください。スーパーも ちかくに ありますか。', ko: '네! 꼭 보여 주세요. 슈퍼마켓도 근처에 있나요?' },
        { speaker: 'A', role: '부동산', target: 'ええ、隣にコンビニもあって、とても便利ですよ。', reading: 'ええ、となりに コンビニも あって、とても べんりですよ。', ko: '네, 바로 옆에 편의점도 있어서 무척 편리합니다.' }
      ],
      quiz: [
        {
          prompt: '세입자가 원하는 방 조건으로 맞지 않는 것은?',
          choices: ['역에서 도보 10분 이내', '조용한 환경', '월세 6만 엔 이하', '반드시 2층 이상 대주택'],
          correctIndex: 3,
          explain: '역 10분 이내, 조용한 방, 6만 엔 이하를 원했고 층수 조건은 언급하지 않았습니다.'
        },
        {
          prompt: '문장 "空いたばかり(あいたばかり)"의 문법 "~たばかり" 뜻은?',
          choices: ['~하려고 한다', '방금 ~했다(막 ~한 참이다)', '~하지 말아야 한다', '~한 적이 없다'],
          correctIndex: 1,
          explain: '동사 과거형(た) + ばかり는 "방금 막 ~했다"는 직후 시점을 나타냅니다.'
        }
      ]
    },
    {
      id: 'ja-dlg-8',
      sectionId: 's3',
      level: 'JLPT N4',
      title: '가벼운 감기로 약국·병원 가기',
      situation: '열과 목 통증 때문에 접수처에서 보험증을 내고 진찰을 기다립니다.',
      lines: [
        { speaker: 'A', role: '접수원', target: '今日はどうなさいましたか。保険証はお持ちですか。', reading: 'きょうは どうなさいましたか。ほけんしょうは おもちですか。', ko: '오늘 어떻게 오셨나요? 건강보험증은 가지고 계신가요?' },
        { speaker: 'B', role: '환자', target: 'はい、これです。昨日の夜から喉が痛くて、熱もあります。', reading: 'はい、これです。きのうの よるから のどが いたくて、ねつも あります。', ko: '네, 여기 있어요. 어젯밤부터 목이 아프고 열도 있습니다.' },
        { speaker: 'A', role: '접수원', target: 'わかりました。こちらの問診票にご記入ください。', reading: 'わかりました。こちらの もんしんひょうに ごきにゅうください。', ko: '알겠습니다. 이 문진표에 작성해 주세요.' },
        { speaker: 'B', role: '환자', target: 'あのう、どのくらい待ちますか。', reading: 'あのう、どのくらい まちますか。', ko: '저기, 얼마나 기다릴까요?' },
        { speaker: 'A', role: '접수원', target: '今混んでいるので、二十分ほどお待ちいただくことになります。', reading: 'いま こんでいるので、にじゅっぷんほど おまちいただくことに なります。', ko: '지금 붐벼서 20분 정도 기다리셔야 합니다.' },
        { speaker: 'B', role: '환자', target: 'わかりました。お水を飲んでもいいですか。', reading: 'わかりました。おみずを のんでも いいですか。', ko: '알겠습니다. 물은 마셔도 되나요?' },
        { speaker: 'A', role: '접수원', target: 'ええ、大丈夫ですよ。お名前をお呼びしますのでお掛けになってください。', reading: 'ええ、だいじょうぶですよ。おなまえを およびしますので おかけになってください。', ko: '네, 괜찮습니다. 성함을 불러드릴 테니 앉아 계세요.' }
      ],
      quiz: [
        {
          prompt: '접수원이 20분 기다려야 하는 이유로 설명한 표현은?',
          choices: ['昼休みなので', '今混んでいるので(혼잡해서)', '先生が出かけたので', '機械が壊れたので'],
          correctIndex: 1,
          explain: '"混んでいる(こんでいる)"는 사람이 붐비다, 혼잡하다라는 뜻입니다.'
        },
        {
          prompt: '"お掛けになってください"는 무슨 뜻인가요?',
          choices: ['옷을 걸어 주세요', '자리에 앉아 계세요', '전화를 걸어 주세요', '마스크를 써 주세요'],
          correctIndex: 1,
          explain: '경어 표현 "お掛けになる"는 "앉다(座る)"의 정중한 존경어입니다.'
        }
      ]
    },
    {
      id: 'ja-dlg-9',
      sectionId: 's3',
      level: 'JLPT N4',
      title: '회사 보고와 경어 (호렌소)',
      situation: '업무를 마친 뒤 사토 부장님께 자료 완성 보고를 올리고 확인을 부탁합니다.',
      lines: [
        { speaker: 'A', role: '이 대리', target: '佐藤部長、ただいまお時間よろしいでしょうか。', reading: 'さとうぶちょう、ただいま おじかん よろしいでしょうか。', ko: '사토 부장님, 지금 잠깐 시간 괜찮으실까요?' },
        { speaker: 'B', role: '사토 부장', target: 'ああ、イさん。どうしましたか。', reading: 'ああ、いさん。どうしましたか。', ko: '아, 이 대리. 무슨 일인가요?' },
        { speaker: 'A', role: '이 대리', target: '明日の会議で使う資料ができましたので、ご確認いただけますか。', reading: 'あしたの かいぎで つかう しりょうが できましたので、ごかくにん いただけますか。', ko: '내일 회의에서 쓸 자료가 완성되어서 확인해 주실 수 있을까요?' },
        { speaker: 'B', role: '사토 부장', target: 'ありがとう。すぐ見てみるから、メールで送っておいてくれる？', reading: 'ありがとう。すぐ みてみるから、メールで おくっておいてくれる？', ko: '고마워요. 바로 볼 테니 메일로 보내 줄래요?' },
        { speaker: 'A', role: '이 대리', target: 'はい、先ほどお送りいたしました。三ページ目の数字を修正してあります。', reading: 'はい、さきほど おおくり いたしました。さんページめの すうじを しゅうせいしてあります。', ko: '네, 방금 막 보내드렸습니다. 3페이지 수치를 수정해 두었습니다.' },
        { speaker: 'B', role: '사토 부장', target: '仕事が早いね！確認したら午後に返事します。', reading: 'しごとが はやいね！かくにんしたら ごごに へんじします。', ko: '일 처리가 빠르네요! 확인하고 오후에 답장할게요.' }
      ],
      quiz: [
        {
          prompt: '"お送りいたしました"에 쓰인 경어 "いたす"의 종류는?',
          choices: ['상대를 높이는 존경어', '나(화자)의 행동을 낮추는 겸양어(する → いたす)', '반말', '수동태'],
          correctIndex: 1,
          explain: '"お + 동사ます형 + いたす"는 자신의 행동을 낮추어 상대를 높이는 대표 겸양어입니다.'
        },
        {
          prompt: '문장 끝의 "修正してあります(~てある)"의 뉘앙스는?',
          choices: ['우연히 틀렸다', '미리 의도를 가지고 수정해 둔 상태다', '앞으로 수정할 예정이다', '수정할 수 없다'],
          correctIndex: 1,
          explain: '"타동사て + ある"는 누군가가 목적을 가지고 해 둔 현재의 완료 상태를 나타냅니다.'
        }
      ]
    }
  ]
};
