---
title: "awk"
description: "Process text column by column with a tiny pattern-action language."
date: 2026-12-01
categories: ["Shell"]
tags: ["text", "cli"]
---

## Columns

`awk` splits each line into fields `$1`, `$2`, ... on whitespace by default.

```sh {title="Sum the sizes in an ls -l listing"}
ls -l | awk '{ total += $5 } END { print total }'
```

## Patterns

A rule runs only on lines matching its pattern:

```sh
awk -F: '$3 >= 1000 { print $1 }' /etc/passwd
```

`-F:` sets the field separator to a colon.

> [!example]- A small report
> ```sh
> awk -F, 'NR > 1 { c[$2]++ } END { for (k in c) print k, c[k] }' data.csv
> ```
> Skips the header, counts rows per value of the second column, prints the
> tally.
