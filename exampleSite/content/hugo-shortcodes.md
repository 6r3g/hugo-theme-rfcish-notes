---
title: "Shortcodes"
description: "Small snippets that expand to HTML, for things Markdown cannot say."
date: 2026-12-01
categories: ["Hugo"]
tags: ["hugo", "markdown", "templates"]
---

## Calling one

A shortcode is called between `{{</* */>}}` in the content. This theme ships
a few.{{< sidenote >}}This is a side note shortcode: it sits in the margin on a wide screen, and folds behind its number on a narrow one.{{< /sidenote >}}

```markdown {title="A reference, and a side note"}
See [[RFC7322]](#ref-rfc7322).{{</* sidenote */>}}An aside.{{</* /sidenote */>}}
```

## Margin notes

A margin note has a marker instead of a number.{{< marginnote >}}And this is a margin note, with the default marker.{{< /marginnote >}} Its marker defaults to `*`.

## Writing your own

Put an HTML file in `layouts/shortcodes/`. A file named `youtube.html` is
called as `{{</* youtube ID */>}}`, with the id available as `.Get 0`.

> [!tip]
> Prefer a shortcode over raw HTML in content: it keeps the Markdown clean
> and the markup in one place.
