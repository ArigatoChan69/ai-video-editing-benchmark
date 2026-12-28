"""Create an offline, local-only copy after running the browser checks."""
from pathlib import Path
import zipfile
root=Path('dist')
dest=Path('.local')
dest.mkdir(exist_ok=True)
with zipfile.ZipFile(dest/'Private-Screening.zip','w',zipfile.ZIP_STORED) as z:
 for path in root.rglob('*'):
  if not path.is_file() or 'screenshots' in path.parts:continue
  assert not path.name.startswith('tmp-')
  z.write(path,path.relative_to(root))
 for path in Path('public/screenshots').glob('*.png'):z.write(path,'screenshots/'+path.name)
 z.write('scripts/serve.py','serve.py')
 z.write('MEDIA-RIGHTS.md')
 z.writestr('START-HERE.txt','Private local screening. Keep this directory offline. Extract the entire ZIP. With Python 3.10+ installed, run python3 serve.py on macOS/Linux or py serve.py on Windows from this directory. Your browser opens the screening room on http://127.0.0.1:4173/ . Leave the terminal open. Stop with Ctrl+C. No installation of Node or FFmpeg is needed for viewing. Never upload the folder or ZIP.\n')
 z.writestr('Open on Windows.cmd','@echo off\r\ncd /d "%~dp0"\r\npy serve.py\r\npause\r\n')
 z.writestr('open.sh','#!/bin/sh\ncd "$(dirname "$0")"\nexec python3 serve.py\n')
with zipfile.ZipFile(dest/'Private-Screening.zip') as z:
 assert z.testzip() is None
 print('Archive verified',len(z.namelist()),'files')
