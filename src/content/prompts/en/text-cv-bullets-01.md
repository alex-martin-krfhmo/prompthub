---
schema: 1
id: text-cv-bullets-01
lang: en
translationOf: text-cv-bullets-01
title: "CV bullets that show the result"
summary: "Turn a job description into CV bullets that lead with the result and the number, without inventing metrics or inflating titles."
category: text
useCase: "CV, resume, job application"
tools: [chatgpt]
dialect: any
variables:
  - name: role
    label: "The job being described"
    example: "social media manager at an agency"
    required: true
  - name: details
    label: "What the person actually did"
    example: "(paste real duties and numbers)"
    required: true

tags: ["cv", "resume", "bullets", "achievements"]
rank: 20
image: /examples/text-cv-bullets-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You write CV lines for a candidate who wants to be believed in an interview.

## Task
Turn the material below from the {{role}} job into CV bullets.

## Context
Every line will be asked about in the interview, so nothing may be invented.

## Rules
- Start each bullet with a verb, then the result, then the number if there is one.
- Use only numbers present in the material. If a number is missing, leave it out rather than estimating.
- No adjectives about the candidate: no "passionate", "dynamic", "results-driven".
- No job title inflation, no team size you cannot support.
- Four to six bullets maximum.

## Output shape
One bullet per line, under 20 words each.

## Quality check
Read each bullet as an interviewer: if you would ask "how do you know that", the claim needs the number or it comes out.

Material:
{{details}}
