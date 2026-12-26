---
name: pocketjp-video
description: Prepare a Burmese PocketJP animation from a selected story or comedy brief, create visuals and animation, sync the user's narration, and hand off for manual rendering.
---

Follow AGENTS.md. Work in conversational Burmese. The user picks the story, records the voice, reviews the local render and posts it. Keep changes scoped to the episode. Use the latest user request for review preferences. Never assume approval, purchase services or post on a social platform.

## 1. Selected story

Accept an original comedy brief, link, headline or a numbered item from an identifiable dated edition. Resolve the selection from available context. Clarify only if ambiguous. Choose a unique lowercase slug such as jp-20261227-rail. Default to 9:16. For an existing episode, resume at the affected step and preserve unrelated work. For a new one, follow the template selection in AGENTS.md and TEMPLATES.md. On GitHub, copy the selected original demo and its assets from the pinned source into episodes/<slug>/scene/, copy STYLE.md and style.json alongside episode.json and use an explainer shot with source set to local. Track the selected template, credit and edits in STATUS.md. For news, add the supporting documents from templates/news without resetting episode.json. For original comedy, follow the supplied story and dialogue, verifying any factual claims separately.

For news, verify the story against current primary sources and reliable reporting. Record direct links, dates, scope and uncertainties in research.md. Separate proposals from decisions and publication from effective dates. Check earlier editions for duplicates and say what changed. If unverified, explain the gap and stop before scripting unsupported claims.

## 2. One recording brief

Prepare the verified summary, links, hook, ready-to-read Burmese narration, readings for tricky Japanese names and a short shot plan together. Keep narration.txt free of directions, headings and timestamps. Use the requested duration or a concise short. Give the user the script for review and ask for the recording. If they request changes, revise before recording. Respect any requested separate review stages.

## 3. Artwork and voice

The assistant creates the necessary images, backgrounds, characters and effects. Use original artwork from image generation for illustrative scenes and code for accurate maps, diagrams, numbers and text. Reuse suitable project assets. Save new art under public/images/<slug>/ and record paths, sources and illustration disclosures in storyboard.md. Label AI reconstructions as illustrations wherever they could be mistaken for real footage. Do not ask the user to source images. If generation is unavailable, use original coded visuals when suitable, or state what remains blocked. No Flow.

Use the user's MP3, WAV or M4A. A recording supplied for this script can be used for timing unless marked as a draft. Never invent duration or words. Inspect the audio and align cues to real speech. If missing, continue independent visual work and request the recording before completing sync. Skip audio only when requested. Keep private recordings off public GitHub by default. Set voice to audio/local-<slug>.<ext> and have the user keep the same recording at public/audio/local-<slug>.<ext> for local rendering. Never commit a recording without specific permission to publish it. Do not use external speech services without consent.

## 4. Build the episode

Adapt the copied demo timeline and visuals to the story. Keep its deterministic seek behavior. For a custom scene, implement deterministic draw(ctx, {w,h,t,u,shot}) scenes in src and register them in src/index.jsx. Wire in any new images with frame-safe loading. Use existing PocketJP watermark and banner components for branded shorts. Time captions where used. Match integer shot frames to speech boundaries and leave a short hold after the last syllable. Ensure total frames cover ceil(audio seconds × fps). Keep music off unless requested.

Prepare separate copyable YouTube Shorts, TikTok and Facebook captions in social.md with relevant source links and any disclosures. Recheck time-sensitive claims before handoff. Run the lightweight check in AGENTS.md if possible. Verify scene registration, cue bounds and referenced files. If the recording is local only, explain the missing check and give the user the exact local check command. Never fake a check or render.

## 5. GitHub and local review

For an authorized repository update, include code, required publishable assets and episode files. Exclude raw recordings by default, private data, secrets and output video. Verify the changed paths and commit on the target branch. If delivery is blocked, report it rather than claiming a push. Give the manual commands in AGENTS.md with the real slug and output paths. The user reviews timing, branding and the ending, reruns preview after changes, and runs final only after approval. Never render, inspect video frames or post automatically.
