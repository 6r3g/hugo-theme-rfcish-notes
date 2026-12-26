---
title: "sed"
description: "Edit a stream of text: substitute, delete and print ranges of lines."
date: 2026-12-01
categories: ["Shell"]
tags: ["text", "cli"]
---

## Substitute

```sh {title="Replace on every line, in place"}
sed -i 's/localhost/127.0.0.1/g' config.ini
```

The `g` flag replaces every match on a line, not just the first.

## Line ranges

| Command | Effect |
|---|---|
| `sed -n '10,20p'` | print lines 10 to 20 |
| `sed '1d'` | drop the first line |
| `sed '/^#/d'` | drop comment lines |
| `sed '$a\END'` | append a line at the end |

> [!warning]
> `-i` rewrites the file. Try the command without it first, or keep a
> backup with `-i.bak`, which leaves `file.bak` next to the result.
