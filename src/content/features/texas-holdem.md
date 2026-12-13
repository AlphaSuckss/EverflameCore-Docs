---
title: "Texas Hold'em"
description: "Player-vs-player Texas Hold'em on MineVegas Casino's poker tables: one pot, blinds, raises and side pots."
order: 4
---
[MineVegas Casino](https://www.curseforge.com/minecraft/mc-mods/minevegas-casino)'s poker table plays Casino Hold'em:
up to seven players at a table, but each one plays against the dealer. With MineVegas Casino installed, Everflame Core
can switch a table to real Texas Hold'em, where players bet against each other for one pot.

## Switching a table

Staff look at a poker table and use:

| Command | What it does |
|---|---|
| `/holdem table` | Says which game the table plays. |
| `/holdem table on` | The table plays Texas Hold'em. Not while a Casino Hold'em round is on. |
| `/holdem table off` | The table plays Casino Hold'em again. Not while players are sitting at it. |

Using a switched table opens the Hold'em screen instead of MineVegas' own. Every other table stays Casino Hold'em.

## Playing

- **Sitting down.** The first player at an empty table picks what everyone plays for: they hold the item when they sit
  down, and they pick the big blind (the small blind is half of it). Everyone who sits down after them buys in with
  that item. Chips are counted in items: 50 diamonds buys 50 chips.
- **The game.** No-limit Texas Hold'em for 2 to 7 players: blinds, a betting round before the flop and after the flop,
  turn and river, then a showdown. A player who is all in can only win what they matched from each other player; the
  rest goes to a side pot. There is no house cut.
- **Your turn.** Fold, check or call, or bet and raise. Min, Half, Pot and All in fill in the raise. If time runs out
  you check when you can, otherwise you fold. After two timeouts in a row you sit out until you click **I'm back**.
- **Standing up.** **Stand up** gives your chips back as items. In the middle of a hand you fold first, and the seat
  frees up when the hand ends.
- **Watching.** Anyone can open the table and watch. Other players' cards stay face down until the showdown.

## Chips are never lost

- Logging out folds you, and your chips come back the next time you log in.
- If the table is broken, switched off in the config or the server stops, the hand in progress is called off and
  everyone gets back what they put in.
- Items that don't fit in your inventory drop at your feet.

## What can be chips

The chip item must be a plain item: nothing enchanted, named, damaged or holding anything. By default it must also be
one MineVegas takes as a bet (coal, copper, iron, gold, redstone, lapis, emeralds, diamonds and netherite, their
blocks, and anything staff added to MineVegas' bet list).

Players need Everflame Core on their game to use a Hold'em table.

## Settings

In `config/everflame_core-casino.toml`, under `[holdem]`:

| Setting | Default | What it does |
|---|---|---|
| `enabled` | `true` | Texas Hold'em tables. Off: every table plays Casino Hold'em and chips are given back. |
| `tableLevel` | `2` | Permission level for `/holdem table on` and `off`. |
| `betItemsOnly` | `true` | Chips must be a MineVegas bet item. Off: any plain item. |
| `defaultBigBlind` | `2` | The big blind suggested to the first player. |
| `maxBigBlind` | `1000` | The highest big blind a table can have. |
| `minBuyIn` | `10` | The fewest chips to sit down with, in big blinds. |
| `maxBuyIn` | `100` | The most chips to sit down with, in big blinds. |
| `turnSeconds` | `30` | Seconds a player has to act. |
| `timeoutsBeforeAway` | `2` | Timeouts in a row before a player sits out. `0`: never. |
| `handDelaySeconds` | `4` | Seconds between hands. |
| `showdownSeconds` | `6` | Seconds the cards stay face up after a showdown. |
| `viewDistance` | `8` | How far from the table, in blocks, a player can be and keep it open. |
