# MangoLingo (망고링고)

한국어 사용자를 위한 중국어(HSK 1–3급) 및 일본어(JLPT N5–N4) 학습 웹 애플리케이션입니다.
별도의 빌드 도구나 프레임워크 없이 순수 HTML/CSS/JS로 동작하며, GitHub Pages 정적 배포와 Firebase 클라우드 동기화를 지원합니다.

## 주요 기능
- **커리큘럼 & 어휘 확장 트랙**: 핵심 문법·회화 단원(중국어 9단원 / 일본어 9단원)과 급수별 공식 어휘 확장 단원(`zh-v1`~`zh-v8`, `ja-v1`~`ja-v8`)을 각 5단계 레슨으로 제공합니다.
- **직접 작문 스튜디오**: 한국어 제시문을 보고 중국어(한자/성조 유무 병음) 또는 일본어(한자·가나·로마자)로 직접 작문하고, 어순(LCS)·긍정/부정 극성 검사 기반 피드백을 받습니다.
- **문자·성조 & 한자 필기 스튜디오**: 중국어 성조·병음표, 일본어 히라가나·가타카나 50음도, HanziWriter 기반 필순 애니메이션과 받아쓰기·쓰기 연습을 제공합니다.
- **실전 모의시험**: 급수별 듣기·독해 모의고사와 OMR, 경과 시간 타이머, 영역별 성적 분석을 제공합니다.
- **단어장 & 맞춤 복습**: 급수·단원·숙달도 필터, 플래시카드, 오답 집중 복습, 5분 빠른 복습, 듣기 집중 훈련을 지원합니다.

## 파일 구조 (Classic Script Loading Order)
1. `data/zh-data.js`, `data/zh-hsk-vocab.js`, `data/ja-data.js`, `data/ja-jlpt-vocab.js` — 코스, 어휘 팩, 단원/예문 데이터
2. `js/audio.js`, `js/storage.js`, `js/cloud.js` — 음성, 로컬 상태 관리, Firebase Auth/Firestore 동기화
3. `js/engine.js`, `js/exam.js`, `js/writing.js`, `js/compose.js` — 레슨·시험·필기·작문 채점 엔진
4. `js/ui.js`, `js/app.js` — 화면 렌더링 및 이벤트 바인딩

## 어휘 목록 출처 및 라이선스
- **중국어 (HSK 2.0 1~3급)**: 국가한반(Hanban) 공개 HSK 2.0 어휘 요강(1급 150, 2급 150+, 3급 300) 기준을 바탕으로 한국어 뜻·성조·예문을 자체 작성했습니다.
- **일본어 (JLPT N5~N4)**: 2010년 개정 이전 구 JLPT 출제 기준 공개 어휘 목록 및 오픈 사전([JMdict / EDRDG](https://www.edrdg.org/jmdict/j_jmdict.html), CC-BY-SA 4.0)을 참고하여 교육용 예문과 한국어 풀이를 자체 구성했습니다.

## 원어민·언어 전문가 검수 권장 목록 (Phase 1)
1. `data/ja-jlpt-vocab.js` 내 신규 일본어 확장 단원(`ja-v1`~`ja-v8`) 어휘 및 예문의 급수 적합성·자연스러움
2. `data/zh-hsk-vocab.js` 내 `EXAMPLES` 중국어 확장 단원(`zh-v1`~`zh-v8`) 예문의 병음·성조·한국어 대역
3. `data/zh-data.js`, `data/ja-data.js`, `js/compose.js` 내 기존/작문 예문 대조
