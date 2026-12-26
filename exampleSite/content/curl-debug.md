---
title: "curl for HTTP debugging"
description: "Inspect requests, headers, redirects and timing of an HTTP call."
date: 2026-12-01
categories: ["Debug"]
tags: ["http", "cli", "network"]
---

## See the headers

```sh {title="Show request and response headers"}
curl -sv https://example.org/ -o /dev/null
```

`-v` prints the exchange; `-o /dev/null` hides the body.

## Follow redirects, show status

| Flag | Effect |
|---|---|
| `-L` | follow redirects |
| `-I` | headers only (HEAD) |
| `-w '%{http_code}'` | print a chosen value |
| `--resolve host:443:1.2.3.4` | pin a host to an address |

## Timing

```sh {title="Where the time goes"}
curl -s -o /dev/null -w 'dns:%{time_namelookup} connect:%{time_connect} total:%{time_total}\n' https://example.org/
```

> [!tip]
> Common status codes: 200 OK, 301 moved, 304 not modified, 404 missing,
> 500 server error, 502 bad gateway.
