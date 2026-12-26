# Pocket JP Studio

Start new animations with the [Burmese template guide](TEMPLATES.md). Search 133 styles with `npm run templates`. Four original templates from [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video) are included with their [MIT license](vendor/explainer-video/LICENSE). The remaining styles use a pinned Git download. Try the silent comedy example with `npm run preview -- template-comedy`.

## PocketJP news from your phone

Start with [the Burmese guide](START-HERE.txt). Send the selected story in ChatGPT, review the script and upload your recording for timing. The assistant prepares visuals, animation and platform copy. After the GitHub update, pull the code on your laptop, put the same recording at the exact local path provided, and render from PowerShell. No editor is required. New recordings named `public/audio/local-*` are ignored by Git. This rule does not remove previously tracked files.

## Windows 11 and VS Code

Clone the repository or update your main checkout with `git pull --ff-only origin main`. Open the folder with package.json. Use Node.js 22 or 24 LTS and an internet connection for initial downloads. In the VS Code terminal, run each command separately.

    npm ci
    npm run check
    npm run preview

Open out/demo-preview.mp4. To scrub the demo interactively use npm run studio. The preview is a silent, text-free, 10-second portrait test. The first render normally downloads a browser. If Chromium download fails and Google Chrome is installed, set its executable path in the same PowerShell session before retrying.

    $env:CHROME_PATH = "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
    npm run preview

If PowerShell restricts npm.ps1, use npm.cmd in place of npm. No system execution policy changes are needed. Run npm ci again after moving the project to another operating system. Do not transfer node_modules.

## Making a new episode with the legacy news starter

For manual setup only, use a unique name. The new command copies the [news templates](templates/news) into the episode folder. Skip this step for episodes already delivered through GitHub. The commands below generate and test a placeholder, not the completed story.

    npm run new -- tokyo-01
    npm run check -- tokyo-01
    npm run preview -- tokyo-01

The new episode begins with a copy of the sample shot. Research and writing are directed by Codex, not by npm run preview. The renderer only animates authored scenes. Update episodes/tokyo-01/episode.json for each episode. For a horizontal YouTube version change format to landscape.

    {
      "title": "Tokyo 01",
      "format": "portrait",
      "fps": 24,
      "voice": "audio/tokyo-01.mp3",
      "shots": [{"scene": "railway", "frames": 240}]
    }

Each scene is a function of the canvas drawing context and an object containing w, h, t, u and shot. Height is always 1000 scene units. Width follows the output aspect. The variable t is local seconds, u runs from 0 through 1, and shot holds custom parameters. Add new functions alongside src/railway.js and register them in src/index.jsx. The supplied railway uses a 10-second timeline. Match the duration of the authored animation to its shot. Frame counts are whole numbers. Use the approved audio as the time reference and add a short hold after the final syllable. The timeline ends at the sum of the shot lengths and will cut off longer audio.

## Voice

Record your own voice and copy the MP3, WAV or M4A to public/audio. Use a short ASCII filename. In episode.json, set voice to its path relative to public, e.g. audio/tokyo-01.mp3. Keep voice set to null for a silent film.

Optional online speech synthesis requires permission to send the narration to an external service. No TTS service runs on install or render. For Edge TTS on Windows, if you have Python and choose this service, create the plain UTF-8 file episodes/tokyo-01/narration.txt with only the spoken words. Check the actual voice list first. Available voices and terms may change. For a public release check the usage terms of any external voice or asset you choose.

    py -m pip install edge-tts
    py -m edge_tts --list-voices | Select-String "my-MM"
    py -m edge_tts --voice my-MM-ThihaNeural --file episodes/tokyo-01/narration.txt --write-media public/audio/tokyo-01.mp3

Listen to each place name before editing the shots. If that voice is absent, use an available one or supply a recording. No API key is included. Do not put secrets in public.

## Export

Review the preview with sound on. After you approve it, run the command below using your own episode name. Rerender and review after any changes. The CLI checks for a matching preview configuration and the approval flag. The flag records your decision, it cannot tell whether you watched the clip or whether a source or audio file was edited in place.

    npm run final -- tokyo-01 --approved

Output is out/tokyo-01-final.mp4, H.264 at 1080×1920 or 1920×1080. Rerendering replaces the previous output of that name. Save a separate copy to keep an earlier cut.

## Dependencies

Remotion and React provide timing and playback. Three.js projects the 3D track and train into a 2D Canvas illustration. No video-generation API, paid voice account, or external images are needed for the demo. See https://www.remotion.dev/license for applicable terms and https://github.com/rany2/edge-tts for optional speech tooling.
