# PocketJP Studio | Animated shorts

Keep news and history on hold unless the user asks to resume them. For a selected news item or link, use the PocketJP news workflow. Follow .agents/skills/pocketjp-video/SKILL.md. The user chooses the story, records narration, renders, reviews and posts. The assistant verifies facts, writes the Burmese script and storyboard, creates the actual artwork and animation, times shots to the recording, prepares platform copy and delivers authorized code changes via GitHub. No Flow, automatic posting or paid generation.

The user renders and reviews all videos locally from PowerShell or VS Code. Apply this default to new episodes and revisions, including the preview and final steps of the pocketjp-video workflow. Only render if the user explicitly asks Codex to run a render for that task. Preview approval alone is not a request to run the final export.

## Start new animations with a template

Search `npm run templates -- <keyword>` or the pinned catalog in vendor/explainer-video/styles/INDEX.md first. Follow TEMPLATES.md. Choose the closest matching style, inspect STYLE.md and demo/index.html, and adapt the actual source with `npm run template -- <slug> <style-id>`. Record the style and changes in STATUS.md and name the style at handoff. Use a custom scene if requested or if no template fits, explaining the reason. Preserve existing episodes unless asked to change them. For original comedy use the supplied story, character references and dialogue. Apply news research steps only to factual claims.

## Keep each task small

- Work on the named episode and requested change only. Reuse existing scenes, timing, recordings and branding. Preserve unrelated work. Never overwrite an existing episode with the demo.
- Read only relevant files and short error excerpts. Skip repeated scans, long logs and unrelated changes. Keep existing research, script and voice approval steps for new stories. For edits, resume at the affected step.
- When implementation is complete, run one lightweight check if applicable, using `npm run check -- <slug>`. If it fails, fix the specific issue and recheck only as needed. Report any unresolved blocker briefly.
- Do not launch Studio, render stills, preview or final video, extract frames, or inspect video automatically. Do not write approval or preview proof files. A passing check does not verify visuals or voice timing.

## Handoff

For completed PocketJP edits, push the code, episode files and publishable assets directly to GitHub on `main` by default. Verify the commit and share its link. Do not create or deliver ZIP archives. Keep narration local unless explicitly authorized for publication. If a push fails, report the blocker and preserve the changes.

Respond briefly in conversational Burmese. State what changed and what was checked. After a verified GitHub update, give the commit link and `git pull --ff-only origin main` for a local main checkout. State the exact local recording path if required. For a render-ready edit, give the commands below in separate blocks, replacing <slug> with the real episode folder name. These are commands for the user to run from the folder containing package.json.

1. Preview ကို အရင်ထုတ်ပါ။

   `npm run preview -- <slug>`

   Open `out/<slug>-preview.mp4`. Check the opening, scene changes, voice sync and ending. Repeat the preview after any edits.

2. Preview ကို ကြည့်ပြီး စိတ်ကြိုက်ဖြစ်မှ Final ထုတ်ပါ။

   `npm run final -- <slug> --approved`

   Output is `out/<slug>-final.mp4`. Rendering again replaces the same output file.

## Copyable prompts for the user

Examples only. Replace the bracketed fields before sending.

- အသစ် — `PocketJP အတွက် ဒီသတင်းကို ရွေးတယ်။ [သတင်းလင့်ခ် သို့မဟုတ် ဒီနေ့ မနက်/ညနေစာရင်းထဲက နံပါတ်]`
- အဟောင်းပြင်ရန် — `[slug] မှာ [ပြင်ချင်တဲ့အပိုင်း] ပဲ ပြင်ပါ။ ကျန်တာမပြောင်းပါနဲ့။ Check ပြီးရင် ကိုယ်တိုင်ထုတ်ဖို့ command ပေးပါ။`
- Error ဖြေရှင်းရန် — `[slug] မှာ [command] run တော့ ဒီ error တက်တယ်။ အကြောင်းရင်းကိုပဲ ရှာပြင်ပါ။ Render ပြန်မလုပ်ပါနဲ့။ [error စာသား]`
