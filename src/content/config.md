---
title: "Config"
nav_title: "Config"
description: "Where the settings are and how to change them."
order: 2
---
Everflame Core has nine config files. Each feature's page lists its own settings.

| File | Side | What's in it |
|---|---|---|
| `config/everflame_core-client.toml` | Each player | [Stellara and shaders](/features/stellara-shaders) |
| `config/everflame_core-server.toml` | Server, synced to players | [Mace and spears](/features/mace-and-spears) |
| `config/everflame_core-common.toml` | Both | [Overgeared](/features/overgeared) |
| `config/everflame_core-staff.toml` | Server | All the [staff tools](/staff/vanish), [commands](/staff/commands), [nicknames](/staff/nicknames) and [teleport rules](/staff/teleports) |
| `config/everflame_core-casino.toml` | Server | [Texas Hold'em](/features/texas-holdem) |
| `config/everflame_core-ricks_stuff.toml` | Server, synced to players | [Rick's Stuff acid](/features/ricks-stuff-acid) |
| `config/everflame_core-permissions.toml` | Server | [Command permissions](/features/permissions) |
| `config/everflame_core-alexs_caves.toml` | Server | [Alex's Caves biomes](/features/alexs-caves) |
| `config/everflame_core-mob_effects_vfx.toml` | Server, synced to players | [Mob Effects VFX](/features/mob-effects-vfx) |

## Changing settings

- **In game:** Mods, Everflame Core, Config. On a dedicated server NeoForge doesn't let players change the server's
  config, so edit the file on the server instead.
- **In the file:** most changes are picked up while the game is running. Turning a staff command on or off needs a
  restart, and Overgeared recipe changes need `/reload`.
- **After an update:** new settings are added to your existing files when the server starts. Values you already have
  are kept.
- **For one world:** a copy of a server config in the world's `serverconfig/` folder overrides the one in `config/`.
  Modpacks can ship defaults in `defaultconfigs/`.

## Turning things off

Every part has its own switch: `stellaraShaderFix` for the sky, `[overgeared]` `enabled` for Overgeared, `[holdem]` `enabled` for Texas Hold'em, `hideAcidKind` for Rick's Stuff acid, `[permissions]` `enabled` for command permissions, `fixCaveBiomes` and `keepWholeCaveBiomes` for Alex's Caves biomes, `onlyNearbyPlayers`, `neverSendFromClient` and `ignoreMissingMobs` for Mob Effects VFX, and an
`enabled` switch for each staff tool and each extra command. Weapon stats left at their defaults stay vanilla.
