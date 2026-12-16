from functools import partial
from http.server import HTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

DIST = Path(__file__).resolve().parent / 'dist-ipad'


class SPAHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        path = Path(self.translate_path(self.path))
        # 확장자가 없는 화면 경로만 React Router에 맡긴다.
        if not path.exists() and not path.suffix:
            self.path = '/index.html'
        return super().send_head()


if __name__ == '__main__':
    if not (DIST / 'index.html').is_file():
        raise SystemExit('먼저 npm run build:ipad를 실행하세요.')

    handler = partial(SPAHandler, directory=str(DIST))
    with HTTPServer(('127.0.0.1', 8080), handler) as server:
        print('마크업 미리보기 http://127.0.0.1:8080/markup')
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
