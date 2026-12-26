---
title: "Hugo Pipes"
description: "Bundle, minify and fingerprint CSS and JS at build time."
date: 2026-12-01
categories: ["Hugo"]
tags: ["hugo", "assets", "build"]
---

## A CSS pipeline

```go-html-template {title="Fingerprinted, minified stylesheet"}
{{ $css := resources.Get "css/main.css" | minify | fingerprint }}
<link rel="stylesheet" href="{{ $css.RelPermalink }}"
      integrity="{{ $css.Data.Integrity }}">
```

`fingerprint` puts a hash in the file name, so a changed file is never
served from a stale cache.

## Bundling JavaScript

```go-html-template
{{ $js := resources.Get "js/app.js" | js.Build (dict "minify" true) }}
```

> [!tip]
> Hugo caches the result in `resources/_gen`; commit it and a CI build skips
> the work.
