---
name: pocketjp-video
description: Research, write, narrate and prepare original Burmese explainers for Pocket JP in this Remotion and Three.js project. Use for a new episode, revisions, narration, a proof or an approved master.
---

Work inside this repository. Discuss decisions in natural conversational Burmese. Respect the user's latest directions, including which review stages they want. Keep unrelated projects untouched. Never post or purchase services on the user's behalf.

## Open an episode
Follow the manual rendering defaults in AGENTS.md. Read only the relevant episode files and sections of README.md or src/index.jsx. For revisions, resume at the affected step. Create a new folder with npm run new -- <slug> only if it does not exist. The generated shot is just a placeholder. Keep a short STATUS.md recording decisions, user approvals, open issues and the next action. Never infer approval from a missing response. Use portrait 9:16 by default. Switch to landscape for a long-form YouTube request.

## Review 1 — research
Verify the central question with appropriate public sources, prioritizing official records, original datasets, museums and academic work. Record URLs, titles, dates, the claims each supports and uncertainties in research.md. Distinguish fiction from verified events. Flag disputed figures. If web access is unavailable, explain which details need verification. Show a concise Burmese summary, a proposed opening and the sources. Pause for feedback.

## Review 2 — script
Write original Burmese narration in script.md with a specific opening question, a concrete example and a closing payoff. Label time ranges separately in storyboard.md. Put only the speakable words in narration.txt. Write numbers and Japanese names as they should sound. Give pronunciation options in pronunciation.md. Show the script and wait for approval before producing audio.

## Review 3 — sound first
Prefer the user's recording. For a requested synthetic voice, check the available voices before use. If the user chooses online Edge TTS use the README instructions. Never send private drafts to a speech service without permission. Do not spend money. Check the generated file duration, listen for errors when audio review is available, and provide the audio for the user to hear. Fix mispronunciations before timing animation. Wait for voice approval. Skip for an explicitly silent test.

## Review 4 — test cut
Set episode.json voice to audio/<slug>.mp3 or a supported recording. Build a shot list from actual speech timing in storyboard.md. Use integer frame boundaries and make the total frame count at least ceil(audio duration in seconds times fps). Author original scenes as draw(ctx, {w,h,t,u,shot}) functions in src and register them in the scenes map of src/index.jsx. Use camera projection for depth, measured diagrams and meaningful changes of scale. Block out motion from narration, avoid arbitrary motion or unlicensed assets. Use deterministic frame-based motion. No captions, visible words, music or logos unless requested. Set shot names and durations in episode.json. Run `npm run check -- <slug>` once and address any relevant errors. Leave preview rendering and visual review to the user unless they explicitly request otherwise.

## Review 5 — manual export
Follow the handoff in AGENTS.md. Give the user the preview command and the separate final command with their actual episode name. They run the final command only after reviewing and approving the current preview. Any changes to visuals, timing or audio require another preview. Never treat approval alone as a request to render. Preserve the editable episode.
