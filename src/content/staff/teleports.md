---
title: "Teleport rules"
description: "Delays, cooldowns, teleports between dimensions, and what ops may skip."
order: 6
---
These rules apply to FTB Essentials' teleports. Everflame Core adds the ones FTB Essentials doesn't have.

## Delay and cooldown

These are FTB Essentials' own settings, in `config/ftbessentials.snbt` under `teleportation`. Each of `tpa`, `home`,
`warp`, `spawn`, `back`, `rtp` and `playerspawn` has:

- `warmup`: seconds to wait before the teleport happens. Moving or getting hurt cancels it.
- `cooldown`: seconds before the command can be used again.

FTB Essentials only reads this file when the server starts, so restart after changing it.

## Between dimensions

In `config/everflame_core-staff.toml`, under `[staff.teleport.betweenDimensions]`. Turn one off and that command only
works within the dimension the player is in.

| Setting | Default | What it covers |
|---|---|---|
| `tpa` | `true` | `/tpa` and `/tpahere` |
| `home` | `true` | `/home` |
| `warp` | `true` | `/warp` |
| `spawn` | `true` | `/spawn` and `/playerspawn` |
| `back` | `true` | `/back` |

`/rtp` never leaves the dimension. To close off a single dimension instead, use `blacklists` in
`config/ftbessentials.snbt`.

## What ops may skip

In `config/everflame_core-staff.toml`, under `[staff.teleport.opsBypass]`. It's the op level of the player being
teleported that counts.

| Setting | Default | What it does |
|---|---|---|
| `level` | `2` | Op level needed for the three below. |
| `betweenDimensions` | `true` | Ops can change dimension even where that's off above. |
| `delay` | `false` | Ops teleport without the delay. |
| `cooldown` | `false` | Ops have no cooldown. |
| `tptoggle` | `true` | Staff (`staffLevel`) can send requests to players who turned them off with `/tptoggle`. |

FTB Essentials has its own switch for whether ops skip its dimension blacklists: `admins_exempt_dimension_blacklists`.

Everything in `everflame_core-staff.toml` on this page applies right away.
