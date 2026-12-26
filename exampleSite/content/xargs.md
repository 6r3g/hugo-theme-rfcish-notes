---
title: "xargs"
description: "Turn a list of lines into arguments for another command."
date: 2026-12-01
categories: ["Shell"]
tags: ["cli", "pipes"]
---

## Build a command from input

```sh {title="Remove every matching file, safely"}
find . -name '*.tmp' -print0 | xargs -0 rm
```

`-print0` and `-0` separate names with a null byte, so spaces in file names
are handled correctly.

## In parallel

```sh
cat urls.txt | xargs -P 4 -n 1 curl -sO
```

`-P 4` runs four at a time, `-n 1` passes one argument per call.

> [!tip]
> `-I {}` puts each item at a chosen spot:
> `ls *.png | xargs -I {} convert {} {}.webp`.
