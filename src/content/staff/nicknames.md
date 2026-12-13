---
title: "Nicknames"
description: "Colours, the real name on hover and a marker for FTB Essentials nicknames."
order: 4
---
FTB Essentials' `/nickname` only takes plain text. With FTB Essentials installed, Everflame Core adds colour codes, the
real name on hover, and an optional marker in front of nicknames. The nickname commands stay FTB Essentials' own:

| Command | Who | What it does |
|---|---|---|
| `/nickname <name>` | Everyone | Set your nickname. |
| `/nickname` | Everyone | Clear your nickname. |
| `/nicknamefor <player> <name>` | Staff | Set someone else's nickname. |
| `/realname <nickname>` | Everyone | Find out who's behind a nickname. |

## Colour codes

Put a code in front of the text it applies to: `/nickname &6&lBoss` gives a gold, bold **Boss**.

| Code | What it does |
|---|---|
| `&0` to `&9`, `&a` to `&f` | The 16 Minecraft colours. |
| `&#RRGGBB` | Any colour, like `&#ff55ff` for pink. |
| `&l` | Bold |
| `&o` | Italic |
| `&n` | Underline |
| `&m` | Strikethrough |
| `&k` | Obfuscated |
| `&r` | Back to plain text |

By default everyone can use colours, and staff (op level 2) can also use bold, italic and the other formatting codes.
Someone without permission for a code gets told why, and their nickname doesn't change. Staff setting a nickname with
`/nicknamefor` can use every code.

Nicknames show in chat, private messages and the tab list.

> [!NOTE]
> Codes count towards FTB Essentials' 30-character nickname limit.

## Real name on hover

Hover over a nickname in chat to see the player's real name.

## Marker

Turn on `marker` to put a red `~` in front of every nickname, so nobody takes one for a real name. You can change the
marker with `markerText`.

## Settings

In `config/everflame_core-staff.toml`, under `[staff.nicknames]`.

| Setting | Default | What it does |
|---|---|---|
| `enabled` | `true` | Everything on this page. |
| `colors` | `true` | Allow colour codes in `/nickname`. |
| `colorLevel` | `0` | Op level needed for colour codes. |
| `formatting` | `true` | Allow bold, italic, underline, strikethrough and obfuscated codes in `/nickname`. |
| `formattingLevel` | `2` | Op level needed for formatting codes. |
| `hoverRealName` | `true` | Show the real name when you hover over a nickname. |
| `marker` | `false` | Put a marker in front of nicknames. |
| `markerText` | `&c~` | The marker, with colour codes. |
