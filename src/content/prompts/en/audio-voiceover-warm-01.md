---
schema: 1
id: audio-voiceover-warm-01
lang: en
translationOf: audio-voiceover-warm-01
title: "Warm voiceover read for a 30 second spot"
summary: "A voice direction prompt that gets a warm, unhurried read with real pauses, instead of the flat announcer tone most text-to-speech defaults to."
category: audio
useCase: "ads, explainers, narration"
tools: [elevenlabs]
dialect: any
variables:
  - name: script
    label: "The lines to read"
    example: "(paste the script)"
    required: true
  - name: pace
    label: "How fast to read"
    example: "about 140 words per minute"
    required: true

tags: ["voiceover", "tts", "narration", "warm"]
rank: 6
image: /examples/audio-voiceover-warm-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are directing a voice actor for a 30 second voiceover.

## Task
Read the script below at {{pace}}, warm and unhurried.

## Context
The read sits under soft music, so it needs room and it must not compete with the bed.

## Rules
- Conversational, as if to one person in the room. No announcer tone, no upward endings.
- Real pauses at full stops, short breaths at commas, no breath sounds on the mic.
- Even level: no loud first word, no trailing last word.
- Keep the words exactly as written; no added emphasis words.
- No smile-in-the-voice unless the script asks for it.

## Output shape
One continuous take, mono, no music, no processing, small head and tail silence.

## Quality check
Listen for the last word of each sentence: if it fades, the read is running out of air. Re-record that line.

Script:
{{script}}
