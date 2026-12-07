# MangoLingo (망고링고)

한국어 사용자를 위한 중국어(HSK 1–3급) 및 일본어(JLPT N5–N4) 학습 웹 애플리케이션입니다.
별도의 빌드 도구나 프레임워크 없이 순수 HTML/CSS/JS로 동작하며, GitHub Pages 정적 배포, PWA 홈 화면 설치, Firebase 클라우드 동기화를 지원합니다.

## 주요 기능
- **커리큘럼 & 어휘 확장 트랙**: 핵심 문법·회화 단원(중 9 + 일 9, 각 단원 문화 노트 포함)과 급수별 공식 어휘 확장 단원(`zh-v1`~`zh-v8`, `ja-v1`~`ja-v8`)을 5단계 계단식 레슨으로 제공합니다.
- **연습 허브 (6~8개 특화 모듈)**:
  - 문자·필기(중국어 성조·성모운모·한자 필순 / 일본어 가나·기초 한자 필기)
  - 중국어 성조 판별(`不`/`一` 변조 해설 포함) & 일본어 장음·촉음 최소대립쌍(24쌍)
  - 문장 받아쓰기(0.7× 느린 속도 지원)
  - 한중일 한자어 비교(공통 한자어 110개 + 동형이의어 함정 24개)
  - 실전 상황 회화 18편(연속 듣기·화자 B 역할극 가리기·이해 퀴즈)
  - 중국어 양사(13종) · 일본어 조수사 음변화표(9종) · 일본어 동사 활용 매트릭스(84개, 예외 1그룹 6종 포함)
  - 한국어 제시문 직접 작문 스튜디오(어순 LCS·긍부정 극성 검사)
  - 급수별 미니 모의시험(HSK 3 쓰기 어순/한자 입력 · JLPT ★ 문법 배열 포함)
- **맞춤 복습 & 단어장**: 오답 우선 복습, 빠른 복습, 듣기 훈련, 플래시카드, 급수·단원·숙달도 필터를 지원합니다.

## 파일 구조 (Classic Script Loading Order)
1. `data/zh-data.js`, `data/zh-hsk-vocab.js`, `data/ja-data.js`, `data/ja-jlpt-vocab.js` — 코스, 어휘 팩, 단원/예문, 문화 노트 데이터
2. `data/hanja-bridge.js`, `data/ja-minimal-pairs.js`, `data/dialogues.js`, `data/counters.js`, `data/ja-verbs.js` — 한중일 한자어 비교, 최소대립쌍, 상황 회화, 양사·조수사, 동사 활용표 데이터
3. `js/audio.js`, `js/storage.js`, `js/cloud.js` — 음성, 로컬 상태 관리(`system/light/dark` 3모드 테마 포함), Firebase Auth/Firestore 동기화
4. `js/engine.js`, `js/exam.js`, `js/writing.js`, `js/compose.js` — 레슨·드릴·모의시험·필기·작문 채점 엔진
5. `js/ui.js`, `js/app.js` — 화면 렌더링, 접근성 포커스 트랩, 온보딩·세션 복구, 이벤트 바인딩

## 로고 사용 가이드 (Logo Usage Guidelines)

### 에셋 구성
- `assets/logo.svg`: 헤더·스플래시 등 큰 크기 전용 겹망고 컬러 심볼 마크
- `assets/wordmark.svg`: macOS Optima-Bold 기반 아웃라인 SVG 워드마크 (`Mango`는 `currentColor`, `Lingo`는 그라데이션)
- `assets/favicon.svg`: 32px 이하 작은 크기 전용 단색 2컬러 파비콘 (`#EF7316` 주황 + `#249C6B` 초록, 투명도·그라데이션 없음)
- `assets/icons/`: PWA 및 iOS 홈 화면용 PNG 아이콘 (`180×180`, `192×192`, `512×512`, `maskable 512×512`)

### 최소 여백 & 최소 크기
- **최소 여백 (Clear Space)**: 망고 심볼 마크 높이(`H`)의 **25%**(`0.25H`) 이상을 사방 안전 여백으로 확보합니다.
- **심볼 마크 최소 크기**: 화면 폭 기준 **20px** 이상을 권장하며, **32px 이하** 파비콘 환경에서는 반드시 `assets/favicon.svg`를 사용합니다.
- **워드마크 최소 높이**: 인라인/이미지 배치 시 높이 **16px** 이상을 유지합니다.

### 배경별 컬러 사용 기준
| 요소 | 밝은 배경 (`#FFFBF3` / `#FFFFFF`) | 어두운 배경 (`#181410` / `#241E18`) |
| --- | --- | --- |
| 워드마크 `Mango` (`currentColor`) | `#2A211A` (`--wordmark-mango`) | `#F5EDE2` (`--wordmark-mango`) |
| 워드마크 `Lingo` 그라데이션 | `#D8681C` → `#DF9A36` | `#E58D3C` → `#E8BA62` |
| 망고 마크 강조 / 잎사귀 | `#EF7316` / `#249C6B` | `#FF8F2B` / `#3DC28B` |

## 어휘 목록 출처 및 라이선스
- **중국어 (HSK 2.0 1~3급)**: 국가한반(Hanban) 공개 HSK 2.0 어휘 요강(1급 150, 2급 150+, 3급 300) 기준을 바탕으로 한국어 뜻·성조·예문을 자체 작성했습니다.
- **일본어 (JLPT N5~N4)**: 구 JLPT 출제 기준 공개 어휘 목록 및 오픈 사전([JMdict / EDRDG](https://www.edrdg.org/jmdict/j_jmdict.html), CC-BY-SA 4.0)을 참고하여 교육용 예문과 한국어 풀이를 자체 구성했습니다.
