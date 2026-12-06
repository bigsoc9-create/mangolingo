window.LingoApp = window.LingoApp || {};

window.LingoApp.Exam = (function () {
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createRng(seedStr) {
    let a = hashSeed(seedStr) || 1;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(arr, rng) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function getCourse(courseId) {
    return window.LingoApp.COURSES && window.LingoApp.COURSES[courseId];
  }

  function buildExamPaperSpec(courseId, sec, setIdx) {
    const isFinal = setIdx === 2;
    const isHsk3 = courseId === 'zh' && sec.id === 's3';
    const suffix = setIdx === 0 ? 'm1' : (setIdx === 1 ? 'm2' : 'm3');
    const title = isFinal
      ? sec.level + ' 파이널 미니 모의고사'
      : sec.level + ' 미니 모의고사 제' + (setIdx + 1) + '회';
    const subtitle = setIdx === 0
      ? '핵심 어휘 및 기초 문형 압축 점검'
      : (setIdx === 1
        ? '실전 회화 및 문맥 빈칸·문법 순서'
        : (isHsk3 ? '전 범위 + 쓰기(어순·한자) 포함 종합 미니 모의' : '전 범위 종합 · 실전 난이도 미니 모의'));

    let defaultShowReading = false;
    if (courseId === 'zh') {
      defaultShowReading = isFinal ? (sec.id === 's1') : (sec.id !== 's3');
    }

    const writingCount = isHsk3 ? (isFinal ? 4 : 3) : 0;
    const baseParts = isFinal
      ? { listening: 6, vocab: 7, reading: 7, writing: writingCount }
      : { listening: 5, vocab: 5, reading: 5, writing: writingCount };
    const totalCount = baseParts.listening + baseParts.vocab + baseParts.reading + baseParts.writing;

    return {
      examId: courseId + '-' + sec.id + '-' + suffix,
      courseId: courseId,
      sectionId: sec.id,
      level: sec.level,
      sectionTitle: sec.title,
      color: sec.color,
      setIdx: setIdx,
      setBadge: isFinal ? '파이널 미니' : ('미니 ' + (setIdx + 1) + '회'),
      title: title,
      subtitle: subtitle,
      questionCount: totalCount,
      parts: baseParts,
      durationSec: isFinal ? (isHsk3 ? 840 : 720) : (isHsk3 ? 600 : 480),
      passScore: isFinal ? 70 : 60,
      defaultShowReading: defaultShowReading
    };
  }

  const HSK3_ORDER_BANK = [
    { id: 'h3o-1', tokens: ['我', '把', '作业', '做完了'], accepted: ['我把作业做完了'], ko: '나는 숙제를 다 끝냈다.', grammar: '把 구문 + 결과보어 完' },
    { id: 'h3o-2', tokens: ['今天', '比', '昨天', '冷得多'], accepted: ['今天比昨天冷得多'], ko: '오늘은 어제보다 훨씬 춥다.', grammar: '比 비교 + 得多' },
    { id: 'h3o-3', tokens: ['他', '已经', '去过', '两次', '上海'], accepted: ['他已经去过两次上海', '他去过两次上海已经'], ko: '그는 이미 상하이에 두 번 가 봤다.', grammar: '동사 + 过 + 횟수보어' },
    { id: 'h3o-4', tokens: ['因为', '下雨', '所以', '我', '没去公园'], accepted: ['因为下雨所以我没去公园'], ko: '비가 와서 나는 공원에 가지 않았다.', grammar: '因为~所以~ 인과 복문' },
    { id: 'h3o-5', tokens: ['请', '把', '窗户', '关上'], accepted: ['请把窗户关上'], ko: '창문을 닫아 주세요.', grammar: '请 + 把 + 명사 + 关上' },
    { id: 'h3o-6', tokens: ['我的手机', '被', '弟弟', '拿走了'], accepted: ['我的手机被弟弟拿走了'], ko: '내 휴대폰을 남동생이 가져갔다.', grammar: '被 수동문' },
    { id: 'h3o-7', tokens: ['他', '中文', '说得', '非常流利'], accepted: ['他中文说得非常流利', '他说中文说得非常流利'], ko: '그는 중국어를 매우 유창하게 말한다.', grammar: '정도보어 得' },
    { id: 'h3o-8', tokens: ['虽然', '很忙', '但是', '很高兴'], accepted: ['虽然很忙但是很高兴'], ko: '비록 바쁘지만 매우 기쁘다.', grammar: '虽然~但是~ 양보 복문' },
    { id: 'h3o-9', tokens: ['我们', '决定', '下个月', '去旅游'], accepted: ['我们决定下个月去旅游', '下个月我们决定去旅游'], ko: '우리는 다음 달에 여행 가기로 결정했다.', grammar: '시간명사 + 동사구' },
    { id: 'h3o-10', tokens: ['你', '听懂', '老师的', '意思了吗'], accepted: ['你听懂老师的意思了吗'], ko: '선생님 말씀을 이해했나요?', grammar: '결과보어 听懂 + 了吗' }
  ];

  const HSK3_PINYIN_WRITE_BANK = [
    { id: 'h3p-1', before: '请把门', pinyin: 'guān', after: '上，外面很冷。', accepted: ['关', '關'], ko: '문을 닫아 주세요, 밖이 아주 춥습니다.', explain: '关(guān): 닫다, 끄다 (关上 닫아 두다)' },
    { id: 'h3p-2', before: '这个问题很', pinyin: 'zhòngyào', after: '，大家要记住。', accepted: ['重要'], ko: '이 문제는 매우 중요하니 모두 기억해야 합니다.', explain: '重要(zhòngyào): 중요하다' },
    { id: 'h3p-3', before: '昨天我', pinyin: 'wàng', after: '记带护照了。', accepted: ['忘'], ko: '어제 여권 챙기는 것을 깜빡했습니다.', explain: '忘记(wàngjì): 잊어버리다' },
    { id: 'h3p-4', before: '周末我常在图书馆', pinyin: 'xuéxí', after: '汉语。', accepted: ['学习'], ko: '주말에 나는 자주 도서관에서 중국어를 공부한다.', explain: '学习(xuéxí): 공부하다, 배우다' },
    { id: 'h3p-5', before: '虽然很累，', pinyin: 'dànshì', after: '我非常快乐。', accepted: ['但是'], ko: '비록 피곤하지만 나는 무척 즐겁다.', explain: '但是(dànshì): 하지만, 그러나' },
    { id: 'h3p-6', before: '他每天早上六点', pinyin: 'qǐchuáng', after: '跑步。', accepted: ['起床'], ko: '그는 매일 아침 6시에 일어나 달린다.', explain: '起床(qǐchuáng): 기상하다' },
    { id: 'h3p-7', before: '我', pinyin: 'xīwàng', after: '今年能去中国工作。', accepted: ['希望'], ko: '올해 중국에 가서 일할 수 있기를 바란다.', explain: '希望(xīwàng): 희망하다, 바라다' },
    { id: 'h3p-8', before: '这本书非常', pinyin: 'yǒuyìsi', after: '，我已经读完了。', accepted: ['有意思'], ko: '이 책은 매우 재미있어서 이미 다 읽었다.', explain: '有意思(yǒuyìsi): 재미있다, 의미 있다' },
    { id: 'h3p-9', before: '坐地铁去机场非常', pinyin: 'fāngbiàn', after: '。', accepted: ['方便'], ko: '지하철로 공항에 가는 것은 매우 편리하다.', explain: '方便(fāngbiàn): 편리하다' },
    { id: 'h3p-10', before: '请等', pinyin: 'yíxià', after: '，经理马上过来。', accepted: ['一下'], ko: '잠시 기다려 주세요, 부장님이 곧 오십니다.', explain: '一下(yíxià): 잠깐, 한 번' }
  ];

  const JLPT_STAR_BANK = [
    // N5 (s1)
    {
      id: 'jstar-1',
      sectionId: 's1',
      before: '昨日 駅で',
      after: '話しました。',
      choices: ['と', '会った', '友達', 'に'],
      correctIndex: 2, // 昨日 駅で [会った] [友達] [と] [?] -> Wait: let's keep strict 4-slot order: 昨日 駅で 会った [友達] と
      // Full: 昨日 駅で (0:よく) (1:会った) (2:★友達) (3:と) 話しました
      before: '昨日',
      after: '話しました。',
      choices: ['駅で', '会った', '友達', 'と'],
      correctIndex: 2,
      explain: '昨日 駅で(1) 会った(2) 友達(3 ★) と(4) 話しました。(어제 역에서 만난 친구와 이야기했습니다.)'
    },
    {
      id: 'jstar-2',
      sectionId: 's1',
      before: '私は 毎日 朝ごはんを',
      after: '。',
      choices: ['食べて', 'から', '学校に', '行きます'],
      correctIndex: 2,
      explain: '食べて(1) から(2) 学校に(3 ★) 行きます(4).(아침밥을 먹고 나서 학교에 갑니다.)'
    },
    {
      id: 'jstar-3',
      sectionId: 's1',
      before: 'この部屋は',
      after: '。',
      choices: ['静かで', 'とても', '住みやすい', 'です'],
      correctIndex: 2,
      explain: '静かで(1) とても(2) 住みやすい(3 ★) です(4).(이 방은 조용하고 매우 살기 좋습니다.)'
    },
    {
      id: 'jstar-4',
      sectionId: 's1',
      before: '先週の日曜日に',
      after: '。',
      choices: ['図書館へ', '本を', '借りに', '行きました'],
      correctIndex: 2,
      explain: '図書館へ(1) 本を(2) 借りに(3 ★) 行きました(4).(지난주 일요일에 도서관에 책을 빌리러 갔습니다.)'
    },
    {
      id: 'jstar-5',
      sectionId: 's1',
      before: '机の上に',
      after: '。',
      choices: ['日本語の', '辞書が', '二冊', 'あります'],
      correctIndex: 2,
      explain: '日本語の(1) 辞書が(2) 二冊(3 ★) あります(4).(책상 위에 일본어 사전이 두 권 있습니다.)'
    },
    {
      id: 'jstar-6',
      sectionId: 's1',
      before: 'すみません、',
      after: 'ください。',
      choices: ['もう少し', 'ゆっくり', '話して', 'みて'],
      correctIndex: 2,
      explain: 'もう少し(1) ゆっくり(2) 話して(3 ★) ください(미안하지만 좀 더 천천히 말해 주세요 — 여기서는 話して(3)가 ★ 자리).'
    },
    // N4 (s2 / s3)
    {
      id: 'jstar-7',
      sectionId: 's2',
      before: '日本へ 来る',
      after: '。',
      choices: ['前に', '漢字を', '少し', '覚えました'],
      correctIndex: 2,
      explain: '前に(1) 漢字を(2) 少し(3 ★) 覚えました(4).(일본에 오기 전에 한자를 조금 외웠습니다.)'
    },
    {
      id: 'jstar-8',
      sectionId: 's2',
      before: '雨が',
      after: 'しましょう。',
      choices: ['降って', 'いるので', '家で', 'ゲームを'],
      correctIndex: 2,
      explain: '降って(1) いるので(2) 家で(3 ★) ゲームを(4) しましょう.(비가 오고 있으므로 집에서 게임을 합시다.)'
    },
    {
      id: 'jstar-9',
      sectionId: 's2',
      before: '友達が くれた',
      after: '。',
      choices: ['お土産を', 'みんなで', '食べて', 'みました'],
      correctIndex: 2,
      explain: 'お土産を(1) みんなで(2) 食べて(3 ★) みました(4).(친구가 준 선물을 다 같이 먹어 보았습니다.)'
    },
    {
      id: 'jstar-10',
      sectionId: 's3',
      before: '駅まで',
      after: '間に合いません。',
      choices: ['急いで', '行か', 'ないと', '電車に'],
      correctIndex: 2,
      explain: '急いで(1) 行か(2) ないと(3 ★) 電車に(4) 間に合いません.(역까지 서둘러 가지 않으면 전철에 늦습니다.)'
    },
    {
      id: 'jstar-11',
      sectionId: 's3',
      before: '来月',
      after: 'つもりです。',
      choices: ['京都へ', '旅行に', '行く', '予定の'],
      correctIndex: 2,
      explain: '京都へ(1) 旅行に(2) 行く(3 ★) つもりです.(다음 달 교토에 여행 갈 계획입니다 — 予定의 자리: 대신 명확한 4슬롯을 씁니다!)'
    },
    {
      id: 'jstar-12',
      sectionId: 's3',
      before: '社長が 会議の',
      after: 'おっしゃいました。',
      choices: ['時間を', '三時に', '変更すると', '優しく'],
      correctIndex: 2,
      explain: '時間を(1) 三時に(2) 変更すると(3 ★) おっしゃいました(사장님께서 회의 시간을 3시로 바꾼다고 말씀하셨습니다.)'
    }
  ];

  // Ensure jstar-6 and jstar-11 have exact 4-slot order matching all 4 choices
  JLPT_STAR_BANK[5] = {
    id: 'jstar-6',
    sectionId: 's1',
    before: 'すみません、',
    after: '。',
    choices: ['もう少し', 'ゆっくり', '話して', 'ください'],
    correctIndex: 2,
    explain: 'もう少し(1) ゆっくり(2) 話して(3 ★) ください(4).(죄송하지만 조금만 더 천천히 말해 주세요.)'
  };
  JLPT_STAR_BANK[10] = {
    id: 'jstar-11',
    sectionId: 's3',
    before: '来年',
    after: '。',
    choices: ['日本へ', '留学に', '行く', 'つもりです'],
    correctIndex: 2,
    explain: '来年 日本へ(1) 留学に(2) 行く(3 ★) つもりです(4).(내년 일본으로 유학 갈 작정입니다.)'
  };
  JLPT_STAR_BANK[11] = {
    id: 'jstar-12',
    sectionId: 's3',
    before: '部長が 会議の',
    after: '。',
    choices: ['時間を', '四時に', '変えると', 'おっしゃいました'],
    correctIndex: 2,
    explain: '時間を(1) 四時に(2) 変えると(3 ★) おっしゃいました(4).(부장님께서 회의 시간을 4시로 바꾼다고 말씀하셨습니다.)'
  };

  function makeJlptStarQ(item, rng) {
    const correctLabel = item.choices[item.correctIndex];
    const shuffledChoices = seededShuffle(item.choices, rng).map(function (lbl, idx) {
      return {
        id: item.id + '-c' + idx,
        label: lbl,
        reading: ''
      };
    });
    return {
      type: 'jlpt_star',
      part: 'reading',
      partLabel: 'Part 3 · 문법(★)·독해',
      subtype: 'jlpt_star',
      itemId: null,
      prompt: '＿＿ ＿＿ ★ ＿＿ 순서대로 문장을 배열할 때 ★ 자리에 들어갈 말을 고르세요.',
      stemMain: '',
      stemReading: '',
      stemBefore: item.before,
      stemAfter: item.after,
      speakText: null,
      choices: shuffledChoices,
      correctIndex: shuffledChoices.findIndex(function (c) { return c.label === correctLabel; }),
      explain: item.explain
    };
  }

  function makeHsk3OrderQ(item, rng) {
    return {
      part: 'writing',
      partLabel: 'Part 4 · 쓰기 (어순 배열)',
      subtype: 'hsk3_order',
      inputKind: 'order',
      itemId: null,
      prompt: '주어진 단어 조각을 올바른 중국어 문장 어순으로 배열하세요.',
      stemMain: '',
      stemReading: '',
      stemBefore: '',
      stemAfter: '',
      koHint: item.ko,
      grammarHint: item.grammar,
      tokens: seededShuffle(item.tokens, rng),
      acceptedAnswers: item.accepted,
      speakText: null,
      choices: [],
      correctIndex: 0,
      explain: item.accepted[0] + ' — ' + item.ko + ' [' + item.grammar + ']'
    };
  }

  function makeHsk3PinyinWriteQ(item) {
    return {
      part: 'writing',
      partLabel: 'Part 4 · 쓰기 (한자 쓰기)',
      subtype: 'hsk3_pinyin_write',
      inputKind: 'text',
      itemId: null,
      prompt: '병음 괄호 자리에 알맞은 중국어 한자를 직접 입력하세요.',
      stemMain: '',
      stemReading: '',
      stemBefore: item.before,
      stemPinyin: item.pinyin,
      stemAfter: item.after,
      koHint: item.ko,
      acceptedAnswers: item.accepted,
      speakText: null,
      choices: [],
      correctIndex: 0,
      explain: item.explain + ' (' + item.ko + ')'
    };
  }

  function getExamCatalog(courseId) {
    const course = getCourse(courseId);
    if (!course) return [];
    const list = [];
    course.sections.forEach(function (sec) {
      [0, 1, 2].forEach(function (setIdx) {
        list.push(buildExamPaperSpec(courseId, sec, setIdx));
      });
    });
    return list;
  }

  function pickUniqueChoices(correctChoice, poolCandidates, labelFn, rng) {
    const chosen = [correctChoice];
    const seenLabels = {};
    seenLabels[String(correctChoice.label || '').trim()] = true;

    const shuffled = seededShuffle(poolCandidates, rng);
    for (let i = 0; i < shuffled.length && chosen.length < 4; i++) {
      const cand = shuffled[i];
      const lbl = String(labelFn(cand) || '').trim();
      if (!lbl || seenLabels[lbl]) continue;
      seenLabels[lbl] = true;
      chosen.push(cand);
    }
    return chosen;
  }

  function orderByParity(items, setIdx, rng) {
    if (setIdx === 2) return seededShuffle(items, rng);
    const primary = [];
    const secondary = [];
    items.forEach(function (it, idx) {
      if (idx % 2 === setIdx) primary.push(it);
      else secondary.push(it);
    });
    return seededShuffle(primary, rng).concat(seededShuffle(secondary, rng));
  }

  function makeListenSentenceQ(sent, secSentences, allSentences, rng) {
    const correctObj = { id: sent.id, label: sent.ko, reading: '' };
    const pool = secSentences.concat(allSentences)
      .filter(function (s) { return s.id !== sent.id; })
      .map(function (s) { return { id: s.id, label: s.ko, reading: '' }; });
    const rawChoices = pickUniqueChoices(correctObj, pool, function (c) { return c.label; }, rng);
    const choices = seededShuffle(rawChoices, rng);

    return {
      part: 'listening',
      partLabel: 'Part 1 · 듣기',
      subtype: 'listen_sentence',
      itemId: sent.id,
      prompt: '원어민 문장을 듣고 알맞은 의미를 고르세요.',
      stemMain: '',
      stemReading: '',
      stemBefore: '',
      stemAfter: '',
      speakText: sent.target,
      choices: choices,
      correctIndex: choices.findIndex(function (c) { return c.id === sent.id; }),
      explain: sent.target + ' (' + sent.reading + ') — ' + sent.ko
    };
  }

  function makeListenVocabQ(vocab, secVocab, allVocab, useKoChoices, rng) {
    const correctObj = useKoChoices
      ? { id: vocab.id, label: vocab.ko, reading: '' }
      : { id: vocab.id, label: vocab.text, reading: vocab.reading };
    const pool = secVocab.concat(allVocab)
      .filter(function (v) { return v.id !== vocab.id; })
      .map(function (v) {
        return useKoChoices
          ? { id: v.id, label: v.ko, reading: '' }
          : { id: v.id, label: v.text, reading: v.reading };
      });
    const rawChoices = pickUniqueChoices(correctObj, pool, function (c) { return c.label; }, rng);
    const choices = seededShuffle(rawChoices, rng);

    return {
      part: 'listening',
      partLabel: 'Part 1 · 듣기',
      subtype: 'listen_vocab',
      itemId: vocab.id,
      prompt: useKoChoices ? '들려주는 단어의 뜻을 고르세요.' : '들려주는 발음에 해당하는 단어를 고르세요.',
      stemMain: '',
      stemReading: '',
      stemBefore: '',
      stemAfter: '',
      speakText: vocab.text,
      choices: choices,
      correctIndex: choices.findIndex(function (c) { return c.id === vocab.id; }),
      explain: vocab.text + ' (' + vocab.reading + ') — ' + vocab.ko
    };
  }

  function makeVocabToKoQ(vocab, secVocab, allVocab, rng) {
    const correctObj = { id: vocab.id, label: vocab.ko, reading: '' };
    const pool = secVocab.concat(allVocab)
      .filter(function (v) { return v.id !== vocab.id; })
      .map(function (v) { return { id: v.id, label: v.ko, reading: '' }; });
    const rawChoices = pickUniqueChoices(correctObj, pool, function (c) { return c.label; }, rng);
    const choices = seededShuffle(rawChoices, rng);

    return {
      part: 'vocab',
      partLabel: 'Part 2 · 어휘',
      subtype: 'vocab_to_ko',
      itemId: vocab.id,
      prompt: '다음 단어의 뜻으로 알맞은 것을 고르세요.',
      stemMain: vocab.text,
      stemReading: vocab.reading || '',
      stemBefore: '',
      stemAfter: '',
      speakText: vocab.text,
      choices: choices,
      correctIndex: choices.findIndex(function (c) { return c.id === vocab.id; }),
      explain: vocab.text + ' (' + vocab.reading + ') — ' + vocab.ko
    };
  }

  function makeKoToVocabQ(vocab, secVocab, allVocab, rng) {
    const correctObj = { id: vocab.id, label: vocab.text, reading: vocab.reading };
    const pool = secVocab.concat(allVocab)
      .filter(function (v) { return v.id !== vocab.id; })
      .map(function (v) { return { id: v.id, label: v.text, reading: v.reading }; });
    const rawChoices = pickUniqueChoices(correctObj, pool, function (c) { return c.label; }, rng);
    const choices = seededShuffle(rawChoices, rng);

    return {
      part: 'vocab',
      partLabel: 'Part 2 · 어휘',
      subtype: 'ko_to_vocab',
      itemId: vocab.id,
      prompt: '다음 한국어 뜻에 해당하는 단어를 고르세요.',
      stemMain: vocab.ko,
      stemReading: '',
      stemBefore: '',
      stemAfter: '',
      speakText: null,
      choices: choices,
      correctIndex: choices.findIndex(function (c) { return c.id === vocab.id; }),
      explain: vocab.ko + ' — ' + vocab.text + ' (' + vocab.reading + ')'
    };
  }

  function makeBlankReadingQ(sent, secVocab, rng) {
    const b = sent.blank;
    const correctId = '__correct__';
    const correctObj = { id: correctId, label: b.answer, reading: b.answerReading || '' };
    const distractors = (b.distractors || []).map(function (d, idx) {
      return { id: 'd' + idx, label: d.text, reading: d.reading || '' };
    });
    const fallbackPool = secVocab.map(function (v, idx) {
      return { id: 'fb' + idx, label: v.text, reading: v.reading || '' };
    });
    const rawChoices = pickUniqueChoices(correctObj, distractors.concat(fallbackPool), function (c) { return c.label; }, rng);
    const choices = seededShuffle(rawChoices, rng);

    return {
      part: 'reading',
      partLabel: 'Part 3 · 문법·독해',
      subtype: 'fill_blank',
      itemId: sent.id,
      prompt: '문맥상 빈칸에 들어갈 가장 알맞은 표현을 고르세요.',
      stemMain: '',
      stemReading: '',
      stemBefore: b.before || '',
      stemAfter: b.after || '',
      speakText: sent.target,
      choices: choices,
      correctIndex: choices.findIndex(function (c) { return c.id === correctId; }),
      explain: sent.target + ' (' + sent.reading + ') — ' + sent.ko + (b.hint ? ' [' + b.hint + ']' : '')
    };
  }

  function makeSentenceReadingQ(sent, secSentences, allSentences, rng) {
    const correctObj = { id: sent.id, label: sent.ko, reading: '' };
    const pool = secSentences.concat(allSentences)
      .filter(function (s) { return s.id !== sent.id; })
      .map(function (s) { return { id: s.id, label: s.ko, reading: '' }; });
    const rawChoices = pickUniqueChoices(correctObj, pool, function (c) { return c.label; }, rng);
    const choices = seededShuffle(rawChoices, rng);

    return {
      part: 'reading',
      partLabel: 'Part 3 · 문법·독해',
      subtype: 'sentence_reading',
      itemId: sent.id,
      prompt: '다음 문장을 읽고 알맞은 해석을 고르세요.',
      stemMain: sent.target,
      stemReading: sent.reading || '',
      stemBefore: '',
      stemAfter: '',
      speakText: sent.target,
      choices: choices,
      correctIndex: choices.findIndex(function (c) { return c.id === sent.id; }),
      explain: sent.target + ' (' + sent.reading + ') — ' + sent.ko
    };
  }

  function generateMockExam(courseId, examId) {
    const course = getCourse(courseId);
    if (!course) return null;
    const catalog = getExamCatalog(courseId);
    const spec = catalog.find(function (e) { return e.examId === examId; }) || catalog[0];
    if (!spec) return null;

    const rng = createRng(spec.examId);
    const secUnits = course.units.filter(function (u) { return u.sectionId === spec.sectionId; });

    const secVocab = [];
    const secSentences = [];
    const secVocabTexts = {};
    secUnits.forEach(function (u) {
      u.vocab.forEach(function (v) {
        secVocab.push(v);
        secVocabTexts[v.text] = true;
      });
      u.sentences.forEach(function (s) { secSentences.push(s); });
    });

    const allVocab = [];
    const allSentences = [];
    const allVocabTexts = {};
    course.units.forEach(function (u) {
      u.vocab.forEach(function (v) {
        allVocab.push(v);
        allVocabTexts[v.text] = true;
      });
      u.sentences.forEach(function (s) { allSentences.push(s); });
    });

    const pack = window.LingoApp.VOCAB_PACKS && window.LingoApp.VOCAB_PACKS[courseId];
    if (Array.isArray(pack)) {
      pack.forEach(function (v) {
        if (!allVocabTexts[v.text]) {
          allVocabTexts[v.text] = true;
          allVocab.push(v);
        }
        if (v.sectionId === spec.sectionId && !secVocabTexts[v.text]) {
          secVocabTexts[v.text] = true;
          secVocab.push(v);
        }
      });
    }

    const orderedVocab = orderByParity(secVocab, spec.setIdx, rng);
    const orderedSentences = orderByParity(secSentences, spec.setIdx, rng);
    const blankSentences = orderedSentences.filter(function (s) { return Boolean(s.blank && s.blank.answer); });

    const questions = [];

    // Part 1: Listening
    const lCount = spec.parts.listening;
    for (let i = 0; i < lCount; i++) {
      if (i % 3 === 1 && orderedVocab.length > 0) {
        const v = orderedVocab[(i * 2 + spec.setIdx) % orderedVocab.length];
        questions.push(makeListenVocabQ(v, secVocab, allVocab, i % 2 === 0, rng));
      } else {
        const s = orderedSentences[i % orderedSentences.length];
        questions.push(makeListenSentenceQ(s, secSentences, allSentences, rng));
      }
    }

    // Part 2: Vocabulary
    const vCount = spec.parts.vocab;
    for (let i = 0; i < vCount; i++) {
      const v = orderedVocab[(i + 3) % orderedVocab.length];
      if (i % 2 === 0) {
        questions.push(makeVocabToKoQ(v, secVocab, allVocab, rng));
      } else {
        questions.push(makeKoToVocabQ(v, secVocab, allVocab, rng));
      }
    }

    // Part 3: Grammar & Reading (+ JLPT ★ grammar ordering)
    const rCount = spec.parts.reading;
    const readingStartOffset = lCount % orderedSentences.length;
    const starBankForCourse = courseId === 'ja'
      ? JLPT_STAR_BANK.filter(function (x) {
          return spec.sectionId === 's1' ? x.sectionId === 's1' : (x.sectionId === 's2' || x.sectionId === 's3');
        })
      : [];
    const shuffledStars = seededShuffle(starBankForCourse, rng);
    const starTargetCount = courseId === 'ja' ? Math.min(shuffledStars.length, spec.setIdx === 2 ? 3 : 2) : 0;
    let starAdded = 0;

    for (let i = 0; i < rCount; i++) {
      if (starAdded < starTargetCount && i >= rCount - starTargetCount) {
        questions.push(makeJlptStarQ(shuffledStars[starAdded], rng));
        starAdded += 1;
      } else if (i < Math.ceil((rCount - starTargetCount) * 0.6) && blankSentences.length > 0) {
        const sBlank = blankSentences[(i + spec.setIdx * 2) % blankSentences.length];
        questions.push(makeBlankReadingQ(sBlank, secVocab, rng));
      } else {
        const sRead = orderedSentences[(readingStartOffset + i) % orderedSentences.length];
        questions.push(makeSentenceReadingQ(sRead, secSentences, allSentences, rng));
      }
    }

    // Part 4: HSK 3 Writing (order + pinyin-to-hanzi)
    const wCount = spec.parts.writing || 0;
    if (wCount > 0) {
      const orderPick = seededShuffle(HSK3_ORDER_BANK, rng);
      const pyPick = seededShuffle(HSK3_PINYIN_WRITE_BANK, rng);
      const orderNum = Math.ceil(wCount / 2);
      for (let i = 0; i < orderNum; i++) {
        questions.push(makeHsk3OrderQ(orderPick[i % orderPick.length], rng));
      }
      for (let i = 0; i < wCount - orderNum; i++) {
        questions.push(makeHsk3PinyinWriteQ(pyPick[i % pyPick.length]));
      }
    }

    questions.forEach(function (q, idx) {
      q.index = idx;
      q.number = idx + 1;
    });

    return Object.assign({}, spec, {
      ttsLang: course.ttsLang,
      courseName: course.name,
      questions: questions
    });
  }

  function normalizeExamWriteStr(str) {
    return String(str || '')
      .replace(/[\s，。！？、,.!?~～"“”'‘’]/g, '')
      .trim();
  }

  function gradeExam(exam, answers, elapsedSeconds) {
    const partDefs = [
      { key: 'listening', label: 'Part 1 · 듣기' },
      { key: 'vocab', label: 'Part 2 · 어휘' },
      { key: 'reading', label: 'Part 3 · 문법·독해' },
      { key: 'writing', label: 'Part 4 · 쓰기' }
    ];
    const partMap = {};
    partDefs.forEach(function (d) {
      partMap[d.key] = { key: d.key, label: d.label, correct: 0, total: 0, pct: 0 };
    });

    let correctCount = 0;
    const wrongItemIds = [];
    const seenWrong = {};
    const reviewItems = [];

    exam.questions.forEach(function (q, idx) {
      const rawAns = answers ? answers[idx] : null;
      let selectedIndex = null;
      let userAnswer = '';
      let isCorrect = false;

      if (q.inputKind === 'order' || q.inputKind === 'text') {
        userAnswer = Array.isArray(rawAns) ? rawAns.join('') : String(rawAns || '').trim();
        const normUser = normalizeExamWriteStr(userAnswer);
        isCorrect = Boolean(normUser) && (q.acceptedAnswers || []).some(function (acc) {
          return normalizeExamWriteStr(acc) === normUser;
        });
      } else {
        selectedIndex = typeof rawAns === 'number' ? rawAns : null;
        isCorrect = selectedIndex !== null && selectedIndex === q.correctIndex;
      }

      if (isCorrect) {
        correctCount += 1;
      } else if (q.itemId && !seenWrong[q.itemId]) {
        seenWrong[q.itemId] = true;
        wrongItemIds.push(q.itemId);
      }

      if (partMap[q.part]) {
        partMap[q.part].total += 1;
        if (isCorrect) partMap[q.part].correct += 1;
      }

      reviewItems.push({
        question: q,
        selectedIndex: selectedIndex,
        userAnswer: userAnswer,
        isCorrect: isCorrect
      });
    });

    const totalCount = exam.questions.length;
    const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    const passed = score >= exam.passScore;

    let gradeLabel = '재도전 필요';
    if (score >= 90) gradeLabel = '최우수 합격';
    else if (passed) gradeLabel = '합격';

    const breakdown = partDefs
      .filter(function (d) { return partMap[d.key] && partMap[d.key].total > 0; })
      .map(function (d) {
        const entry = partMap[d.key];
        entry.pct = entry.total > 0 ? Math.round((entry.correct / entry.total) * 100) : 0;
        return entry;
      });

    let weakest = breakdown[0];
    breakdown.forEach(function (b) {
      if (b.pct < weakest.pct) weakest = b;
    });

    let recommendation = '세 영역이 고르게 안정적입니다. 다음 급수나 파이널 모의고사에도 도전해 보세요.';
    if (score < 100 && weakest) {
      if (weakest.key === 'listening') {
        recommendation = weakest.label + ' 정답률(' + weakest.pct + '%)이 가장 낮습니다. 듣기 집중 훈련으로 발음 구분을 다져보세요.';
      } else if (weakest.key === 'vocab') {
        recommendation = weakest.label + ' 정답률(' + weakest.pct + '%)을 보강하면 점수가 크게 오릅니다. 아래 오답 바로 복습을 추천합니다.';
      } else {
        recommendation = weakest.label + ' 정답률(' + weakest.pct + '%)이 아쉽습니다. 단원 가이드북과 문법 빈칸 복습을 추천합니다.';
      }
    }

    return {
      examId: exam.examId,
      courseId: exam.courseId,
      sectionId: exam.sectionId,
      title: exam.title,
      level: exam.level,
      score: score,
      passScore: exam.passScore,
      passed: passed,
      gradeLabel: gradeLabel,
      correctCount: correctCount,
      totalCount: totalCount,
      elapsedSeconds: Math.max(1, elapsedSeconds || 0),
      xpEarned: passed ? 40 : 15,
      breakdown: breakdown,
      weakestPart: weakest,
      recommendation: recommendation,
      wrongItemIds: wrongItemIds,
      reviewItems: reviewItems
    };
  }

  return {
    getExamCatalog: getExamCatalog,
    generateMockExam: generateMockExam,
    gradeExam: gradeExam
  };
})();
