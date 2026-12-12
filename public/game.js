import {labs,questions,grade,stages,reaction} from './questions.mjs'
const $=s=>document.querySelector(s), main=$('main'), scene=$('#scene'), sound=$('#sound'), dialog=$('dialog')
const svg=path=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`
const icons=['M5 5H19V19H5Z M9 9H15V15H9Z M9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22','M3 3H21V17H10L5 21V17H3Z M7 8H17M7 12H13','M3 9V4H8 M16 4H21V9 M21 15V20H16 M8 20H3V15 M4 12Q12 2 20 12Q12 22 4 12 M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0']
icons.push(
 'M2 18a10 10 0 1 1 20 0H2ZM12 15l5-6M6 11l1 1M12 7v2',
 'M12 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0M1 21a7 7 0 0 1 14 0M15 3h8v10h-4l-3 3v-3',
 'M3 6a9 3 0 1 0 18 0a9 3 0 1 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0'
)
const quit=$('#quit')
let session,previous
const drones=[]
quit.onclick=()=>{session.abort();clearInterval(timer);lobby()}
let ctx,muted=false,lab,index,strikes,favor,rage,deadline,last,timer,qs,ai=false
const ready=fetch('/mode',{signal:AbortSignal.timeout(5000)}).then(r=>r.text()).catch(()=> 'local').then(v=>{
 ai=v==='AI'
 $('#mode').textContent=ai?'AI 출제·채점 시 답변이 OpenAI로 전송됩니다. 오류 시 로컬 채점합니다.':'로컬 채점 · 핵심 표현과 구체성을 검사합니다.'
})
$('#help').onclick=()=>dialog.showModal()
function tone(freq,duration,volume=.1,end=30,type='sine'){
 if(!ctx||muted)return
 const osc=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
 osc.type=type;osc.frequency.value=freq;osc.frequency.exponentialRampToValueAtTime(end,t+duration)
 g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.0001,t+duration)
 osc.connect(g).connect(ctx.destination);osc.start();osc.stop(t+duration)
}
function audio(){
 if(!ctx){
  ctx=new AudioContext()
  for(const f of [48,49.2,73]){
   const o=ctx.createOscillator(),g=ctx.createGain()
   o.frequency.value=f;drones.push(g);g.gain.value=.035;o.connect(g).connect(ctx.destination);o.start()
  }
 }
 muted?ctx.suspend():ctx.resume()
}
function speaker(){
 sound.innerHTML=svg('M3 9H7L12 5V19L7 15H3Z '+(muted||!ctx?'M16 9L22 15M22 9L16 15':'M16 8Q20 12 16 16M19 5Q26 12 19 19'))
}
sound.onclick=()=>{muted=ctx?!muted:false;audio();speaker()}
speaker()
async function generate(lab,index,history,signal,previous){
 const response=await fetch('/question',{
  method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({lab,index,history,previous}),
  signal:AbortSignal.any([signal,AbortSignal.timeout(16000)])
 })
 if(!response.ok)throw Error()
 return response.json()
}

const prep=$('#prep')
const practice=new Map()
let prepRequest
function closePrep(){
 prepRequest?.abort()
 prep.close()
}
$('#prep-close').onclick=$('#prep-back').onclick=closePrep
prep.oncancel=()=>prepRequest?.abort()

function openPrep(room){
 if(!practice.has(room))practice.set(room,questions(room).map(q=>({...q,note:''})))
 const items=practice.get(room)
 const tabs=$('#prep-stages'),note=$('#prep-note'),guide=$('#prep-guide')
 const refresh=$('#prep-new'),status=$('#prep-status'),title=$('#prep-question')
 $('#prep-title').textContent=labs[room][0]+' · 예상 질문'
 $('#prep-enter').onclick=()=>{closePrep();enter(room)}
 tabs.replaceChildren(...stages.map((name,i)=>{
  const button=document.createElement('button')
  button.textContent=name
  button.onclick=()=>select(i)
  return button
 }))
 prep.showModal()
 prep.scrollTop=0
 select(1)

 async function select(i,renew=false){
  prepRequest?.abort()
  prepRequest=new AbortController()
  const {signal}=prepRequest
  const item=items[i]
  Array.from(tabs.children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  guide.open=false
  guide.hidden=note.hidden=refresh.hidden=true
  note.oninput=null
  title.textContent=''
  status.textContent='예상 질문을 준비하고 있습니다…'
  await ready
  if(signal.aborted)return
  $('#prep-info').textContent=ai?'실전과 같은 기준으로 생성하며 실제 질문은 달라질 수 있습니다. 새 질문을 받으면 이 단계의 메모가 지워집니다.':'기본 연습 문제입니다. 서버에 OpenAI API 키를 설정하면 AI 예상 질문이 제공됩니다.'
  let failed=false
  if(ai&&(!item.generated||renew)){
   try{
    const history=items.slice(0,i).map(q=>q.prompt)
    const generated=await generate(room,i,history,signal)
    if(signal.aborted)return
    if(generated.prompt===item.prompt)throw Error()
    Object.assign(item,{prompt:generated.prompt,reference:generated.reference,generated:true,note:''})
   }catch{
    if(signal.aborted)return
    failed=true
   }
  }
  status.textContent=(item.generated?'AI 예상 질문':'기본 문제')+' · 실전 '+item.time+'초'
  if(failed)$('#prep-info').textContent='새 질문을 받지 못해 기존 문제를 표시합니다. 다시 시도할 수 있습니다.'
  title.textContent=item.prompt
  note.hidden=guide.hidden=false
  note.value=item.note
  note.oninput=()=>{item.note=note.value}
  guide.querySelector('summary').textContent=item.personal?'답변 준비 포인트':'모범 답안 확인'
  guide.querySelector('p').textContent=item.reference
  refresh.hidden=!ai
  refresh.onclick=()=>{
   if(!item.note.trim()||confirm('이 단계의 연습 메모를 지우고 새 질문을 받을까요?'))select(i,true)
  }
 }
}
function lobby(){
 for(const g of drones)g.gain.setTargetAtTime(.035,ctx.currentTime,.3)
 quit.hidden=true
 document.body.className=''
 scene.removeAttribute('style')
 document.body.style.removeProperty('--rage')
 $('#cam').textContent='CAM 00'
 main.innerHTML=`<svg width="0" height="0"><filter id="rough"><feTurbulence baseFrequency=".09" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5"/></filter></svg>
 <div class="hero"><div class="tag">Sogang University</div><h1>The Final <em>Interview</em></h1><p>학부연구생 모의 면접</p></div>
 <div class="select">면접실 선택</div><section class="rooms">${labs.map(([name,subject],i)=>`<div class="room-card"><button class="room-entry"><div class="row">${svg(icons[i])}<small>ROOM 0${i+1}</small></div><strong>${name}</strong><span>${subject}</span><b>→</b></button><button class="preview" aria-label="${name} 예상 질문" aria-haspopup="dialog">예상 질문</button></div>`).join('')}</section>
 <div class="warning">⚠　갑작스러운 공포 연출과 큰 소리에 주의하세요</div>`
 main.querySelectorAll('.preview').forEach((b,i)=>b.onclick=()=>openPrep(i))
 main.querySelectorAll('.room-entry').forEach((b,i)=>b.onclick=()=>enter(i))
}
async function enter(i){
 await ready
 session=new AbortController()
 audio();speaker();tone(110,2,.2)
 previous=undefined;lab=i;index=strikes=favor=rage=0;qs=questions(i)
 document.body.className='room';$('#cam').textContent='CAM 0'+(i+1)
 mood()
 main.innerHTML=`<article><small>ROOM 0${i+1}　 /　 6 QUESTIONS</small><h2>${labs[i][0]}</h2>“세 번 틀리면… 여기서 못 나가.”<p>오답과 시간 초과 합산 3회 시 탈락 · 입력 중 5초 정지 시 분노 상승</p><p>${ai?'AI 출제·채점 · 답변이 OpenAI로 전송됩니다':'기본 문제 · 로컬 채점'}</p><button id="back">나가기</button> <button class="primary">면접 시작</button></article>`
 $('#back').onclick=lobby;$('main .primary').onclick=ask
}
function mood(){
 const r=Math.min(100,rage)
 const ease=(favor/100)*(1-r/100)
 for(const g of drones)g.gain.setTargetAtTime(.035*(1-ease*.8),ctx.currentTime,.5)
 document.body.style.setProperty('--rage',r/110)
 scene.style.backgroundImage='url('+(r>=30?'angry':'room')+'.webp)'
 scene.style.transform='scale('+(1+r/170)+')'
 scene.style.filter='contrast('+(1+r/160)+') brightness('+(1-r/320+ease*.45)+') saturate('+(1-ease*.35)+')'
 if($('#anger'))$('#anger').textContent='분노 '+r+'%'
}
function stats(){
 const q=qs[index]
 const type=q.generated?(q.follow?'AI 꼬리 질문':'AI 출제'):'기본 문제'
 return `<div class="row"><small>Q. 0${index+1} / 06 · ${stages[index]} · ${type}</small><span>호감도 ${favor}　 <em id="anger">분노 ${rage}%</em>　 실패 ${strikes}/3</span></div>`
}
async function ask(){
 quit.hidden=false
 const q=qs[index]
 const {signal}=session
 if(ai){
  main.innerHTML='<article>면접관이 '+stages[index]+' 질문을 준비하고 있습니다…</article>'
  try{
   const generated=await generate(lab,index,qs.slice(0,index).map(item=>item.prompt),signal,previous)
   const rules=generated.concepts.map(group=>{
    const terms=group.map(t=>t.toLowerCase().replace(/\s/g,''))
    return {test:s=>terms.some(term=>s.includes(term))}
   })
   Object.assign(q,{generated,rules,prompt:generated.prompt,reference:generated.reference,follow:!!previous})
  }catch{
   // Keep this stage's local question and matching rubric on generation failure.
  }
  if(signal.aborted)return
 }
 main.innerHTML=`<article>${stats()}<progress max="${q.time}" value="${q.time}"></progress><h2></h2><textarea maxlength="1200" rows="3" placeholder="답변을 입력하세요…" aria-label="답변"></textarea><footer><strong id="time">${q.time}초</strong><span id="hint">${q.personal?'구체성 40점 이상':'핵심 개념 60% 이상'}</span><button class="primary">답변 제출</button></footer></article>`
 $('article h2').textContent=q.prompt
 const input=$('main textarea')
 last=0;deadline=Date.now()+q.time*1000
 input.oninput=()=>{last=Date.now();$('#hint').textContent=''}
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();submit()}}
 $('main .primary').onclick=submit;input.focus()
 timer=setInterval(()=>{
  const left=(deadline-Date.now())/1000
  if(left<=0)return submit()
  $('progress').value=left;$('#time').textContent=Math.ceil(left)+'초'
  if(last&&Date.now()-last>=5000){
   last=Date.now();rage=Math.min(100,rage+10);mood();tone(93,.7,.25)
   $('#hint').textContent='왜 말을 멈추지…?'
  }
 },100)
}
async function submit(){
 const {signal}=session
 const input=$('main textarea')
 if(!input)return
 const answer=input.value.trim(), timeout=Date.now()>=deadline,q=qs[index]
 if(!timeout&&!answer){$('#hint').textContent='답변을 입력하세요';return}
 clearInterval(timer);dialog.close()
 main.innerHTML='<article>…</article>'
 let score=timeout?0:grade(q,answer),source='로컬'
 if(ai&&!timeout){
  try{
   const response=await fetch('/grade',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({index,lab,answer,generated:q.generated}),signal:AbortSignal.any([signal,AbortSignal.timeout(16000)])})
   const result=await response.text()
   if(response.ok&&/^([0-9]{1,2}|100)$/.test(result)){score=Number(result);source='AI'}
  }catch{}
 }
 if(signal.aborted)return
 const {pass,gain,calm,follow}=reaction(q,score)
 previous=follow&&index<5?answer:undefined
 const reduction=Math.min(rage,calm)
 favor+=gain
 rage-=reduction
 if(!pass){strikes++;rage=Math.min(100,rage+30);tone(120,1,.15,24,'sawtooth')}
 else tone(380,.5,.06,190)
 mood()
 if(strikes===3){
  quit.hidden=true
  dialog.close();document.body.classList.add('attack')
  scene.animate([{transform:scene.style.transform},{transform:'scale(6)'}],{duration:1000,fill:'forwards'})
  tone(650,1.6,.18,22,'sawtooth');tone(125,1.5,.26,20,'square')
  setTimeout(()=>finish(false),1650);return
 }
 main.innerHTML=`<article>${stats()}<h2>${timeout?'시간 초과 … 늦었어.':(pass?'통과':'오답')+' · '+source+' '+(q.personal?'구체성 ':'일치율 ')+score+(q.personal?'점':'%')}</h2><p>${q.personal?'평가 기준':'모범 답안'}　<span id="reference"></span></p>${pass?`<p>호감도 +${gain}${reduction?` · 분노 −${reduction}%p`:''}</p>`:''}<button class="primary">${index===5?'결과 확인':'다음 질문'}</button></article>`
 $('#reference').textContent=q.reference
 $('main .primary').onclick=()=>++index===6?finish(true):ask()
}
function finish(win){
 quit.hidden=true
 scene.getAnimations().forEach(a=>a.cancel())
 document.body.classList.remove('attack')
 main.innerHTML=`<article><small>${labs[lab][0]}</small><h1>${win?'합격':'<em>탈락</em>'}</h1><p>${win?'살아서 면접실을 나왔다.':'면접관에게 잡아먹혔다.'}　실패 ${strikes}/3 · 호감도 ${favor}</p><button>면접실 선택</button> <button class="primary">다시 도전</button></article>`
 $('article button').onclick=lobby;$('main .primary').onclick=()=>enter(lab)
}
lobby()
for(const src of ['room.webp','angry.webp'])new Image().src=src
