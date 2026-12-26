---
title: "strace"
description: "Watch the system calls a process makes, to see where it stalls."
date: 2026-12-01
categories: ["Debug"]
tags: ["linux", "debug", "syscalls"]
---

## Trace a run

```sh {title="Trace, counting time in each call"}
strace -T -tt ./app
```

Each line is one system call, its arguments and its result:

```text
openat(AT_FDCWD, "/etc/hosts", O_RDONLY) = 3 <0.000018>
read(3, "127.0.0.1 localhost\n", 4096)   = 20 <0.000012>
```

## Narrow it down

```sh
strace -e trace=openat,stat -f ./app
```

- `-e trace=` keeps only the calls you name
- `-f` follows child processes

> [!tip]
> A process that hangs on a `read` or `connect` shows exactly one line and
> then nothing: that is where it is waiting.
