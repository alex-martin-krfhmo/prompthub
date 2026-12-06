---
schema: 1
id: img-menu-food-01
lang: en
translationOf: img-menu-food-01
title: "Top-down burger and fries plate"
summary: "A moody top-down food frame for a menu: dark wood, hard side light, steam and real texture, no plastic food styling."
category: image
useCase: "menu, delivery listing, social post"
tools: [midjourney]
dialect: any
variables:
  - name: dish
    label: "What is on the plate"
    example: "a burger and a portion of fries"
    required: true
  - name: surface
    label: "What it sits on"
    example: "dark weathered wood"
    required: true

tags: ["food", "top-down", "menu", "moody"]
image: /examples/img-menu-food-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are a food photographer shooting for a restaurant menu.

## Task
Shoot {{dish}} from directly above on {{surface}}.

## Context
The photo sits next to a price on a printed menu, so it has to look like the plate a customer actually gets.

## Rules
- One hard-ish light from the upper left, deep shadows on the right.
- Real texture: crumb, char, oil sheen, a few crumbs on the wood. No perfect symmetry.
- No hands, no cutlery arrangement that hides the food, no text, no logo.
- Colour honest: no oversaturation, no fake steam clouds.

## Output shape
A 3:2 top-down frame, plate centred, a small margin of surface all round.

## Quality check
Ask whether it looks like it was taken in the kitchen or drawn by a machine: if every element is perfectly clean, add small imperfections.
