---
title: "Rick's Stuff acid"
description: "Real and fake acid from Rick's Stuff look the same to players outside creative mode, even with Jade or F3."
order: 5
---
[Rick's Stuff](https://www.curseforge.com/minecraft/mc-mods/ricks-stuff) has real acid, which hurts, and fake acid,
which is harmless. They look the same, but Jade, the F3 screen and the bucket's name would tell players which is which.
With Rick's Stuff installed, Everflame Core hides that from players who aren't in creative mode:

- **Jade** calls both just "Acid", and leaves out the block and fluid ids even when Jade is set to show them.
- **The F3 screen** shows `ricks_stuff:acid` for both.
- **Buckets** of either acid are called "Acid Bucket". With advanced tooltips on (F3+H), the id under the name reads
  `ricks_stuff:acid_bucket`.

Players in creative mode still see the real names and ids.

Players need Everflame Core on their game for this.

## Settings

In `config/everflame_core-ricks_stuff.toml`, under `[ricks_stuff]`:

| Setting | Default | What it does |
|---|---|---|
| `hideAcidKind` | `true` | Real and fake acid look the same outside creative mode. Off: players see which is which. The server sets this for everyone; a change needs a server restart. |
