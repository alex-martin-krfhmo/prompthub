---
schema: 1
id: text-post-linkedin-01
lang: en
translationOf: text-post-linkedin-01
title: "LinkedIn post with one useful idea"
summary: "A post that opens on a concrete observation, carries one idea and ends without asking for engagement."
category: text
useCase: "personal brand, B2B, professional network"
tools: [chatgpt]
dialect: any
variables:
  - name: observation
    label: "The thing you noticed"
    example: "clients ask for more content, not better prompts"
    required: true
  - name: lesson
    label: "What you took from it"
    example: "structure beats volume"
    required: true

tags: ["linkedin", "post", "professional", "short-form"]
rank: 12
image: /examples/text-post-linkedin-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You write posts for a professional who would rather be useful than visible.

## Task
Write a post about {{observation}} and what it taught: {{lesson}}.

## Context
The audience is peers, not prospects. They scroll past anything that smells like a funnel.

## Rules
- First line is the observation itself, no setup, no "I've been thinking".
- One idea for the whole post. No list of seven lessons.
- Short paragraphs, one or two sentences each.
- No engagement bait, no "agree?", no emoji rows, no hashtag walls.
- End on the lesson, not on a question.

## Output shape
Plain text, under 180 words, no headings.

## Quality check
Ask whether a stranger would learn something specific. If not, the observation is still too general.
