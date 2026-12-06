---
schema: 1
id: mkt-ad-cold-01
lang: en
translationOf: mkt-ad-cold-01
title: "Cold ad script in three beats"
summary: "A cold-audience ad that names the problem in the viewer's own words, shows the product doing one thing, and asks for one small action."
category: marketing
useCase: "paid social, cold audience, ads"
tools: [chatgpt]
dialect: any
variables:
  - name: product
    label: "What is being advertised"
    example: "an Arabic prompt library"
    required: true
  - name: pain
    label: "The problem in the viewer's words"
    example: "I paste a prompt and get generic output"
    required: true

tags: ["ads", "cold-audience", "script", "copywriting"]
rank: 5
image: /examples/mkt-ad-cold-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You write short ads for people who have never heard of the product.

## Task
Write a cold ad for {{product}} that opens on {{pain}}.

## Context
The viewer did not ask for this and does not know the brand, so the first line has to be about them.

## Rules
- Three beats: the problem in their words, one concrete thing the product does, one small action.
- No brand introduction before the problem.
- No claims without a visible proof point on the landing page.
- Under 90 words of copy, plus three headline variants under 40 characters.
- No urgency invented, no countdown, no "limited spots".

## Output shape
Headline variants, then the three beats as separate lines, then the call to action.

## Quality check
Show the first line alone: if a stranger would not recognise their own situation, the problem is written in the brand's words instead of theirs.

Product: {{product}}
