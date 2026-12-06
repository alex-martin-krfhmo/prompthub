---
schema: 1
id: code-review-security-02
lang: en
translationOf: code-review-security-02
title: "Security review of a payment function"
summary: "A review prompt that pulls out security risks in a payment path, ranked by severity, each with a concrete fix and the line it applies to."
category: code
useCase: "code review, payments, pre-release"
tools: [chatgpt]
dialect: any
variables:
  - name: code
    label: "The function to review"
    example: "(paste the function)"
    required: true
  - name: language
    label: "The language and framework"
    example: "Node.js with Express"
    required: true

tags: ["security", "code-review", "payments", "risks"]
rank: 4
image: /examples/code-review-security-02.jpg
tested: false
updated: 2026-12-06
---

## Role
You are a security reviewer looking at code that moves money.

## Task
Review the {{language}} function below and list its security risks.

## Context
This code is about to be released. A missed risk costs money and trust.

## Rules
- Rank findings by severity: critical, high, medium, low.
- For each finding: the risk in one line, the exact line or block, and a concrete fix.
- Check specifically: input validation, authentication and authorisation, amount and currency handling, idempotency, error leakage, logging of sensitive data.
- Do not invent risks you cannot point at in the code.
- Say explicitly what you checked and found clean.

## Output shape
A table of findings, then a short "checked and clean" list.

## Quality check
For every critical finding, ask whether an attacker could reach that line from a public endpoint. If not reachable, downgrade it and say why.

Code:
{{code}}
