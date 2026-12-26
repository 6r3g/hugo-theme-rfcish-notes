---
title: "git worktree"
description: "Check out several branches at once, in separate folders."
date: 2026-12-01
categories: ["Git"]
tags: ["git", "workflow"]
---

## One repository, many working trees

Instead of stashing to switch branches, add a second working tree that
shares the same history:

```sh {title="A worktree for a hotfix"}
git worktree add ../project-hotfix hotfix/login
```

Now `../project-hotfix` has `hotfix/login` checked out, while your main
folder stays on its branch. Build artefacts and untracked files are
separate.

## Housekeeping

```sh
git worktree list
git worktree remove ../project-hotfix
```

> [!note]
> A branch can only be checked out in one worktree at a time, which keeps
> the two trees from fighting over the same ref.
