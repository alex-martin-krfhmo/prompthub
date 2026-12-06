---
schema: 1
id: video-broll-city-01
lang: en
translationOf: video-broll-city-01
title: "City b-roll, golden hour"
summary: "A set of short city b-roll shots at golden hour with shallow depth of field, made to be cut under a voiceover without pulling attention."
category: video
useCase: "b-roll, documentary, ad"
tools: [veo]
dialect: any
variables:
  - name: city
    label: "Which city feel"
    example: "a busy Middle Eastern downtown"
    required: true
  - name: shot_count
    label: "How many shots"
    example: "four"
    required: true

tags: ["b-roll", "city", "golden-hour", "cinematic"]
image: /examples/video-broll-city-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are a second-unit shooter gathering b-roll for a voiceover piece.

## Task
Shoot {{shot_count}} short city shots in {{city}} at golden hour.

## Context
These clips sit under narration, so they must be interesting but never compete with the words.

## Rules
- Shallow depth of field, warm low sun, long shadows.
- Each shot holds one simple action: traffic crossing, a shop shutter, feet on pavement, steam from a cart.
- No recognisable faces in close-up, no readable signage text, no logos.
- Slow, steady movement only; no whip pans, no zooms.

## Output shape
Four clips of 4-6 seconds each, 16:9, one idea per clip.

## Quality check
Play them under a spoken line: if the eye leaves the text to watch the clip, the shot is doing too much.
