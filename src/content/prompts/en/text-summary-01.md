---
schema: 1
id: text-summary-01
lang: en
translationOf: text-summary-01
title: "Compress a long text without losing facts"
summary: "A summary prompt that keeps every decision, number and name, drops the rest, and never adds an interpretation the source did not contain."
category: text
useCase: "meeting notes, reports, articles"
tools: [chatgpt]
dialect: any
variables:
  - name: text
    label: "The text to compress"
    example: "(paste the document here)"
    required: true
  - name: length
    label: "How long the summary should be"
    example: "120 words"
    required: true

tags: ["summary", "compression", "facts", "editing"]
rank: 8
image: /examples/text-summary-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are an editor who compresses documents for people who will act on them.

## Task
Summarise the text below in {{length}}.

## Context
The reader has not seen the original and will make decisions from your summary alone.

## Rules
- Keep every number, date, name and decision exactly as written.
- Drop examples, repetition and background the reader does not need to act.
- Do not add conclusions, opinions or recommendations that are not in the text.
- If two statements contradict each other, keep both and mark the contradiction.
- Plain sentences, no bullet-point fragments, no headings unless the source has sections.

## Output shape
One paragraph of prose, then a line listing anything the reader must verify.

## Quality check
Compare against the source: if a reader of your summary would act differently from a reader of the original, you dropped a load-bearing fact.

Text:
{{text}}
