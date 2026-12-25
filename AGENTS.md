# PocketJP Studio | Manual rendering

The user renders and reviews all videos in VS Code. Apply this default to new episodes and revisions, including the preview and final steps of the pocketjp-video workflow. Only render if the user explicitly asks Codex to run a render for that task. Preview approval alone is not a request to run the final export.

## Keep each task small

- Work on the named episode and requested change only. Reuse existing scenes, timing, recordings and branding. Preserve unrelated work. Never overwrite an existing episode with the demo.
- Read only relevant files and short error excerpts. Skip repeated scans, long logs and unrelated changes. Keep existing research, script and voice approval steps for new stories. For edits, resume at the affected step.
- When implementation is complete, run one lightweight check if applicable, using `npm run check -- <slug>`. If it fails, fix the specific issue and recheck only as needed. Report any unresolved blocker briefly.
- Do not launch Studio, render stills, preview or final video, extract frames, or inspect video automatically. Do not write approval or preview proof files. A passing check does not verify visuals or voice timing.

## Handoff

Respond briefly in conversational Burmese. State what changed and what was checked. For a render-ready edit, give the commands below in separate blocks, replacing <slug> with the real episode folder name. These are commands for the user to run from the folder containing package.json.

1. Preview ကို အရင်ထုတ်ပါ။

   `npm run preview -- <slug>`

   Open `out/<slug>-preview.mp4`. Check the opening, scene changes, voice sync and ending. Repeat the preview after any edits.

2. Preview ကို ကြည့်ပြီး စိတ်ကြိုက်ဖြစ်မှ Final ထုတ်ပါ။

   `npm run final -- <slug> --approved`

   Output is `out/<slug>-final.mp4`. Rendering again replaces the same output file.

## Copyable prompts for the user

Examples only. Replace the bracketed fields before sending.

- အသစ် — `[slug] အတွက် [ခေါင်းစဉ်] ကို 9:16 နဲ့ [ကြာချိန်] စာ ပြင်မယ်။ အရင်ဆုံး သတင်းရင်းမြစ်နဲ့ အဖွင့်စာကြောင်းပဲ ပြပါ။ Render ကို ငါလုပ်မယ်။`
- အဟောင်းပြင်ရန် — `[slug] မှာ [ပြင်ချင်တဲ့အပိုင်း] ပဲ ပြင်ပါ။ ကျန်တာမပြောင်းပါနဲ့။ Check ပြီးရင် ကိုယ်တိုင်ထုတ်ဖို့ command ပေးပါ။`
- Error ဖြေရှင်းရန် — `[slug] မှာ [command] run တော့ ဒီ error တက်တယ်။ အကြောင်းရင်းကိုပဲ ရှာပြင်ပါ။ Render ပြန်မလုပ်ပါနဲ့။ [error စာသား]`
