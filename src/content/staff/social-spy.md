---
title: "Social spy"
description: "Seeing private messages between players."
order: 2
---
`/socialspy` shows staff every `/msg`, `/tell` and `/w` between other players, like this:

```
[Spy] Steve → Alex: meet me at the base
```

| Command | What it does |
|---|---|
| `/socialspy` | Turn it on or off. |
| `/socialspy on` / `off` | Turn it on or off. |

It stays on until you turn it off, through deaths and relogging. You don't get a copy of messages you send or receive
yourself, since you already see those.

Private messages are also written to the server log as `[PM] Steve -> Alex: ...`.

## Settings

In `config/everflame_core-staff.toml`, under `[staff.socialspy]`.

| Setting | Default | What it does |
|---|---|---|
| `enabled` | `true` | Turn `/socialspy` on or off. |
| `logToConsole` | `true` | Write private messages to the server log. |
