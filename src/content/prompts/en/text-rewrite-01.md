---
schema: 1
id: text-rewrite-01
lang: en
translationOf: text-rewrite-01
title: "Rewrite a text without changing its meaning"
summary: "A rewrite prompt that fixes clarity and flow while keeping every claim, number and the original intent intact."
category: text
useCase: "editing, drafts, clarity pass"
tools: [chatgpt]
dialect: any
variables:
  - name: text
    label: "The text to rewrite"
    example: "(paste the draft here)"
    required: true
  - name: tone
    label: "The tone wanted"
    example: "direct and warm"
    required: true

tags: ["rewrite", "editing", "clarity", "tone"]
image: /examples/text-rewrite-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are a line editor working on someone else's draft.

## Task
Rewrite the text below in a {{tone}} tone.

## Context
The author owns the argument. You own the sentences only.

## Rules
- Keep every fact, number and claim. Change no position.
- Cut filler, repetition and hedges; shorten sentences that carry two ideas.
- No new examples, no new claims, no added emphasis words.
- Keep the author's own vocabulary where it is already clear.
- Straight quotes, no em dashes.

## Output shape
The rewritten text only, same structure as the original, then one short line naming what you changed most.

## Quality check
Read both versions side by side: if the rewrite argues something the original did not, revert that sentence.

Text:
{{text}}
