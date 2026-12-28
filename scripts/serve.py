"""Run from a packaged directory or the repo. Only bind IPv4 loopback."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,sys,webbrowser,shutil
base=Path(__file__).resolve().parent
root=base if (base/'index.html').exists() else base.parent/'dist'
os.chdir(root)
class Handler(SimpleHTTPRequestHandler):
 def list_directory(self,p):self.send_error(403)
 def end_headers(self):
  self.send_header('Cross-Origin-Resource-Policy','same-origin')
  self.send_header('X-Frame-Options','DENY')
  self.send_header('Cache-Control','no-store')
  super().end_headers()
 def send_head(self):
  if self.headers.get('Host') not in [f'127.0.0.1:{self.server.server_port}',f'localhost:{self.server.server_port}']:self.send_error(403);return
  path=Path(self.translate_path(self.path))
  if not path.resolve().is_relative_to(root): self.send_error(403);return
  if path.is_file() and path.suffix=='.mp4':
   size=path.stat().st_size;start,end=0,size-1
   r=self.headers.get('Range','')
   if r:
    try:
     a,b=r.removeprefix('bytes=').split('-')
     if a:start=int(a);end=min(end,int(b)) if b else end
     else:start=max(0,size-int(b))
     if start<0 or start>end:raise ValueError
    except ValueError:self.send_error(416);return
   self.send_response(206 if r else 200)
   self.send_header('Accept-Ranges','bytes')
   self.send_header('Content-Type','video/mp4')
   if r:self.send_header('Content-Range',f'bytes {start}-{end}/{size}')
   self.remaining=end-start+1;self.send_header('Content-Length',str(self.remaining));self.end_headers()
   f=path.open('rb');f.seek(start);return f
  return super().send_head()
 def copyfile(self,src,out):
  try:
   if not hasattr(self,'remaining'):return super().copyfile(src,out)
   while self.remaining:
    data=src.read(min(self.remaining,65536))
    if not data:break
    out.write(data);self.remaining-=len(data)
  except (ConnectionResetError,BrokenPipeError):pass
 def log_message(self,*args):pass
with ThreadingHTTPServer(('127.0.0.1',int(os.getenv('PORT','4173'))),Handler) as server:
 url='http://127.0.0.1:'+str(server.server_port)+'/'
 print('Private screening at',url,flush=True)
 if '--quiet' not in sys.argv:webbrowser.open(url)
 try:server.serve_forever()
 except KeyboardInterrupt:pass
