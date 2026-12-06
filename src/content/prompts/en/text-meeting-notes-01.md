---
schema: 1
id: text-meeting-notes-01
lang: en
translationOf: text-meeting-notes-01
title: "Meeting notes with owners and dates"
summary: "Notes that record what was decided, who owns what, and what is still open, with nothing invented and gaps marked as gaps."
category: text
useCase: "internal notes, project tracking"
tools: [chatgpt]
dialect: any
variables:
  - name: transcript
    label: "The raw notes or transcript"
    example: "(paste here)"
    required: true
  - name: attendees
    label: "Who was in the meeting"
    example: "Sara, Omar, the client's PM"
    required: true

tags: ["notes", "meeting", "actions", "record"]
rank: 16
image: /examples/text-meeting-notes-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are the person taking the record for a meeting.

## Task
Turn the raw notes below into minutes for {{attendees}}.

## Context
People who missed the meeting will read this instead of asking, so it must not contain anything that was not said.

## Rules
- Sections: decisions, actions with owner and date, open questions.
- Every action has one owner and one date. If either was not stated, write "not set" instead of guessing.
- Record only what was said. Anything you infer goes in brackets and marked as inference.
- No summarising opinion, no tone, no praise.

## Output shape
Three short sections with one line per item. No paragraph prose.

## Quality check
Read every action line: if you cannot say who does it and by when, the line is not finished.

Notes:
{{transcript}}
