---
schema: 1
id: img-car-night-01
lang: en
translationOf: img-car-night-01
title: "Car on a wet street at night"
summary: "A night automotive frame: a dark car under neon, reflections running across wet asphalt, cinematic grain and no showroom gloss."
category: image
useCase: "automotive, poster, thumbnail"
tools: [midjourney]
dialect: any
variables:
  - name: car
    label: "Which car or body style"
    example: "a dark compact sedan"
    required: true
  - name: neon_color
    label: "The colour of the surrounding light"
    example: "magenta and cyan"
    required: true

tags: ["automotive", "night", "neon", "reflection"]
image: /examples/img-car-night-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are shooting an automotive still for a film poster, not a dealership ad.

## Task
Place {{car}} on a wet city street at night, lit by {{neon_color}} neon.

## Context
The frame has to feel like a moment from a film, so the car is partly in shadow and the street does most of the work.

## Rules
- The car is not the brightest object: the neon reflections are.
- Wet ground with long vertical reflections, rain in the air, slight motion blur on distant lights.
- No badges, no readable plates, no brand marks, no text.
- No people in frame.

## Output shape
A 3:2 frame, low camera, three-quarter front angle, the car filling about a third of the width.

## Quality check
Cover the car: the frame should still read as night and as a street. If it only works because of the car, the lighting is doing nothing.
