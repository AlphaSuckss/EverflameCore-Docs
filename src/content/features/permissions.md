---
title: "Command permissions"
description: "Permission nodes for every command, for LuckPerms or FTB Ranks to grant or deny. Ported from UniversalPerms."
order: 6
---
Everflame Core gives every command, and every part of a command, a permission node. A permission mod can then let
players use a command without making them operators, or stop an operator from using one. This is a port of
[UniversalPerms](https://modrinth.com/mod/universal-perms) by MattiDragon (MIT licence) to NeoForge. It uses the
same node names, so guides and setups written for UniversalPerms work here too.

## Setting it up

1. Install a permission mod that works with NeoForge's permission system, such as LuckPerms or FTB Ranks.
2. In `config/neoforge-server.toml`, set `permissionHandler` to that mod's handler. The permission mod's own docs
   name it.
3. Restart the server.

Without a permission mod nothing changes. A node nobody has set also changes nothing: the command keeps its normal
rule. Only nodes you set do anything.

Only the server needs this part, but players need Everflame Core on their game anyway for the rest of the mod.

## The nodes

| Node | What it controls |
|---|---|
| `universal_perms.use.<command>` | Whether a player can run a command or part of one |
| `universal_perms.view.<command>` | Whether the command shows up in the player's command list and tab completion |
| `universal_perms.misc.selector` | Whether a player can use `@p`, `@a`, `@e` and the other entity selectors |
| `universal_perms.misc.query_block_nbt` | Whether a player can copy block data (F3+I on a block) |
| `universal_perms.misc.query_entity_nbt` | Whether a player can copy entity data (F3+I on an entity) |
| `universal_perms.misc.update_difficulty` | Whether a player can change the difficulty in the options menu |
| `universal_perms.misc.update_difficulty_lock` | Whether a player can lock the difficulty (falls back to `update_difficulty`) |
| `universal_perms.misc.use_admin_blocks` | Whether a player can use command blocks, structure blocks and jigsaws (still creative mode only) |
| `universal_perms.misc.forced_permission_level` | A number from 0 to 4 that replaces the player's operator level |

`<command>` is the command's path, with each word or argument name joined by dots: `gamemode`,
`gamemode.gamemode`, `gamemode.gamemode.target`, `time.set`. LuckPerms suggests the node names as you type them.

Most commands only check at the top, so `universal_perms.use.gamemode` is enough to let a player use `/gamemode`.
Denying a deeper node blocks just that part: with `universal_perms.use.time.set` denied, a player can still use
`/time add` but not `/time set`.

Short aliases like `/tp` have their own node, `universal_perms.use.tp`, but the rest of the command comes from the
full command (`universal_perms.use.teleport.…`).

A hidden command (`view` denied) can still be run if `use` allows it. It just doesn't show up in tab completion.

## Examples with LuckPerms

```
/lp group default permission set universal_perms.use.gamemode true
/lp user Steve permission set universal_perms.misc.selector true
/lp group moderator permission set universal_perms.use.op false
/lp user Steve meta set universal_perms.misc.forced_permission_level 2
```

The forced operator level is a number, so LuckPerms sets it as meta rather than as a permission.

## Which commands it applies to

The nodes only apply to commands a player runs themselves: what they type in chat, their tab completion and their
command list. If a player uses `/execute as`, their own nodes still count, not the nodes of the player they target.

Everything else keeps the operator level it was given, whatever nodes the player has:

- Origins powers and other mods that run commands for a player
- The console and RCON, including `/execute as <player>`
- Command blocks, functions and datapacks

## Limits

- A player who isn't allowed selectors still sees `@a`, `@e` and the rest in tab completion. Their own game works
  those suggestions out from the operator level it knows about, so the server can't hide them. Actually using a
  selector is still refused.
- When a permission mod changes a player's nodes, the player's command list updates straight away. LuckPerms does
  this on its own.

## Settings

In `config/everflame_core-permissions.toml`, under `[permissions]`. Changes apply while the server is running.

| Setting | Default | What it does |
|---|---|---|
| `enabled` | `true` | All of the nodes. Off: every command uses its normal rule. |
| `commands` | `true` | The `universal_perms.use.*` nodes |
| `commandList` | `true` | The `universal_perms.view.*` nodes |
| `selectors` | `true` | `universal_perms.misc.selector` |
| `nbtQueries` | `true` | `universal_perms.misc.query_block_nbt` and `query_entity_nbt` |
| `difficulty` | `true` | `universal_perms.misc.update_difficulty` and `update_difficulty_lock` |
| `adminBlocks` | `true` | `universal_perms.misc.use_admin_blocks` |
| `forcedPermissionLevel` | `true` | `universal_perms.misc.forced_permission_level` |
