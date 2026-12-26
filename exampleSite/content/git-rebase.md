---
title: "git rebase -i"
description: "Rewrite, reorder, squash and edit commits before sharing them."
date: 2026-12-01
categories: ["Git"]
tags: ["git", "history", "rebase"]
toc: true
---

## What it does

Interactive rebase replays a range of commits one by one and lets you change
each one on the way: reword a message, squash two into one, drop a mistake
or stop to edit the tree.

```sh {title="Rebase the last five commits"}
git rebase -i HEAD~5
```

An editor opens with one line per commit, oldest first. Change the verb at
the start of each line:

| Verb | Effect |
|---|---|
| `pick` | keep the commit as is |
| `reword` | keep the change, edit the message |
| `squash` | fold into the commit above, keep both messages |
| `fixup` | fold into the commit above, drop this message |
| `drop` | remove the commit |

## Stopping to edit

With `edit`, the rebase pauses on that commit so you can amend it:

```sh
git commit --amend
git rebase --continue
```

> [!warning]
> Rebasing rewrites history. Only do it on commits you have not pushed, or
> that no one else has pulled.

## Undo

If a rebase goes wrong, the old tip is still in the reflog:

```sh
git reset --hard ORIG_HEAD
```
