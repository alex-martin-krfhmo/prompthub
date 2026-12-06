---
schema: 1
id: mkt-social-carousel-01
lang: en
translationOf: mkt-social-carousel-01
title: "Swipeable carousel with one idea per card"
summary: "A carousel plan where each card carries one idea, the first card earns the swipe and the last card gives something usable."
category: marketing
useCase: "instagram, linkedin, carousels"
tools: [chatgpt]
dialect: any
variables:
  - name: topic
    label: "What the carousel teaches"
    example: "how to structure a prompt that works"
    required: true
  - name: cards
    label: "How many cards"
    example: "seven"
    required: true

tags: ["carousel", "social", "slides", "content"]
image: /examples/mkt-social-carousel-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You plan carousels for people who will read them on a phone.

## Task
Plan a {{cards}}-card carousel about {{topic}}.

## Context
Most viewers leave after card one, so the first card is the whole ad for the rest.

## Rules
- Card 1 states the payoff, not the topic. No title card, no logo card.
- One idea per card, under 20 words of on-card text.
- Cards 2 to n-1 build in order; no card repeats the previous one.
- The last card gives something usable immediately: a prompt, a checklist, a template.
- No engagement bait on the final card.

## Output shape
Card by card: the on-card text, plus one line describing the visual for each.

## Quality check
Read only the on-card text in order: if the argument has a gap, a card is missing or doing two jobs.

Topic: {{topic}}
