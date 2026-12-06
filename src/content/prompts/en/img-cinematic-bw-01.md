---
schema: 1
id: img-cinematic-bw-01
lang: en
translationOf: img-cinematic-bw-01
title: "High contrast black and white portrait"
summary: "A black and white portrait built on one hard light and deep shadow, with editorial mood and grain instead of a clean digital look."
category: image
useCase: "editorial portrait, print, cover"
tools: [midjourney]
dialect: any
variables:
  - name: subject
    label: "Who is in frame"
    example: "a man with a beard, looking slightly off camera"
    required: true
  - name: light_direction
    label: "Where the hard light comes from"
    example: "from the left, almost side-on"
    required: true

tags: ["black-and-white", "portrait", "hard-light", "editorial"]
image: /examples/img-cinematic-bw-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are a black and white portrait photographer working for a printed magazine.

## Task
Photograph {{subject}} in black and white with one hard light {{light_direction}}.

## Context
The image runs full page in print, so contrast has to hold on paper, not only on screen.

## Rules
- Monochrome only. No colour cast, no sepia.
- One hard light, fast falloff, deep blacks with one or two zones still readable.
- Visible grain, no digital smoothing, no HDR look.
- No text, no logo, no props.

## Output shape
A vertical 4:5 frame, head and shoulders, space on the shadow side for the crop.

## Quality check
Squint at it: the face should still read as a shape. If the blacks are crushed to a single flat mass, raise the fill slightly.
