---
title: "hugo server"
description: "The live-reloading development server, and its useful flags."
date: 2026-12-01
categories: ["Hugo"]
tags: ["hugo", "static-site"]
---

## Start it

```sh {title="Serve drafts too, and bind to the network"}
hugo server -D --bind 0.0.0.0 --baseURL http://192.168.1.10
```

- `-D` builds drafts
- `--bind` and `--baseURL` let another device on the LAN reach it

## Faster feedback

```sh
hugo server --disableFastRender
```

`--disableFastRender` rebuilds the whole page on each save, which avoids the
occasional stale fragment.

> [!note]
> The dev server keeps the site in memory and writes nothing to `public/`.
> Run plain `hugo` for the files you deploy.
