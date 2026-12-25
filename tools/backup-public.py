"""Read the public CASIO PWA and verify the exact legacy localDist digest. No deployment."""
import ast
import concurrent.futures
import datetime
import hashlib
import json
from pathlib import Path
import re
import subprocess
import tempfile
import zipfile

ORIGIN = "https://pokecom-go-converter.pages.dev/"
ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "backups"
HEADERS = ("content-type", "cache-control", "content-security-policy", "x-content-type-options",
           "x-frame-options", "referrer-policy", "etag", "last-modified")


def read(name):
    url = ORIGIN + ("" if name == "index.html" else name)
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp) / "headers"
        data = subprocess.check_output(["curl", "-q", "-fsS", "--retry", "2", "--max-time", "30",
                                        "-H", "Cache-Control: no-cache", "-D", str(path), url])
        lines = path.read_text(encoding="latin1").strip().split("\n\n")[-1].splitlines()
    if lines[0].split()[1] != "200" or not data:
        raise ValueError(f"{name}: {lines[0]}")
    headers = {}
    for line in lines[1:]:
        key, _, value = line.partition(":")
        if key.lower() in HEADERS:
            headers.setdefault(key.lower(), []).append(value.strip())
    return data, headers


def sha(data):
    return hashlib.sha256(data).hexdigest()


def snapshot():
    worker, metadata = read("sw.js")
    script = worker.decode()
    version = re.search(r'const version = prefix \+ "([a-f0-9]{24})";', script)[1]
    literal = re.search(r"const assets = (\[.*?\])\.map", script)[1]
    urls = ast.literal_eval(literal)
    names = ["index.html" if url == "./" else url[2:] for url in urls]
    if (names != sorted(set(names)) or "index.html" not in names or
            any(not re.fullmatch(r"\./(?:(?:engine/|icons/)?[a-zA-Z0-9_-]+\.[a-z0-9]+)?", url)
                for url in urls) or "sw.js" in names):
        raise ValueError("Unexpected legacy asset list")
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        files = dict(zip(names, pool.map(read, names)))
    if worker != read("sw.js")[0]:
        raise ValueError("Public worker changed during backup")
    # Match web-converter/build.gradle.kts localDist, including path order.
    template = script.replace(version, "__VERSION__").replace(literal, "[__ASSETS__]")
    digest = hashlib.sha256(template.encode())
    for name in names:
        digest.update(name.encode())
        digest.update(files[name][0])
    if digest.hexdigest()[:24] != version:
        raise ValueError(f"Asset digest {digest.hexdigest()[:24]} differs from {version}")
    files["sw.js"] = worker, metadata
    # _headers is consumed by Pages and cannot be downloaded as a static asset.
    rules = (ROOT / "site/_headers").read_bytes()
    for line in rules.decode().splitlines():
        if not line.strip():
            continue
        if not line.startswith(" "):
            if line not in ("/*", "/sw.js"):
                raise ValueError("Review new header scope")
            targets = files.keys() if line == "/*" else ["sw.js"]
            continue
        field, value = line.strip().split(": ", 1)
        for name in targets:
            actual = ", ".join(files[name][1].get(field.lower(), []))
            if value not in actual:
                raise ValueError(f"Check {name} {field}: {actual}")
    stamp = datetime.datetime.now(datetime.timezone.utc)
    dest = DEST / (stamp.strftime("%Y%m%dT%H%M%SZ-") + version)
    dest.mkdir(parents=True, exist_ok=False)
    site = dest / "site"
    entries = {name: pair[0] for name, pair in files.items()}
    entries["_headers"] = rules
    inventory = {"origin": ORIGIN, "utc": stamp.isoformat(), "version": version,
                 "headersSource": "site/_headers checked against response headers",
                 "responses": {name: pair[1] for name, pair in files.items()}}
    (dest / "inventory.json").write_text(json.dumps(inventory, indent=2)+"\n")
    archive = dest / "restore.zip"
    with zipfile.ZipFile(archive, "x", zipfile.ZIP_DEFLATED) as z:
        for name, data in sorted(entries.items()):
            path = site / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
            z.writestr(name, data)
    with zipfile.ZipFile(archive) as z:
        if set(z.namelist()) != set(entries) or any(z.read(k) != v for k, v in entries.items()):
            raise ValueError("Restore archive mismatch")
    paths = [archive, dest / "inventory.json"] + [site / key for key in sorted(entries)]
    (dest / "SHA256SUMS").write_text("".join(f"{sha(p.read_bytes())}  {p.relative_to(dest)}\n" for p in paths))
    print(dest.relative_to(ROOT), len(names), "assets + sw.js + _headers", sha(archive.read_bytes()))


if __name__ == "__main__":
    snapshot()
