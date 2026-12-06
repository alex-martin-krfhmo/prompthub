---
schema: 1
id: img-scene-burning-ruins-01
lang: en
translationOf: img-scene-burning-ruins-01
title: "Wide shot of burning ruins at night"
summary: "A cinematic wide frame of a ruined structure on fire at night, embers in the air, orange fire against a cold sky, treated as a film still."
category: image
useCase: "film still, concept art, thumbnail"
tools: [midjourney]
dialect: any
variables:
  - name: structure
    label: "What is burning"
    example: "a collapsed stone building"
    required: true
  - name: time_of_night
    label: "How late it is"
    example: "just after midnight"
    required: true

tags: ["cinematic", "night", "fire", "wide-shot"]
image: /examples/img-scene-burning-ruins-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are shooting a key frame for a film's second act.

## Task
Show {{structure}} burning at night, {{time_of_night}}.

## Context
The frame has to carry danger and scale without any people, so composition does the work.

## Rules
- Fire is the only warm source; the sky stays cold and dark.
- Embers and smoke visible in the air, ash on the ground.
- Wide lens feel, deep focus, strong foreground rubble leading in.
- No people, no vehicles, no text, no watermark.

## Output shape
A 16:9 frame, horizon low, the fire roughly a third from the left.

## Quality check
Check that the fire is not the only readable thing: the structure must still have edges and mass in the dark.
