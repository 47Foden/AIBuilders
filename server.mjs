import question from './api/question.js'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import mode from './api/mode.js'
import grade from './api/grade.js'
const mime={mp3:'audio/mpeg',html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',webp:'image/webp',ttf:'font/ttf',txt:'text/plain'}
http.createServer(async(req,res)=>{
 try{
  if(req.url==='/mode')return mode(req,res)
  if(req.url==='/question')return question(req,res)
  if(req.url==='/grade')return grade(req,res)
  const file=req.url==='/'?'index.html':req.url.slice(1)
  if(!/^[\w-]+\.\w+$/.test(file))throw Error()
  const data=await readFile(new URL('./public/'+file,import.meta.url))
  const type=mime[file.split('.')[1]]
  res.setHeader('Content-Type',type==='audio/mpeg'?type:type+'; charset=utf-8')
  res.end(data)
 }catch{res.writeHead(404).end()}
}).listen(process.env.PORT || 3000,'0.0.0.0')
