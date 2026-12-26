---
title: "git stash"
description: "Set aside uncommitted work and come back to it later."
date: 2026-12-01
categories: ["Git"]
tags: ["git", "workflow"]
---

## Save and restore

```sh {title="Stash, switch, come back"}
git stash push -m "half-done refactor"
git switch main
# ... do something else ...
git switch -
git stash pop
```

`pop` applies the top stash and drops it; `apply` keeps it on the stack.

## Inspecting the stack

| Command | Shows |
|---|---|
| `git stash list` | every stash, newest first |
| `git stash show -p stash@{1}` | the diff of one stash |
| `git stash drop stash@{1}` | remove one stash |

## Partial stash

`--keep-index` stashes only what is not staged, so you can test the staged
change alone:

```sh
git stash push --keep-index
```
