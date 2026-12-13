"""Serve only the generated game, with explicit MIME types and gzip negotiation."""
import argparse
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import mimetypes
import os
import shutil
from urllib.parse import unquote, urlsplit

from layout import CACHE, DIST

MIME={'.wasm':'application/wasm','.mjs':'text/javascript','.js':'text/javascript',
      '.bin':'application/octet-stream','.woff2':'font/woff2','.json':'application/json',
      '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8'}


def encoding_weights(header):
    result={}
    for part in header.lower().split(','):
        coding, *params=part.split(';')
        coding=coding.strip()
        if not coding:continue
        q=1.0
        for p in params:
            name,sep,value=p.partition('=')
            if sep and name.strip()=='q':
                try:q=float(value)
                except ValueError:q=0.
        result[coding]=q if 0.<=q<=1. else 0.
    return result


def representation(path,header):
    """Return a current encoded variant or the original representation."""
    weights=encoding_weights(header)
    wildcard=weights.get('*',0.)
    identity=weights.get('identity',0. if weights.get('*')==0 else .001)
    timestamp=path.stat().st_mtime_ns
    variants=[(identity,0,path,'')]
    for rank,(encoding,suffix) in enumerate([('gzip','.gz'),('br','.br')],1):
        q=weights.get(encoding,wildcard)
        if not q or q<identity:continue
        packed=(CACHE/(str(path.relative_to(DIST))+suffix)).resolve()
        if packed.is_relative_to(CACHE) and packed.is_file() and packed.stat().st_mtime_ns>=timestamp:
            variants.append((q,rank,packed,encoding))
    q,_,file,coding=max(variants)
    return (file,coding) if q else (None,'')


class Handler(BaseHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    server_version='Campus'
    sys_version=''
    timeout=45

    def do_HEAD(self):
        self.respond(False)

    def do_GET(self):
        self.respond(True)

    def respond(self,body):
        try:uri=unquote(urlsplit(self.path).path)
        except ValueError:return self.send_error(HTTPStatus.BAD_REQUEST)
        name='index.html' if uri=='/' else uri.lstrip('/')
        if '\x00' in name or '\\' in name or any(bit.startswith('.') for bit in name.split('/')):
            return self.send_error(HTTPStatus.NOT_FOUND)
        try:
            path=(DIST/name).resolve()
            if not path.is_relative_to(DIST) or not path.is_file():
                return self.send_error(HTTPStatus.NOT_FOUND)
            mime=MIME.get(path.suffix) or mimetypes.guess_type(str(path))[0] or 'application/octet-stream'
            file,coding=representation(path,self.headers.get('Accept-Encoding',''))
            if not file:return self.send_error(HTTPStatus.NOT_ACCEPTABLE)
            body_file=file.open('rb')
        except (OSError,RuntimeError):
            return self.send_error(HTTPStatus.NOT_FOUND)
        with body_file as f:
            stat=os.fstat(f.fileno())
            tag=f'"{stat.st_mtime_ns:x}-{stat.st_size:x}-{coding}"'
            conditions=self.headers.get('If-None-Match','').split(',')
            matched=any(t.strip().removeprefix('W/') in ('*',tag) for t in conditions)
            self.send_response(304 if matched else 200)
            self.send_header('Vary','Accept-Encoding')
            self.send_header('Cache-Control','no-cache')
            self.send_header('ETag',tag)
            self.send_header('X-Content-Type-Options','nosniff')
            self.send_header('Referrer-Policy','no-referrer')
            if not matched:
                self.send_header('Content-Type',mime)
                self.send_header('Content-Length',str(stat.st_size))
                if coding:self.send_header('Content-Encoding',coding)
            self.end_headers()
            if body and not matched:
                try:shutil.copyfileobj(f,self.wfile)
                except (BrokenPipeError,ConnectionResetError):pass

    def log_message(self,fmt,*args):
        if not self.server.quiet or (args and len(args)>1 and str(args[1]).startswith(('4','5'))):
            super().log_message(fmt,*args)


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--host',default='0.0.0.0')
    parser.add_argument('--port',type=int,default=3007)
    parser.add_argument('--quiet',action='store_true')
    args=parser.parse_args()
    if not (DIST/'index.html').is_file():
        raise SystemExit('Run ./web/build.sh from the repository root before starting the server.')
    ThreadingHTTPServer.request_queue_size=64
    with ThreadingHTTPServer((args.host,args.port),Handler) as server:
        server.quiet=args.quiet
        print(f'Campus ready at http://{args.host}:{server.server_port}/',flush=True)
        try:server.serve_forever()
        except KeyboardInterrupt:pass


if __name__=='__main__':main()
