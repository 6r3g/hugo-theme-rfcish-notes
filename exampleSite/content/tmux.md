---
title: "tmux"
description: "Keep shell sessions alive and split the terminal into panes."
date: 2026-12-01
categories: ["Shell"]
tags: ["terminal", "cli"]
---

## Sessions that survive

Start or re-attach a named session, which keeps running when you disconnect:

```sh {title="Named, detachable sessions"}
tmux new -s work
tmux attach -t work
```

## Keys

Every shortcut starts with the prefix, `Ctrl-b` by default.

| Keys | Action |
|---|---|
| `prefix "` | split horizontally |
| `prefix %` | split vertically |
| `prefix arrow` | move between panes |
| `prefix d` | detach |
| `prefix [` | scroll mode |

> [!note]
> `tmux ls` lists sessions; `tmux kill-session -t work` ends one.
