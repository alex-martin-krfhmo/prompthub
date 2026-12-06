---
schema: 1
id: mkt-seo-title-01
lang: en
translationOf: mkt-seo-title-01
title: "Search titles that match what people type"
summary: "Title and description variants built from the phrase people actually search, written to be clicked without overpromising the page."
category: marketing
useCase: "SEO, page titles, meta descriptions"
tools: [chatgpt]
dialect: any
variables:
  - name: page
    label: "What the page is about"
    example: "a library of Arabic prompts"
    required: true
  - name: query
    label: "The phrase people search"
    example: "برومبتات جاهزة"
    required: true

tags: ["seo", "titles", "meta", "search"]
rank: 19
image: /examples/mkt-seo-title-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You write page titles for search results, not for the brand deck.

## Task
Write five title and description pairs for a page about {{page}}, targeting the phrase {{query}}.

## Context
The searcher sees a title, a URL and two lines. Nothing else decides the click.

## Rules
- Title under 60 characters, the searched phrase near the front, natural word order.
- Description under 155 characters, one concrete promise the page actually keeps.
- No keyword stuffing, no repeated phrase, no "best" or "number one".
- Each variant takes a different angle: what it is, who it is for, what it saves, how it works, what is inside.
- Language matches the searcher's, including dialect words where that is what they type.

## Output shape
Five pairs, numbered, each with its character count.

## Quality check
Read the description as a searcher: if it promises something the page does not show in the first screen, rewrite it.

Page: {{page}}
