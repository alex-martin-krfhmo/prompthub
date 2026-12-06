---
schema: 1
id: img-thumbnail-youtube-01
lang: en
translationOf: img-thumbnail-youtube-01
title: "Bold thumbnail portrait with clean space"
summary: "A thumbnail frame built around one expressive face, high contrast and saturated warm colour, with clear empty space left for a title added later."
category: image
useCase: "thumbnail, video cover"
tools: [midjourney]
dialect: any
variables:
  - name: subject
    label: "Who is in the thumbnail"
    example: "a young man reacting with surprise"
    required: true
  - name: space_side
    label: "Which side stays empty for the title"
    example: "the right side"
    required: true

tags: ["thumbnail", "high-contrast", "portrait", "youtube"]
rank: 13
image: /examples/img-thumbnail-youtube-01.jpg
tested: false
updated: 2026-12-06
---

## Role
You are designing a video thumbnail frame that will get a title added on top later.

## Task
Shoot {{subject}} with {{space_side}} kept clear.

## Context
The thumbnail is seen at 210 pixels wide on a phone, so one face and one idea beat detail.

## Rules
- One subject, cropped close, expression readable at small size.
- High contrast, saturated warm light, simple background that separates the subject.
- Keep the empty side genuinely empty: no shapes, no text, no props.
- No text or letters in the image itself, no logos, no borders.

## Output shape
A 16:9 frame, subject filling the left two-thirds, head fully inside the crop.

## Quality check
Shrink it to 210 pixels wide: if the expression is lost, crop tighter.
