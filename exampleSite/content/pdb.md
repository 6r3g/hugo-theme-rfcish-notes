---
title: "pdb"
description: "Drop into an interactive debugger inside a running Python program."
date: 2026-12-01
categories: ["Debug"]
tags: ["python", "debug"]
---

## Set a breakpoint

Since Python 3.7, one built-in call stops execution and opens the debugger:

```python {title="Break where you need it"}
def parse(line):
    fields = line.split(",")
    breakpoint()          # the shell opens here
    return fields[2]
```

## Commands

| Command | Action |
|---|---|
| `n` | next line |
| `s` | step into a call |
| `c` | continue |
| `p expr` | print an expression |
| `l` | list source around here |
| `w` | the stack (where) |

## Post-mortem

After an uncaught exception:

```sh
python -m pdb -c continue script.py
```

It runs the script and drops into `pdb` at the point of the crash, with the
whole stack available.
