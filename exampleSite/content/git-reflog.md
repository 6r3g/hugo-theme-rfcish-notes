---
title: "git reflog"
description: "Recover commits that seem lost after a reset or a bad rebase."
date: 2026-12-01
categories: ["Git"]
tags: ["git", "recovery", "history"]
---

## Nothing is lost right away

Every move of `HEAD` is logged for about 90 days, even commits no branch
points to any more. `git reflog` lists them:

```sh {title="The recent positions of HEAD"}
git reflog
```

```text
a1b2c3d HEAD@{0}: reset: moving to HEAD~3
e4f5g6h HEAD@{1}: commit: add the parser
...
```

## Getting a commit back

Point a branch at the hash, or reset to it:

```sh
git switch -c recovered e4f5g6h
```

> [!important]
> `git reflog` is local. A commit that was never committed (only in the
> working tree) is not in it; only `git stash` or a commit saves that.
