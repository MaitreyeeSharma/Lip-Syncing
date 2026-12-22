function check(ok,message='Check the field names, types and values against the example.'){
 if(!ok)throw new Error(message)
}
const valid=(...values)=>values.every(v=>typeof v==='string'&&v.trim())
const num=Number.isFinite
const key=s=>s.trim().toLowerCase()
const pct=(a,b)=>b?(100*a/b).toFixed(1)+'%':'—'

function analyze(rows){
 check(Array.isArray(rows)&&rows.length>0&&rows.length<=500&&rows.every(r=>r&&typeof r==='object'&&!Array.isArray(r)),'Supply 1–500 JSON records.')
 return rows.map(({clip,frames,fps,audio})=>{
 check(valid(clip)&&Number.isSafeInteger(frames)&&frames>0&&num(fps)&&fps>0&&num(audio)&&audio>0)
 const drift=frames/fps-audio
 return [clip,(frames/fps).toFixed(3),Math.round(drift*1000),Math.abs(drift)*fps>1+1e-8?'Review':'Within tolerance']
})
}
if(typeof module!=='undefined')module.exports=analyze
