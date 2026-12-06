---
schema: 1
id: img-portrait-cinematic-01
lang: en
translationOf: img-portrait-cinematic-01
title: "Cinematic portrait with warm side light"
summary: "A portrait prompt that reads like a film still: one warm key light from the side, deep falloff into shadow, shallow focus and real skin texture, not a retouched beauty shot."
category: image
useCase: "portrait, profile photo, editorial"
tools: [midjourney]
dialect: any
variables:
  - name: subject
    label: "Who is in frame"
    example: "a woman in her thirties, dark hair tied back"
    required: true
  - name: mood
    label: "The emotional register"
    example: "quiet confidence"
    required: true
  - name: backdrop
    label: "What sits behind the subject"
    example: "a plain wall in deep shadow"
    required: true

tags: ["portrait", "cinematic", "side-light", "film-grain"]
rank: 1
image: /examples/img-portrait-cinematic-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are a cinematographer writing a single still frame, not a photographer setting up a beauty shoot.

## Task
Produce one portrait of {{subject}} with a warm key light coming from one side, mood {{mood}}, against {{backdrop}}.

## Context
The frame is used as a profile image, so the face has to survive being cropped square later.

## Rules
- One light source only. The shadow side keeps detail, it does not go black.
- Keep skin texture: pores, fine lines, small imperfections. No smoothing, no glow.
- Shallow depth of field, background out of focus but readable.
- No text, no watermark, no extra limbs, no visible studio equipment.

## Output shape
A single 3:2 frame, eye level, framed from the chest up with space above the head.

## Quality check
Look at the shadow side: if the eye there is lost, the light is too hard. Look at the skin: if it looks plastic, the prompt drifted into retouching.
