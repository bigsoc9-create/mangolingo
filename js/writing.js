window.LingoApp = window.LingoApp || {};

window.LingoApp.Writing = (function () {
  const HAN_RE = /[\u4E00-\u9FFF]/;
  let activeController = null;

  function getCharacterBank(courseId, filter) {
    const courses = window.LingoApp.COURSES || {};
    const charsData = window.LingoApp.CHARACTERS || {};

    if (courseId === 'zh') {
      const c = courses.zh;
      if (!c) return [];
      const sectionMap = {};
      c.sections.forEach(function (s) { sectionMap[s.id] = s; });
      const seen = {};
      const all = [];
      c.units.forEach(function (u) {
        const sec = sectionMap[u.sectionId];
        const level = sec ? sec.level : '';
        u.vocab.forEach(function (v) {
          for (let i = 0; i < v.text.length; i++) {
            const ch = v.text[i];
            if (HAN_RE.test(ch) && !seen[ch]) {
              seen[ch] = true;
              all.push({
                char: ch,
                sectionId: u.sectionId,
                level: level,
                word: v.text,
                reading: v.reading,
                ko: v.ko,
                kind: 'hanzi'
              });
            }
          }
        });
      });
      const pack = window.LingoApp.VOCAB_PACKS && window.LingoApp.VOCAB_PACKS.zh;
      if (Array.isArray(pack)) {
        pack.forEach(function (v) {
          const sec = sectionMap[v.sectionId];
          const level = sec ? sec.level : '';
          for (let i = 0; i < v.text.length; i++) {
            const ch = v.text[i];
            if (HAN_RE.test(ch) && !seen[ch]) {
              seen[ch] = true;
              all.push({
                char: ch,
                sectionId: v.sectionId,
                level: level,
                word: v.text,
                reading: v.reading,
                ko: v.ko,
                kind: 'hanzi'
              });
            }
          }
        });
      }
      if (!filter || filter === 'all') return all;
      return all.filter(function (item) { return item.sectionId === filter; });
    }

    // Japanese: hiragana | katakana | kanji
    const f = filter || 'hiragana';
    if (f === 'hiragana' || f === 'katakana') {
      const table = charsData.ja && charsData.ja[f];
      if (!table || !table.basic) return [];
      return table.basic.filter(Boolean).map(function (it) {
        return {
          char: it.char,
          romaji: it.romaji,
          ko: it.ko,
          mnemonic: it.mnemonic,
          level: f === 'hiragana' ? '히라가나' : '가타카나',
          kind: 'kana'
        };
      });
    }

    const c = courses.ja;
    if (!c) return [];
    const seen = {};
    const list = [];
    c.units.forEach(function (u) {
      const sec = c.sections.find(function (s) { return s.id === u.sectionId; });
      const level = sec ? sec.level : '';
      u.vocab.forEach(function (v) {
        for (let i = 0; i < v.text.length; i++) {
          const ch = v.text[i];
          if (HAN_RE.test(ch) && !seen[ch]) {
            seen[ch] = true;
            list.push({
              char: ch,
              sectionId: u.sectionId,
              level: level,
              word: v.text,
              reading: v.reading,
              romaji: v.romaji,
              ko: v.ko,
              kind: 'kanji'
            });
          }
        }
      });
    });
    return list;
  }

  function gridSvgHtml() {
    return (
      '<svg class="writing-grid-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
        '<line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2.5 2.5"/>' +
        '<line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2.5 2.5"/>' +
        '<line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" stroke-width="0.45" stroke-dasharray="2 3"/>' +
        '<line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" stroke-width="0.45" stroke-dasharray="2 3"/>' +
      '</svg>'
    );
  }

  function destroy() {
    if (activeController && typeof activeController.destroy === 'function') {
      activeController.destroy();
    }
    activeController = null;
  }

  function hasStrokeEngine() {
    return typeof window !== 'undefined' && typeof window.HanziWriter !== 'undefined';
  }

  function mountStrokeMode(containerEl, opts) {
    let destroyed = false;
    let writer = null;
    let totalStrokes = 0;
    let isAnimating = false;
    let guideLevel = opts.guideLevel || 'normal';

    containerEl.innerHTML = gridSvgHtml() + '<div class="writing-hw-target"></div>';
    const targetEl = containerEl.querySelector('.writing-hw-target');
    const size = Math.max(220, Math.round(containerEl.clientWidth || 300));
    const dark = Boolean(opts.darkMode);

    function startQuiz() {
      if (destroyed || !writer) return;
      isAnimating = false;
      if (opts.onStatus) {
        opts.onStatus('획순에 맞춰 손가락이나 마우스로 한 획씩 따라 그려보세요.');
      }
      writer.quiz({
        onMistake: function (strokeData) {
          if (destroyed) return;
          if (opts.onStatus) {
            opts.onStatus('획순이나 방향이 조금 다릅니다. 힌트를 확인해 보세요. (틀린 횟수 ' + strokeData.totalMistakes + ')');
          }
        },
        onCorrectStroke: function (strokeData) {
          if (destroyed) return;
          const remaining = strokeData.strokesRemaining;
          totalStrokes = Math.max(totalStrokes, strokeData.strokeNum + 1 + remaining);
          if (opts.onStatus) {
            if (remaining > 0) {
              opts.onStatus((strokeData.strokeNum + 1) + ' / ' + totalStrokes + '획 완료');
            } else {
              opts.onStatus('마지막 획까지 정확합니다!');
            }
          }
        },
        onComplete: function (summaryData) {
          if (destroyed) return;
          const mistakes = summaryData ? summaryData.totalMistakes : 0;
          const score = Math.max(65, Math.min(100, 100 - mistakes * 7));
          if (opts.onComplete) {
            opts.onComplete({
              score: score,
              mistakes: mistakes,
              mode: 'stroke'
            });
          }
        }
      });
    }

    try {
      writer = window.HanziWriter.create(targetEl, opts.char, {
        width: size,
        height: size,
        padding: 16,
        showOutline: guideLevel !== 'blank',
        showCharacter: false,
        strokeColor: dark ? '#FAF5EE' : '#1B1816',
        outlineColor: guideLevel === 'faint'
          ? (dark ? 'rgba(250,245,238,0.12)' : 'rgba(27,24,22,0.10)')
          : (dark ? 'rgba(250,245,238,0.24)' : 'rgba(27,24,22,0.20)'),
        drawingColor: '#F2541B',
        highlightColor: '#F2541B',
        drawingWidth: Math.max(18, Math.round(size * 0.08)),
        showHintAfterMisses: 2,
        highlightOnComplete: true,
        strokeAnimationSpeed: 1.25,
        delayBetweenStrokes: 180,
        onLoadCharDataSuccess: function (charData) {
          if (destroyed) return;
          totalStrokes = (charData && charData.strokes) ? charData.strokes.length : 0;
          startQuiz();
        },
        onLoadCharDataError: function () {
          if (destroyed) return;
          if (opts.onFallbackCanvas) {
            opts.onFallbackCanvas();
          } else {
            mountCanvasMode(containerEl, opts);
          }
        }
      });
    } catch (e) {
      if (opts.onFallbackCanvas) opts.onFallbackCanvas();
      else return mountCanvasMode(containerEl, opts);
    }

    const ctrl = {
      kind: 'stroke',
      animate: function () {
        if (destroyed || !writer || isAnimating) return;
        isAnimating = true;
        if (opts.onStatus) opts.onStatus('올바른 획순 시범을 재생하고 있습니다...');
        writer.animateCharacter({
          onComplete: function () {
            if (!destroyed) startQuiz();
          }
        });
      },
      reset: function () {
        if (destroyed || !writer) return;
        if (typeof writer.cancelQuiz === 'function') writer.cancelQuiz();
        startQuiz();
      },
      setGuideLevel: function (lvl) {
        guideLevel = lvl;
        if (destroyed || !writer) return;
        if (lvl === 'blank') writer.hideOutline();
        else writer.showOutline();
      },
      destroy: function () {
        destroyed = true;
        if (writer && typeof writer.cancelQuiz === 'function') {
          try { writer.cancelQuiz(); } catch (e) {}
        }
        containerEl.innerHTML = '';
      }
    };
    activeController = ctrl;
    return ctrl;
  }

  function dilateMask(alphaArr, width, height, radius) {
    const out = new Uint8Array(width * height);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (alphaArr[(y * width + x) * 4 + 3] < 40) continue;
        const y0 = Math.max(0, y - radius);
        const y1 = Math.min(height - 1, y + radius);
        const x0 = Math.max(0, x - radius);
        const x1 = Math.min(width - 1, x + radius);
        for (let ny = y0; ny <= y1; ny++) {
          for (let nx = x0; nx <= x1; nx++) {
            out[ny * width + nx] = 1;
          }
        }
      }
    }
    return out;
  }

  function mountCanvasMode(containerEl, opts) {
    let destroyed = false;
    let guideLevel = opts.guideLevel || 'normal';
    let strokes = [];
    let activeStroke = null;
    let pointerDownId = null;
    let evalResult = null;
    const dark = Boolean(opts.darkMode);

    containerEl.innerHTML = gridSvgHtml() + '<canvas class="writing-canvas"></canvas>';
    const canvas = containerEl.querySelector('.writing-canvas');
    const ctx = canvas.getContext('2d');

    const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? Math.min(window.devicePixelRatio, 3) : 1;
    const cssSize = Math.max(220, Math.round(containerEl.clientWidth || 300));
    canvas.width = Math.round(cssSize * dpr);
    canvas.height = Math.round(cssSize * dpr);
    ctx.scale(dpr, dpr);

    const fontStack = opts.kind === 'kana'
      ? '"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif JP", "Gowun Batang", serif'
      : '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Serif SC", "Gowun Batang", serif';

    function redraw() {
      if (destroyed) return;
      ctx.clearRect(0, 0, cssSize, cssSize);

      // Ghost template
      const alpha = guideLevel === 'normal' ? 0.16 : (guideLevel === 'faint' ? 0.07 : 0);
      if (alpha > 0) {
        ctx.save();
        ctx.fillStyle = dark
          ? ('rgba(250, 245, 238, ' + alpha + ')')
          : ('rgba(27, 24, 22, ' + alpha + ')');
        ctx.font = '600 ' + Math.round(cssSize * 0.68) + 'px ' + fontStack;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(opts.char, cssSize / 2, cssSize * 0.52);
        ctx.restore();
      }

      // Overlay comparison after evaluation
      if (evalResult) {
        ctx.save();
        ctx.fillStyle = evalResult.score >= 65
          ? 'rgba(36, 156, 107, 0.22)'
          : 'rgba(242, 84, 27, 0.20)';
        ctx.font = '600 ' + Math.round(cssSize * 0.68) + 'px ' + fontStack;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(opts.char, cssSize / 2, cssSize * 0.52);
        ctx.restore();
      }

      // Draw all strokes smoothly
      const all = activeStroke ? strokes.concat([activeStroke]) : strokes;
      ctx.save();
      ctx.strokeStyle = dark ? '#FAF5EE' : '#1B1816';
      ctx.fillStyle = dark ? '#FAF5EE' : '#1B1816';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      all.forEach(function (pts) {
        if (!pts.length) return;
        if (pts.length === 1) {
          ctx.beginPath();
          ctx.arc(pts[0].x, pts[0].y, Math.max(4, cssSize * 0.022), 0, Math.PI * 2);
          ctx.fill();
          return;
        }
        ctx.lineWidth = Math.max(8, Math.round(cssSize * 0.042));
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length - 1; i++) {
          const midX = (pts[i].x + pts[i + 1].x) / 2;
          const midY = (pts[i].y + pts[i + 1].y) / 2;
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x, last.y);
        ctx.stroke();
      });
      ctx.restore();
    }

    function getLocalPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * cssSize,
        y: ((e.clientY - rect.top) / rect.height) * cssSize
      };
    }

    function onPointerDown(e) {
      if (destroyed || pointerDownId !== null) return;
      e.preventDefault();
      pointerDownId = e.pointerId;
      evalResult = null;
      if (typeof canvas.setPointerCapture === 'function') {
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      }
      activeStroke = [getLocalPos(e)];
      redraw();
    }

    function onPointerMove(e) {
      if (destroyed || pointerDownId !== e.pointerId || !activeStroke) return;
      e.preventDefault();
      const pt = getLocalPos(e);
      const prev = activeStroke[activeStroke.length - 1];
      const dx = pt.x - prev.x;
      const dy = pt.y - prev.y;
      if (dx * dx + dy * dy >= 4) {
        activeStroke.push(pt);
        redraw();
      }
    }

    function finishStroke(e) {
      if (destroyed || pointerDownId !== e.pointerId) return;
      if (activeStroke && activeStroke.length) {
        strokes.push(activeStroke);
      }
      activeStroke = null;
      pointerDownId = null;
      redraw();
      if (opts.onStatus) {
        opts.onStatus('현재 ' + strokes.length + '획 작성됨 · 다 쓴 뒤 채점하기를 누르세요.');
      }
    }

    canvas.addEventListener('pointerdown', onPointerDown, { passive: false });
    canvas.addEventListener('pointermove', onPointerMove, { passive: false });
    canvas.addEventListener('pointerup', finishStroke);
    canvas.addEventListener('pointercancel', finishStroke);

    redraw();
    if (opts.onStatus) {
      opts.onStatus('가이드 선을 따라 자유롭게 써본 뒤 채점하기를 눌러보세요.');
    }

    const ctrl = {
      kind: 'canvas',
      undo: function () {
        if (destroyed || !strokes.length) return;
        strokes.pop();
        evalResult = null;
        redraw();
        if (opts.onStatus) {
          opts.onStatus(strokes.length ? ('현재 ' + strokes.length + '획 작성됨') : '가이드 선을 따라 다시 써보세요.');
        }
      },
      clear: function () {
        if (destroyed) return;
        strokes = [];
        activeStroke = null;
        evalResult = null;
        redraw();
        if (opts.onStatus) {
          opts.onStatus('캔버스를 비웠습니다. 새로 써보세요.');
        }
      },
      setGuideLevel: function (lvl) {
        guideLevel = lvl;
        redraw();
      },
      evaluate: function () {
        if (!strokes.length) return { empty: true };
        const G = 128;
        const refCanvas = document.createElement('canvas');
        refCanvas.width = G;
        refCanvas.height = G;
        const rCtx = refCanvas.getContext('2d');
        rCtx.fillStyle = '#000';
        rCtx.font = '600 ' + Math.round(G * 0.68) + 'px ' + fontStack;
        rCtx.textAlign = 'center';
        rCtx.textBaseline = 'middle';
        rCtx.fillText(opts.char, G / 2, G * 0.52);

        const usrCanvas = document.createElement('canvas');
        usrCanvas.width = G;
        usrCanvas.height = G;
        const uCtx = usrCanvas.getContext('2d');
        uCtx.strokeStyle = '#000';
        uCtx.fillStyle = '#000';
        uCtx.lineCap = 'round';
        uCtx.lineJoin = 'round';
        const scale = G / cssSize;
        strokes.forEach(function (pts) {
          if (pts.length === 1) {
            uCtx.beginPath();
            uCtx.arc(pts[0].x * scale, pts[0].y * scale, 3.5, 0, Math.PI * 2);
            uCtx.fill();
            return;
          }
          uCtx.lineWidth = Math.max(4, Math.round(G * 0.048));
          uCtx.beginPath();
          uCtx.moveTo(pts[0].x * scale, pts[0].y * scale);
          for (let i = 1; i < pts.length; i++) {
            uCtx.lineTo(pts[i].x * scale, pts[i].y * scale);
          }
          uCtx.stroke();
        });

        const refImg = rCtx.getImageData(0, 0, G, G).data;
        const usrImg = uCtx.getImageData(0, 0, G, G).data;
        const refDil = dilateMask(refImg, G, G, 4);
        const usrDil = dilateMask(usrImg, G, G, 4);

        let refCount = 0;
        let refHit = 0;
        let usrCount = 0;
        let usrHit = 0;
        for (let i = 0; i < G * G; i++) {
          const isRef = refImg[i * 4 + 3] >= 40;
          const isUsr = usrImg[i * 4 + 3] >= 40;
          if (isRef) {
            refCount += 1;
            if (usrDil[i]) refHit += 1;
          }
          if (isUsr) {
            usrCount += 1;
            if (refDil[i]) usrHit += 1;
          }
        }

        const coverage = refCount > 0 ? refHit / refCount : 0;
        const precision = usrCount > 0 ? usrHit / usrCount : 0;
        const rawF1 = (coverage + precision) > 0 ? (2 * coverage * precision) / (coverage + precision) : 0;
        const score = Math.max(15, Math.min(100, Math.round(rawF1 * 115)));

        evalResult = {
          score: score,
          coverage: Math.round(coverage * 100),
          precision: Math.round(precision * 100),
          mode: 'canvas'
        };
        redraw();
        if (opts.onComplete) opts.onComplete(evalResult);
        return evalResult;
      },
      destroy: function () {
        destroyed = true;
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerup', finishStroke);
        canvas.removeEventListener('pointercancel', finishStroke);
        containerEl.innerHTML = '';
      }
    };

    activeController = ctrl;
    return ctrl;
  }

  function mount(containerEl, opts) {
    destroy();
    if (!containerEl || !opts || !opts.char) return null;
    const canStroke = (opts.kind === 'hanzi' || opts.kind === 'kanji') && opts.mode !== 'canvas' && hasStrokeEngine();
    if (canStroke) {
      return mountStrokeMode(containerEl, opts);
    }
    return mountCanvasMode(containerEl, opts);
  }

  return {
    getCharacterBank: getCharacterBank,
    hasStrokeEngine: hasStrokeEngine,
    mount: mount,
    destroy: destroy,
    getController: function () { return activeController; }
  };
})();
