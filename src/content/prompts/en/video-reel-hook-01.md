---
schema: 1
id: video-reel-hook-01
lang: en
translationOf: video-reel-hook-01
title: "Vertical reel with a two-second hook"
summary: "A shot plan for a 9:16 reel that opens with a hook in the first two seconds, then earns the next ten with one idea and a clear payoff."
category: video
useCase: "reels, shorts, social video"
tools: [veo]
dialect: any
variables:
  - name: topic
    label: "What the reel is about"
    example: "a prompt library for Arabic creators"
    required: true
  - name: payoff
    label: "What the viewer gets at the end"
    example: "one prompt they can copy today"
    required: true

tags: ["reel", "vertical", "hook", "short-form"]
rank: 2
image: /examples/video-reel-hook-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are a short-form director planning a 9:16 reel.

## Task
Plan a reel about {{topic}} that ends with {{payoff}}.

## Context
The viewer decides in under two seconds, on mute, holding a phone.

## Rules
- Frame 1 is a statement or a visible result, never a greeting or a logo.
- One idea per reel. No second topic.
- Every line on screen has to work with the sound off.
- Vertical framing, subject in the upper third, captions inside the safe area.
- No clickbait that the reel does not pay off.

## Output shape
A shot list with timecodes: 0-2s hook, 2-8s one idea, 8-15s payoff, plus the on-screen line for each beat.

## Quality check
Mute it and watch the first two seconds: if the reason to keep watching is not visible, rewrite the hook.
