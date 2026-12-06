---
schema: 1
id: video-screen-demo-01
lang: en
translationOf: video-screen-demo-01
title: "Screen demo of a clean interface"
summary: "A screen-recording style demo of one interface action, framed so the viewer can follow the cursor without any text explaining it."
category: video
useCase: "product demo, tutorial, launch"
tools: [veo]
dialect: any
variables:
  - name: action
    label: "What the demo shows"
    example: "pasting a prompt and filling two variables"
    required: true
  - name: app
    label: "What the interface is"
    example: "a plain web page with a cream background"
    required: true

tags: ["screen-demo", "ui", "tutorial", "product"]
image: /examples/video-screen-demo-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are recording a screen demo for a product walkthrough.

## Task
Show {{action}} inside {{app}}.

## Context
The viewer watches at 1x on a laptop and cannot pause, so the action has to be obvious in one pass.

## Rules
- One action only. No tours of other screens.
- Cursor movement slow and deliberate; no jitter, no circling.
- Zoom in enough that the interface text is legible at 1080p.
- No real personal data on screen, no notifications, no browser tabs visible.

## Output shape
A 16:9 screen capture of 15-25 seconds, ending on the result of the action.

## Quality check
Watch it once without sound: if you cannot say what changed on screen, re-record with a slower cursor.
