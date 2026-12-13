---
title: "Inventory viewing"
description: "Opening another player's inventory, ender chest or Curios slots, online or offline."
order: 3
---
`/view` opens another player's items in a chest screen. It works whether they're online or not.

| Command | What it opens |
|---|---|
| `/view inv <player>` | Their inventory, hotbar, armour and offhand. |
| `/view echest <player>` | Their ender chest. |
| `/view curios <player>` | Their Curios slots, with Curios installed. |
| `/view curios-cosmetic <player>` | Their cosmetic Curios slots. |

Add `preview` at the end to look without being able to change anything: `/view inv Steve preview`.

## Layout

The inventory view shows the main inventory in the top three rows, the hotbar in the fourth, and helmet, chestplate,
leggings, boots and offhand in the fifth. Grey panes fill the rest and can't be used.

Curios slots only take items Curios allows there, so a ring only goes in a ring slot.

## Online and offline

- **Online:** changes happen live.
- **Offline:** changes are saved straight to the player's file. If they log in while you're editing, your changes
  are saved first and the screen closes. Open it again to keep editing them live.

FTB Essentials' `/invsee` and `/enderchest` only work on online players; `/view` covers offline players too.

## Settings

In `config/everflame_core-staff.toml`, under `[staff.view]`.

| Setting | Default | What it does |
|---|---|---|
| `enabled` | `true` | Turn `/view` on or off. |
| `offlinePlayers` | `true` | Allow opening offline players. |
