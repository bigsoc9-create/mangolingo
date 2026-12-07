window.LingoApp = window.LingoApp || {};

window.LingoApp.Engine = (function () {
  const LESSON_META = [
    { index: 0, stage: '1단계 · 입문', title: '핵심 어휘 익히기 A', subtitle: '전반부 단어를 먼저 보고 들으며 뜻을 익혀요', xp: 15, isChallenge: false },
    { index: 1, stage: '2단계 · 읽기', title: '핵심 어휘 B & 문장 읽기', subtitle: '나머지 단어를 익히고 첫 예문을 해석해 봐요', xp: 15, isChallenge: false },
    { index: 2, stage: '3단계 · 문법', title: '문법 패턴 & 빈칸 훈련', subtitle: '핵심 문법을 배우고 한 칸씩 빈칸을 채워요', xp: 20, isChallenge: false },
    { index: 3, stage: '4단계 · 출력', title: '문장 조립 & 발음 입력', subtitle: '익힌 단어와 문장을 직접 조립하고 입력해요', xp: 25, isChallenge: false },
    { index: 4, stage: '5단계 · 평가', title: '단원 마스터 챌린지', subtitle: '단원 전체 어휘·문법·문장을 종합 테스트해요', xp: 30, isChallenge: true }
  ];

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function pickRandom(arr, n, excludeFn) {
    const pool = excludeFn ? arr.filter(function (x) { return !excludeFn(x); }) : arr.slice();
    return shuffle(pool).slice(0, n);
  }

  function getCourse(courseId) {
    return window.LingoApp.COURSES && window.LingoApp.COURSES[courseId];
  }

  function getAllVocab(courseId) {
    const course = getCourse(courseId);
    if (!course) return [];
    const list = [];
    const seenIds = {};
    const seenTexts = {};
    course.units.forEach(function (u) {
      u.vocab.forEach(function (v) {
        seenIds[v.id] = true;
        seenTexts[v.text] = true;
        list.push(Object.assign({ unitId: u.id, unitNumber: u.number, sectionId: u.sectionId }, v));
      });
    });
    const pack = window.LingoApp.VOCAB_PACKS && window.LingoApp.VOCAB_PACKS[courseId];
    if (Array.isArray(pack)) {
      pack.forEach(function (v) {
        if (!seenIds[v.id] && !seenTexts[v.text]) {
          seenIds[v.id] = true;
          seenTexts[v.text] = true;
          list.push(Object.assign({ unitNumber: v.unitNum || null }, v));
        }
      });
    }
    return list;
  }

  function getAllSentences(courseId) {
    const course = getCourse(courseId);
    if (!course) return [];
    const list = [];
    const seenIds = {};
    course.units.forEach(function (u) {
      (u.sentences || []).forEach(function (s) {
        if (!seenIds[s.id]) {
          seenIds[s.id] = true;
          list.push(Object.assign({ unitId: u.id, unitNumber: u.number, sectionId: u.sectionId }, s));
        }
      });
      (u.vocab || []).forEach(function (v) {
        if (v.example && v.example.target && !seenIds[v.example.id]) {
          seenIds[v.example.id] = true;
          list.push(Object.assign({ unitId: u.id, unitNumber: u.number, sectionId: u.sectionId }, v.example));
        }
      });
    });
    const pack = window.LingoApp.VOCAB_PACKS && window.LingoApp.VOCAB_PACKS[courseId];
    if (Array.isArray(pack)) {
      pack.forEach(function (v) {
        if (v.example && v.example.target && !seenIds[v.example.id]) {
          seenIds[v.example.id] = true;
          list.push(Object.assign({ unitId: v.unitId || null, unitNumber: v.unitNum || null, sectionId: v.sectionId }, v.example));
        }
      });
    }
    return list;
  }

  function makeVocabIntro(vocabItems, partLabel) {
    return {
      type: 'vocab_intro',
      isIntro: true,
      badge: '새 단어 익히기',
      prompt: '먼저 아래 새 단어의 모양과 발음을 익혀 보세요',
      subPrompt: partLabel || '',
      items: vocabItems.map(function (v) {
        return {
          id: v.id,
          text: v.text,
          reading: v.reading,
          romaji: v.romaji || '',
          ko: v.ko,
          pos: v.pos || '',
          note: v.note || '',
          example: v.example || null
        };
      }),
      speakOnPrompt: vocabItems[0] ? vocabItems[0].text : null
    };
  }

  function resolveTokenReading(courseId, text, unitVocab, allVocab) {
    if (!text) return '';
    if (unitVocab) {
      const uv = unitVocab.find(function (v) { return v.text === text; });
      if (uv && uv.reading) return uv.reading;
    }
    const course = getCourse(courseId);
    if (course && course.tokenReadings && course.tokenReadings[text]) {
      return course.tokenReadings[text];
    }
    const pool = allVocab || (courseId ? getAllVocab(courseId) : []);
    const av = pool.find(function (v) { return v.text === text; });
    if (av && av.reading) return av.reading;
    return '';
  }

  function makeSentenceIntro(sentences, courseId, unitVocab, allVocab) {
    return {
      type: 'sentence_intro',
      isIntro: true,
      badge: '예문 미리보기',
      prompt: '방금 배운 단어가 문장에서 어떻게 쓰이는지 확인해 보세요',
      items: sentences.map(function (s) {
        const tokens = s.tokens || [];
        return {
          id: s.id,
          target: s.target,
          reading: s.reading,
          ko: s.ko,
          tokens: tokens,
          tokenItems: tokens.map(function (tk) {
            return {
              text: tk,
              reading: resolveTokenReading(courseId, tk, unitVocab, allVocab)
            };
          }),
          grammarTag: s.grammarTag || ''
        };
      }),
      speakOnPrompt: sentences[0] ? sentences[0].target : null
    };
  }

  function makeGrammarIntro(grammarPoint) {
    return {
      type: 'grammar_intro',
      isIntro: true,
      badge: '핵심 문법 패턴',
      prompt: grammarPoint.pattern,
      meaning: grammarPoint.meaning,
      explanation: grammarPoint.explanation,
      examples: grammarPoint.examples || [],
      speakOnPrompt: (grammarPoint.examples && grammarPoint.examples[0]) ? grammarPoint.examples[0].target : null
    };
  }

  function makeSentenceMeaning(sentence, poolSentences) {
    const distractors = pickRandom(poolSentences, 3, function (s) {
      return s.id === sentence.id || s.target === sentence.target || s.ko === sentence.ko;
    });
    const choices = shuffle([sentence].concat(distractors)).map(function (s) {
      return {
        id: s.id,
        label: s.ko,
        reading: '',
        romaji: ''
      };
    });
    return {
      type: 'vocab_choice',
      itemId: sentence.id,
      badge: '문장 뜻 이해',
      prompt: '이 문장의 알맞은 뜻을 고르세요',
      promptMain: sentence.target,
      promptReading: sentence.reading,
      promptRomaji: sentence.romaji || '',
      speakOnPrompt: sentence.target,
      choices: choices,
      correctIndex: choices.findIndex(function (c) { return c.id === sentence.id; }),
      explain: sentence.target + ' (' + sentence.reading + ') = ' + sentence.ko
    };
  }

  function extractMeaningTokens(ko) {
    return String(ko || '')
      .replace(/\([^)]*\)/g, '')
      .split(/[,/·]/)
      .map(function (s) { return s.replace(/\s+/g, ' ').trim(); })
      .filter(Boolean);
  }

  function getScopedVocabPools(courseId, unit) {
    const course = getCourse(courseId);
    const allVocab = getAllVocab(courseId);
    if (!course || !unit) return [allVocab];

    const unitVocab = (unit.vocab || []).slice();
    const units = course.units || [];
    const unitIdx = units.findIndex(function (u) { return u.id === unit.id; });
    const earlierInSection = [];
    const sectionPool = [];
    const seenSection = {};

    units.forEach(function (u, idx) {
      if (u.sectionId !== unit.sectionId) return;
      (u.vocab || []).forEach(function (v) {
        if (!seenSection[v.text]) {
          seenSection[v.text] = true;
          sectionPool.push(v);
        }
        if (unitIdx !== -1 && idx <= unitIdx) {
          earlierInSection.push(v);
        }
      });
    });

    const pack = window.LingoApp.VOCAB_PACKS && window.LingoApp.VOCAB_PACKS[courseId];
    if (Array.isArray(pack)) {
      pack.forEach(function (v) {
        if (v.level === unit.sectionId && !seenSection[v.text]) {
          seenSection[v.text] = true;
          sectionPool.push(v);
        }
      });
    }

    return [unitVocab, earlierInSection, sectionPool, allVocab].filter(function (arr) {
      return arr && arr.length > 0;
    });
  }

  function pickDistinctVocab(poolOrPools, count, excludeItem) {
    const tiers = (Array.isArray(poolOrPools) && Array.isArray(poolOrPools[0]))
      ? poolOrPools
      : [poolOrPools || []];
    const seenText = {};
    const seenKo = {};
    const usedMeanings = {};
    if (excludeItem) {
      seenText[excludeItem.text] = true;
      seenKo[excludeItem.ko] = true;
      extractMeaningTokens(excludeItem.ko).forEach(function (tok) { usedMeanings[tok] = true; });
    }
    const chosen = [];
    const shuffledTiers = tiers.map(function (t) { return shuffle(t || []); });

    for (let t = 0; t < shuffledTiers.length && chosen.length < count; t++) {
      const candidates = shuffledTiers[t];
      for (let i = 0; i < candidates.length && chosen.length < count; i++) {
        const v = candidates[i];
        if (!v || seenText[v.text] || seenKo[v.ko]) continue;
        if (excludeItem && v.id === excludeItem.id) continue;
        const mTokens = extractMeaningTokens(v.ko);
        if (mTokens.some(function (tok) { return usedMeanings[tok]; })) continue;
        seenText[v.text] = true;
        seenKo[v.ko] = true;
        mTokens.forEach(function (tok) { usedMeanings[tok] = true; });
        chosen.push(v);
      }
    }

    if (chosen.length < count) {
      for (let t = 0; t < shuffledTiers.length && chosen.length < count; t++) {
        const candidates = shuffledTiers[t];
        for (let i = 0; i < candidates.length && chosen.length < count; i++) {
          const v = candidates[i];
          if (!v || seenText[v.text] || seenKo[v.ko]) continue;
          if (excludeItem && v.id === excludeItem.id) continue;
          seenText[v.text] = true;
          seenKo[v.ko] = true;
          chosen.push(v);
        }
      }
    }
    return chosen;
  }

  function makeVocabChoice(vocab, poolVocab, direction) {
    const distractors = pickDistinctVocab(poolVocab, 3, vocab);
    if (direction === 'koToTarget') {
      const choices = shuffle([vocab].concat(distractors)).map(function (v) {
        return {
          id: v.id,
          label: v.text,
          reading: v.reading,
          romaji: v.romaji || '',
          speakText: v.text
        };
      });
      return {
        type: 'vocab_choice',
        itemId: vocab.id,
        badge: '단어 뜻 맞히기',
        prompt: '다음 뜻에 알맞은 표현을 고르세요',
        promptMain: vocab.ko,
        promptSub: vocab.pos ? '(' + vocab.pos + ')' : '',
        speakOnPrompt: null,
        choices: choices,
        correctIndex: choices.findIndex(function (c) { return c.id === vocab.id; }),
        explain: vocab.text + ' (' + vocab.reading + ') = ' + vocab.ko
      };
    }

    const choices = shuffle([vocab].concat(distractors)).map(function (v) {
      return {
        id: v.id,
        label: v.ko,
        reading: '',
        romaji: ''
      };
    });
    return {
      type: 'vocab_choice',
      itemId: vocab.id,
      badge: '어휘 선택',
      prompt: '이 표현의 뜻은 무엇인가요?',
      promptMain: vocab.text,
      promptReading: vocab.reading,
      promptRomaji: vocab.romaji || '',
      speakOnPrompt: vocab.text,
      choices: choices,
      correctIndex: choices.findIndex(function (c) { return c.id === vocab.id; }),
      explain: vocab.text + ' (' + vocab.reading + ') = ' + vocab.ko
    };
  }

  function makeListenSelectVocab(vocab, poolVocab) {
    const distractors = pickDistinctVocab(poolVocab, 3, vocab);
    const choices = shuffle([vocab].concat(distractors)).map(function (v) {
      return {
        id: v.id,
        label: v.text,
        reading: v.reading,
        subLabel: v.ko
      };
    });
    return {
      type: 'listen_select',
      itemId: vocab.id,
      badge: '듣고 고르기',
      prompt: '들리는 발음에 알맞은 단어를 고르세요',
      speakText: vocab.text,
      fallbackText: vocab.text + ' (' + vocab.reading + ')',
      choices: choices,
      correctIndex: choices.findIndex(function (c) { return c.id === vocab.id; }),
      explain: vocab.text + ' (' + vocab.reading + ') = ' + vocab.ko
    };
  }

  function makeListenSelectSentence(sentence, poolSentences) {
    const distractors = pickRandom(poolSentences, 3, function (s) {
      return s.id === sentence.id || s.target === sentence.target;
    });
    const choices = shuffle([sentence].concat(distractors)).map(function (s) {
      return {
        id: s.id,
        label: s.ko,
        reading: '',
        targetHint: s.target
      };
    });
    return {
      type: 'listen_select',
      itemId: sentence.id,
      badge: '문장 듣기',
      prompt: '음성을 듣고 알맞은 뜻을 고르세요',
      speakText: sentence.target,
      fallbackText: sentence.target + ' (' + sentence.reading + ')',
      choices: choices,
      correctIndex: choices.findIndex(function (c) { return c.id === sentence.id; }),
      explain: sentence.target + ' (' + sentence.reading + ') → ' + sentence.ko
    };
  }

  function makeWordBank(sentence, unitVocab, direction, courseId) {
    const isKoToTarget = direction !== 'targetToKo';
    const answerTokens = isKoToTarget ? sentence.tokens.slice() : sentence.koTokens.slice();
    let distractorTokens = [];

    if (isKoToTarget) {
      const seenTarget = {};
      distractorTokens = pickRandom(unitVocab, unitVocab.length, function (v) {
        return answerTokens.indexOf(v.text) !== -1;
      })
        .map(function (v) { return v.text; })
        .filter(function (txt) {
          if (seenTarget[txt]) return false;
          seenTarget[txt] = true;
          return true;
        })
        .slice(0, 3);
    } else {
      const seenKo = {};
      distractorTokens = pickRandom(unitVocab, unitVocab.length, function (v) {
        const shortKo = v.ko.split(' / ')[0];
        return answerTokens.indexOf(shortKo) !== -1 || answerTokens.indexOf(v.ko) !== -1;
      })
        .map(function (v) { return v.ko.split(' / ')[0]; })
        .filter(function (txt) {
          if (seenKo[txt]) return false;
          seenKo[txt] = true;
          return true;
        })
        .slice(0, 2);
    }

    const allVocab = courseId ? getAllVocab(courseId) : unitVocab;
    const bankItems = shuffle(answerTokens.concat(distractorTokens)).map(function (text, idx) {
      return {
        tileId: 't' + idx,
        text: text,
        reading: isKoToTarget ? resolveTokenReading(courseId, text, unitVocab, allVocab) : ''
      };
    });

    return {
      type: 'word_bank',
      itemId: sentence.id,
      badge: isKoToTarget ? '문장 조립' : '문장 해석',
      prompt: isKoToTarget ? '다음 뜻을 목표 언어로 조립하세요' : '이 문장을 한국어로 번역하세요',
      promptMain: isKoToTarget ? sentence.ko : sentence.target,
      promptReading: isKoToTarget ? '' : sentence.reading,
      speakOnPrompt: isKoToTarget ? null : sentence.target,
      speakAnswerText: sentence.target,
      isTargetBank: isKoToTarget,
      answerTokens: answerTokens,
      bank: bankItems,
      explain: sentence.target + ' (' + sentence.reading + ') = ' + sentence.ko
    };
  }

  function makeMatchPairs(vocabList) {
    const selected = vocabList.length <= 4 ? shuffle(vocabList) : pickRandom(vocabList, 4);
    const pairs = selected.map(function (v, idx) {
      return {
        pairId: 'p' + idx,
        itemId: v.id,
        leftText: v.text,
        leftReading: v.reading,
        rightText: v.ko
      };
    });
    return {
      type: 'match_pairs',
      itemId: selected[0] ? selected[0].id : null,
      badge: '짝 맞추기',
      prompt: '알맞은 단어와 뜻을 연결하세요',
      pairs: pairs,
      leftItems: shuffle(pairs.map(function (p) {
        return { pairId: p.pairId, text: p.leftText, reading: p.leftReading };
      })),
      rightItems: shuffle(pairs.map(function (p) {
        return { pairId: p.pairId, text: p.rightText };
      })),
      explain: '모든 짝을 연결했습니다!'
    };
  }

  function makeFillBlank(sentence) {
    const b = sentence.blank;
    const correctObj = {
      text: b.answer,
      reading: b.answerReading || '',
      isCorrect: true
    };
    const distractorObjs = (b.distractors || []).slice(0, 3).map(function (d) {
      return {
        text: d.text,
        reading: d.reading || '',
        isCorrect: false
      };
    });
    const choices = shuffle([correctObj].concat(distractorObjs)).map(function (c, i) {
      return {
        id: 'fb' + i,
        label: c.text,
        reading: c.reading,
        isCorrect: c.isCorrect
      };
    });
    return {
      type: 'fill_blank',
      itemId: sentence.id,
      badge: '문법 빈칸 채우기',
      prompt: '빈칸에 알맞은 말을 고르세요',
      before: b.before,
      after: b.after,
      koHint: sentence.ko,
      hint: b.hint || '',
      grammarTag: sentence.grammarTag || '',
      speakAnswerText: sentence.target,
      choices: choices,
      correctIndex: choices.findIndex(function (c) { return c.isCorrect; }),
      explain: sentence.target + ' (' + sentence.reading + ') — ' + sentence.ko
    };
  }

  function makeTypeReading(courseId, vocab) {
    const isZh = courseId === 'zh';
    return {
      type: 'type_reading',
      courseId: courseId,
      itemId: vocab.id,
      badge: isZh ? '병음 / 한자 입력' : '읽기 / 로마자 입력',
      prompt: isZh
        ? '이 단어의 병음(성조 생략 가능) 또는 한자를 입력하세요'
        : '이 단어의 히라가나 또는 로마자를 입력하세요',
      promptMain: vocab.text,
      promptSub: vocab.ko,
      speakOnPrompt: vocab.text,
      acceptedTargets: [vocab.text, vocab.reading, vocab.romaji || ''].filter(Boolean),
      exactReading: vocab.reading,
      romaji: vocab.romaji || '',
      placeholder: isZh
        ? '병음을 입력하세요 (성조 기호·숫자 생략 가능)'
        : '히라가나 또는 로마자로 읽기를 입력하세요',
      explain: vocab.text + ' → ' + vocab.reading + (vocab.romaji ? ' [' + vocab.romaji + ']' : '') + ' (' + vocab.ko + ')'
    };
  }

  function stripToneMarks(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ü/g, 'u')
      .replace(/ǖ|ǘ|ǚ|ǜ/g, 'u')
      .replace(/v/g, 'u');
  }

  function normalizeCommon(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .replace(/[?!.,。？！、・~\-'"`’‘“”]/g, '')
      .replace(/\s+/g, ' ');
  }

  function kataToHira(str) {
    return String(str || '').replace(/[\u30A1-\u30F6]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0x60);
    });
  }

  function normalizeJapaneseRomaji(str) {
    const stripped = String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    return normalizeCommon(stripped)
      .replace(/\bwo\b/g, 'o')
      .replace(/shi/g, 'si')
      .replace(/chi/g, 'ti')
      .replace(/tsu/g, 'tu')
      .replace(/fu/g, 'hu')
      .replace(/ji/g, 'zi')
      .replace(/ou/g, 'o')
      .replace(/oo/g, 'o')
      .replace(/uu/g, 'u')
      .replace(/\s+/g, '');
  }

  function gradeTypingAnswer(input, question) {
    const raw = String(input || '').trim();
    if (!raw) return { correct: false, note: '' };

    const normInput = normalizeCommon(raw);
    const noSpaceInput = normInput.replace(/\s+/g, '');

    if (question.courseId === 'zh') {
      const tonedTargets = (question.acceptedTargets || []).map(normalizeCommon);
      if (tonedTargets.indexOf(normInput) !== -1 || tonedTargets.map(function (t) { return t.replace(/\s+/g, ''); }).indexOf(noSpaceInput) !== -1) {
        return { correct: true, note: '정확한 표기입니다!' };
      }

      const strippedInput = stripToneMarks(normInput).replace(/[1-5]/g, '').replace(/\s+/g, '');
      const strippedTargets = (question.acceptedTargets || []).map(function (t) {
        return stripToneMarks(normalizeCommon(t)).replace(/[1-5]/g, '').replace(/\s+/g, '');
      });
      if (strippedTargets.indexOf(strippedInput) !== -1) {
        return {
          correct: true,
          note: '정답! 성조 표기는 "' + question.exactReading + '" 입니다.'
        };
      }
      return { correct: false, note: '' };
    }

    // Japanese grading
    const targets = (question.acceptedTargets || []).map(normalizeCommon);
    const noSpaceTargets = targets.map(function (t) { return t.replace(/\s+/g, ''); });
    const normKataInput = normalizeCommon(kataToHira(raw));
    const normKataTargets = (question.acceptedTargets || []).map(function (t) {
      return normalizeCommon(kataToHira(t));
    });
    if (
      targets.indexOf(normInput) !== -1 ||
      noSpaceTargets.indexOf(noSpaceInput) !== -1 ||
      normKataTargets.indexOf(normKataInput) !== -1
    ) {
      return { correct: true, note: '정확합니다!' };
    }

    const normRomajiInput = normalizeJapaneseRomaji(raw);
    const normRomajiTargets = (question.acceptedTargets || []).map(normalizeJapaneseRomaji);
    if (normRomajiTargets.indexOf(normRomajiInput) !== -1) {
      return {
        correct: true,
        note: '정답! 히라가나 표기는 "' + question.exactReading + '" 입니다.'
      };
    }

    return { correct: false, note: '' };
  }

  function getVocabUnitSlice(unit, lessonIndex) {
    const vocab = (unit && Array.isArray(unit.vocab)) ? unit.vocab : [];
    if (!vocab.length) return [];
    const totalSteps = 5;
    let cursor = 0;
    for (let i = 0; i < totalSteps; i++) {
      const remaining = vocab.length - cursor;
      const stepsLeft = totalSteps - i;
      const size = Math.ceil(remaining / stepsLeft);
      const chunk = vocab.slice(cursor, cursor + size);
      cursor += size;
      if (i === lessonIndex) return chunk;
    }
    return vocab.slice(0, Math.ceil(vocab.length / totalSteps));
  }

  function getUnitLessonMeta(unit, lessonIndex) {
    const idx = Math.max(0, Math.min(4, Number(lessonIndex) || 0));
    if (!unit || !unit.isVocabUnit) {
      return LESSON_META[idx] || LESSON_META[0];
    }
    const slice = getVocabUnitSlice(unit, idx);
    const preview = slice.slice(0, 3).map(function (v) { return v.text; }).join(' · ');
    const stages = ['1단계 · 어휘 A', '2단계 · 어휘 B', '3단계 · 어휘 C', '4단계 · 어휘 D', '5단계 · 어휘 E'];
    const isJa = (unit.courseId === 'ja') || (unit.id && unit.id.indexOf('ja-') === 0);
    const readingLabel = isJa ? '뜻·읽기' : '뜻·병음';
    return {
      index: idx,
      stage: stages[idx],
      title: idx === 4
        ? '필수 어휘 세트 5 & 단원 종합 (' + slice.length + '단어)'
        : ('필수 어휘 세트 ' + (idx + 1) + ' (' + slice.length + '단어)'),
      subtitle: (preview ? preview + ' 등 ' : '') + slice.length + '개 어휘를 듣고 ' + readingLabel + '까지 집중 익혀요',
      xp: idx === 4 ? 30 : 20,
      isChallenge: idx === 4
    };
  }

  function generateVocabUnitLesson(courseId, unit, lessonIndex) {
    const scopedPools = getScopedVocabPools(courseId, unit);
    const allSentences = getAllSentences(courseId);
    const slice = getVocabUnitSlice(unit, lessonIndex);
    const safePool = slice.length ? slice : unit.vocab;
    const half = Math.max(1, Math.ceil(safePool.length / 2));
    const groupA = safePool.slice(0, half);
    const groupB = safePool.slice(half);
    const activeB = groupB.length ? groupB : groupA;
    const exampleSents = safePool
      .filter(function (v) { return v.example && v.example.target && v.example.ko; })
      .map(function (v) { return v.example; });
    const meta = getUnitLessonMeta(unit, lessonIndex);
    const questions = [];

    questions.push(makeVocabIntro(groupA, '필수 어휘 1/2'));
    questions.push(makeVocabChoice(groupA[0], scopedPools, 'targetToKo'));
    questions.push(makeVocabChoice(groupA[1 % groupA.length], scopedPools, 'targetToKo'));
    questions.push(makeListenSelectVocab(groupA[2 % groupA.length], scopedPools));

    questions.push(makeVocabIntro(activeB, '필수 어휘 2/2'));
    questions.push(makeVocabChoice(activeB[0], scopedPools, 'koToTarget'));
    questions.push(makeVocabChoice(activeB[1 % activeB.length], scopedPools, 'koToTarget'));
    questions.push(makeListenSelectVocab(activeB[2 % activeB.length], scopedPools));

    questions.push(makeMatchPairs(pickDistinctVocab(safePool, Math.min(4, safePool.length), null)));
    questions.push(makeTypeReading(courseId, groupA[groupA.length - 1]));
    questions.push(makeTypeReading(courseId, activeB[activeB.length - 1]));

    if (exampleSents.length >= 1) {
      questions.push(makeSentenceMeaning(exampleSents[0], allSentences));
    }
    if (exampleSents.length >= 2) {
      questions.push(makeListenSelectSentence(exampleSents[1], allSentences));
    }
    if (exampleSents.length >= 3) {
      questions.push(makeSentenceMeaning(exampleSents[2], allSentences));
    }

    if (lessonIndex === 4 && unit.vocab.length > safePool.length) {
      const earlierVocab = unit.vocab.slice(0, unit.vocab.length - safePool.length);
      const reviewPool = earlierVocab.length >= 4 ? earlierVocab : unit.vocab;
      questions.push(makeVocabChoice(reviewPool[0], scopedPools, 'targetToKo'));
      questions.push(makeMatchPairs(pickDistinctVocab(reviewPool, Math.min(4, reviewPool.length), null)));
    }

    return {
      id: unit.id + '-l' + lessonIndex,
      mode: 'lesson',
      courseId: courseId,
      unitId: unit.id,
      unitTitle: unit.title,
      lessonIndex: lessonIndex,
      title: (unit.shortLabel || ('어휘 ' + unit.number)) + ' · ' + meta.title,
      subtitle: meta.subtitle,
      xpReward: meta.xp,
      isChallenge: meta.isChallenge,
      questions: questions
    };
  }

  function generateLesson(courseId, unitId, lessonIndex) {
    const course = getCourse(courseId);
    if (!course) throw new Error('Unknown course: ' + courseId);
    const unit = course.units.find(function (u) { return u.id === unitId; });
    if (!unit) throw new Error('Unknown unit: ' + unitId);
    if (unit.isVocabUnit) {
      return generateVocabUnitLesson(courseId, unit, lessonIndex);
    }

    const allVocab = getAllVocab(courseId);
    const scopedPools = getScopedVocabPools(courseId, unit);
    const allSentences = getAllSentences(courseId);
    const unitVocab = unit.vocab;
    const unitSentences = unit.sentences;
    const meta = LESSON_META[lessonIndex] || LESSON_META[0];
    const questions = [];

    const half = Math.ceil(unitVocab.length / 2);
    const vocabA = unitVocab.slice(0, half);
    const vocabB = unitVocab.slice(half);
    const sentA = unitSentences.slice(0, 4);
    const sentB = unitSentences.slice(4, 8);
    const gpList = (unit.guidebook && unit.guidebook.grammarPoints) || [];
    const gp0 = gpList[0];
    const gp1 = gpList[1] || gp0;

    if (lessonIndex === 0) {
      // STEP 01: 어휘 입문 A (단어 먼저 학습 -> 인식 퀴즈 -> 듣기 -> 짝 맞추기)
      questions.push(makeVocabIntro(vocabA.slice(0, 3), '핵심 어휘 1/2'));
      questions.push(makeVocabChoice(vocabA[0], scopedPools, 'targetToKo'));
      questions.push(makeVocabChoice(vocabA[1], scopedPools, 'targetToKo'));
      questions.push(makeVocabChoice(vocabA[2], scopedPools, 'targetToKo'));
      questions.push(makeVocabIntro(vocabA.slice(3), '핵심 어휘 2/2'));
      questions.push(makeVocabChoice(vocabA[3], scopedPools, 'targetToKo'));
      questions.push(makeVocabChoice(vocabA[4 % vocabA.length], scopedPools, 'targetToKo'));
      questions.push(makeListenSelectVocab(vocabA[1], scopedPools));
      questions.push(makeMatchPairs(vocabA.slice(0, 4)));
    } else if (lessonIndex === 1) {
      // STEP 02: 어휘 입문 B & 첫 문장 읽기
      questions.push(makeVocabIntro(vocabB.slice(0, 3), '추가 어휘 1/2'));
      questions.push(makeVocabChoice(vocabB[0], scopedPools, 'targetToKo'));
      questions.push(makeVocabChoice(vocabB[1], scopedPools, 'targetToKo'));
      questions.push(makeVocabIntro(vocabB.slice(3), '추가 어휘 2/2'));
      questions.push(makeVocabChoice(vocabB[3], scopedPools, 'targetToKo'));
      questions.push(makeVocabChoice(vocabB[4 % vocabB.length], scopedPools, 'targetToKo'));
      questions.push(makeMatchPairs(vocabB.slice(0, 4)));
      questions.push(makeVocabChoice(vocabA[0], scopedPools, 'koToTarget'));
      questions.push(makeVocabChoice(vocabB[2], scopedPools, 'koToTarget'));
      questions.push(makeSentenceIntro([sentA[0], sentA[1]], courseId, unitVocab, allVocab));
      questions.push(makeSentenceMeaning(sentA[0], allSentences));
      questions.push(makeListenSelectSentence(sentA[1], allSentences));
    } else if (lessonIndex === 2) {
      // STEP 03: 문법 패턴 & 빈칸 훈련
      if (gp0) questions.push(makeGrammarIntro(gp0));
      questions.push(makeFillBlank(sentA[0]));
      questions.push(makeFillBlank(sentA[1]));
      questions.push(makeWordBank(sentA[2], unitVocab, 'targetToKo', courseId));
      if (gp1) questions.push(makeGrammarIntro(gp1));
      questions.push(makeFillBlank(sentB[0]));
      questions.push(makeFillBlank(sentB[1]));
      questions.push(makeListenSelectSentence(sentB[2], allSentences));
    } else if (lessonIndex === 3) {
      // STEP 04: 문장 조립 & 발음 입력 (충분히 익힌 단어·문장만 능동 출력)
      questions.push(makeVocabChoice(vocabA[2], scopedPools, 'koToTarget'));
      questions.push(makeTypeReading(courseId, vocabA[0]));
      questions.push(makeTypeReading(courseId, vocabB[0]));
      questions.push(makeWordBank(sentA[0], unitVocab, 'koToTarget', courseId));
      questions.push(makeWordBank(sentA[1], unitVocab, 'koToTarget', courseId));
      questions.push(makeFillBlank(sentA[3]));
      questions.push(makeWordBank(sentB[0], unitVocab, 'koToTarget', courseId));
      questions.push(makeWordBank(sentB[1], unitVocab, 'koToTarget', courseId));
      questions.push(makeTypeReading(courseId, vocabB[3]));
    } else {
      // STEP 05: 단원 마스터 챌린지 (10문제 종합 평가)
      questions.push(makeVocabChoice(vocabA[3], scopedPools, 'koToTarget'));
      questions.push(makeListenSelectVocab(vocabB[1], scopedPools));
      questions.push(makeMatchPairs([vocabA[0], vocabA[2], vocabB[0], vocabB[2]]));
      questions.push(makeFillBlank(sentA[2]));
      questions.push(makeWordBank(sentA[3], unitVocab, 'koToTarget', courseId));
      questions.push(makeListenSelectSentence(sentB[3], allSentences));
      questions.push(makeTypeReading(courseId, vocabA[4 % vocabA.length]));
      questions.push(makeFillBlank(sentB[2]));
      questions.push(makeWordBank(sentB[3], unitVocab, 'koToTarget', courseId));
      questions.push(makeTypeReading(courseId, vocabB[2]));
    }

    return {
      id: unitId + '-l' + lessonIndex,
      mode: 'lesson',
      courseId: courseId,
      unitId: unitId,
      unitTitle: unit.title,
      lessonIndex: lessonIndex,
      title: (unit.shortLabel || ('어휘 ' + unit.number)) + ' · ' + meta.title,
      subtitle: meta.subtitle,
      xpReward: meta.xp,
      isChallenge: meta.isChallenge,
      questions: questions
    };
  }

  function getStudiedPool(courseId) {
    const course = getCourse(courseId);
    const state = window.LingoApp.Storage.getState();
    const completed = (state.progress[courseId] && state.progress[courseId].completedLessons) || {};
    const studiedUnitIds = {};
    Object.keys(completed).forEach(function (k) {
      const uid = k.replace(/-l\d+$/, '');
      studiedUnitIds[uid] = true;
    });

    let units = course.units.filter(function (u) { return studiedUnitIds[u.id]; });
    const coreUnits = course.units.filter(function (u) { return u.sentences && u.sentences.length > 0; });
    if (!units.length) {
      units = coreUnits.slice(0, 3);
    }
    const vocab = [];
    const sentences = [];
    const seenVocab = {};
    const seenSentences = {};
    units.forEach(function (u) {
      u.vocab.forEach(function (v) {
        if (!seenVocab[v.id]) { seenVocab[v.id] = true; vocab.push(v); }
      });
      u.sentences.forEach(function (s) {
        if (!seenSentences[s.id]) { seenSentences[s.id] = true; sentences.push(s); }
      });
    });
    if (vocab.length < 8 || sentences.length < 4) {
      coreUnits.slice(0, 3).forEach(function (u) {
        u.vocab.forEach(function (v) {
          if (!seenVocab[v.id]) { seenVocab[v.id] = true; vocab.push(v); }
        });
        u.sentences.forEach(function (s) {
          if (!seenSentences[s.id]) { seenSentences[s.id] = true; sentences.push(s); }
        });
      });
    }
    return { vocab: vocab, sentences: sentences };
  }

  function generateMistakeLesson(courseId) {
    const mistakeIds = window.LingoApp.Storage.getMistakeItems(courseId);
    const allVocab = getAllVocab(courseId);
    const allSentences = getAllSentences(courseId);
    const questions = [];

    mistakeIds.slice(0, 8).forEach(function (id, idx) {
      const v = allVocab.find(function (x) { return x.id === id; });
      if (v) {
        if (idx % 3 === 0) questions.push(makeVocabChoice(v, allVocab, 'koToTarget'));
        else if (idx % 3 === 1) questions.push(makeListenSelectVocab(v, allVocab));
        else questions.push(makeTypeReading(courseId, v));
        return;
      }
      const s = allSentences.find(function (x) { return x.id === id; });
      if (s) {
        const hasBank = Boolean(s.tokens && s.tokens.length >= 2 && s.koTokens && s.koTokens.length >= 2);
        if (idx % 2 === 0) {
          if (s.blank) questions.push(makeFillBlank(s));
          else questions.push(makeSentenceMeaning(s, allSentences));
        } else {
          if (hasBank) questions.push(makeWordBank(s, allVocab, 'koToTarget', courseId));
          else questions.push(makeListenSelectSentence(s, allSentences));
        }
      }
    });

    if (!questions.length) {
      return generateQuickReviewLesson(courseId);
    }

    return {
      id: null,
      mode: 'practice',
      courseId: courseId,
      title: '오답 집중 복습',
      subtitle: '틀렸던 표현을 다시 정확히 익혀요',
      xpReward: 20,
      isChallenge: false,
      questions: questions
    };
  }

  function generateQuickReviewLesson(courseId) {
    const pool = getStudiedPool(courseId);
    const allVocab = getAllVocab(courseId);
    const allSentences = getAllSentences(courseId);
    const vPick = shuffle(pool.vocab);
    const sPick = shuffle(pool.sentences);

    const questions = [
      makeVocabChoice(vPick[0], allVocab, 'targetToKo'),
      makeListenSelectVocab(vPick[1], allVocab),
      makeFillBlank(sPick[0]),
      makeWordBank(sPick[1], pool.vocab, 'koToTarget', courseId),
      makeMatchPairs(vPick.slice(2, 6)),
      makeTypeReading(courseId, vPick[6 % vPick.length]),
      makeListenSelectSentence(sPick[2], allSentences),
      makeFillBlank(sPick[3])
    ];

    return {
      id: null,
      mode: 'practice',
      courseId: courseId,
      title: '5분 빠른 복습',
      subtitle: '학습한 범위에서 고른 핵심 혼합 퀴즈',
      xpReward: 20,
      isChallenge: false,
      questions: questions
    };
  }

  function generateListeningDrill(courseId) {
    const pool = getStudiedPool(courseId);
    const allVocab = getAllVocab(courseId);
    const allSentences = getAllSentences(courseId);
    const vPick = shuffle(pool.vocab);
    const sPick = shuffle(pool.sentences);

    const questions = [
      makeListenSelectVocab(vPick[0], allVocab),
      makeListenSelectVocab(vPick[1], allVocab),
      makeListenSelectSentence(sPick[0], allSentences),
      makeListenSelectVocab(vPick[2], allVocab),
      makeListenSelectSentence(sPick[1], allSentences),
      makeListenSelectVocab(vPick[3], allVocab),
      makeListenSelectSentence(sPick[2], allSentences),
      makeListenSelectSentence(sPick[3], allSentences)
    ];

    return {
      id: null,
      mode: 'practice',
      courseId: courseId,
      title: '듣기 집중 훈련',
      subtitle: '원어민 발음을 듣고 의미를 맞혀 보세요',
      xpReward: 20,
      isChallenge: false,
      questions: questions
    };
  }

  function generateHeartRefillLesson(courseId) {
    const pool = getStudiedPool(courseId);
    const allVocab = getAllVocab(courseId);
    const vPick = shuffle(pool.vocab);
    const sPick = shuffle(pool.sentences);

    const questions = [
      makeVocabChoice(vPick[0], allVocab, 'targetToKo'),
      makeVocabChoice(vPick[1], allVocab, 'koToTarget'),
      makeMatchPairs(vPick.slice(2, 6)),
      makeFillBlank(sPick[0]),
      makeListenSelectVocab(vPick[6 % vPick.length], allVocab)
    ];

    return {
      id: null,
      mode: 'heart_refill',
      courseId: courseId,
      title: '하트 회복 연습',
      subtitle: '5문제를 완료하면 하트 2개가 회복됩니다.',
      xpReward: 10,
      isChallenge: false,
      questions: questions
    };
  }

  function generateCharacterQuiz(courseId, scriptType) {
    const charData = window.LingoApp.CHARACTERS && window.LingoApp.CHARACTERS[courseId];
    const questions = [];

    if (courseId === 'zh') {
      const allItems = [];
      charData.toneDrills.forEach(function (grp) {
        grp.items.forEach(function (it) {
          allItems.push(Object.assign({ group: grp.group }, it));
        });
      });
      const picked = shuffle(allItems).slice(0, 8);
      picked.forEach(function (item) {
        const sameGroup = charData.toneDrills.find(function (g) { return g.group === item.group; });
        const pool = (sameGroup && sameGroup.items.length >= 4) ? sameGroup.items : shuffle(allItems).slice(0, 4);
        const choices = shuffle(pool).slice(0, 4).map(function (p, idx) {
          return {
            id: 'zhc-' + idx,
            label: p.reading + ' (' + (p.tone === 0 ? '경성' : p.tone + '성') + ')',
            reading: p.text + ' · ' + p.ko,
            isCorrect: p.reading === item.reading && p.text === item.text
          };
        });
        if (!choices.some(function (c) { return c.isCorrect; })) {
          choices[0] = {
            id: 'zhc-fix',
            label: item.reading + ' (' + item.tone + '성)',
            reading: item.text + ' · ' + item.ko,
            isCorrect: true
          };
        }
        questions.push({
          type: 'listen_select',
          itemId: null,
          badge: '성조 구별 퀴즈',
          prompt: '들리는 음절의 성조와 병음을 고르세요',
          speakText: item.text,
          fallbackText: item.text + ' (' + item.ko + ')',
          choices: choices,
          correctIndex: choices.findIndex(function (c) { return c.isCorrect; }),
          explain: item.text + ' [' + item.reading + ', ' + item.tone + '성] = ' + item.ko
        });
      });
      return {
        id: null,
        mode: 'char_quiz',
        courseId: courseId,
        title: '중국어 성조 구별 퀴즈',
        subtitle: '1성~4성의 높낮이 변화를 귀로 구별해 보세요',
        xpReward: 15,
        isChallenge: false,
        questions: questions
      };
    }

    // Japanese Kana Quiz
    const mode = scriptType === 'katakana' ? 'katakana' : 'hiragana';
    const rawList = charData[mode].basic.filter(Boolean);
    const picked = shuffle(rawList).slice(0, 8);
    picked.forEach(function (item, idx) {
      const distractors = pickRandom(rawList, 3, function (x) { return x.char === item.char; });
      const isListen = idx % 2 === 1;
      if (isListen) {
        const choices = shuffle([item].concat(distractors)).map(function (c, i) {
          return {
            id: 'jk-' + i,
            label: c.char,
            reading: c.romaji + ' (' + c.ko + ')',
            isCorrect: c.char === item.char
          };
        });
        questions.push({
          type: 'listen_select',
          itemId: null,
          badge: mode === 'katakana' ? '가타카나 듣기' : '히라가나 듣기',
          prompt: '들리는 발음에 알맞은 글자를 고르세요',
          speakText: item.char,
          fallbackText: item.romaji + ' (' + item.ko + ')',
          choices: choices,
          correctIndex: choices.findIndex(function (c) { return c.isCorrect; }),
          explain: item.char + ' = ' + item.romaji + ' (' + item.ko + ')'
        });
      } else {
        const choices = shuffle([item].concat(distractors)).map(function (c, i) {
          return {
            id: 'jv-' + i,
            label: c.romaji + ' (' + c.ko + ')',
            reading: '',
            isCorrect: c.char === item.char
          };
        });
        questions.push({
          type: 'vocab_choice',
          itemId: null,
          badge: mode === 'katakana' ? '가타카나 읽기' : '히라가나 읽기',
          prompt: '이 글자의 발음은 무엇인가요?',
          promptMain: item.char,
          promptReading: '',
          speakOnPrompt: item.char,
          choices: choices,
          correctIndex: choices.findIndex(function (c) { return c.isCorrect; }),
          explain: item.char + ' = ' + item.romaji + ' (' + item.ko + ') · ' + item.mnemonic
        });
      }
    });

    return {
      id: null,
      mode: 'char_quiz',
      courseId: courseId,
      title: mode === 'katakana' ? '가타카나 집중 퀴즈' : '히라가나 집중 퀴즈',
      subtitle: '일본어 문자의 모양과 소리를 빠르게 익혀요',
      xpReward: 15,
      isChallenge: false,
      questions: questions
    };
  }

  function generateVocabDrill(courseId, sectionId) {
    const Storage = window.LingoApp.Storage;
    const course = getCourse(courseId);
    const allDict = Storage && Storage.getCourseDictionary
      ? Storage.getCourseDictionary(courseId)
      : getAllVocab(courseId);
    const filtered = (sectionId && sectionId !== 'all')
      ? allDict.filter(function (v) { return v.sectionId === sectionId; })
      : allDict.slice();

    const pool = filtered.length >= 6 ? filtered : allDict;
    const state = Storage ? Storage.getState() : null;
    const masteryMap = (state && state.progress && state.progress[courseId] && state.progress[courseId].mastery) || {};

    const reviewBucket = [];
    const unseenBucket = [];
    const learningBucket = [];
    const masteredBucket = [];
    filtered.forEach(function (v) {
      const m = masteryMap[v.id];
      if (!m) unseenBucket.push(v);
      else if (m.wrong > 0 && m.box < 2) reviewBucket.push(v);
      else if (m.box < 2) learningBucket.push(v);
      else masteredBucket.push(v);
    });

    const prioritized = shuffle(reviewBucket)
      .concat(shuffle(unseenBucket))
      .concat(shuffle(learningBucket))
      .concat(shuffle(masteredBucket));

    const targets = [];
    const seenPick = {};
    for (let i = 0; i < prioritized.length && targets.length < 10; i++) {
      const v = prioritized[i];
      if (!seenPick[v.id]) {
        seenPick[v.id] = true;
        targets.push(v);
      }
    }
    for (let i = 0; targets.length < 10 && pool.length > 0; i++) {
      targets.push(pool[i % pool.length]);
    }

    const matchItems = pickDistinctVocab(pool, 4, null);
    const questions = [
      makeVocabChoice(targets[0], pool, 'targetToKo'),
      makeVocabChoice(targets[1], pool, 'koToTarget'),
      makeListenSelectVocab(targets[2], pool),
      makeVocabChoice(targets[3], pool, 'targetToKo'),
      makeVocabChoice(targets[4], pool, 'koToTarget'),
      makeListenSelectVocab(targets[5], pool),
      makeMatchPairs(matchItems),
      makeVocabChoice(targets[7], pool, 'koToTarget'),
      makeTypeReading(courseId, targets[8]),
      makeTypeReading(courseId, targets[9])
    ];

    const secObj = (course && sectionId && sectionId !== 'all')
      ? course.sections.find(function (s) { return s.id === sectionId; })
      : null;
    const levelTitle = secObj ? secObj.level : (course ? course.name + ' 전 급수' : '어휘');

    return {
      id: null,
      mode: 'vocab_drill',
      courseId: courseId,
      title: levelTitle + ' 어휘 집중 퀴즈',
      subtitle: '공식 급수별 필수 어휘 10문제를 집중 훈련해요',
      xpReward: 20,
      isChallenge: false,
      questions: questions
    };
  }

  function detectSyllableTone(syllable) {
    const s = String(syllable || '').normalize('NFC');
    if (/[āēīōūǖĀĒĪŌŪǕ]/.test(s)) return 1;
    if (/[áéíóúǘÁÉÍÓÚǗ]/.test(s)) return 2;
    if (/[ǎěǐǒǔǚǍĚǏǑǓǙ]/.test(s)) return 3;
    if (/[àèìòùǜÀÈÌÒÙǛ]/.test(s)) return 4;
    return 0;
  }

  function splitPinyinSyllables(reading) {
    const clean = String(reading || '').normalize('NFC').toLowerCase();
    const parts = clean.split(/[\s'’‘\/\-]+/).filter(Boolean);
    const out = [];
    const V = 'aāáǎàeēéěèiīíǐìoōóǒòuūúǔùüǖǘǚǜv';
    const re = new RegExp(
      '(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?' +
      '(?:i[' + V + ']ng|u[' + V + ']ng|[' + V + ']{1,3})' +
      '(?:ng(?![aāáǎàeēéěèiīíǐìoōóǒòuūúǔùüǖǘǚǜvr])|n(?![aāáǎàeēéěèiīíǐìoōóǒòuūúǔùüǖǘǚǜvg])|r(?![aāáǎàeēéěèiīíǐìoōóǒòuūúǔùüǖǘǚǜv]))?',
      'g'
    );
    parts.forEach(function (part) {
      const m = part.match(re);
      if (m) m.forEach(function (syl) { out.push(syl); });
    });
    return out;
  }

  function formatToneSandhiNote(text, tones, origTones) {
    const chars = String(text || '');
    const notes = [];
    if (chars.indexOf('不') !== -1 && chars.length > 1) {
      const bIdx = chars.indexOf('不');
      if (tones[bIdx] === 2) {
        notes.push('변조(变调): "不(bù)"가 4성 앞에서 2성(bú)으로 바뀝니다.');
      }
    }
    if (chars.indexOf('一') !== -1 && chars.length > 1) {
      const yIdx = chars.indexOf('一');
      if (tones[yIdx] === 2 || tones[yIdx] === 4) {
        notes.push('변조(变调): "一(yī)"은 4성 앞에서 2성(yí), 1·2·3성 앞에서 4성(yì)으로 바뀝니다.');
      }
    }
    if (origTones && origTones.length === 2 && origTones[0] === 3 && origTones[1] === 3) {
      notes.push('변조(变调): 3성이 연속되면 앞 음절은 2성으로 발음합니다. 표기는 3성+3성.');
    }
    return notes.join(' ');
  }

  function generateTonePickDrill(scope) {
    const mode = scope === 'pair' || scope === 'mixed' ? scope : 'single';
    const singlePool = [];
    const pairPool = [];
    const seenSingle = {};
    const seenPair = {};

    const charData = window.LingoApp.CHARACTERS && window.LingoApp.CHARACTERS.zh;
    if (charData && Array.isArray(charData.toneDrills)) {
      charData.toneDrills.forEach(function (grp) {
        grp.items.forEach(function (it) {
          if (it.tone >= 1 && it.tone <= 4 && !seenSingle[it.text]) {
            seenSingle[it.text] = true;
            singlePool.push({ id: null, text: it.text, reading: it.reading, ko: it.ko, tones: [it.tone] });
          }
        });
      });
    }

    getAllVocab('zh').forEach(function (v) {
      const chars = String(v.text || '').match(/[\u4e00-\u9fff]/g) || [];
      if (chars.length !== v.text.length) return;
      if (chars.length !== 1 && chars.length !== 2) return;
      const syls = splitPinyinSyllables(v.reading);
      if (syls.length !== chars.length) return;
      const tones = syls.map(detectSyllableTone);
      if (tones.some(function (t) { return t < 1 || t > 4; })) return;
      if (chars.length === 1 && !seenSingle[v.text]) {
        seenSingle[v.text] = true;
        singlePool.push({ id: v.id, text: v.text, reading: v.reading, ko: v.ko, tones: tones });
      } else if (chars.length === 2 && !seenPair[v.text]) {
        seenPair[v.text] = true;
        pairPool.push({ id: v.id, text: v.text, reading: v.reading, ko: v.ko, tones: tones });
      }
    });

    let picked = [];
    if (mode === 'single') {
      picked = shuffle(singlePool).slice(0, 10);
    } else if (mode === 'pair') {
      picked = shuffle(pairPool).slice(0, 10);
    } else {
      picked = shuffle(shuffle(singlePool).slice(0, 5).concat(shuffle(pairPool).slice(0, 5)));
    }

    const TONE_DEFS = [
      { tone: 1, label: '1성 (ˉ)', desc: '55 높고 평평하게', path: 'M 10 14 L 54 14' },
      { tone: 2, label: '2성 (ˊ)', desc: '35 아래에서 위로', path: 'M 10 34 Q 32 30 54 12' },
      { tone: 3, label: '3성 (ˇ)', desc: '214 내려갔다 올라', path: 'M 10 26 Q 28 40 54 18' },
      { tone: 4, label: '4성 (ˋ)', desc: '51 위에서 강하게 뚝', path: 'M 10 12 L 54 36' }
    ];

    const questions = picked.map(function (item) {
      const isThirdPair = item.tones.length === 2 && item.tones[0] === 3 && item.tones[1] === 3;
      const answerTones = isThirdPair ? [2, 3] : item.tones;
      const sandhi = formatToneSandhiNote(item.text, answerTones, item.tones);
      const baseExplain = item.text + ' [' + item.reading + '] = ' + item.ko + (sandhi ? ' · ' + sandhi : '');
      const toneless = stripToneMarks(item.reading);

      if (item.tones.length === 1) {
        const correctTone = item.tones[0];
        const choices = TONE_DEFS.map(function (td) {
          return {
            id: 'tp-' + td.tone,
            label: td.label,
            reading: td.desc,
            toneNum: td.tone,
            svgPath: td.path
          };
        });
        return {
          type: 'tone_pick',
          isSingleTone: true,
          itemId: item.id,
          badge: '1음절 성조 판별',
          prompt: '들리는 발음의 성조(1~4성)를 고르세요',
          promptMain: item.text,
          promptSub: toneless + ' · ' + item.ko,
          speakText: item.text,
          fallbackText: toneless + ' (' + item.ko + ')',
          choices: choices,
          correctIndex: correctTone - 1,
          explain: baseExplain
        };
      }

      const trueKey = answerTones[0] + '-' + answerTones[1];
      const origKey = item.tones[0] + '-' + item.tones[1];
      const comboPool = [];
      for (let a = 1; a <= 4; a++) {
        for (let b = 1; b <= 4; b++) {
          const k = a + '-' + b;
          if (k !== trueKey && k !== origKey) comboPool.push([a, b]);
        }
      }
      const distCombos = shuffle(comboPool).slice(0, 3);
      const choices = shuffle([answerTones].concat(distCombos)).map(function (pair, idx) {
        const k = pair[0] + '-' + pair[1];
        return {
          id: 'tp2-' + idx,
          label: pair[0] + '성 + ' + pair[1] + '성',
          reading: (pair[0] === 1 ? 'ˉ' : pair[0] === 2 ? 'ˊ' : pair[0] === 3 ? 'ˇ' : 'ˋ') + ' + ' +
            (pair[1] === 1 ? 'ˉ' : pair[1] === 2 ? 'ˊ' : pair[1] === 3 ? 'ˇ' : 'ˋ'),
          isCorrect: k === trueKey
        };
      });
      return {
        type: 'tone_pick',
        isSingleTone: false,
        itemId: item.id,
        badge: '2음절 성조 조합',
        prompt: '두 글자의 실제 성조 조합을 고르세요',
        promptMain: item.text,
        promptSub: toneless + ' · ' + item.ko,
        speakText: item.text,
        fallbackText: toneless + ' (' + item.ko + ')',
        choices: choices,
        correctIndex: choices.findIndex(function (c) { return c.isCorrect; }),
        explain: baseExplain
      };
    });

    const titleMap = {
      single: '1음절 성조 판별 드릴',
      pair: '2음절 성조 조합 드릴',
      mixed: '성조 종합 믹스 드릴'
    };

    return {
      id: null,
      mode: 'tone_drill',
      courseId: 'zh',
      title: titleMap[mode],
      subtitle: '경성 제외 순수 1~4성 및 不/一 변조 집중 훈련',
      xpReward: 15,
      isChallenge: false,
      questions: questions
    };
  }

  function generateLengthPickDrill(category) {
    const allPairs = window.LingoApp.JA_MINIMAL_PAIRS || [];
    const cat = category === 'long' || category === 'geminate' ? category : 'all';
    const filtered = cat === 'all'
      ? allPairs
      : allPairs.filter(function (p) { return p.category === cat; });
    const picked = shuffle(filtered).slice(0, 10);

    const questions = picked.map(function (pair) {
      const targetSide = Math.random() < 0.5 ? pair.a : pair.b;
      const choices = [pair.a, pair.b].map(function (side, idx) {
        return {
          id: pair.id + '-' + idx,
          label: side.reading,
          text: side.text,
          reading: side.text !== side.reading ? (side.text + ' · ' + side.ko) : side.ko,
          romaji: side.romaji,
          isCorrect: side.reading === targetSide.reading && side.ko === targetSide.ko
        };
      });
      return {
        type: 'length_pick',
        pairCategory: pair.category,
        itemId: null,
        badge: pair.category === 'long' ? '장음 길이 구별' : '촉음(っ) 구별',
        prompt: '들리는 발음의 정확한 박자·표기를 고르세요',
        speakText: targetSide.reading,
        fallbackText: targetSide.ko + ' (' + targetSide.romaji + ')',
        choices: choices,
        correctIndex: choices.findIndex(function (c) { return c.isCorrect; }),
        explain: pair.a.reading + '(' + pair.a.ko + ') ↔ ' + pair.b.reading + '(' + pair.b.ko + ') · ' + pair.tip
      };
    });

    const titleMap = {
      all: '일본어 장음·촉음 최소대립쌍 드릴',
      long: '장음(長音) 길이 집중 구별',
      geminate: '촉음(っ) 받침 박자 집중 구별'
    };

    return {
      id: null,
      mode: 'length_drill',
      courseId: 'ja',
      title: titleMap[cat],
      subtitle: '비슷한 소리의 길이 차이(1박 vs 2박)를 귀로 구별해요',
      xpReward: 15,
      isChallenge: false,
      questions: questions
    };
  }

  function generateHanjaBridgeQuiz(courseId, mode) {
    const bridge = window.LingoApp.HANJA_BRIDGE || { sameMeaning: [], falseFriends: [] };
    const isJa = courseId === 'ja';
    const questions = [];

    if (mode === 'false_friend') {
      const pool = (bridge.falseFriends || []).filter(function (it) {
        return isJa ? Boolean(it.ja) : Boolean(it.zh);
      });
      const picked = shuffle(pool).slice(0, 10);
      picked.forEach(function (item) {
        const trueTarget = isJa ? item.ja : item.zh;
        const trueReading = isJa ? item.jaReading : item.zhReading;
        const trueMeaning = isJa ? item.jaMeaning : item.zhMeaning;

        const wrongCandidates = [{ text: item.koMeaning }];
        shuffle(pool).forEach(function (other) {
          if (other.id === item.id) return;
          const m = isJa ? other.jaMeaning : other.zhMeaning;
          if (m && m !== trueMeaning && m !== item.koMeaning && !wrongCandidates.some(function (x) { return x.text === m; })) {
            wrongCandidates.push({ text: m });
          }
        });

        const choiceObjs = shuffle([{ text: trueMeaning, ok: true }].concat(wrongCandidates.slice(0, 3)))
          .slice(0, 4)
          .map(function (c, idx) {
            return {
              id: 'ff-' + idx,
              label: c.text,
              reading: '',
              isCorrect: Boolean(c.ok)
            };
          });

        questions.push({
          type: 'vocab_choice',
          itemId: null,
          badge: '동형이의어 주의 퀴즈',
          prompt: (isJa ? '일본어' : '중국어') + '에서 이 한자어의 실제 뜻은?',
          promptMain: trueTarget,
          promptReading: trueReading,
          promptSub: '한국어 함정 힌트: ' + item.hanja,
          speakOnPrompt: trueTarget,
          choices: choiceObjs,
          correctIndex: choiceObjs.findIndex(function (c) { return c.isCorrect; }),
          explain: item.trapNote
        });
      });

      return {
        id: null,
        mode: 'hanja_bridge_quiz',
        courseId: courseId,
        title: (isJa ? '일본어' : '중국어') + ' 동형이의어 주의 퀴즈',
        subtitle: '한국어 한자와 모양은 같지만 뜻이 다른 함정 단어를 정복해요',
        xpReward: 20,
        isChallenge: false,
        questions: questions
      };
    }

    // cognate mode
    const pool = bridge.sameMeaning || [];
    const picked = shuffle(pool).slice(0, 10);
    picked.forEach(function (item) {
      const targetWord = isJa ? item.ja : item.zh;
      const targetReading = isJa ? item.jaReading : item.zhReading;
      const others = shuffle(pool.filter(function (o) {
        const w = isJa ? o.ja : o.zh;
        return o.id !== item.id && w !== targetWord;
      })).slice(0, 3);

      const choices = shuffle([item].concat(others)).map(function (c, idx) {
        const w = isJa ? c.ja : c.zh;
        const r = isJa ? c.jaReading : c.zhReading;
        return {
          id: 'cog-' + idx,
          label: w,
          reading: r,
          speakText: w,
          isCorrect: c.id === item.id
        };
      });

      questions.push({
        type: 'vocab_choice',
        itemId: null,
        badge: '같은 뜻 한자어 연결',
        prompt: '한국어 한자어에 대응하는 ' + (isJa ? '일본어' : '중국어') + '를 고르세요',
        promptMain: item.ko + ' (' + item.hanja + ')',
        promptReading: '',
        promptSub: item.category,
        speakOnPrompt: null,
        choices: choices,
        correctIndex: choices.findIndex(function (c) { return c.isCorrect; }),
        explain: '한: ' + item.ko + '(' + item.hanja + ') · 중: ' + item.zh + '(' + item.zhReading + ') · 일: ' + item.ja + '(' + item.jaReading + ')'
      });
    });

    return {
      id: null,
      mode: 'hanja_bridge_quiz',
      courseId: courseId,
      title: (isJa ? '일본어' : '중국어') + ' 한자어 연결 퀴즈',
      subtitle: '한국어 어휘력으로 한중일 공통 한자어를 빠르게 확장해요',
      xpReward: 20,
      isChallenge: false,
      questions: questions
    };
  }

  function generateDictationDrill(courseId, sectionId) {
    const composeMod = window.LingoApp.Compose;
    const allItems = composeMod ? composeMod.getItems(courseId) : [];
    const filtered = (!sectionId || sectionId === 'all')
      ? allItems
      : allItems.filter(function (it) { return it.sectionId === sectionId; });
    const picked = shuffle(filtered.length ? filtered : allItems).slice(0, 8);
    const isZh = courseId === 'zh';

    const questions = picked.map(function (item) {
      return {
        type: 'dictation',
        courseId: courseId,
        itemId: item.id,
        badge: '문장 받아쓰기 (' + (item.sectionLevel || '') + ')',
        prompt: '들리는 문장을 그대로 받아 적어 보세요',
        speakText: item.target,
        fallbackText: '뜻 힌트: ' + item.ko,
        koHint: item.ko,
        composeItem: item,
        placeholder: isZh
          ? '중국어 한자 또는 병음(예: wo xihuan he cha) 입력...'
          : '일본어 한자·가나 또는 로마자 입력...',
        explain: item.target + ' (' + item.reading + ') = ' + item.ko
      };
    });

    const course = getCourse(courseId);
    const secObj = (course && sectionId && sectionId !== 'all')
      ? course.sections.find(function (s) { return s.id === sectionId; })
      : null;
    const scopeLabel = secObj ? secObj.level : '전체 급수';

    return {
      id: null,
      mode: 'dictation_drill',
      courseId: courseId,
      title: scopeLabel + ' 문장 받아쓰기',
      subtitle: '음성을 듣고 0.7배속과 함께 문장 전체를 받아 적어 보세요',
      xpReward: 25,
      isChallenge: false,
      questions: questions
    };
  }

  function generateCounterDrill(courseId) {
    const counters = window.LingoApp.COUNTERS || { zh: [], ja: [] };
    const questions = [];

    if (courseId === 'zh') {
      const list = counters.zh || [];
      const picked = shuffle(list).slice(0, 10);
      picked.forEach(function (cnt) {
        const ex = (cnt.examples && cnt.examples[0]) || { target: '一个', reading: '', ko: '' };
        const others = shuffle(list.filter(function (o) { return o.id !== cnt.id; })).slice(0, 3);
        const choices = shuffle([cnt].concat(others)).map(function (c, idx) {
          return {
            id: 'zhcnt-' + idx,
            label: c.counter,
            reading: c.reading,
            isCorrect: c.id === cnt.id
          };
        });
        questions.push({
          type: 'vocab_choice',
          itemId: null,
          badge: '중국어 양사(量词) 드릴',
          prompt: '다음 대상에 어울리는 중국어 양사를 고르세요',
          promptMain: cnt.usage,
          promptReading: '',
          promptSub: '예: ' + ex.ko,
          speakOnPrompt: null,
          choices: choices,
          correctIndex: choices.findIndex(function (c) { return c.isCorrect; }),
          explain: cnt.counter + ' (' + cnt.reading + ') — ' + ex.target + ' [' + ex.ko + '] · ' + cnt.tip
        });
      });

      return {
        id: null,
        mode: 'counter_drill',
        courseId: 'zh',
        title: '중국어 핵심 양사 13종 집중 드릴',
        subtitle: '사물의 모양·성질에 따라 알맞은 양사(量词)를 골라 보세요',
        xpReward: 20,
        isChallenge: false,
        questions: questions
      };
    }

    // Japanese counter euphonic sound-change drill
    const jaList = counters.ja || [];
    const targetPool = [];
    jaList.forEach(function (cnt) {
      (cnt.table || []).forEach(function (row) {
        targetPool.push({ cnt: cnt, row: row });
      });
    });
    const irregularFirst = shuffle(targetPool.filter(function (x) { return x.row.irregular; })).slice(0, 7);
    const regularRest = shuffle(targetPool.filter(function (x) { return !x.row.irregular; })).slice(0, 3);
    const pickedJa = shuffle(irregularFirst.concat(regularRest));

    pickedJa.forEach(function (entry) {
      const cnt = entry.cnt;
      const row = entry.row;
      const sameTable = (cnt.table || []).map(function (r) { return r.reading; });
      const stemBase = row.n === 1 ? 'いち' : row.n === 3 ? 'さん' : row.n === 6 ? 'ろく' : row.n === 8 ? 'はち' : row.n === 10 ? 'じゅう' : '';
      const rawTrapPool = [];
      if (cnt.counter === '本') {
        ['ほん', 'ぼん', 'ぽん'].forEach(function (suf) {
          if (stemBase) rawTrapPool.push(stemBase + suf);
        });
      } else if (cnt.counter === '匹') {
        ['ひき', 'びき', 'ぴき'].forEach(function (suf) {
          if (stemBase) rawTrapPool.push(stemBase + suf);
        });
      } else if (cnt.counter === '杯') {
        ['はい', 'ばい', 'ぱい'].forEach(function (suf) {
          if (stemBase) rawTrapPool.push(stemBase + suf);
        });
      }
      const candidates = rawTrapPool.concat(sameTable).filter(function (r) {
        return r && r !== row.reading;
      });
      const uniqueDistractors = [];
      candidates.forEach(function (r) {
        if (uniqueDistractors.indexOf(r) === -1 && uniqueDistractors.length < 3) uniqueDistractors.push(r);
      });
      while (uniqueDistractors.length < 3) {
        const randOther = targetPool[Math.floor(Math.random() * targetPool.length)];
        if (randOther && randOther.row.reading !== row.reading && uniqueDistractors.indexOf(randOther.row.reading) === -1) {
          uniqueDistractors.push(randOther.row.reading);
        }
      }
      const choices = shuffle([row.reading].concat(uniqueDistractors)).map(function (rd, idx) {
        return {
          id: 'jacnt-' + idx,
          label: rd,
          reading: '',
          isCorrect: rd === row.reading
        };
      });
      questions.push({
        type: 'vocab_choice',
        itemId: null,
        badge: '일본어 조수사 음변화 (' + cnt.counter + ')',
        prompt: '다음 수량의 올바른 일본어 읽기(음변화)를 고르세요',
        promptMain: row.text,
        promptReading: '',
        promptSub: cnt.usage + ' · ' + row.n + '단위',
        speakOnPrompt: row.reading,
        choices: choices,
        correctIndex: choices.findIndex(function (c) { return c.isCorrect; }),
        explain: row.text + ' = ' + row.reading + ' · ' + cnt.tip
      });
    });

    return {
      id: null,
      mode: 'counter_drill',
      courseId: 'ja',
      title: '일본어 조수사 음변화 집중 드릴',
      subtitle: 'いっぽん·さんぼん·ひとり·いっぴき 등 음변화를 귀와 눈으로 익혀요',
      xpReward: 20,
      isChallenge: false,
      questions: questions
    };
  }

  function buildVerbTrapDistractors(verb, fKey) {
    const dict = String(verb.dict || '');
    const reading = String(verb.reading || '');
    const stemT = dict.slice(0, -1);
    const stemR = reading.slice(0, -1);
    const endC = dict.slice(-1);
    const targetText = (verb.forms && verb.forms[fKey] && verb.forms[fKey].text) || '';
    const rawTraps = [];

    if (verb.group === 1) {
      if (fKey === 'te' || fKey === 'ta') {
        const suffixT = fKey === 'te' ? 'て' : 'た';
        const suffixD = fKey === 'te' ? 'で' : 'だ';
        if (dict === '行く') {
          rawTraps.push({ text: '行い' + suffixT, reading: 'いい' + suffixT });
          rawTraps.push({ text: '行' + suffixT, reading: 'い' + suffixT });
        } else if (verb.exception) {
          rawTraps.push({ text: stemT + suffixT, reading: stemR + suffixT });
          rawTraps.push({ text: stemT + 'い' + suffixT, reading: stemR + 'い' + suffixT });
        } else if (endC === 'く' || endC === 'ぐ' || endC === 'す') {
          rawTraps.push({ text: stemT + 'っ' + suffixT, reading: stemR + 'っ' + suffixT });
          rawTraps.push({ text: stemT + 'ん' + suffixD, reading: stemR + 'ん' + suffixD });
        } else if (endC === 'む' || endC === 'ぶ' || endC === 'ぬ') {
          rawTraps.push({ text: stemT + 'い' + suffixD, reading: stemR + 'い' + suffixD });
          rawTraps.push({ text: stemT + 'っ' + suffixT, reading: stemR + 'っ' + suffixT });
        } else {
          rawTraps.push({ text: stemT + 'い' + suffixT, reading: stemR + 'い' + suffixT });
          rawTraps.push({ text: stemT + suffixT, reading: stemR + suffixT });
          rawTraps.push({ text: stemT + 'ん' + suffixD, reading: stemR + 'ん' + suffixD });
        }
      } else if (fKey === 'nai') {
        if (verb.exception) {
          rawTraps.push({ text: stemT + 'ない', reading: stemR + 'ない' });
          rawTraps.push({ text: dict + 'ない', reading: reading + 'ない' });
        } else if (endC === 'う') {
          rawTraps.push({ text: stemT + 'あない', reading: stemR + 'あない' });
          rawTraps.push({ text: stemT + 'ない', reading: stemR + 'ない' });
        } else {
          rawTraps.push({ text: stemT + 'ない', reading: stemR + 'ない' });
          rawTraps.push({ text: dict + 'ない', reading: reading + 'ない' });
        }
      } else if (fKey === 'masu') {
        rawTraps.push({ text: stemT + 'ます', reading: stemR + 'ます' });
        rawTraps.push({ text: dict + 'ます', reading: reading + 'ます' });
      } else if (fKey === 'potential') {
        rawTraps.push({ text: stemT + 'られる', reading: stemR + 'られる' });
        rawTraps.push({ text: dict + 'られる', reading: reading + 'られる' });
      }
    } else if (verb.group === 2) {
      if (fKey === 'te') {
        rawTraps.push({ text: stemT + 'って', reading: stemR + 'って' });
        rawTraps.push({ text: stemT + 'んで', reading: stemR + 'んで' });
      } else if (fKey === 'ta') {
        rawTraps.push({ text: stemT + 'った', reading: stemR + 'った' });
        rawTraps.push({ text: stemT + 'んだ', reading: stemR + 'んだ' });
      } else if (fKey === 'nai') {
        rawTraps.push({ text: stemT + 'らない', reading: stemR + 'らない' });
        rawTraps.push({ text: dict + 'ない', reading: reading + 'ない' });
      } else if (fKey === 'masu') {
        rawTraps.push({ text: stemT + 'ります', reading: stemR + 'ります' });
        rawTraps.push({ text: dict + 'ます', reading: reading + 'ます' });
      } else if (fKey === 'potential') {
        rawTraps.push({ text: stemT + 'れる', reading: stemR + 'れる' });
        rawTraps.push({ text: stemT + 'える', reading: stemR + 'える' });
      }
    } else {
      if (dict === '来る') {
        if (fKey === 'te') rawTraps.push({ text: '来って', reading: 'くって' }, { text: '来いて', reading: 'こいて' });
        else if (fKey === 'ta') rawTraps.push({ text: '来った', reading: 'くった' }, { text: '来いた', reading: 'きいた' });
        else if (fKey === 'nai') rawTraps.push({ text: '来らない', reading: 'くらない' }, { text: 'きない', reading: 'きない' });
        else if (fKey === 'masu') rawTraps.push({ text: '来ります', reading: 'くります' }, { text: 'こます', reading: 'こます' });
        else if (fKey === 'potential') rawTraps.push({ text: '来れる', reading: 'きれる' }, { text: '来える', reading: 'くえる' });
      } else {
        const suT = dict.slice(0, -2);
        const suR = reading.slice(0, -2);
        if (fKey === 'te') rawTraps.push({ text: suT + 'すって', reading: suR + 'すって' }, { text: suT + 'しって', reading: suR + 'しって' });
        else if (fKey === 'ta') rawTraps.push({ text: suT + 'すった', reading: suR + 'すった' }, { text: suT + 'しった', reading: suR + 'しった' });
        else if (fKey === 'nai') rawTraps.push({ text: suT + 'さない', reading: suR + 'さない' }, { text: suT + 'すない', reading: suR + 'すない' });
        else if (fKey === 'masu') rawTraps.push({ text: suT + 'すます', reading: suR + 'すます' }, { text: suT + 'しります', reading: suR + 'しります' });
        else if (fKey === 'potential') rawTraps.push({ text: suT + 'しられる', reading: suR + 'しられる' }, { text: suT + 'すれる', reading: suR + 'すれる' });
      }
    }

    const seen = {};
    seen[targetText] = true;
    return rawTraps.filter(function (t) {
      if (!t || !t.text || seen[t.text]) return false;
      seen[t.text] = true;
      return true;
    });
  }

  function generateVerbConjugationDrill(formFilter, groupFilter) {
    const allVerbs = window.LingoApp.JA_VERBS || [];
    let pool = allVerbs.slice();
    if (groupFilter === 'exception') {
      pool = pool.filter(function (v) { return Boolean(v.exception); });
    } else if (groupFilter === '1' || groupFilter === '2' || groupFilter === '3') {
      pool = pool.filter(function (v) { return String(v.group) === String(groupFilter); });
    }
    if (!pool.length) pool = allVerbs.slice();

    const FORM_META = {
      masu: { key: 'masu', label: '정중형 (〜ます)', desc: '정중한 현재·미래형으로 바꾸면?' },
      te: { key: 'te', label: '연결·진행 (〜て형)', desc: 'て형(〜고, 〜해 주세요)으로 바꾸면?' },
      nai: { key: 'nai', label: '반말 부정 (〜ない형)', desc: 'ない형(~하지 않다)으로 바꾸면?' },
      ta: { key: 'ta', label: '반말 과거 (〜た형)', desc: 'た형(~했다)으로 바꾸면?' },
      potential: { key: 'potential', label: '가능형 (~할 수 있다)', desc: '가능형(~할 수 있다)으로 바꾸면?' }
    };
    const formKeys = ['te', 'nai', 'ta', 'masu', 'potential'];
    if (formFilter && FORM_META[formFilter]) {
      const hasForm = pool.filter(function (v) { return Boolean(v.forms && v.forms[formFilter]); });
      if (hasForm.length) pool = hasForm;
    }
    const basePicked = [];
    while (basePicked.length < 10) {
      const batch = shuffle(pool);
      for (let i = 0; i < batch.length && basePicked.length < 10; i++) {
        basePicked.push(batch[i]);
      }
    }

    const questions = basePicked.map(function (verb, idx) {
      let fKey = (formFilter && FORM_META[formFilter] && verb.forms && verb.forms[formFilter]) ? formFilter : formKeys[idx % formKeys.length];
      if (!verb.forms || !verb.forms[fKey]) {
        const avail = formKeys.filter(function (k) { return Boolean(verb.forms && verb.forms[k]); });
        fKey = avail[idx % avail.length] || 'masu';
      }
      const fMeta = FORM_META[fKey];
      const targetForm = verb.forms[fKey];
      const traps = buildVerbTrapDistractors(verb, fKey);
      const otherForms = shuffle(
        formKeys
          .filter(function (k) { return k !== fKey; })
          .map(function (k) { return verb.forms[k]; })
          .filter(function (f) { return f && f.text !== targetForm.text; })
      );

      const distractors = [];
      traps.forEach(function (t) {
        if (distractors.length < 2 && !distractors.some(function (d) { return d.text === t.text; })) {
          distractors.push(t);
        }
      });
      if (otherForms.length && distractors.length < 3 && !distractors.some(function (d) { return d.text === otherForms[0].text; })) {
        distractors.push(otherForms[0]);
      }
      traps.slice(2).forEach(function (t) {
        if (distractors.length < 3 && !distractors.some(function (d) { return d.text === t.text; })) {
          distractors.push(t);
        }
      });
      shuffle(allVerbs).forEach(function (ov) {
        if (distractors.length >= 3) return;
        const of = ov.forms && ov.forms[fKey];
        if (of && of.text !== targetForm.text && !distractors.some(function (d) { return d.text === of.text; })) {
          distractors.push(of);
        }
      });

      const choices = shuffle([targetForm].concat(distractors.slice(0, 3))).map(function (c, i) {
        return {
          id: 'jv-' + i,
          label: c.text,
          reading: c.reading,
          speakText: c.text,
          isCorrect: c.text === targetForm.text
        };
      });

      return {
        type: 'vocab_choice',
        itemId: null,
        badge: verb.group + '그룹' + (verb.exception ? ' (예외 주의)' : '') + ' · ' + fMeta.label,
        prompt: '사전형 동사의 ' + fMeta.desc,
        promptMain: verb.dict,
        promptReading: verb.reading,
        promptSub: verb.ko + ' · ' + verb.group + '그룹',
        speakOnPrompt: verb.dict,
        choices: choices,
        correctIndex: choices.findIndex(function (c) { return c.isCorrect; }),
        explain: verb.dict + '(' + verb.reading + ') → ' + targetForm.text + '(' + targetForm.reading + ')' + (verb.note ? ' · ' + verb.note : '')
      };
    });

    return {
      id: null,
      mode: 'verb_drill',
      courseId: 'ja',
      title: '일본어 동사 활용 집중 드릴',
      subtitle: '1·2·3그룹 및 예외 6종 동사의 5가지 활용형을 훈련해요',
      xpReward: 20,
      isChallenge: false,
      questions: questions
    };
  }

  return {
    LESSON_META: LESSON_META,
    getUnitLessonMeta: getUnitLessonMeta,
    getAllVocab: getAllVocab,
    getScopedVocabPools: getScopedVocabPools,
    generateLesson: generateLesson,
    generateMistakeLesson: generateMistakeLesson,
    generateQuickReviewLesson: generateQuickReviewLesson,
    generateListeningDrill: generateListeningDrill,
    generateHeartRefillLesson: generateHeartRefillLesson,
    generateCharacterQuiz: generateCharacterQuiz,
    generateVocabDrill: generateVocabDrill,
    detectSyllableTone: detectSyllableTone,
    generateTonePickDrill: generateTonePickDrill,
    generateLengthPickDrill: generateLengthPickDrill,
    generateHanjaBridgeQuiz: generateHanjaBridgeQuiz,
    generateDictationDrill: generateDictationDrill,
    generateCounterDrill: generateCounterDrill,
    generateVerbConjugationDrill: generateVerbConjugationDrill,
    pickDistinctVocab: pickDistinctVocab,
    gradeTypingAnswer: gradeTypingAnswer,
    stripToneMarks: stripToneMarks,
    resolveTokenReading: resolveTokenReading
  };
})();
