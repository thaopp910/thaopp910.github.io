"""Write gif/*.gif from index.html?gif=<key>. Usage: python3 make_gifs.py [key ...]  (needs playwright, Pillow, Chrome)
gif/6-features-try-it.gif is a recording of the features-walk prototype and is not made here."""
import functools, http.server, io, json, subprocess, sys, threading
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
STEP = 100  # ms per frame

# small but important colours (ticks, highlight, warnings) that median cut would drop
KEEP = ["ffffff", "22b573", "13915a", "f2fbf6", "c2372b", "f0a202", "ffeec2", "ffd97a", "1350de", "16203a", "566079"]

def palette(sheet):
    base = sheet.quantize(256 - len(KEEP)).getpalette()[: 3 * (256 - len(KEEP))]
    base += [0] * (3 * (256 - len(KEEP)) - len(base))
    pal = Image.new("P", (1, 1))
    pal.putpalette(base + [c for k in KEEP for c in bytes.fromhex(k)])
    return pal

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

def make(job):
    url, key, name = job
    idea = name.startswith("idea-")
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome")
        pg = b.new_page(viewport={"width": 640, "height": 360} if idea else {"width": 900, "height": 1400},
                        device_scale_factor=1.25 if idea else 1)
        pg.goto(f"{url}?gif={key}", wait_until="networkidle")
        pg.evaluate("document.fonts.ready")
        clip = None if idea else pg.locator("#cap").bounding_box()
        dur, frames = pg.evaluate("__dur"), []
        for t in range(0, int(dur), STEP):
            pg.evaluate(f"__seek({t})")
            frames.append(Image.open(io.BytesIO(pg.screenshot(clip=clip))).convert("RGB"))
        b.close()
    # one shared palette, taken from frames across the whole scene
    pick = frames[:: max(1, len(frames) // 8)]
    w, h = frames[0].size
    sheet = Image.new("RGB", (w, h * len(pick)))
    for i, f in enumerate(pick): sheet.paste(f, (0, i * h))
    pal = palette(sheet)
    out = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in frames]
    path = HERE / "gif" / f"{name}.gif"
    out[0].save(path, save_all=True, append_images=out[1:], duration=STEP, loop=0, optimize=False)
    return f"{path.name} {w}x{h} {len(out)} frames {path.stat().st_size/1e6:.1f} MB"

def run(job):
    """Each scene in its own process: a Chrome that hangs is killed and tried again."""
    for _ in range(3):
        try:
            r = subprocess.run([sys.executable, __file__, "--one", json.dumps(job)], capture_output=True, text=True, timeout=150)
            if r.returncode == 0: return r.stdout.strip()
            err = r.stderr[-300:]
        except subprocess.TimeoutExpired: err = "timed out"
    return f"FAILED {job[2]}: {err}"

if __name__ == "__main__":
    if sys.argv[1:2] == ["--one"]:
        print(make(json.loads(sys.argv[2]))); sys.exit()
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(HERE.parent)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{srv.server_port}/changes/index.html"
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome"); pg = b.new_page(); pg.goto(url)
        jobs = pg.evaluate("ORDER.map((k,i)=>[k,`${i+1}-${k}`]).concat(Object.entries(IDEAS).flatMap(([p,l])=>l.map(d=>[d.key,`idea-${p}-${d.key}`])))")
        b.close()
    want = set(sys.argv[1:])
    with ThreadPoolExecutor(3) as ex:
        for r in as_completed([ex.submit(run, (url, k, n)) for k, n in jobs if not want or k in want]): print(r.result(), flush=True)
