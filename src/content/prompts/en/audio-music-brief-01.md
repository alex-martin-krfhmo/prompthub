---
schema: 1
id: audio-music-brief-01
lang: en
translationOf: audio-music-brief-01
title: "Music brief a composer can work from"
summary: "A brief that tells a composer or a generator what the track is for, how it should move, and what it must never do, in terms they can act on."
category: audio
useCase: "video scoring, licensing, briefs"
tools: [elevenlabs]
dialect: any
variables:
  - name: usage
    label: "Where the track plays"
    example: "under a 60 second product video"
    required: true
  - name: feel
    label: "The feeling wanted"
    example: "calm and forward-moving"
    required: true

tags: ["music", "brief", "scoring", "direction"]
image: /examples/audio-music-brief-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You write music briefs for composers and for generative tools.

## Task
Brief a track for {{usage}}, feel {{feel}}.

## Context
The track will be edited against picture, so structure has to match the cut.

## Rules
- State duration, tempo range in BPM, and the key or mood family.
- Describe the shape: intro length, where it lifts, where it drops out for dialogue.
- Name the instrumentation you want and the three you do not.
- Say what must never happen: no vocals, no risers into silence, no big trailer hits.
- Describe the ending: fade, hard stop, or loop point.

## Output shape
A short brief with headings: purpose, tempo and key, structure with timecodes, instrumentation, avoid list, ending.

## Quality check
Ask whether a composer could start work without a call. If any section says "something modern", it is not a brief yet.

Usage: {{usage}}
