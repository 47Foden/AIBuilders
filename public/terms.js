// Group terms by the final sound of the English term in Korean speech.
// The group determines which Korean particle follows a substituted term.
const groups=[
 // Vowel
 `B 트리=B-tree
KV 캐시=KV cache
LSM 트리=LSM tree
가중 평균=weighted average
가중치=weight
강건성=robustness
검증 오차=validation error
경사 하강법=gradient descent
계층=layer
공간 지역성=spatial locality
공유 메모리=shared memory
광류=optical flow
광학 흐름=optical flow
교차 엔트로피=cross entropy
그래디언트=gradient
기울기=gradient
꼬리 지연=tail latency
내적=dot product
노드=node
노이즈=noise
대역폭=bandwidth
데이터=data
드롭아웃=dropout
디스크=disk
디코더=decoder
라벨 잡음=label noise
레이블 잡음=label noise
레이어=layer
리랭커=reranker
마스크=mask
메모리=memory
메타데이터=metadata
명시적 피드백=explicit feedback
미니배치=mini-batch
미탐=false negative
밀집 행렬=dense matrix
배치=batch
배치 크기=batch size
벡터=vector
부트스트랩=bootstrap
분산 추론=distributed inference
블록 희소성=block sparsity
블룸 필터=Bloom filter
비정형 희소성=unstructured sparsity
산술 집약도=arithmetic intensity
샤드=shard
서브워드=subword
선호 데이터=preference data
소프트맥스=softmax
손실=loss
순전파=forward pass
스레드=thread
스트라이드=stride
슬라이딩 윈도우=sliding window
시간 지역성=temporal locality
시스템 프롬프트=system prompt
시퀀스=sequence
암묵적 피드백=implicit feedback
어텐션 마스크=attention mask
어휘 사전=vocabulary
언더플로=underflow
언어 데이터=language data
오탐=false positive
옵티마이저=optimizer
워커=worker
워프=warp
위치 상자=bounding box
음성 합성=speech synthesis
음향 특징=acoustic feature
인과 마스크=causal mask
인덱스=index
인코더=encoder
전역 메모리=global memory
접두사=prefix
정확도=accuracy
제곱 오차=squared error
지각 손실=perceptual loss
지연 시간=latency
질의=query
청크=chunk
체크포인트=checkpoint
최적화 알고리즘=optimizer
추론=inference
카파=Kappa
캐시=cache
코사인 유사도=cosine similarity
코어=core
쿼리=query
클래스=class
키워드=keyword
키워드 검색=keyword search
텐서=tensor
텐서 코어=Tensor Core
트랜스포머=Transformer
패딩 마스크=padding mask
편향=bias
평균 제곱 오차=mean squared error
프레임률=frame rate
프롬프트=prompt
플러시=flush
필터=filter
학습 데이터=training data
학습 속도=training speed
학습률=learning rate
행렬=matrix
헤드=head
활성값 희소성=activation sparsity
훈련 데이터=training data
훈련 오차=training error
희소 패턴=sparse pattern
희소 행렬=sparse matrix
희소도=sparsity
희소성=sparsity`,
 // Consonant
 `가중합=weighted sum
가지치기=pruning
감성 분석=sentiment analysis
강화 학습=reinforcement learning
개인화=personalization
객체 검출=object detection
객체 탐지=object detection
고해상도=high resolution
과소적합=underfitting
과적합=overfitting
교차 어텐션=cross-attention
그래디언트 누적=gradient accumulation
그룹 쿼리 어텐션=grouped-query attention
기울기 누적=gradient accumulation
깊이별 합성곱=depthwise convolution
다국어 전이=multilingual transfer
다국어 전이 학습=multilingual transfer learning
대조 학습=contrastive learning
대화 의도=dialogue intent
데이터 병렬 학습=data parallel training
데이터 병렬화=data parallelism
데이터셋=dataset
도메인 전이=domain adaptation
디코딩=decoding
로지스틱 회귀=logistic regression
마스킹=masking
인과 마스킹=causal masking
머신러닝=machine learning
멀티모달=multimodal
멀티헤드 어텐션=multi-head attention
모델 병렬화=model parallelism
모델 양자화=model quantization
모델 학습=model training
문맥=context
문서 임베딩=document embedding
미세조정=fine-tuning
밀집 임베딩=dense embedding
배칭=batching
병렬화=parallelization
분류=classification
분산 학습=distributed training
블록=block
비지도 학습=unsupervised learning
선형 결합=linear combination
선형 회귀=linear regression
선호 학습=preference learning
셀프 어텐션=self-attention
손실 스케일링=loss scaling
손실 함수=loss function
슬롯=slot
시퀀스 정렬=sequence alignment
신경망=neural network
쓰기 증폭=write amplification
양자화=quantization
어텐션=attention
어텐션 마스킹=attention masking
역양자화=dequantization
역전파=backpropagation
연속 배칭=continuous batching
영상 복원=video restoration
오프로딩=offloading
온라인 학습=online learning
위치 인코딩=positional encoding
음성 분리=speech separation
음성 인식=speech recognition
음소=phoneme
의도 분류=intent classification
의미 분할=semantic segmentation
이미지 분류=image classification
일반화=generalization
임베딩=embedding
자기 어텐션=self-attention
자연어 이해=natural language understanding
자연어 처리=natural language processing
잔차 연결=residual connection
저비트 양자화=low-bit quantization
저비트 추론=low-bit inference
저해상도=low resolution
적대적 학습=adversarial training
전이 학습=transfer learning
전처리=preprocessing
전치 합성곱=transposed convolution
정규화=normalization
정규화 항=regularization term
정밀도=precision
지도 미세조정=supervised fine-tuning
지도 학습=supervised learning
챗봇=chatbot
처리량=throughput
체크포인팅=checkpointing
초해상도=super-resolution
커널 융합=kernel fusion
커리큘럼 학습=curriculum learning
컴팩션=compaction
컴퓨터 비전=computer vision
코드 스위칭=code-switching
텐서 병렬 학습=tensor parallel training
텐서 병렬화=tensor parallelism
토큰=token
토큰화=tokenization
특징 맵=feature map
특징 추출=feature extraction
패딩=padding
프레임=frame
프로파일링=profiling
프리페치=prefetching
필터링=filtering
학습=training
학습 데이터셋=training dataset
합성곱=convolution
해상도=resolution
행렬 곱=matrix multiplication
형태소=morpheme
혼합 정밀도=mixed precision
혼합 정밀도 학습=mixed precision training
확률 분포=probability distribution
활성값=activation
활성화 값=activation
활성화 함수=activation function
희소 어텐션=sparse attention
희소 행렬 곱=sparse matrix multiplication`,
 // Final ㄹ
 `다국어 모델=multilingual model
라벨=label
루프라인 모델=roofline model
모델=model
문서 검색=document retrieval
밀집 검색=dense retrieval
벡터 검색=vector retrieval
보상 모델=reward model
시각 언어 모델=vision-language model
신뢰 구간=confidence interval
언어 모델=language model
음성 검색=audio retrieval
음향 모델=acoustic model
임베딩 테이블=embedding table
입력 변수=input variable
재현율=recall
정보 검색=information retrieval
채널=channel
커널=kernel
프리필=prefill
픽셀=pixel
픽셀 셔플=pixel shuffle`
]

const entries=groups.flatMap((group,sound)=>group.trim().split('\n').map(pair=>{
 const [ko,en]=pair.split('=')
 return {ko:ko.replaceAll(' ',''),pattern:ko.replaceAll(' ','\\s*'),en,sound}
}))
const terms=new Map(entries.map(term=>[term.ko,term]))
const alternatives=entries.sort((a,b)=>b.ko.length-a.ko.length).map(t=>t.pattern)
const korean=new RegExp('('+alternatives.join('|')+')(으로|이란|은|는|이|가|을|를|과|와|로|란)?','g')
const particles=[['는','은'],['가','이'],['를','을'],['와','과'],['로','으로'],['란','이란']]

export function englishTerms(text){
 return text.replace(korean,(match,word,particle,offset)=>{
  const {en,sound}=terms.get(word.replace(/\s/g,''))
  const after=text.slice(offset+match.length)
  if(word==='배치'&&/(데이터의|데이터|최소인) $/.test(text.slice(0,offset)))return match
  if(word==='추론'&&after.startsWith('하'))return match
  if(word==='학습'&&!particle&&/^[하한해된시]/.test(after))return match
  if(!particle)return en
  if(particle==='이'&&/^[다며고나면지었라]/.test(after)){
   if(!sound&&after.startsWith('나'))return en
   return en+particle
  }
  const pair=particles.find(parts=>parts.includes(particle))
  return en+pair[sound===0||sound===2&&pair[0]==='로'?0:1]
 })
}

// Keep original wording for English matches and expand Korean synonyms for local scoring.
const aliases=new Map()
for(const {ko,en} of entries){
 const key=en.toLowerCase().replace(/[ -]/g,'')
 if(!aliases.has(key))aliases.set(key,[])
 aliases.get(key).push(ko)
}
const english=new RegExp([...aliases.keys()].sort((a,b)=>b.length-a.length).join('|'),'g')
export function answerForms(answer){
 const raw=answer.toLowerCase().replace(/\s/g,'')
 const translated=englishTerms(answer).toLowerCase().replace(/\s/g,'')
 const expand=s=>s.replaceAll('-','').replace(english,key=>aliases.get(key).join(' '))
 return [raw,translated,expand(raw),expand(translated)]
}
