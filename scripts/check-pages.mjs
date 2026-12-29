import {readFileSync,statSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const rows=JSON.parse(readFileSync('data/videos.json'))
const expected=new Set()
for(const v of rows){
  for(const f of ['preview.mp4','poster.webp',...(v.cover?['cover.png']:[]),...(v.captions?['captions.srt','captions.vtt']:[])]){
    const name=v.id+'/'+f
    assert(statSync('dist/media/'+name).size>0,name)
    expected.add(name)
  }
}
for(const name of readdirSync('dist/media',{recursive:true})){
  if(statSync('dist/media/'+name).isFile())assert(expected.has(name),'Unexpected Pages asset '+name)
}
console.log(rows.length,'videos and',expected.size,'verified web assets')
