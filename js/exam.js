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
    const suffix = setIdx === 0 ? 'm1' : (setIdx === 1 ? 'm2' : 'm3');
    const title = isFinal
      ? sec.level + ' 파이널 종합 모의고사'
      : sec.level + ' 실전 모의고사 제' + (setIdx + 1) + '회';
    const subtitle = setIdx === 0
      ? '기본 유형 · 핵심 어휘 및 기초 문형'
      : (setIdx === 1
        ? '응용 유형 · 실전 회화 및 문맥 빈칸'
        : '전 범위 종합 · 실전 난이도 최종 점검');

    let defaultShowReading = false;
    if (courseId === 'zh') {
      defaultShowReading = isFinal ? (sec.id === 's1') : (sec.id !== 's3');
    }

    return {
      examId: courseId + '-' + sec.id + '-' + suffix,
      courseId: courseId,
      sectionId: sec.id,
      level: sec.level,
      sectionTitle: sec.title,
      color: sec.color,
      setIdx: setIdx,
      setBadge: isFinal ? '파이널' : ('제' + (setIdx + 1) + '회'),
      title: title,
      subtitle: subtitle,
      questionCount: isFinal ? 20 : 15,
      parts: isFinal
        ? { listening: 6, vocab: 7, reading: 7 }
        : { listening: 5, vocab: 5, reading: 5 },
      durationSec: isFinal ? 720 : 480,
      passScore: isFinal ? 70 : 60,
      defaultShowReading: defaultShowReading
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

    // Part 3: Grammar & Reading
    const rCount = spec.parts.reading;
    const readingStartOffset = lCount % orderedSentences.length;
    for (let i = 0; i < rCount; i++) {
      if (i < Math.ceil(rCount * 0.6) && blankSentences.length > 0) {
        const sBlank = blankSentences[(i + spec.setIdx * 2) % blankSentences.length];
        questions.push(makeBlankReadingQ(sBlank, secVocab, rng));
      } else {
        const sRead = orderedSentences[(readingStartOffset + i) % orderedSentences.length];
        questions.push(makeSentenceReadingQ(sRead, secSentences, allSentences, rng));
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

  function gradeExam(exam, answers, elapsedSeconds) {
    const partDefs = [
      { key: 'listening', label: 'Part 1 · 듣기' },
      { key: 'vocab', label: 'Part 2 · 어휘' },
      { key: 'reading', label: 'Part 3 · 문법·독해' }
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
      const selectedIndex = answers && typeof answers[idx] === 'number' ? answers[idx] : null;
      const isCorrect = selectedIndex !== null && selectedIndex === q.correctIndex;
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
        isCorrect: isCorrect
      });
    });

    const totalCount = exam.questions.length;
    const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    const passed = score >= exam.passScore;

    let gradeLabel = '재도전 필요';
    if (score >= 90) gradeLabel = '최우수 합격';
    else if (passed) gradeLabel = '합격';

    const breakdown = partDefs.map(function (d) {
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
