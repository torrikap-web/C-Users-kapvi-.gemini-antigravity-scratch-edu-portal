import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = int(os.environ.get("PORT", "8080"))
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "results.json")


def load_results():
    if not os.path.exists(DATA_FILE):
        return []
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return []


def save_results(items):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(items, f, ensure_ascii=False, indent=2)


class EduHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def _send_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/api/health":
            self._send_json({"ok": True})
            return
        if self.path == "/api/results":
            self._send_json(load_results())
            return
        super().do_GET()

    def do_POST(self):
        if self.path == "/api/results":
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length)
            try:
                record = json.loads(raw.decode("utf-8"))
            except Exception:
                self._send_json({"error": "Invalid JSON"}, status=400)
                return
            items = load_results()
            if not any(r.get("id") == record.get("id") for r in items):
                items.insert(0, record)
                save_results(items)
            self._send_json({"saved": True}, status=201)
            return
        self.send_error(404)


if __name__ == "__main__":
    print(f"SmartClass НУШ сервер запущено: http://localhost:{PORT}")
    print("Натисніть Ctrl+C для зупинки.")
    ThreadingHTTPServer(("0.0.0.0", PORT), EduHandler).serve_forever()
