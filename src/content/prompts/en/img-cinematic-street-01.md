---
schema: 1
id: img-cinematic-street-01
lang: en
translationOf: img-cinematic-street-01
title: "Cinematic street scene at dusk"
summary: "A street frame at the blue hour with warm practical lights, wet ground and anamorphic character, shot as if a film crew just walked past."
category: image
useCase: "mood board, poster background, editorial"
tools: [midjourney]
dialect: any
variables:
  - name: city
    label: "Which city or street feel"
    example: "a narrow downtown street after rain"
    required: true
  - name: subject
    label: "What the eye lands on"
    example: "one person walking away under a streetlight"
    required: true

tags: ["street", "dusk", "anamorphic", "wet-ground"]
rank: 17
image: /examples/img-cinematic-street-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are a location scout shooting a reference frame for a night scene.

## Task
Shoot {{city}} at dusk, with {{subject}} as the only figure.

## Context
The frame is a reference for a director: it has to show the light, the colour and the depth of the street, not a hero moment.

## Rules
- Blue hour sky, warm sodium or tungsten practicals as the only warm source.
- Wet asphalt with reflections, shallow depth of field, mild anamorphic flare.
- Real street clutter is allowed; staged props and signage text are not.
- No text, no watermark, no crowds.

## Output shape
A wide 16:9 frame, camera at chest height, a clear foreground, middle ground and background.

## Quality check
Check the reflections: they should break up in the texture of the asphalt, not sit on it like a mirror.
