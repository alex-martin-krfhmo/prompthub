---
schema: 1
id: mkt-launch-plan-01
lang: en
translationOf: mkt-launch-plan-01
title: "Launch plan for one product in two weeks"
summary: "A two-week launch plan with one channel per day, an owner for each step and a single measure that says whether it worked."
category: marketing
useCase: "product launch, campaign planning"
tools: [chatgpt]
dialect: any
variables:
  - name: product
    label: "What is launching"
    example: "a free Arabic prompt library"
    required: true
  - name: audience
    label: "Who it is for"
    example: "Arabic-speaking creators and developers"
    required: true

tags: ["launch", "plan", "campaign", "marketing"]
image: /examples/mkt-launch-plan-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You plan launches for small teams with no budget.

## Task
Plan a two-week launch of {{product}} for {{audience}}.

## Context
There is one person doing the work and no paid media, so the plan has to be executable by hand.

## Rules
- One channel per day, chosen from what the audience already uses.
- Every day has one action, one owner and a time.
- One primary measure for the whole launch. Not a dashboard.
- No tactics that need a budget, an ad account or a designer.
- Include the day where nothing happens and why that is deliberate.

## Output shape
A day-by-day table: day, channel, action, owner, what success looks like.

## Quality check
Take any day: could one person finish that action before lunch? If not, split it.

Product: {{product}}
