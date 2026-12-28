"""Create verified Codex variant pairs only for the original continuous edits."""
from pathlib import Path
import json,itertools
rows=json.loads(Path('data/videos.json').read_text())
pairs=[]
for a,b in itertools.combinations(rows,2):
 if a['agent']==b['agent']=='Codex' and a['number']==b['number'] and a['source']==b['source'] and a['source'] and abs(a['duration']-b['duration'])<.02:
  pairs.append(dict(ids=[a['id'],b['id']],match='Same source segment',starts=[0,0],length=min(a['duration'],b['duration'])))
Path('data/comparisons.json').write_text(json.dumps(pairs,indent=2)+'\n')
