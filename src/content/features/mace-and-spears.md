---
title: "Mace and spears"
description: "Setting the damage, cooldown and damage cap of the mace and Vanilla Backport's spears."
order: 2
---
The server sets the stats of the mace and of Vanilla Backport's
spears. Players get the server's numbers when they join, so tooltips always match.

## Settings

In `config/everflame_core-server.toml`, under `[weapons.mace]` and `[weapons.spears.<spear>]`.

| Setting | For | What it does |
|---|---|---|
| `attackDamage` | Mace and each spear | Damage, as the tooltip shows it. |
| `attackCooldown` | Mace and each spear | Seconds between full-strength hits. |
| `damageCap` | Mace and each spear | Most damage one hit can deal, crits and enchantments included. `0` means no cap. |
| `smashDamageMultiplier` | Mace | Multiplies the extra smash damage from falling. `1.0` is vanilla. |
| `chargeDamageMultiplier` | Each spear | Multiplies the speed part of a charge attack. |

The mace starts at 6 damage and a 1.67 second cooldown. The spears start at:

| Spear | Damage | Cooldown | Charge multiplier |
|---|---|---|---|
| Wooden | 1 | 0.65 | 0.7 |
| Stone | 2 | 0.75 | 0.82 |
| Copper | 2 | 0.85 | 0.82 |
| Iron | 3 | 0.95 | 0.95 |
| Golden | 1 | 0.95 | 0.7 |
| Diamond | 4 | 1.05 | 1.075 |
| Netherite | 5 | 1.15 | 1.2 |

Changes apply while the game runs. Re-select the item in your hotbar to pick them up.

> [!NOTE]
> A spear's charge attack does your base attack damage plus your speed times `chargeDamageMultiplier`. The spear's
> `attackDamage` doesn't change it.
