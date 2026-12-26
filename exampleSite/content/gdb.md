---
title: "gdb"
description: "Step through a native program and inspect it when it crashes."
date: 2026-12-01
categories: ["Debug"]
tags: ["c", "debug", "native"]
toc: true
---

## Start

```sh {title="Load a program and its arguments"}
gdb --args ./server --port 8080
```

Build with `-g` so the symbols are there.

## Breakpoints and stepping

| Command | Action |
|---|---|
| `break main` | stop at a function |
| `run` | start the program |
| `next` / `step` | over / into the next line |
| `print x` | show a variable |
| `backtrace` | the call stack |
| `continue` | run to the next breakpoint |

## After a crash

Open a core dump to see where it died:

```sh
gdb ./server core
```

```text
(gdb) backtrace
#0  parse_header (buf=0x0) at http.c:142
#1  handle (fd=7) at server.c:88
```

> [!tip]
> `print` works with expressions: `print buf[0]`, `print *req`,
> `print sizeof(struct conn)`.
