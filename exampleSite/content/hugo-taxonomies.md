---
title: "Taxonomies"
description: "Tags, categories and any other way to group pages."
date: 2026-12-01
categories: ["Hugo"]
tags: ["hugo", "taxonomies", "config"]
---

## Declare them

```toml {title="hugo.toml"}
[taxonomies]
  tag = "tags"
  category = "categories"
  series = "series"
```

The key is the singular, the value the plural used in URLs.

## Use them in content

```yaml
tags: ["hugo", "templates"]
categories: ["Guides"]
```

## List pages of a term

| Template | Renders |
|---|---|
| `taxonomy/term.html` | one term and its pages |
| `taxonomy/taxonomy.html` | every term, with counts |

> [!note]
> This theme turns `categories` into the checkboxes under the search field,
> and `tags` into the `#tag` links.
