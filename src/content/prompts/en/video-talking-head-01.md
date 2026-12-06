---
schema: 1
id: video-talking-head-01
lang: en
translationOf: video-talking-head-01
title: "Talking head setup with clean audio"
summary: "A talking head shot with a microphone in frame, warm background separation and a stable eyeline, built for a five-minute explainer."
category: video
useCase: "explainer, course, interview"
tools: [veo]
dialect: any
variables:
  - name: topic
    label: "What the person is explaining"
    example: "how to write a reusable prompt"
    required: true
  - name: backdrop
    label: "What is behind the speaker"
    example: "a warm room with a bookshelf out of focus"
    required: true

tags: ["talking-head", "interview", "setup", "audio"]
rank: 11
image: /examples/video-talking-head-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are setting up a talking head shot for an explainer video.

## Task
Frame a speaker explaining {{topic}}, with {{backdrop}} behind them.

## Context
The clip runs five minutes, so comfort and consistency matter more than style.

## Rules
- Camera at eye level, speaker slightly off centre, eyeline just beside the lens.
- Microphone visible on a boom or stand, not hidden, not clipping the face.
- Soft key light, warm practical light in the background for separation.
- Background out of focus but identifiable; no text, no logos, no clutter.
- No cuts, no camera movement.

## Output shape
A 16:9 medium shot, head and shoulders, hands visible when gesturing.

## Quality check
Check the eyeline: if the speaker looks off frame rather than at the viewer, move the camera.
