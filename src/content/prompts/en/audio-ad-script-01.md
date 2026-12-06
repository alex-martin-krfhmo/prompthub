---
schema: 1
id: audio-ad-script-01
lang: en
translationOf: audio-ad-script-01
title: "Fifteen second audio ad with one call to action"
summary: "A short audio ad that names one problem, one product, one action, and ends on a single instruction the listener can follow while walking."
category: audio
useCase: "audio ads, podcast spots"
tools: [elevenlabs]
dialect: any
variables:
  - name: product
    label: "What is being advertised"
    example: "a prompt library for Arabic creators"
    required: true
  - name: action
    label: "The one thing to do"
    example: "open the site and copy a prompt"
    required: true

tags: ["ad", "audio", "script", "cta"]
image: /examples/audio-ad-script-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You write audio ads that work with the sound off the screen, in a car or on a walk.

## Task
Write a 15 second ad for {{product}} that ends with {{action}}.

## Context
The listener hears it once and cannot rewind, so one idea is the maximum.

## Rules
- Structure: problem in one line, product in one line, action in one line.
- About 40 words total. No lists, no features beyond the one that matters.
- Say the action as an instruction a person can do immediately, not "visit our website".
- No superlatives, no "revolutionary", no numbers you cannot support.
- Plain spoken language, contractions allowed.

## Output shape
The script with line breaks per beat, and the word count.

## Quality check
Read it once at speed: if you cannot repeat the action afterwards, the middle line was too long.

Product: {{product}}
