import {createHmac} from 'node:crypto'
import {labs} from '../public/questions.mjs'

// Keep generated grading criteria bound to their room and question across serverless instances.
export function sign(lab,index,{prompt,reference,concepts}){
 return createHmac('sha256',process.env.OPENAI_API_KEY)
   .update(JSON.stringify([lab,index,prompt,reference,concepts])).digest('hex')
}

export function endpoint(handler){
 return async (req,res)=>{
  res.setHeader('Cache-Control','no-store')
  if(!process.env.OPENAI_API_KEY || req.method!=='POST' || req.headers['content-type']!=='application/json'){
   return res.writeHead(403).end()
  }
  let payload=req.body
  try{
   if(payload===undefined){
    const chunks=[]
    let bytes=0
    for await(const part of req){
     bytes+=part.length
     if(bytes>40000)return res.writeHead(413).end()
     chunks.push(part)
    }
    payload=JSON.parse(Buffer.concat(chunks).toString())
   }
   const {lab,index}=payload
   if(!Number.isInteger(lab)||!labs[lab]||!Number.isInteger(index)||index<0||index>=6)
    return res.writeHead(400).end()
  }catch{return res.writeHead(400).end()}
  try{await handler(payload,res)}
  catch{res.writeHead(502).end()}
 }
}

export async function complete(instructions,input,format){
 const preview=format?.name==='technical_questions'
 const response=await fetch('https://api.openai.com/v1/responses',{
  method:'POST',signal:AbortSignal.timeout(preview?26000:14000),
  headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},
  body:JSON.stringify({model:'gpt-4.1-mini',store:false,instructions,
   input:JSON.stringify(input),max_output_tokens:preview?2200:format?1000:16,
   text:format?{format}:undefined})
 })
 if(!response.ok)throw Error()
 const data=await response.json()
 return data.output.find(o=>o.type==='message').content.find(c=>c.type==='output_text').text.trim()
}
