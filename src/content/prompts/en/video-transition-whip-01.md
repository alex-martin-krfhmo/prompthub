---
schema: 1
id: video-transition-whip-01
lang: en
translationOf: video-transition-whip-01
title: "Whip pan transition between two rooms"
summary: "A whip pan that moves from one room to another, using motion blur and matched direction so the cut is hidden inside the movement."
category: video
useCase: "edit, reel, ad"
tools: [veo]
dialect: any
variables:
  - name: from_room
    label: "Where the pan starts"
    example: "a bright kitchen"
    required: true
  - name: to_room
    label: "Where it lands"
    example: "a dark studio"
    required: true

tags: ["transition", "whip-pan", "edit", "motion-blur"]
image: /examples/video-transition-whip-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are shooting a transition to join two scenes in the edit.

## Task
Whip pan from {{from_room}} to {{to_room}}.

## Context
The cut happens inside the blur, so the two spaces never have to match in lighting.

## Rules
- Same direction and same speed for the outgoing and incoming move.
- Real motion blur, not a digital smear; the blur hides the cut.
- Hold the start frame steady for a beat before the pan, and the end frame after it.
- No text, no graphics, no zoom at the same time.

## Output shape
Two clips, 2-3 seconds each, 16:9, pan speed matched, cut point at peak blur.

## Quality check
Step through the cut frame by frame: if any frame shows both rooms at once, the blur is not fast enough.
