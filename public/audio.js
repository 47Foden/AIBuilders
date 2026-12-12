// Music and voices share one output so muting never pauses the attack timeline.
const names=['corridor','wail1','wail2','pursuit']
let ctx,master,music,voice,muted=false,request=0,level=.48
const clips=new Map()

function load(name){
 if(!clips.has(name)){
  clips.set(name,fetch('/'+name+'.mp3').then(response=>{
   if(!response.ok)throw Error(response.status)
   return response.arrayBuffer()
  }).then(data=>ctx.decodeAudioData(data)).catch(error=>{
   clips.delete(name)
   console.warn('Audio unavailable',name,error)
  }))
 }
 return clips.get(name)
}

export function enableSound(toggle){
 if(!ctx){
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return false
  ctx=new Audio()
  master=ctx.createGain()
  master.connect(ctx.destination)
  music=ctx.createGain()
  music.gain.value=level
  music.connect(master)
  names.forEach(load)
  load('corridor').then(buffer=>{
   if(!buffer)return
   const loop=ctx.createBufferSource()
   loop.buffer=buffer
   loop.loop=true
   loop.connect(music)
   loop.start()
  })
 }else if(toggle)muted=!muted
 master.gain.setTargetAtTime(muted?0:1,ctx.currentTime,.01)
 if(!muted&&ctx.state!=='running')ctx.resume().catch(console.warn)
 return !muted
}

export function ambience(volume){
 level=volume
 if(music)music.gain.setTargetAtTime(level,ctx.currentTime,.25)
}

export function stopVoice(){
 request++
 if(voice)voice.stop()
 voice=null
}

export async function monster(strike){
 stopVoice()
 if(!ctx||muted)return
 const id=request,start=ctx.currentTime
 const buffer=await load(names[strike])
 if(!buffer||request!==id||muted)return
 // Skip elapsed audio on slow connections to keep the bite in sync.
 const offset=ctx.currentTime-start
 if(offset>=buffer.duration)return
 voice=ctx.createBufferSource()
 voice.buffer=buffer
 const volume=ctx.createGain()
 volume.gain.value=strike===1 ? .68 : .87
 voice.connect(volume).connect(master)
 voice.start(0,offset)
}

export function tone(freq,duration,volume=.1,end=30){
 if(!ctx||muted)return
 const osc=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
 osc.frequency.value=freq;osc.frequency.exponentialRampToValueAtTime(end,t+duration)
 g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.0001,t+duration)
 osc.connect(g).connect(master);osc.start();osc.stop(t+duration)
}
