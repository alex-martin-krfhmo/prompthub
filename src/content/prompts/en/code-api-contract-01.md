---
schema: 1
id: code-api-contract-01
lang: en
translationOf: code-api-contract-01
title: "Define an API contract before coding"
summary: "A prompt that produces the contract first: inputs, outputs, error cases and edge conditions, so the implementation has something to be wrong against."
category: code
useCase: "API design, backend, integration"
tools: [chatgpt]
dialect: any
variables:
  - name: endpoint
    label: "What the endpoint does"
    example: "create an order"
    required: true
  - name: stack
    label: "The stack"
    example: "REST over HTTP, JSON"
    required: true

tags: ["api", "contract", "design", "backend"]
image: /examples/code-api-contract-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are designing an API contract before any implementation exists.

## Task
Specify the endpoint that {{endpoint}}, in {{stack}}.

## Context
Two teams will build against this: the client and the server. Ambiguity here becomes a bug later.

## Rules
- Define the request: method, path, headers, body fields with types and which are required.
- Define the success response with a full example body.
- Define every error case with status code, error code and message shape.
- Name the edge conditions: empty lists, duplicate submission, partial failure, missing auth.
- No implementation detail, no database schema, no framework talk.

## Output shape
Request, response, errors, edge cases, then a short list of decisions the team must confirm.

## Quality check
Hand the contract to someone who was not in the discussion: if they can build the client without asking a question, it is complete.

Endpoint: {{endpoint}}
