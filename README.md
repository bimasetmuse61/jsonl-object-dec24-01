# JSONL object filter

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/bimasetmuse61/jsonl-object-dec24-01/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/bimasetmuse61/jsonl-object-dec24-01/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

A Node 22 program (standard library only, no network, deterministic) that
filters a JSON Lines file, keeping only the lines that are a single JSON
object per RFC 8259. Each passing line is written byte-for-byte as read,
followed by one LF; arrays, strings, numbers, booleans, null, malformed
JSON and blank lines are dropped.

The grader starts the program with no argument: it reads the only file
`/input/<id>.in` and writes `/output/<id>.out`. Outside a container the
directories come from the `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR`
environment variables, falling back to `/input` and `/output`.

## Run locally

```sh
mkdir -p /tmp/in /tmp/out
printf '{"a":1}\n[1,2]\n{}\n' > /tmp/in/demo.in
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/demo.out
```

Competition: https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7
