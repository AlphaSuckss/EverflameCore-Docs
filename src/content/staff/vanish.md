---
title: "Vanish"
description: "Disappearing from the server completely, with fake leave and join messages."
order: 1
---
`/vanish` hides you as if you'd left the server. Staff (op level 2 by default) can use it.

| Command | What it does |
|---|---|
| `/vanish` | Turn vanish on or off for yourself. |
| `/vanish on [players]` | Vanish yourself or other players. |
| `/vanish off [players]` | Bring yourself or other players back. |

## What other players see

- **"&lt;name&gt; left the game"** when you vanish, and **"&lt;name&gt; joined the game"** when you come back.
- Nothing else: you're gone from the world, the tab list, `/list`, the server list's player count, name lookups and
  `@` selectors, and FTB Essentials' `/near`.
- Your real joins, leaves, deaths and advancements while vanished only go to staff, marked `[Vanished]`.

Staff at op level 2 or higher still see vanished players.

## While you're vanished

- Mobs don't notice or target you.
- You don't pick up items, experience or arrows.
- You make no sounds or vibrations, and chests, barrels and shulker boxes open without moving.
- You don't press pressure plates, trample farmland or break turtle eggs.
- You don't push or get pushed.
- You can't chat or use `/msg`, so you don't give yourself away.
- The action bar reminds you that you're vanished.

Vanish stays on through death and logging out. If you log in vanished, nobody sees you join.

## Discord

With [Discord Integration](https://modrinth.com/mod/dcintegration) on the server, the fake leave and join messages go
to Discord too, looking the same as real ones. Your real joins, leaves, deaths and advancements stay off Discord, and
you're left out of Discord's player list and count.

## Settings

In `config/everflame_core-staff.toml`, under `[staff.vanish]`. Every switch is on by default.

| Setting | Default | What it does |
|---|---|---|
| `enabled` | `true` | Turn `/vanish` on or off. |
| `seeVanishedLevel` | `2` | Op level that still sees vanished players. |
| `fakeJoinLeaveMessages` | `true` | Show the fake leave and join messages. |
| `discord` | `true` | Send them to Discord too. |
| `disableChat` | `true` | Vanished players can't chat. |
| `disableMsg` | `true` | Vanished players can't use `/msg`, `/tell` or `/w`. |
| `actionBar` | `true` | The action bar reminder. |
| `noPickup` | `true` | No picking up items, experience or arrows. |
| `mobsIgnore` | `true` | Mobs ignore vanished players. |
| `silent` | `true` | No sounds or vibrations, and containers open silently. |
| `noBlockTriggers` | `true` | No pressure plates, farmland or turtle eggs. |
| `noCollisions` | `true` | No pushing. |

> [!NOTE]
> Simple Voice Chat still carries a vanished player's voice.
