---
title: "Template basics"
description: "Variables, ranges and partials in Hugo's templating."
date: 2026-12-01
categories: ["Hugo"]
tags: ["hugo", "templates", "go"]
---

## Variables and context

The dot `.` is the current context. Inside a `range` it becomes each item,
so save what you need first:[^ctx]

```go-html-template {title="List the five most recent pages"}
{{ $site := . }}
{{ range first 5 (where .Site.RegularPages "Type" "posts") }}
  <a href="{{ .RelPermalink }}">{{ .Title }}</a>
{{ end }}
```

## Partials

```go-html-template
{{ partial "head.html" . }}
```

A partial that returns a value uses `partialCached` for reuse across pages.

See the documentation for the full function list [[HUGODOC]](#ref-hugodoc).

[^ctx]: Inside `range` and `with`, `.` is rebound; `$` always points at the
    top-level context.

## References

{{< reference "HUGODOC" >}}"Hugo Documentation", <https://gohugo.io/documentation/>.{{< /reference >}}
