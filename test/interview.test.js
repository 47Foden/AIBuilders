import {localPreview,backdrop} from '../public/preview.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {reserve} from '../public/reserve.js'
import {syllabus} from '../public/topics.js'
import {labs,questions,reaction,grade as localGrade} from '../public/questions.mjs'
import question from '../api/question.js'
import grade from '../api/grade.js'

test('all labs have six stages, including a 50-second introduction',()=>{
 for(const i of labs.keys()){
  const qs=questions(i)
  assert.deepEqual(qs.map(q=>q.time),[50,50,60,75,95,120])
  assert.deepEqual(reaction(qs[1],59),{pass:false,gain:0,calm:0,follow:false})
  assert.deepEqual(reaction(qs[1],90),{pass:true,gain:9,calm:27,follow:true})
  assert.equal(reaction(qs[0],79).follow,false)
  assert.equal(reaction(qs[0],80).follow,true)
  assert.equal(qs.reduce((sum,q)=>sum+reaction(q,100).gain,0),100)
 }
})

async function request(handler,body){
 const res={status:200,setHeader(){},writeHead(status){this.status=status;return this},end(data){this.data=data}}
 await handler({method:'POST',headers:{'content-type':'application/json'},body},res)
 return res
}

test('follow-up generation uses prior answer and grading uses its signed rubric',async t=>{
 const saved=process.env.OPENAI_API_KEY
 process.env.OPENAI_API_KEY='test-only'
 t.after(()=>{
  if(saved===undefined)delete process.env.OPENAI_API_KEY
  else process.env.OPENAI_API_KEY=saved
 })
 const rubric={prompt:'왜 캐시가 필요할까?',reference:'재사용',concepts:[['캐시'],['재사용'],['시간'],['절약'],['비용']]}
 const inputs=[]
 t.mock.method(globalThis,'fetch',async (_,opts)=>{
  const body=JSON.parse(opts.body)
  inputs.push(JSON.parse(body.input))
  const text=JSON.stringify(body.text.format.name==='assessment'?{score:90,feedback:'재사용 설명이 정확합니다.'}:rubric)
  return Response.json({output:[{type:'message',content:[{type:'output_text',text}]}]})
 })
 const context={lab:0,index:1,history:['자기소개해 봐.'],previous:'캐시를 구현했습니다.'}
 const generated=JSON.parse((await request(question,context)).data)
 assert.equal(generated.prompt,'왜 cache가 필요할까?')
 assert.equal(inputs[0].previous,context.previous)
 assert.equal(inputs[0].stage,'기초')
 const submission={lab:0,index:1,answer:'재사용해서 시간을 절약합니다.',generated}
 assert.deepEqual(JSON.parse((await request(grade,submission)).data),{score:90,feedback:'재사용 설명이 정확합니다.'})
 assert.equal(inputs[1].reference,rubric.reference)
 generated.reference='변경된 기준'
 assert.equal((await request(grade,submission)).status,400)
 assert.equal((await request(question,{...context,index:6,history:Array(6).fill('질문')})).status,400)
 assert.equal(inputs.length,2)
})

test('every lab has a rotating list of twelve technical questions',()=>{
 for(const i of labs.keys()){
  let previous=[]
  for(let round=0;round<15;round++){
   const prompts=localPreview(i,previous)
   assert.equal(new Set(prompts).size,12)
   for(const p of prompts){
    assert.ok(p&&!previous.includes(p))
    assert.match(p,/(요|니까)[.?]$/)
    assert.doesNotMatch(p,/자기소개|지원 동기|연구하고 싶/)
   }
   previous=[...previous,...prompts].slice(-36)
  }
 }
})

test('AI preview returns only technical questions and rejects repeated or personal prompts',async t=>{
 const saved=process.env.OPENAI_API_KEY
 process.env.OPENAI_API_KEY='test-only'
 t.after(()=>{
  if(saved===undefined)delete process.env.OPENAI_API_KEY
  else process.env.OPENAI_API_KEY=saved
 })
 let override
 t.mock.method(globalThis,'fetch',async (_,opts)=>{
  const input=JSON.parse(JSON.parse(opts.body).input)
  assert.deepEqual(input.plan.map(x=>x.level),['기초','핵심 개념','연구 응용','심화'].flatMap(level=>[level,level,level]))
  assert.equal(new Set(input.plan.map(x=>x.topic)).size,12)
  const data=Object.fromEntries(input.plan.map(x=>[x.field,x.topic+'의 특징은 무엇인가요?']))
  if(override)data.q1=override
  return Response.json({output:[{type:'message',content:[{type:'output_text',text:JSON.stringify(data)}]}]})
 })
 const body={lab:3,index:1,mode:'preview',exclude:[]}
 const first=JSON.parse((await request(question,body)).data)
 assert.equal(first.prompts.length,12)
 assert.deepEqual(Object.keys(first),['prompts','ids'])
 const next={...body,exclude:first.prompts,used:first.ids}
 const second=JSON.parse((await request(question,next)).data)
 assert.equal(new Set([...first.ids,...second.ids]).size,24)
 override=first.prompts[0]
 assert.equal((await request(question,next)).status,502)
 override='GPU는 뭐지? 설명해 주세요.'
 assert.equal((await request(question,body)).status,502)
 override='자기소개해 주세요.'
 assert.equal((await request(question,body)).status,502)
})

test('each lab has 24 topics and aligned local scoring rubrics',()=>{
 for(const lab of labs.keys()){
  assert.equal(new Set(syllabus[lab].flat()).size,24)
  for(let index=1;index<=4;index++){
   for(const variant of [1,2]){
    const q=reserve(lab,index,variant)
    assert.equal(q.rules.length,5)
    assert.equal(localGrade(q,q.reference),100,q.prompt)
   }
  }
 }
})

test('each lab uses its own two monster frames', async()=>{
 const {access}=await import('node:fs/promises')
 const assets=labs.flatMap((_,i)=>[backdrop(i),backdrop(i,true)])
 assert.equal(new Set(assets).size,12)
 for(const name of assets)await access(new URL('../public/'+name,import.meta.url))
})

test('technical vocabulary and Korean particles are consistent across questions and answers',async()=>{
 const {englishTerms}=await import('../public/terms.js')
 assert.equal(englishTerms('희소행렬을 마스킹하면?'),'sparse matrix를 masking하면?')
 assert.equal(englishTerms('어텐션 마스크와 희소 행렬의 차이는?'),'attention mask와 sparse matrix의 차이는?')
 assert.equal(englishTerms('저해상도와 고해상도'),'low resolution과 high resolution')
 assert.match(reserve(0,2,1).prompt,/causal masking/)
 assert.ok(syllabus[0][0].includes('sparse matrix와 dense matrix'))
 for(const i of labs.keys()){
  for(const q of questions(i).slice(1,5)){
   assert.ok(localGrade(q,q.reference)>=60,q.reference)
   assert.doesNotMatch(q.prompt+q.reference,/희소\s*행렬|마스킹|마스크|어텐션|선형 회귀|양자화/)
  }
 }
 const q=questions(0)[1]
 assert.equal(localGrade(q,'입력 변수의 선형 결합으로 제곱 오차를 최소화해 예측한다.'),100)
 assert.equal(localGrade(q,'input variable의 linear combination으로 squared error를 최소화해 예측한다.'),100)
})

test('each personal prompt carries its own requested criteria',async()=>{
 const {personalQuestion}=await import('../public/rubrics.js')
 const {evaluate}=await import('../public/questions.mjs')
 const intro=i=>personalQuestion(0,labs[0][0],0,i)
 const project='수업 프로젝트에서 오류 분석을 맡아 정확도를 12% 개선했습니다.'
 assert.equal(evaluate(intro(2),project).score,100)
 assert.doesNotMatch(intro(2).reference,/전공|학년|자기소개|지원/)
 assert.match(evaluate(intro(2),'동아리 프로젝트에서 구현을 맡았습니다.').feedback,/결과/)
 assert.match(evaluate(intro(1),project).feedback,/지원/)
 assert.equal(evaluate(intro(0),'프로젝트를 진행했습니다.').score,33)
 const hypothesis=personalQuestion(0,labs[0][0],5,1)
 assert.equal(evaluate(hypothesis,'기존 방식보다 속도가 개선될 것으로 예상하고 로그를 사용하겠습니다.').score,100)
})

test('every local interview variant uses informal Korean and has matching review criteria',async()=>{
 const {personalQuestion}=await import('../public/rubrics.js')
 for(const lab of labs.keys()){
  const variants=questions(lab)
  for(const v of [1,2]){
   for(const i of [0,5])variants.push(personalQuestion(lab,labs[lab][0],i,v))
   for(const i of [1,2,3,4])variants.push(reserve(lab,i,v))
  }
  for(const q of variants){
   assert.doesNotMatch(q.prompt,/(요|습니다|니까|시오)[.?!]/)
   assert.equal(q.labels.length,q.rules.length)
  }
 }
})

test('AI personal rubrics can use only the two requested criteria and reject mixed speech',async t=>{
 const saved=process.env.OPENAI_API_KEY
 process.env.OPENAI_API_KEY='test-only'
 t.after(()=>{
  if(saved===undefined)delete process.env.OPENAI_API_KEY
  else process.env.OPENAI_API_KEY=saved
 })
 const item={prompt:'직접 맡은 일과 결과를 말해 봐.',reference:'역할과 결과',concepts:[['역할','맡은 일'],['결과','개선']]}
 t.mock.method(globalThis,'fetch',async()=>Response.json({
  output:[{type:'message',content:[{type:'output_text',text:JSON.stringify(item)}]}]
 }))
 const context={lab:0,index:0,history:[]}
 const response=await request(question,context)
 assert.equal(JSON.parse(response.data).concepts.length,2)
 item.prompt='경험을 말해 봐. 어떤 성과가 있었나요?'
 assert.equal((await request(question,context)).status,502)
})
