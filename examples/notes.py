#!/usr/bin/env python3
"""Small, dependency-free CLI fixture for the software-builder walkthrough."""
import argparse
import json
import os
from pathlib import Path

def load(path):
    return json.loads(path.read_text(encoding="utf-8")) if path.exists() else []

def save(path, items):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    try:
        tmp.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")
        os.replace(tmp, path)
    finally:
        if tmp.exists():
            tmp.unlink()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--db", type=Path, required=True)
    sub = parser.add_subparsers(dest="command", required=True)
    add = sub.add_parser("add"); add.add_argument("text")
    search = sub.add_parser("list"); search.add_argument("--query", default="")
    edit = sub.add_parser("edit"); edit.add_argument("id", type=int); edit.add_argument("text")
    delete = sub.add_parser("delete"); delete.add_argument("id", type=int); delete.add_argument("--confirm", action="store_true")
    args = parser.parse_args()
    try:
        items = load(args.db)
        if args.command == "list":
            result = [x for x in items if args.query.casefold() in x["text"].casefold()]
        elif args.command == "add":
            if not args.text.strip(): parser.error("note text cannot be empty")
            new_id = max((x["id"] for x in items), default=0) + 1
            result = {"id": new_id, "text": args.text}
            items.append(result); save(args.db, items)
        else:
            match = next((x for x in items if x["id"] == args.id), None)
            if match is None: parser.error("note not found")
            if args.command == "edit":
                if not args.text.strip(): parser.error("note text cannot be empty")
                match["text"] = args.text; save(args.db, items); result = match
            elif not args.confirm:
                parser.error("deletion not confirmed; data unchanged")
            else:
                items.remove(match); save(args.db, items); result = {"deleted": args.id}
        print(json.dumps(result, ensure_ascii=False))
    except (OSError, ValueError) as exc:
        parser.exit(1, f"cannot read or save notes: {exc}\n")

if __name__ == "__main__":
    main()
