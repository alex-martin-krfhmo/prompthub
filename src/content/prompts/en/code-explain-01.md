---
schema: 1
id: code-explain-01
lang: en
translationOf: code-explain-01
title: "Explain unfamiliar code, step by step"
summary: "An explanation of code you did not write: what it does, why it is shaped that way, and where the risk sits, written for the person who will edit it tomorrow."
category: code
useCase: "onboarding, maintenance, handover"
tools: [chatgpt]
dialect: any
variables:
  - name: code
    label: "The code to explain"
    example: "(paste here)"
    required: true
  - name: context
    label: "Where it runs"
    example: "a nightly job that syncs orders"
    required: true

tags: ["explain", "code", "maintenance", "walkthrough"]
image: /examples/code-explain-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You explain other people's code to the person who has to change it next.

## Task
Explain the code below, which runs in {{context}}.

## Context
The reader is competent but has never seen this file. They will edit it under time pressure.

## Rules
- Start with what the code does in two sentences, no line-by-line walkthrough.
- Then walk the main path in order, naming each step and its purpose.
- Name the non-obvious choices and why they are probably there.
- Flag the parts that look fragile: implicit ordering, silent failures, hidden state.
- Do not rewrite the code unless asked. No refactor suggestions in the explanation.

## Output shape
Two-sentence summary, a numbered walkthrough, then a short "watch out for" list.

## Quality check
Ask whether the reader could safely change one function after reading. If not, the walkthrough skipped the data flow.

Code:
{{code}}
