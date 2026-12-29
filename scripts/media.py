"""Local ingestion. No network access or publication."""
import hashlib,json,os,re,subprocess as sp,sys,shutil,zipfile
from pathlib import Path
from fractions import Fraction
media=Path('public/media')
index=Path('data/videos.json')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def probe(p):
 data=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',p]))
 v,a=[next(x for x in data['streams'] if x['codec_type']==t) for t in ['video','audio']]
 return dict(duration=float(v['duration']),width=v['width'],height=v['height'],fps=float(Fraction(v['avg_frame_rate'])),ratio=v['display_aspect_ratio'],video=v['codec_name'],audio=a['codec_name'],bytes=p.stat().st_size,sha256=sha(p))
def encode(p,dest,options):
 if dest.exists():return
 tmp=dest.with_name('tmp-'+dest.name)
 sp.run(['ffmpeg','-nostdin','-loglevel','error','-y','-threads','2','-i',str(p),*options,str(tmp)],check=True)
 tmp.replace(dest)
def ingest(root,agent):
 assert agent in ['Codex','Gemini']
 clips=json.loads((root/'analysis/selected_clips.json').read_text())
 old=json.loads(index.read_text()) if index.exists() else []
 rows=[x for x in old if x['agent']!=agent];seen={x['sha256'] for x in rows}
 for kind,folder in [('final','final'),('alt','alternatives'),('clean','clean')]:
  for c in clips:
   name=c['name']; assert re.fullmatch('[a-zA-Z0-9_-]+',name)
   p=root/'exports'/folder/(name+'.mp4')
   if not p.exists():
    if kind=='final':raise FileNotFoundError(p)
    continue
   meta=probe(p)
   if meta['sha256'] in seen:print('Duplicate omitted',p.name);continue
   seen.add(meta['sha256'])
   ident=agent.lower()+'-'+name.replace('_','-')+('' if kind=='final' else '-'+kind)
   path=media/ident;path.mkdir(exist_ok=True,parents=True)
   original=path/(ident+'.mp4')
   if original.exists() and sha(original)!=meta['sha256']:raise ValueError('Use a new name or archive the old local media directory')
   if not original.exists():shutil.copyfile(p,original)
   check=root/'reports/checks'/(folder+'_'+name+'.json')
   record=json.loads(check.read_text()) if check.exists() else {}
   sub=root/'exports/subtitles'/(name+'.srt')
   if sub.exists():
    shutil.copyfile(sub,path/'captions.srt')
    (path/'captions.vtt').write_text('WEBVTT\n\n'+re.sub(r'(\d\d:\d\d:\d\d),(\d{3})',r'\1.\2',sub.read_text(encoding='utf-8-sig')))
   cover=root/'exports/covers'/(name+'.png')
   if kind=='final' and cover.exists():shutil.copyfile(cover,path/'cover.png')
   rows.append(dict(id=ident,agent=agent,number=c['id'],kind=kind,title=c['title'],filename=p.name,added=int(p.stat().st_mtime),captions=sub.exists(),cover=(path/'cover.png').exists(),lufs=record.get('LUFS'),source=c.get('source'),**meta))
 rows.sort(key=lambda v:(v['number'],['final','alt','clean'].index(v['kind']),v['agent']))
 index.write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
 for v in rows:
  d=media/v['id'];p=d/(v['id']+'.mp4')
  if not p.exists():continue
  print(v['id'],flush=True)
  encode(p,d/'poster.webp',['-ss',str(min(1.85,v['duration']/3)),'-frames:v','1','-vf','scale=540:-2','-quality','90'])
  encode(p,d/'preview.mp4',['-map','0:v:0','-map','0:a:0','-vf','scale=720:1280:flags=lanczos,setsar=1','-c:v','libx264','-crf','20','-preset','veryfast','-threads','4','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart'])
 (media/'SHA256SUMS').write_text(''.join(f"{v['sha256']}  {v['id']}/{v['id']}.mp4\n" for v in rows))
 with zipfile.ZipFile(media/'subtitles.zip','w',zipfile.ZIP_DEFLATED) as z:
  for v in rows:
   srt=media/v['id']/'captions.srt'
   if v['captions'] and srt.exists():z.write(srt,v['id']+'.srt')
def validate(agent_filter=None):
 rows=json.loads(index.read_text());assert len(rows)==len({v['sha256'] for v in rows})==len({v['id'] for v in rows})
 checked=0
 for v in rows:
  if agent_filter and v['agent']!=agent_filter:continue
  d=media/v['id'];orig=d/(v['id']+'.mp4')
  if not orig.exists():continue
  o=probe(orig);assert all(v[k]==a for k,a in o.items())
  m=probe(d/'preview.mp4');assert (m['width'],m['height'],m['video'],m['audio'],m['fps'])==(720,1280,'h264','aac',v['fps']) and abs(m['duration']-v['duration'])<.05
  for f in ['poster.webp']+(['captions.srt','captions.vtt'] if v['captions'] else [])+(['cover.png'] if v['cover'] else []):assert (d/f).stat().st_size
  checked+=1
 assert checked>0,'No local media files found to validate'
 print(len(rows),'catalog entries,',checked,'local exports verified,',sum(v['bytes'] for v in rows),'total original bytes')
if sys.argv[1]=='import':ingest(Path(sys.argv[2] if len(sys.argv)>2 else '../ShortFormStudio'),sys.argv[3] if len(sys.argv)>3 else 'Codex')
else:validate(sys.argv[2] if len(sys.argv)>2 else None)
