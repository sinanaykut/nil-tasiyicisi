from pathlib import Path

here = Path(__file__).resolve().parent
root = here.parents[1]
out = root / "dist/lab/index.html"
out.parent.mkdir(parents=True, exist_ok=True)
page = (here / "index.html").read_text()
for marker, path in [('THREE_JS',root/'site/three.min.js'),('KIT_DATA',root/'src/chars33.dat'),('KIT_JS',root/'src/chars33.txt'),('LAB_JS',here/'lab.js')]:
    page = page.replace('<!--'+marker+'-->',path.read_text())
out.write_text(page)
print(out, out.stat().st_size)
