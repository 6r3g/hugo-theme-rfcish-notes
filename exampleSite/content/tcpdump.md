---
title: "tcpdump"
description: "Capture and read packets to see what is actually on the wire."
date: 2026-12-01
categories: ["Debug"]
tags: ["network", "debug"]
---

## Capture

```sh {title="Capture to a file for later"}
tcpdump -i eth0 -w capture.pcap 'tcp port 443'
```

The expression at the end is a filter; only matching packets are kept.

## Read it back

```sh
tcpdump -r capture.pcap -n
```

`-n` skips name resolution, so the output is not held up by DNS.

## Useful filters

| Filter | Keeps |
|---|---|
| `host 1.2.3.4` | traffic to or from an address |
| `port 53` | DNS |
| `tcp[tcpflags] & tcp-syn != 0` | connection starts |

> [!note]
> Open `capture.pcap` in Wireshark for a readable, clickable view of the
> same data.
