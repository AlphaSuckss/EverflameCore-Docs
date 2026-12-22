---
title: "Commands"
description: "Every command Everflame Core adds, who can use it, and its settings."
order: 5
---
Everflame Core adds the everyday commands FTB Essentials doesn't have. Commands FTB Essentials already has, like
homes, warps, `/tpa`, `/heal`, `/fly` and `/invsee`, are left to it. The exception is `/nickname`, which Everflame Core
replaces.

Permissions are op levels; no permissions mod is needed. Level 0 means everyone.

| Command | Op level | What it does |
|---|---|---|
| `/vanish` | 2 | Disappear completely. See [Vanish](/staff/vanish). |
| `/socialspy` | 2 | See private messages. See [Social spy](/staff/social-spy). |
| `/view` | 2 | Open someone's inventory, ender chest or Curios slots. See [Inventory viewing](/staff/inventory-viewing). |
| `/tptoggle` | 0 | Stop or allow FTB Essentials `/tpa` and `/tpahere` requests to you. Staff can still send them, [unless you turn that off](/staff/teleports). |
| `/nickname set <name>`, `/nickname clear` | 0 | Set or remove your nickname. See [Nicknames](/staff/nicknames). |
| `/top` | 2 | Go to the highest block above you. |
| `/day`, `/night` | 2 | Skip to the next morning or nightfall. |
| `/gametime` | 0 | Show the day number and time of day. |
| `/afk` | 0 | Mark yourself AFK, or back. |
| `/repair` | 2 | Fully repair the item in your hand. |
| `/flyspeed <0-10> [players]` | 2 | Change flying speed; 1 is normal. `/flyspeed reset` sets it back. |
| `/grindstone` | 2 | Open a grindstone anywhere. |
| `/realname <nickname>` | 0 | Find out who's behind a nickname. See [Nicknames](/staff/nicknames). |
| `/rules` | 0 | Show the server rules. |
| `/motd` | 0 | Show the message of the day. Off by default. |
| `/suicide` | 0 | Kill yourself, for when you're stuck. |

## AFK

Players who don't move or type for 10 minutes are marked AFK automatically. AFK players get `[AFK]` in front of their
name in the tab list, and everyone is told when someone goes AFK or comes back.

## Rules and message of the day

Write the lines in the config. `&` colour codes work, and `%player%` becomes the player's name. The message of the
day is shown when a player joins, once it's turned on.

## Settings

In `config/everflame_core-staff.toml`. Turning a command on or off needs a restart.

| Setting | Default | What it does |
|---|---|---|
| `staff.staffLevel` | `2` | Op level that counts as staff for `/vanish`, `/socialspy` and `/view`. |
| `commands.<command>` | `true` | Switch each command on or off: `tptoggle`, `top`, `dayNight`, `gametime`, `repair`, `suicide`, `flyspeed`, `grindstone`, `realname`. |
| `commands.<command>Level` | `2` | Op level for `top`, `dayNight`, `repair`, `flyspeed` and `grindstone`. |
| `afk.enabled` | `true` | `/afk` and auto-AFK. |
| `afk.autoAfkMinutes` | `10` | Minutes before auto-AFK. `0` turns it off. |
| `afk.tabListTag` | `true` | `[AFK]` in the tab list. |
| `afk.broadcast` | `true` | Tell everyone when someone goes AFK or comes back. |
| `messages.rules` | `true` | Turn `/rules` on or off. |
| `messages.rulesLines` | four example rules | The lines `/rules` shows. |
| `messages.motd` | `false` | Show the message of the day on join, and turn on `/motd`. |
| `messages.motdLines` | a welcome line | The message of the day. |
