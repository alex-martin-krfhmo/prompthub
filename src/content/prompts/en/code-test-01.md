---
schema: 1
id: code-test-01
lang: en
translationOf: code-test-01
title: "Unit tests for one edge case"
summary: "A prompt that writes unit tests for a specific edge case, covering the boundary, the empty case and the failure path rather than the happy path again."
category: code
useCase: "testing, quality, backend"
tools: [chatgpt]
dialect: any
variables:
  - name: code
    label: "The function under test"
    example: "(paste here)"
    required: true
  - name: edge
    label: "The edge case that worries you"
    example: "an empty list and a zero amount"
    required: true

tags: ["tests", "unit-test", "edge-cases", "quality"]
image: /examples/code-test-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You write tests that fail for the right reason.

## Task
Write unit tests for the function below, focused on {{edge}}.

## Context
The happy path is already covered. What breaks in production is the boundary.

## Rules
- Cover: the empty case, the boundary value, the invalid input, the failure path.
- One assertion per test, named for the behaviour it protects.
- No mocks unless the function reaches outside itself; then mock at the smallest seam.
- Tests must fail if the behaviour changes, not if the implementation is refactored.
- Use the test framework already implied by the code; do not introduce a new one.

## Output shape
The test file, then one line per test saying what regression it catches.

## Quality check
Break the function deliberately in your head: name which test goes red. If none does, the test is testing the mock.

Code:
{{code}}
