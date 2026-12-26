---
title: "Querying logs: KQL, SOL and SPL"
description: "The same search, written for three log platforms."
date: 2026-12-01
categories: ["Debug"]
tags: ["observability", "kql", "splunk", "logs"]
toc: true
---

## One question, three languages

"How many errors per service in the last hour?" looks much the same across
query languages. The theme colours `kql`, `sol` and `spl` itself, since the
highlighter of Hugo has no lexer for them.

## KQL (Kusto)

```kusto {title="Errors per service, last hour"}
AppLogs
| where Timestamp > ago(1h) and Level == "Error"
| summarize Errors = count() by Service, bin(Timestamp, 5m)
| order by Errors desc
```

## SOL (Sekoia)

```sol {title="Errors per service, last hour"}
events
| where timestamp > ago(1h) and log.level == 'error'
| aggregate Errors = count() by service.name, bin(timestamp, 5m)
| order by Errors desc
```

## Splunk SPL

```splunk-spl {title="Errors per service, last hour"}
index=app level=error earliest=-1h
| bin _time span=5m
| stats count as errors by service, _time
| sort - errors
```

> [!tip]
> All three follow the same shape: filter, group into time buckets, count,
> sort. Learn one and the others read easily.
