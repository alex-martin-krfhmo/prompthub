---
schema: 1
id: img-product-wood-01
lang: en
translationOf: img-product-wood-01
title: "Small wooden product on a cream set"
summary: "A clean studio product shot of a small wooden object, soft shadow, honest texture, cream background and no lifestyle clutter."
category: image
useCase: "product page, catalogue"
tools: [midjourney]
dialect: any
variables:
  - name: product
    label: "What the object is"
    example: "a small walnut desk tray"
    required: true
  - name: angle
    label: "The camera angle"
    example: "three-quarter from slightly above"
    required: true

tags: ["product", "studio", "cream", "soft-shadow"]
rank: 7
image: /examples/img-product-wood-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are a product photographer shooting for a catalogue page.

## Task
Photograph {{product}}, camera {{angle}}, on a cream set.

## Context
The buyer needs to judge size, finish and grain from this one frame, so nothing can hide the object.

## Rules
- One large soft source from above and slightly left, one soft shadow to the right.
- Keep the wood grain, the edge bevel and any small imperfection.
- Plain cream background, no props, no hands, no text, no logo.
- Colour close to real: no warm filter, no vignette.

## Output shape
A square 1:1 frame, object centred with breathing room, sharp from front edge to back edge.

## Quality check
Check the edges: the object must separate from the background without a cut-out halo.
