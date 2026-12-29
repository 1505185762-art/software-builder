#!/usr/bin/env python3
"""Exercise the actual CLI in isolated storage, without installing anything."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile

cli = Path(__file__).with_name("notes.py")

def run(db, *args, ok=True):
    r = subprocess.run([sys.executable, "-B", str(cli), "--db", str(db), *args],
                       capture_output=True, text=True, encoding="utf-8")
    assert (r.returncode == 0) == ok, (args, r.stderr)
    return json.loads(r.stdout) if ok else None

def main():
    with tempfile.TemporaryDirectory(prefix="software-builder-example-") as d:
        db = Path(d) / "notes.json"
        a = run(db, "add", "Read the documentation")
        b = run(db, "add", "Keep this unrelated note")
        assert len(run(db, "list")) == 2
        print("PASS 1: create and read in fresh processes")
        run(db, "edit", str(a["id"]), "Review release notes")
        assert run(db, "list", "--query", "RELEASE") == [{"id": a["id"], "text": "Review release notes"}]
        print("PASS 2: edit, persist, and search")
        prior = db.read_bytes()
        run(db, "delete", str(a["id"]), ok=False)
        assert db.read_bytes() == prior
        print("PASS 3: unconfirmed deletion preserves data")
        run(db, "edit", str(a["id"]), " ", ok=False)
        run(db, "edit", "999", "no", ok=False)
        assert db.read_bytes() == prior
        print("PASS 4: invalid input and unknown ID do not corrupt data")
        run(db, "delete", str(a["id"]), "--confirm")
        assert run(db, "list") == [b]
        print("PASS 5: confirmed deletion retains unrelated records")
    print("5/5 representative CLI checks passed")

if __name__ == "__main__":
    main()
