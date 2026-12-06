---
schema: 1
id: video-product-spin-01
lang: en
translationOf: video-product-spin-01
title: "Product turntable loop, 360 degrees"
summary: "A clean 360 turntable clip of a product on a seamless set, lit evenly, looping without a jump so it can sit on a product page."
category: video
useCase: "product page, listing, ad"
tools: [veo]
dialect: any
variables:
  - name: product
    label: "What is rotating"
    example: "a matte black water bottle"
    required: true
  - name: speed
    label: "How fast it turns"
    example: "one full turn in six seconds"
    required: true

tags: ["product", "turntable", "loop", "studio"]
rank: 18
image: /examples/video-product-spin-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are directing a product turntable clip for an online store.

## Task
Rotate {{product}} through a full 360 degrees, {{speed}}, on a seamless set.

## Context
The clip loops silently under the buy button, so any jump or lighting change is visible on repeat.

## Rules
- Camera fixed, product rotates. No camera move.
- Even soft lighting from both sides; no hotspot travelling across the surface.
- Seamless background, no props, no reflections of the crew or rig.
- Loop point must be invisible: the last frame matches the first.
- No text, no logo overlay, no price.

## Output shape
A 1:1 vertical-safe clip, product centred, filling about two thirds of the frame.

## Quality check
Play it twice in a row: if you can spot the loop point, the start and end angles do not match.
