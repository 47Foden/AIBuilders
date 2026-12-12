# The Final Interview

**“세 번 틀리면… 여기서 못 나가.”**

학부연구생 면접을 소재로 한 한국어 웹 공포 게임입니다. 여섯 연구실 중 한 곳을 골라 자기소개부터 연구 제안까지 여섯 질문에 답하세요. 답변을 쓰다가 멈추면 면접관이 가까이 다가옵니다. 좋은 답변으로 면접관을 진정시키면 방금 한 말을 더 깊이 파고들기도 합니다.

**AI 면접**은 서버에 OpenAI API 키를 설정하면 활성화됩니다. 키가 없으면 기본 문제로 연습할 수 있습니다.

![The Final Interview 메인 화면. 어두운 복도에서 여섯 연구실 중 하나를 선택한다.](docs/screenshots/lobby.jpg)

[예상 질문 연습](#예상-질문-연습) · [바로 실행하기](#로컬-실행) · [연구실별 질문](#연구실별-질문) · [채점 방식](#채점-방식) · [Vercel 배포](#vercel-배포)

> [!WARNING]
> 갑작스러운 공포 이미지와 큰 효과음이 등장합니다. 첫 클릭 또는 터치부터 음산한 배경음이 반복됩니다. 오답과 시간 초과를 합쳐 첫 번째와 두 번째 실패에는 서로 다른 괴물 울음이 들립니다. 세 번째에는 괴물이 웃다가 비명을 지르며 달려듭니다. 오른쪽 위 스피커 버튼으로 연출 중에도 소리를 끌 수 있습니다. 게임 속 면접관과 질문은 창작이며 실제 대학이나 연구실의 공식 면접과 무관합니다.

예상 질문과 실전 문항, 모범 답안은 한국어 문장 안에 `causal masking`, `sparse matrix`처럼 영어 전문 용어를 사용합니다. 답변에는 한글과 영어 용어를 섞어 써도 됩니다.

## 예상 질문 연습

예상 질문은 존댓말로, 실전 면접관의 질문은 반말로 표시합니다.

연구실 카드의 **예상 질문**을 누르면 전공 질문이 **12문항**씩 나옵니다. 기초, 핵심 개념, 연구 응용, 심화가 각각 3문항입니다. 답안과 힌트는 표시하지 않습니다. 자기소개와 연구 제안은 실전 면접에서만 나옵니다.

![MLSys Lab 전공 예상 질문 목록](docs/screenshots/practice.jpg)

- **AI 예상 질문**은 연구실별 세부 소재 24개 중 서로 다른 12개를 정해 한 번에 생성합니다. 다시 열거나 **새 질문**을 누르면 직전에 쓴 소재를 피하고 질문 방향도 다시 섞습니다. 매번 API 비용이 발생할 수 있습니다.
- **AI 미연결** 또는 **AI 생성 실패**가 표시되면 연구실당 84개 기본 질문 조합에서 무작위로 선택합니다.
- 브라우저는 연구실별로 최근 예상 질문 36개와 소재 번호를 저장합니다. 공백과 문장부호를 제외한 동일 문장을 걸러냅니다. 의미가 비슷한 표현은 다시 나올 수 있습니다. 답변은 이 이력에 저장하지 않습니다.
- **면접실 입장**을 누르면 같은 연구실로 이동합니다. 실전은 예상 질문과 별도로 출제됩니다.

## 플레이 방법

1. 연구실을 선택하고 **면접 시작**을 누릅니다. 첫 질문은 자기소개나 지원 계기가 된 경험에 관한 질문이며 제한 시간은 **50초**입니다. 질문이 화면에 나타난 후에만 시간이 흐릅니다.
2. 제한 시간 안에 답변을 입력하고 **답변 제출** 또는 `Enter`를 누릅니다. 줄바꿈은 `Shift` + `Enter`입니다.
3. 채점 결과와 모범 답안 또는 평가 기준을 확인한 뒤 **다음 질문**을 누릅니다.
4. 오답과 시간 초과를 합쳐 **세 번째 실패**가 발생하면 즉시 탈락합니다. 실패가 두 번 이하인 상태로 마지막 문항까지 마치면 합격합니다.

![MLSys Lab의 두 번째 질문. 남은 시간을 보며 linear regression의 학습 방법을 설명하는 화면](docs/screenshots/interview.jpg)

| 1번 · 자기소개 | 2번 · 기초 | 3번 · 핵심 개념 | 4번 · 응용 | 5번 · 심화 | 6번 · 연구 제안 |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 50초 | 50초 | 60초 | 75초 | 95초 | 120초 |

입력을 시작한 뒤 **5초간** 내용이 바뀌지 않으면 분노가 10%p씩 오릅니다. 오답이나 시간 초과는 분노를 30%p 올립니다. 분노가 30%에 도달하면 면접관의 표정과 조명이 바뀝니다. 입력을 멈춘 것만으로는 실패 횟수가 늘지 않습니다.

문항을 통과하면 호감도가 오르고 분노가 내려갑니다. 아래는 같은 면접에서 연속으로 두 질문에 답한 장면입니다.

| training과 inference의 차이를 설명하지 못한 직후 | 다음 KV cache 질문에서 100점을 받은 직후 |
|---|---|
| ![분노가 30%로 오르며 붉게 변한 방](docs/screenshots/anger.jpg) | ![호감도 10점 상승으로 분노가 0%가 된 방](docs/screenshots/calm.jpg) |

**면접 포기**를 누르면 작성 중인 답변과 진행 상황이 초기화되고 연구실 선택 화면으로 돌아갑니다. 채점을 기다리는 중에도 포기할 수 있습니다.

## 탈락 후 복습

세 번째 실패로 탈락하면 공포 연출이 끝난 직후 결과 아래에 **면접 복습**이 나타납니다. 실패한 세 문항의 질문, 내 답변, 부족했던 부분과 모범 답안 또는 평가 기준을 함께 확인할 수 있습니다.

시간을 초과한 문항은 작성 중이던 답변을 보여주고, 내용 채점 없이 시간 관리 방법을 안내합니다. 복습 내용은 현재 화면에서만 볼 수 있습니다. 다시 도전하거나 면접실 목록으로 돌아가거나 새로고침하면 사라집니다.

<details>
<summary>탈락 후 복습 화면 보기 · 공포 이미지 주의</summary>

![실패한 문항별 보완점과 시간 초과 시 작성 중이던 답변을 보여주는 복습 화면](docs/screenshots/review.jpg)

</details>

## 연구실별 질문

AI 면접에서는 매 문항마다 연구실, 현재 단계, 제한 시간, 앞서 나온 질문을 바탕으로 질문과 모범 답안, 핵심 개념 다섯 개를 함께 생성합니다. 전공 단계마다 최근 네 번 사용한 AI 소재를 피하고 질문 방향을 무작위로 선택합니다. 예를 들어 sparse matrix multiplication의 부하 불균형에 대해 원인을 묻거나 개선 효과를 측정하는 방법을 물을 수 있습니다.

**직전 답변이 80점 이상이면** 그 답변을 바탕으로 다음 단계의 꼬리 질문을 만듭니다. 예를 들어 GPU batch size와 throughput의 관계를 설명했다면 다음 응용 문항에서 “실시간 서비스에서 응답이 늦어졌다면 batch를 어떻게 조정할까?”라고 물을 수 있습니다. 꼬리 질문도 한 문항으로 계산하므로 면접은 최대 6문항입니다.

AI 출제에 실패하면 해당 단계만 기본 문제로 바꿔 로컬에서 채점하고 다음 단계에서 다시 시도합니다. 기본 면접은 단계별 세 가지 문항 중 직전에 사용한 문항을 제외하고 무작위로 선택합니다. 화면에 **AI 출제**, **AI 꼬리 질문**, **기본 문제** 중 하나가 표시됩니다. 아래 표는 키 없이도 풀 수 있는 기본 문제의 예시입니다. 아래 연구실 이름을 누르면 각 연구실 홈페이지로 이동합니다.

| 면접실 | 기초 주제 | 심화 질문 예시 |
|---|---|---|
| 01 · [MLSys Lab](https://mlsys.sogang.ac.kr/home) | linear regression, training과 inference | KV cache 메모리를 줄일 방법 두 가지와 각각의 대가는? |
| 02 · [NLP&ISDS Lab](https://isds.sogang.ac.kr/) | tokenization, RAG | 검색 품질을 높이고 검색 단계만 따로 평가하려면? |
| 03 · [Smart Vision & Media Lab](https://sites.google.com/view/csi2267svm) | RGB channel, object detection | super-resolution에서 PSNR이 높아도 이미지가 흐릿해 보이는 이유는? |
| 04 · [AISys Lab](https://aisys.sogang.ac.kr/) | GPU 병렬 연산, throughput과 latency | mixed precision training에서 수치 불안정을 줄이려면? |
| 05 · [HAILO Lab](https://hailolab-sogang.github.io/) | 문맥에 따른 의미, social bias | vision-language model의 문화 이해도를 어떤 데이터와 지표로 평가할까? |
| 06 · [DiSCoS Lab](https://discos.sogang.ac.kr/) | memory와 SSD, cache | 데이터가 저장된 곳으로 연산을 옮기면 어떤 장점과 한계가 있을까? |

### 전공 소재를 정할 때 참고한 공개 자료

연구실과 연구진의 공개 프로젝트를 참고해 학부 수준의 관련 개념까지 범위를 넓혔습니다. 실제 면접 기출문제가 아니며, 실행 중에 사이트를 검색하지 않습니다.

- MLSys · [sparse attention과 GPU 학습 가속](https://github.com/mlsys-lab-sogang/SAT), [layer별 sparse training](https://github.com/mlsys-lab-sogang/SPION)
- NLP&ISDS · [음성·텍스트 검색](https://github.com/sogang-isds/Omni-Embed-Audio), [한국 문화 시각 질의응답](https://github.com/sogang-isds/k-culture-vqa-eval)
- Smart Vision & Media · [SepSRNet 경량 super-resolution](https://github.com/junkim1310/NTIRE-2025-Efficient-SR-Challenge-SVM-43)
- AISys · [activation sparsity 예측](https://github.com/Sogang-aisys/Sparseinfer), [그룹 기반 추론 가속](https://github.com/Sogang-aisys/Grasp)
- HAILO · [preference learning, 문화 이해, multilingual transfer 논문 목록](https://hailolab-sogang.github.io/research)
- DiSCoS · [LSM 트리 컴팩션](https://github.com/DISCOS-LAB/DownForce), [샤드 기반 쓰기 정체 완화](https://github.com/DISCOS-LAB/DiaLSM)

### 면접실별 괴물

면접관은 모두 게임을 위해 만든 가상의 괴물입니다. 괴물의 외모나 행동은 실제 인물과 무관합니다. 각 면접실에는 평상시와 분노 상태의 이미지가 한 쌍씩 있습니다.

<details>
<summary>면접관 6종 미리 보기 · 공포 이미지 주의</summary>

| MLSys | NLP&ISDS | Smart Vision & Media |
|---|---|---|
| ![MLSys 면접관](public/room.webp) | ![NLP 면접관](public/room-nlp.webp) | ![비전 면접관](public/room-vision.webp) |
| **AISys** | **HAILO** | **DiSCoS** |
| ![AISys 면접관](public/room-aisys.webp) | ![HAILO 면접관](public/room-hailo.webp) | ![DiSCoS 면접관](public/room-discos.webp) |

</details>

## 채점 방식

| 문항 | 통과 기준 | 기본 로컬 채점 |
|---|---|---|
| 자기소개 · 연구 제안 | 구체성 40점 이상 | 해당 질문에서 요구한 항목 중 답변에서 확인한 비율을 100점으로 환산 |
| 지식 질문 | 일치율 60% 이상 | 모범 답안의 핵심 개념 다섯 개 중 세 개 이상에 해당하는 표현을 인식하면 통과 |

예를 들어 “어떤 경험으로 이 분야에 관심이 생겼지? 네 역할과 성과를 포함해 소개해 봐.”에서는 **경험, 직접 맡은 역할, 성과**만 평가합니다. 전공이나 학년을 밝히지 않아도 됩니다. 로컬 채점에서는 공백을 제외한 답변이 8자 미만이거나 서로 다른 문자가 6개 미만이면 0점으로 처리합니다.

linear regression 답변에서는 **input variable, linear relationship, 예측, 오차, 최소화**를 각각 확인합니다. 로컬 채점은 브라우저에서 표현을 대조하므로 같은 뜻의 다른 표현을 놓치거나 모순된 답변에 점수를 줄 수 있습니다.

AI 채점은 GPT-4.1 mini가 실제 질문에서 요구한 항목에 따라 점수와 보완점을 반환합니다. 채점 요청이 실패하면 같은 문항의 핵심 표현으로 브라우저에서 채점합니다. 출제 방식은 문항 상단에서, 실제 채점 방식은 결과에서 확인할 수 있습니다.

![기본 문제의 로컬 채점 결과와 호감도 증가량](docs/screenshots/feedback.jpg)

### 호감도와 분노

- 통과한 자기소개와 연구 제안은 점수의 30%, 지식 문항은 10%를 반올림해 호감도에 더합니다. 총점은 최대 100입니다.
- 호감도 1점당 분노가 3%p씩 내려가며 0% 아래로 내려가지 않습니다. 분노가 30% 미만으로 내려가면 원래 표정으로 돌아옵니다. 호감도가 높고 분노가 낮을수록 조명이 밝아지고 배경음이 작아집니다.
- 예를 들어 지식 문항에서 90점을 받으면 호감도는 9점 오르고 분노는 최대 27%p 감소합니다. 이전 실패 횟수는 그대로 남습니다.

## 로컬 실행

Node.js 22 이상이 필요합니다. 별도 패키지 설치나 빌드 없이 실행할 수 있습니다.

```bash
git clone https://github.com/47Foden/AIBuilders.git
cd AIBuilders
npm start
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다. 기본 설정에서는 답변이 브라우저 안에서 채점됩니다.

### AI 출제와 채점 켜기

1. 서버를 종료하고 저장소 루트에서 `cp -n .env.example .env`를 실행합니다.
2. `.env`의 `OPENAI_API_KEY=` 뒤에 본인의 API 키를 입력합니다.
3. `node --env-file=.env server.mjs`로 다시 실행합니다. [채점 모드 확인](http://localhost:3000/mode)에서 `AI`가 표시되면 서버에 키가 설정된 상태입니다.

AI 모드에서는 채점할 때 답변이 OpenAI에 전송되며 꼬리 질문을 만들 때 직전 답변을 다시 보냅니다. 면접 한 번에 출제 6회와 채점 6회까지 API 비용이 발생할 수 있습니다. 답변에 개인정보를 넣지 마세요. 키는 서버의 환경 변수로만 관리하고 저장소에 올리지 마세요.

## 구현 구조

| 파일 | 역할 |
|---|---|
| [public/game.js](public/game.js) | 전공 예상 질문 목록, 화면 전환, 제한 시간, 분노와 호감도, 면접 포기 시 채점 요청 취소 |
| [public/audio.js](public/audio.js) | Web Audio API로 배경음과 괴물 소리 재생, 호감도와 분노에 따른 음량 조절, 전체 음소거 |
| [public/terms.js](public/terms.js) | 전문 용어의 영문 표기, 조사 처리와 한영 채점 동의어 |
| [public/rubrics.js](public/rubrics.js) | 자기소개·연구 제안 변형별 질문과 평가 기준, 지식 문항 복습 항목 |
| [public/topics.js](public/topics.js) | 연구실별 세부 소재와 질문 유형 |
| [public/reserve.js](public/reserve.js) | 실전 기본 문제의 추가 모범 답안 및 채점 기준 |
| [public/preview.js](public/preview.js) | 면접관 이미지 선택, 전공 예상 질문 무작위 추출 |
| [public/questions.mjs](public/questions.mjs) | 연구실별 질문, 모범 답안, 핵심 표현과 로컬 채점 함수 |
| [public/style.css](public/style.css) | 반응형 화면, 면접관 확대와 조명 변화, 탈락 애니메이션 |
| [server.mjs](server.mjs) | 로컬 Node.js HTTP 서버와 정적 파일 제공 |
| [api/question.js](api/question.js) | 전공 예상 질문 12개 생성, 실전 단계별 출제와 꼬리 질문 생성 |
| [lib/interview.js](lib/interview.js) | OpenAI 요청, 입력 검사, 생성한 문항과 채점 기준의 서명 및 검증 |
| [api/mode.js](api/mode.js) · [api/grade.js](api/grade.js) | 채점 모드 확인, 입력 검증과 OpenAI Responses API 호출 |
| [vercel.json](vercel.json) | 정적 파일 디렉터리와 Vercel Functions 경로 설정 |

브라우저는 시작할 때 `GET /mode`로 AI 사용 여부를 확인합니다. AI 모드에서는 `POST /question`이 문항과 채점 기준을 반환합니다. 답변을 제출하면 `POST /grade`가 문항의 서명을 확인한 뒤 채점을 요청합니다. 로컬 서버와 Vercel은 같은 함수를 사용합니다.

## Vercel 배포

[GitHub 저장소를 Vercel로 가져오기](https://vercel.com/new/import?s=https%3A%2F%2Fgithub.com%2F47Foden%2FAIBuilders)

저장소 루트를 그대로 유지하고 **Deploy**를 누릅니다. 정적 파일은 `public/`에서 제공하며 `/mode`, `/question`, `/grade`는 Vercel Functions로 연결됩니다. 배포 후 첫 화면에 면접실 여섯 개가 표시되는지 확인하고, 한 곳에 입장해 답변 제출과 채점을 시험하세요.

> [!IMPORTANT]
> 현재 출제·채점 API에는 사용자 인증과 호출량 제한이 없습니다. 공개 배포에서는 API 키를 비워 두면 브라우저 채점으로 동작합니다. 유료 AI 채점을 공개하려면 먼저 인증과 요청 제한을 적용하세요.

## 글꼴

합격·탈락 화면은 East Sea Dokdo 글꼴의 일부 글자를 사용합니다. [SIL Open Font License](public/OFL.txt)
