---
title: "Build and deploy"
description: "From a clean build to files on a host, with a checklist."
date: 2026-12-01
categories: ["Hugo"]
tags: ["hugo", "deploy", "ci"]
---

## A clean build

```sh {title="Build for production"}
hugo --minify --gc
```

`--gc` clears unused cached resources; `--minify` shrinks the output.

![Build pipeline](img/pipeline.svg "From content to a deployed site")

## Checklist

- [x] `baseURL` set for the target
- [x] drafts excluded (no `-D`)
- [ ] `public/` uploaded
- [ ] old cache purged

## Upload

```sh
rsync -av --delete public/ user@host:/var/www/site/
```

> [!tip]
> A CI job can run exactly these two commands on each push to the main
> branch, so a deploy is just a merge.
