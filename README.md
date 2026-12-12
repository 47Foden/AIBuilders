# The Final Interview

Node.js 22 이상에서 `node server.mjs` 실행 후 http://localhost:3000 접속. 패키지 설치가 필요 없습니다.

6개 연구실별 총 6문항. 면접 중 상단의 **면접 포기**를 누르면 진행 상황을 지우고 면접실 선택 화면으로 돌아갑니다. Enter로 제출하고 Shift+Enter로 줄을 바꿉니다. 오답과 시간 초과가 총 3회면 탈락합니다. 갑작스러운 소리와 공포 연출에 주의하세요. 연구실 이름을 소재로 한 창작 게임으로 실제 면접 내용이나 인물을 재현하지 않습니다.

기본 로컬 평가는 개념군 5개 중 3개 이상을 인식하면 통과하며, 문장의 의미나 모순을 완전히 이해하지 못합니다. 자기소개와 연구 제안은 구체적인 항목 수와 분량을 평가합니다.

선택적으로 서버의 OPENAI_API_KEY를 설정하면 GPT-4.1 mini에 답변을 보내 평가하며 비용이 발생합니다. 개인정보는 입력하지 마세요. 연결 실패 시 로컬 평가로 전환됩니다. 키를 설정한 서버는 신뢰하는 개인 환경에서만 사용하세요. 공개 서비스용 인증 및 요청 제한은 포함되지 않습니다.

제목 글꼴은 East Sea Dokdo의 일부 글자입니다. 라이선스는 public/OFL.txt를 참고하세요.

## AI 채점 설정

저장소 루트에서 `cp -n .env.example .env`를 실행하고 `.env`의 `OPENAI_API_KEY=` 뒤에 키를 입력하세요. 서버는 `node --env-file=.env server.mjs`로 실행하세요. 키를 비워 두면 기본 로컬 채점을 사용합니다.

## Vercel 배포

[The Final Interview를 Vercel에 가져오기](https://vercel.com/new/import?s=https%3A%2F%2Fgithub.com%2F47Foden%2FAIBuilders)

저장소 루트를 유지하고 Deploy를 누르세요. 정적 파일은 public에서 제공하고 /mode와 /grade는 Vercel Functions로 연결합니다. 환경 변수 없이도 로컬 채점으로 동작합니다. 공개 배포에는 API 키를 등록하지 않는 것을 권장합니다. AI 채점은 인증 및 호출량 제한을 별도로 적용한 뒤 활성화하세요.
