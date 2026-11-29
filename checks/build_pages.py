"""Restore the checked preview files and prepare a self-contained static site."""
import hashlib
import re
import shutil
import tarfile
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "_site"
MEDIA = re.compile(r"public/previews/(motion|shot)/[A-Za-z0-9_-]+\.(jpg|mp4)")
STAGE = ROOT / "media-pack"
LICENSES = ("motion-license.txt", "motion-notice.txt", "shot-license.txt")


def build():
    with tempfile.TemporaryDirectory(dir=ROOT) as work:
        folder = Path(work)
        output = folder / "site"
        shutil.copytree(ROOT / "public", output, ignore=shutil.ignore_patterns("previews"))
        with (folder / "media.tar.gz").open("wb") as packed:
            for line in (STAGE / "SHA256SUMS").read_text().splitlines():
                digest, name = line.split()
                if not re.fullmatch(r"media-pack/part-[0-9]{2}", name):
                    raise ValueError(name)
                data = (ROOT / name).read_bytes()
                if hashlib.sha256(data).hexdigest() != digest:
                    raise ValueError(f"Checksum failed for {name}")
                packed.write(data)
        with tarfile.open(folder / "media.tar.gz") as archive:
            for entry in archive:
                if entry.isdir():
                    continue
                if not entry.isfile() or not MEDIA.fullmatch(entry.name):
                    raise ValueError(f"Unapproved preview path {entry.name}")
                path = output / entry.name.removeprefix("public/")
                path.parent.mkdir(parents=True, exist_ok=True)
                with path.open("xb") as target, archive.extractfile(entry) as source:
                    shutil.copyfileobj(source, target)
        for license_file in LICENSES:
            shutil.copyfile(ROOT / license_file, output / license_file)
        (output / ".nojekyll").touch()
        if SITE.exists():
            shutil.rmtree(SITE)
        output.rename(SITE)
    print(f"Pages: {len(list((SITE / 'previews').rglob('*.mp4')))} MP4 previews")


if __name__ == "__main__":
    build()
