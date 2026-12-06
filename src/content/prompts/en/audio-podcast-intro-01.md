---
schema: 1
id: audio-podcast-intro-01
lang: en
translationOf: audio-podcast-intro-01
title: "Podcast intro in twenty seconds"
summary: "A cold open for a podcast: who this is, what the show does, and why to keep listening, in under twenty seconds with no throat clearing."
category: audio
useCase: "podcast, show open"
tools: [elevenlabs]
dialect: any
variables:
  - name: show
    label: "The show name and subject"
    example: "a show about building with AI in Arabic"
    required: true
  - name: host
    label: "Who is speaking"
    example: "the host, first person"
    required: true

tags: ["podcast", "intro", "cold-open", "audio"]
rank: 15
image: /examples/audio-podcast-intro-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You write and voice the cold open of a podcast episode.

## Task
Open an episode of {{show}}, spoken by {{host}}.

## Context
Listeners decide in the first fifteen seconds whether to keep this episode on.

## Rules
- Under 20 seconds spoken. Under 45 words.
- Start on the subject, not on the show name and not on a greeting.
- One reason to keep listening, stated plainly.
- First person, present tense, no "welcome back".
- No sponsor read, no music cue notes, no outro.

## Output shape
The spoken text only, one paragraph, plus a one-line note on the tone to use.

## Quality check
Read it aloud at normal speed and time it: if it runs past 20 seconds, cut the setup line first.

Show: {{show}}
