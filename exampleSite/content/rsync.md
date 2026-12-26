---
title: "rsync"
description: "Copy files and keep two trees in sync, over SSH or locally."
date: 2026-12-01
categories: ["Shell"]
tags: ["files", "cli", "backup"]
---

## Mirror a folder

```sh {title="Sync to a remote host over SSH"}
rsync -av --delete ./site/ user@host:/var/www/site/
```

- `-a` keeps permissions, times and symlinks
- `-v` lists what changes
- `--delete` removes files on the far side that are gone locally

## The trailing slash

> [!important]
> `src/` copies the *contents* of `src`; `src` (no slash) copies the folder
> itself into the destination. The difference bites everyone once.

## Dry run

```sh
rsync -av --delete --dry-run ./site/ user@host:/var/www/site/
```

`--dry-run` shows what would happen and changes nothing.
