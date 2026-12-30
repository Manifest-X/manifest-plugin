---
description: "Manifest: start a local preview of a project built or published with Manifest so the user can see changes live. Nothing is published."
---

You are starting a local preview of the user's project so they can see it while they edit. It applies only to Manifest projects (manifest-workflow → "Is this a Manifest project?"; the connector being available is not enough); in any other project, say this command is for Manifest projects and stop. Run end to end and report when ready: the user's request is the go-ahead.

## No shell

There is no local preview here: nothing can run on the user's computer from this conversation. Say so in one sentence and offer the reviewable alternative: "I can publish it to an unlisted staging link instead, so you can open it in your browser." If they agree, follow `/mnfst:staging` (it publishes with `manifest_publish_files`).

## With a shell

1. **Already running?** If a preview server is already running for this folder, don't start a second one. For another framework, report its URL and stop. For a Manifest framework project, check that editing is on: the page's HTML (for example from `curl -s <url>`) contains `__mnfst_preview_edit__`.
   - **On**: report its URL, follow steps 4 and 5, and stop.
   - **Off**: it was started without `--edit`, and starting again would only reuse it. If you started it in this conversation, stop it and continue. Otherwise report its URL, say that editing on the page is off, and offer to start it again with editing once the user has stopped it.

   For a Manifest framework project, check `node --version` first (manifest-workflow → "Node.js"). Without Node.js 18 or later, say it's needed for a local preview, point to nodejs.org, and offer the staging link from "No shell" instead.
2. **Start the server** in the background, from the project root:
   - **Manifest framework project** (a Manifest `manifest.json`): `npx mnfst-run@1.0.44 --no-open --edit`. `--edit` makes the preview editable: a bar at the bottom of the page lets the user change content in place, saved to the project's files. It picks a free port and prints the URL. If it says the project is already running, it reused that server: check it as in step 1. The first run may take a few seconds while `npx` fetches the package.
   - **The same project, in an app whose preview panel starts servers from a launch configuration** (Claude Code's `.claude/launch.json`): start it through the panel, not the shell. If the project's file has no entry for it, add this one and leave the others alone; if it has one, make sure it has the same arguments. Whenever you create or change that file, tell the user in one short sentence, for example: "I added a preview entry for this project to `.claude/launch.json`." `--attach` lets the panel share a server that's already running for this folder.

     ```json
     {
       "version": "0.0.1",
       "configurations": [
         { "name": "<project-folder>", "runtimeExecutable": "npx",
           "runtimeArgs": ["mnfst-run@1.0.44", "--attach", "--no-open", "--edit"], "autoPort": true }
       ]
     }
     ```

   - **Another framework**: its own dev command, usually from `package.json` scripts (`npm run dev`, `npm start`, `hugo server`). Don't change its configuration.
3. **Confirm it's up.** Wait briefly for the URL in the output. If the server fails, explain what it printed in plain terms (for example, "the port is taken by another app").
4. **Tell the user** in one sentence: "Open <url> in your browser, or use the preview panel if there is one. Edits refresh the page." For a Manifest framework project, add: "Use the pencil in the bar at the bottom of the page to edit it directly."
5. **From now on, the user can change the files too** (Manifest framework projects). Edits made in the bar save straight to the project's files (pages, components, data, text, translations, the theme, and `manifest.json`). Read a file again right before you change it, even if you read it earlier in this conversation. Change only the part you need, and never rewrite a whole file from memory. Keep changes you find there that you didn't make.

## Guardrails

- Leave other running servers and ports alone; never kill a process to free a port.
- If the start command errors, surface the error plainly. Don't retry silently.
