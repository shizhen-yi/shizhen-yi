#!/usr/bin/env python3
"""Verify both Signal Cube delivery paths without loading JavaScript or using the network."""
import base64
import gzip
import hashlib
import json
from pathlib import Path
import re

DEFAULT = Path(__file__).resolve().parents[1] / "docs/signal-cube"


def load(path):
    assignment = path.read_text(encoding="utf-8").strip()
    prefix = "globalThis.captures="
    if not assignment.startswith(prefix) or not assignment.endswith(";"):
        raise ValueError(f"Unexpected format in {path.name}")
    return json.loads(assignment[len(prefix):-1])


def check(folder=DEFAULT):
    manifest = load(folder / "manifest.js")
    offline = load(folder / "captures.js")
    durations = {"pilot": 64, "cat": 32}
    if set(manifest) != set(offline) or set(offline) != set(durations):
        raise ValueError("Expected the pilot and cat captures")
    files = set()
    for key, seconds in durations.items():
        spec, local = manifest[key], offline[key]
        if local["sha256"] != spec["sha256"] or local["trace"] != spec["trace"]:
            raise ValueError(f"{key} has conflicting capture metadata")
        if (len(spec["trace"]) != seconds * 25 or len(spec["parts"]) != seconds
                or len(local["parts"]) != seconds):
            raise ValueError(f"{key} has the wrong duration")
        digest = hashlib.sha256()
        for index, (ref, inline) in enumerate(zip(spec["parts"], local["parts"])):
            packed = base64.b64decode(inline, validate=True)
            if ref.startswith("frames/"):
                if not re.fullmatch(r"frames/[a-z0-9-]+\.bin", ref):
                    raise ValueError(f"{key} has an invalid frame path")
                files.add(ref)
                hosted = (folder / ref).read_bytes()
            else:
                hosted = base64.b64decode(ref, validate=True)
            if packed != hosted:
                raise ValueError(f"{key} second {index} differs between the two viewers")
            raw = gzip.decompress(packed)
            if len(raw) != 240 * 240 * 2 * 25:
                raise ValueError(f"{key} second {index} has an invalid RGB565 byte count")
            digest.update(raw)
        if digest.hexdigest() != spec["sha256"]:
            raise ValueError(f"{key} does not match the original capture digest")
        print(f"{key} · {seconds} seconds · {seconds * 25} frames")
    if files != {f"frames/{p.name}" for p in (folder / "frames").glob("*.bin")}:
        raise ValueError("Unreferenced frame files")


if __name__ == "__main__":
    check()
