import test from 'node:test'
import assert from 'node:assert/strict'
import {labs,questions,reaction} from '../public/questions.mjs'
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
  const text=body.text?JSON.stringify(rubric):'90'
  return Response.json({output:[{type:'message',content:[{type:'output_text',text}]}]})
 })
 const context={lab:0,index:1,history:['자기소개해 봐.'],previous:'캐시를 구현했습니다.'}
 const generated=JSON.parse((await request(question,context)).data)
 assert.equal(inputs[0].previous,context.previous)
 assert.equal(inputs[0].stage,'기초')
 const submission={lab:0,index:1,answer:'재사용해서 시간을 절약합니다.',generated}
 assert.equal((await request(grade,submission)).data,'90')
 assert.equal(inputs[1].reference,rubric.reference)
 generated.reference='변경된 기준'
 assert.equal((await request(grade,submission)).status,400)
 assert.equal((await request(question,{...context,index:6,history:Array(6).fill('질문')})).status,400)
 assert.equal(inputs.length,2)
})
