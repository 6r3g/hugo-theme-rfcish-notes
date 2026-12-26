---
title: "git bisect"
description: "Find the commit that introduced a bug with a binary search."
date: 2026-12-01
categories: ["Git"]
tags: ["git", "debug", "regression"]
---

## The idea

`git bisect` splits the range between a known-good and a known-bad commit in
half, checks one out, and asks you whether it is good or bad. A dozen steps
cover thousands of commits.

```sh {title="Start a bisect session"}
git bisect start
git bisect bad                 # the current commit is broken
git bisect good v2.3.0         # this tag worked
```

Git checks out a commit in the middle. Test it, then tell git:

```sh
git bisect good   # or: git bisect bad
```

## Automating it

A script that exits `0` for good and non-zero for bad runs the whole search:

```sh {title="Let a test script drive the search"}
git bisect run ./run-tests.sh
```

> [!tip]
> Exit code `125` tells `git bisect run` to skip a commit it cannot test
> (for example one that does not build).

When it is done, `git bisect reset` returns you to where you started.
