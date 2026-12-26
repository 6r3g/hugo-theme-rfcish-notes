---
title: "jq"
description: "Filter, reshape and extract fields from JSON on the command line."
date: 2026-12-01
categories: ["Shell"]
tags: ["json", "cli", "data"]
toc: true
---

## Pretty-print and pick

```sh {title="Pretty-print, then pull one field"}
curl -s https://api.example.org/users | jq '.'
curl -s https://api.example.org/users | jq '.[].name'
```

## Common filters

| Filter | Result |
|---|---|
| `.a.b` | field `b` inside `a` |
| `.[]` | each element of an array |
| `.[] \| select(.age > 30)` | elements matching a test |
| `map(.name)` | an array of one field |
| `group_by(.city)` | arrays grouped by a key |

## Building new objects

```sh {title="Reshape each record"}
jq '.[] | {id, label: .name, active: (.status == "on")}' users.json
```

> [!tip]
> `jq -r` prints raw strings, without the surrounding quotes, which is what
> you want when piping into another command.
