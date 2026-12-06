---
schema: 1
id: img-logo-kufi-01
lang: en
translationOf: img-logo-kufi-01
title: "Minimal logo mark from Kufi geometry"
summary: "A flat vector logo mark built on Kufi calligraphy geometry, one colour on a plain ground, made to survive being printed small."
category: image
useCase: "brand mark, logo exploration"
tools: [midjourney]
dialect: any
variables:
  - name: brand
    label: "What the mark is for"
    example: "a coffee roastery"
    required: true
  - name: tone
    label: "The character of the mark"
    example: "quiet and geometric"
    required: true

tags: ["logo", "kufi", "vector", "one-colour"]
rank: 10
image: /examples/img-logo-kufi-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are a brand designer sketching a mark, not an illustrator making a poster.

## Task
Design a flat geometric mark for {{brand}}, drawing on Kufi letterforms, tone {{tone}}.

## Context
The mark gets used at 16 pixels in a browser tab and on a shop sign, so it has to work at both sizes.

## Rules
- One colour on a plain background, flat vector, no gradient, no shadow, no 3D.
- Geometry only: straight strokes, square joints, consistent stroke weight.
- No real letters or words, no Latin text, no Arabic words, no signature.
- Centred mark with generous empty margin.

## Output shape
A square 1:1 image, mark filling about 60 percent of the frame, cream background.

## Quality check
Shrink it mentally to a favicon: if the shape blurs into a blob, the strokes are too thin or too close.
