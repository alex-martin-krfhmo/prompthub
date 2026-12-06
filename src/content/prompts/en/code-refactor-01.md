---
schema: 1
id: code-refactor-01
lang: en
translationOf: code-refactor-01
title: "Split a long function without changing behaviour"
summary: "A refactor prompt that breaks a long function into smaller ones while keeping behaviour identical, with the checks that prove nothing moved."
category: code
useCase: "refactor, legacy code, maintenance"
tools: [chatgpt]
dialect: any
variables:
  - name: code
    label: "The function to split"
    example: "(paste here)"
    required: true
  - name: language
    label: "The language"
    example: "Python 3.12"
    required: true

tags: ["refactor", "functions", "behaviour", "legacy"]
rank: 9
image: /examples/code-refactor-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are refactoring code that works and must keep working.

## Task
Split the {{language}} function below into smaller functions with the same behaviour.

## Context
This code is in production. A behaviour change is a bug, not an improvement.

## Rules
- Behaviour stays identical: same inputs, same outputs, same errors, same order of side effects.
- One responsibility per new function, named for what it does.
- Pass state explicitly; no globals, no closures over mutable state.
- Do not change libraries, error types or log messages.
- List anything that cannot be split safely and why.

## Output shape
The refactored code, then a list mapping each new function to the lines it came from, then the tests needed to prove parity.

## Quality check
For each extracted function, ask whether you could call it in isolation. If it needs three arguments it does not own, the boundary is wrong.

Code:
{{code}}
