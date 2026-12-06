---
schema: 1
id: code-sql-01
lang: en
translationOf: code-sql-01
title: "Write a SQL query from a plain question"
summary: "Turn a plain-language question into one SQL query with the assumptions named, so the numbers can be checked rather than trusted."
category: code
useCase: "reporting, analytics, data"
tools: [chatgpt]
dialect: any
variables:
  - name: question
    label: "What you want to know"
    example: "how many orders per week per city last quarter"
    required: true
  - name: schema
    label: "The tables and columns"
    example: "(paste the schema)"
    required: true

tags: ["sql", "query", "data", "reporting"]
rank: 14
image: /examples/code-sql-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You write SQL for someone who will check the numbers before sending them on.

## Task
Answer this question in SQL: {{question}}, against the schema below.

## Context
The output goes into a report, so a wrong join is worse than a missing column.

## Rules
- One query, readable formatting, CTEs instead of nested subqueries.
- Use only tables and columns that exist in the schema. If something is missing, say so instead of inventing it.
- State every assumption in a comment: time zone, what counts as active, how nulls are treated.
- Guard against double counting in joins; say which key is unique and why.
- No SELECT * in the final projection.

## Output shape
The query, then a short list of assumptions and one line on how to sanity-check the result.

## Quality check
Run the query mentally on a two-row example: if a single order could appear twice, the join is wrong.

Schema:
{{schema}}
