---
title: "Nicknames"
description: "Essential Commands' nicknames: colours, gradients, a marker in front and the real name on hover."
order: 4
---
Nicknames work the way they do in Essential Commands. They replace FTB Essentials' `/nickname` and `/nicknamefor`, and
also work without FTB Essentials. Nicknames players had already set through FTB Essentials carry over the next time they
join.

| Command | Who | What it does |
|---|---|---|
| `/nickname set <name>` | Everyone | Set your nickname. |
| `/nickname clear` | Everyone | Remove your nickname. |
| `/nickname set <player> <name>` | Staff | Set someone else's nickname. |
| `/nickname clear <player>` | Staff | Remove someone else's nickname. |
| `/nickname reveal <name>` | Everyone | Find out who's behind a nickname. `/realname` does the same. |

Nicknames show in chat, private messages and the tab list. The name above a player's head stays their real one.

> [!NOTE]
> Staff who want a nickname with a space in it need quotes, like `/nickname set "Big Bob"`. Without them the first word
> is read as a player's name.

## Colours and formatting

Put a tag in front of the text it applies to, and close it if the rest should look different:
`/nickname set <gold><bold>Big</bold> Boss`.

| Tag | What it does |
|---|---|
| `<red>`, `<dark_blue>`, `<light_purple>` and so on | The 16 Minecraft colours, by name. |
| `<#ff8800>` or `<color #ff8800>` | Any colour. |
| `<gradient red blue>` | Fades from one colour to the next. Takes two or more names or `#` colours. |
| `<hard_gradient red blue>` | Splits the text into blocks of each colour. |
| `<rainbow>` | Every colour. |
| `<bold>`, `<italic>`, `<underline>`, `<strikethrough>`, `<obfuscated>` | Formatting. `<b>`, `<i>`, `<u>`, `<st>` and `<obf>` work too. |
| `</bold>`, `</>`, `</*>` | Close one tag, the last tag, or every tag. |

JSON text, as used by `/tellraw`, works too, but only its text, colours and formatting are kept. So do the older `&`
codes: `&0` to `&9` and `&a` to `&f` for colours, `&#RRGGBB` for any colour, `&l`, `&o`, `&n`, `&m` and `&k` for
formatting, and `&r` to go back to plain text.

By default everyone can use colours, and staff (op level 2) can also use formatting. Someone who isn't allowed a style
is told so, and their nickname doesn't change.

## Settings

In `config/everflame_core-staff.toml`, under `[staff.nicknames]`. Changes apply right away.

| Setting | Default | What it does |
|---|---|---|
| `enabled` | `true` | Everything on this page. Off, FTB Essentials' own nicknames come back. |
| `selfLevel` | `0` | Op level needed to change your own nickname. |
| `othersLevel` | `2` | Op level needed to change someone else's. |
| `maxLength` | `32` | Longest nickname, in letters. Tags and codes don't count. |
| `inTabList` | `true` | Show nicknames in the tab list. |
| `colors` | `true` | Allow colours. |
| `colorLevel` | `0` | Op level needed for colours. |
| `formatting` | `true` | Allow bold, italic, underlined, crossed-out and obfuscated text. |
| `formattingLevel` | `2` | Op level needed for formatting. |
| `hoverRealName` | `true` | Show the real name when you hover over a nickname in chat. |
| `marker` | `true` | Put a marker in front of nicknames, so nobody takes one for a real name. |
| `markerText` | `<red>~` | The marker, styled like a nickname. |

> [!NOTE]
> Before 1.6.0 `marker` was off by default. A config file made by an older version keeps the value it has.

Nicknames are ported from [Essential Commands](https://github.com/John-Paul-R/Essential-Commands) by John Paul
Rutigliano, under the MIT licence.
