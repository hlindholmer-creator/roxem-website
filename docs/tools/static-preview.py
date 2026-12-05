#!/usr/bin/env python3
"""
Static preview of a production build, for sandboxes that block local ports.

    npx next build --webpack
    python3 -I docs/tools/static-preview.py            # writes out/preview/*.html

Each prerendered page is made self-contained (CSS, fonts and JS inlined), gzip-packed
into a small loader and shown in a same-origin srcdoc iframe, so the in-app browser can
open it as file:///…/out/preview/index.html with working hydration. In tests, reach the
page through document.getElementById('site').contentWindow. Links between pages do not
navigate; inspect hrefs instead. `out/` is gitignored.
"""
import base64, gzip, os, pathlib, re, sys

REPO = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve()
OUT = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else REPO / "out/preview")
PAGES = ["index", "kontakt", "marknaden", "om-oss", "tjansten", "integritetspolicy", "_not-found"]
APP, NEXT = REPO / ".next/server/app", REPO / ".next"

def asset(url: str) -> bytes:
    return (NEXT / url.lstrip("/").replace("_next/", "", 1)).read_bytes()

def inline_fonts(css: str) -> str:
    def repl(m):
        u = m.group(1).strip("'\"")
        if u.startswith("/_next/"):
            return "url(data:font/woff2;base64,%s)" % base64.b64encode(asset(u)).decode()
        return m.group(0)
    return re.sub(r"url\(([^)]+)\)", repl, css)

SHIM = """<script>window.__errs=[];addEventListener('error',e=>__errs.push(String(e.message)));
const _U=URL,B='http://localhost/',fix=x=>(typeof x==='string'&&/^(blob:|data:|null|about:)/.test(x))?B:x;
window.URL=class extends _U{constructor(u,b){if(b===undefined&&typeof u==='string'&&/^(blob:|data:|about:)/.test(u))u=B;try{super(u,fix(b))}catch(e){super('/',B)}}};
for(const k of ['replaceState','pushState']){const o=history[k].bind(history);history[k]=function(s,t){try{return o(s,t)}catch(e){}}}</script>"""

LOADER = """<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><body style="margin:0"><script>(async()=>{
const b=Uint8Array.from(atob("PAYLOAD"),c=>c.charCodeAt(0));
const t=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
const f=document.createElement("iframe");f.id="site";f.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;border:0";
document.body.appendChild(f);f.srcdoc=t;})()</script>"""

OUT.mkdir(parents=True, exist_ok=True)
for page in PAGES:
    h = (APP / f"{page}.html").read_text()
    h = re.sub(r'<script src="[^"]*polyfills[^"]*"[^>]*></script>', "", h)
    h = re.sub(r'<link rel="preload"[^>]*>', "", h)
    h = re.sub(r'<link rel="stylesheet" href="(/_next/[^"]+)"[^>]*>',
               lambda m: "<style>%s</style>" % inline_fonts(asset(m.group(1)).decode()), h)
    h = re.sub(r'<script src="(/_next/[^"]+)"[^>]*></script>',
               lambda m: "<script>%s</script>" % asset(m.group(1)).decode().replace("</script", "<\\/script"), h)
    # React waits for RSC-declared stylesheets before committing; the CSS is already inlined above.
    h = re.sub(r"/_next/static/css/[0-9a-f]+\.css", "data:text/css,", h)
    h = h.replace("<head>", "<head>" + SHIM, 1)
    payload = base64.b64encode(gzip.compress(h.encode(), 9)).decode()
    (OUT / f"{page}.html").write_text(LOADER.replace("PAYLOAD", payload))
    print(f"{page}.html  {len(payload) // 1024} KB")
