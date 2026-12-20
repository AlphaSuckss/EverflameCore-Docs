---
title: "Mob Effects VFX"
description: "Turtle helmets no longer disconnect players, and effects on far-away mobs no longer fill the log."
order: 8
---
Mob Effects VFX 1.1 has two bugs that Everflame Core fixes:

- **Turtle helmets disconnect players.** A turtle helmet gives its wearer Water Breathing while their head is out of
  water. Mob Effects VFX then tries to send a server-only message from the player's own game, which throws an error.
  With Neruina installed the player is disconnected, and again each time they rejoin with the helmet on. With the fix,
  only the server sends that message.
- **The log fills with errors.** Whenever a mob or player gains an effect, every player on the server is told, wherever
  they are. If a player's game hasn't loaded that mob, it writes an error to the log each time. With the fix, only
  players who can see the mob are told, and a game ignores mobs it hasn't loaded.

The visuals on nearby mobs, on other players and on yourself stay the same.

Install the update on both sides. A player's own copy fixes both bugs for that player. The server's copy stops the extra
messages for everyone, but doesn't stop the turtle helmet disconnects.

If you remove Mob Effects VFX, remove it from the server first. Players without it can't join a server that has it.

## Settings

In `config/everflame_core-mob_effects_vfx.toml` on the server, under `[mob_effects_vfx]`:

| Setting | Default | What it does |
|---|---|---|
| `onlyNearbyPlayers` | `true` | Only players who can see a mob are told about its effects. Off: every player on the server is told. |
| `neverSendFromClient` | `true` | A player's own game never tries to send the server's message. Off: turtle helmets disconnect or crash players. |
| `ignoreMissingMobs` | `true` | A player's game ignores effects on mobs it hasn't loaded. Off: each one puts an error in the log. |
