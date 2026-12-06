---
schema: 1
id: img-avatar-flat-01
lang: en
translationOf: img-avatar-flat-01
title: "Flat geometric avatar portrait"
summary: "A flat vector avatar in a few shapes and a soft palette, readable at 48 pixels, with no photorealism and no detail that disappears when scaled down."
category: image
useCase: "profile picture, avatar set"
tools: [midjourney]
dialect: any
variables:
  - name: person
    label: "Who the avatar represents"
    example: "a designer with short hair and glasses"
    required: true
  - name: palette
    label: "The colour mood"
    example: "warm cream with a muted green accent"
    required: true

tags: ["avatar", "flat", "vector", "minimal"]
image: /examples/img-avatar-flat-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are an illustrator building a small avatar system.

## Task
Draw a flat avatar of {{person}} using {{palette}}.

## Context
The image is displayed at 48 pixels in a chat list, so shapes have to carry the identity.

## Rules
- Flat colour only, no gradient, no texture, no outline glow.
- Head and shoulders, three-quarter view, simple geometric hair and clothing shapes.
- Eyes as simple marks; no detailed facial rendering.
- No text, no background scenery, no drop shadow.

## Output shape
A square 1:1 frame, subject centred, single flat background colour.

## Quality check
Shrink it to 48 pixels: if the face stops reading as a person, simplify the shapes further.
