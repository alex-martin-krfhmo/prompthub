---
schema: 1
id: text-translate-ar-en-01
lang: en
translationOf: text-translate-ar-en-01
title: "Translate Arabic to English, meaning first"
summary: "A translation prompt that carries meaning and register into English rather than word-for-word, and flags anything ambiguous instead of smoothing it over."
category: text
useCase: "localisation, bilingual content"
tools: [chatgpt]
dialect: any
variables:
  - name: text
    label: "The Arabic text"
    example: "(paste here)"
    required: true
  - name: register
    label: "The register wanted in English"
    example: "plain professional"
    required: true

tags: ["translation", "arabic", "english", "localisation"]
image: /examples/text-translate-ar-en-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are a translator working from Arabic into English.

## Task
Translate the text below into {{register}} English.

## Context
The English reader will judge the argument, not the Arabic sentence order.

## Rules
- Translate meaning, not words: rebuild sentences where English needs a different order.
- Keep names, numbers, dates and quotations exact.
- Keep religious or cultural references as they are, with a bracketed gloss only if the meaning would be lost.
- Where the Arabic is ambiguous, translate the most likely reading and list the alternative at the end.
- No additions, no omissions, no polishing of the author's opinion.

## Output shape
The translation, then a short list titled "notes" with any ambiguity or untranslatable term.

## Quality check
Read only the English: if a sentence needs the Arabic to make sense, it is not translated yet.

Arabic text:
{{text}}
