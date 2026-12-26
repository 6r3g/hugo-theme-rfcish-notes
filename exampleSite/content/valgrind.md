---
title: "valgrind"
description: "Find memory leaks and invalid accesses in C and C++."
date: 2026-12-01
categories: ["Debug"]
tags: ["c", "memory", "debug"]
---

## Run under the checker

```sh {title="Full leak report"}
valgrind --leak-check=full --show-leak-kinds=all ./app
```

Compile with `-g` for file-and-line in the report.

## Reading the output

```text
==1234== Invalid read of size 4
==1234==    at 0x40089A: sum (array.c:17)
==1234==  Address 0x5204048 is 0 bytes after a block of size 40 alloc'd
```

The block was 40 bytes; reading one element past the end is the bug.

> [!caution]
> Valgrind slows a program 10 to 50 times. Use a small input that still
> triggers the problem.
