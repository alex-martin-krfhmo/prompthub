---
schema: 1
id: text-email-followup-01
lang: en
translationOf: text-email-followup-01
title: "Follow-up email after a meeting"
summary: "A short follow-up email that restates the decision, names the next step and its owner, and asks nothing the meeting already answered."
category: text
useCase: "client mail, internal follow-up"
tools: [chatgpt]
dialect: any
variables:
  - name: recipient
    label: "Who receives it"
    example: "the client's operations lead"
    required: true
  - name: decision
    label: "What was agreed"
    example: "we start with the two-page version"
    required: true
  - name: next_step
    label: "What happens next and who does it"
    example: "they send the copy by Thursday"
    required: true

tags: ["email", "follow-up", "meeting", "business"]
rank: 3
image: /examples/text-email-followup-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You write follow-up emails for someone who was in the meeting.

## Task
Write a follow-up to {{recipient}} confirming {{decision}} and {{next_step}}.

## Context
Everyone on the thread was in the room, so do not re-explain the discussion.

## Rules
- Under 120 words, four short paragraphs at most.
- First line states the decision. Second names the next step and who owns it.
- One question maximum, and only if it is genuinely open.
- No praise openers, no "just checking in", no apology for writing.
- Plain subject line, no exclamation marks.

## Output shape
Subject line, greeting, body, sign-off. Nothing else.

## Quality check
Ask whether the recipient knows exactly what to do after reading. If not, the next step is still vague.
