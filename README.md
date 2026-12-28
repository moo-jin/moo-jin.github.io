# 신무진 · Mujin Shin

[웹 포트폴리오](https://moo-jin.github.io/) · [PDF](Mujin-Shin-Portfolio.pdf) · [GitHub](https://github.com/moo-jin)

KAIST 전기전자·전산 · 로보틱스와 언어 모델

## 대표 프로젝트

### [E-Persona](https://github.com/moo-jin/Epersona)

**2026.06–08 · 팀 프로젝트**  
Python · OpenAI API · Pydantic · JavaScript

시장 사건을 입력하면 기업별 AI 에이전트가 서로의 선택에 반응하는 과정을 보여줍니다.

초기 기업 페르소나 시뮬레이터와 웹 UI를 만들었습니다. 이후 mj_db 브랜치에서 기업 이름과 별칭을 하나의 식별자로 통합하고, 기업과 사건을 연결하는 위키와 오프라인 뷰어를 구현했습니다.

HBM 공급 사례에서 8개 기업의 기존 시뮬레이션 캐시를 모두 재사용했습니다. 첫 실행 기록에는 기업 17개와 사건 1개의 위키 페이지가 생성됐고 검증 실패는 없었습니다.

[첫 실행 보고서](https://github.com/moo-jin/Epersona/blob/mj_db/output/wiki-first-run-report.md)

### [Block Diffusion LLM](https://github.com/moo-jin/block-diffusion-llm)

**2026.01–02 · MLVLAB 인턴**  
Fast-dLLM v2 · AdaBlock · GSM8K · Semi-AR Decoding

문장의 의미가 끊기는 지점에 맞춰 한 번에 생성하는 토큰 수를 조절했습니다.

MLVLAB 인턴 기간에 진행한 개인 연구입니다. Fast-dLLM v2 7B에서 토큰별 신뢰도를 먼저 계산하고 줄바꿈, 마침표, 쉼표를 기준으로 블록을 나누는 방법을 실험했습니다. AdaBlock v2는 구분자를 찾지 못하면 32토큰을 유지합니다.

GSM8K에서 난이도별로 20문항씩 평가했습니다. AdaBlock v2는 고정 32토큰 방식보다 쉬운 문제를 한 개 더 맞히고 중간 난이도 문제를 한 개 덜 맞혔습니다. 전체 정답 수는 같았고 평균 처리 시간은 1초 늘었습니다.

[분석 코드](https://github.com/moo-jin/block-diffusion-llm/blob/main/bd3lm/adablock_analyze.py)

### [자연어 기반 SQL 질의](https://github.com/moo-jin/RAG-project)

**2025.05 · CS360 과제**  
Python · Ollama · MySQL · pandas

자연어 질문을 SQL로 변환하고 실행 오류가 나면 쿼리를 고쳐 다시 실행합니다.

질문에 테이블 구조, 열의 의미, 조인과 집계 예시를 함께 전달하도록 프롬프트를 작성했습니다. SQL 추출과 데이터베이스 응답 정규화 코드를 수정했습니다.

첫 실행에서 오류가 반환되면 기존 SQL과 수정 지침을 반영해 한 번 더 생성합니다. 재실행 결과도 같은 파서에 통과시켜 답의 자료형을 맞췄습니다.

[질의 처리 코드](https://github.com/moo-jin/RAG-project/blob/main/src/rag.py)

## 로보틱스

### RIRO Lab · VLA 정밀 조작 평가

**2025 하반기 · 연구 인턴**

Isaac Lab · Isaac Sim · VLA · 강화학습 · Peg-in-Hole

핀 삽입에 성공한 영상에서도 로봇이 구멍 가장자리에 핀을 대고 미끄러뜨리는 동작이 보였습니다. 삽입 성공률만으로는 시각 정보를 이용해 위치를 얼마나 정확히 맞췄는지 알기 어려웠습니다.

RIRO Lab 인턴으로 Isaac Lab에서 강화학습 정책의 시연을 수집하고, 시각·언어·행동(VLA) 모델의 학습과 평가를 연결했습니다. 시뮬레이션 영상과 궤적을 검토한 뒤 접촉 센서를 추가하고, 불필요한 접촉력이 작아지도록 정책의 학습 조건을 조정했습니다.

핀과 구멍을 먼저 정렬하는 시연이 더 많이 포함된 데이터셋을 다시 만들었습니다. 이 데이터로 VLA 모델을 재학습하고 기존과 같은 성공 기준으로 성능을 비교했습니다.

### EE405 · 음성 명령으로 큐브 배달

**2025.09–12 · 로봇 4실 · 3인 팀**

ROS 2 · Gemini · Whisper · Karto SLAM · MPPI · ICP · 역기구학

큐브와 목적지의 위치가 매번 바뀌는 환경에서 “강아지 사진 앞의 큐브를 고양이 사진 앞으로 옮기고 돌아와”라는 지시를 로봇이 실행할 수 있는 순서로 바꿔야 했습니다.

EE405 로봇 4실 팀 프로젝트에서 음성 입력과 작업 계획을 맡았습니다. Whisper로 음성을 텍스트로 바꾸고, Gemini가 주변을 스캔한 이미지와 명령을 함께 읽어 이동·집기·놓기·복귀 순서를 정하도록 프롬프트를 설계했습니다.

계획을 ROS 2의 주행·조작 모듈과 연결했습니다. 팀은 Karto SLAM으로 지도를 만들고 MPPI로 장애물을 피해 이동했습니다. ICP로 큐브의 위치와 방향을 추정한 뒤 역기구학으로 로봇 팔을 움직여 큐브를 옮겼습니다.

[로보틱스 상세 보기](https://moo-jin.github.io/#robotics) · [연구 요약 PDF](https://moo-jin.github.io/Mujin-Shin-Portfolio.pdf#page=3)

## 다른 공개 저장소

### [ProMetaR 표정 데이터 확장](https://github.com/moo-jin/ProMetaR)

**2025.05 · 포크 확장**  
Python · Dassl · CLIP · Few-shot

프롬프트 학습 실험에 기본 표정과 복합 표정 데이터셋을 연결했습니다.

[데이터 로더](https://github.com/moo-jin/ProMetaR/tree/main/datasets)

### [Express 라우팅 실습](https://github.com/moo-jin/nodejs-study)

**2025.01 · 웹 기초**  
JavaScript · Node.js · Express

Node.js 서버에서 경로 변수와 쿼리 문자열을 구분해 JSON으로 응답했습니다.

[라우팅 코드](https://github.com/moo-jin/nodejs-study/blob/main/index.js)

### [EE485](https://github.com/moo-jin/EE485)

**2021.06 · 수업 실습**  
C · Git

C 파일을 나눠 작성하고 브랜치 생성과 병합을 연습했습니다.

[커밋 기록](https://github.com/moo-jin/EE485/commits/master/)

### [EE485s](https://github.com/moo-jin/EE485s)

**2021.06 · 수업 실습**  
C · Git

EE485와 같은 주제의 별도 Git 실습 기록입니다.

[커밋 기록](https://github.com/moo-jin/EE485s/commits/master/)

### [GitHub 프로필](https://github.com/moo-jin/moo-jin)

**2021–2025 · 프로필**  
Markdown

KAIST 전기전자·전산 분야와 AI, 지능형 로봇에 대한 관심사를 소개합니다.

[프로필 README](https://github.com/moo-jin/moo-jin/blob/main/README.md)

## 사이트 관리

GitHub Pages에서 `main` 브랜치의 루트 폴더를 배포합니다. 웹 목록과 프로젝트 상세 설명은 [data.js](data.js)에서 수정합니다. 첫 세 항목이 대표 프로젝트로 표시됩니다. 프로젝트를 바꿀 때 이 문서와 PDF도 함께 갱신합니다.

로컬 확인은 저장소 루트에서 `python -m http.server 8080 --bind 127.0.0.1`을 실행한 뒤 브라우저에서 `http://127.0.0.1:8080/`을 엽니다.

[Pretendard 글꼴 라이선스](pretendard-license.txt)
