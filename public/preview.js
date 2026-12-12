import {englishTerms} from './terms.js'
import {syllabus,variants,shuffle,normalize} from './topics.js'



const monsterIds=['','nlp','vision','aisys','hailo','discos']
export function backdrop(room,angry=false){
 const id=monsterIds[room]
 return (angry?'angry':'room')+(id?'-'+id:'')+'.webp'
}

const politeQuestions=[
 ['linear regression은 어떤 방식으로 학습하나요?','training과 inference는 어떻게 다른가요?','LLM inference에서 KV cache가 필요한 이유는 무엇인가요?','KV cache의 memory 사용량을 줄이는 두 가지 방법에는 각각 어떤 단점이 있나요?'],
 ['tokenization은 왜 필요한가요?','RAG로 답변을 생성하는 과정을 설명해 주세요.','attention에서 Q, K, V는 각각 어떤 역할을 하나요?','RAG의 검색 품질을 개선하고 평가할 방법을 제안해 주세요.'],
 ['디지털 이미지의 resolution과 RGB channel은 무엇을 뜻하나요?','image classification과 object detection의 출력은 어떻게 다른가요?','CNN에서 convolution으로 특징을 추출하는 원리를 설명해 주세요.','super-resolution에서 PSNR이 높아도 흐릿해 보이는 이유와 개선책은 무엇인가요?'],
 ['GPU가 neural network 연산에 유리한 이유는 무엇인가요?','throughput과 latency는 어떻게 다른가요?','batch size가 커지면 GPU throughput과 응답 시간은 어떻게 달라지나요?','mixed precision training에서 수치 불안정을 어떻게 줄일 수 있나요?'],
 ['문맥에 따라 같은 단어의 의미가 달라지는 예를 들어 주세요.','language model이 사회적 편향을 학습하는 과정을 설명해 주세요.','사람이 chatbot 답변을 평가할 때 신뢰도를 어떻게 높일 수 있나요?','vision-language model의 문화 이해도를 평가할 데이터와 지표를 어떻게 설계하시겠습니까?'],
 ['DRAM과 SSD의 속도와 영속성을 비교해 주세요.','cache가 데이터 접근을 빠르게 하는 원리는 무엇인가요?','GPU가 데이터를 기다린다면 입력 병목을 어떻게 찾고 줄이시겠습니까?','저장 장치 가까이에서 연산할 때 장점과 한계는 무엇인가요?']
]

const alternatives=[
 [
  ['과적합은 훈련 오차와 검증 오차에 어떻게 나타나나요?','학습률이 지나치게 크면 어떤 현상이 생기나요?'],
  ['경사하강법에서 배치 크기가 기울기 추정에 어떤 영향을 주나요?','데이터 병렬화와 모델 병렬화는 무엇이 다른가요?'],
  ['추론 서버에서 요청 대기 시간이 길어지면 어떤 지표부터 확인할까요?','긴 프롬프트를 반복 처리할 때 어떤 계산을 재사용할 수 있나요?'],
  ['여러 GPU에서 그래디언트 통신과 연산을 어떻게 겹칠 수 있나요?','LLM 양자화 후 속도 향상과 품질 저하를 어떻게 비교할까요?']
 ],[
  ['단어 임베딩은 원핫 벡터와 어떻게 다른가요?','언어 모델에서 다음 토큰의 확률은 무엇을 의미하나요?'],
  ['위치 인코딩은 Transformer에서 어떤 역할을 하나요?','causal masking이 없으면 다음 token을 예측할 때 어떤 문제가 생기나요?'],
  ['한국어 검색에서 띄어쓰기 오류에 어떻게 대응할 수 있나요?','대화에서 생략된 주어를 복원하려면 어떤 정보를 활용할까요?'],
  ['긴 문서를 분할할 때 검색 재현율과 문맥 보존을 어떻게 조절할까요?','생성 모델의 환각과 검색 실패를 실험으로 어떻게 구분하나요?']
 ],[
  ['이미지에서 픽셀과 채널은 무엇인가요?','공간 해상도와 색 깊이는 어떻게 다른가요?'],
  ['합성곱의 스트라이드와 패딩이 출력 크기를 어떻게 바꾸나요?','분류와 의미 분할의 학습 목표는 어떻게 다른가요?'],
  ['저조도 영상의 노이즈를 줄이면서 윤곽선을 어떻게 보존하나요?','작은 객체를 놓치는 탐지 모델의 입력을 어떻게 개선할까요?'],
  ['영상 복원에서 프레임 간 깜빡임을 줄이려면 어떤 손실을 추가할까요?','경량 초해상도 모델의 실제 모바일 성능을 어떻게 측정할까요?']
 ],[
  ['메모리 대역폭과 용량의 차이는 무엇인가요?','CPU와 GPU는 어떤 작업에 각각 적합한가요?'],
  ['데이터 병렬화에서 그래디언트 동기화가 필요한 이유는 무엇인가요?','GPU의 공유 메모리가 연산 속도에 어떤 영향을 주나요?'],
  ['작은 커널이 연속 실행될 때 커널 융합은 어떻게 도움이 되나요?','GPU 메모리가 부족할 때 그래디언트 누적을 어떻게 적용할까요?'],
  ['연산 병목과 메모리 병목을 루프라인 모델로 어떻게 구별하나요?','여러 GPU에서 통신 비용이 커지면 병렬화 전략을 어떻게 바꿀까요?']
 ],[
  ['언어 데이터에서 대표성이 중요한 이유는 무엇인가요?','감성 분석에서 반어 표현이 어려운 이유는 무엇인가요?'],
  ['주석자 간 일치도가 낮을 때 어떤 원인을 살펴봐야 하나요?','언어 모델의 공정성과 전체 정확도는 어떻게 다른가요?'],
  ['방언 사용자의 음성 인식 오류를 어떻게 분석할까요?','챗봇의 존댓말 사용이 적절한지 어떤 기준으로 평가할까요?'],
  ['문화적 편향과 번역 오류를 어떻게 분리해 측정할까요?','소수 집단의 표본이 적을 때 성능 격차의 불확실성을 어떻게 추정할까요?']
 ],[
  ['순차 읽기와 임의 읽기는 어떻게 다른가요?','캐시 적중률은 무엇을 뜻하나요?'],
  ['쓰기 증폭은 SSD 수명에 어떤 영향을 주나요?','행 기반 저장과 열 기반 저장은 어떤 쿼리에 유리한가요?'],
  ['작은 파일이 많은 학습 데이터의 읽기 비용을 어떻게 줄일까요?','메모리가 제한된 서버에서 캐시 교체 정책을 어떻게 고를까요?'],
  ['LSM 트리의 컴팩션이 꼬리 지연 시간에 미치는 영향을 어떻게 줄일까요?','분산 저장소에서 복제 비용과 읽기 일관성을 어떻게 조절할까요?']
 ]
]

export function localPreview(room,exclude=[]){
 const recent=exclude.map(normalize)
 return syllabus[room].flatMap((topics,i)=>{
  const bank=shuffle([
   ...topics.flatMap(topic=>variants[i].map(form=>({topic,form,text:topic+' — '+form}))),
   ...[politeQuestions[room][i],...alternatives[room][i]].map(text=>({topic:englishTerms(text),text:englishTerms(text)}))
  ])
  // Prefer unused concepts, then the least recently seen wording.
  const rank=({topic,text})=>{
   const exact=recent.indexOf(normalize(text))
   if(exact>=0)return 100+exact
   return recent.slice(-12).some(q=>q.startsWith(normalize(topic)))?1:0
  }
  const used=new Set()
  const result=[]
  const forms=new Set()
  const ranked=bank.map(item=>({...item,priority:rank(item)}))
  while(result.length<3){
   const score=item=>item.priority+(item.form&&forms.has(item.form)?2:0)
   const item=ranked.filter(x=>!used.has(x.topic)).sort((a,b)=>score(a)-score(b))[0]
   used.add(item.topic)
   forms.add(item.form)
   result.push(item.text)
  }
  return result
 })
}
