---
title: "git cherry-pick"
description: "Copy one commit onto the current branch."
date: 2026-12-01
categories: ["Git"]
tags: ["git", "history"]
---

## Copy a single commit

```sh {title="Bring one fix onto the release branch"}
git switch release/1.4
git cherry-pick a1b2c3d
```

The change is applied as a new commit, with a new hash.

## A range

```sh
git cherry-pick a1b2c3d^..f6g7h8i
```

## On conflict

Resolve the files, then:

```sh
git add -A
git cherry-pick --continue
```

`git cherry-pick --abort` backs out of the whole thing.
